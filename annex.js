// Dwell: rooms to add. Off the front of every shop is a passage with doors in it. Each door costs more than the last, and you say what goes behind it.
// A room is a real one: seven rows of floor for whatever you like, walls to paper, and one great thing at the back that the room is for. What each kind does is in annexes.js, how it looks in fixture.js.
// S.rooms={1:'glass',2:'pack'}: what is behind each door. S.rk={glass:{l:2,f:{2:0},..}}: how far each kind has come, kept when the room is given to something else.
const RDIM=[9,7,1],SITES=[0,
 {c:400,m:{wood:12},ok:()=>st('start')==='done'&&S.stat.sold>=20||!!S.place&&S.stat.sold>=20,w:'Sell twenty things first.'},
 {c:6000,m:{wood:40,glass:6,brass:12},ok:()=>S.stat.sold>=120,w:'Sell 120 things first.'},
 {c:60000,m:{wood:90,steel:24,glass:14},ok:()=>S.stat.sold>=500,w:'Sell 500 things first.'},
 {c:600000,m:{wood:120,steel:60,casting:4,glass:30},ok:()=>S.stat.sold>=1500,w:'Sell 1,500 things first.'},
 {c:20000000,m:{steel:120,casting:12,silver:12},ok:()=>S.stat.sold>=4000,w:'Sell 4,000 things first.'},
 {c:40000000,m:{steel:200,casting:30,silver:40},ok:()=>!!S.over&&S.stat.sold>=8000,w:'There is time enough for this one.'}];
// what each step of a room costs, whatever it is
const RLEV=[0,0,{c:1500,m:{wood:20,brass:12}},{c:20000,m:{gear:40,glass:12,steel:16}},{c:250000,m:{gear:80,spring:60,casting:3}},{c:3500000,m:{gear:160,casting:14,silver:16}}],RTOP=5;
const isRm=n=>/^rm[1-6]$/.test(n),siteOf=n=>+n.slice(2),rooms_=()=>S.rooms||{},kindAt=n=>rooms_()[n],roomsN=()=>Object.keys(rooms_()).length,hasRooms=()=>roomsN()>0||SITES[1].ok();
const zoneOf=n=>n==='hall'||isRm(n)||n==='pass'?n:'shop',allZones=()=>['shop',...(S.hall?['hall']:[]),...Object.keys(rooms_()).map(n=>'rm'+n)];
// a room that stands and works: its own things, or nothing
const RK=k=>{if(!S||!S.rooms)return null;for(const n in S.rooms)if(S.rooms[n]===k)return(S.rk=S.rk||{})[k]||(S.rk[k]=newRk(k));return null};
const newRk=k=>({l:1,f:{},...KIND[k].init()}),doorOf=k=>{for(const n in rooms_())if(S.rooms[n]===k)return'rm'+n;return null};
const roomX=()=>gift_('engineer',2,1,.8);
const nextSite=()=>{for(let n=1;n<=6;n++)if(!rooms_()[n])return n;return 0},siteMost=()=>S.place?4:6,siteCost=n=>{const f=roomX();return Math.round(SITES[n].c*f/50)*50};
const rmName=n=>kindAt(n)?KIND[kindAt(n)].n:'An empty room';
for(let i=1;i<=6;i++){ROOM['rm'+i]={rows:7,fix:[],who:[],rm:i,door:'rm'+i,up:['pass',22+(i-1)*39+17,FY+22]};Object.defineProperty(PLACE,'rm'+i,{get:()=>rmName(i),enumerable:true})}
ROOM.pass={rows:4,fix:[],who:[],door:'pass',get up(){return[homeShop(),76,FY+dimOf('shop')[1]*TL+17]}};PLACE.pass='The back passage';
// a damaged list is put right, and nothing that stood in a room is lost: the next step finds it a place or puts it in the tray
function roomsSane(o){if('rooms'in o){const R={};if(o.rooms&&typeof o.rooms==='object')for(let n=1;n<=6;n++){const k=o.rooms[n];if(typeof k==='string'&&Object.hasOwn(KIND,k)&&!Object.values(R).includes(k))R[n]=k}if(Object.keys(R).length)o.rooms=R;else delete o.rooms}
 if('rk'in o){const R={};if(o.rk&&typeof o.rk==='object')for(const k in KIND){const d=o.rk[k];if(!d||typeof d!=='object')continue;const e={...newRk(k),...d};e.l=Math.max(1,Math.min(RTOP,Math.floor(+e.l)||1));const f={};for(const i of[2,4])if(e.f&&(e.f[i]===0||e.f[i]===1)&&e.l>=i)f[i]=e.f[i];e.f=f;KIND[k].sane(e);R[k]=e}o.rk=R}
 for(const p of o.put||[])if(p&&typeof p.z==='string'&&isRm(p.z)&&!(o.rooms||{})[siteOf(p.z)])p.lost=1;o.put=(o.put||[]).filter(p=>{if(!p||!p.lost)return true;delete p.lost;delete p.z;o.box.push(p);return false})}

// ---------- the passage, and the way to it
for(const n of['shop',...Object.keys(VIL).map(p=>VIL[p].shop)]){const f=ROOMX[n];ROOMX[n]=(R,add)=>{if(f)f(R,add);if(!hasRooms())return;const y=FY+R.rows*TL;rect(R.g,62,y+5,92,23,0);
 R.spr.push({x:0,y:y-1e3,paint(c,P,ox,oy){const W=WOOD,z=P(1);c.save();c.translate(P(0)-ox,P(y)-oy);c.scale(z,z);W.seed(77);c.fillStyle=W.C.p;W.cut(c,[[60,6],[124,7],[124,29],[60,28]],1,.6);c.fill();W.form(c,W.box(40,1,24,27),'t',1.6,.8);W.form(c,[[45,28],[45,11],[48,7],[56,7],[59,11],[59,28]],'i',1,.2);W.stroke(c,[[70,17],[86,17]],1.8);W.stroke(c,[[75,12.6],[70,17],[75,21.4]],1.8);if(ANX.calls())W.form(c,W.oval(62,3,3.6),'r',1.2,.2);c.restore()}});
 R.spots.push({id:'pass',hit:[36,y,84,34],at:[76,y+17],label:'Go to the back rooms',act:()=>GAME.dbg.go('pass')})}}
ROOMX.pass=(R)=>{R.cut=1;for(let i=1;i<=siteMost();i++){const x=22+(i-1)*39,k=kindAt(i),next=i===nextSite(),far=!k&&!next;
  R.spr.push({x,y:FY-2,paint(c,P,ox,oy,t){FIXTURE.door(c,P,ox,oy,x,i,k,next&&SITES[i].ok(),k&&!!RK(k)&&(KIND[k].todo(RK(k))||forkDue(RK(k))))}});
  if(!far)R.spots.push({id:'rm'+i,hit:[x,28,36,70],at:[x+17,FY+14],label:k?'Go in: '+KIND[k].n:'Open up this door',act:k?()=>GAME.dbg.go('rm'+i):()=>{UI.sel.site=i;UI.rooms()}})}};
for(let i=1;i<=6;i++)ROOMX['rm'+i]=R=>{R.cut=1;const k=kindAt(i);if(!k)return;const X=FX+2*TL,Y=FY+2*TL-3;rect(R.g,X-2,FY+4,5*TL+4,2*TL-8);
 R.spr.push({x:X,y:Y-6,paint(c,P,ox,oy,t){const d=RK(k);if(d)FIXTURE.draw(c,P,ox,oy,X,Y,k,d,t)}});R.spots.push({id:'fix',hit:[X,26,5*TL,Y-22],at:[X+2.5*TL,Y+15],label:KIND[k].use,act:()=>UI.fixture(k)})};

// ---------- what the rest of the game asks
const ANX={
 // something in a room is ready for you
 calls:()=>Object.values(rooms_()).some(k=>KIND[k].todo(RK(k))||forkDue(RK(k))),
 tick(dt,now){const L=S.rooms;if(L)for(const n in L)LEDGER.by('r:'+L[n],()=>KIND[L[n]].tick(RK(L[n]),dt,now))},
 cust(){let f=1;const t=RK('tea'),g=RK('glass'),d=RK('draw'),m=RK('map');if(t)f*=bon(KIND.tea.n,1+teaPull(t),'room:tea',NOTED&&(t.br>clockNow?'what is on show, and a warm pot':'what is on show'));if(g&&g.fl>clockNow)f*=bon('Show flowers',1.2,'room:glass');if(d)for(const k in d.d)if(d.d[k].t.includes('crowd')&&have(k))f*=bon(NOTED&&drawN(k,'crowd'),1+.1*drawX(d,k),'room:draw');if(m)f*=bon('Odd things on the shelf',1+.01*m.c.length,'room:map');return f},
 speed(m){let f=1;const e=RK('engine');if(e){if(e.ch>0)f*=bon('The big wheel',1+FLY[e.l-1]/100,'room:engine',NOTED&&`turning for another ${clock_(e.ch*flyH(e)*3600)}`);const n=e.g[SHAFT(m.k)]||0;f*=bon(NOTED&&`${n} gear${n>1?'s':''} on the ${SHAFTS[SHAFT(m.k)][0].toLowerCase()} shaft`,1+n*(e.f[4]===1?.07:.05),'room:engine')}if(m.k==='table'){const d=RK('draw'),k=d&&outOf(jobOf(m)||recOf(m)),o=d&&d.d[k];if(o)f*=(o.t.includes('quick')?bon(NOTED&&drawN(k,'quick'),1+.3*drawX(d,k),'room:draw'):1)*(o.t.includes('gilt')?bon(NOTED&&drawN(k,'gilt'),.85,'room:draw'):1)}return f},
 price(k){const d=RK('draw'),o=d&&d.d[k];return o&&o.t.includes('gilt')?bon(NOTED&&drawN(k,'gilt'),1+.3*drawX(d,k),'room:draw'):1},
 thrift(k){const d=RK('draw'),o=d&&d.d[k];return!!o&&o.t.includes('spare')&&luck(NOTED&&drawN(k,'spare'),.25*drawX(d,k),'room:draw')},
 finer(k){const d=RK('draw'),o=d&&d.d[k];return!!o&&o.t.includes('fine')&&luck(NOTED&&drawN(k,'fine'),.2*drawX(d,k),'room:draw')},
 // the big wheel carries on when the weights are down
 runsOn(){const e=RK('engine');return!!e&&e.f[4]===0&&e.ch>0}};
const drawN=(k,t)=>`Your drawing of ${many(k)}: ${TRAIT[t][0].toLowerCase()}`;
const forkDue=d=>d?[2,4].find(l=>d.l>=l&&d.f[l]==null)||0:0;

// ---------- a new door, and a better room
function openSite(k){const n=nextSite();if(!n||n>siteMost()||!SITES[n].ok()||!KIND[k]||RK(k)||S.p<siteCost(n)||!canPay(SITES[n].m))return false;S.p-=siteCost(n);payFor(SITES[n].m);S.rooms={...rooms_(),[n]:k};RK(k);addXp('maker',20*n);keepBack();return n}
// from level 3 on, every other room that is that far already doubles the price, also one that has made way for another use
const levSame=(d,l=d.l+1)=>l<3?0:Object.values(S.rk||{}).filter(e=>e!==d&&e.l>=l).length,levCost=d=>{const L=RLEV[d.l+1];return L&&{c:Math.round(L.c*Math.pow(2,levSame(d))*roomX()/50)*50,m:L.m}};
function raiseRoom(k){const d=RK(k),L=d&&levCost(d);if(!L||forkDue(d)||S.p<L.c||!canPay(L.m))return false;S.p-=L.c;payFor(L.m);d.l++;KIND[k].raised&&KIND[k].raised(d);addXp('maker',15*d.l);return true}
PINS.s=()=>{const n=nextSite();return n&&n<=siteMost()?{t:'The '+['','first','second','third','fourth','fifth','sixth'][n]+' back room',ic:z=>DOORIC(z),m:SITES[n].m,c:siteCost(n),was:roomsN(),ready:'Ready to open'}:null};
PINS.l=k=>{const d=Object.hasOwn(KIND,k)&&RK(k),L=d&&levCost(d);return L?{t:'A better '+KIND[k].n.toLowerCase(),ic:z=>KIND[k].ic(z),m:L.m,c:L.c,was:d.l,ready:'Ready to improve'}:null};
const DOORIC=z=>`<svg width="${z}" height="${z}" viewBox="0 0 42 42" aria-hidden="true"><path d="M8 39V12l7-8h12l7 8v27z" fill="#2a6f6d" stroke="#1e1a24" stroke-width="3" stroke-linejoin="round"/><path d="M14 39V15l4-4h6l4 4v24z" fill="#e9a53c" stroke="#1e1a24" stroke-width="2.6"/><circle cx="24" cy="27" r="2" fill="#1e1a24"/></svg>`;
UI.rooms=()=>{UI.sheet(()=>{const n=nextSite(),more=n&&n<=siteMost(),L=Object.keys(KIND).filter(k=>!RK(k)),k=L.includes(UI.sel.kind)?UI.sel.kind:L[0],K=k&&KIND[k],D=more&&SITES[n],had=k&&S.rk&&S.rk[k];
 const mine=Object.keys(rooms_()).map(i=>{const q=S.rooms[i],d=RK(q),w=KIND[q].todo(d)||(forkDue(d)?'A choice to make':'');return`<div>${KIND[q].ic(40)}<span><b>${KIND[q].n}</b> <small>level ${d.l}</small><br><small class="${w?'no':''}">${esc(w||KIND[q].line(d))}</small></span>${btn('rmgo:'+i,'Go in',w?'':'q')}</div>`}).join('');
 return{t:tabs_('rooms'),b:`${mine?`<div class="rows">${mine}</div>`:'<p>There is a passage behind the front wall, with doors in it. Nobody has opened them for years. Each can be a room of its own, and you say what for.</p>'}
  ${more&&K?`<div class="${mine?'about':''}">${mine?'':''}<div class="hd"><h3>${mine?'Open another door':'Open the first door'}</h3>${D.ok()?pinBtn('s:next'):''}</div></div>${D.ok()?`<div class="tiles s4">${L.map(q=>btn('rmkind:'+q,KIND[q].ic(38)+`<small>${KIND[q].n}</small>`,'tile'+(q===k?' on':''))).join('')}</div><p><b>${K.d}</b></p><p>${K.how}</p>${had?`<p class="tip">You have had one before. It comes back just as it was, at level ${had.l}.</p>`:''}<p class="${S.p>=siteCost(n)?'':'no'}">${ic('penny',22)} ${fmt(siteCost(n))} pennies</p>${needs(D.m)}`:`<p>${D.w}</p>`}`:mine&&!more?'<p>Every door in the passage is open.</p>':''}`,
 f:more&&K&&D.ok()?btn('rmopen:'+k,`Make it ${/^E/.test(K.n)?"an":"a"} ${K.n.toLowerCase()}`,'',S.p<siteCost(n)||!canPay(D.m)):''}},{live:1})};
// the page of a room: what it does now, then how to make it better
UI.fixture=k=>{UI.sel.fx=k;UI.sheet(()=>{const d=RK(k);if(!d)return null;const K=KIND[k],p=K.page(d),fk=forkDue(d),L=levCost(d);
 return{t:K.n,b:`${fk?`<div class="card pickone"><div><p><b>Level ${d.l}. Choose one:</b></p><div class="pick one">${K.f[fk].map((q,i)=>btn(`rmfork:${k}:${fk}:${i}`,`<b>${q[0]}.</b> ${q[1]}`,'q')).join('')}</div></div></div>`:''}${p.b}
  <div class="about rmup"><div class="hd"><h3>Level ${d.l}${d.l<RTOP?` of ${RTOP}`:', the best there is'}</h3>${L&&!fk?pinBtn('l:'+k):''}</div>${[2,4].filter(i=>d.f[i]!=null).map(i=>`<p class="tip"><b>${K.f[i][d.f[i]][0]}.</b> ${K.f[i][d.f[i]][1]}</p>`).join('')}${L?`<p><b>Next:</b> ${K.lv[d.l]}${K.f[d.l+1]?' And a choice of two.':''}</p><p class="${S.p>=L.c?'':'no'}">${ic('penny',22)} ${fmt(L.c)} pennies</p>${levSame(d)?`<p class="tip">You have ${levSame(d)===1?'another room':COUNT[levSame(d)]+' other rooms'} at level ${d.l+1} already. Each one doubles the price.</p>`:''}${needs(L.m)}`:''}${roomsN()>1||S.stat.sold>500?`<details><summary>Use this room for something else</summary><p>It costs nothing. What you have done here is kept, and comes back if you do.</p><div class="tiles s4">${Object.keys(KIND).filter(q=>!RK(q)).map(q=>btn(`rmswap:${k}:${q}`,KIND[q].ic(34)+`<small>${KIND[q].n}</small>`,'tile')).join('')}</div></details>`:''}</div>`,
 f:(p.f||'')+(L?btn('rmup:'+k,'Improve the room',p.f?'q':'',!!fk||S.p<L.c||!canPay(L.m)):'')}},{live:1,cls:'tall'})};
const inHall=()=>!!(GAME.scene&&(GAME.scene.hall||GAME.scene.cut));
Object.assign(ACT,{rmkind(k){UI.sel.kind=k;UI.redraw()},
 rmgo(n){UI.shut();if(!kindAt(n))return;if(inHall())GAME.dbg.go('rm'+n);else{S.lead={at:['rm'+n],n:'your '+KIND[kindAt(n)].n.toLowerCase()};UI.toast(`Follow the red arrow to ${S.lead.n}.`)}},
 rmopen(k){const n=openSite(k);if(!n)return;SND.play('hammer');GAME.save();UI.shut();if(inHall())GAME.dbg.go('rm'+n);UI.toast(`Your ${KIND[k].n.toLowerCase()} is open.`)},
 rmup(k){if(!raiseRoom(k))return;SND.play('hammer');GAME.rebuild();GAME.save();UI.redraw();UI.hud();UI.toast(`Level ${RK(k).l}.`)},
 rmfork(k,l,i){const d=RK(k);if(!d||forkDue(d)!==+l||!KIND[k].f[l][i])return;d.f[l]=+i;KIND[k].raised&&KIND[k].raised(d);SND.play('good');GAME.save();UI.redraw()},
 rmswap(a,b){const z=doorOf(a);if(!z||!KIND[b]||RK(b))return;KIND[a].leave&&KIND[a].leave(RK(a));S.rooms[siteOf(z)]=b;RK(b);GAME.rebuild();GAME.save();UI.fixture(b);UI.toast(`It is a ${KIND[b].n.toLowerCase()} now.`)},
 rmfix(k){UI.shut(true);UI.fixture(k)}});
// in the list of things to do: what is ready in a room, a choice, a door that can be opened, a room that can be made better
TODO_MORE.push((put,L)=>{for(const n in rooms_()){const k=S.rooms[n],d=RK(k),w=forkDue(d)?'There is a choice to make.':KIND[k].todo(d);if(w)put('room'+n,KIND[k].ic,KIND[k].n,w,1,{a:'todo_:room:'+n,l:'Go in'})}
 const n=nextSite();if(n&&n<=siteMost()&&SITES[n].ok())put('site',DOORIC,n===1?'Open a back room':'Open another back room',`A room with a use of its own, off your shop. You choose which. ${fmt(siteCost(n))} pennies.`,L(siteCost(n),SITES[n].m),{a:'todo_:rooms',l:'Look at it',pin:'s:next'});
 const U=Object.values(rooms_()).map(k=>[k,levCost(RK(k))]).filter(u=>u[1]&&!forkDue(RK(u[0]))).sort((a,b)=>a[1].c-b[1].c)[0];if(U)put('roomup',KIND[U[0]].ic,'Improve the '+KIND[U[0]].n.toLowerCase(),`Level ${RK(U[0]).l+1}: ${KIND[U[0]].lv[RK(U[0]).l]} ${fmt(U[1].c)} pennies.`,L(U[1].c,U[1].m),{a:'todo_:fix:'+U[0],l:'Look at it',pin:'l:'+U[0]})});
Object.assign(TODO_DO,{rooms(){UI.rooms()},room(n){ACT.rmgo(n)},fix(k){UI.fixture(k)}});
