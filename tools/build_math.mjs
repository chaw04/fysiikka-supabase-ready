import {copyFileSync,cpSync,mkdirSync,readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const source=join(root,'node_modules/katex');
const target=join(root,'dist/vendor/katex');
mkdirSync(target,{recursive:true});
for(const file of ['katex.min.css','katex.min.js','contrib/auto-render.min.js']){
 const destination=join(target,file);mkdirSync(dirname(destination),{recursive:true});copyFileSync(join(source,'dist',file),destination);
}
cpSync(join(source,'dist/fonts'),join(target,'fonts'),{recursive:true});
copyFileSync(join(source,'LICENSE'),join(target,'LICENSE'));
console.log('Bundled KaTeX '+JSON.parse(readFileSync(join(source,'package.json'),'utf8')).version+' with local fonts and auto-render.');
