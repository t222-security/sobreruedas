# Arma la web: ./build.sh <carpeta del sitio con data.json e img/*.jpg>
set -e
cd "$(dirname "$0")"
OUT="${1:-..}"
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --loader:.txt=text --loader:.json=json --banner:js="/* Sobre Ruedas 3D */" --outfile="$OUT/app.js" --log-level=error
OUT="$OUT" python3 - <<'P'
import json,os,re,hashlib,glob
o=os.environ['OUT'];H=lambda p:hashlib.sha1(open(o+'/'+p,'rb').read()).hexdigest()[:8]
# huella de cada archivo: cambia el archivo, cambia la direccion
F=['app.js']+sorted(os.path.relpath(p,o) for g in('*.bin','f/*.woff2','img/*.webp') for p in glob.glob(o+'/'+g));M={p:H(p) for p in F}
h=open('src/index.src.html').read();v=json.load(open(o+'/data.json'))['videos']
h=re.sub(r'(?<![\w/.-])((?:img/[\w-]+\.webp)|(?:f/[\w-]+\.woff2))(?=["\') ])',lambda m:m[1]+'?v='+M[m[1]],h)
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
js={p:q for p,q in M.items() if re.match(r'app\.js|.*\.bin|img/([hvg]-|piso|caida|vuelo|patin)',p)}
h=h.replace('%%LOGO%%',open('src/logo.txt').read()).replace('%%BYTES%%',str(os.path.getsize(o+'/patin-base.bin'))).replace('%%VIDEOS%%',J(v)).replace('%%V%%',M['app.js']).replace('%%MAPA%%',J(js))
assert '%%' not in re.sub(r'%%\d','',h),re.findall(r'%%\w+%%',h)
open(o+'/index.html','w').write(h)
u=lambda p:f'/{p}?v={M[p]}'
open(o+'/sw.js','w').write(open('src/sw.src.js').read().replace('%%BASE%%',J([u(p) for p in('app.js','patin-base.bin','f/archivo-black.woff2','f/archivo.woff2')])).replace('%%TODO%%',J([u(p) for p in F])))
P
