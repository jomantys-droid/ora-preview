/* card 04: ribbons of light, drawn by one small shader. Drag to bend them, change the composition, pause, scrub. */
const FS=`precision highp float; uniform vec2 R,P; uniform float T,K,TW; uniform vec4 C; uniform vec3 A0,A1;
/* ribbons in one layout: flat (o=0) or wrapped into a ring (o=1). Every wave that runs round the ring completes whole turns, so it has no seam. */
vec3 ribbons(vec2 q,vec2 pol,float o,float bend,vec2 d,float r){
 vec3 col=vec3(.018,.012,.04)+vec3(.10,.05,.25)*exp(-r*r*3.);
 for(int i=0;i<7;i++){ float f=float(i), h=f/6.;
  float x=pol.x*(1.+C.y*.4), sp=mix(x*2.4+f*.9,pol.x*3.14159/1.6*(2.+2.*mod(f,2.))+f*1.7,o);
  float y=(.17*sin(sp+T*(.55+.07*f))+.07*sin(sp*2.-T*.8+f*2.1))*(1.-C.w*.6)+(h-.5)*mix(.42,.95,C.w);
  y+=bend*((mix(q,vec2(q.y,q.x),C.z).y-mix(P,vec2(P.y,P.x),C.z).y)*-.9+sin(f*2.+T*2.)*.05)+d.x*bend*TW*(h-.5)*2.;
  float tw=cos(sp*mix(.5,1.,o)+T*.35+f+bend*6.+TW*mix(x*3.,sin(sp*.5)*2.,o)), w=.008+(.028+.022*sin(f*3.7)*.5)*abs(tw);
  float e=(pol.y-y)/w, body=smoothstep(1.,.82,abs(e));
  vec3 base=mix(A0,A1,.5+.5*sin(f*1.9+sp*mix(.35,.5,o))); float sheen=pow(max(0.,1.-abs(e-.45*tw)),3.);
  vec3 silk=base*(.16+.55*(.5+.5*e*sign(tw+.001)))+vec3(.95,.92,1.)*sheen*.6*abs(tw);
  col=mix(col,silk,body*.93); col+=base*.012/(abs(pol.y-y)*14.+.12)*(1.-body);
 }
 return col; }
void main(){ vec2 q=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);
 float r=length(q), a=atan(q.y,q.x);
 vec2 flat_=mix(q,vec2(q.y,q.x*1.15),C.z), ring=vec2(a/3.14159*1.6,(r-.30)*1.25);
 vec2 d=q-P; float bend=K*exp(-dot(d,d)*7.);
 /* the two layouts cross-fade; bending one into the other would tear along the ring's join */
 vec3 col=C.x<.999?ribbons(q,flat_,0.,bend,d,r):vec3(0.);
 if(C.x>.001) col=mix(col,ribbons(q,ring,1.,bend,d,r),smoothstep(0.,1.,C.x));
 col+=vec3(.55,.4,1.)*K*.10*exp(-dot(d,d)*60.);
 float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2))+T)*43758.5); col+=(g-.5)*.02;
 gl_FragColor=vec4(col*(1.-.35*r*r),1.); }`;
const COMP={flow:['Flow',[0,0,0,0]],orbit:['Orbit',[1,0,0,0]],column:['Column',[0,.6,1,0]],horizon:['Horizon',[0,1,0,1]]};
const PAL={violet:['Violet',[.42,.20,.95],[.80,.72,1]],ember:['Ember',[.55,.12,.45],[1,.62,.42]],tide:['Tide',[.10,.25,.75],[.45,.92,.90]]};
export default A=>{
 const cv=A.el('canvas',{tabindex:0,role:'application','aria-label':'Ribbons of light. Drag or use arrow keys to bend them, space to pause.'}); A.stage.append(cv);
 const gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'}); if(!gl) throw new Error('no webgl');
 const sh=(t,s)=>{const o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o};
 const pr=gl.createProgram(); gl.attachShader(pr,sh(35633,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr,sh(35632,FS)); gl.linkProgram(pr); gl.useProgram(pr);
 const buf=gl.createBuffer(); gl.bindBuffer(34962,buf); gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,5126,false,0,0);
 const U={}; for(const n of ['R','P','T','K','TW','C','A0','A1']) U[n]=gl.getUniformLocation(pr,n);
 const q=+new URLSearchParams(location.search).get('dpr'); let dpr=q||Math.min(devicePixelRatio||1,1.5), dirty=true, T=3, playing=!A.still, slow=0;
 const P=[0,0], Pg=[0,0]; let K=0, Kg=0, TW=0, TWg=0, comp=COMP.flow[1], C=[...comp], pal=PAL.violet, c0=[...pal[1]], c1=[...pal[2]];
 const change=()=>{dirty=true;A.wake()};
 const size=()=>{cv.width=Math.max(1,A.stage.clientWidth*dpr|0); cv.height=Math.max(1,A.stage.clientHeight*dpr|0); gl.viewport(0,0,cv.width,cv.height); change()};
 const ro=new ResizeObserver(size); ro.observe(A.stage); size();
 const at=e=>{const r=cv.getBoundingClientRect(), m=Math.min(r.width,r.height); return [(e.clientX-r.left-r.width/2)/m,(r.height/2-(e.clientY-r.top))/m]};
 let down=null;
 A.on(cv,'pointerdown',e=>{cv.setPointerCapture(e.pointerId); down=at(e); [Pg[0],Pg[1]]=down; if(K<.05){P[0]=Pg[0];P[1]=Pg[1]} Kg=1; change()});
 A.on(cv,'pointermove',e=>{ if(!down&&e.pointerType!=='mouse')return; const n=at(e); if(down){TWg=Math.max(-1.4,Math.min(1.4,TWg+(n[0]-down[0])*1.6)); down=n} [Pg[0],Pg[1]]=n; Kg=down?1:.6; change()});
 const up=()=>{down=null; Kg=0; change()}; A.on(cv,'pointerup',up); A.on(cv,'pointercancel',up); A.on(cv,'pointerleave',up);
 A.on(cv,'keydown',e=>{const k={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key]; if(k){e.preventDefault(); Pg[0]+=k[0];Pg[1]+=k[1];Kg=1;TWg+=k[0]*2;change()} else if(e.key===' '){e.preventDefault();toggle()}});
 const time=A.el('input',{type:'range',min:0,max:600,value:30,'aria-label':'Move through the motion'});
 const playBtn=A.button('',()=>toggle()); const label=()=>playBtn.textContent=playing?'Pause':'Play';
 function toggle(){playing=!playing; label(); A.say(playing?'Playing':'Paused'); change()} label();
 A.on(time,'input',()=>{T=time.value/10; if(playing){playing=false;label()} change()});
 A.loop(dt=>{ const k=A.still?1:1-Math.exp(-dt*7), kc=A.still?1:1-Math.exp(-dt*3.2); let d=0;
   if(playing){T=(T+dt)%60; time.value=T*10|0}
   const ease=(a,b,f)=>{d+=Math.abs(b-a); return Math.abs(b-a)<.0015?b:a+(b-a)*f};
   P[0]=ease(P[0],Pg[0],k); P[1]=ease(P[1],Pg[1],k); K=ease(K,Kg,k*(Kg?1:.4)); TW=ease(TW,TWg,kc);
   C=C.map((v,i)=>ease(v,comp[i],kc)); c0=c0.map((v,i)=>ease(v,pal[1][i],kc)); c1=c1.map((v,i)=>ease(v,pal[2][i],kc));
   if(!playing&&!dirty&&d<.002) return false; dirty=false;
   gl.uniform2f(U.R,cv.width,cv.height); gl.uniform2fv(U.P,P); gl.uniform1f(U.T,T); gl.uniform1f(U.K,K); gl.uniform1f(U.TW,TW); gl.uniform4fv(U.C,C); gl.uniform3fv(U.A0,c0); gl.uniform3fv(U.A1,c1); gl.drawArrays(4,0,3);
   slow=dt>.03?slow+1:Math.max(0,slow-1); if(slow>25&&dpr>.75&&!q){dpr=Math.max(.75,dpr-.25);slow=0;size()} });
 A.chips('Composition',Object.entries(COMP).map(([k,v])=>[k,v[0]]),k=>{comp=COMP[k][1];TWg=0;A.say(COMP[k][0]+' composition');change()},'flow');
 A.chips('Colour',Object.entries(PAL).map(([k,v])=>[k,v[0]]),k=>{pal=PAL[k];change()},'violet');
 const row=A.el('div',{class:'drow'}); row.append(playBtn,time); A.ctl.append(row);
 window.__dvis={state:()=>({playing,T:+T.toFixed(2),K:+K.toFixed(2),TW:+TW.toFixed(2),C:C.map(v=>+v.toFixed(2))})};
 A.free(()=>{ro.disconnect(); gl.deleteBuffer(buf); gl.deleteProgram(pr); gl.getExtension('WEBGL_lose_context')?.loseContext(); delete window.__dvis; window.__dfreed=(window.__dfreed||0)+1});
}
