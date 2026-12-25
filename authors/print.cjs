// Load only the public course data and the repository's editorial instructions.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..','docs',f),'utf8');
const env=vm.createContext({});
const run=(code,f)=>vm.runInContext(code,env,{filename:f});
for(const [,file] of read('index.html').matchAll(/\['([\w.]+\.js)(?:\?v=\d+)?', \(\) =>/g)){
 if(!['controls.js','book.js'].includes(file))run(read(file),file);
}
run(fs.readFileSync(path.join(__dirname,'lesson.js'),'utf8'),'lesson.js');
const {sequence,stepsAt,cycleInstruction}=run('({sequence,stepsAt,cycleInstruction})');
const chapter=Number(process.argv[2]||0);
if(!Number.isInteger(chapter)||chapter<0||chapter>sequence.length)throw Error('Номер главы от 1 до 40');
sequence.forEach(([,t],j)=>{
 const n=j+1;
 if(chapter && n!==chapter)return;
 console.log('# '+n+'. '+t+'\n');
 stepsAt(n).forEach((label,i)=>console.log('## '+label+'\n\n'+cycleInstruction(n,i+1)+'\n'));
});
