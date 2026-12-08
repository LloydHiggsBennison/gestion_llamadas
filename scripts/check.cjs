const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
for(const file of fs.readdirSync(path.join(root,'dist')).filter(x=>x.endsWith('.js'))){
  execFileSync(process.execPath,['--check',path.join(root,'dist',file)],{stdio:'inherit'});
}
for(const file of ['index.html','style.css','guided.css','document-chat.css','docs/onco.pdf','docs/hospitalario.pdf']){
  if(!fs.existsSync(path.join(root,'dist',file)))throw new Error('Falta archivo: '+file);
}
execFileSync(process.execPath,[path.join(root,'tests/document-knowledge.test.cjs')],{stdio:'inherit'});
execFileSync(process.execPath,[path.join(root,'tests/call-flow.test.cjs')],{stdio:'inherit'});
console.log('Archivos estáticos y JavaScript verificados.');
