/* card 01: an invented pavilion (the one on the card), built in code. Turn, zoom, go inside, take it apart, pick an area. */
import {THREE,view} from './three-kit.js';
export default A=>{
 const V=view(A,{yaw:.72,pitch:.6,dist:18,min:10,max:34,target:[0,1.1,0],fit:10,label:'Invented pavilion. Drag or arrow keys to turn it, plus and minus to zoom.'});
 const {M,add,box,vio,scene}=V, G=()=>{const g=new THREE.Group();scene.add(g);return g};
 const stone=M('#8d8798',.8), wall=M('#d9d5e2',.75), wood=M('#6a4f45',.6), wood2=M('#7d5f52',.6), metal=M('#24202e',.35,.8), dark=M('#1b1826',.7);
 const floor=add(new THREE.PlaneGeometry(200,200),M('#0c0a15',.85),[0,-.62,0],scene,false); floor.rotation.x=-Math.PI/2;
 const base=G(), walls=G(), things=G(), glazing=G(), roof=G();
 box(7.2,.28,4.8,stone,[0,.34,0],base); box(7.5,.12,5.1,dark,[0,.14,0],base); box(7.22,.035,4.82,vio(1.6),[0,.215,0],base);
 for(let i=0;i<30;i++) box(.232,.03,4.6,i%3?wood:wood2,[-3.48+i*.24,.495,0],base);
 for(let i=0;i<3;i++) box(1.5,.09,.26,stone,[1.4,.32-i*.1,2.55+i*.27],base);
 const y=1.25;
 box(3.1,1.5,.14,wall,[-1.9,y,-2.15],walls); box(.14,1.5,2.7,wall,[-3.4,y,-.86],walls); box(.12,1.5,1.9,wall,[-.4,y,-1.25],walls); box(1.6,1.5,.12,wall,[-2.6,y,.4],walls);
 const T=things;
 box(1.25,.22,.6,M('#4b3a86',.9),[-2.55,.62,-1.6],T); box(1.25,.34,.14,M('#4b3a86',.9),[-2.55,.85,-1.94],T); box(.7,.06,.42,dark,[-2.5,.75,-.85],T); for(const x of[-2.78,-2.22]) box(.05,.22,.3,metal,[x,.62,-.85],T);
 box(1.1,.3,1.5,M('#e6e2ee',.95),[1.0,.66,-1.2],T); box(1.1,.14,.32,M('#7F4DFE',.8),[1.0,.87,-1.72],T); box(1.2,.7,.08,wood,[1.0,.86,-2.02],T);
 box(1.5,.07,.7,wood2,[1.9,.98,.9],T); for(const x of[1.25,2.55]) for(const z of[.62,1.18]) box(.06,.46,.06,metal,[x,.73,z],T);
 for(const z of[.25,1.55]) for(const x of[1.55,2.25]){box(.34,.06,.34,dark,[x,.78,z],T); box(.34,.34,.05,dark,[x,.98,z+(z<1?-.16:.16)],T)}
 add(new THREE.CylinderGeometry(.17,.12,.3,24),stone,[-.9,.66,1.6],T); const leaf=new THREE.IcosahedronGeometry(.11,0), lm=M('#3f6b57',.8); for(let i=0;i<22;i++){const a=i*2.4,r=.09+.012*i; add(leaf,lm,[-.9+Math.cos(a)*r*.8,.93+(i%7)*.055,1.6+Math.sin(a)*r*.8],T)}
 const glass=new THREE.MeshPhysicalMaterial({color:'#8f7cff',roughness:.06,transparent:true,opacity:.17,clearcoat:1,depthWrite:false});
 const pane=(x,z,w,rot)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;glazing.add(g); add(new THREE.BoxGeometry(w,1.46,.03),glass,[0,0,0],g,false); const n=Math.round(w/.8); for(let k=0;k<=n;k++) box(.04,1.5,.07,metal,[-w/2+k*w/n,0,0],g); box(w,.05,.07,metal,[0,.73,0],g)};
 pane(1.6,-2.2,3.6,0); pane(3.42,-.4,3.4,Math.PI/2); pane(-3.4,1.3,1.8,Math.PI/2);
 for(const[x,z] of[[-3.4,2.2],[3.42,2.2],[-.4,2.2],[3.42,-2.2]]) box(.11,1.5,.11,metal,[x,y,z],walls);
 /* roof group sits on the posts at y=2.1 */
 box(7.7,.2,5.3,M('#2a2638',.6,.4),[0,0,0],roof); const under=vio(2.4); box(7.72,.05,5.32,under,[0,-.11,0],roof);
 const seam=M('#5a5370',.35,.8); for(let i=0;i<24;i++) box(.035,.07,5.15,seam,[-3.68+i*.32,.13,0],roof);
 box(1.9,.16,1.2,metal,[-1.5,.2,-.6],roof); box(1.7,.05,1.0,M('#6b52d8',.1,.3,{emissive:'#7F4DFE',emissiveIntensity:.9}),[-1.5,.3,-.6],roof);
 box(.9,.3,.6,M('#77708a',.5,.6),[2.2,.28,1.1],roof); for(let i=0;i<6;i++) box(.09,.02,.5,dark,[1.86+i*.135,.44,1.1],roof);
 /* warm ceiling strips and a lamp, for the view from inside */
 const lamp=M('#fff4e8',.5,0,{emissive:'#ffe9d2',emissiveIntensity:1.6}); for(const[x,z] of[[-1.9,-.9],[1.4,-1],[1.9,.9]]) box(1.1,.03,.09,lamp,[x,-.13,z],roof);
 const inner=new THREE.PointLight('#ffe4cf',0,9,1.6); inner.position.set(0,1.8,0); scene.add(inner);
 const AREAS={living:{n:'Living',r:[-3.34,-.46,-2.1,.34],eye:[-1.0,1.55,.95],yaw:-.62},bedroom:{n:'Bedroom',r:[-.34,3.36,-2.14,0],eye:[.1,1.55,.6],yaw:.5},
   dining:{n:'Dining',r:[.45,3.36,.06,2.14],eye:[-.1,1.55,.2],yaw:2.0},terrace:{n:'Terrace',r:[-3.34,.34,.46,2.14],eye:[.3,1.55,1.9],yaw:-1.7}};
 const mark=add(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:'#8b5cff',transparent:true,opacity:.5,depthWrite:false}),[0,.53,0],scene,false); mark.rotation.x=-Math.PI/2; mark.visible=false; mark.castShadow=mark.receiveShadow=false;
 const card=A.el('div',{class:'dcard',hidden:''}); A.stage.append(card);
 const on={roof:true,glazing:true,walls:true,things:true}; let mode='out', area=null, ex=0, exGoal=0;
 const place=()=>{ roof.position.y=2.1+ex*2.4; glazing.position.set(ex*.9,ex*.55,-ex*.5); walls.position.y=ex*.9; things.position.y=ex*.28; base.position.y=-ex*.45;
   roof.visible=on.roof; glazing.visible=on.glazing; walls.visible=on.walls; things.visible=on.things };
 place();
 V.frame=(dt,k)=>{ if(Math.abs(exGoal-ex)<.002){ if(ex===exGoal) return false; ex=exGoal } else ex+=(exGoal-ex)*k; place(); return true };
 const rows=A.el('div',{class:'drow'}), zin=A.button('+',()=>V.zoom(.83),{'aria-label':'Zoom in'}), zout=A.button('−',()=>V.zoom(1.2),{'aria-label':'Zoom out'});
 let setMode, setArea, slider;
 function goArea(k){ area=k; const a=AREAS[k]; mark.visible=!!a&&mode==='out';
   if(a){ const[x0,x1,z0,z1]=a.r; mark.scale.set(x1-x0,z1-z0,1); mark.position.set((x0+x1)/2,.53+walls.position.y*0,(z0+z1)/2);
     card.hidden=false; card.replaceChildren(A.el('b',{},a.n),'A sample area in an invented pavilion.'); A.say(a.n+' selected');
     if(mode==='in'){ V.goal.t.set(...a.eye); V.goal.yaw=a.yaw; V.goal.pitch=.12 } else { V.goal.t.set((x0+x1)/4,1.0,(z0+z1)/4); V.goal.pitch=Math.max(V.goal.pitch,.85) } }
   else card.hidden=true; setArea&&setArea(k||''); V.change() }
 function goMode(m){ mode=m; const inside=m==='in'; V.goal.eye=inside; inner.intensity=inside?9:0; under.emissiveIntensity=inside?0:2.4; under.color.set(inside?'#4a4458':'#1a0f3d'); V.R.toneMappingExposure=inside?1.05:1.25; slider.disabled=inside; zin.disabled=zout.disabled=inside;
   if(inside){ exGoal=ex=0; slider.value=0; Object.keys(on).forEach(k=>on[k]=true); syncLayers(); place(); goArea(area||'living'); Object.assign(V.now,{yaw:V.goal.yaw,pitch:V.goal.pitch}); V.now.t.copy(V.goal.t) }
   else { Object.assign(V.goal,{yaw:.72,pitch:.6,dist:18}); V.goal.t.set(0,1.1,0); V.now.t.set(0,1.1,0); V.now.yaw=.72; V.now.pitch=.6; area=null; goArea(null) }
   A.say(inside?'Interior view':'Exterior view'); V.change() }
 setMode=A.chips('View',[['out','Exterior'],['in','Interior']],goMode,'out',rows); rows.append(zin,zout);
 slider=A.el('input',{type:'range',min:0,max:100,value:0,'aria-label':'Exploded view'});
 A.on(slider,'input',()=>{exGoal=slider.value/100; V.goal.t.y=1.1+exGoal*.9; V.goal.dist=Math.max(V.goal.dist,18+exGoal*7); V.change()});
 const layers=A.el('div',{class:'dchips',role:'group','aria-label':'Layers'});
 const syncLayers=()=>layers.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',on[b.dataset.k]));
 for(const[k,n] of[['roof','Roof'],['glazing','Glass'],['walls','Walls'],['things','Furniture']]) layers.append(A.button(n,()=>{on[k]=!on[k];syncLayers();place();V.change()},{'data-k':k}));
 syncLayers(); A.ctl.append(rows,A.el('label',{},'Explode',slider),layers);
 setArea=A.chips('Areas',Object.entries(AREAS).map(([k,a])=>[k,a.n]),k=>goArea(k===area?null:k),'');
 /* a tap on the floor picks the area under it */
 const ray=new THREE.Raycaster(), pl=new THREE.Plane(new THREE.Vector3(0,1,0),-.52), hit=new THREE.Vector3();
 A.on(V.cv,'pointerup',e=>{ if(mode!=='out'||V.moved()>8) return; const r=V.cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),V.cam);
   if(!ray.ray.intersectPlane(pl,hit)) return; const k=Object.keys(AREAS).find(k=>{const[x0,x1,z0,z1]=AREAS[k].r; return hit.x>=x0&&hit.x<=x1&&hit.z>=z0&&hit.z<=z1}); if(k) goArea(k) });
 window.__darch={state:()=>({mode,area,ex:+ex.toFixed(2),...on,yaw:+V.now.yaw.toFixed(2),dist:+V.now.dist.toFixed(1)})}; A.free(()=>delete window.__darch);
}
