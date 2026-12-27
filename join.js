// Dwell: putting two of a kind together, so that they stand where one did. Nothing is lost by it, and they come apart again. The counting is in sim.js.
const JOINS=['drive','till','shelf','crate','cabinet'],canJoin=o=>!!MACH[o.k]&&(!!MACH[o.k].make||JOINS.includes(o.k));
const everyone=()=>[...S.put,...S.box],byU=u=>everyone().find(o=>o.u==u);
const partners=m=>canJoin(m)?everyone().filter(o=>o!==m&&o.k===m.k&&inOne(o)+inOne(m)<=mostIn()).sort((a,b)=>(zOf(a)!==zOf(m))-(zOf(b)!==zOf(m))||S.box.includes(a)-S.box.includes(b)||(b.l||1)-(a.l||1)):[];
const orWords_=L=>L.join(', ').replace(/, ([^,]*)$/,' and $1');
const joinBtn=m=>(partners(m).length?btn('join:'+m.u,'Put two together','q'):'')+(m.j?btn('part:'+m.u,'Take apart','q'):'');
// the next improvement goes to whichever of them is furthest behind
function upOne(m){const L=[m.l||1,...(m.j||[])],i=L.indexOf(Math.min(...L));L[i]++;L.sort((a,b)=>b-a);m.l=L[0];if(m.j)m.j=L.slice(1)}
const stopWork=m=>{for(const w of[m,...(m.q||[])]){if(w.busy&&REC[w.busy])for(const k in REC[w.busy].in)give(k,REC[w.busy].in[k]);w.busy=0;w.pr=0}delete m.q};
function joinUp(m,o){const L=[m.l||1,...(m.j||[]),o.l||1,...(o.j||[])].sort((a,b)=>b-a);stopWork(o);for(const W of[S.put,S.box]){const i=W.indexOf(o);if(i>=0)W.splice(i,1)}if(L[0]>1||m.l)m.l=L[0];m.j=L.slice(1);m.n=n0(m,'n')+n0(o,'n');if(S.pin&&S.pin.id==='u:'+o.u)S.pin=null;if(S.pin&&S.pin.id==='u:'+m.u)S.pin.was=turns(m)*2-1}
// one of them comes away and goes into the tray
function takeOff(m){if(!m.j)return null;stopWork(m);const l=m.j.pop();if(!m.j.length)delete m.j;const o={u:S.u++,k:m.k};if(l>1)o.l=l;if(m.rec)o.rec=m.rec;S.box.push(o);if(S.pin&&S.pin.id==='u:'+m.u)S.pin.was=turns(m)*2-1;return o}
const where_=o=>S.box.includes(o)?'in the tray':zOf(o)==='hall'?'in the great hall':'in the shop';
const doesNow={drive:'It turns the shop for as long as they did apart.',till:'It brings in as many people as they did apart.',shelf:n=>`Room for ${10*n} finished things, the same as apart.`,cabinet:n=>`Room for ${30*n} finished things, the same as apart.`,crate:n=>`Room for ${25*n} more of every material, the same as apart.`};
UI.merge=(u,v)=>{UI.sel.join=v||0;UI.sheet(()=>{const m=byU(u),P=m?partners(m):[];if(!P.length)return null;const o=P.find(o=>o.u==UI.sel.join)||P[0],M=MACH[m.k],n=inOne(m)+inOne(o),l=Math.max(m.l||1,o.l||1),r=M.make&&recOf(m),one=q=>3600/(REC[r].t/(speed(m)/turns(m)*turns(q)))*REC[r].out,rate=M.make?one(m)+one(o):0,now=M.make?one(m)+3600/(REC[r].t/(S.box.includes(o)?speed(m)/turns(m)*turns(o):speed(o)))*REC[r].out:0,num=x=>x<10?Math.round(x*10)/10:Math.round(x),d=doesNow[m.k];
 return{t:'Put two together',b:`${P.length>1?`<p>With which one?</p><div class="tiles s4">${P.map(q=>btn('joinw:'+q.u,`${thing(q.k,44,q.l,inOne(q))}<small>${inOne(q)>1?COUNT[inOne(q)]+' in one':M.make?'number '+(q.l||1):''} ${where_(q)}</small>`,'tile'+(q===o?' on':''))).join('')}</div>`:''}
 <div class="sum">${thing(m.k,72,m.l,inOne(m))}<b>+</b>${thing(o.k,72,o.l,inOne(o))}<b>=</b>${thing(m.k,96,l,n)}</div>
 <p><b>${M.make?num(rate)===num(now)?`${num(rate)} an hour, the same as apart.`:`${num(rate)} an hour here, where they would make ${num(now)} apart.`:typeof d==='function'?d(n):d}</b> It takes up the room of one.</p>
 ${M.make?`<p>${o.rec&&recOf(o)!==r?`It makes one kind of thing at a time: ${ITEM[outOf(r)][0].toLowerCase()}, until you say otherwise. The other was making ${ITEM[outOf(recOf(o))][0].toLowerCase()}.`:'It makes one kind of thing at a time.'} Making it faster costs what it would have cost apart.</p>`:''}<p class="tip">You can take them apart again whenever you like.</p>`,
 f:btn(`joindo:${m.u}:${o.u}`,'Put them together')+btn('leave','Not now','q')}},{})};
const settled=()=>{GAME.shopped();GAME.save();UI.hud()};
Object.assign(ACT,{join(u){UI.merge(+u)},joinw(u){UI.sel.join=+u;UI.redraw()},joindo(u,v){const m=byU(u),o=byU(v);if(!m||!o||!partners(m).includes(o))return;joinUp(m,o);const put=S.put.includes(m);UI.shut(true);settled();UI.toast(`${COUNT[inOne(m)].replace(/^./,c=>c.toUpperCase())} in one.`);if(put&&!GAME.arranging())UI.machine(m.u)},
 part(u){const m=byU(u),o=m&&takeOff(m);if(!o)return;settled();UI.redraw();UI.toast('One of them is in the tray. Tap Arrange to put it down.')}});
