// 2026-12: regiunea de previzualizare are nume accesibil în 8 limbi și e focalizabilă; restaurarea refuză fișiere >50 MB.
// Rulează: node tests/a11y-restore.test.mjs
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require=createRequire(process.env.PW_ROOT || import.meta.url); const {chromium}=require("playwright");
const URL_='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../index.html');
let pass=0,fail=0; const ok=(c,m)=>{ if(c){pass++;} else {fail++; console.log('FAIL:',m);} };
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const names=new Set();
for(const l of ['ro','en','fr','it','es','pt','de','hu']){
  const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(l2=>{try{localStorage.setItem('markdownatelier.settings.v1',JSON.stringify({lang:l2}));}catch(e){}},l);
  await p.goto(URL_); await p.waitForTimeout(600);
  const r=await p.evaluate(()=>{const e=document.getElementById('preview');return {role:e.getAttribute('role'),label:e.getAttribute('aria-label'),ti:e.tabIndex,lang:document.documentElement.lang};});
  ok(r.role==='region'&&r.label&&r.label.length>2&&r.ti===0&&r.lang===l,l+' '+JSON.stringify(r)); names.add(r.label);
  if(l==='en'){
    const msg=await p.evaluate(async()=>{restoreBackup(new File([new ArrayBuffer(51e6)],'big.json'));return document.getElementById('toast').textContent;});
    ok(msg===await p.evaluate(()=>t('badBackup')),'restaurare >50 MB respinsă: '+msg);
    const n0=await p.evaluate(()=>state.docs.length);ok(n0>=1,'documente intacte');
  }
  ok(errs.length===0,l+' erori '+errs);
  await p.close();
}
ok(names.size>=6,'nume traduse distincte '+[...names]);
await b.close(); console.log(`${pass} reușite, ${fail} eșuate`); process.exit(fail?1:0);
