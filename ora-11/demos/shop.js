/* card 03: an invented table speaker. Turn, zoom, open the feature points, change the finish. */
import {THREE,view} from './three-kit.js';
export default A=>{
 const V=view(A,{fov:28,yaw:.67,pitch:.3,dist:13,min:7,max:20,pmin:-.05,pmax:1.3,target:[0,1.7,0],fit:8,label:'Invented table speaker. Drag or arrow keys to turn it, plus and minus to zoom.'});
 const {M,add,box,vio,scene}=V;
 const floor=add(new THREE.PlaneGeometry(200,200),M('#0c0a15',.85),[0,0,0],scene,false); floor.rotation.x=-Math.PI/2;
 const body=M('#1c1830',.28,.85), ring=M('#8b6bff',.18,1), rib=M('#514a6d',.3,.9), cap=M('#2b2545',.2,1), glow=vio(3.4);
 add(new THREE.CylinderGeometry(2.3,2.45,.5,96),M('#15121f',.6,.2),[0,.25,0]); add(new THREE.TorusGeometry(2.31,.018,12,160),vio(3),[0,.5,0]).rotation.x=Math.PI/2;
 const g=new THREE.Group(); g.position.y=.52; scene.add(g);
 add(new THREE.LatheGeometry([[0,0],[1.05,0],[1.22,.1],[1.25,.3],[1.25,2.45],[1.19,2.68],[1.0,2.8],[0,2.8]].map(a=>new THREE.Vector2(...a)),128),body,[0,0,0],g);
 const rg=new THREE.CylinderGeometry(.017,.017,1.55,8); for(let i=0;i<150;i++){const a=i/150*Math.PI*2; add(rg,rib,[Math.sin(a)*1.262,1.22,Math.cos(a)*1.262],g)}
 for(const h of[.4,2.04]) add(new THREE.TorusGeometry(1.27,.045,16,160),ring,[0,h,0],g).rotation.x=Math.PI/2;
 add(new THREE.TorusGeometry(.72,.035,16,120),glow,[0,2.815,0],g).rotation.x=Math.PI/2;
 add(new THREE.CylinderGeometry(.56,.6,.1,80),cap,[0,2.84,0],g);
 const tick=new THREE.BoxGeometry(.015,.012,.07), tm=M('#c9bfff',.3,.8); for(let i=0;i<40;i++){const a=i/40*Math.PI*2; add(tick,tm,[Math.sin(a)*.92,2.808,Math.cos(a)*.92],g).rotation.y=a}
 const front=new THREE.DirectionalLight('#cfc4ff',2.2); front.position.set(3,4,9); scene.add(front); V.R.toneMappingExposure=1.55;
 const FIN={violet:{n:'Violet graphite',body:['#1c1830',.28,.85],ring:'#8b6bff',rib:'#514a6d',cap:'#2b2545'},
   porcelain:{n:'Porcelain',body:['#e9e6f2',.42,.05],ring:'#a9a3bd',rib:'#c9c4d8',cap:'#f1eff8'},
   copper:{n:'Copper night',body:['#141019',.35,.7],ring:'#d99a6c',rib:'#8a5a44',cap:'#2a1c18'}};
 const finish=k=>{const f=FIN[k]; body.color.set(f.body[0]); body.roughness=f.body[1]; body.metalness=f.body[2]; ring.color.set(f.ring); rib.color.set(f.rib); cap.color.set(f.cap); A.say(f.n+' finish'); V.change()};
 /* feature points: real buttons placed over the object, hidden when their side faces away */
 const PTS=[{n:'Touch ring',t:'Demo feature: a lit ring on top, shown as the control.',p:[.5,3.36,.52],nm:[0,1,0]},
  {n:'Grille',t:'Demo feature: 150 slim ribs around the body.',p:[.93,1.75,.92],nm:[.71,0,.71]},
  {n:'Base light',t:'Demo feature: a line of light where it meets the plinth.',p:[-1.64,.52,1.64],nm:[-.6,.5,.6]},
  {n:'Back port',t:'Demo feature: power and pairing, hidden at the back.',p:[0,1.0,-1.29],nm:[0,0,-1]}];
 box(.34,.16,.05,M('#07050e',.3,.9),[0,.48,-1.27],g); box(.2,.035,.03,vio(2),[0,.48,-1.3],g);
 const card=A.el('div',{class:'dcard',hidden:''}); A.stage.append(card); let cur=-1;
 const pick=i=>{ cur=i===cur?-1:i; dots.forEach((d,n)=>d.setAttribute('aria-pressed',n===cur)); card.hidden=cur<0; setPt(cur); if(cur<0)return; const P=PTS[cur]; card.replaceChildren(A.el('b',{},P.n),P.t); A.say(P.n+'. '+P.t);
   const[x,,z]=P.nm; if(x||z){ let y=Math.atan2(x,z); y+=Math.round((V.goal.yaw-y)/(2*Math.PI))*2*Math.PI; V.goal.yaw=y; V.goal.pitch=.25 } else V.goal.pitch=.9; V.change() };
 const dots=PTS.map((P,i)=>{const b=A.el('button',{type:'button',class:'dpt','aria-label':P.n,'aria-pressed':'false',on:{click:()=>pick(i)}}); A.stage.append(b); return b});
 const v=new THREE.Vector3(), n=new THREE.Vector3();
 V.after=()=>{ const[W,H]=V.size(); PTS.forEach((P,i)=>{ v.set(...P.p); n.copy(V.cam.position).sub(v).normalize(); const face=n.dot(new THREE.Vector3(...P.nm))>.12; v.project(V.cam); dots[i].hidden=!face; dots[i].style.transform=`translate(${(v.x+1)/2*W}px,${(1-v.y)/2*H}px)` }) };
 A.chips('Finish',Object.entries(FIN).map(([k,f])=>[k,f.n]),finish,'violet');
 const setPt=A.chips('Feature points',PTS.map((P,i)=>[i,P.n]),i=>pick(+i),-1);
 const row=A.el('div',{class:'drow'}); row.append(A.button('+',()=>V.zoom(.83),{'aria-label':'Zoom in'}),A.button('−',()=>V.zoom(1.2),{'aria-label':'Zoom out'}),A.button('Reset view',()=>{Object.assign(V.goal,{yaw:.67,pitch:.3,dist:13});if(cur>=0)pick(cur);V.change()})); A.ctl.append(row);
 window.__dshop={state:()=>({cur,yaw:+V.now.yaw.toFixed(2),dist:+V.now.dist.toFixed(1),body:'#'+body.color.getHexString()})}; A.free(()=>delete window.__dshop);
}
