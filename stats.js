// Dwell: the figures. Tap the pennies, then Sales: what this shop sells, and to whom. What its machines do and what runs short is under Workshop, in work.js. The counting is in ledger.js.
const whyNot=w=>w==='wind'?count('drive')?'the weights run down':'nothing to turn it':w==='full'?'no room for more':w==='kept'?'things set aside':w.startsWith('kept:')?`the ${ITEM[w.slice(5)][0].toLowerCase()} is set aside ${whyKept(w.slice(5))}`:w==='off'?'switched off':ITEM[w]?`short of ${ITEM[w][0].toLowerCase()}`:'idle';
const perHour=(n,T)=>{const r=n/T.d*3600;return r&&r<10?String(Math.round(r*10)/10):fmt(Math.round(r))};
// under ten minutes an hourly rate would be a guess, so the plain count is shown instead
const early=T=>T.d<600,rate=(n,T)=>early(T)?fmt(n):perHour(n,T),unit=T=>early(T)?'so far':'an hour';
const meter=(x,c='')=>`<i class="meter ${c}"><i style="width:${Math.max(0,Math.min(100,x*100)).toFixed(0)}%"></i></i>`;
const lineOf=(a,b)=>`<i class="ln"><i>${a}</i>${b?`<em>${b}</em>`:''}</i>`,pp=n=>fmt(n)+(n<1e5?'p':'\u00a0p'),pr=(n,T)=>rate(n,T)+(early(T)||n/T.d*3600<1e5?'p':'\u00a0p');
const heads=(n,T)=>early(T)?fmt(n):fmt(Math.max(1,Math.round(n/T.d*3600)));
const tally=o=>Object.values(o).reduce((a,v)=>a+(Array.isArray(v)?v[0]:v),0),cash=o=>Object.values(o).reduce((a,v)=>a+v[1],0);
const upFirst=s=>s[0].toUpperCase()+s.slice(1);
const STATS={
 sales(T){const L=Object.entries(T.s).sort((a,b)=>b[1][1]-a[1][1]),top=L.length?L[0][1][1]:1,B=S.led?S.led.B:[],mx=Math.max(1,...B),at=B[UI.sel.bar]!=null?UI.sel.bar:null,ago=at==null?0:B.length-1-at,HOW={shop:'over the counter',post:'by post',help:'by helpers',stall:'by you, away from the shop',spare:'for spare materials'};
  const ch=B.length>1&&B.some(Boolean)?`<div class="chart"><p><b>${at==null?'Pennies by the hour':ago?`${ago} hour${ago>1?'s':''} back`:'This hour so far'}</b><span>${at==null?`best ${pp(mx)}`:pp(B[at])}</span></p><div class="bars" role="img" aria-label="Pennies taken in each of the last ${B.length} hours, ${B.map(n=>fmt(n)).join(', ')}">${B.map((n,i)=>`<i data-a="bar:${i}" class="${i===at?'on':''}${i===B.length-1?' part':''}"><i style="height:${n?Math.max(3,n/mx*88).toFixed(0):0}px"></i></i>`).join('')}</div></div>`:'';
  const how=Object.entries(T.c).filter(c=>c[1][1]>0).sort((a,b)=>b[1][1]-a[1][1]);
  return`${ch}${L.length?`<div class="rows stat">${L.map(([k,[n,p]])=>`<div>${ic(k,30)}<span>${lineOf(`<b>${ITEM[k][0]}</b>`,`${pr(p,T)} ${unit(T)}`)}${meter(p/top)}<small>${rate(n,T)} sold, ${rate(T.m[k]||0,T)} made ${unit(T)}, ${have(k)} on the shelf</small></span></div>`).join('')}</div>`:'<p>Nothing sold in this time.</p>'}
   ${how.length>1?`<p>${upFirst(how.map(([k,[,p]])=>`${pr(p,T)} ${HOW[k]||k}`).join(', '))}.</p>`:''}${T.v?`<p>${heads(T.v,T)} ${heads(T.v,T)==='1'?'person':'people'} looked in ${unit(T)}${T.x?`, and ${T.x===T.v?'nobody found':`${heads(T.x,T)} did not find`} anything to buy`:''}.</p>`:''}${T.w?`<p>Wages: ${pr(T.w,T)} ${unit(T)}.</p>`:''}<p>The shelves hold ${goodsN()} of ${shelfCap()}.</p>`}};
let stat_=null;
// worked out afresh every few seconds, so the page isn't always changing under your thumb
UI._stats=()=>{const key=[UI.sel.span,UI.sel.bar,S.place].join();if(!stat_||stat_.key!==key||stat_.S!==S||performance.now()-stat_.at>2500)stat_={key,S,at:performance.now(),d:statPage()};return stat_.d};
const statPage=()=>{const w=UI.sel.span==='D'?'D':'H',T=LEDGER.sum(w),some=T.d>=60;
 return{t:moneyTabs('stats'),b:`${some?`<div class="three"><p><b>${rate(cash(T.c),T)}</b>pennies</p><p><b>${rate(tally(T.s),T)}</b>sold</p><p><b>${rate(tally(T.m),T)}</b>made</p></div><p class="tip mid">${early(T)?'Counted in':'Per hour, over'} the last ${clock_(T.d)}${S.place?` in ${vil().n}`:S.others&&Object.keys(S.others).length?' in Dwell':''}</p>${STATS.sales(T)}`:'<p>Nothing has been counted yet. The shop keeps count from now on, whether you are in it or not. Look again in a few minutes.</p>'}`,f:!some?'':btn('span:H','Last hour',w==='H'?'on':'q')+btn('span:D','Last day',w==='D'?'on':'q')}};
const moneyTabs=k=>`<span class="tabs">${btn('money:sale','For sale',k==='sale'?'on':'')}${btn('money:stats','Sales',k==='stats'?'on':'')}${workOn()?btn('money:work','Workshop',k==='work'?'on':''):''}</span>`;
UI.money=()=>{stat_=null;WORK.fresh();UI.sheet(()=>UI.sel.money==='work'&&workOn()?WORK.page():UI.sel.money==='stats'?UI._stats():{...UI._sales(),t:moneyTabs('sale')},{live:1,cls:'tall'})};
UI.sales=()=>UI.money();
Object.assign(ACT,{money(k){UI.sel.money=k;UI.money()},span(k){UI.sel.span=k;UI.redraw()},bar(i){UI.sel.bar=UI.sel.bar===+i?null:+i;UI.redraw()},mopen(u){UI.machine(+u)}});
