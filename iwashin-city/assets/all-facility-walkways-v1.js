/* Iwashin City: all 14 facilities, walkable corridor extension for GitHub main v0.20.7.
   No saved-game schema, currency, existing images, quests or mini-games are modified.
   Add after the original inline game script; uses existing D07 engine and original sprites.
   This is a non-destructive overlay. Missing/future geometry fails safely.
*/
(()=>{
'use strict';
if (window.__iwashinAllWalkwaysV1) return;
if (typeof D07_ROOMS==='undefined'||typeof D07_CACHE==='undefined'||typeof WALK==='undefined'||
    typeof d07Mount!=='function'||typeof d07Clear!=='function'){
  console.error('[all-walkways] incompatible game version; no changes applied'); return;
}
const CONFIG={"existing":{"port":[[[14,90],[25,79],[33,69],[42,61],[50,51],[58,45],[78,45],[82,54],[81,61],[71,68],[61,67],[52,81],[43,92],[39,97],[20,98]],[[32,52],[42,47],[53,43],[63,43],[65,48],[56,55],[47,66],[36,77],[30,77]]],"factory":[[[29,91],[31,75],[35,63],[40,52],[43,43],[55,42],[59,48],[56,57],[49,70],[46,90],[39,98]],[[46,91],[49,80],[54,67],[58,57],[63,55],[70,57],[73,65],[68,73],[62,81],[58,95]]],"restaurant":[[[45,92],[43,78],[44,66],[45,55],[50,47],[57,44],[66,47],[72,53],[72,63],[68,69],[59,73],[55,87]],[[70,60],[76,55],[84,54],[90,56],[88,68],[76,72],[69,67]]],"aquarium":[[[25,57],[33,52],[43,51],[48,55],[52,63],[52,76],[47,91],[40,98],[32,97],[37,79],[31,69]],[[44,59],[55,54],[64,53],[82,53],[92,59],[98,73],[98,94],[86,99],[62,99],[49,89]]],"market":[[[24,37],[34,29],[46,26],[57,30],[70,38],[82,47],[86,60],[80,74],[66,80],[52,74],[38,63],[26,50]],[[53,57],[62,51],[74,48],[81,51],[86,61],[82,72],[74,77],[66,72],[56,65]]],"shops":[[[12,67],[27,55],[39,47],[56,38],[74,32],[87,36],[90,44],[81,55],[70,62],[59,73],[48,79],[36,89],[21,88],[11,78]],[[50,74],[58,62],[71,58],[84,62],[87,70],[83,78],[69,78],[60,84],[50,84]]],"home":[[[30,49],[35,40],[44,32],[53,27],[65,28],[70,35],[68,46],[64,58],[57,65],[45,70],[34,63]],[[39,63],[48,57],[58,55],[69,61],[73,68],[67,74],[53,76],[41,73]]],"park":[[[15,70],[18,59],[26,51],[34,42],[47,36],[59,40],[64,48],[58,60],[51,72],[43,83],[34,91],[23,93],[15,85]],[[51,49],[63,41],[80,41],[90,49],[92,60],[86,69],[78,78],[63,82],[51,75]]],"hotel":[[[24,52],[28,47],[33,47],[37,52],[45,53],[53,56],[57,62],[54,69],[46,73],[36,72],[29,67],[23,61]],[[26,65],[43,66],[46,75],[42,85],[39,91],[27,91],[20,85],[21,76]],[[13,39],[26,39],[30,44],[30,51],[25,58],[18,56],[11,47]],[[48,62],[57,61],[65,58],[70,59],[77,64],[74,70],[66,74],[56,73],[49,69]],[[66,55],[70,53],[72,56],[88,58],[94,63],[88,69],[78,70],[69,65]],[[67,68],[73,69],[79,73],[80,82],[76,87],[72,86],[71,79],[67,76]]],"warehouse":[]},"hotelExtras":[{"name":"hotel passage: entrance right post","foot":[[41,73],[42.5,72],[43,78],[41.5,79]]},{"name":"hotel passage: gift shelf","foot":[[54,54],[61,55],[64,64],[60,67],[54,63]]},{"name":"hotel passage: tatami tea table","foot":[[19,39],[25,39],[27,44],[22,47],[17,44]]},{"name":"hotel passage: bathing water","foot":[[73,41],[94,42],[96,52],[88,58],[74,55]]}],"new":{"school":{"spawn":[47,88],"actions":{"visit":[45,76],"challenge":[66,76]},"obstacles":[["school building",[[34,54],[64,54],[64,63],[34,63]]],["left bench",[[12,72],[25,72],[25,78],[12,78]]],["right bench",[[72,74],[85,74],[85,80],[72,80]]],["garden",[[84,65],[94,65],[94,72],[84,72]]]]},"station":{"spawn":[50,89],"actions":{"visit":[50,73],"challenge":[64,73]},"obstacles":[["station building",[[37,53],[66,53],[66,65],[37,65]]],["bus",[[71,68],[94,68],[94,75],[71,75]]],["bus stop",[[10,65],[28,65],[28,75],[10,75]]],["right bench",[[69,86],[83,86],[83,92],[69,92]]]]},"warehouse":{"spawn":[50,90],"actions":{"visit":[46,77],"challenge":[62,77]},"obstacles":[["cold store entrance",[[35,54],[64,54],[64,66],[35,66]]],["storage racks",[[9,63],[24,63],[24,70],[9,70]]],["left crates",[[15,85],[29,85],[29,92],[15,92]]],["forklift",[[71,78],[88,78],[88,85],[71,85]]],["right pallets",[[80,64],[95,64],[95,71],[80,71]]]]},"tower":{"spawn":[50,89],"actions":{"visit":[43,74],"challenge":[64,75]},"obstacles":[["tower footing",[[43,54],[59,54],[59,64],[43,64]]],["left bench",[[14,74],[27,74],[27,80],[14,80]]],["right bench",[[74,74],[86,74],[86,80],[74,80]]],["stone lantern",[[6,86],[15,86],[15,92],[6,92]]]]},"cafe":{"spawn":[48,90],"actions":{"cook":[47,73],"menu":[57,72],"staff":[60,73],"challenge":[52,84]},"obstacles":[["cafe front",[[35,53],[68,53],[68,65],[35,65]]],["left terrace",[[12,72],[30,72],[30,81],[12,81]]],["right terrace",[[69,70],[88,70],[88,81],[69,81]]],["bench",[[63,88],[79,88],[79,94],[63,94]]],["menu board",[[81,56],[91,56],[91,63],[81,63]]]]}},"newFloor":[[[11,62],[23,54],[37,52],[73,52],[87,58],[94,73],[94,99],[8,99],[7,76]]],"signatures":{"port":{"size":[836,470],"first":[7,99],"floorVertices":13,"objectNames":["front fish crates","rope and bollard","forklift"]},"factory":{"size":[836,470],"first":[34,99],"floorVertices":11,"objectNames":["front drying table","middle worktable","packaging line"]},"restaurant":{"size":[836,471],"first":[54,99],"floorVertices":14,"objectNames":["front table","right dining table","counter and stools","rear tables"]},"aquarium":{"size":[836,471],"first":[37,99],"floorVertices":15,"objectNames":["touch pool","small pool","information stand"]},"market":{"size":[1440,1080],"first":[20,37],"floorVertices":22,"objectNames":["market benches","counter scales","front fish stall"]},"hotel":{"size":[1440,1080],"first":[30,47],"floorVertices":12,"objectNames":["front sofa","reception counter","entrance roof"]},"shops":{"size":[1440,1080],"first":[14,67],"floorVertices":25,"objectNames":["statue and flower bed","front benches and flowers","flower bed","rear bench"]},"home":{"size":[1440,1080],"first":[31,48],"floorVertices":18,"objectNames":["coffee table","sofa","dining table","front shelf","painted mascot"]},"park":{"size":[1586,992],"first":[24,100],"floorVertices":18,"objectNames":["front bench","fountain","middle bench"]}}};
const EXT=CONFIG.existing;
const NEW=CONFIG.new;
const BOX=(points)=>points.map(([x,y])=>[x,y]);
const physical=(name,foot,visual=false)=>{const xs=foot.map(p=>p[0]),ys=foot.map(p=>p[1]);
 const xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
 return {name,foot:BOX(foot),mask:visual?[[xmin-2,Math.max(0,ymin-20)],[xmax+2,Math.max(0,ymin-20)],[xmax+2,ymax],[xmin-2,ymax]]:[[0,0],[0,0],[0,0]],
 depth:visual?[[xmin,ymax],[xmax,ymax]]:[[0,0],[0,0]]};};
const originalFloorCount={port:1,factory:2,restaurant:1,aquarium:1,market:1,hotel:1,shops:1,home:2,park:3};
const originalObjectCount={port:3,factory:3,restaurant:4,aquarium:3,market:3,hotel:3,shops:4,home:5,park:3};
const report={applied:[],skipped:[],requested:14,original:false};
// Existing nine painted scenes: keep the original floor and original object masks.
for(const type of ['port','factory','restaurant','aquarium','market','hotel','shops','home','park']){
  const room=D07_ROOMS[type];
  if(!room||!Array.isArray(room.floor)||!Array.isArray(room.objects)) {report.skipped.push(type+':missing');continue;}
  // Do not overwrite a different version or an already updated room.
  const sig=CONFIG.signatures[type];
  const matching=room.size[0]===sig.size[0]&&room.size[1]===sig.size[1]&&
    room.floor[0]?.length===sig.floorVertices&&room.floor[0][0]?.[0]===sig.first[0]&&
    room.floor[0][0]?.[1]===sig.first[1]&&room.objects.every((o,i)=>o.name===sig.objectNames[i]);
  if(!matching||room.floor.length!==originalFloorCount[type]||room.objects.length!==originalObjectCount[type]){
    report.skipped.push(type+':newer geometry');continue;
  }
  if(type==='hotel'){
    const roof=room.objects.find(o=>o.name==='entrance roof');
    if(!roof||roof.foot.length!==7){report.skipped.push(type+':roof changed');continue;}
    room.floor=EXT.hotel.map(BOX);
    roof.foot=[[18,73],[19.6,73],[19.6,77],[18,77]];
    roof.depth=[[16,84],[44,85]];
    room.objects.push(...CONFIG.hotelExtras.map(o=>physical(o.name,o.foot)));
  }else{
    room.floor.push(...EXT[type].map(BOX));
  }
  D07_CACHE.delete(room);
  report.applied.push(type);
}
// The remaining five facilities previously lacked painted scenes and free-route collision geometry.
// Their new dedicated scenery is composed from already licensed game art and open tiled plazas.
for(const [type,cfg] of Object.entries(NEW)){
  if(D07_ROOMS[type]||(WALK[type]&&!WALK[type].dev06)){report.skipped.push(type+':existing newer system');continue;}
  const actions=Object.fromEntries(Object.entries(cfg.actions).map(([k,p])=>[k,[...p]]));
  const room={size:[1440,900],spawn:[...cfg.spawn],floor:CONFIG.newFloor.map(BOX),actions,
    objects:cfg.obstacles.map(([name,poly])=>physical(name,poly,true)),scale:[4.1,7.4]};
  D07_ROOMS[type]=room;
  WALK[type]={size:[1440,900],nodes:[[...cfg.spawn],...Object.values(actions)],
    edges:Object.values(actions).map((_,i)=>[0,i+1]),actions:Object.fromEntries(Object.keys(actions).map((x,i)=>[x,i+1]))};
  report.applied.push(type);
}
// Route action points become reachable without changing costs, rewards or action labels.
// Adjust only nearby destinations (<= 4% screen distance), never teleport through obstacles.
function nearestSafe(room,target,from){let best=null,bestD=Infinity;
 for(let rad=0;rad<=5;rad+=1){for(let dx=-rad;dx<=rad;dx++)for(let dy=-rad;dy<=rad;dy++){
  if(Math.max(Math.abs(dx),Math.abs(dy))!==rad)continue;
  const p=[target[0]+dx,target[1]+dy];
  if(!d07Clear(room,p))continue;
  if(typeof d07Route==='function'&&!d07Route(room,from,p))continue;
  const d=Math.hypot(dx,dy*room.size[1]/room.size[0]);if(d<bestD){best=p;bestD=d}
 }if(best&&bestD<=rad)break;}return best;}
function checkActions(type){const room=D07_ROOMS[type];if(!room)return;const from=room.spawn;
 if(!d07Clear(room,from)){report.skipped.push(type+':spawn not walkable');return;}
 for(const [action,point] of Object.entries(room.actions)){
  if(d07Clear(room,point)&&d07Route(room,from,point))continue;
  const p=nearestSafe(room,point,from);
  if(p){room.actions[action]=p;D07_CACHE.delete(room)}
  else report.skipped.push(type+':unreachable action '+action);
 }
}
// Defer heavyweight route scans until a player enters a facility; don't slow title/map startup.
const prevMount=d07Mount;
d07Mount=function(stage,type){
 const room=D07_ROOMS[type];
 if(room && !room.__walkwaysAudited){room.__walkwaysAudited=true;checkActions(type);}
 prevMount(stage,type);
 if(!room||stage.querySelector('[data-route-visualization]'))return;
 const help=document.querySelector('#detail .walkHelp');if(!help)return;
 const button=document.createElement('button');button.type='button';button.className='walkways-toggle';
 button.textContent='通れる道を見る';button.setAttribute('aria-pressed','false');
 button.style.cssText='margin:6px 0 2px;padding:7px 10px;font-size:12px;border:1px solid #77b9a4;border-radius:9px';
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
 svg.setAttribute('data-route-visualization','');svg.setAttribute('aria-hidden','true');
 svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:19;pointer-events:none;display:none';svg.style.display='none';
 const ns='http://www.w3.org/2000/svg';
 for(const poly of room.floor){let p=document.createElementNS(ns,'polygon');p.setAttribute('points',poly.map(a=>a.join(',')).join(' '));
 p.setAttribute('fill','rgba(36,171,113,.13)');p.setAttribute('stroke','rgba(21,143,103,.75)');p.setAttribute('stroke-width','.27');svg.appendChild(p)}
 for(const obj of room.objects){let p=document.createElementNS(ns,'polygon');p.setAttribute('points',obj.foot.map(a=>a.join(',')).join(' '));
 p.setAttribute('fill','rgba(220,73,57,.10)');p.setAttribute('stroke','rgba(183,58,50,.7)');p.setAttribute('stroke-width','.24');svg.appendChild(p)}
 stage.appendChild(svg);help.appendChild(button);
 button.onclick=()=>{const visible=svg.style.display!=='none';svg.style.display=visible?'none':'block';
 button.textContent=visible?'通れる道を見る':'通路を隠す';button.setAttribute('aria-pressed',String(!visible));};
};
window.__iwashinAllWalkwaysV1=report;
console.info('[all-walkways] registered',report.applied.length,'rooms; skipped',report.skipped);
})();
