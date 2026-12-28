// Dwell: what there is to do while the jobs wait. A short list in the notes, the things you can do now first, each with a way to it.
// Nothing here is new to do: it is everything the shop and the village would still like from you, in one place.
const MENDPIN='b:mend',mendOn=()=>S.mend&&!S.mend.done&&MEND[S.mend.i]||null;
PINS.b=()=>{const m=mendOn();return m?{t:m[0],ic:z=>ic('saw',z),m:m[3],was:n0(S,'mendn'),ready:'Ready, at your bench'}:null};
const todoAt=()=>S.stat.sold>=25||!!S.windback||!!S.place;
// every job you have is waiting for something, and nobody new wants you
const allWait=()=>{const g=Object.keys(S.goal||{}).filter(q=>S.q[q]!=='done');return!g.some(q=>!waitq(q))&&!openers().length};
// or nearly every job: two or more waiting, and only one to get on with
const mostWait=()=>{const g=Object.keys(S.goal||{}).filter(q=>S.q[q]!=='done'),w=g.filter(waitq).length;return w>1&&g.length-w<2};
const upsOf=()=>S.put.filter(m=>MACH[m.k]&&MACH[m.k].make&&lowL(m)<maxL()).map(m=>[m,upCost(m)]).filter(([,c])=>c).sort((a,b)=>a[1].c-b[1].c);
// {k: its name here, i: picture, t: what, d: why, ok: can be done now, a: what the button does in the shop, l: what it says, at: or where to be led, pin}
function todo(){const R=[],put=(k,i,t,d,ok,o={})=>R.push({k,i,t,d,ok:!!ok,...o}),L=(c,m)=>S.p>=c&&canPay(m);
 const m=mendJob();if(m){const M=MEND[m.i];put('mend',z=>ic('saw',z),M[0],`Left on your bench to mend. It wants ${list(M[3])}.`,canPay(M[3]),{a:'mendj',l:'Look at it',pin:MENDPIN})}
 if(S.stat.sold>=6||S.place){const O_=orders(Date.now()).filter(o=>!o.t&&atLeast(o.k,o.q)>=orderN(o));if(O_.length)put('post',z=>ic('letter',z),O_.length>1?`Send ${O_.length} orders`:'Send an order',`You have what ${O_.length>1?'they ask':'it asks'} for. ${fmt(O_.reduce((a,o)=>a+orderPay(o),0))} pennies.`,1,{who:ORDERER[S.place||''],n:low1(called(ORDERER[S.place||'']))})}
 if(owedGift())put('gift',z=>ic('letter',z),'Choose a gift','One of your callings has one waiting for you.',1,{a:'tab:call',l:'Choose',any:1});
 else if(S.call.length&&S.call.length<mostCalls())put('call',z=>ic('letter',z),'Take up another calling','You have room for one more.',1,{a:'tab:call',l:'Choose',any:1});
 if(CREWUI.waits())put('crew',z=>ic('helper',z),'See to your helpers','One of them has something new to choose or to tell you.',1,{a:'todo_:help',l:'See them'});
 if(!S.place&&styleReady())for(const z of S.hall?['shop','hall']:['shop'])if(!styleOf(z)){const c=styleCost(z);put('style'+z,z=>thing('desk',z),`Give the ${z==='hall'?'hall':'shop'} a style`,`It changes how the room looks, and what it is good at. ${c?fmt(c)+' pennies.':'The first one is free.'}`,S.p>=c,{a:'todo_:style',l:'Choose',in:z})}
 if(!S.place)for(const k of Object.keys(PROJ).filter(k=>PROJ[k].if()&&!S.proj[k]))put('p'+k,z=>thing('notice',z),PROJ[k].n,`For the village. 12% more customers. ${fmt(PROJ[k].c)} pennies.`,L(PROJ[k].c,PROJ[k].m),{who:'notice',n:'the notice board',pin:'p:'+k});
 const e=extNext();if(e)put('ext',EXTIC,e.n,`A bigger shop floor. ${fmt(e.c)} pennies.`,L(e.c,e.m),{a:'todo_:ext',l:'Look at it',pin:'m:ext'});
 if(st('start')==='done'||S.place){for(const k of machList())if(MACH[k].c>150&&!count(k)&&!boxN(k)&&!['shelf','crate'].includes(k))put('m'+k,z=>thing(k,z),MACH[k].n,`${MACH[k].d} ${fmt(buyCost(k))} pennies.`,L(buyCost(k),MACH[k].m),{a:'todo_:m:'+k,l:'Look at it',pin:'m:'+k});
  const U=upsOf(),u=U.find(([,c])=>L(c.c,c.m))||U[0];if(u)put('up',z=>thing(u[0].k,z,Math.max(u[0].l||1,lowL(u[0])),inOne(u[0])),`Improve the ${MACH[u[0].k].n.toLowerCase()}`,`Level ${lowL(u[0])+1}, for ${fmt(u[1].c)} pennies.`,L(u[1].c,u[1].m),{a:'todo_:u:'+u[0].u,l:'Look at it',pin:'u:'+u[0].u})}
 if(!S.place&&st('start')==='done'){const on=allCorners(),k=Object.keys(CORNERS).find(k=>!on[k]&&CORNERS[k][1].every(p=>metOne(p))&&dueFor(k)<=S.p&&CORNERS[k][1].some(p=>p!=='stove'&&ownsOne(p)));if(k)put('corner',z=>thing(CORNERS[k][1][1],z),CORNERS[k][0],`A corner to set up. ${CORNERS[k][2]}`,1,{a:'todo_:cozy:'+k,l:'Set it up'})}
 if(loreNew())put('book',z=>ic('letter',z),'Read what is new in your book','There is a page you have not read.',1,{a:'tab:book',l:'Read it',any:1});
 for(const q of openers().filter(q=>!mainNext().some(g=>g.q===q)).slice(0,3)){const w=val(Q[q].s[0].w);if(NAME[w]&&aimWho(w))put('q'+q,z=>face(w,z),`${CALLED[w]||NAME[w]} has something to ask you`,'',1,{who:w,n:low1(called(w))})}
 for(const f of TODO_MORE)f(put,L);
 // what you can do now comes first; people and the bench before what only costs money
 return R.map((r,i)=>[r,i]).sort((a,b)=>b[0].ok-a[0].ok||a[1]-b[1]).map(a=>a[0])}
const ORDERER={'':'gudrun',salt:'brannock',fen:'pike',cor:'philippa'};
const TODO_MORE=[]; // other files add their own: f(put,canAfford)
const inShop=()=>!!(GAME.scene&&isShop(GAME.scene.name));
let todoWas=[];
const todoRow=(r,i)=>{const here=r.a&&(r.any||inShop()&&(!r.in||GAME.zone()===r.in)),b=here?btn(r.a,r.l,r.ok?'':'q'):btn('todolead:'+i,'Lead me there','q');
 return`<div>${r.i(38)}<span><b>${esc(r.t)}</b>${r.d?`<br><small>${esc(r.d)}</small>`:''}</span><span class="two">${b}${r.pin&&!r.ok&&pinLook(r.pin)?pinBtn(r.pin):''}</span></div>`};
// the card in the notes: first while everything waits, after the jobs while there is one left, and folded away otherwise. [before the jobs, after them]
const todoCard=()=>{if(!todoAt())return['',''];const L=todoWas=todo();if(!L.length)return['',''];const few=5,rows=(a,b)=>L.slice(a,b).map((r,i)=>todoRow(r,i+a)).join('');
 const all=allWait();if(!all&&!mostWait())return['',`<details class="todo"><summary>Also worth doing (${L.length})</summary><div class="rows">${rows(0,99)}</div></details>`];
 const c=`<div class="quest todo"><h3>${Object.keys(S.goal||{}).length?'While you wait':'Things to do'}</h3><div class="rows">${rows(0,few)}</div>${L.length>few?`<details><summary>${L.length-few} more</summary><div class="rows">${rows(few,99)}</div></details>`:''}</div>`;return all?[c,'']:['',c]};
// the goal line, when it would otherwise only tell you to wait
let todoG=null,todoT=-1e9,todoS=null;
const todoGoal=()=>{if(!todoAt()||!GAME.scene)return null;const t=Date.now();if(todoS===S&&Math.abs(t-todoT)<3000)return todoG;todoT=t;todoS=S;const r=todo().find(r=>r.ok);if(!r)return todoG=null;
 const verb=/^(Send|Choose|Take|See|Give|Improve|Read|Move|Start|Go)\b/.test(r.t)||/asks? you/.test(r.t);
 return todoG={t:`While you wait: ${verb?r.t[0].toLowerCase()+r.t.slice(1):lowName(r.t)}`,...(r.who?aimWho(r.who):r.any?{}:aim([homeShop(),0,0,r.k==='mend'?'bench':undefined]))||{}}};
Object.assign(ACT,{todolead(i){const r=todoWas[+i];if(!r)return;const f=r.who&&GAME.dbg.folk.find(f=>f.k===r.who&&(!f.if||f.if())),a=r.who?f?[f.land,Math.round(f.x),Math.round(f.y)]:AT[r.who]:[r.in==='hall'?'hall':homeShop()];if(!a)return;
  S.lead={at:a.slice(0,3),n:r.n||(r.in==='hall'?'your hall':'your shop'),...(r.who&&NAME[r.who]?{w:r.who}:{})};UI.shut();UI.toast(`Follow the red arrow to ${S.lead.n}.`)},
 todo_(w,k){UI.shut(true);if(w==='help')UI.helpers();else if(w==='ext'){UI.sel.build='ext';UI.build()}else if(w==='m'){UI.sel.build=k;UI.build()}else if(w==='u')UI.machine(+k);
  else if(w==='style'||w==='cozy'){if(k)UI.sel.cozy=k;UI[w]()}else if(TODO_DO[w])TODO_DO[w](k)}});
const TODO_DO={};
