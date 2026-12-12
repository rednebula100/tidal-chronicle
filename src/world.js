export const FACTIONS = [
  {name:'여울의 수호회', short:'여울', color:'#6bb8a6', motto:'물을 머금는 자가 내일을 지킨다.', goal:'공존', bonus:'수문 재료 비용 −1'},
  {name:'황토의 기록원', short:'황토', color:'#deab6d', motto:'돌보다 오래 남는 이름을 새긴다.', goal:'지식', bonus:'연구 지식 비용 −1'},
  {name:'청돛 연맹', short:'청돛', color:'#88afd7', motto:'먼 기슭도 물길을 따라 이웃이 된다.', goal:'교역', bonus:'활성 교역로당 재료 +1'}
];

export const MAPS = [
 {name:'갈림굽이', description:'두 상류가 합류하는 분지. 높은 둑과 낮은 항구가 맞닿는다.', lines:[[ [1,3],[3,4],[5,6],[7,7],[9,8],[11,8],[13,9],[16,10],[18,11] ],[[7,1],[8,4],[9,8]]], towns:[[3,4],[8,4],[13,9]], accent:0},
 {name:'세 개의 둑', description:'비가 어긋나는 세 지류. 합류점의 결정이 넓게 번진다.', lines:[[[1,2],[3,4],[5,5],[7,7],[9,8],[10,9],[12,10],[15,11],[18,13]],[[8,1],[9,4],[9,8]],[[15,1],[13,4],[12,10]]], towns:[[3,4],[9,4],[15,11]], accent:1},
 {name:'유리 삼각주', description:'하류 항행의 길목과 상류 지식의 거점이 멀리 떨어져 있다.', lines:[[[0,2],[2,4],[5,6],[7,6],[9,7],[11,9],[13,9],[15,10],[18,11]],[[10,0],[10,3],[9,7]],[[11,9],[11,12],[13,14]]], towns:[[2,4],[10,3],[15,10]], accent:2}
];

export const TECH = {
 farming:['범람 농법',3,[],'도시마다 곡식 +1. 곡창을 건설할 수 있다.'],
 masonry:['층돌 쌓기',3,[],'공방과 제방을 건설할 수 있다.'],
 navigation:['물길 항법',3,[],'나루를 건설할 수 있다.'],
 hydraulics:['수위 역학',4,['masonry'],'완충 수문을 건설할 수 있다.'],
 surveying:['별과 지평선',4,['farming'],'관측소를 건설하고 정찰 반경을 넓힌다.'],
 markets:['조수 장부',5,['navigation'],'교역로를 연결하고 등대를 건설할 수 있다.'],
 archives:['점토 문장',5,['surveying'],'기록관을 건설할 수 있다.'],
 irrigation:['되살아나는 들',5,['hydraulics','farming'],'회복 정원을 건설하고 건기에 곡식 +1.'],
 federation:['유역 헌장',6,['markets','archives'],'조약 활성 시 지식 +1.']
};

export const BUILD = {
 granary:['곡창',3,'farming','매 턴 이 도시의 곡식 +2.'],
 workshop:['공방',4,'masonry','매 턴 이 도시의 재료 +1.'],
 gate:['완충 수문',4,'hydraulics','홍수 때 물을 저장하고 건기에 방류한다.'],
 levee:['계단 제방',3,'masonry','정착지의 범람 한계 +2.'],
 port:['나루',3,'navigation','항행 가능한 교역의 출발점.'],
 observatory:['석영 관측소',4,'surveying','매 턴 지식 +1.'],
 lighthouse:['조석 등대',5,'markets','교역 유산에 필요한 항해의 표지. 나루 필요.'],
 archive:['점토 기록관',5,'archives','지식 유산에 필요한 기억의 보관소. 관측소 필요.'],
 garden:['회복 정원',5,'irrigation','공존 유산에 필요한 공동 작업의 결실. 제방 필요.']
};

export const CHARTER = {port:['항구 헌장','port','교역 재료 +1'], academic:['학술 헌장','observatory','지식 +1'], levee:['범람원 헌장','levee','범람 한계 +1, 곡식 +1']};
export const SEASONS = ['해빙','물오름','볕마름','갈수'];
export const POLICY = {buffer:'완충',pass:'통과',store:'저장',release:'방류'};
export const LEGACIES = ['교역','지식','공존'];
export const key = (q,r) => q+','+r;
export const hexDistance = (a,b) => (Math.abs(a.q-b.q)+Math.abs(a.r-b.r)+Math.abs(a.q+a.r-b.q-b.r))/2;
export function rng(seed) {
  let value=seed|0;
  return ()=>{value=(Math.imul(value,1664525)+1013904223)|0;return (value>>>0)/4294967296;};
}

const boards = new Map();
export function makeBoard(s) {
 const signature=[s.map,s.seed,s.width,s.height,s.trial||0].join("|");
 if(boards.has(signature))return boards.get(signature);
 const tiles=[];
 const random=rng(7301+s.map*123+s.seed*31);
 for(let r=0;r<s.height;r++)for(let q=0;q<s.width;q++){
   const t={q,r,id:key(q,r)};
   const gap=Math.min(...s.nodes.map(node=>hexDistance(node,t)));
   const ridge=Math.sin(q*.75+r*.34)*.34+Math.cos(q*.31-r*.91)*.3+random()*.42;
   t.terrain=gap<1?'river':gap<2?'meadow':ridge>.61?'ridge':ridge>.33?'wood':'plain';
   t.resource=gap>0&&random()>.87?(t.terrain==='ridge'?'석영':t.terrain==='wood'?'삼나무':'점토'):'';
   t.relic=gap>0&&t.terrain!=='ridge'&&random()>.975;
   tiles.push(t);
 }
 boards.set(signature,tiles);
 return tiles;
}

function river(lines) {
 const entries=new Map();

 lines.forEach((line,stream)=>line.forEach(([q,r],i)=>{
  const id=key(q,r);
  if(!entries.has(id)){
   entries.set(id,{id,q,r,region:stream,base:i===0?2:i===2&&stream===0?1:0,cap:4,next:line[i+1]?key(...line[i+1]):null});

  }
 }));
 const nodes=[...entries.values()];
 const ordered=[];
 const pending=new Set(nodes.map(n=>n.id));
 while(pending.size){
  const node=nodes.find(n=>pending.has(n.id)&&!nodes.some(u=>pending.has(u.id)&&u.next===n.id));
  if(!node)throw Error('유역에 순환 경로가 있습니다.');
  const sourceFlow = node.base + ordered.filter(up => up.next === node.id).reduce((sum, up) => sum + up.nominal, 0);
  node.nominal=sourceFlow; node.cap=Math.max(3,sourceFlow+(sourceFlow>2?0:1));
  ordered.push(node);
  pending.delete(node.id);
 }
 return ordered;
}

const trialNodes = [
 {id:'1,2',q:1,r:2,base:2,cap:3,region:0,next:'2,2'},
 {id:'2,1',q:2,r:1,base:0,cap:3,region:1,next:'2,2'},
 {id:'2,2',q:2,r:2,base:0,cap:4,region:2,next:'3,2'},
 {id:'3,2',q:3,r:2,base:1,cap:4,region:2,next:'4,2'},
 {id:'4,2',q:4,r:2,base:0,cap:4,region:2,next:null}
];
const names=[['숨돌','보랏재','서리마루'],['해진','달무늬','솔각'],['반달포','흰돛','유리곶']];
function city(id,owner,index,plots=[]){
 return {id,owner,name:names[owner][index],pop:2,food:2,buildings:[],charter:null,gate:'buffer',pool:0,plots, flood:false,famine:false};
}

export function newGame({map=0,seed=1,faction=0,site=0,trial=null,difficulty='standard'}={}){
 const s={version:1,map,seed,player:faction,turn:1,orders:3,width:19,height:15,limit:trial?8:36,difficulty,trial,nodes:trial?trialNodes.map(n=>({...n})):river(MAPS[map].lines), cities:[], factions:[], routes:[], treaties:[], known:[[],[],[]], history:[], events:[], ledger:[], flow:{}, overrides:{}, ended:null};
 s.factions=FACTIONS.map((_,id)=>({id,material:8,science:3,tech:[],renown:0,legacy:null,rescues:[],scout:null,relics:[],lastOrders:[]}));
 if(trial){
  s.player=0;s.width=7;s.height=5;s.cities=[city('1,2',0,0),city('4,2',0,1)];
  s.cities.forEach(c=>c.buildings.push('port'));
  if(trial!=='C')s.cities[0].buildings.push('gate');
  s.cities[0].gate=trial==='A'?'pass':'buffer';
  s.factions[0].tech.push('navigation','markets');
  s.routes=[{id:'1,2|4,2',a:'1,2',b:'4,2',owner:0,active:false,reason:''}];
 }else{
  const starts=MAPS[map].towns;
  for(let index=0;index<3;index++){
   const owner=(faction+index)%3;
   const id=key(...starts[(index+site)%3]);
   s.cities.push(city(id,owner,0));
   s.factions[owner].scout=id;
   reveal(s,owner,id,owner===s.player?4:5);
  }
 }
 s.flow=forecast(s);
 return s;
}

export function weather(s,turn=s.turn){
 if(s.trial)return [[0,0,0],[0,0,0],[0,0,0],[2,0,0],[-1,0,-1],[-1,0,-1],[1,1,0],[0,0,0]][turn-1]??[0,0,0];
 const pattern=[[0,0,0],[1,0,0],[2,1,0],[0,1,1],[-1,0,0],[-1,-1,0],[-1,0,-1],[0,-1,0],[1,1,1],[0,1,0],[0,0,0],[-1,0,-1]];
 const offset=turn<=3?0:(s.seed-1)*3+s.map;
 return pattern[(turn-1+offset)%pattern.length];
}

export function forecast(s,turn=s.turn,skipOverrides=false){
 const rain=weather(s,turn), flow={};
 for(const n of s.nodes){
  const upstream=s.nodes.filter(u=>u.next===n.id).reduce((sum,u)=>sum+flow[u.id].out,0);
  const inflow=Math.max(0,n.base+(s.trial||n.base>1?rain[n.region]??0:0))+upstream;
  const c=s.cities.find(x=>x.id===n.id);
  const hasGate=c?.buildings.includes('gate');
  const policy=hasGate?(!skipOverrides&&s.overrides[n.id]||c.gate):'pass';
  let pool=c?.pool??0,out=inflow;
  if(policy==='store'||policy==='buffer'&&inflow>n.cap){
   const delta=Math.min(2,inflow,4-pool);out-=delta;pool+=delta;
  }else if(policy==='release'||policy==='buffer'&&inflow<2){
   const delta=Math.min(2,pool);out+=delta;pool-=delta;
  }
  const buffer=(c?.buildings.includes('levee')?2:0)+(c?.charter==='levee'?1:0);
  flow[n.id]={inflow,out,pool,policy,cap:n.cap,dry:out<2,flood:out>n.cap,cityFlood:out>n.cap+buffer,next:n.next};
 }
 return flow;
}
function tileOf(id){
 const [q,r]=id.split(',').map(Number);return {q,r};
}
export function reveal(s,owner,id,radius){
 const from=tileOf(id),list=new Set(s.known[owner]);
 for(let r=0;r<s.height;r++)for(let q=0;q<s.width;q++)if(hexDistance(from,{q,r})<=radius)list.add(key(q,r));
 s.known[owner]=[...list];
}
export function visible(s,owner,id){return s.trial||s.known[owner].includes(id);}
export function routePath(s,a,b){
 const downstream=(from,to)=>{
  const path=[];let n=from;
  while(n){path.push(n);if(n===to)return path;n=s.nodes.find(x=>x.id===n)?.next;}
  return null;
 };
 return downstream(a,b)||downstream(b,a);
}
function treaty(s,a,b){
 return s.treaties.find(t=>t.a===Math.min(a,b)&&t.b===Math.max(a,b)&&t.until>=s.turn);
}
export function routeStatus(s,flow,a,b){
 const path=routePath(s,a,b);
 if(!path)return '같은 항행 줄기가 필요합니다.';
 const x=s.cities.find(c=>c.id===a),y=s.cities.find(c=>c.id===b);
 if(!x?.buildings.includes('port')||!y?.buildings.includes('port'))return '양쪽에 나루가 필요합니다.';
 if(x.owner!==y.owner&&!treaty(s,x.owner,y.owner))return '상대 문명과 수운 협약이 필요합니다.';
 const problem=path.find(n=>flow[n]?.dry||flow[n]?.flood);
 return problem?(flow[problem].dry?'갈수로 항행 중단':'범람으로 항행 중단'):'';
}
const fail=(reason)=>({ok:false,reason});
const good=(label)=>({ok:true,label});
const prerequisites={lighthouse:'port',archive:'observatory',garden:'levee'};
export function action(s,owner,cmd,apply=false){
 const f=s.factions[owner],c=s.cities.find(x=>x.id===cmd.id), node=s.nodes.find(n=>n.id===cmd.id);
 if(s.ended)return fail('이미 연대기가 끝났습니다.');
 if(owner===s.player&&s.orders<1)return fail('이번 철의 명령을 모두 사용했습니다.');
 if(s.trial&&cmd.type!=='gate')return fail('시험 유역에서는 수문만 조작합니다.');
 const owned=c?.owner===owner;
 let label,perform;
 const material=(cost)=>f.material>=cost;
 switch(cmd.type){
 case 'research': {
  const item=TECH[cmd.item];
  if(!item||f.tech.includes(cmd.item))return fail('이미 알아낸 연구입니다.');
  if(!item[2].every(k=>f.tech.includes(k)))return fail('선행 연구가 필요합니다.');
  const cost=Math.max(1,item[1]-(owner===1?1:0));
  if(f.science<cost)return fail('지식 '+cost+' 필요');
  label=item[0]+' 연구';perform=()=>{f.science-=cost;f.tech.push(cmd.item);};break;
 }
 case 'build':{
  const item=BUILD[cmd.item];
  if(!owned||!item||c.buildings.includes(cmd.item))return fail('건설할 수 없습니다.');
  if(!f.tech.includes(item[2]))return fail(TECH[item[2]][0]+' 연구 필요');
  if(prerequisites[cmd.item]&&!c.buildings.includes(prerequisites[cmd.item]))return fail(BUILD[prerequisites[cmd.item]][0]+' 필요');
  const cost=item[1]-(cmd.item==='gate'&&owner===0?1:0);
  if(!material(cost))return fail('재료 '+cost+' 필요');
  label=c.name+'에 '+item[0]+' 건설';perform=()=>{f.material-=cost;c.buildings.push(cmd.item);};break;
 }
 case 'gate':
  if(!owned||!c.buildings.includes('gate')||!POLICY[cmd.item])return fail('우리 수문에서만 설정할 수 있습니다.');
  if(s.trial==='C')return fail('이 시험에는 수문이 없습니다.');
  if(cmd.once&&s.overrides[c.id]===cmd.item||!cmd.once&&c.gate===cmd.item)return fail('이미 적용된 수문 명령입니다.');
  label=c.name+' 수문 '+POLICY[cmd.item]+(cmd.once?' · 한 철':' · 상시');
  perform=()=>{if(cmd.once)s.overrides[c.id]=cmd.item;else c.gate=cmd.item;};break;
 case 'settle':{
  const ownedCities=s.cities.filter(x=>x.owner===owner);
  if(c||!node||!visible(s,owner,cmd.id))return fail('발견한 빈 강변에만 정착할 수 있습니다.');
  if(ownedCities.length>=3)return fail('도시 상한 3');
  if(!material(7))return fail('재료 7 필요');
  if(ownedCities.every(x=>hexDistance(tileOf(x.id),node)>5))return fail('가장 가까운 우리 도시에서 5칸 이내 필요');
  label=names[owner][ownedCities.length]+' 개척';
  perform=()=>{f.material-=7;s.cities.push(city(cmd.id,owner,ownedCities.length));reveal(s,owner,cmd.id,3);};break;
 }
 case 'scout': {
  if(!f.scout||!cmd.id)return fail('정찰대를 배치할 수 없습니다.');
  if(cmd.id===f.scout||hexDistance(tileOf(f.scout),tileOf(cmd.id))>3)return fail('정찰대에서 1–3칸 범위 필요');
  const t=makeBoard(s).find(x=>x.id===cmd.id);
  if(!t||t.terrain==='ridge')return fail('험산은 지날 수 없습니다.');
  label='정찰대 이동';
  perform=()=>{f.scout=cmd.id;reveal(s,owner,cmd.id,f.tech.includes('surveying')?4:3);if(t.relic&&!f.relics.includes(cmd.id)){f.relics.push(cmd.id);f.science+=3;s.events.push('정찰대가 옛 수위문을 발견했다. 지식 +3');}};break;
 }
 case 'plot':{
  const tile=makeBoard(s).find(x=>x.id===cmd.id);
  const close=s.cities.find(x=>x.owner===owner&&x.plots.length<3&&hexDistance(tileOf(x.id),tileOf(cmd.id))===1);
  if(!tile||!close||tile.terrain==='river'||s.cities.some(x=>x.plots.includes(cmd.id)))return fail('우리 도시 옆의 빈 땅이 필요합니다.');
  if(!material(2))return fail('재료 2 필요');
  label=close.name+' 곁에 '+({wood:'벌목지',ridge:'채석장',plain:'밭',meadow:'논'}[tile.terrain])+' 조성';
  perform=()=>{f.material-=2;close.plots.push(cmd.id);};break;
 }
 case 'charter':{
  const item=CHARTER[cmd.item];
  if(!owned||!item||c.charter)return fail('헌장은 도시마다 하나만 새깁니다.');
  if(s.turn<11||c.pop<3||!c.buildings.includes(item[1]))return fail('11철, 인구 3, '+BUILD[item[1]][0]+' 필요');
  if(!material(2))return fail('재료 2 필요');
  label=c.name+'의 '+item[0];perform=()=>{f.material-=2;c.charter=cmd.item;};break;
 }
 case 'treaty':{
  const other=Number(cmd.item);
  if(owner===other||!s.factions[other]||!s.cities.some(x=>x.owner===other&&visible(s,owner,x.id)))return fail('먼저 상대 도시를 발견해야 합니다.');
  const active=treaty(s,owner,other);
  if(active&&active.until>s.turn+2)return fail('이미 협약 중입니다.');
  if(!material(2))return fail('재료 2 필요');
  label=FACTIONS[other].short+'와 수운 협약';
  perform=()=>{f.material-=2;s.treaties=s.treaties.filter(t=>!(t.a===Math.min(owner,other)&&t.b===Math.max(owner,other)));s.treaties.push({a:Math.min(owner,other),b:Math.max(owner,other),start:s.turn,until:s.turn+8});f.rescues=[...new Set([...f.rescues,s.turn])];};break;
 }
 case 'route':{
  if(!owned||!f.tech.includes('markets'))return fail('우리 나루와 조수 장부가 필요합니다.');
  const reason=routeStatus(s,forecast(s),cmd.id,cmd.item);
  if(reason&&!(reason.startsWith('갈수')||reason.startsWith('범람')))return fail(reason);
  const id=[cmd.id,cmd.item].sort().join('|');
  if(cmd.id===cmd.item||s.routes.some(r=>r.id===id))return fail('이미 연결했거나 같은 나루입니다.');
  if(!material(2))return fail('재료 2 필요');
  label=c.name+'에서 '+s.cities.find(x=>x.id===cmd.item).name+'로 수로 개통';
  perform=()=>{f.material-=2;s.routes.push({id,a:cmd.id,b:cmd.item,owner,active:false,reason:reason||'첫 출항 대기'});};break;
 }
 case 'legacy':{
  if(!LEGACIES.includes(cmd.item)||f.legacy||s.turn<21||s.turn>34)return fail('21–34철에 유산 하나를 선포할 수 있습니다.');
  const rules=legacyRules(s,owner,cmd.item);
  if(!rules[0].ok)return fail(rules[0].label);
  label=cmd.item+' 유산 선포';perform=()=>{f.legacy={name:cmd.item,start:s.turn,checks:[]};};break;
 }
 default:return fail('알 수 없는 명령입니다.');
 }
 if(apply){perform();if(owner===s.player){s.orders--;s.events.push(label);}f.lastOrders.push(label);}
 return good(label);
}

export function legacyRules(s,owner,name,flow=s.flow){
 const f=s.factions[owner],cities=s.cities.filter(c=>c.owner===owner);
 const rule=(label,ok)=>({label,ok});
 if(name==='교역'){
  const routes=s.routes.filter(r=>r.owner===owner&&!routeStatus(s,flow,r.a,r.b));
  return [rule('등대와 항구 헌장이 필요합니다.',cities.some(c=>c.buildings.includes('lighthouse')&&c.charter==='port')),rule('활성 교역로 2개',routes.length>=2),rule('교역망에 도시 3곳',new Set(routes.flatMap(r=>[r.a,r.b])).size>=3)];
 }
 if(name==='지식'){
  const found=new Set(s.cities.filter(c=>c.owner!==owner&&visible(s,owner,c.id)).map(c=>c.owner));
  return [rule('기록관과 학술 헌장이 필요합니다.',cities.some(c=>c.buildings.includes('archive')&&c.charter==='academic')),rule('연구 5개',f.tech.length>=5),rule('이웃 두 문명 또는 유물 + 총인구 7',(found.size>=2||f.relics.length>0)&&cities.reduce((sum,c)=>sum+c.pop,0)>=7)];
 }
 const downstream=cities.flatMap(c=>s.nodes.filter(n=>c.id!==n.id&&routePath(s,c.id,n.id)?.[0]===c.id));
 return [rule('회복 정원과 범람원 헌장이 필요합니다.',cities.some(c=>c.buildings.includes('garden')&&c.charter==='levee')),rule('서로 다른 2철에 협약 또는 구조',f.rescues.length>=2),rule('자국 도시 안전 및 정상 하류',cities.every(c=>!flow[c.id]?.cityFlood&&!c.famine)&&downstream.some(n=>flow[n.id]?.out>=2&&!flow[n.id]?.flood))];
}

function aiOptions(s,owner){
 const f=s.factions[owner],cities=s.cities.filter(c=>c.owner===owner),goal=FACTIONS[owner].goal, choices=[];
 const flow=forecast(s), board=makeBoard(s);
 const unknownCities=s.cities.filter(c=>c.owner!==owner&&!visible(s,owner,c.id));
 const foodShort=cities.some(c=>c.food<5||c.pop<3);
 const savingForExpansion=cities.length<2&&s.turn<=13&&f.material<7;
 const add=(weight,type,id,item,extra={})=>{
  if(savingForExpansion&&(['plot','treaty','route'].includes(type)||type==='build'&&!['levee','workshop'].includes(item)))return;
  choices.push({weight,cmd:{type,id,item,...extra}});
 };
 const techs=goal==='공존'?['masonry','farming','hydraulics','irrigation','navigation']:goal==='지식'?['farming','surveying','archives','masonry','navigation']:['navigation','markets','masonry','farming','hydraulics'];
 techs.forEach((item,i)=>add(39-i*3,'research',null,item));
 Object.keys(TECH).forEach(item=>add(10,'research',null,item));
 const theme=goal==='공존'?['levee','gate','garden','granary']:goal==='지식'?['observatory','archive','granary','workshop']:['port','lighthouse','workshop','granary'];
 for(const c of cities){
  theme.forEach((item,i)=>add(42-i*2,'build',c.id,item));
  if(flow[c.id].cityFlood||c.flood)add(68,'build',c.id,'levee');
  if(c.buildings.includes('gate')&&!s.overrides[c.id]&&s.turn>=7){
   const affected=s.routes.filter(r=>r.owner===owner&&routePath(s,r.a,r.b)?.includes(c.id));
   const safety=f=>cities.reduce((sum,t)=>sum-(f[t.id].cityFlood?5:0)-(f[t.id].dry?2:0),0)+affected.reduce((sum,r)=>sum+(!routeStatus(s,f,r.a,r.b)?(goal==='교역'?6:2):0),0);
   for(const item of ['store','release','pass']){
    const projected=forecast({...s,overrides:{...s.overrides,[c.id]:item}});
    const benefit=safety(projected)-safety(flow);
    if(benefit>=4)add(59+benefit,'gate',c.id,item,{once:true});
   }
  }
  if(foodShort||c.food<3)add(49,'build',c.id,'granary');
  if(c.plots.length<3&&foodShort){
   for(const t of board.filter(t=>hexDistance(t,tileOf(c.id))===1&&['plain','meadow'].includes(t.terrain))){
    add(goal==='지식'?44:25,'plot',t.id);
   }
  }
  add(58,'charter',c.id,goal==='공존'?'levee':goal==='지식'?'academic':'port');
  for(const n of s.nodes.filter(n=>!s.cities.some(c=>c.id===n.id))){
   const onNetwork=cities.some(c=>routePath(s,c.id,n.id));
   const strength=n.nominal>=4&&n.nominal<=6?4:0;
   const weight=(cities.length===1?65:38)+(goal==='교역'&&onNetwork?10:0)+strength-(flow[n.id].cityFlood?6:0);
   add(weight,'settle',n.id);
  }
  for(const d of s.cities.filter(y=>y.id!==c.id)){
   add(goal==='교역'?52:22,'route',c.id,d.id);
   add(goal==='공존'?37:24,'treaty',null,d.owner);
  }
 }
 if(f.scout){
  const current=tileOf(f.scout), radius=f.tech.includes('surveying')?4:3;
  const options=board.filter(t=>!visible(s,owner,t.id)&&hexDistance(t,current)<=radius+3);
  const nearby=board.filter(t=>t.terrain!=='ridge'&&hexDistance(t,current)<=3&&t.id!==f.scout);
  for(const t of nearby){
   const discoveries=options.filter(x=>hexDistance(t,x)<=radius).length;
   const relic=t.relic&&!f.relics.includes(t.id);
   const contacts=unknownCities.filter(c=>hexDistance(t,tileOf(c.id))<=radius).length;
   const scoutingValue=14+Math.min(14,discoveries*.45)+contacts*(goal==='지식'?16:6)+(relic?(goal==='지식'?29:15):0);
   if(discoveries||relic||contacts)add(scoutingValue,'scout',t.id);
  }
 }
 if(legacyRules(s,owner,goal,forecast(s)).every(r=>r.ok))add(100,'legacy',null,goal);
 return choices.sort((a,b)=>b.weight-a.weight);
}

export function bestOrder(s,owner){
 return aiOptions(s,owner).find(x=>action(s,owner,x.cmd).ok)?.cmd??null;
}

export function score(s,owner){
 const f=s.factions[owner],cities=s.cities.filter(c=>c.owner===owner);
 return f.renown+cities.reduce((sum,c)=>sum+c.pop*2+c.buildings.length+(c.charter?4:0),0)+f.tech.length*2+f.relics.length*3;
}

export function advance(s){
 if(s.ended)return s;
 s.factions.forEach(f=>{if(f.id!==s.player)f.lastOrders=[];});
 if(!s.trial){
  const rivals=s.factions.filter(f=>f.id!==s.player);
  if(s.turn%2===0)rivals.reverse();
  for(let i=0;i<(s.difficulty==='relaxed'?2:3);i++)for(const f of rivals){
   const best=bestOrder(s,f.id);
   if(best)action(s,f.id,best,true);
  }
 }
 const flow=forecast(s),pass=forecast({...s,overrides:{},cities:s.cities.map(c=>({...c,gate:'pass'}))});
 const board=makeBoard(s), events=[...s.events], changes=[];
 for(const x of s.routes){
  x.reason=routeStatus(s,flow,x.a,x.b);
  const active=!x.reason;
  if(active!==x.active&&x.owner===s.player)events.push(active?'교역선이 물길에 올랐다.':'교역선 대기 · '+x.reason);
  x.active=active;
  if(active&&!s.trial){
   const f=s.factions[x.owner];f.material+=1+(x.owner===2?1:0)+(s.cities.find(c=>c.id===x.a)?.charter==='port'?1:0);
   if(s.turn%3===0)f.renown++;
  }
 }
 for(const c of s.cities){
  const f=s.factions[c.owner],water=flow[c.id];
  const was=c.pop;
  c.pool=water.pool;c.flood=water.cityFlood;
  const safe=!water.dry&&!c.flood;
  if(safe&&pass[c.id].cityFlood&&s.cities.some(u=>u.owner===c.owner&&u.buildings.includes('gate')))f.rescues=[...new Set([...f.rescues,s.turn])];
  if(!s.trial){
   const plots=c.plots.map(id=>board.find(t=>t.id===id));
   const count=(...k)=>plots.filter(t=>k.includes(t.terrain)).length;
   c.food+=(safe?4:water.dry?2:1)+(f.tech.includes('farming')?1:0)+(c.buildings.includes('granary')?2:0)+(c.charter==='levee'?1:0)+(water.dry&&f.tech.includes('irrigation')?1:0)+count('plain','meadow')-c.pop;
   f.material+=1+count('wood','ridge')+(c.buildings.includes('workshop')?1:0);
   f.science+=(s.turn%2===0?1:0)+(c.buildings.includes('observatory')?1:0)+(c.charter==='academic'?1:0);
   if(c.flood){c.food-=2;f.material=Math.max(0,f.material-1);}
   c.famine=c.food<0;
   if(c.famine){c.pop=Math.max(1,c.pop-1);c.food=0;}
   const threshold=5+c.pop*3;
   if(c.food>=threshold&&c.pop<5){c.food-=threshold;c.pop++;}
   c.food=Math.min(16,c.food);
  }
  if(c.owner===s.player&&c.flood)events.push(c.name+'에 범람 · 식량과 재료 손실');
  if(c.owner===s.player&&was!==c.pop)events.push(c.name+' 인구 '+was+' → '+c.pop);
  if(was!==c.pop||c.flood)changes.push({id:c.id,pop:c.pop-was,flood:c.flood});
 }
 for(const f of s.factions){
  if(f.tech.includes('federation')&&s.treaties.some(t=>t.until>=s.turn&&(t.a===f.id||t.b===f.id)))f.science++;
  if(f.legacy){
   const l=f.legacy;
   l.checks.push(legacyRules(s,f.id,l.name,flow).every(r=>r.ok));
   if(l.checks.length===3&&(!l.checks[2]||l.checks.filter(Boolean).length<2)){
    if(f.id===s.player)events.push(l.name+' 유산의 조건이 깨졌다. 34철까지 다시 선포할 수 있다.');
    f.legacy=null;
   }
  }
 }
 s.flow=flow;
 s.ledger.push({turn:s.turn,weather:weather(s),flow,events,changes,routes:s.routes.map(r=>({id:r.id,active:r.active,reason:r.reason}))});
 s.history.push({turn:s.turn,events,known:s.factions.map(f=>score(s,f.id))});
 const eligible=s.factions.filter(f=>f.legacy?.checks.length===3&&f.legacy.checks[2]&&f.legacy.checks.filter(Boolean).length>=2);
 const rank=(arr)=>[...arr].sort((a,b)=>score(s,b.id)-score(s,a.id)||b.rescues.length-a.rescues.length||a.id-b.id)[0];
 if(s.turn===s.limit||eligible.length){
  const winner=s.trial?null:rank(eligible.length?eligible:s.factions);
  s.ended={winner:winner?.id??null,title:s.trial?'시험 유역 기록':eligible.length?winner.legacy.name+'의 유산':'유역의 명성',turn:s.turn};
 }else{
  s.turn++;s.orders=3;s.overrides={};s.events=[];s.factions[s.player].lastOrders=[];
 }
 return s;
}
