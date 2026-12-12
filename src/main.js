import './style.css';
import {FACTIONS,MAPS,TECH,BUILD,CHARTER,SEASONS,POLICY,LEGACIES,newGame,forecast,weather,advance,action,legacyRules,score,makeBoard,visible,routeStatus} from './world.js';
import {createAtlas} from './atlas.js';
import {validSave} from './save-format.js';
import {readSlot,writeSlot,updateAuto,download,settings,putSettings,makeAudio} from './platform.js';

const app=document.querySelector('#app');
const audio=makeAudio();
let prefs=settings();audio.set(prefs.volume);
let s=null,atlas=null,selection=null,view='land',page='title',panel='',slot=null,toastTimer,guide=0,guideActive=false,advancing=false,modalReturn=null;
let saveChain=Promise.resolve(),revision=0;
const setup={faction:0,map:0,seed:1,site:0,difficulty:'standard'};
const controls=[['research','연구','R'],['diplomacy','외교','D'],['legacy','유산','L'],['journal','연대기','J']];
const tabs={research:'지식의 계보',diplomacy:'나루 사이의 약속',legacy:'강이 기억할 이름',journal:'유역의 연대기',settings:'설정',help:'항해 지침',pause:'게임 메뉴',result:'강이 남긴 것'};
const tutorial=[
 ['첫 기슭','지도에서 우리 도시를 선택하세요. 도시의 곡식은 인구가 먹고, 남은 곡식은 다음 인구를 키웁니다.'],
 ['아직 빈 지도','어두운 땅에는 아는 것이 없습니다. 정찰대는 현재 위치에서 최대 세 칸 움직입니다. 타일을 고르고 정찰을 명령하세요.'],
 ['세 개의 명령','한 철에 명령은 세 번입니다. 연구를 해금한 철에도 재료가 있으면 곧바로 건물을 세울 수 있습니다.'],
 ['물보다 앞서 읽기','물길 지도를 열면 예상 유량이 나타납니다. 이 철과 다음 철을 번갈아 보며 범람과 갈수를 비교하세요.'],
 ['강 이후의 계획','21철부터 유산을 선포합니다. 유산 화면에서 건물과 세 조건을 확인하세요. 36철까지 아무도 이루지 못하면 명성으로 경쟁합니다.']
];
const act=(name,label,rest='')=>'<button type="button" data-ui="'+name+'" '+rest+'>'+label+'</button>';
const enc=(v)=>escapeAttr(JSON.stringify(v));
const escapeAttr=(v)=>String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const slotText=()=>slot?'계속하기 <small>'+slot.state.turn+'철</small>':'이어갈 기록 없음';
const factionSigil=(id)=>'<span class="sigil sigil-'+id+'" aria-hidden="true"><i></i><i></i><i></i></span>';
const ink=(name)=>'<i class="ink ink-'+name+'" aria-hidden="true"></i>';
const titleLogo=()=>'<div class="title-emblem" aria-hidden="true"><i></i><b></b><i></i></div><p class="eyebrow">TIDAL CHRONICLE</p><h1>물길의<br>연대기</h1>';

function refreshSlot(){
 saveChain.then(()=>readSlot('auto')).then(v=>{slot=v||null;if(page==='title'){revision=slot?.revision??0;showTitle();}}).catch(()=>{});
}
function clearAtlas(){if(atlas){atlas.destroy();atlas=null;}}
function showTitle(){
 clearAtlas();page='title';panel='';audio.scene(false);
 app.innerHTML='<section class="title"><div class="title-surface"></div><div class="title-content">'+titleLogo()+'<p class="subtitle">한 줄기의 강, 서로 다른 세 문명.</p><nav class="title-menu" aria-label="메인 메뉴">'+
 act('new','새 연대기 <span>›</span>')+act('resume',slotText(),slot?'':'disabled')+act('training','8철 시험 유역 <span>›</span>')+act('open-settings','설정')+'</nav></div>'+
 '<footer class="title-foot"><span>퇴적과 범람의 시대</span><span>유역 기록판</span></footer></section><div id="overlay"></div><div id="toast" role="status"></div>';
}
function showSetup(training=false){
 page='setup';panel='';clearAtlas();
 const names=['A · 직접 수문','B · 완충과 위기 명령','C · 수문 없는 강'];
 app.innerHTML='<section class="title setup"><div class="title-surface"></div><div class="setup-content"><header><p class="eyebrow">TIDAL CHRONICLE</p><h1>'+(training?'시험 유역':'첫 기슭을 고르다')+'</h1></header><div class="setup-body">'+
 (training?'<p>같은 강에서 세 가지 운영법을 비교합니다. 물길을 택해 4–7철의 유량과 선박 상태를 살펴보세요.</p><fieldset><legend>수문 운영법</legend>'+names.map((n,i)=>'<label><input name="trial" type="radio" value="'+['A','B','C'][i]+'" '+(i===1?'checked':'')+'>'+n+'</label>').join('')+'</fieldset>':
 '<fieldset><legend>문명</legend>'+FACTIONS.map((f,i)=>'<label class="faction-option"><input type="radio" name="faction" value="'+i+'" '+(i===setup.faction?'checked':'')+'>'+factionSigil(i)+'<strong>'+f.name+'</strong><small>'+f.bonus+'</small></label>').join('')+'</fieldset>'+
 '<fieldset><legend>유역</legend><select name="map" aria-label="유역">'+MAPS.map((m,i)=>'<option value="'+i+'" '+(i===setup.map?'selected':'')+'>'+m.name+'</option>').join('')+'</select><p id="map-desc">'+MAPS[setup.map].description+'</p></fieldset>'+
 '<div class="setup-fields"><label>강우 기록<select name="seed">'+[1,2,3,4].map(x=>'<option value="'+x+'" '+(x===setup.seed?'selected':'')+'>'+x+'번 물때</option>').join('')+'</select></label><label>시작 기슭<select name="site">'+[0,1,2].map((x)=>'<option value="'+x+'" '+(x===setup.site?'selected':'')+'>제 '+(x+1)+' 기슭</option>').join('')+'</select></label><label>상대 속도<select name="difficulty"><option value="standard">표준</option><option value="relaxed" '+(setup.difficulty==='relaxed'?'selected':'')+'>여유</option></select></label></div>'+
 '<label class="check"><input type="checkbox" id="guide-switch" checked> 첫 연대기 도움말</label>')+
 '</div><footer>'+act('title','‹ 메인 메뉴')+act(training?'begin-trial':'begin','강으로 들어가기 <span>›</span>','class="primary"')+'</footer></div></section><div id="overlay"></div><div id="toast" role="status"></div>';
}
function queueSave(state){
 const snapshot=structuredClone(state);
 const next=saveChain.then(async()=>{
  const saved=await updateAuto(snapshot,revision);
  if(!saved)return '다른 창에 더 새 기록이 있습니다. 이 판은 메뉴에서 내보낼 수 있습니다.';
  slot=saved;revision=slot.revision;
  return '';
 }).catch(()=>'자동 저장을 쓸 수 없습니다. 메뉴에서 내보낼 수 있습니다.');
 saveChain=next;
 return next;
}
function saveAuto(){
 if(s&&!s.trial)queueSave(s).then(message=>{if(message)notify(message);});
}
function begin(state,learn=false){
 s=state;guide=0;guideActive=learn;panel='';view=s.trial?'flow':'land';selection=s.cities.find(c=>c.owner===s.player)?.id;showGame();audio.scene(!s.ended,s.turn<11?0:s.turn<21?1:2);audio.cue('era');
 if(s.ended)openPanel('result');
}
async function beginAndSave(state,learn=false,message=''){
 const issue=await queueSave(state);
 begin(state,learn);
 if(issue||message)notify(issue||message);
}
function showGame(){
 clearAtlas();page='game';
 app.innerHTML='<section class="game"><div class="atlas-space"><canvas id="atlas" aria-label="유역 지도. 방향키로 이동하고, 플러스와 마이너스로 확대 및 축소할 수 있습니다." tabindex="0"></canvas><div id="city-labels"></div><div class="atlas-shadow"></div></div>'+
 '<header class="topbar" id="topbar"></header><div class="left-rail"><aside id="inspector" aria-label="선택한 위치"></aside></div>'+
 '<aside class="right-rail" id="outlook" aria-label="유역 전망"></aside><div id="guide"></div>'+
 '<footer class="bottom"><div class="bottom-left">'+act('home',ink('compass')+'<span>수도</span>','title="수도 찾아가기 · Home"')+act('zoom-out','−','aria-label="축소"')+act('zoom-in','+','aria-label="확대"')+act('fullscreen',ink('frame'),'aria-label="전체 화면" title="전체 화면"')+'</div><div id="round"></div></footer></section>'+
 '<div id="overlay"></div><div id="toast" role="status"></div>';
 atlas=createAtlas(document.querySelector('#atlas'),document.querySelector('#city-labels'),select);
 render();
}
function select(id){
 selection=id;render();audio.cue('select');
}
function era(){
 return s.trial?'시험 유역':s.turn<11?'정착기':s.turn<21?'유역기':'유산기';
}
function command(cmd,label,help=''){
 const verdict=action(s,s.player,cmd);
 const hint=verdict.ok?help:verdict.reason+(help?' · '+help:'');
 const annotation=verdict.ok?'': '<small>'+verdict.reason+'</small>';
 return '<button type="button" class="order" data-cmd="'+enc(cmd)+'" '+(!verdict.ok?'disabled':'')+' title="'+escapeAttr(hint)+'"><span>'+label+'</span>'+annotation+'</button>';
}
function renderTop(){
 const f=s.factions[s.player];
 document.querySelector('#topbar').innerHTML='<div class="identity" style="--herald:'+FACTIONS[s.player].color+'">'+factionSigil(s.player)+'<div><strong>'+FACTIONS[s.player].name+'</strong><small>'+era()+'</small></div></div>'+
 '<div class="stock" aria-label="자원" title="재료로 건설하고 지식으로 연구합니다."><span>'+ink('stone')+'<b>'+f.material+'</b><small>재료</small></span><span>'+ink('scribe')+'<b>'+f.science+'</b><small>지식</small></span></div>'+
 '<nav aria-label="전략 화면">'+controls.map(([k,n,shortcut])=>act('open-'+k,ink(k)+'<span>'+n+'</span>','title="'+n+' · '+shortcut+'" aria-label="'+n+'"')).join('')+'</nav>'+
 act('open-pause',ink('menu')+'<span>메뉴</span>','class="menu-toggle" aria-label="게임 메뉴" title="게임 메뉴 · Esc"');
}
function renderInspector(){
 const element=document.querySelector('#inspector'),f=s.factions[s.player],c=s.cities.find(x=>x.id===selection);
 const tile=makeBoard(s).find(t=>t.id===selection),known=tile&&visible(s,s.player,tile.id);
 const labels={river:'강굽이',wood:'삼나무 숲',ridge:'층돌 산지',plain:'마른 들',meadow:'범람원'};
 const tileName=known?labels[tile.terrain]:'미기록 지대';
 const owner=c&&known?FACTIONS[c.owner]:null;
 const name=c&&known?c.name:tileName;
 const flow=forecast(s)[selection],water=flow&&known;
 let html='<div class="section-mark">현장 기록 '+(tile?' · '+(tile.q+1)+' / '+(tile.r+1):'')+'</div><h2>'+name+'</h2>';
 if(owner)html+='<p class="owner" style="--herald:'+owner.color+'">'+owner.name+'</p>';
 if(water)html+='<div class="water-reading"><strong>유량 '+flow.out+'<small> / '+flow.cap+'</small></strong><span class="'+(flow.cityFlood?'danger':flow.dry?'dry':'normal')+'">'+(flow.cityFlood?'범람 예보':flow.dry?'갈수 예보':flow.flood?'제방으로 방어':'정상 수위')+'</span></div>';
 if(c&&c.owner===s.player){
  html+='<div class="city-stats"><span>인구 <b>'+c.pop+'</b></span><span>곡식 <b>'+c.food+'</b></span><span>부속지 <b>'+c.plots.length+'/3</b></span></div>';
  if(c.buildings.length)html+='<p class="build-list">'+c.buildings.map(k=>BUILD[k][0]).join(' · ')+(c.charter?' · '+CHARTER[c.charter][0]:'')+'</p>';
  if(c.buildings.includes('gate')){
   const plan=s.overrides[c.id];
   html+='<section class="gate"><h3>수문 <small>저수 '+c.pool+'/4 → '+flow.pool+'/4</small></h3><p>상시 '+POLICY[c.gate]+(plan?' / 이번 철 '+POLICY[plan]:'')+'</p>';
   if(s.trial!=='A')html+='<div class="split">'+['buffer','pass'].map(item=>command({type:'gate',id:c.id,item},POLICY[item]+' 유지')).join('')+'</div>';
   html+='<div class="split">'+['store','release','pass'].map(item=>command({type:'gate',id:c.id,item,once:true},POLICY[item])).join('')+'</div></section>';
  }
  if(!s.trial)html+='<section><h3>도시 명령</h3><div class="order-stack">'+Object.entries(BUILD).filter(([k,b])=>!c.buildings.includes(k)&&f.tech.includes(b[2])).map(([item,b])=>command({type:'build',id:c.id,item},b[0]+' <em>'+(b[1]-(item==='gate'&&s.player===0?1:0))+'</em>',b[3])).join('')+
  (!c.charter&&s.turn>=11?Object.entries(CHARTER).filter(([,chart])=>c.buildings.includes(chart[1])).map(([item,chart])=>command({type:'charter',id:c.id,item},chart[0]+' <em>2</em>',chart[2])).join(''):'')+
  (!Object.values(BUILD).some(b=>f.tech.includes(b[2]))?'<p>연구에서 건설법을 익힐 수 있습니다.</p>'+act('open-research','첫 연구 살피기 <span>›</span>','class="first-research"'):'')+'</div></section>';
 }else if(s.trial){
  html+='<p>'+(c?'교역선은 물길 전체가 안전할 때 출항합니다.':'상류의 방류량이 하류에 그대로 더해집니다.')+'</p>';
 }else if(known){
  if(tile.resource)html+='<p>산지 자원 · '+tile.resource+'</p>';
  if(tile.relic)html+='<p>옛 수위문 흔적</p>';
  html+='<div class="order-stack">'+(!c?command({type:'settle',id:selection},'정착지 세우기 <em>7</em>')+command({type:'plot',id:selection},'부속지 조성 <em>2</em>'):'')+command({type:'scout',id:selection},'정찰대 이동')+'</div>';
 }else if(tile){
  html+='<p>정찰대가 도착하면 주변에 지명을 새깁니다.</p>'+command({type:'scout',id:selection},'정찰대 이동');
 }
 element.innerHTML=html;
}
function renderOutlook(){
 const current=forecast(s),next=forecast({...s,cities:s.cities.map(city=>({...city,pool:current[city.id].pool}))},s.turn+1,true),c=s.cities.find(x=>x.id===selection)||s.cities.find(x=>x.owner===s.player);
 const display=view==='next'?next:current;
 const known=n=>visible(s,s.player,n.id);
 const risks=s.nodes.filter(n=>known(n)&&display[n.id]?.flood);
 const dried=s.nodes.filter(n=>known(n)&&display[n.id]?.dry);
 const route=s.routes.find(r=>r.owner===s.player);
 const risk=route?routeStatus(s,display,route.a,route.b):'';
 const prev=s.ledger.at(-1);
 const rain=weather(s,s.turn+(view==='next'?1:0));
 document.querySelector('#outlook').innerHTML='<div class="section-mark">수위 기록</div><h2>물길 전망</h2><div class="outlook-tabs" role="group" aria-label="지도 보기">'+
 [['land','지형'],['flow','이 철'],['next','다음 철']].map(([key,name])=>act('view-'+key,name,'aria-pressed="'+(view===key)+'"')).join('')+'</div>'+
 '<p class="water-note">강우 '+rain.map(n=>n<0?'−'+Math.abs(n):n===0?'0':'+'+n).join(' / ')+'</p><div class="riskline"><span class="danger">범람 '+risks.length+'</span><span class="dry">갈수 '+dried.length+'</span></div>'+
 (c&&display[c.id]&&known(c)?'<p class="outlook-city">'+c.name+' · 유량 '+display[c.id].out+' / '+display[c.id].cap+(display[c.id].policy!=='pass'?' · 저수 '+display[c.id].pool:'')+'</p>':'')+
 (route?'<p class="route-note"><b>교역선</b><br>'+ (risk||'항행 가능')+'</p>':'')+
 (prev?.events.length?'<div class="turn-news"><div class="section-mark">지난 철</div>'+prev.events.slice(-3).map(x=>'<p>'+x+'</p>').join('')+'</div>':'');
 atlas.forecast(display);
}
function renderRound(){
 document.querySelector('#round').innerHTML='<div class="round-info"><span>'+SEASONS[Math.floor((s.turn-1)/2)%SEASONS.length]+' · '+era()+'</span><strong>'+s.turn+'<small> / '+s.limit+'철</small></strong></div>'+
 '<div class="seals" aria-label="남은 명령 '+s.orders+'">'+[0,1,2].map((n)=>'<i class="'+(n<s.orders?'ready':'')+'"></i>').join('')+'<span>명령</span></div>'+
 act('advance',s.ended?'결과 보기 <b>›</b>':'다음 철 <b>›</b>','class="primary" title="다음 철 · Enter"');
}
function renderGuide(){
 document.querySelector('#guide').innerHTML=guideActive?'<aside><div class="section-mark">첫 연대기 · '+(guide+1)+' / '+tutorial.length+'</div><h2>'+tutorial[guide][0]+'</h2><p>'+tutorial[guide][1]+'</p><div>'+act('guide-close','접기')+act('guide-next',guide===tutorial.length-1?'항해 시작':'다음 ›')+'</div></aside>':'';
}
function render(){
 if(page!=='game'||!atlas)return;
 const previous=document.querySelector('#inspector').scrollTop;
 renderTop();renderInspector();renderOutlook();renderRound();renderGuide();
 document.querySelector('#inspector').scrollTop=previous;
 atlas.set(s,selection,view==='land'?'land':'flow',prefs.motion);
}
function notify(message){
 const el=document.querySelector('#toast');
 if(!el)return;
 el.textContent=message;el.classList.add('visible');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3200);
}
function content(name){
 const f=s?.factions[s.player];
 if(name==='research')return '<p class="lead">지식 '+f.science+' · 읽기에서 건설법으로, 한 철의 명령 하나를 쓴다.</p><div class="study-flow">'+Object.entries(TECH).map(([item,t],i)=>'<article><small>0'+(i+1)+' · '+(t[2].length?t[2].map(k=>TECH[k][0]).join(' / '):'기초')+'</small><h3>'+t[0]+'</h3><p>'+t[3]+'</p>'+(f.tech.includes(item)?'<span class="made">기록됨</span>':command({type:'research',item},'연구 <em>'+Math.max(1,t[1]-(s.player===1?1:0))+'</em>'))+'</article>').join('')+'</div>';
 if(name==='diplomacy')return '<p class="lead">이웃을 발견하면 수운 협약을 맺을 수 있다. 협약은 체결 철을 포함해 아홉 철 유지된다.</p>'+
 FACTIONS.map((a,i)=>i===s.player?'':'<section class="counterparty" style="--herald:'+a.color+'">'+factionSigil(i)+'<div><h3>'+a.name+'</h3><p>'+a.motto+'</p><small>'+(s.treaties.find(t=>[t.a,t.b].includes(i)&&[t.a,t.b].includes(s.player)&&t.until>=s.turn)?.until??'')+(s.treaties.some(t=>[t.a,t.b].includes(i)&&[t.a,t.b].includes(s.player)&&t.until>=s.turn)?'철까지 협약':'활성 협약 없음')+'</small></div>'+command({type:'treaty',item:i},'수운 협약 <em>2</em>')+'</section>').join('')+
 '<h3>교역 항로</h3>'+s.routes.filter(r=>r.owner===s.player).map(r=>'<p class="route-row">'+s.cities.find(c=>c.id===r.a)?.name+' ↔ '+s.cities.find(c=>c.id===r.b)?.name+' · '+(r.reason||'항행 중')+'</p>').join('')+
 s.cities.filter(c=>c.owner===s.player&&c.buildings.includes('port')).flatMap(a=>s.cities.filter(b=>a.id!==b.id&&b.buildings.includes('port')&&visible(s,s.player,b.id)).map(b=>command({type:'route',id:a.id,item:b.id},a.name+' ↔ '+b.name+' <em>2</em>'))).join('')+
 '<p>조수 장부를 연구한 뒤, 같은 줄기의 두 나루를 연결한다.</p>';
 if(name==='legacy')return '<p class="lead">21–34철에 선포한 뒤 세 철 중 두 번 이상, 마지막 철을 포함해 조건을 충족해야 한다.</p>'+
 LEGACIES.map(item=>'<section class="legacy-line"><h3>'+item+'</h3><ul>'+legacyRules(s,s.player,item,forecast(s)).map(r=>'<li class="'+(r.ok?'met':'miss')+'">'+r.label+'</li>').join('')+'</ul>'+command({type:'legacy',item},'유산 선포')+'</section>').join('')+
 '<h3>경쟁 문명의 유산</h3>'+s.factions.map(x=>'<p>'+FACTIONS[x.id].short+' · '+score(s,x.id)+' 명성'+(x.legacy?' · '+x.legacy.name+' 선포 · '+x.legacy.checks.map(k=>k?'성공':'유보').join(' / '):'')+'</p>').join('');
 if(name==='journal')return s.ledger.length?[...s.ledger].reverse().map(l=>'<section class="journal-line"><h3>'+l.turn+'철</h3><div><p>강우 '+l.weather.join(' / ')+'</p>'+(l.events.length?l.events.map(e=>'<p>'+e+'</p>').join(''):'<p>고요하게 지나갔다.</p>')+(s.trial?'<p>상류 '+l.flow['1,2'].out+' · 하류 '+l.flow['4,2'].out+' · 저수 '+l.flow['1,2'].pool+' · '+(l.routes[0].reason||'항행 가능')+'</p>':'')+'</div></section>').join(''):'<p>첫 물때의 기록을 기다린다.</p>';
 if(name==='help')return tutorial.map(([h,p])=>'<section class="help-row"><h3>'+h+'</h3><p>'+p+'</p></section>').join('')+
 '<h3>지도 조작</h3><p>끌어서 이동 · 휠로 확대/축소 · Home으로 수도 중심 · 화살표로 이동 · R 연구 · D 외교 · L 유산 · J 연대기 · Enter 다음 철 · Esc 메뉴</p>';
 if(name==='settings')return '<div class="setting-row"><label for="volume">음량</label><input type="range" id="volume" min="0" max="100" value="'+prefs.volume+'"><output id="volume-value">'+prefs.volume+'%</output></div>'+
 '<div class="setting-row"><label for="motion">지도와 UI 움직임</label><input type="checkbox" id="motion" '+(prefs.motion?'checked':'')+'></div><div class="setting-row">'+act('fullscreen','전체 화면 전환')+'</div>';
 if(name==='pause')return '<div class="pause-actions">'+act('close','계속하기')+act('open-settings','설정')+act('open-help','항해 지침')+(!s.trial?act('save','수동 기록 저장')+act('load','수동 기록 불러오기')+act('export','기록 내보내기')+act('import','기록 가져오기'):'')+act('title','메인 메뉴')+'</div>';
 if(name==='result'){
  const winner=s.ended.winner,me=winner===s.player;
  return '<div class="result-hero"><p class="eyebrow">'+(s.trial?'계측 종료':me?'승리':'패배')+' · '+s.ended.turn+'철</p><h3>'+s.ended.title+'</h3>'+(winner!==null?'<p>'+FACTIONS[winner].name+'의 이름이 유역에 남았다.</p>':'<p>물의 안전과 항행의 안전은 서로 다른 기록이다.</p>')+'</div>'+
  (s.trial?[...s.ledger].map(l=>'<p class="route-row">'+l.turn+'철 · 상류 '+l.flow['1,2'].out+' · 하류 '+l.flow['4,2'].out+' · 저수 '+l.flow['1,2'].pool+' · '+(l.routes[0].reason||'항행 가능')+'</p>').join(''):[...s.factions].sort((a,b)=>score(s,b.id)-score(s,a.id)).map(x=>'<p class="route-row">'+FACTIONS[x.id].name+' · '+score(s,x.id)+' 명성</p>').join(''))+
  '<footer class="result-actions">'+act('open-journal','연대기 읽기')+act('title','메인 메뉴')+'</footer>';
 }
 return '';
}
function openPanel(name,restore=true){
 const target=document.querySelector('#overlay');
 if(!target)return;
 if(restore&&!panel)modalReturn=document.activeElement;
 panel=name;target.innerHTML='<div class="veil" data-ui="close"></div><section class="folio folio-'+name+'" aria-modal="true" role="dialog" aria-labelledby="folio-title"><header><div><p class="eyebrow">'+(s&&page==='game'?era():'TIDAL CHRONICLE')+'</p><h2 id="folio-title">'+tabs[name]+'</h2></div>'+act('close','×','class="close" aria-label="닫기"')+'</header><div class="folio-body">'+content(name)+'</div></section>';
 document.querySelector('.folio .close').focus({preventScroll:true});
}
function closePanel(){
 if(!panel)return;
 panel='';document.querySelector('#overlay').replaceChildren();modalReturn?.focus?.({preventScroll:true});
}
function apply(cmd){
 const result=action(s,s.player,cmd,true);
 if(!result.ok){notify(result.reason);return;}
 audio.cue(cmd.type==='build'||cmd.type==='charter'?'build':'select');
 render();if(cmd.type==='build'||cmd.type==='charter')atlas.pulse(cmd.id,'build');if(panel){const y=document.querySelector('.folio-body').scrollTop;openPanel(panel,false);document.querySelector('.folio-body').scrollTop=y;}
 notify(result.label);saveAuto();
}
function turn(){
 if(!s||advancing)return;
 if(s.ended){openPanel('result');return;}
 advancing=true;
 const before=era();advance(s);render();atlas.pulse();
 const flood=s.cities.some(c=>c.owner===s.player&&c.flood);
 audio.scene(!s.ended,s.turn<11?0:s.turn<21?1:2);
 audio.cue(s.ended?'end':before!==era()?'era':flood?'danger':'turn');
 const ours=s.cities.filter(c=>c.owner===s.player);
 audio.water(ours.reduce((sum,c)=>sum+(s.flow[c.id]?.out??0),0)/ours.length);
 if(s.ended)openPanel('result');
 else if(before!==era())notify(era()+' · '+(s.turn===11?'도시 헌장을 새길 수 있습니다.':'유산을 선포할 수 있습니다.'));
 else if(flood)notify('범람 · 지난 철 기록을 확인하세요.');
 saveAuto();
 setTimeout(()=>{advancing=false;},prefs.motion?430:85);
}
function fullscreen(){
 if(document.fullscreenElement){document.exitFullscreen().catch(()=>notify('전체 화면을 종료할 수 없습니다.'));return;}
 document.documentElement.requestFullscreen?.().catch(()=>notify('이 브라우저에서 전체 화면을 열 수 없습니다.'));
}
async function use(name){
 if(name.startsWith('open-')){openPanel(name.slice(5));audio.cue('select');return;}
 if(name.startsWith('view-')){view=name.slice(5);render();return;}
 switch(name){
 case 'new':showSetup();break;
 case 'training':showSetup(true);break;
 case 'title':showTitle();refreshSlot();break;
 case 'begin':await beginAndSave(newGame(setup),document.querySelector('#guide-switch').checked);break;
 case 'begin-trial':begin(newGame({trial:document.querySelector('input[name="trial"]:checked').value}));break;
 case 'resume':if(slot&&validSave(slot.state))begin(structuredClone(slot.state));else notify('기록을 읽을 수 없습니다.');break;
 case 'close':closePanel();break;
 case 'advance':turn();break;
 case 'home':{const home=s.cities.find(c=>c.owner===s.player);atlas.center(home.id);select(home.id);break;}
 case 'zoom-in':atlas.zoom(1.2);break;
 case 'zoom-out':atlas.zoom(1/1.2);break;
 case 'fullscreen':fullscreen();break;
 case 'guide-close':guideActive=false;renderGuide();break;
 case 'guide-next':if(++guide>=tutorial.length)guideActive=false;renderGuide();break;
 case 'save':try{await writeSlot('manual',structuredClone(s));notify('수동 기록을 저장했습니다.');}catch{notify('기록을 저장할 수 없습니다.');}break;
 case 'load':try{const v=await readSlot('manual');if(v&&validSave(v.state))await beginAndSave(v.state);else notify('수동 기록이 없습니다.');}catch{notify('기록을 읽을 수 없습니다.');}break;
 case 'export':download(s);break;
 case 'import':{
  const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
  input.onchange=async()=>{try{const file=input.files[0];if(!file||file.size>3_000_000)throw Error();const data=JSON.parse(await file.text());if(data.game!=='tidal-chronicle'||!validSave(data.state))throw Error();await beginAndSave(data.state,false,'기록을 불러왔습니다.');}catch{notify('유효한 연대기 파일이 아닙니다.');}};
  input.click();break;
 }
 }
}
app.addEventListener('click',e=>{
 const el=e.target.closest('[data-cmd],[data-ui]');
 if(!el||el.disabled)return;
 if(el.dataset.cmd){apply(JSON.parse(el.dataset.cmd));return;}
 use(el.dataset.ui);
});
app.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='motion'){prefs.motion=el.checked;app.classList.toggle('reduced',!prefs.motion);putSettings(prefs);render();return;}
 if(page!=='setup'||!(el.name in setup))return;
 setup[el.name]=el.name==='difficulty'?el.value:Number(el.value);
 if(el.name==='map')document.querySelector('#map-desc').textContent=MAPS[setup.map].description;
});
app.addEventListener('input',e=>{
 if(e.target.id!=='volume')return;
 prefs.volume=Number(e.target.value);audio.set(prefs.volume);putSettings(prefs);document.querySelector('#volume-value').textContent=prefs.volume+'%';
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(panel)closePanel();else if(page==='game')openPanel('pause');else if(page==='setup')showTitle();return;}
 if(panel&&e.key==='Tab'){
  const focus=[...document.querySelectorAll('.folio button:not(:disabled),.folio input,.folio select')];
  if(e.shiftKey&&document.activeElement===focus[0]){e.preventDefault();focus.at(-1)?.focus();}
  else if(!e.shiftKey&&document.activeElement===focus.at(-1)){e.preventDefault();focus[0]?.focus();}
  return;
 }
 if(page!=='game'||panel||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,select,textarea'))return;
 const key=e.key.toLowerCase(), move={arrowleft:[-75,0],arrowright:[75,0],arrowup:[0,-75],arrowdown:[0,75]};
 if(move[key]){e.preventDefault();atlas.pan(...move[key]);}
 else if(key==='+'||key==='=')atlas.zoom(1.2);
 else if(key==='-')atlas.zoom(1/1.2);
 else if(key==='home'){e.preventDefault();use('home');}
 else if(key==='enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();turn();}
 else if(key==='f')fullscreen();
 else{const target=controls.find(x=>x[2].toLowerCase()===key);if(target)openPanel(target[0]);}
});
app.classList.toggle('reduced',!prefs.motion);
showTitle();refreshSlot();
