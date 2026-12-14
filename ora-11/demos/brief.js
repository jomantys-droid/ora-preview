/* card 07: pick what you need; a sketch of the project and a short brief build up. Nothing is sent. */
const CSS=`.bd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 14px}
.bd svg{flex:1;min-height:0;width:100%;max-width:620px}
.bd .n{transition:opacity .45s,translate .55s cubic-bezier(.2,.7,.2,1)} .bd .n.off{opacity:0;translate:0 14px}
.bd p{margin:0;max-width:560px;text-align:center;font-size:14px;line-height:1.5;color:#e4e0ee}
.bd-go{display:inline-flex;align-items:center;min-height:44px;padding:0 22px;border-radius:44px;background:#5b2fd6;color:#fff;font:600 14px Manrope,sans-serif;border:0;cursor:pointer}
.bd-go:focus-visible{outline:2px solid #cbbcff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.bd .n{transition:none}}`;
/* id, chip, words in the brief, drawing */
const P=[['site','Website','a website',`<rect x="120" y="46" width="200" height="150" rx="10"/><path d="M120 72h200M136 96h96M136 112h128M136 150h62v26h-62z"/><circle cx="134" cy="59" r="3"/><circle cx="146" cy="59" r="3"/>`],
 ['shop','Online ordering','online ordering',`<rect x="334" y="92" width="66" height="128" rx="12"/><path d="M346 118h42M346 134h30M346 190h42"/><circle cx="367" cy="160" r="12"/>`],
 ['brand','Brand identity','a brand identity',`<circle cx="70" cy="66" r="30"/><path d="M52 66a18 18 0 0 0 36 0M40 112h60M48 124h44"/>`],
 ['arch','Architectural visuals','architectural visuals',`<path d="M26 212V176l52-18 52 18v36zM26 176l52 16 52-16M78 192v34M44 184v24M112 184v24"/>`],
 ['live','Interactive experience','an interactive experience',`<path d="M150 236c30-30 52 14 82-10s44-26 90-4M150 248c34-24 52 16 86-4s46-18 86 2"/><circle cx="232" cy="226" r="6"/>`],
 ['motion','3D & motion','3D and motion work',`<path d="M372 26l30 17v34l-30 17-30-17V43zM342 43l30 17 30-17M372 60v34M318 56h-16M322 74h-24"/>`]];
export default A=>{
 const h=A.el, style=h('style',{},CSS); document.head.append(style); A.free(()=>style.remove());
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('viewBox','0 0 440 262'); svg.setAttribute('aria-hidden','true');
 svg.innerHTML=`<g fill="none" stroke="#b9a2ff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${P.map(([k,,,d])=>`<g class="n off" data-k="${k}">${d}</g>`).join('')}</g>`;
 const out=h('p',{}), on=new Set();
 const go=h('button',{type:'button',class:'bd-go',on:{click:()=>{ A.stage.closest('dialog').querySelector('.dclose').click(); setTimeout(()=>document.querySelector('.gc[data-id=more] a')?.click(),120) }}},'Start an enquiry →');
 A.stage.append(h('div',{class:'bd'},svg,out,go));
 const paint=()=>{ svg.querySelectorAll('.n').forEach(g=>g.classList.toggle('off',!on.has(g.dataset.k)));
   const w=P.filter(([k])=>on.has(k)).map(p=>p[2]); out.textContent=w.length?`Your sketch: ${w.length>1?w.slice(0,-1).join(', ')+' and '+w.at(-1):w[0]}. Mention it in your enquiry; nothing here is sent.`:'Choose below and watch the project take shape.'; A.say(out.textContent) };
 const g=h('div',{class:'drow',role:'group','aria-label':'What do you need?'});
 for(const[k,n] of P){const b=A.button(n,()=>{on.has(k)?on.delete(k):on.add(k); b.setAttribute('aria-pressed',on.has(k)); paint()},{'aria-pressed':'false'}); g.append(b)}
 A.ctl.append(g); paint();
 window.__dbrief={state:()=>({on:[...on],text:out.textContent})}; A.free(()=>delete window.__dbrief);
}
