import {makeBoard, rng, visible, routePath, FACTIONS} from './world.js';

const RX=35, RY=28.7, RELIEF=1.5;
const colors={ridge:['#968470','#a2937a','#ae9b80'],wood:['#a4a083','#9b9a75','#a49d78'],plain:['#c1aa87','#b8a27c','#c9b292'],meadow:['#c7ba89','#b9ac79','#cfc295'],river:['#bbad8c','#c5b38f','#b6a77d']};
const point=(q,r)=>({x:(q+r*.5)*2*RX+65,y:r*RY*1.5+72});
const position=id=>point(...id.split(',').map(Number));
const line=(g,pts,stroke,width=1)=>{
 g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=stroke;g.lineWidth=width;g.stroke();
};
function poly(g,pts,fill,stroke,width=1){
 g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
 if(fill){g.fillStyle=fill;g.fill();}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}
}
function oval(g,x,y,a,b,fill){
 g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fillStyle=fill;g.fill();
}
function hex(x,y,ratio=1){
 return [[x,y-RY*ratio],[x+RX*ratio,y-RY/2*ratio],[x+RX*ratio,y+RY/2*ratio],[x,y+RY*ratio],[x-RX*ratio,y+RY/2*ratio],[x-RX*ratio,y-RY/2*ratio]];
}
function strokeWater(g,edge,color,width,offset=0){
 const {a,b,u,v}=edge;
 g.beginPath();g.moveTo(a.x,a.y+offset);
 g.bezierCurveTo(u.x,u.y+offset,v.x,v.y+offset,b.x,b.y+offset);
 g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.stroke();
}
function mix(a,b,t){return a+(b-a)*t;}
function curve(edge,t){
 const {a,b,u,v}=edge;
 const sample=k=>mix(mix(mix(a[k],u[k],t),mix(u[k],v[k],t),t),mix(mix(u[k],v[k],t),mix(v[k],b[k],t),t),t);
 return {x:sample('x'),y:sample('y')};
}
function direction(a,b){
 const d=Math.hypot(b.x-a.x,b.y-a.y)||1;
 return {x:(b.x-a.x)/d,y:(b.y-a.y)/d};
}
function tree(g,x,y,h,shade){
 oval(g,x+4,y+1,h*.42,h*.13,'#302f2d38');
 line(g,[[x,y],[x,y-h*.66]],'#564f3c',1.1);
 for(let j=0;j<3;j++){
  const top=y-h+j*h*.23, w=h*(.12+j*.066);
  poly(g,[[x,top],[x+w,top+h*.53],[x-w,top+h*.48]],shade,'#324637',.39);
  poly(g,[[x,top],[x-w,top+h*.48],[x+1,top+h*.39]],'#a7ad7c55');
 }
}
function ridge(g,x,y,h,w,random){
 oval(g,x+7,y+2,w*.95,h*.22,'#3a332b3d');
 const peak=x-w*.18, top=y-h;
 poly(g,[[x-w,y],[x-w*.57,y-h*.48],[peak,top],[x+w*.29,y-h*.57],[x+w,y+1],[x+w*.17,y+h*.12]],'#776e59','#6f6450',.6);
 poly(g,[[x-w,y],[x-w*.57,y-h*.48],[peak,top],[x-w*.05,y-h*.23],[x+w*.17,y+h*.12]],'#ab997e');
 poly(g,[[peak,top],[x+w*.29,y-h*.57],[x+w*.54,y-h*.32],[x-w*.04,y-h*.23]],'#d2c2a0');
 poly(g,[[peak,top],[x-w*.25,y-h*.47],[x-w*.05,y-h*.23]],'#eee1be');
 for(let j=0;j<5;j++){
  const hh=y-h*.66+j*h*.13, half=w*(.24+j*.14);
  line(g,[[x-half,hh+4],[x-half*.4,hh],[x+half*.13,hh+3],[x+half*.7,hh+5+random()*3]],j%2?'#efe2b359':'#5c524a64',.8);
 }
}
function house(g,x,y,w,h,roof,style=0){
 const X=w*.55,Y=w*.25,H=h,T=style===1?h*.85:h*.55;
 oval(g,x+4,y+3,w*.78,w*.18,'#29261d42');
 poly(g,[[x-X,y-Y],[x,y],[x,y-H],[x-X,y-Y-H]],'#d3bd94','#3c3b34',.6);
 poly(g,[[x,y],[x+X,y-Y],[x+X,y-Y-H],[x,y-H]],'#9c8c70','#3c3b34',.6);
 poly(g,[[x-X-2,y-Y-H],[x,y-H-T],[x+X+2,y-Y-H],[x,y-H+2]],roof,'#283837',.8);
 poly(g,[[x-X-2,y-Y-H],[x,y-H-T],[x,y-H+2]],'#e7d59f2b');
 for(let i=1;i<4;i++){
  const k=i/4;
  line(g,[[x-X*k,y-H-Y*k],[x,y-H-T*k],[x+X*k,y-H-Y*k]],'#20353465',.67);
 }
 line(g,[[x-X-2,y-Y-H],[x,y-H+2],[x+X+2,y-Y-H]],'#312c26',1.1);
 poly(g,[[x-3,y-1],[x-3,y-5],[x-6,y-6.5],[x-6,y-2]],'#584f3b');
 if(w>13)poly(g,[[x+3,y-4],[x+6,y-5],[x+6,y-8],[x+3,y-7]],'#413b31');
}
function dock(g,x,y){
 for(let j=0;j<4;j++)line(g,[[x-7+j*4,y+5],[x+3+j*4,y+13]],'#997755',2.8);
 for(const i of [-1,1]){
  line(g,[[x+i*7,y+2],[x+9+i*7,y+10]],'#dec8a0',1.3);
  line(g,[[x+9+i*7,y+6],[x+9+i*7,y+15]],'#534631',1.6);
 }
}
function ship(g,x,y,color){
 oval(g,x-1,y+1,11,3,'#c1ddd17a');
 poly(g,[[x-8,y-2],[x+8,y-2],[x+5,y+2],[x-5,y+2]],'#402f25','#e2cfa9',.6);
 line(g,[[x,y],[x,y-13]],'#463a2b',.9);
 poly(g,[[x+1,y-12],[x+7,y-4],[x+1,y-5]],color,'#dccdaf',.6);
}
export function createAtlas(canvas,labels,onSelect){
 const g=canvas.getContext('2d',{alpha:false}), back=document.createElement('canvas'), layer=back.getContext('2d');
 let worldWidth=570,worldHeight=400, state,board=[],selected,mode='land',motion=true,w=1,h=1,dpr=1,zoom=1,minZoom=1,cx=0,cy=0,token='',dirty=true,drag=null,settleUntil=0,raf=0,labelSignature='',accent=null;
 const labelData=new Map(), streams=[];
 const sprites=Object.fromEntries(['floodplain-grain','cedars','shale','hall'].map(name=>{
  const picture=new Image();
  picture.onload=()=>{if(state)terrain();};
  picture.src=import.meta.env.BASE_URL+'art/'+name+'.webp';
  return [name,picture];
 }));
 const grain=sprites['floodplain-grain'];
 function stamp(ctx,name,x,y,w,h,flip=false){
  const sprite=sprites[name];
  if(!sprite.naturalWidth)return false;
  ctx.save();
  ctx.translate(x,y);
  if(flip)ctx.scale(-1,1);
  ctx.drawImage(sprite,-w/2,-h,w,h);
  ctx.restore();
  return true;
 }
 function terrain(){
  const random=rng(1412+state.map*117+state.seed*45), max=point(state.width-1,state.height-1);
  worldWidth=Math.ceil(max.x+68);worldHeight=Math.ceil(max.y+76);
  back.width=worldWidth*RELIEF;back.height=worldHeight*RELIEF;
  layer.setTransform(RELIEF,0,0,RELIEF,0,0);
  for(const tile of board){
   const {x,y}=position(tile.id), points=hex(x,y);
   poly(layer,hex(x+1,y+12),'#5b5342');poly(layer,hex(x+1,y+8),'#766649');poly(layer,hex(x,y+4),'#97805a');
   poly(layer,points,colors[tile.terrain][Math.floor(random()*3)],'#776f535c',.57);
   layer.save();layer.clip();
   if(grain.complete&&grain.naturalWidth){
    layer.globalCompositeOperation='multiply';layer.globalAlpha=.52;
    layer.drawImage(grain,Math.min(grain.naturalWidth-95,Math.floor((x*1.13)%grain.naturalWidth)),Math.min(grain.naturalHeight-85,Math.floor(y*1.37%grain.naturalHeight)),95,85,x-RX,y-RY,RX*2,RY*2);
    layer.globalAlpha=1;layer.globalCompositeOperation='source-over';
   }
   for(let j=0;j<55;j++){
    const px=x+(random()-.5)*71,py=y+(random()-.5)*60;
    layer.fillStyle=j%2?'#f3e3ba62':'#514e3836';
    layer.fillRect(px,py,1+random()*3,.35+random()*.4);
   }
   if(tile.terrain==='meadow'||tile.terrain==='plain'){
    for(let j=0;j<17;j++){
     const px=x+(random()-.5)*63,py=y+(random()-.5)*46;
     line(layer,[[px,py],[px-.8,py-2],[px+1,py-1]],j%2?'#e5d7a77e':'#67664261',.53);
    }
   }
   layer.restore();
  }
  streams.length=0;
  for(const n of state.nodes){
   if(!n.next)continue;
   const a=position(n.id), b=position(n.next);
   const upstream=state.nodes.filter(v=>v.next===n.id).sort((x,y)=>x.region-y.region)[0];
   const onward=state.nodes.find(v=>v.id===n.next)?.next;
   const startDirection=direction(upstream?position(upstream.id):a,b);
   const endDirection=direction(a,onward?position(onward):b);
   const reach=Math.hypot(b.x-a.x,b.y-a.y)*.36;
   const u={x:a.x+startDirection.x*reach,y:a.y+startDirection.y*reach+(upstream?0:7)};
   const v={x:b.x-endDirection.x*reach,y:b.y-endDirection.y*reach};
   streams.push({a,b,u,v,id:n.id,next:n.next});
  }
  for(const edge of streams)strokeWater(layer,edge,'#584f3c48',31,6);
  for(const edge of streams)strokeWater(layer,edge,'#998065',29,1);
  for(const edge of streams)strokeWater(layer,edge,'#d3b68b',25,0);
  for(const edge of streams)strokeWater(layer,edge,'#af9a73',21,0);
  for(const edge of streams){
   for(let i=0;i<18;i++){
    const p=curve(edge,(i+.5)/18), drift=(i%2?1:-1)*(12+random()*4);
    const x=p.x+random()*3,y=p.y+drift;
    oval(layer,x,y,1+random()*2,.53+random()*.69,i%3?'#e0c59c9d':'#6d634b86');
    if(i%4===0){line(layer,[[x,y],[x+1,y-3],[x+2,y-4]],'#6d674a96',.69);line(layer,[[x,y],[x-2,y-3]],'#767254',.66);}
   }
  }
  for(const tile of board){
   const {x,y}=position(tile.id);
   if(streams.some(({a,b})=>x>Math.min(a.x,b.x)-16&&x<Math.max(a.x,b.x)+16&&y>Math.min(a.y,b.y)-17&&y<Math.max(a.y,b.y)+24))continue;
   if(tile.terrain==='ridge'){
    const w=43+random()*24,h=31+random()*24;
    oval(layer,x+4,y+7,w*.48,7,'#302d245a');
    if(!stamp(layer,'shale',x,y+9,w,h,tile.q%2===0)){
     ridge(layer,x+8,y+5,h-9,w*.38,random);
     ridge(layer,x-9,y+8,h*.53,w*.27,random);
    }
   }else if(tile.terrain==='wood'){
    const w=32+random()*26,h=27+random()*11;
    oval(layer,x+5,y+4,w*.42,5,'#28332944');
    if(!stamp(layer,'cedars',x,y+10,w,h,tile.r%2===0)){
     for(let j=0;j<13;j++)tree(layer,x+(random()-.5)*54,y-12+j*2.3,8+random()*13,['#51604a','#687151','#465b49'][j%3]);
    }
   }
   if(tile.resource){
    const fill=tile.resource==='석영'?'#e6e1c1':tile.resource==='점토'?'#9f674a':'#4d5846';
    for(let j=0;j<4;j++)poly(layer,[[x-15+j*3,y+9],[x-12+j*3,y+4+(j%2)*2],[x-9+j*3,y+9]],fill,'#5b5444',.55);
   }
  }
  dirty=true;
 }
 function layout(reset){
  const rect=canvas.getBoundingClientRect();
  w=rect.width;h=rect.height;dpr=Math.min(window.devicePixelRatio||1,1.6);
  canvas.width=Math.max(1,w*dpr);canvas.height=Math.max(1,h*dpr);
  minZoom=Math.min(w/worldWidth,Math.max(1,h-58)/worldHeight)*.92;
  if(reset){
   zoom=Math.max(.29,Math.min(1.91,minZoom*(state?.trial?1.11:1.9)));
   const home=state?.cities.find(c=>c.owner===state.player);
   const p=state?.trial?{x:worldWidth/2,y:worldHeight/2}:home?position(home.id):{x:worldWidth/2,y:worldHeight/2};
   cx=p.x+(state?.trial?0:Math.min(110,Math.max(0,w-560)*.40)/zoom);
   cy=p.y+(state?.trial?0:Math.min(45,h*.05)/zoom);
  }else zoom=Math.max(minZoom*.78,zoom);
  dirty=true;
 }
 function set(next,tile,view,animate){
  const signature=[next.map,next.seed,next.trial].join('|');
  state=next;selected=tile;mode=view;motion=animate;
  if(signature!==token){token=signature;board=makeBoard(state);terrain();layout(true);}
  const nextLabels=[...state.cities.filter(c=>visible(state,state.player,c.id)).map(c=>c.id+':'+c.pop+':'+c.owner),state.player].join('|');
  if(nextLabels!==labelSignature){
   labelSignature=nextLabels;labels.replaceChildren();labelData.clear();
   for(const c of state.cities.filter(c=>visible(state,state.player,c.id))){
    const el=document.createElement('button');
    el.className='city-label';el.type='button';el.dataset.city=c.id;
    el.style.setProperty('--herald',FACTIONS[c.owner].color);
    el.innerHTML='<i></i><span>'+c.name+'</span><b>'+c.pop+'</b>';
    el.addEventListener('click',()=>onSelect(c.id));labels.append(el);labelData.set(c.id,el);
   }
  }
  dirty=true;
 }
 function city(g,c,now){
  const {x,y}=position(c.id), color=FACTIONS[c.owner].color;
  g.save();g.translate(x,y-12);g.scale(1.14,1.14);
  oval(g,1,6,30,14,'#55453145');oval(g,0,3,26,11,'#c2ac82');
  if(c.charter==='levee'){
   for(let j=0;j<4;j++)line(g,[[-25+j*2,j*3],[0,8+j*3],[25-j*2,j*3]],j%2?'#e0ca99':'#938265',2);
  }
  const roofs=['#4b625b','#775c47','#496577'], roof=roofs[c.owner];
  const stoneHall=stamp(g,'hall',1,4,c.pop<=2?40:48,c.charter==='academic'?36:27,c.owner===2);
  if(!stoneHall){
   house(g,-15,-3,15,10,roof);
   if(c.pop>=2)house(g,14,-5,17,10,roof);
   house(g,0,2,c.charter?24:20,c.charter==='academic'?24:13,roof,c.charter==='academic'?1:0);
  }
  if(c.pop>=3)house(g,-21,6,13,8,roof);
  if(c.pop>=4)house(g,21,5,13,8,roof);
  if(c.pop>=5)house(g,-9,12,13,7,roof);
  if(c.buildings.includes('levee'))line(g,[[-22,7],[-10,12],[12,12],[23,6]],'#ead2a0',2.7);
  if(c.buildings.includes('port'))dock(g,15,10);
  if(c.buildings.includes('observatory')){
   line(g,[[6,-25],[6,-41]],'#574e3e',1.5);oval(g,6,-42,3,2,'#e9dab4');
  }
  if(c.buildings.includes('granary'))house(g,-21,-10,13,9,'#9a694e');
  if(c.buildings.includes('workshop'))house(g,21,-10,13,9,'#695c4c');
  if(c.buildings.includes('gate')){
   line(g,[[-9,14],[11,14]],'#d6b88b',3.2);
   for(const x of [-10,10])house(g,x,14,7,7,roof);
   line(g,[[-7,15],[7,15]],'#404d42',1.3);
  }
  if(c.buildings.includes('lighthouse')){
   poly(g,[[23,4],[31,4],[30,-24],[24,-24]],'#d8c5a0','#6a614b');
   line(g,[[22,-22],[32,-22]],'#d8a563',2);
  }
  if(c.buildings.includes('archive'))house(g,-27,-11,16,15,roof,1);
  if(c.buildings.includes('garden'))for(let j=0;j<5;j++)tree(g,5+j*4,7,6+j%3,'#788354');
  line(g,[[-3,-19],[-3,-29]],'#574932',.9);
  poly(g,[[-3,-29],[7,-27],[-3,-24]],color);
  if(motion&&zoom>.65){
   for(let i=0;i<3;i++){const k=(now/1800+i/3)%1;oval(g,12+k*6,-15-k*20,1+k*2,1+k,'rgba(241,224,192,'+((1-k)*.58)+')');}
  }
  if(c.flood)for(let i=0;i<3;i++)line(g,[[-28,8+i*3],[-11,12+i*3],[10,12+i*3],[26,6+i*3]],'#e1a872a0',.8);
  g.restore();
 }
 function frame(now){
  if(state&&(dirty||motion&&now-lastFrame>14||now<settleUntil)){
   lastFrame=now;dirty=false;
   g.setTransform(dpr,0,0,dpr,0,0);
   g.fillStyle='#243534';g.fillRect(0,0,w,h);
   const ox=w/2-cx*zoom,oy=h/2-cy*zoom;
   g.translate(ox,oy);g.scale(zoom,zoom);
   g.drawImage(back,0,0,worldWidth,worldHeight);
   const flow=mode==='flow'?forecastFlow:state.flow;
   const water=streams.map(edge=>({edge,f:flow[edge.id]||state.flow[edge.id]}));
   const width=f=>Math.min(26,9+(f?.out??2)*2.5);
   for(const {edge,f} of water)strokeWater(g,edge,'#3d6059',width(f)+1.8);
   for(const {edge,f} of water)strokeWater(g,edge,f?.flood?'#668d81':f?.dry?'#87967c':'#547e76',width(f));
   for(const {edge,f} of water){
    if(!visible(state,state.player,edge.id))continue;
    const nodes=Math.round(Math.hypot(edge.a.x-edge.b.x,edge.a.y-edge.b.y)/13);
    for(let j=0;j<nodes;j++){
     const t=(j/nodes+(motion?now*.000073:0))%1,p=curve(edge,t);
     const delta=(j%5-2)*width(f)*.13;
     const fade=Math.min(1,t*8,(1-t)*8);
     g.globalAlpha=fade;
     line(g,[[p.x-3,p.y+delta],[p.x+2,p.y+delta+1],[p.x+8,p.y+delta+.6]],f?.flood?'#dfebca8c':'#c7dcb884',.66);
    }
    g.globalAlpha=1;
   }
   for(const {edge,f} of water){
    if(!visible(state,state.player,edge.id)||!f?.flood)continue;
    strokeWater(g,edge,'#b3bf9754',35,4);
    strokeWater(g,edge,'#c9dbb17a',.95,18);
   }
   for(const t of board){
    if(visible(state,state.player,t.id))continue;
    const p=position(t.id);
    poly(g,hex(p.x,p.y,1.013),'#273634af','#55615537',.6);
   }
   if(selected){
    const {x,y}=position(selected);
    poly(g,hex(x,y,.91),null,'#323830',2.8);
    poly(g,hex(x,y,.91),null,'#f0dcb3',1.35);
   }
   for(const c of state.cities){
    if(!visible(state,state.player,c.id))continue;
    const {x,y}=position(c.id);
    if(!state.trial)poly(g,hex(x,y,1.01),FACTIONS[c.owner].color+'27',FACTIONS[c.owner].color+'96',1.2);
    for(const id of c.plots){
     const p=position(id);
     poly(g,hex(p.x,p.y,.51),'#aa9556','#e3c88d',.9);
     for(let i=-2;i<=2;i++)line(g,[[p.x-12,p.y+i*3],[p.x+10,p.y+i*3+5]],'#645737',1);
    }
    city(g,c,now);
   }
   for(const route of state.routes.filter(r=>r.active&&r.owner===state.player)){
    const path=routePath(state,route.a,route.b);
    if(!path)continue;
    const t=(motion?now/4500:1.1)%(path.length-1), i=Math.floor(t),edge=streams.find(e=>e.id===path[i]&&e.next===path[i+1]);
    if(edge){const p=curve(edge,t-i);ship(g,p.x,p.y,'#e1cca5');}
   }
   if(!state.trial){
    const scouts=state.factions.filter(f=>f.scout&&visible(state,state.player,f.scout));
    for(const f of scouts){
     const {x,y}=position(f.scout);
     oval(g,x-13,y+11,6,2,'#2c3129a0');
     poly(g,[[x-18,y+10],[x-14,y+2],[x-11,y+10]],FACTIONS[f.id].color,'#3c463d',.8);
     oval(g,x-14,y+.8,1.9,1.7,'#dfc399');
     line(g,[[x-9,y+10],[x-8,y-1]],'#55452f',1);
    }
   }
   if(mode==='flow'){
    for(const n of state.nodes.filter(n=>visible(state,state.player,n.id))){
     const {x,y}=position(n.id),f=flow[n.id];
     oval(g,x,y+18,10,7,f.flood?'#9d5d45':f.dry?'#73624b':'#294e4a');
     g.fillStyle='#f5e5c6';g.textAlign='center';g.font='bold 10px Georgia';g.fillText(f.out,x,y+21);
    }
   }
   if(now<settleUntil&&motion&&accent){
    const p=position(accent.id), k=(settleUntil-now)/780;
    g.strokeStyle='rgba(242,205,133,'+k*.64+')';g.lineWidth=1.05;g.beginPath();
    g.ellipse(p.x,p.y,26+(1-k)*34,14+(1-k)*17,0,0,Math.PI*2);g.stroke();
    if(accent.kind==='build')for(let i=0;i<11;i++){
     const a=i*2.4, drift=4+(1-k)*15;
     oval(g,p.x+Math.cos(a)*drift,p.y-14+Math.sin(a)*drift*.49-(1-k)*9,1.3,1,'rgba(244,221,169,'+k*.84+')');
    }
   }
   for(const [id,el] of labelData){
    const p=position(id),x=p.x*zoom+ox,y=(p.y-59)*zoom+oy;
    el.hidden=x<12||x>w-12||y<0||y>h;
    el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
    el.classList.toggle('selected',id===selected);
   }
  }
  raf=requestAnimationFrame(frame);
 }
 let lastFrame=0,forecastFlow={};
 const resize=new ResizeObserver(()=>layout(true));resize.observe(canvas);
 function clamp(){
  cx=Math.max(0,Math.min(worldWidth,cx));cy=Math.max(0,Math.min(worldHeight,cy));dirty=true;
 }
 function scale(f,x=w/2,y=h/2){
  const before=zoom;
  zoom=Math.max(minZoom*.78,Math.min(2.45,zoom*f));
  cx+=(x-w/2)*(1/before-1/zoom);cy+=(y-h/2)*(1/before-1/zoom);clamp();
 }
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();const rect=canvas.getBoundingClientRect();
  scale(Math.exp(Math.max(-.52,Math.min(.52,-e.deltaY*.0016))),e.clientX-rect.left,e.clientY-rect.top);
 },{passive:false});
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.button!==1&&e.button!==2)return;
  drag={x:e.clientX,y:e.clientY,cx,cy,moved:false,button:e.button};canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)>4||drag.button)drag.moved=true;
  if(drag.moved){cx=drag.cx-dx/zoom;cy=drag.cy-dy/zoom;clamp();}
 });
 canvas.addEventListener('pointerup',e=>{
  if(drag&&!drag.moved&&!drag.button){
   const rect=canvas.getBoundingClientRect(), x=cx+(e.clientX-rect.left-w/2)/zoom,y=cy+(e.clientY-rect.top-h/2)/zoom;
   const t=board.find(t=>{const p=position(t.id),u=Math.abs(x-p.x),v=Math.abs(y-p.y);return u<=RX&&v<=RY-u*RY/(2*RX);});
   if(t)onSelect(t.id);
  }
  drag=null;
 });
 canvas.addEventListener('pointercancel',()=>{drag=null;});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 raf=requestAnimationFrame(frame);
 return {set,forecast(value){forecastFlow=value;dirty=true;},home(){layout(true);},pan(x,y){cx+=x/zoom;cy+=y/zoom;clamp();},zoom:scale,center(id){const p=position(id);cx=p.x;cy=p.y;clamp();},pulse(id=selected,kind='turn'){accent=id?{id,kind}:null;settleUntil=performance.now()+780;dirty=true;},destroy(){cancelAnimationFrame(raf);resize.disconnect();}};
}
