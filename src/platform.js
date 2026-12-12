const storeName='chronicles';
function open(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('tidal-chronicle',1);
  request.onupgradeneeded=()=>request.result.createObjectStore(storeName);
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
async function storage(mode,callback){
 const db=await open();
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction(storeName,mode),request=callback(tx.objectStore(storeName));
   tx.oncomplete=()=>resolve(request.result);
   tx.onabort=()=>reject(tx.error);tx.onerror=()=>reject(tx.error);
  });
 }finally{db.close();}
}
export const readSlot=(id)=>storage('readonly',store=>store.get(id));
export const writeSlot=(id,state)=>storage('readwrite',store=>store.put({state,saved:new Date().toISOString()},id));

export async function updateAuto(state,expected){
 const db=await open();
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction(storeName,'readwrite'),store=tx.objectStore(storeName);
   const read=store.get('auto');
   let result;
   read.onsuccess=()=>{
    const current=read.result;
    if((current?.revision??0)!==expected)return;
    result={state,revision:expected+1,saved:new Date().toISOString()};
    store.put(result,'auto');
   };
   tx.oncomplete=()=>resolve(result??null);
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error);
  });
 }finally{db.close();}
}
export function download(state){
 const blob=new Blob([JSON.stringify({game:'tidal-chronicle',state},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.download='tidal-chronicle-'+state.turn+'.json';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
export function settings(){
 try{return {volume:35,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,...JSON.parse(localStorage.getItem('tidal-settings')||'{}')};}
 catch{return {volume:35,motion:true};}
}
export function putSettings(value){try{localStorage.setItem('tidal-settings',JSON.stringify(value));}catch{}}

export function makeAudio(){
 let ctx,bus,ambience,volume=.35,ambientGain;
 let playing=false,age=0,phrase=0;
 const init=()=>{
  ctx=new AudioContext();
  bus=ctx.createGain();bus.gain.value=volume*.24;bus.connect(ctx.destination);
  const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),channel=buffer.getChannelData(0);
  let inertia=0;
  for(let i=0;i<channel.length;i++){inertia=(inertia+(Math.random()*2-1)*.033)/1.035;channel[i]=inertia*2;}
  ambience=ctx.createBufferSource();ambience.buffer=buffer;ambience.loop=true;
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;filter.Q.value=.38;
  ambientGain=ctx.createGain();ambientGain.gain.value=.15;
  ambience.connect(filter).connect(ambientGain).connect(bus);ambience.start();
 };
 function tone(hz,at,seconds,strength,type='sine'){
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=type;osc.frequency.value=hz;
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(strength,at+.025);gain.gain.exponentialRampToValueAtTime(.0001,at+seconds);
  osc.connect(gain).connect(bus);osc.start(at);osc.stop(at+seconds+.02);
 }
 function compose(){
  if(!ctx||!playing||document.hidden||!volume||ctx.state!=='running')return;
  const modes=[[146.83,174.61,220,261.63,293.66],[130.81,164.81,196,220,261.63],[146.83,196,220,261.63,329.63]];
  const scale=modes[age], now=ctx.currentTime+.09;
  const lines=[[0,2,4,3],[3,2,1,0],[0,1,3,4],[4,2,3,1]];
  const notes=lines[phrase++%lines.length];
  tone(scale[notes[0]]*.5,now,5.5,.027);
  notes.forEach((n,i)=>tone(scale[n],now+i*1.27+.24,2.32,.044,i===2?'triangle':'sine'));
 }
 setInterval(compose,9300);
 return {
  scene(active,era=0){playing=active;age=era;},
  set(v){volume=v/100;if(bus)bus.gain.setTargetAtTime(volume*.24,ctx.currentTime,.12);},
  water(value){if(ambientGain)ambientGain.gain.setTargetAtTime(Math.min(.56,.11+value*.057),ctx.currentTime,.45);},
  cue(name){
   if(!volume)return;
   try{if(!ctx)init();if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch{return;}
   const now=ctx.currentTime;
   if(name==='turn'){tone(146.83,now,.91,.25);tone(220,now+.07,.68,.15);tone(293.66,now+.18,.52,.09,'triangle');}
   else if(name==='danger'){tone(98,now,.87,.26,'triangle');tone(130.81,now+.19,.66,.11);}
   else if(name==='era'||name==='end'){[146.83,220,261.63,293.66,392].forEach((f,i)=>tone(f,now+i*.16,1.9,.2,i%2?'sine':'triangle'));}
   else if(name==='build'){tone(196,now,.3,.2,'triangle');tone(293.66,now+.07,.4,.11);}
   else tone(293.66,now,.26,.115,'triangle');
  }
 };
}
