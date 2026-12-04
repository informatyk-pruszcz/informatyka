import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {startServer} from './serve.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const suites = {
  content:['--test','tests/content.test.cjs'],
  school:['tests/school.cjs'], library:['tests/library.cjs'], gimp:['tests/gimp-studio.cjs'],
  exam:['tests/exam.cjs'], teacher:['tests/teacher-exam.cjs'],
  unit:['--test','tests/praktyka.test.cjs','tests/pilots.test.cjs'], praktyka:['tests/praktyka-ui.cjs']
};
const args=process.argv.slice(2);
if(args.includes('--help')) { console.log('node scripts/test-local.mjs [--suite=content,school,library,gimp,exam,teacher,unit,praktyka] [--serve] [--port=4218]'); process.exit(0); }
for(const arg of args) if(!/^(--serve|--suite=.+|--port=\d+)$/.test(arg)) throw Error('Nieznany argument: '+arg);
const names=args.find(arg=>arg.startsWith('--suite='))?.slice(8).split(',') || Object.keys(suites);
for(const name of names) if(!suites[name]) throw Error('Nieznany zestaw: '+name);
const port=Number(args.find(arg=>arg.startsWith('--port='))?.slice(7) || 0);
const server=await startServer(port);
console.log('Lokalny portal (Firebase odłączony): '+server.url);
let child;
const stop=async()=>{child?.kill();await server.close();};
process.once('SIGINT',async()=>{await stop();process.exit(130);});
process.once('SIGTERM',async()=>{await stop();process.exit(143);});
if(args.includes('--serve')) await new Promise(()=>{});
else {
  try {
    const env={...process.env,BASE_URL:server.url};
    if(!env.BROWSER_EXE && process.platform==='win32') {
      const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
      if(existsSync(edge)) env.BROWSER_EXE=edge;
    }
    for(const name of names) {
      console.log('Test: '+name);
      await new Promise((resolve,reject)=>{
        child=spawn(process.execPath,suites[name],{cwd:root,env,stdio:'inherit',windowsHide:true});
        const deadline=setTimeout(()=>{child.kill();reject(Error(name+' przekroczył limit 180 sekund'));},180000);
        child.once('error',error=>{clearTimeout(deadline);reject(error);});
        child.once('exit',code=>{clearTimeout(deadline);code===0?resolve():reject(Error(name+' zakończony kodem '+code));});
      });
    }
  } finally {await stop();}
}
