# Sobre Ruedas, teamsobreruedas.com

Sitio estático de Sobre Ruedas (patinaje cubano), en 3D. Donaciones gestionadas por Food Bridge USA Foundation, Inc. (501(c)(3)).

- `data.json`: números y videos. Se cambian ahí y la página se actualiza sola, sin tocar el código.
- `img/`: fotos. Un video nuevo puede usar `img/<foto>.jpg`; si existen `h-<foto>.webp` (720x1280) y `v-<foto>.webp` (288x512) se ven mejor.
- `index.html` y `app.js`: se generan, no se editan a mano. El código está en `fuente/`.
- `patin-base.bin`, `patin-fino.bin`, `casco.bin`: el modelo 3D, en partes. Primero baja el ligero; el fino solo con buena conexión.
- `sw.js`: guarda la página en el teléfono de quien la visita. Se genera con `build.sh`.
- `donaciones/`: el servicio del muro de donantes (Cloudflare).

## Cambiar la página

    cd fuente
    npm ci
    ./build.sh

Siempre usar `build.sh` al cambiar una foto, una letra o el código: pone una huella nueva a cada archivo (`?v=`) y así los teléfonos bajan solo lo que cambió.

## Volver a la versión anterior

La página de antes del 3D está completa en la rama `respaldo-2026-12-15-antes-del-3d`. Para regresar:

    git checkout main
    cp fuente/src/sw-apagar.js /tmp/sw.js
    git rm -rq . && git checkout respaldo-2026-12-15-antes-del-3d -- .
    cp /tmp/sw.js sw.js && git add -A
    git commit -m "Volver a la página anterior"
    git push

El `sw.js` de apagado es necesario: borra la copia guardada en los teléfonos para que vean la página anterior.
