/* card 02: an invented café website with a demo ordering journey. Nothing is sent, stored or charged. */
const CSS=`.wd{position:absolute;inset:0;display:flex;justify-content:center;align-items:stretch;padding:2px 10px 6px}
.wd-frame{position:relative;width:min(100%,900px);display:flex;flex-direction:column;border:1px solid #3f356b;border-radius:16px;overflow:hidden;background:#f4efe6;color:#231b16;container-type:inline-size;transition:width .5s cubic-bezier(.2,.7,.2,1)}
.wd-frame.ph{width:min(100%,340px);border-radius:28px;border-width:6px;border-color:#1b1630}
.wd-bar{display:flex;align-items:center;gap:2px;padding:4px 6px;border-bottom:1px solid #ddd2c0;flex-wrap:wrap}
.wd-bar b{font-weight:800;margin:0 auto 0 8px;font-size:15px;letter-spacing:-.02em}
.wd button{font:600 13px/1 Manrope,sans-serif;min-height:44px;min-width:44px;border:0;border-radius:44px;background:none;color:#231b16;cursor:pointer;padding:0 10px}
.wd button:focus-visible{outline:2px solid #5b2fd6;outline-offset:-2px}
.wd button[aria-current=page]{background:#231b16;color:#f4efe6}
.wd .cta{background:#8a3b1c;color:#fff;padding:0 18px} .wd .cta:disabled{opacity:.45;cursor:default}
.wd-main{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px 16px 20px;outline:0}
.wd-main h3{font-family:ISerif,serif;font-style:italic;font-weight:400;font-size:clamp(24px,7cqw,42px);line-height:1.05;margin:0 0 8px}
.wd-main p{font-size:13px;line-height:1.5;margin:0 0 10px}
.wd-note{font:400 10px/1.5 Mono,monospace;letter-spacing:.08em;text-transform:uppercase;background:#231b16;color:#f4efe6;text-align:center;padding:5px 8px}
.wd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.wd-item{border:1px solid #ddd2c0;border-radius:14px;padding:12px;background:#fbf8f2;display:flex;flex-direction:column;gap:6px;font-size:13px}
.wd-item i{height:64px;border-radius:9px;display:block}
.wd .wd-item button{border:1px solid #8a3b1c;color:#8a3b1c;margin-top:auto}
.wd-line{display:flex;align-items:center;gap:8px;border-bottom:1px solid #ddd2c0;padding:4px 0;font-size:13px} .wd-line span:first-child{flex:1}
.wd-total{display:flex;justify-content:space-between;font-weight:800;padding:10px 0}
.wd-steps{display:flex;gap:4px;padding:6px 10px;border-top:1px solid #ddd2c0;font:400 9px/1.3 Mono,monospace;text-transform:uppercase;letter-spacing:.06em}
.wd-steps span{flex:1;border-top:3px solid #ddd2c0;padding-top:4px;color:#6d6154} .wd-steps span.on{border-color:#8a3b1c;color:#231b16}
@container (max-width:420px){.wd-bar{gap:0} .wd-bar b{width:100%;margin:4px 8px 0} .wd .wd-bar button{flex:1;padding:0 2px;min-width:0}}
@container (max-width:520px){.wd-grid{grid-template-columns:1fr 1fr} .wd-item i{height:44px}}
@media (max-width:699px),(prefers-reduced-motion:reduce){.wd-frame{transition:none}}
@media (orientation:landscape) and (max-height:520px){.wd-steps{display:none} .wd-note{font-size:8px;padding:2px}}`;
const ITEMS=[['flat','Flat white',3.2,'linear-gradient(135deg,#6b3f27,#c99a6b)'],['filter','Filter coffee',2.8,'linear-gradient(135deg,#3a1f14,#8a5a3a)'],['bun','Cardamom bun',3.5,'linear-gradient(135deg,#a86a2c,#e8c07e)'],['beans','Beans, 250 g',11,'linear-gradient(135deg,#1f1a2e,#6d52c8)']];
const eur=n=>'€'+n.toFixed(2);
export default A=>{
 const h=A.el, style=h('style',{},CSS); document.head.append(style); A.free(()=>style.remove());
 let page='home', cart={}, time='', size=innerWidth<700?'phone':'computer';
 const count=()=>Object.values(cart).reduce((a,b)=>a+b,0), total=()=>ITEMS.reduce((s,[k,,p])=>s+(cart[k]||0)*p,0);
 const main=h('div',{class:'wd-main',tabindex:'-1'}), bar=h('div',{class:'wd-bar'},h('b',{},'Dawnlight Coffee')), steps=h('div',{class:'wd-steps','aria-hidden':'true'});
 const frame=h('div',{class:'wd-frame'},h('div',{class:'wd-note'},'Demonstration business · sample prices · no real orders'),bar,main,steps);
 A.stage.append(h('div',{class:'wd'},frame));
 const nav=[['home','Home'],['menu','Order'],['catering','Catering'],['visit','Visit'],['cart','Cart']].map(([k,t])=>{const b=h('button',{type:'button',on:{click:()=>go(k)}},t); b.dataset.k=k; bar.append(b); return b});
 const b=(t,f,cls='')=>h('button',{type:'button',class:cls,on:{click:f}},t);
 function add(k,n=1){ cart[k]=Math.max(0,(cart[k]||0)+n); if(!cart[k]) delete cart[k]; A.say(count()+' items in the demo cart') }
 const PAGES={
  home:()=>[h('h3',{},'Coffee for slow mornings.'),h('p',{},'A sample website for an invented neighbourhood café. Order ahead, collect at the counter.'),b('Order ahead',()=>go('menu'),'cta'),h('p',{},''),h('div',{class:'wd-grid'},...ITEMS.map(([k,n,p,bg])=>{const i=h('i',{'aria-hidden':'true'}); i.style.background=bg; return h('div',{class:'wd-item'},i,h('b',{},n),h('span',{},eur(p)))}))],
  menu:()=>[h('h3',{},'Order ahead'),h('div',{class:'wd-grid'},...ITEMS.map(([k,n,p,bg])=>{const i=h('i',{'aria-hidden':'true'}); i.style.background=bg;
     const btn=b(cart[k]?`Add (${cart[k]} in cart)`:'Add to cart',()=>{add(k);btn.textContent=`Add (${cart[k]} in cart)`;paintNav()}); btn.setAttribute('aria-label','Add '+n+' to demo cart'); return h('div',{class:'wd-item'},i,h('b',{},n),h('span',{},eur(p)),btn)}))],
  catering:()=>[h('h3',{},'Catering'),h('p',{},'Sample service section: coffee bar for events, pastry boxes for the office, barista training.'),h('p',{},'On a real site this would lead to an enquiry form.'),b('See the menu',()=>go('menu'),'cta')],
  visit:()=>[h('h3',{},'Visit'),h('p',{},'Sample opening hours: weekdays 7.30–17.00, weekends 9.00–15.00.'),h('p',{},'This café does not exist, so there is no address or map.')],
  cart:()=>{ if(!count()) return [h('h3',{},'Your demo cart'),h('p',{},'It is empty.'),b('Choose something',()=>go('menu'),'cta')];
     const lines=ITEMS.filter(([k])=>cart[k]).map(([k,n,p])=>{const less=b('−',()=>{add(k,-1);go('cart',true)}), more=b('+',()=>{add(k,1);go('cart',true)}); less.setAttribute('aria-label','One less '+n); more.setAttribute('aria-label','One more '+n);
       return h('div',{class:'wd-line'},h('span',{},n),less,h('span',{},String(cart[k])),more,h('span',{},eur(p*cart[k])))});
     const go2=b('Show sample order summary',()=>go('summary'),'cta'); go2.disabled=!time;
     const times=['In 10 min','In 20 min','In 30 min'].map(t=>{const x=b(t,()=>{time=t;times.forEach(y=>y.setAttribute('aria-current',y===x?'page':'false'));go2.disabled=false}); x.setAttribute('aria-current',t===time?'page':'false'); return x});
     return [h('h3',{},'Your demo cart'),...lines,h('div',{class:'wd-total'},h('span',{},'Sample total'),h('span',{},eur(total()))),h('p',{},'Collect:'),h('div',{},...times),h('p',{},''),go2] },
  summary:()=>[h('h3',{},'Sample order summary'),...ITEMS.filter(([k])=>cart[k]).map(([k,n,p])=>h('div',{class:'wd-line'},h('span',{},`${cart[k]} × ${n}`),h('span',{},eur(p*cart[k])))),
     h('div',{class:'wd-total'},h('span',{},'Sample total'),h('span',{},eur(total()))),h('p',{},`Collect: ${time.toLowerCase()}.`),h('p',{},'Demonstration only. Nothing was ordered, charged, sent or saved.'),b('Start again',()=>{cart={};time='';go('home')},'cta')]};
 const paintNav=()=>{ nav.forEach(x=>{const k=x.dataset.k; x.setAttribute('aria-current',k===page||(page==='summary'&&k==='cart')?'page':'false'); if(k==='cart') x.textContent=count()?`Cart · ${count()}`:'Cart'});
   const at=page==='summary'?3:page==='cart'?2:count()?1:0; steps.replaceChildren(...['Browse','Choose','Cart','Summary'].map((t,i)=>h('span',{class:i<=at?'on':''},t))) };
 function go(p,keep){ const y=main.scrollTop; page=p; main.replaceChildren(...PAGES[p]()); paintNav(); main.scrollTop=keep?y:0; if(!keep){main.focus({preventScroll:true}); A.say(main.querySelector('h3').textContent)} }
 /* on a narrow screen the computer view is the real wide layout, scaled down to fit */
 const wrap=frame.parentNode, fit=()=>{ const avail=wrap.clientWidth-20, wide=size==='computer'&&avail<700; Object.assign(frame.style,wide?{width:'720px',height:'500px',flex:'0 0 auto',alignSelf:'center',zoom:String(avail/720)}:{width:'',height:'',flex:'',alignSelf:'',zoom:''}) };
 const ro=new ResizeObserver(fit); ro.observe(wrap); A.free(()=>ro.disconnect());
 A.chips('Preview size',[['phone','Phone preview'],['computer','Computer preview']],v=>{size=v; frame.classList.toggle('ph',v==='phone'); fit(); A.say(v+' preview')},innerWidth<700?'phone':'computer');
 frame.classList.toggle('ph',innerWidth<700);
 go('home',true);
 window.__dweb={state:()=>({page,count:count(),total:total(),time,phone:frame.classList.contains('ph'),width:frame.offsetWidth})}; A.free(()=>delete window.__dweb);
}
