import {chromium,firefox} from 'playwright';
import {mkdir,readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {newGame,advance,bestOrder,action} from '../src/world.js';
const origin=process.argv[2]??'http://localhost:4173/';
const output=process.argv[3]??'qa-output/local';
await mkdir(output,{recursive:true});
const browser=process.env.BROWSER_ENGINE==='firefox' ? await firefox.launch() : await chromium.launch({channel:process.env.CHROMIUM_CHANNEL||'chrome',headless:true});
try{
 const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',response=>{if(response.status()>=400&&!response.url().includes('favicon'))errors.push(response.status()+' '+response.url());});
 const ui=(name)=>page.locator('[data-ui="'+name+'"]').first();
 const snap=async(name)=>{await page.screenshot({path:output+'/'+name+'.png',animations:'disabled'});};
 const fit=async()=>{
  const dims=await page.evaluate(()=>({html:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],body:[document.body.scrollWidth,document.body.scrollHeight],vw:innerWidth,vh:innerHeight}));
  assert.deepEqual(dims.html,[dims.vw,dims.vh]);assert.deepEqual(dims.body,dims.html);
 };
 await page.goto(origin,{waitUntil:'networkidle'});
 await page.locator('h1').waitFor();await snap('01-title');await fit();
 await ui('training').click();await ui('begin-trial').click();
 await page.locator('canvas').waitFor();
 await snap('02-trial');
 for(let t=1;t<=6;t++){await ui('advance').click();await page.waitForTimeout(105);}
 assert((await page.locator('#outlook').textContent()).includes('범람으로 항행 중단'));
 await page.locator('#inspector [data-cmd]').filter({hasText:'저장'}).click();
 assert((await page.locator('#outlook').textContent()).includes('갈수로 항행 중단'));
 await snap('03-trial-intervention');
 for(let t=7;t<=8;t++){await ui('advance').click();await page.waitForTimeout(105);}
 await page.getByRole('heading',{name:'시험 유역 기록'}).waitFor();
 await snap('04-trial-result');
 await ui('title').click();await ui('new').click();await snap('05-setup');
 await ui('begin').click();await page.getByRole('heading',{name:'첫 기슭',exact:true}).waitFor();await ui('guide-close').click();
 await snap('06-campaign');await fit();
 await ui('open-research').click();await snap('07-research');
 await page.getByRole('article').filter({has:page.getByRole('heading',{name:'층돌 쌓기'})}).getByRole('button').click();
 await page.getByRole('button',{name:'닫기',exact:true}).click();
 await page.getByRole('button',{name:/계단 제방/}).click();
 await ui('advance').click();await page.waitForTimeout(105);
 assert((await page.locator('.round-info strong').textContent()).startsWith('2'));
 await ui('open-pause').click();await ui('save').click();
 await page.getByText('수동 기록을 저장했습니다.').waitFor();
 const ready=page.waitForEvent('download');await ui('export').click();const save=await ready;
 const parsed=JSON.parse(await readFile(await save.path(),'utf8'));assert.equal(parsed.state.turn,2);
 await page.getByRole('button',{name:'닫기',exact:true}).click();
 await ui('advance').click();await page.waitForTimeout(105);
 assert((await page.locator('.round-info strong').textContent()).startsWith('3'));
 await ui('open-pause').click();await ui('load').click();
 await page.waitForFunction(()=>document.querySelector('.round-info strong').textContent.startsWith('2'));
 await page.reload({waitUntil:'networkidle'});await ui('resume').click();
 await page.locator('canvas').waitFor();
 assert((await page.locator('.round-info strong').textContent()).startsWith('2'));
 await ui('open-pause').click();
 const chooser=page.waitForEvent('filechooser');await ui('import').click();
 await (await chooser).setFiles({name:'chronicle.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(parsed))});
 await page.getByText('기록을 불러왔습니다.').waitFor();
 await page.keyboard.press('Escape');
 await ui('open-settings').click();
 const volume=page.locator('#volume');
 await volume.fill('12');
 assert.equal(await page.locator('#volume-value').textContent(),'12%');
 await page.locator('#motion').check();
 assert.equal(await page.locator('#app').evaluate(el=>el.classList.contains('reduced')),false);
 await page.locator('#motion').uncheck();
 await page.keyboard.press('Escape');
 await page.keyboard.press('r');
 await page.getByRole('dialog',{name:'지식의 계보'}).waitFor();
 await page.keyboard.press('Escape');
 const other=await context.newPage();
 await other.goto(origin,{waitUntil:'networkidle'});
 await other.locator('[data-ui="resume"]').click();
 await other.locator('[data-ui="advance"]').click();
 await other.waitForFunction(()=>document.querySelector('.round-info strong').textContent.startsWith('3'));
 await other.waitForTimeout(150);
 await ui('open-pause').click();
 await ui('load').click();
 await page.getByText('다른 창에 더 새 기록이 있습니다.',{exact:false}).waitFor();
 await other.close();
 await ui('open-pause').click();await ui('title').click();await ui('resume').click();
 await page.waitForFunction(()=>document.querySelector('.round-info strong').textContent.startsWith('3'));
 for(const [width,height] of [[1920,1080],[1280,720],[1024,600],[800,500],[640,400],[480,360]]){
  await page.setViewportSize({width,height});await fit();await page.waitForTimeout(75);
  for(const sel of ['.topbar','#round','.bottom-left','#inspector','#outlook']){
   const b=await page.locator(sel).boundingBox();assert(b.x>=0&&b.y>=0&&b.x+b.width<=width+.5&&b.y+b.height<=height+.5,sel+' '+width+' '+JSON.stringify(b));
  }
  await snap('map-'+width+'x'+height);
  await ui('open-diplomacy').click();await fit();await page.getByRole('button',{name:'닫기',exact:true}).click();
 }
 await page.setViewportSize({width:1280,height:720});
 await ui('fullscreen').click();
 await page.waitForFunction(()=>Boolean(document.fullscreenElement));
 await ui('fullscreen').click();
 await page.waitForFunction(()=>!document.fullscreenElement);
 const before=await page.locator('.city-label').first().evaluate(e=>e.style.transform);
 await page.mouse.move(640,340);await page.mouse.wheel(0,-250);
 await page.waitForTimeout(150);
 assert.notEqual(await page.locator('.city-label').first().evaluate(e=>e.style.transform),before);
 // Run a campaign to a terminal result through its regular controls.
 for(let i=0;i<36&&!(await page.getByRole('dialog').count());i++){await ui('advance').click();await page.waitForTimeout(100);}
 await page.getByRole('dialog').waitFor();
 await snap('08-campaign-result');
 await ui('title').click();await ui('resume').click();await page.getByRole('dialog').waitFor();
 // Continue a normally simulated campaign just before its final legacy check.
 const candidate=newGame({faction:0,map:0,seed:1,site:1});
 let beforeVictory;
 while(!candidate.ended){
  for(let i=0;i<3;i++){
   const order=bestOrder(candidate,candidate.player);
   if(order)action(candidate,candidate.player,order,true);
  }
  beforeVictory=structuredClone(candidate);advance(candidate);
 }
 assert.equal(candidate.ended.winner,0);
 await page.getByRole('button',{name:'닫기',exact:true}).click();
 await ui('open-pause').click();
 const winnerFile=page.waitForEvent('filechooser');await ui('import').click();
 await (await winnerFile).setFiles({name:'winning-chronicle.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({game:'tidal-chronicle',state:beforeVictory}))});
 await page.getByText('기록을 불러왔습니다.').waitFor();
 await ui('advance').click();
 await page.getByRole('heading',{name:candidate.ended.title}).waitFor();
 assert((await page.locator('.result-hero').textContent()).includes('승리'));
 await snap('09-campaign-victory');
 assert.deepEqual(errors,[]);
 console.log('Browser QA passed',await browser.version(),origin,output);
}finally{await browser.close();}
