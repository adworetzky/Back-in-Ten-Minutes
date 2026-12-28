// Dwell: the map. The whole valley on one page, what is where, who wants something, and a place for the red arrow to lead to.
// where the arrow is told to lead: S.lead={at:[place,x,y],n:name}. It lets go when you get there
const leadOk=()=>{const l=S.lead;return l&&Array.isArray(l.at)&&(ROOM[l.at[0]]||LAND[l.at[0]]&&l.at[1]>=0&&l.at[2]>=0)&&typeof l.n==='string'?l:S.lead=null},lowName=s=>s.replace(/^(The|Your|A|An) /,m=>m.toLowerCase());
function leading(){const l=S.lead&&leadOk();if(!l)return null;if(l.w&&NAME[l.w]){const f=GAME.dbg.folk.find(f=>f.k===l.w&&(!f.if||f.if()));if(f)l.at=[f.land,Math.round(f.x),Math.round(f.y)]}const sc=GAME.scene,[p,x,y]=l.at,pl=GAME.dbg.pl;if(!sc)return null;if(sc.name===p&&(ROOM[p]||Math.hypot(pl.x-x,pl.y-y)<70)){S.lead=null;return null}const a=aim(l.at)||{};return{t:'To '+lowName(l.n),lead:1,p:a.p,spot:a.spot,at:l.at,item:null}}
(()=>{
let V={k:1,x:0,y:0},M=null,sel=null,box=[390,400],told='',dirty=0,ready_=0;
const NM=()=>S.place?VIL[S.place].n:'Dwell',main=()=>S.place||'town';
// the page: the village across the middle, and round it whatever else has been opened. In thousandths of the width
function lands(){const m=main(),A=LAND[m],L=[],h0=1000*A.h/A.w,cur=GAME.scene&&landOf(GAME.scene.name),on=n=>!S.place&&(S.open[n]||cur===n);let y=0;
 if(on('moor')){const w=430;L.push({n:'moor',x:262,y,w,h:w*LAND.moor.h/LAND.moor.w,w0:1});y+=w*LAND.moor.h/LAND.moor.w+16}
 L.push({n:m,x:0,y,w:1000,h:h0});y+=h0;const R=[['under',0],['orchard',342],['works',684]].filter(q=>on(q[0]));let h=0;for(const[n,x]of R){const w=316,q=w*LAND[n].h/LAND[n].w;L.push({n,x,y:y+16,w,h:q,w0:1});h=Math.max(h,q)}if(R.length)y+=16+h;L.H=y;return L}
const TITLE={moor:'Stillmoor',orchard:'The Orchard',works:'The Old Works',under:'Under-Square'};
const SHORT_={bakery:'Bakery',inn:'Inn',post:'Post',forge:'Forge',doctor:'Doctor',mill:'Mill',station:'Halt',hall:'Great hall'};
const inland=(n,x,y)=>{const l=M.L.find(l=>l.n===n);return l?[l.x+x/LAND[n].w*l.w,l.y+y/LAND[n].h*l.h]:null};
const root=a=>{if(!a)return null;if(ROOM[a[0]]){let n=a[0];while(ROOM[n].up)n=ROOM[n].up[0];const q=portOf(n);return[q[0],q[1],q[2],n]}return LAND[a[0]]&&a[1]>=0?[a[0],a[1],a[2]]:null};
// what is on it
function survey(){const L=lands(),P_=[],by={};M={L,P:P_};const put=(o)=>{const q=inland(o.at[0],o.at[1],o.at[2]);if(!q)return null;o.x=q[0];o.y=q[1];o.who=[];o.crew=[];o.give=[];P_.push(o);by[o.id]=o;return o};
 for(const l of L){const S_=GAME.land(l.n);l.sc=S_;for(const s of S_.spots)if(s.place&&ROOM[s.place]&&!by[s.place]&&portOf(s.place)[0]===l.n)put({id:s.place,room:s.place,at:[l.n,...(s.door||s.at)],n:isShop(s.place)?S.place?PLACE[s.place]:shopName():PLACE[s.place]||s.label.replace(/^Go in: /,''),h:Math.min(130,s.hit[3]),pri:isShop(s.place)?9:s.place==='hall'?8:6});
  for(const[n,x,y]of LABELS[l.n]||[])put({id:l.n+':'+n,at:[l.n,x,y],n,h:0,zone:1,pri:l.w0?2:4,wide:n===TITLE[l.n]})}
 if(!S.place&&S.windback)for(const[l,w,n]of[['moor','moorgate','The gate on the moor road'],['orchard','orchgate','The white gate'],['works','worksgate','The chained gate']])if(!S.open[l])put({id:w,at:AT[w],n,h:30,gate:1,pri:7});
 const near=(a,z)=>{let b=null,bd=1e9;for(const p of P_){if(p.at[0]!==a[0]||z&&!p.zone)continue;const d=Math.hypot(p.at[1]-a[1],p.at[2]-a[2]);if(d<bd){bd=d;b=p}}return bd<(z?430:70)?b:null};
 NODES.forEach((d,i)=>{const n=nland(i);if(!L.some(l=>l.n===n)||d[0]==='clay'&&n==='town'&&!S.pump)return;const p=near([n,...npos(i)],1);if(!p)return;const k=NODE[d[0]].give,g=p.give.find(g=>g.k===k)||(p.give.push({k,n:0,up:0}),p.give[p.give.length-1]);g.n++;if(!(S.nodes[i]>Date.now()))g.up++});
 const at=(a,o)=>{const r=root(a);if(!r)return null;return r[3]&&by[r[3]]||near(r)||put({at:r.slice(0,3),h:40,...o})};
 // who has something for you
 const seen={};for(const id of ORDER){const i=S.q[id],s=typeof i==='number'?stepOf(id):i?null:Q[id].s[0],w=s&&s.w;if(!w||seen[w]||Q[id].quiet||!NAME[w])continue;const g=wants(w);if(!g||Q[g].quiet)continue;seen[w]=1;const f=GAME.dbg.folk.find(f=>f.k===w&&(!f.if||f.if())),p=at(f?[f.land,f.x,f.y]:AT[w],{id:'who:'+w,n:called(w),man:w,pri:5});if(p)p.who.push({w,q:g,on:typeof S.q[g]==='number',main:mainWant(w)})}
 for(const id of openNow()){const w=OPENS[id][0];if(seen[w])continue;seen[w]=1;const f=GAME.dbg.folk.find(f=>f.k===w&&(!f.if||f.if())),p=at(f?[f.land,f.x,f.y]:AT[w],{id:'who:'+w,n:called(w),man:w,pri:5});if(p)p.who.push({w,q:id,on:false,main:isMain(id)})}
 // the next step
 const step=g=>{if(!g||!g.t)return;const a=g.at||(g.p&&(GAME.scene.name==='town'||g.q==='start')?['town',...g.p]:null),p=a&&at(a,{id:'next:'+(M.nn=(M.nn||0)+1),n:'Your next step',pri:8,spot:1});if(p&&!(p.next||(p.next=[])).includes(g.t))p.next.push(g.t)};
 step(pinGoal());step(GAME.next());
 for(const h of S.help||[]){const j=h.now;if(!j||['carry','stoke','fix'].includes(j.do)||!SPOTS[j.where])continue;const p=S.place?null:near(SPOTS[j.where],1)||near(SPOTS[j.where]);if(p)p.crew.push(h)}
 const c=GAME.scene;if(c){const r=c.out?[c.name,GAME.dbg.pl.x,GAME.dbg.pl.y]:root([c.name]);M.me=r&&inland(r[0],r[1],r[2]);M.inn=!c.out&&r&&r[3]}
 const l=S.lead&&leadOk();if(l){const r=root(l.at);M.lead=r&&inland(r[0],r[1],r[2])}
 M.coach=(S.place?['Dwell']:[]).concat(VORD.filter(p=>VIL[p]&&p!==S.place&&(VIL[p].open()||vstate(p))).map(p=>VIL[p].n));
 if(sel&&!by[sel])sel=null;M.by=by}

// ---------- drawing it
const fitS=()=>Math.min(box[0]/1000,box[1]/M.L.H),X=x=>(x-V.x)*fitS()*V.k+box[0]/2,Y=y=>(y-V.y)*fitS()*V.k+box[1]/2;
function hold_(){V.k=Math.max(1,Math.min(6,V.k));const s=fitS()*V.k,w=box[0]/2/s,h=box[1]/2/s;V.x=w*2>=1000?500:Math.max(w,Math.min(1000-w,V.x));V.y=h*2>=M.L.H?M.L.H/2:Math.max(h,Math.min(M.L.H-h,V.y))}
const halo=(c,s,x,y,z,ink,pap)=>{c.font=`700 ${z}px "Zilla Slab",Rockwell,serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=z*.36;c.strokeStyle=pap;c.strokeText(s,x,y);c.fillStyle=ink;c.fillText(s,x,y)};
// the marks: a dot for somebody who wants you, a flag for the next step, a barred gate, a cog for a helper, a pointer for you
const MARK={
 main:clkPaint,
 who(c,x,y,r=7){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=REDD;c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.lineWidth=2.4;c.strokeStyle=PAP;c.stroke();c.beginPath();c.arc(x,y,r*.28,0,TAU);c.fillStyle=PAP;c.fill()},
 next(c,x,y){c.lineCap=c.lineJoin='round';const f=()=>{c.beginPath();c.moveTo(x-5,y+9);c.lineTo(x-5,y-10);c.lineTo(x+10,y-5);c.lineTo(x-5,y+1)};f();c.lineWidth=7;c.strokeStyle=PAP;c.stroke();f();c.fillStyle=OCHR;c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke()},
 gate(c,x,y){c.fillStyle=PAP;c.fillRect(x-12,y-10,24,20);c.lineWidth=2.4;c.strokeStyle=INK;c.lineCap='butt';c.strokeRect(x-9,y-7,18,14);c.beginPath();for(const q of[-4.5,0,4.5]){c.moveTo(x+q,y-7);c.lineTo(x+q,y+7)}c.moveTo(x-9,y);c.lineTo(x+9,y);c.stroke()},
 crew(c,x,y){c.save();c.translate(x,y);c.scale(.24,.24);gear(c,0,0,42,9,.2,PAP,0,.3);gear(c,0,0,32,9,.2,OCHR,0,.3);c.restore()},
 me(c,x,y){const f=()=>{c.beginPath();c.moveTo(x,y);c.lineTo(x-10,y-19);c.lineTo(x,y-14.5);c.lineTo(x+10,y-19);c.closePath()};c.lineJoin='round';f();c.lineWidth=8;c.strokeStyle=INK;c.stroke();f();c.lineWidth=4;c.strokeStyle=PAP;c.stroke();f();c.fillStyle=REDD;c.fill()}};
function land_(c,l,d){const{IMG,SPR}=GAME.art,A=LAND[l.n],x=X(l.x),y=Y(l.y),s=fitS()*V.k*l.w/A.w,w=A.w*s,h=A.h*s,B=box;if(x>B[0]||y>B[1]||x+w<0||y+h<0)return;
 c.fillStyle=A.bg;c.fillRect(x,y,w,h);if(IMG[A.far])c.drawImage(IMG[A.far],x,y,w,h);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 for(const p of[...l.sc.spr].sort((a,b)=>(b.flat|0)-(a.flat|0)||a.y-b.y)){if(p.paint)continue;let k=p.k;if(p.node!=null&&S.nodes[p.node]>Date.now())k=NODE[k].left;const q=SPR[k];if(!q||!IMG[q[0]])continue;const z=s*(p.node!=null||/^(pine|tree|rowan|blos|nut)/.test(k)?1.25:1)/q[7],X_=x+p.x*s-q[5]*q[7]*z,Y_=y+p.y*s-q[6]*q[7]*z;if(X_>B[0]||Y_>B[1]||X_+q[3]*z<0||Y_+q[4]*z<0)continue;c.drawImage(IMG[q[0]],q[1],q[2],q[3],q[4],X_,Y_,q[3]*z,q[4]*z)}
 c.restore();c.lineWidth=l.w0?5:3;c.strokeStyle=PAP;if(l.w0)c.strokeRect(x,y,w,h);c.lineWidth=2.6;c.strokeStyle=INK;c.strokeRect(x-(l.w0?2.4:0),y-(l.w0?2.4:0),w+(l.w0?4.8:0),h+(l.w0?4.8:0))}
// where one land leads into the next
const WAYS={moor:[...O(555,120),700,1190],orchard:[...O(725,1880),654,8],works:[WW-20,O(0,1150)[1],1240,0]};
function draw_(){const cv=$('mapc');if(!cv||!M)return;const d=Math.min(devicePixelRatio||1,3),W=Math.round(box[0]*d),H=Math.round(box[1]*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.imageSmoothingQuality='high';c.fillStyle='#dfcfa8';c.fillRect(0,0,...box);
 for(const l of M.L)land_(c,l);
 for(const l of M.L){const w=WAYS[l.n];if(!w||S.place)continue;const a=inland('town',w[0],w[1]),b=inland(l.n,w[2],w[3]);c.setLineDash([1,7]);c.lineCap='round';for(const[t,k]of[[6,PAP],[3.4,INK]]){c.lineWidth=t;c.strokeStyle=k;c.beginPath();c.moveTo(X(a[0]),Y(a[1]));c.lineTo(X(b[0]),Y(b[1]));c.stroke()}c.setLineDash([])}
 const R=[],clash=(q,m=1)=>R.some(r=>q[0]<r[2]+m&&q[2]>r[0]-m&&q[1]<r[3]+m&&q[3]>r[1]-m),s=fitS()*V.k,z=Math.max(11.5,Math.min(16,11.5+(s-.36)*7)),zin=V.k>1.7||box[0]>560;
 for(const p of M.P){p.X=X(p.x);p.Y=Y(p.y);const A=LAND[p.at[0]],l=M.L.find(l=>l.n===p.at[0]);p.top=p.h*s*l.w/A.w}
 const chosen=sel&&M.by[sel];
 if(chosen){const x=chosen.X,y=chosen.Y-chosen.top*.45,r=Math.max(17,chosen.top*.62);for(const[w,k]of[[8,INK],[4.4,PAP]]){c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=w;c.strokeStyle=k;c.stroke()}}
 // marks sit over a house or on a place, side by side if there are two
 for(const p of M.P){const L=[...(p.gate?['gate']:[]),...(p.who.length?[p.who.some(w=>w.main)?'main':'who']:[]),...(p.next?['next']:[]),...(p.crew.length?['crew']:[])];p.marks=L;const y=Math.max(Y(M.L.find(l=>l.n===p.at[0]).y)+13,p.Y-(p.gate?0:p.top)-(p.room?3:p.zone?16:0));p.my=y;L.forEach((k,i)=>{const x=p.X+(i-(L.length-1)/2)*21;MARK[k](c,x,y);R.push([x-10,y-10,x+10,y+10])})}
 if(M.me){const x=X(M.me[0]),y=Y(M.me[1])-(M.inn?6:0);M.mx=[x,y];R.push([x-11,y-20,x+11,y+2])}
 if(M.lead){const x=X(M.lead[0]),y=Y(M.lead[1]);c.lineWidth=7;c.strokeStyle=INK;c.lineCap='round';const x_=()=>{c.beginPath();c.moveTo(x-7,y-7);c.lineTo(x+7,y+7);c.moveTo(x+7,y-7);c.lineTo(x-7,y+7);c.stroke()};x_();c.lineWidth=3.6;c.strokeStyle=REDD;x_();R.push([x-9,y-9,x+9,y+9])}
 // names, the ones that matter first, and only where there is room
 M.T=[];const N=[];for(const l of M.L)if(l.w0)N.push({t:TITLE[l.n],x:X(l.x+l.w/2),y:Y(l.y)+z+4,pri:20,fix:1,pap:1});
 for(const p of M.P){if(p.wide&&!zin&&TITLE[p.at[0]])continue;const inset=M.L.find(l=>l.n===p.at[0]).w0;if(inset&&!zin&&p!==chosen&&!(p.room&&V.k>1.2))continue;if(p.gate&&p!==chosen||p.spot)continue;N.push({t:p===chosen?p.n:SHORT_[p.room]||(p.room&&isShop(p.room)?S.place?'Your shop':shopName():p.n),p,x:p.X,y:p.Y,pri:p===chosen?30:p.pri+(p.next?3:0)+(p.who.length?1:0)})}
 N.sort((a,b)=>b.pri-a.pri);for(const n of N){c.font=`700 ${z}px "Zilla Slab",Rockwell,serif`;const w=c.measureText(n.t).width/2+2,p=n.p;let O_=[[0,0]];if(p){const up=p.my-(p.marks.length?12:0)-4,dn=p.Y+z+(p.zone?p.marks.length?0:-z*.4:2),mid=p.Y-p.top*.35,sd=w+Math.max(12,p.top*.75);O_=p.zone?[[0,dn-n.y+(p===chosen?22:0)],[0,up-n.y],[0,dn+z-n.y]]:[[0,up-n.y],[0,dn-n.y],[sd,mid-n.y],[-sd,mid-n.y]]}
  for(const[dx,dy]of O_){let x=n.x+dx,y=n.y+dy;if(x+w<4||x-w>box[0]-4||y<4||y-z>box[1])continue;x=Math.max(w+3,Math.min(box[0]-w-3,x));const q=[x-w,y-z*.8,x+w,y+z*.25];if(clash(q)&&!(n.pri>=30))continue;R.push(q);M.T.push([n.t,...q]);const house=p&&(p.room||p.gate);n.pap||house?halo(c,n.t,x,y,z,PAP,INK):halo(c,n.t,x,y,z,INK,PAP);break}}
 if(M.mx)MARK.me(c,...M.mx)}

// ---------- what it says underneath
const mk=k=>`<canvas class="mk" data-mk="${k}" width="78" height="78"></canvas>`,wantsSay=w=>`${esc(called(w.w))} ${w.on?'is waiting for you':'has something to ask you'}`;
const orList=(L,w='and')=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+` ${w} `+L[L.length-1];
function says(){const p=sel&&M.by[sel],l=S.lead&&leadOk();if(p){const same=l&&(p.room?l.at[0]===p.room:l.at[0]===p.at[0]&&(l.w?l.w===p.man:Math.hypot(l.at[1]-p.at[1],l.at[2]-p.at[2])<5)),L=[];
  for(const w of p.who)L.push([mk(w.main?'main':'who'),wantsSay(w)+(w.main?'<small>For the great clock.</small>':'')+(w.w&&typeof S.q[w.q]==='number'&&goalT(w.q)?`<small>${esc(goalT(w.q))}</small>`:'')]);for(const t of p.next||[])if(!(p.who.length&&p.who.some(w=>w.on)))L.push([mk('next'),`Your next step<small>${esc(t)}</small>`]);
  if(p.gate){const q={moorgate:'moorroad'}[p.id]||p.id;L.push([mk('gate'),`Shut<small>${esc(typeof S.q[q]==='number'&&goalT(q)||'Go and have a look at it.')}</small>`])}
  if(p.give.length)L.push([p.give.slice(0,1).map(g=>ic(g.k,26)).join(''),upFirst(orList(p.give.map(g=>ITEM[g.k][0].toLowerCase())))+(p.give.every(g=>!g.up)?'<small>Picked clean for now.</small>':p.give.some(g=>!g.up)?`<small>No ${orList(p.give.filter(g=>!g.up).map(g=>ITEM[g.k][0].toLowerCase()),'or')} just now.</small>`:'')]);
  if(p.room&&(isShop(p.room)||p.room==='hall')){const W=(p.room==='hall'?inZ('hall'):S.put.filter(o=>zOf(o)!=='hall')).filter(o=>MACH[o.k]&&MACH[o.k].make),n=W.filter(o=>!o.off&&o.busy&&powered()).length;if(W.length)L.push([thing('cutter',28,2),n===W.length?`${W.length>1?'All '+W.length+' machines are':'Your machine is'} running`:`${n?n+' of ':'None of '}${W.length} machine${W.length>1?'s':''} running`])}
  for(const h of p.crew)L.push([mk('crew'),`${esc(h.n)}: ${esc(helpNow(h).toLowerCase())}`]);
  return`<div class="pick"><h3>${esc(p.n)}</h3>${M.inn===p.id?'<b>You are here</b>':G('wanderer',3,1)?btn('mgo','Go there now'):same?btn('munlead','Stop leading me','q'):btn('mlead','Lead me there')}</div>${L.length?`<div class="rows">${L.map(([a,b])=>`<div>${a}<span>${b}</span></div>`).join('')}</div>`:`<p class="tip">${p.room?'Nobody there is waiting for you.':'Nothing to do there just now.'}</p>`}`}
 const L=[];if(l)L.push(`<div class="pick"><p>The arrow leads to <b>${esc(lowName(l.n))}</b>.</p>${btn('munlead','Stop','q')}</div>`);const rows=[],row=(p,k,a,b)=>rows.push(`<button data-a="msel:${esc(p.id)}">${mk(k)}<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></button>`);
 for(const p of M.P)for(const t of p.next||[])row(p,'next',esc(t),p.man||p.spot?'':esc(p.n));const said=M.P.flatMap(p=>p.next||[]);for(const m of[1,0])for(const p of M.P)for(const w of p.who)if(!!w.main==!!m&&!said.some(t=>esc(t)===wantsSay(w)))row(p,w.main?'main':'who',wantsSay(w),p.man||p.spot?'':esc(p.n));for(const p of M.P)if(p.gate)row(p,'gate',esc(p.n),'Shut');
 if(rows.length)L.push(`<div class="rows">${rows.join('')}</div>`);const C=M.P.filter(p=>p.crew.length);if(C.length)L.push(`<div class="rows"><div>${mk('crew')}<span>${C.map(p=>`${esc(orList(p.crew.map(h=>h.n)))} at ${esc(lowName(p.n))}`).join('. ')}.</span></div></div>`);
 L.push(`<p class="tip">${rows.length?'':'Nobody is waiting for you. '}Tap a place to see what is there, or to have the arrow lead you.${M.coach.length?` The coach goes to ${esc(orList(M.coach))}.`:''}</p>`);return L.join('')}
function info(){const e=$('mapi');if(!e)return;const h=says();if(told!==h||!e.firstChild){told=h;e.innerHTML=h;e.scrollTop=0;for(const c of e.querySelectorAll('.mk')){const g=c.getContext('2d');g.setTransform(3,0,0,3,0,0);const k=c.dataset.mk;MARK[k](g,k==='next'?11:13,k==='main'?15:13)}}}
function fitBox(){const w=$('mapw'),b=$('body');if(!w)return;const r=b.getBoundingClientRect(),full=r.width||Math.min(innerWidth,640)-36,tall=r.height>200?r.height:innerHeight-90,W=Math.round(full-6),H=Math.round(Math.max(170,Math.min(W*M.L.H/1000,tall-Math.max(150,Math.min(230,tall*.3)))));if(box[0]!==W||box[1]!==H||w.style.height!==H+6+'px'){box=[W,H];w.style.height=H+6+'px'}hold_()}
const again=()=>{survey();fitBox();info();draw_()};
// ---------- fingers
function hands_(){const c=$('mapc');if(!c||c._m)return;c._m=1;const F=new Map();let moved=0,gap=0;const xy=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*(box[0]/(b.width||box[0])),(e.clientY-b.top)*(box[1]/(b.height||box[1]))]},mid=()=>{const L=[...F.values()];return[L.reduce((a,p)=>a+p[0],0)/L.length,L.reduce((a,p)=>a+p[1],0)/L.length]};
 const at=(k,x,y)=>{const s=fitS()*V.k,wx=(x-box[0]/2)/s+V.x,wy=(y-box[1]/2)/s+V.y;V.k=Math.max(1,Math.min(6,V.k*k));const t=fitS()*V.k;V.x=wx-(x-box[0]/2)/t;V.y=wy-(y-box[1]/2)/t;hold_();dirty=1};c._zoom=at;
 c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}F.set(e.pointerId,xy(e));if(F.size===1)moved=0;else{moved=99;const[a,b]=[...F.values()];gap=Math.hypot(a[0]-b[0],a[1]-b[1])}};
 c.onpointermove=e=>{const p=F.get(e.pointerId);if(!p)return;const m0=mid(),q=xy(e);F.set(e.pointerId,q);const m1=mid(),s=fitS()*V.k;moved+=Math.hypot(q[0]-p[0],q[1]-p[1]);if(moved>7){V.x-=(m1[0]-m0[0])/s;V.y-=(m1[1]-m0[1])/s;hold_();dirty=1}if(F.size===2){const[a,b]=[...F.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap>10&&g>10)at(g/gap,...m1);gap=g}};
 c.onpointerup=e=>{const p=F.get(e.pointerId);F.delete(e.pointerId);if(!p||moved>7)return;let b=null,bd=34;for(const q of M.P){const d=Math.min(Math.hypot(q.X-p[0],q.Y-q.top*.4-p[1]),q.marks.length?Math.hypot(q.X-p[0],q.my-p[1]):99)-(q.room||q.gate?6:0)-(q.marks.length?3:0);if(d<bd){bd=d;b=q}}sel=b?b.id:null;info();draw_()};c.onpointercancel=e=>F.delete(e.pointerId);
 c.addEventListener('wheel',e=>{e.preventDefault();at(Math.exp(-e.deltaY*.002),...xy(e))},{passive:false})}
UI.map=lead=>{sel=null;told='';survey();V={k:1,x:500,y:M.L.H/2};if(lead&&S.lead){const p=M.P.find(p=>p.room?p.room===S.lead.at[0]:p.man?p.man===S.lead.w:p.n===S.lead.n);sel=p?p.id:null}const want_=new Set(M.L.flatMap(l=>GAME.dbg.pics(l.n)));for(const f of want_)if(!GAME.art.IMG[f])GAME.dbg.load(f).then(()=>{dirty=1}).catch(()=>{});let sec=0;
 UI.sheet(()=>({t:`${NM()}<span id="mapz"><button data-a="mzoom:-1" aria-label="See more of it">&minus;</button><button data-a="mzoom:1" aria-label="Look closer">+</button></span>`,b:`<div id="mapw"><canvas id="mapc" aria-label="The map. Who wants you, and where, is written underneath it."></canvas></div><div id="mapi"></div>`}),{cls:'atlas',after(){hands_();again()},frame(dt){sec+=dt;if(sec>3){sec=0;again();dirty=0}else if(dirty){dirty=0;draw_()}}})};
Object.assign(ACT,{mzoom(d){const c=$('mapc');if(c&&c._zoom)c._zoom(+d>0?1.6:1/1.6,...(+d>0&&sel&&M.by[sel]?[M.by[sel].X,M.by[sel].Y]:[box[0]/2,box[1]/2]))},
 msel(...a){sel=a.join(':');const p=M.by[sel];if(p&&(p.X<0||p.X>box[0]||p.Y<0||p.Y>box[1])){V.x=p.x;V.y=p.y;hold_()}info();draw_()},
 mlead(){const p=sel&&M.by[sel];if(!p)return;S.lead={at:p.room?[p.room]:p.at.slice(0,3).map(q=>typeof q==='number'?Math.round(q):q),n:p.n,...(p.man?{w:p.man}:{})};UI.shut();UI.toast(`Follow the red arrow to ${lowName(S.lead.n)}.`)},
 // with a gift for it, there and then: as near to it as you could have walked
 mgo(){const p=sel&&M.by[sel];if(!p||!G('wanderer',3,1))return;S.lead=null;UI.shut();GAME.dbg.go(p.at[0],[p.at[1],p.at[2]+(p.room?18:0)])},
 munlead(){S.lead=null;told='';again()}});
UI.mapDbg=()=>({M,V,box,get sel(){return sel}});
addEventListener('resize',()=>{if($('mapc'))again()});
})();
