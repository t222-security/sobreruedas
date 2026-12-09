// Muro de donantes de Sobre Ruedas
// - POST /stripe      : webhook de Stripe (checkout.session.completed del Payment Link)
// - POST /paypal-ipn  : notificación IPN de PayPal (solo pagos marcados "sr" desde el sitio)
// - POST /paypal-pdt  : el sitio manda el tx al volver de PayPal; se confirma con PayPal (PDT)
// - GET  /api/muro    : lista pública para el sitio
// - GET  /admin       : página para agregar Zelle a mano y ocultar entradas (usuario: admin)

const PLINK = "plink_1UktQyDH3JNaSJYgdt7iFtFo";
const ORIGINS = ["https://teamsobreruedas.com", "https://www.teamsobreruedas.com"];
const MAX_NOMBRE = 40;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname.replace(/\/+$/, "") || "/";
    try {
      if (req.method === "OPTIONS") return cors(req, new Response(null, { status: 204 }));
      if (p === "/api/muro" && req.method === "GET") return cors(req, await muro(env));
      if (p === "/stripe" && req.method === "POST") return await stripe(req, env);
      if (p === "/paypal-ipn" && req.method === "POST") return await paypal(req, env);
      if (p === "/paypal-pdt" && req.method === "POST") return cors(req, await paypalPdt(req, env));
      if (p.startsWith("/admin")) return await admin(req, env, p);
      return new Response("Sobre Ruedas · donaciones", { status: 404 });
    } catch (e) {
      console.error(e);
      return new Response("error", { status: 500 });
    }
  },
};

// ---------- utilidades ----------
function cors(req, res) {
  const o = req.headers.get("Origin");
  const h = new Headers(res.headers);
  if (o && (ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o))) {
    h.set("Access-Control-Allow-Origin", o);
    h.set("Vary", "Origin");
  }
  return new Response(res.body, { status: res.status, headers: h });
}
const json = (d, s = 200) =>
  new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export function limpiarNombre(n) {
  if (!n) return null;
  n = String(n).normalize("NFC").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim();
  if (!n || /^an[oó]nimo$/i.test(n)) return null;
  return [...n].slice(0, MAX_NOMBRE).join("");
}

// El sitio manda el nombre en base64url (Stripe solo acepta letras, números, - y _)
export function decodificarNombre(s) {
  if (!s || !/^[A-Za-z0-9_-]{1,200}$/.test(s)) return null;
  try {
    const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
    return limpiarNombre(new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(b, (c) => c.charCodeAt(0))));
  } catch {
    return null;
  }
}

function igualSeguro(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function guardar(env, { id, nombre, cents, fuente, creado }) {
  await env.DB.prepare(
    "INSERT OR IGNORE INTO donaciones(id,nombre,monto_cents,fuente,creado) VALUES(?,?,?,?,?)"
  ).bind(id, nombre, cents, fuente, creado).run();
}

// ---------- muro público ----------
async function muro(env) {
  const { results } = await env.DB.prepare(
    "SELECT id,nombre,monto_cents,fuente,creado FROM donaciones WHERE oculto=0 ORDER BY creado DESC LIMIT 60"
  ).all();
  const c = await env.DB.prepare("SELECT COUNT(*) n FROM donaciones WHERE oculto=0").first();
  return json({
    total_donaciones: c ? c.n : 0,
    donantes: results.map((r) => ({
      id: r.id.slice(-10),
      nombre: r.nombre || "Anónimo",
      monto: r.monto_cents / 100,
      fuente: r.fuente,
      fecha: new Date(r.creado * 1000).toISOString(),
    })),
  });
}

// ---------- Stripe ----------
export async function firmaStripeValida(raw, header, secreto, ahora = Date.now() / 1000) {
  if (!header || !secreto) return false;
  const partes = Object.fromEntries(header.split(",").map((x) => x.split("=")).filter((x) => x.length === 2 && x[0] === "t"));
  const t = partes.t;
  const v1 = header.split(",").filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!t || !v1.length || Math.abs(ahora - Number(t)) > 300) return false;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`${t}.${raw}`));
  const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return v1.some((x) => igualSeguro(x, hex));
}

async function stripe(req, env) {
  const raw = await req.text();
  if (!(await firmaStripeValida(raw, req.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET)))
    return new Response("firma inválida", { status: 400 });
  const ev = JSON.parse(raw);
  const s = ev.data && ev.data.object;
  const ok =
    (ev.type === "checkout.session.completed" && s && s.payment_status === "paid") ||
    ev.type === "checkout.session.async_payment_succeeded";
  if (ok && s.payment_link === PLINK && s.amount_total > 0) {
    let nombre = decodificarNombre(s.client_reference_id);
    if (!nombre && Array.isArray(s.custom_fields)) {
      const f = s.custom_fields.find((f) => f.key === "nombre");
      nombre = limpiarNombre(f && f.text && f.text.value);
    }
    await guardar(env, { id: "stripe:" + s.id, nombre, cents: s.amount_total, fuente: "stripe", creado: ev.created || Math.floor(Date.now() / 1000) });
  }
  return json({ recibido: true });
}

// ---------- PayPal IPN ----------
async function paypal(req, env) {
  const raw = await req.text();
  const v = await fetch("https://ipnpb.paypal.com/cgi-bin/webscr", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": "sobreruedas-ipn" },
    body: "cmd=_notify-validate&" + raw,
  });
  if ((await v.text()).trim() !== "VERIFIED") return new Response("no verificado", { status: 200 });
  const r = await guardarPaypal(env, new URLSearchParams(raw));
  return new Response(r, { status: 200 });
}

// Valida y guarda un pago de PayPal (viene del IPN o del PDT)
async function guardarPaypal(env, f) {
  const custom = f.get("custom") || "";
  const receptor = (f.get("receiver_email") || f.get("business") || "").toLowerCase();
  if (
    f.get("payment_status") !== "Completed" ||
    f.get("mc_currency") !== "USD" ||
    !/^sr(\.|$)/.test(custom) ||
    (env.PAYPAL_EMAIL && receptor !== env.PAYPAL_EMAIL.toLowerCase())
  )
    return "ignorado";
  const cents = Math.round(parseFloat(f.get("mc_gross")) * 100);
  if (!(cents > 0) || !f.get("txn_id")) return "ignorado";
  await guardar(env, {
    id: "paypal:" + f.get("txn_id"),
    nombre: decodificarNombre(custom.slice(3)),
    cents,
    fuente: "paypal",
    creado: Math.floor(Date.now() / 1000),
  });
  return "ok";
}

// PDT: al volver al sitio, PayPal da el número de transacción (tx) y lo confirmamos con PayPal
async function paypalPdt(req, env) {
  if (!env.PAYPAL_PDT_TOKEN) return json({ error: "sin configurar" }, 503);
  const { tx } = await req.json().catch(() => ({}));
  if (!tx || !/^[A-Z0-9]{8,30}$/.test(tx)) return json({ error: "tx inválido" }, 400);
  const v = await fetch("https://www.paypal.com/cgi-bin/webscr", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": "sobreruedas-pdt" },
    body: new URLSearchParams({ cmd: "_notify-synch", tx, at: env.PAYPAL_PDT_TOKEN }).toString(),
  });
  const lineas = (await v.text()).split("\n");
  if (lineas[0].trim() !== "SUCCESS") return json({ estado: "no confirmado" }, 200);
  const dec = (x) => { x = x.replace(/\+/g, " "); try { return decodeURIComponent(x); } catch { return unescape(x); } };
  const f = new URLSearchParams();
  for (const l of lineas.slice(1)) {
    const i = l.indexOf("=");
    if (i > 0) f.set(dec(l.slice(0, i)), dec(l.slice(i + 1)));
  }
  return json({ estado: await guardarPaypal(env, f) });
}

// ---------- admin (Zelle a mano, ocultar) ----------
function autorizado(req, env) {
  const h = req.headers.get("authorization") || "";
  if (!env.ADMIN_PASSWORD || !h.startsWith("Basic ")) return false;
  let dec = "";
  try { dec = atob(h.slice(6)); } catch { return false; }
  const i = dec.indexOf(":");
  return dec.slice(0, i) === "admin" && igualSeguro(dec.slice(i + 1), env.ADMIN_PASSWORD);
}

async function admin(req, env, p) {
  if (!autorizado(req, env))
    return new Response("Necesitas iniciar sesión", { status: 401, headers: { "www-authenticate": 'Basic realm="Sobre Ruedas admin", charset="UTF-8"' } });
  if (req.method === "POST" && p === "/admin/agregar") {
    const f = await req.formData();
    const cents = Math.round(parseFloat(String(f.get("monto")).replace(",", ".")) * 100);
    const fuente = ["zelle", "efectivo", "otro"].includes(f.get("fuente")) ? f.get("fuente") : "zelle";
    if (cents > 0 && cents < 10000000)
      await guardar(env, { id: fuente + ":" + crypto.randomUUID(), nombre: limpiarNombre(f.get("nombre")), cents, fuente, creado: Math.floor(Date.now() / 1000) });
    return Response.redirect(new URL("/admin", req.url).toString(), 303);
  }
  if (req.method === "POST" && p === "/admin/ocultar") {
    const f = await req.formData();
    await env.DB.prepare("UPDATE donaciones SET oculto=1-oculto WHERE id=?").bind(String(f.get("id"))).run();
    return Response.redirect(new URL("/admin", req.url).toString(), 303);
  }
  const { results } = await env.DB.prepare("SELECT * FROM donaciones ORDER BY creado DESC LIMIT 300").all();
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const filas = results.map((r) => `<tr class="${r.oculto ? "off" : ""}"><td>${new Date(r.creado * 1000).toLocaleString("es-US", { timeZone: "America/New_York" })}</td><td>${esc(r.nombre || "Anónimo")}</td><td>$${(r.monto_cents / 100).toFixed(2)}</td><td>${esc(r.fuente)}</td><td><form method="post" action="/admin/ocultar"><input type="hidden" name="id" value="${esc(r.id)}"><button>${r.oculto ? "Mostrar" : "Ocultar"}</button></form></td></tr>`).join("");
  return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Muro de donantes · admin</title>
<style>body{font:16px system-ui,sans-serif;margin:0;padding:20px;background:#0e0e10;color:#f4f4f2}h1{margin:0 0 16px}form.add{display:grid;gap:10px;max-width:420px;padding:16px;border-radius:14px;background:#18181b;margin-bottom:24px}input,select,button{font:inherit;min-height:44px;border-radius:10px;border:1px solid #333;background:#0e0e10;color:#fff;padding:0 12px}button{background:#d7262e;border:0;font-weight:700;cursor:pointer}table{width:100%;border-collapse:collapse}td{padding:8px;border-bottom:1px solid #2a2a2e;font-size:14px}tr.off{opacity:.4}td button{min-height:34px;background:#333}</style>
<h1>Muro de donantes</h1>
<form class="add" method="post" action="/admin/agregar"><b>Agregar donación a mano</b>
<input name="nombre" maxlength="40" placeholder="Nombre (vacío = Anónimo)">
<input name="monto" inputmode="decimal" required placeholder="Monto en dólares">
<select name="fuente"><option value="zelle">Zelle</option><option value="efectivo">Efectivo</option><option value="otro">Otro</option></select>
<button>Agregar al muro</button></form>
<table>${filas || "<tr><td>Todavía no hay donaciones.</td></tr>"}</table></html>`, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
