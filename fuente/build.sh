# Arma la web: ./build.sh <carpeta del sitio con data.json e img/*.jpg>
set -e
cd "$(dirname "$0")"
OUT="${1:-..}"
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --loader:.txt=text --loader:.json=json --outfile="$OUT/app.js" --log-level=error
OUT="$OUT" python3 - <<'P'
import json,os,hashlib
o=os.environ['OUT'];h=open('src/index.src.html').read();v=json.load(open(o+'/data.json'))['videos']
h=h.replace('%%LOGO%%',open('src/logo.txt').read()).replace('%%BYTES%%',str(os.path.getsize(o+'/patin.bin'))).replace('%%VIDEOS%%',json.dumps(v,ensure_ascii=False,separators=(',',':'))).replace('%%V%%',hashlib.sha1(open(o+'/app.js','rb').read()).hexdigest()[:8])
open(o+'/index.html','w').write(h)
P
