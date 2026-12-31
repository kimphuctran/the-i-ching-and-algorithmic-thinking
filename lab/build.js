// Build the dependency-free standalone edition. Run with Node.js.
const fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const rows=(f,delim,len)=>read(f).trim().split(/\r?\n/).map((s,i)=>{
 const r=s.split(delim);if(r.length!==len||r.some(v=>!v.trim()))throw Error(f+' line '+(i+1));return r;
});
const names=rows('names.tsv','\t',6);
const words=Object.fromEntries(rows('strings.txt','|',5).map(([k,...a])=>[k,a]));
if(names.length!==64)throw Error('Missing hexagrams');
const data='const names='+JSON.stringify(names)+',words='+JSON.stringify(words)+';';
let str=read('template.html');
for(const [marker,content] of Object.entries({STYLE:read('style.css'),MODEL:read('model.js'),DATA:data,APP:read('views.js')+'\n'+read('app.js')}))str=str.replace('/*'+marker+'*/',()=>content);
fs.writeFileSync(__dirname+'/index.html',str);
