/* shared by the two 3D demos: renderer sized to the stage, studio light, turn and zoom; draws only when something changed */
import * as THREE from 'three';
export {THREE};
export function view(A,{fov=30,yaw=.7,pitch=.55,dist=18,min=8,max=30,pmin=.08,pmax=1.35,target=[0,0,0],fit=9,label}){
 const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}); const cv=R.domElement;
 cv.tabIndex=0; cv.setAttribute('role','application'); cv.setAttribute('aria-label',label); A.stage.append(cv);
 R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFShadowMap; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.25;
 const scene=new THREE.Scene(); scene.background=new THREE.Color('#07050e'); const cam=new THREE.PerspectiveCamera(fov,1,.05,200);
 const env=new THREE.Scene(); env.background=new THREE.Color('#0a0813');
 for(const[c,i,w,h,p] of [['#ffffff',5,6,2,[-6,7,4]],['#7F4DFE',6,3,9,[9,2,-3]],['#B9A2FF',2.2,10,1.4,[0,3,9]],['#4520B0',3,8,3,[-9,0,-5]]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);env.add(m)}
 const pm=new THREE.PMREMGenerator(R), rt=pm.fromScene(env,.03); scene.environment=rt.texture;
 const sun=new THREE.DirectionalLight('#ffffff',2.4); sun.position.set(-7,11,6); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9}); sun.shadow.bias=-.0004; sun.shadow.normalBias=.02;
 const rim=new THREE.DirectionalLight('#8b5cff',3.2); rim.position.set(8,4,-6); scene.add(sun,rim);
 const goal={yaw,pitch,dist,t:new THREE.Vector3(...target),eye:null}, now={yaw,pitch,dist,t:new THREE.Vector3(...target)};
 let dirty=true, W=1,H=1, dpr=Math.min(devicePixelRatio||1,2), slow=0, onFrame=null;
 const q=+new URLSearchParams(location.search).get('dpr'); if(q) dpr=q;
 const size=()=>{ W=A.stage.clientWidth||1; H=A.stage.clientHeight||1; R.setPixelRatio(dpr); R.setSize(W,H,false); cam.aspect=W/H; cam.updateProjectionMatrix(); dirty=true; A.wake() };
 const ro=new ResizeObserver(size); ro.observe(A.stage);
 const change=()=>{dirty=true;A.wake()};
 /* one finger or mouse turns, two fingers or wheel zoom */
 const P=new Map(); let pinch=0, moved=0;
 const zoom=f=>{ goal.eye?0:goal.dist=Math.max(min,Math.min(max,goal.dist*f)); change() };
 const turn=(dx,dy)=>{ if(goal.eye){goal.yaw+=dx*.005; goal.pitch=Math.max(-.6,Math.min(.6,goal.pitch+dy*.004))} else {goal.yaw-=dx*.007; goal.pitch=Math.max(pmin,Math.min(pmax,goal.pitch+dy*.005))} change() };
 const S=A.stage; A.on(S,'pointerdown',e=>{ P.set(e.pointerId,[e.clientX,e.clientY]); if(P.size===1)moved=0; pinch=0});
 A.on(S,'pointermove',e=>{const o=P.get(e.pointerId); if(!o)return; const dx=e.clientX-o[0], dy=e.clientY-o[1]; o[0]=e.clientX; o[1]=e.clientY; moved+=Math.abs(dx)+Math.abs(dy);
   if(moved>6&&!S.hasPointerCapture(e.pointerId)) S.setPointerCapture(e.pointerId);   // a drag may start on a hotspot; a tap still reaches it
   if(P.size===1) turn(dx,dy); else { const[a,b]=[...P.values()], d=Math.hypot(a[0]-b[0],a[1]-b[1]); if(pinch) zoom(pinch/d); pinch=d } });
 const up=e=>{P.delete(e.pointerId); pinch=0}; A.on(window,'pointerup',up); A.on(window,'pointercancel',up);
 A.on(cv,'wheel',e=>{e.preventDefault(); zoom(Math.exp(e.deltaY*.0012))},{passive:false});
 A.on(cv,'keydown',e=>{const k={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key]; if(k){e.preventDefault();turn(...k)} else if(e.key==='+'||e.key==='='){zoom(.85)} else if(e.key==='-'){zoom(1.18)}});
 A.loop(dt=>{ const k=A.still?1:1-Math.exp(-dt*9);
   let d=Math.abs(goal.yaw-now.yaw)+Math.abs(goal.pitch-now.pitch)+Math.abs(goal.dist-now.dist)*.1+goal.t.distanceTo(now.t);
   now.yaw+=(goal.yaw-now.yaw)*k; now.pitch+=(goal.pitch-now.pitch)*k; now.dist+=(goal.dist-now.dist)*k; now.t.lerp(goal.t,k);
   const moving=(onFrame&&onFrame(dt,k))||d>.002; if(!moving&&!dirty) return false; dirty=false;
   const cp=Math.cos(now.pitch), sp=Math.sin(now.pitch);
   if(goal.eye){ cam.fov=W<H?78:64; cam.position.copy(now.t); cam.lookAt(now.t.x+Math.sin(now.yaw)*cp,now.t.y-sp,now.t.z-Math.cos(now.yaw)*cp) }
   else { cam.fov=fov; const asp=W/H, far=now.dist*Math.max(1,fit/10/asp); cam.position.set(now.t.x+Math.sin(now.yaw)*cp*far,now.t.y+sp*far,now.t.z+Math.cos(now.yaw)*cp*far); cam.lookAt(now.t) }
   cam.updateProjectionMatrix(); const t0=performance.now(); R.render(scene,cam); V.after&&V.after();
   /* too slow for three frames in a row: fewer pixels */
   slow=(dt>.034&&moving)?slow+1:0; if(slow>8&&dpr>1&&!q){dpr=Math.max(1,dpr-.5); slow=0; size()} });
 A.free(()=>{ ro.disconnect(); const seen=new Set();
   scene.traverse(o=>{ if(o.geometry&&!seen.has(o.geometry)){seen.add(o.geometry);o.geometry.dispose()} for(const m of [].concat(o.material||[])) if(!seen.has(m)){seen.add(m);m.dispose()} });
   env.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()}); sun.shadow.map&&sun.shadow.map.dispose(); rt.dispose(); pm.dispose(); R.dispose(); R.forceContextLoss(); window.__dfreed=(window.__dfreed||0)+1 });
 const V={R,scene,cam,cv,goal,now,change,zoom,turn,moved:()=>moved,size:()=>[W,H],set frame(f){onFrame=f},after:null};
 const M=(c,r=.55,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
 const add=(g,m,p=[0,0,0],par=scene,sh=true)=>{const x=new THREE.Mesh(g,m);x.position.set(...p);x.castShadow=sh;x.receiveShadow=true;par.add(x);return x};
 const box=(w,h,d,m,p,par)=>add(new THREE.BoxGeometry(w,h,d),m,p,par);
 const vio=(i=2.2)=>M('#1a0f3d',.4,0,{emissive:'#7F4DFE',emissiveIntensity:i});
 Object.assign(V,{M,add,box,vio});
 window.__dview=V; A.free(()=>delete window.__dview);
 return V }
