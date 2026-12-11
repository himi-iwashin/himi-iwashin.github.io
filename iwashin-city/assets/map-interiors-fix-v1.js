/* Iwashin City v0.20.8 compatible display/scene patch, external; NO save schema migration.
 * Load LAST after all-facility-walkways-v1.js and pets-v1.js.
 * Keep the existing game core and all other 9 facility scenes unchanged.
 */
(()=>{
 'use strict';
 if(window.__iwashinMapInteriorsFixV1) return;
 if(typeof openDetail!=='function'||typeof leave!=='function'||typeof fitOverview!=='function'||typeof D07_ROOMS==='undefined'||typeof WALK==='undefined'||typeof d07Clear!=='function'){
  console.error('[city-scene-fix] incompatible base game'); return;
 }
 const NEW_ROOMS={"school":{"spawn":[76,83],"size":[1440,1080],"floor":[[[12,49],[23,39],[79,34],[90,45],[90,90],[17,93],[8,78]]],"actions":{"visit":[77,69],"challenge":[78,52]},"objects":[["desks left rear",[[25,45],[39,44],[40,55],[25,56]]],["desks middle rear",[[44,43],[56,42],[58,54],[44,55]]],["desks left front",[[22,57],[40,56],[41,71],[23,73]]],["desks center front",[[43,57],[57,56],[59,73],[43,75]]],["bookshelf right",[[83,46],[90,44],[90,78],[83,78]]],["teachers desk",[[58,35],[77,34],[78,43],[58,45]]]],"scale":[4.4,7.5]},"station":{"spawn":[53,85],"size":[1440,1080],"floor":[[[17,55],[25,41],[70,35],[89,43],[87,65],[72,76],[42,81],[23,76]],[[28,74],[62,74],[62,99],[28,99]]],"actions":{"visit":[70,69],"challenge":[75,51]},"objects":[["ticket counter",[[15,49],[36,43],[45,48],[45,64],[16,69]]],["waiting sofa",[[45,59],[60,56],[70,61],[68,72],[49,76]]],["ticket gates",[[54,37],[70,37],[71,49],[54,51]]],["gift kiosk",[[80,46],[95,43],[95,63],[80,64]]],["plant bed",[[15,76],[29,72],[35,83],[17,88]]]],"scale":[4.4,7.5]},"warehouse":{"spawn":[42,67],"size":[1440,1080],"floor":[[[21,41],[32,34],[80,29],[87,40],[88,65],[69,75],[35,74],[22,62]]],"actions":{"visit":[53,69],"challenge":[60,69]},"objects":[["packing sink",[[15,44],[37,43],[38,62],[15,65]]],["refrigerated cargo",[[48,47],[64,45],[70,58],[62,65],[48,62]]],["forklift",[[72,61],[91,60],[92,80],[75,81]]],["front packing table",[[48,71],[70,70],[69,82],[48,83]]],["rear shelves",[[78,30],[96,28],[96,58],[79,60]]]],"scale":[4.0,7.3]},"tower":{"spawn":[67,55],"size":[1440,1080],"floor":[[[15,50],[26,40],[40,30],[85,28],[94,32],[91,43],[84,47],[74,55],[65,66],[40,72],[23,68],[16,59]]],"actions":{"visit":[79,44],"challenge":[80,34]},"objects":[["center flower bed",[[37,52],[57,49],[64,60],[51,66],[36,63]]],["telescope platform",[[58,33],[76,33],[78,46],[59,47]]],["left benches",[[15,52],[37,50],[39,62],[15,64]]],["front entry roof",[[12,78],[34,74],[43,88],[12,91]]]],"scale":[4.4,7.7]},"cafe":{"spawn":[60,72],"size":[1440,1080],"floor":[[[20,41],[32,35],[82,32],[91,44],[88,58],[78,68],[64,75],[36,73],[22,62]]],"actions":{"cook":[62,48],"menu":[76,62],"staff":[72,69],"challenge":[67,69]},"objects":[["counter",[[24,31],[63,30],[64,46],[24,47]]],["table left",[[22,49],[39,47],[42,62],[23,65]]],["table center",[[47,50],[60,47],[62,65],[47,67]]],["table right",[[69,43],[82,42],[84,59],[69,61]]],["sofa right",[[73,69],[91,67],[91,81],[75,82]]],["front bookcase",[[32,80],[49,77],[52,91],[31,94]]]],"scale":[4.3,7.4]}};
 const summary={camera:true,rooms:[],skipped:[]};
 // Capture the exact player-selected map framing, not a new map fitted to the full town.
 // Keep a separate localStorage key and NEVER change the town save-game payload.
 const cameraKey='iwashin-city-camera-before-detail-v1';
 let lastFrame=null,holdFit=false;
 function safeStore(v){try{localStorage.setItem(cameraKey,JSON.stringify(v));}catch(_){}}
 function saneFrame(x){return x&&Number.isFinite(x.zoom)&&x.zoom>=.04&&x.zoom<=2.2&&x.pan&&Number.isFinite(x.pan.x)&&Number.isFinite(x.pan.y)&&Math.abs(x.pan.x)<20000&&Math.abs(x.pan.y)<20000;}
 const baseOpen=openDetail,baseLeave=leave,baseFit=fitOverview;
 openDetail=function(k){
  if(s.buildings[k]&&$('town').style.display!=='none'){
   lastFrame={zoom,pan:{x:pan.x,y:pan.y},overviewMode:!!overviewMode,fitExtent,extent:s.extent,scrollY:window.scrollY||0};safeStore(lastFrame);
  }
  return baseOpen.apply(this,arguments);
 };
 fitOverview=function(){if(holdFit)return;return baseFit.apply(this,arguments)};
 leave=function(){
  const prior=saneFrame(lastFrame)&&lastFrame.extent===s.extent?lastFrame:null;
  holdFit=!!prior;
  const result=baseLeave.apply(this,arguments);
  if(!prior){holdFit=false;return result;}
  function restore(){
   // resize() in leave() schedules an overview fit. Guard it while restoring.
   zoom=prior.zoom;pan={x:prior.pan.x,y:prior.pan.y};
   overviewMode=prior.overviewMode;fitExtent=prior.fitExtent;
   updateViewLabel();draw();
  }
  restore();
  requestAnimationFrame(()=>{
   restore();
   // Allow normal responsive fit on subsequent actual window resize.
   requestAnimationFrame(()=>{holdFit=false;});
   window.scrollTo?.(0,prior.scrollY||0);
  });
  return result;
 };
 // Geometry registration occurs after the existing walkways overlay has run.
 // Only replace its five NEW placeholder scenes. Nine mature scenes are untouched.
 for(const [type,v] of Object.entries(NEW_ROOMS)){
  const room=D07_ROOMS[type];
  if(!room||room.size[0]!==1440||room.size[1]!==900||room.__citySceneV1){
   summary.skipped.push(type+':unknown or already replaced room');continue;
  }
  const allWalkways=window.__iwashinAllWalkwaysV1;
  if(!allWalkways?.applied?.includes(type)){
   summary.skipped.push(type+':missing base walkways integration');continue;
  }
  const noVisualMask=[[0,0],[0,0],[0,0]];
  const objects=v.objects.map(([name,poly])=>({name,foot:poly.map(p=>[...p]),mask:noVisualMask.map(p=>[...p]),depth:[[0,0],[0,0]]}));
  const next={...room,size:[...v.size],spawn:[...v.spawn],scale:[...v.scale],
   floor:v.floor.map(p=>p.map(q=>[...q])),actions:Object.fromEntries(Object.entries(v.actions).map(([key,p])=>[key,[...p]])),
   objects,__citySceneV1:true,__walkwaysAudited:true};
  // Validate all 5 scene definitions, each action and the spawn before replacing it.
  if(!d07Clear(next,next.spawn)){
   summary.skipped.push(type+':spawn blocked');continue;
  }
  const invalidAction=Object.entries(next.actions).find(([a,p])=>!d07Clear(next,p));
  if(invalidAction){summary.skipped.push(type+':unreachable '+invalidAction[0]);continue;}
  D07_ROOMS[type]=next;
  WALK[type]={...WALK[type],size:[...v.size]};
  D07_CACHE.delete(next);
  summary.rooms.push(type);
 }
 // Prevent mismatch if not all 5 images were uploaded. The original file loads and
 // the original geometry can be restored safely by omitting this patch script.
 window.__iwashinMapInteriorsFixV1=summary;
 console.info('[city-scene-fix]',summary);
})();
