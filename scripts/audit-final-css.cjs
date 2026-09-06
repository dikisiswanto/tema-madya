const fs=require('node:fs'),path=require('node:path');
const root=process.cwd();
function walk(dir,exts,out=[]){if(!fs.existsSync(dir))return out;for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p,exts,out);else if(exts.includes(path.extname(e.name)))out.push(p)}return out}
const css=walk(path.join(root,'src/css'),['.css']);
const runtime=walk(path.join(root,'src/theme'),['.php','.html']).concat(walk(path.join(root,'src/js'),['.js','.mjs']),walk(path.join(root,'playground'),['.html','.js','.mjs']));
const source=runtime.map(f=>fs.readFileSync(f,'utf8')).join('\n');
const publicApi=new Set(['madya-surface','madya-surface-alt','madya-panel','madya-muted']);
const dynamicClassPatterns=[/^quick-service-grid-count-(?:[1-5])$/, /^document-file-type-(?:[a-z0-9-]+)$/];
const owners=new Map();
for(const f of css){const s=fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');for(const m of s.matchAll(/\.([A-Za-z_][\w-]*)/g)){const c=m[1];if(!owners.has(c))owners.set(c,new Set());owners.get(c).add(path.relative(root,f))}}
const dead=[...owners].filter(([c])=>!source.includes(c)&&!publicApi.has(c)&&!dynamicClassPatterns.some(re=>re.test(c))).map(([c,fs])=>({class:c,files:[...fs]}));
const layers=css.map(f=>({file:path.relative(root,f),count:(fs.readFileSync(f,'utf8').match(/@layer\s+components\s*\{/g)||[]).length})).filter(x=>x.count>1);
console.log(JSON.stringify({cssFiles:css.length,runtimeFiles:runtime.length,dead,filesWithMultipleComponentLayers:layers},null,2));
if(dead.length||layers.length)process.exitCode=1;
