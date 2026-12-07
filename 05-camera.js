clippedMaterials();buildBatches();
const presets={all:[0,3.0,0,1,.49,.239],street:[-.6,8.3,-.45,1.71,.28,.40],hall:[.3,3.45,3.18,1.95,.20,.20],platform:[.25,-1.12,2.70,2.14,.14,.20],deep:[2.2,-5.95,.9,2.65,.22,.27]};
let az=.49,el=.239,zoom=1,aim=new T.Vector3(0,3.0,0),dest=aim.clone(),wantZoom=1,preset='all',wantAz=az,wantEl=el,freeAt=0,held=new Map(),lastPinch=0,animTime=19.25,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,lastTs=0,simT=animTime;
const url=new URL(location.href),frameAt=url.searchParams.has('time')?Number(url.searchParams.get('time')):null,qa=Number.isFinite(frameAt);let cameraMode='all',following=false,lastStage='';
const follow=document.getElementById('follow'),markerVector=new T.Vector3();
function followState(on){following=on;lastStage='';follow.classList.toggle('sel',on);follow.setAttribute('aria-pressed',String(on));follow.textContent=on?'◉ Following':'◎ Follow commuter';if(!on)heroMark.style.display='none';}
follow.onclick=()=>{if(following){select('all');return}followState(true);if(paused){paused=false;syncPlay()}freeAt=0;};
function select(name,now=false){if(!presets[name])return;followState(false);let q=presets[name];preset=name;cameraMode=name;dest.set(q[0],q[1],q[2]);wantZoom=q[3];wantAz=q[4];wantEl=q[5];freeAt=performance.now()+5400;if(now){az=wantAz;el=wantEl;zoom=wantZoom;aim.copy(dest)}for(let b of document.querySelectorAll('[data-view]')){let active=b.dataset.view===name;b.classList.toggle('sel',active);b.setAttribute('aria-pressed',String(active))}}
for(let b of document.querySelectorAll('[data-view]'))b.addEventListener('click',()=>select(b.dataset.view));document.getElementById('home').onclick=()=>select('all');function syncPlay(){let b=document.getElementById('play');b.textContent=paused?'▶ Play':'Ⅱ Pause';b.setAttribute('aria-label',paused?'Play animation':'Pause animation');b.setAttribute('aria-pressed',String(paused))}syncPlay();document.getElementById('play').onclick=()=>{paused=!paused;syncPlay()};
const motion=matchMedia('(prefers-reduced-motion: reduce)');motion.addEventListener?.('change',e=>{if(e.matches){paused=true;syncPlay()}});
function input(){freeAt=performance.now()+4300;cameraMode='manual'}
cvs.addEventListener('pointerdown',e=>{cvs.focus({preventScroll:true});cvs.setPointerCapture(e.pointerId);held.set(e.pointerId,[e.clientX,e.clientY]);lastPinch=0;input()});
cvs.addEventListener('pointermove',e=>{if(!held.has(e.pointerId))return;let old=held.get(e.pointerId);held.set(e.pointerId,[e.clientX,e.clientY]);input();if(held.size===1){wantAz-=(e.clientX-old[0])*.0065;wantEl=CL(wantEl+(e.clientY-old[1])*.0048,-.32,1.18)}else{let [a,b]=[...held.values()],s=Math.hypot(a[0]-b[0],a[1]-b[1]);if(lastPinch>1&&s>1)wantZoom=CL(wantZoom*s/lastPinch,.62,4.5);lastPinch=s}});
for(let ev of ['pointerup','pointercancel','lostpointercapture'])cvs.addEventListener(ev,e=>{held.delete(e.pointerId);lastPinch=0;freeAt=performance.now()+4300});
cvs.addEventListener('wheel',e=>{e.preventDefault();input();wantZoom=CL(wantZoom*Math.exp(-CL(e.deltaY,-350,350)*.0016),.62,4.5)},{passive:false});
cvs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home',' '].includes(e.key))return;e.preventDefault();input();if(e.key==='ArrowLeft')wantAz-=.20;if(e.key==='ArrowRight')wantAz+=.20;if(e.key==='ArrowUp')wantEl=CL(wantEl+.10,-.32,1.18);if(e.key==='ArrowDown')wantEl=CL(wantEl-.10,-.32,1.18);if(e.key==='+'||e.key==='=')wantZoom=CL(wantZoom*1.16,.62,4.5);if(e.key==='-')wantZoom=CL(wantZoom/1.16,.62,4.5);if(e.key==='Home')select('all');if(e.key===' ')document.getElementById('play').click()});
let captureWait=null, filmCanvas=null, filmContext=null;let renderKey='';let W=1,H=1,baseHalf=19;function resize(){W=innerWidth;H=innerHeight;let aspect=W/H;R.setPixelRatio(Math.min(devicePixelRatio,aspect<.85?1.35:1.6));R.setSize(W,H,false);baseHalf=Math.max(20.1,25.9/aspect);C.left=-baseHalf*aspect;C.right=baseHalf*aspect;C.top=baseHalf;C.bottom=-baseHalf;C.updateProjectionMatrix()}addEventListener('resize',resize);resize();if(qa){select(url.searchParams.get('view')||'all',true);if(url.searchParams.has('az'))az=wantAz=Number(url.searchParams.get('az'));if(url.searchParams.has('el'))el=wantEl=Number(url.searchParams.get('el'));if(url.searchParams.has('zoom'))zoom=wantZoom=Number(url.searchParams.get('zoom'));animTime=frameAt;paused=true;syncPlay();if(url.searchParams.get('follow')==='1')followState(true)}
const diag={};window.vesperDiagnostics=diag;
function draw(ts){
 let elapsed=lastTs?Math.max(0,(ts-lastTs)/1000):0;lastTs=ts;let dt=Math.min(.18,elapsed);
 if(!paused)animTime=mod(animTime+elapsed,64);
 let snap=1-Math.exp(-7*dt),t=animTime;
 if(following){ride(t);const f=trip,local=f.at;let k=f.stage==='street'?[.25,.39,2.4]:f.stage==='hall'?[.18,.145,2.44]:[.10,.165,2.91];
 if(lastStage!==f.stage){lastStage=f.stage;if(ts>freeAt||cameraMode!=='manual'){wantAz=k[0];wantEl=k[1];wantZoom=k[2]}}
 dest.set(CL(f.x,-15.8,16.3),f.y+.7,CL(f.z,.0,5.55));
 }else if(!paused&&!held.size&&ts>freeAt){let fade=CL((ts-freeAt)/1400,0,1);wantAz+=dt*.038*fade;}
 az=mix(az,wantAz,snap);el=mix(el,wantEl,snap);zoom=mix(zoom,wantZoom,snap);aim.lerp(dest,snap);
 C.zoom=zoom;C.updateProjectionMatrix();C.position.set(aim.x+Math.sin(az)*Math.cos(el)*68,aim.y+Math.sin(el)*68,aim.z+Math.cos(az)*Math.cos(el)*68);C.lookAt(aim);
 let key=[t,az.toFixed(5),el.toFixed(5),zoom.toFixed(5),aim.x.toFixed(3),aim.y.toFixed(3),aim.z.toFixed(3),W,H,paused,held.size,cameraMode,following].join();
 if(key===renderKey){requestAnimationFrame(draw);return}renderKey=key;fn.forEach(f=>f(t));updateBatches();R.render(S,C);
 if(captureWait){
 let [name,done]=captureWait;captureWait=null;
 if(!filmCanvas){filmCanvas=document.createElement('canvas');filmContext=filmCanvas.getContext('2d');}
 filmCanvas.width=W;filmCanvas.height=H;let cx=filmContext;
 let g=cx.createRadialGradient(W*.50,H*.46,W*.14,W*.51,H*.50,W*.65);g.addColorStop(0,'#26323e');g.addColorStop(.42,'#1a232d');g.addColorStop(1,'#0b1119');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.drawImage(cvs,0,0,W,H);
 cx.fillStyle='#dfcca2';cx.font='15px Georgia';cx.fillText(name.toUpperCase(),32,34);done(filmCanvas.toDataURL('image/jpeg',.91));
 }
 if(following&&trip.vis>.31&&Math.abs(trip.x)<19.98){markerVector.set(trip.x,trip.y+1.80,trip.z).project(C);heroMark.style.display=(Math.abs(markerVector.x)<.99&&Math.abs(markerVector.y)<.86)?'block':'none';heroMark.style.left=((markerVector.x*.5+.5)*W)+'px';heroMark.style.top=((.5-markerVector.y*.5)*H)+'px';}else heroMark.style.display='none';
 let v=route(t),state=trafficPhase(t);document.getElementById('service').textContent=following?'COMMUTER / '+trip.phase:'N / '+v.phase+'     ·     R / River line';
 Object.assign(diag,{t,paused,az,el,zoom,cameraMode,preset,held:held.size,freeAt,trainX:v.x,door:v.door,signal:['red','amber','green'][state],draws:R.info.render.calls,triangles:R.info.render.triangles,lowerZ:lower.position.z,trip:{...trip}});
 window.__vesperReady=true;
 requestAnimationFrame(draw);
}
if(url.searchParams.get('capture')==='1'){
 window.vesperControl={frame(t,view,changes={}){animTime=mod(t,64);paused=true;if(view==='follow'){followState(true);ride(animTime);let f=trip,k=f.stage==='street'?[.25,.39,2.4]:f.stage==='hall'?[.18,.145,2.44]:[.10,.165,2.91];dest.set(CL(f.x,-15.8,16.3),f.y+.7,CL(f.z,0,5.55));aim.copy(dest);az=wantAz=k[0];el=wantEl=k[1];zoom=wantZoom=k[2];lastStage=f.stage;}else if(view){select(view,true)}if('az'in changes)az=wantAz=changes.az;if('el'in changes)el=wantEl=changes.el;if('zoom'in changes)zoom=wantZoom=changes.zoom;if('cx'in changes)aim.x=dest.x=changes.cx;if('cy'in changes)aim.y=dest.y=changes.cy;if('cz'in changes)aim.z=dest.z=changes.cz;renderKey='';return animTime;}, jpeg(name){return new Promise(resolve=>{captureWait=[name,resolve];renderKey='';});}, state(t){let r=route(t),q=exchange.map(f=>f(t));ride(mod(t,64));return {t,route:r,trip:{...trip},lower:mod(t+5,32)/32*46-23,road:roadFlights.map(x=>[x.dir,x.L,x.position(t)]),signal:trafficPhase(t),exchange:q};}};
}
requestAnimationFrame(draw);
}catch(e){let el=document.getElementById('err');el.style.display='block';el.textContent='This diorama needs WebGL. Open it in an up-to-date browser with graphics acceleration enabled. '+e.message;console.error(e)}})();
