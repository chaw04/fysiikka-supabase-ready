import fs from 'node:fs';
import katex from 'katex';
const course=JSON.parse(fs.readFileSync(new URL('../dist/content.json',import.meta.url),'utf8'));
const expressions=[];
function walk(value,path='course'){
 if(typeof value==='string'){
  if(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value))throw Error('Control character in '+path);
  if(path.endsWith('.tex')||path.endsWith('.symbol')||(path.endsWith('.equation')&&value))expressions.push({tex:value,path});
  for(const match of value.matchAll(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g))expressions.push({tex:match[1]??match[2],path});
  if(path.endsWith('.formula')&&value&&!value.startsWith('\\['))throw Error('Unmigrated display equation at '+path);
 }else if(Array.isArray(value))value.forEach((v,i)=>walk(v,path+'.'+i));
 else if(value&&typeof value==='object')Object.entries(value).forEach(([k,v])=>walk(v,path+'.'+k));
}
walk(course);
walk(JSON.parse(fs.readFileSync(new URL('../dist/fy6.json',import.meta.url),'utf8')),'fy6');
walk(JSON.parse(fs.readFileSync(new URL('../dist/fy5.json',import.meta.url),'utf8')),'fy5');
walk(JSON.parse(fs.readFileSync(new URL('../dist/fy4.json',import.meta.url),'utf8')),'fy4');
walk(JSON.parse(fs.readFileSync(new URL('../dist/fy7.json',import.meta.url),'utf8')),'fy7');
walk(JSON.parse(fs.readFileSync(new URL('../dist/fy8.json',import.meta.url),'utf8')),'fy8');
let count=0;
for(const {tex,path} of expressions){
 if(/(?<!\\)\\\\(?:mathrm|Delta|frac|alpha|beta|gamma|sigma|varepsilon)/.test(tex))throw Error('Double-escaped TeX command at '+path);

 for(const locale of ['fi','en']){
  const input=locale==='fi'?tex.replace(/(\d)\.(?=\d)/g,'$1{,}'):tex;
  try{const html=katex.renderToString(input,{throwOnError:true,strict:'error',trust:false,output:'htmlAndMathml',displayMode:true});if(!html.includes('<math'))throw Error('Missing MathML');count++;}
  catch(e){throw Error(path+' ['+locale+']: '+e.message);}
 }
}
const css=fs.readFileSync(new URL('../dist/vendor/katex/katex.min.css',import.meta.url),'utf8');
for(const match of css.matchAll(/url\(([^)]+)\)/g)){
 const name=match[1].replace(/["']/g,'');
 if(!fs.existsSync(new URL('../dist/vendor/katex/'+name,import.meta.url)))throw Error('Missing math font '+name);
}
console.log('PASS: '+count+' Finnish/English TeX renders, accessible MathML, no malformed escapes, all referenced math fonts present.');
