const fs=require('node:fs'),path=require('node:path');
const root=process.cwd(); const files=[]; function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(p.endsWith('.css'))files.push(p)}} walk(path.join(root,'src/css'));
function specificity(sel){
  // :where() contributes zero specificity; inspect the selector with its :where() arguments removed.
  let s=sel.replace(/:where\([^)]*\)/g,'');
  const ids=(s.match(/#[\w-]+/g)||[]).length;
  const classes=(s.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+(?:\([^)]*\))?/g)||[]).length;
  s=s.replace(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+(?:\([^)]*\))?/g,' ');
  const elements=(s.match(/(^|[ >+~,(])(?:[a-zA-Z][\w-]*|::[\w-]+)/g)||[]).length;
  return [ids,classes,elements];
}
const flagged=[];
for(const f of files){const s=fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');for(const m of s.matchAll(/([^{}]+)\{/g)){let raw=m[1].trim();if(raw.startsWith('@'))continue;for(const sel of raw.split(',').map(x=>x.trim()).filter(Boolean)){const [a,b,c]=specificity(sel); if(a||b>=3) flagged.push({file:path.relative(root,f),selector:sel,specificity:`${a}-${b}-${c}`});}}}
console.log(JSON.stringify({flaggedCount:flagged.length,flagged},null,2));
