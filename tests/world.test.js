import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,advance,forecast,action,routeStatus,score,legacyRules} from '../src/world.js';

test('fixture distinguishes local defense from navigation in turn seven',()=>{
 const s=newGame({trial:'B'});
 const rows=[];
 while(s.turn<7){advance(s);if(s.turn>=5){const u=s.flow['1,2'],e=s.flow['4,2'];rows.push([u.out,e.out,u.pool]);}}
 assert.deepEqual(rows,[[2,3,2],[3,3,0],[1,1,0]]);
 let f=forecast(s);
 assert.deepEqual([f['1,2'].out,f['4,2'].out,f['1,2'].pool],[3,5,0]);
 assert.equal(routeStatus(s,f,'1,2','4,2'),'범람으로 항행 중단');
 assert.equal(action(s,0,{type:'gate',id:'1,2',item:'store',once:true},true).ok,true);
 f=forecast(s);
 assert.deepEqual([f['1,2'].out,f['4,2'].out,f['1,2'].pool],[1,3,2]);
 assert.equal(f['4,2'].cityFlood,false);
 assert.equal(routeStatus(s,f,'1,2','4,2'),'갈수로 항행 중단');
 advance(s);assert.deepEqual(s.overrides,{});
 advance(s);assert.equal(s.ended.turn,8);
});

test('orders never overdraw and state round-trips without changing the forecast',()=>{
 const s=newGame();
 for(const item of ['masonry','farming','navigation']){s.factions[0].science=3;assert(action(s,0,{type:'research',item},true).ok);}
 assert.equal(s.orders,0);
 assert.equal(action(s,0,{type:'build',item:'levee',id:s.cities[0].id},true).ok,false);
 const saved=JSON.parse(JSON.stringify(s));
 assert.deepEqual(forecast(saved),forecast(s));
 advance(s);assert.equal(s.orders,3);
});

test('all map seeds finish with legal hydrology and evolving rivals',()=>{
 for(let map=0;map<3;map++) for(let seed=1;seed<=4;seed++){
  const s=newGame({map,seed,faction:(seed+map)%3,site:seed%3});
  while(!s.ended){
   const f=forecast(s);
   for(const n of s.nodes){
    const city=s.cities.find(c=>c.id===n.id);
    const row=f[n.id];
    assert.equal(row.inflow+(city?.pool??0),row.out+row.pool);
    assert.ok(row.pool>=0&&row.pool<=4);
   }
   advance(s);
  }
  assert(s.ended.turn<=36);
  assert(s.factions.filter(f=>f.id!==s.player).every(f=>f.tech.length>0&&score(s,f.id)>8));
  assert(s.cities.every(c=>c.pop>=1&&c.pop<=5));
 }
});

test('each legacy locks in after two successful checks including the last',()=>{
 for(const name of ['교역','지식','공존']){
  const s=newGame({faction:1});
  s.turn=21;s.difficulty='relaxed';
  const f=s.factions[1],c=s.cities.find(c=>c.owner===1);
  f.tech=Object.keys({farming:1,masonry:1,navigation:1,hydraulics:1,surveying:1,markets:1,archives:1,irrigation:1,federation:1});
  c.pop=5;c.food=12;
  const id=s.nodes.find(n=>n.id==='5,6').id;
  s.cities.push({...structuredClone(c),id,name:'둘째 기슭',pop:3,plots:[]});
  if(name==='교역'){
   c.buildings=['port','lighthouse'];c.charter='port';
   const ids=['5,6','7,7','9,8'];s.cities=[c,...ids.map((id,i)=>({...structuredClone(c),id,owner:1,name:'항구 '+i,buildings:['port'],charter:null}))];
   s.routes=ids.slice(1).map((id,i)=>({id:'route'+i,a:ids[0],b:id,owner:1}));
  }else if(name==='지식'){c.buildings=['observatory','archive'];c.charter='academic';f.relics=['1,1'];}
  else{c.buildings=['levee','garden'];c.charter='levee';f.rescues=[10,18];}
  s.nodes.forEach(n=>{n.cap=40;});
  s.flow=forecast(s);
  assert(legacyRules(s,1,name).every(r=>r.ok),name);
  assert(action(s,1,{type:'legacy',item:name},true).ok,name);
  while(!s.ended&&s.turn<24)advance(s);
  assert.equal(s.ended?.winner,1,name);
  assert.equal(s.ended.turn,23,name);
 }
});
