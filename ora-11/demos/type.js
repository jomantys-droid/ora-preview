/* card 06: an identity playground for an invented studio. The site's own fonts, with Lithuanian letters. */
const CSS=`.td{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:4px 14px 6px;container-type:size}
.td-p{position:relative;width:min(100cqw,calc(100cqh * 1.25),760px);height:min(100cqh,620px);border-radius:16px;overflow:hidden;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(12px,3.5cqh,32px);container-type:size;transition:background .4s,color .4s}
.td-m{display:flex;align-items:center;gap:10px;font-weight:600;font-size:clamp(12px,3.4cqh,18px);letter-spacing:.02em}
.td-m i{width:1.7em;height:1.7em;border-radius:50%;background:conic-gradient(from 200deg,var(--ac),var(--fg),var(--ac));flex:0 0 auto}
.td-h{margin:0;font-size:calc(min(11cqw,15cqh) * var(--k));line-height:1.04;overflow-wrap:anywhere}
.td-s{margin:0;font:400 clamp(9px,2.6cqh,13px)/1.6 Mono,monospace;letter-spacing:.06em;color:var(--fg);word-break:break-word}
.td-p i.td-orb{position:absolute;border-radius:50%;background:var(--ac);pointer-events:none;opacity:0;transition:all .5s cubic-bezier(.2,.7,.2,1)}
.td-p>*:not(.td-orb){position:relative}
[data-comp=poster] .td-h{margin-top:auto;margin-bottom:6%} .td-p[data-comp=poster] i.td-orb{opacity:.9;width:34cqh;height:34cqh;right:-8cqh;top:-8cqh}
[data-comp=centred]{align-items:center;text-align:center} .td-p[data-comp=centred] i.td-orb{opacity:.22;width:86cqh;height:86cqh;left:calc(50% - 43cqh);top:7cqh}
[data-comp=split] .td-h{writing-mode:horizontal-tb;max-width:62%} .td-p[data-comp=split] i.td-orb{opacity:1;width:42%;height:110%;right:-6%;top:-5%;border-radius:40% 0 0 40%} [data-comp=split] .td-s{max-width:52%}
[data-style=editorial] .td-h{font-family:ISerif,serif;font-style:italic;font-weight:400}
[data-style=modern] .td-h{font-family:Manrope,sans-serif;font-weight:200;letter-spacing:-.03em}
[data-style=bold] .td-h{font-family:Manrope,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;font-size:calc(min(9.4cqw,13cqh) * var(--k))}
[data-style=technical] .td-h{font-family:Mono,monospace;letter-spacing:-.02em;font-size:calc(min(8.6cqw,12cqh) * var(--k))}
.dctl .td-in{width:min(100%,420px);min-height:44px;border-radius:44px;border:1px solid #3f356b;background:#0e0a1e;color:var(--off);font:400 16px Manrope,sans-serif;padding:0 16px}
.td-sw{display:inline-block;width:12px;height:12px;border-radius:12px;margin-right:6px;vertical-align:-1px}
@media (prefers-reduced-motion:reduce){.td-p,.td-p i.td-orb{transition:none}}`;
const PAL={night:['Night','#0b0816','#f3f0fa','#7f4dfe'],paper:['Paper','#efe9df','#1c1722','#5b2fd6'],moss:['Moss','#12241d','#e8f1e4','#9fd27a'],clay:['Clay','#3a1a14','#ffeadd','#ff8a5c']};
export default A=>{
 const h=A.el, style=h('style',{},CSS); document.head.append(style); A.free(()=>style.remove());
 const head=h('h3',{class:'td-h'},'Šviesa ir erdvė');
 const p=h('div',{class:'td-p'},h('i',{class:'td-orb','aria-hidden':'true'}),h('div',{class:'td-m'},h('i',{'aria-hidden':'true'}),'Žvaigždė · invented studio'),head,
   h('p',{class:'td-s',lang:'lt'},'Ą Č Ę Ė Į Š Ų Ū Ž',h('br'),'ą č ę ė į š ų ū ž'));
 A.stage.append(h('div',{class:'td'},p));
 const set=(k,v)=>{p.dataset[k]=v}, pal=k=>{const[,bg,fg,ac]=PAL[k]; p.style.setProperty('--bg',bg); p.style.setProperty('--fg',fg); p.style.setProperty('--ac',ac)};
 p.style.setProperty('--k',1); set('style','editorial'); set('comp','poster'); pal('night');
 A.chips('Type style',[['editorial','Editorial'],['modern','Modern'],['bold','Bold'],['technical','Technical']],v=>{set('style',v);A.say(v+' type')},'editorial');
 A.chips('Palette',Object.entries(PAL).map(([k,v])=>{const s=h('span',{class:'td-sw','aria-hidden':'true'}); s.style.background=v[3]; const f=document.createDocumentFragment(); f.append(s,v[0]); return [k,f]}),k=>{pal(k);A.say(PAL[k][0]+' palette')},'night');
 A.chips('Composition',[['poster','Poster'],['centred','Centred'],['split','Split']],v=>{set('comp',v);A.say(v+' composition')},'poster');
 const scale=h('input',{type:'range',min:60,max:150,value:100,'aria-label':'Headline size'}); A.on(scale,'input',()=>p.style.setProperty('--k',scale.value/100));
 const input=h('input',{type:'text',class:'td-in',maxlength:'40',value:'Šviesa ir erdvė','aria-label':'Your sample headline',lang:'lt'}); A.on(input,'input',()=>head.textContent=input.value||' ');
 A.ctl.append(h('label',{},'Size',scale),input);
 window.__dtype={state:()=>({...p.dataset,k:p.style.getPropertyValue('--k'),head:head.textContent,font:getComputedStyle(head).fontFamily,fits:p.scrollHeight<=p.clientHeight+1&&p.scrollWidth<=p.clientWidth+1})}; A.free(()=>delete window.__dtype);
}
