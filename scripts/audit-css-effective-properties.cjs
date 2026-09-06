const fs=require('node:fs'),path=require('node:path');
const root=process.cwd();
const dir=path.join(root,'src/css/components');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.css'));
function parse(text,file){
  const clean=text.replace(/\/\*[\s\S]*?\*\//g,'');
  const stack=[]; let buf='', line=1, start=1, out=[];
  for(const c of clean){
    if(c==='\n') line++;
    if(c==='{') { const pre=buf.trim(); if(pre) stack.push({pre,line:start}); buf=''; start=line; }
    else if(c==='}') { if(stack.length){ const top=stack[stack.length-1]; const body=buf.trim(); if(body && !top.pre.startsWith('@')) out.push({selector:top.pre.replace(/\s+/g,' '),ctx:stack.filter(x=>x.pre.startsWith('@')).map(x=>x.pre.replace(/\s+/g,' ')),body,line:top.line,file}); stack.pop(); } buf=''; start=line; }
    else buf+=c;
  }
  return out;
}
function declarations(body){return body.split(';').map(x=>x.trim()).filter(x=>/^[\w-]+\s*:/.test(x)).map(x=>x.replace(/\s+/g,' '));}
const rules=files.flatMap(f=>parse(fs.readFileSync(path.join(dir,f),'utf8'),f));
const groups=new Map();
for(const r of rules){const key=r.selector; if(!groups.has(key))groups.set(key,[]); groups.get(key).push(r);}
const exact=[], overlaps=[];
for(const [selector,rs] of groups){for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){
  const a=new Set(declarations(rs[i].body)), b=new Set(declarations(rs[j].body));
  const same=[...a].filter(x=>b.has(x));
  if(same.length===a.size && same.length===b.size && same.length) exact.push({selector,file:rs[i].file,lines:[rs[i].line,rs[j].line],contexts:[rs[i].ctx,rs[j].ctx],declarations:same});
  else if(same.length>=2) overlaps.push({selector,file:rs[i].file,lines:[rs[i].line,rs[j].line],contexts:[rs[i].ctx,rs[j].ctx],declarations:same});
}}
console.log(JSON.stringify({files:files.length,rules:rules.length,exactDuplicateBlocks:exact,overlappingDeclarationBlocks:overlaps},null,2));
