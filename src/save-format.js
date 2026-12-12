import {newGame,MAPS,FACTIONS,TECH,BUILD,CHARTER,POLICY,LEGACIES} from './world.js';

const integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const has=(object,key)=>typeof key==='string'&&Object.hasOwn(object,key);
const list=(x,limit,check)=>Array.isArray(x)&&x.length<=limit&&x.every(check);
const text=x=>typeof x==='string'&&x.length<=140&&!/[<>&]/.test(x);
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const party=x=>integer(x,0,FACTIONS.length-1);
const mark=x=>integer(x,1,36);
const boolean=x=>typeof x==='boolean';
const amount=x=>integer(x,0,100000);

export function validSave(s){
 if(!record(s)||s.version!==1||s.trial!==null||!mark(s.turn)||!party(s.player)||!integer(s.map,0,MAPS.length-1)||!integer(s.seed,1,4)||!integer(s.orders,0,3)||s.limit!==36||s.width!==19||s.height!==15||!['standard','relaxed'].includes(s.difficulty))return false;
 const world=newGame({map:s.map,seed:s.seed});
 const nodeIds=new Set(world.nodes.map(n=>n.id));
 const plot=id=>{
  if(typeof id!=='string'||!/^\d{1,2},\d{1,2}$/.test(id))return false;
  const [q,r]=id.split(',').map(Number);
  return q<s.width&&r<s.height&&id===q+','+r;
 };
 if(!list(s.nodes,20,(n)=>record(n)&&nodeIds.has(n.id))||s.nodes.length!==world.nodes.length||!s.nodes.every((n,i)=>Object.keys(world.nodes[i]).every(k=>world.nodes[i][k]===n[k])))return false;
 if(!list(s.cities,9,c=>record(c)&&nodeIds.has(c.id)&&party(c.owner)&&text(c.name)&&integer(c.pop,1,5)&&integer(c.food,0,30)&&integer(c.pool,0,4)&&has(POLICY,c.gate)&&list(c.plots,3,plot)&&list(c.buildings,9,k=>has(BUILD,k))&&(c.charter===null||has(CHARTER,c.charter))&&boolean(c.flood)&&boolean(c.famine))||s.cities.length<3||new Set(s.cities.map(c=>c.id)).size!==s.cities.length||!FACTIONS.every((_,i)=>integer(s.cities.filter(c=>c.owner===i).length,1,3)))return false;
 const cities=new Set(s.cities.map(c=>c.id));
 if(!list(s.factions,3,f=>record(f)&&party(f.id)&&amount(f.material)&&amount(f.science)&&amount(f.renown)&&list(f.tech,9,k=>has(TECH,k))&&list(f.rescues,36,mark)&&list(f.relics,285,plot)&&list(f.lastOrders,3,text)&&plot(f.scout)&&(f.legacy===null||record(f.legacy)&&LEGACIES.includes(f.legacy.name)&&mark(f.legacy.start)&&list(f.legacy.checks,3,boolean)))||s.factions.length!==3||!s.factions.every((f,i)=>f.id===i))return false;
 const routeId=x=>typeof x==='string'&&/^\d{1,2},\d{1,2}\|\d{1,2},\d{1,2}$/.test(x);
 if(!list(s.routes,36,r=>record(r)&&routeId(r.id)&&cities.has(r.a)&&cities.has(r.b)&&r.a!==r.b&&party(r.owner)&&boolean(r.active)&&text(r.reason)))return false;
 if(!list(s.treaties,3,t=>record(t)&&party(t.a)&&party(t.b)&&t.a<t.b&&mark(t.start)&&integer(t.until,1,44))||!list(s.known,3,area=>list(area,285,plot))||s.known.length!==3)return false;
 if(!record(s.overrides)||!Object.entries(s.overrides).every(([id,policy])=>cities.has(id)&&has(POLICY,policy)))return false;
 const water=flows=>record(flows)&&nodeIds.size===Object.keys(flows).length&&[...nodeIds].every(id=>{
  const f=flows[id];return record(f)&&amount(f.inflow)&&amount(f.out)&&integer(f.pool,0,4)&&amount(f.cap)&&has(POLICY,f.policy)&&boolean(f.dry)&&boolean(f.flood)&&boolean(f.cityFlood)&&(f.next===null||nodeIds.has(f.next));
 });
 if(!water(s.flow)||!list(s.events,45,text))return false;
 if(!list(s.ledger,36,l=>record(l)&&mark(l.turn)&&list(l.weather,3,x=>integer(x,-2,3))&&list(l.events,45,text)&&water(l.flow)&&list(l.routes,36,r=>record(r)&&routeId(r.id)&&boolean(r.active)&&text(r.reason))))return false;
 if(!list(s.history,36,h=>record(h)&&mark(h.turn)&&list(h.events,45,text)&&list(h.known,3,amount)))return false;
 return s.ended===null||record(s.ended)&&party(s.ended.winner)&&mark(s.ended.turn)&&text(s.ended.title);
}
