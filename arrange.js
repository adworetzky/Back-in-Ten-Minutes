// Dwell: arranging a room. Going back a step, rooms kept for later, tidying up, and which machines stand where they help each other. The dragging itself is in game.js.
// Nothing here can lose a thing: what has no place in the room goes to the tray.
const ARR={past:[],sel:0,show:false,page:0,
 list:z=>inZ(z).map(o=>[o.u,o.k,o.c,o.r]),
 // before a change, how it was
 keep(z){const l=ARR.list(z);ARR.past.push([z,l]);if(ARR.past.length>40)ARR.past.shift()},
 same:(a,b)=>a.length===b.length&&a.every(x=>b.some(y=>y[0]===x[0]&&y[2]===x[2]&&y[3]===x[3])),
 undo(z){while(ARR.past.length){const[y,l]=ARR.past.pop();if(y!==z||ARR.same(l,ARR.list(z)))continue;ARR.set(z,l);return true}return false},
 can:z=>ARR.past.some(p=>p[0]===z&&!ARR.same(p[1],ARR.list(z))),
 // the room as a list says: [which, what, column, row]. A thing that is gone, or was put together with another, leaves its place to one of the same kind
 set(z,L){const dim=dimOf(z),here=inZ(z),was=new Map(here.map(o=>[o,[o.c,o.r]])),pool=new Set([...here,...S.box]),put=[],must=k=>k==='bench'||k==='stove',at=(o,c,r)=>{if(!fits(put.filter(p=>p!==o),o.k,c,r,o.u,dim))return false;o.c=c;o.r=r;put.push(o);pool.delete(o);return true};
  const want=[...L].sort((a,b)=>must(b[1])-must(a[1])),named=new Set(L.map(l=>l[0])),any=o=>{for(let r=dim[1]-1;r>=0;r--)for(let c=0;c<dim[0];c++)if(at(o,c,r))return true;return false};
  const lost=[];for(const l of want){if(!must(l[1]))for(const o of[...pool])if(must(o.k)&&!named.has(o.u)&&was.has(o))at(o,...was.get(o))||any(o);const o=[...pool].find(o=>o.u===l[0]&&o.k===l[1]);if(!o)lost.push(l);else if(!at(o,l[2],l[3])&&must(o.k))any(o)}
  for(const o of[...pool])if(must(o.k)&&was.has(o))at(o,...was.get(o))||any(o);
  for(const l of lost){const o=[...pool].find(o=>o.k===l[1]&&!named.has(o.u));if(o)at(o,l[2],l[3])}
  const off=here.filter(o=>pool.has(o));for(const o of put)if(z==='hall')o.z='hall';else delete o.z;for(const o of off)delete o.z;
  S.put=[...S.put.filter(o=>!pool.has(o)),...S.box.filter(o=>!pool.has(o))];
  // who is first in line for the brass is as it was, too
  const ix=new Map(L.map((l,i)=>[l[0],i])),mine_=inZ(z).sort((a,b)=>(ix.has(a.u)?ix.get(a.u):999)-(ix.has(b.u)?ix.get(b.u):999));let i_=0;S.put=S.put.map(o=>zOf(o)===z?mine_[i_++]:o);S.box=[...S.box.filter(o=>pool.has(o)),...off];return off.length},
 pack:z=>ARR.list(z).map(l=>l.join()).join(';'),
 open:s=>String(s).split(';').map(l=>{const[u,k,c,r]=l.split(',');return[+u,k,+c,+r]}).filter(l=>(MACH[l[1]]||DECOR[l[1]])&&l.every((v,i)=>i===1||Number.isInteger(v))),
 // who helps whom
 pairs(L){const M=L.filter(o=>MACH[o.k]&&MACH[o.k].make),R=[];for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++){const a=M[i],b=M[j];if(beside(a,b)&&(feeds(a,b)||feeds(b,a)))R.push(feeds(a,b)?[a,b]:[b,a])}return R},
 kin:(o,L)=>L.filter(q=>q.u!==o.u&&MACH[q.k]&&MACH[q.k].make&&(feeds(o,q)||feeds(q,o))),
 // everything in rows with room to walk between, and a way up from the door, the machines beside the ones they feed, and on the wall what can hang there. The best of a good many tries
 tidy(z){const dim=dimOf(z),[COLS,ROWS]=dim,all=inZ(z),stay=all.filter(o=>o.k==='bench'||o.k==='stove'||size(o.k)[2]||hung(o)),wall=[...stay.filter(hung)],up=[];
  let rest=all.filter(o=>!stay.includes(o));for(const o of[...rest])if(o.k==='shelf'||WALLISH.has(o.k)){const p=wallSpot(o.k,wall,dim);if(p){const w={...o,c:p[0],r:p[1]};wall.push(w);up.push(w);rest=rest.filter(q=>q!==o)}}
  const fixed=stay.filter(o=>!hung(o)&&!size(o.k)[2]),solid=(L,o,gap=3)=>L.every(p=>{const a=size(p.k)[0],b=size(o.k)[0];return p.c+a<=o.c||o.c+b<=p.c||Math.abs(p.r-o.r)>=gap});
  const ways=[4,3,5].filter(w=>!fixed.some(o=>o.c<=w&&o.c+size(o.k)[0]>w));if(!ways.length)ways.push(4);
  let best=null,bs=-1e9,seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647,isM=o=>!!(MACH[o.k]&&MACH[o.k].make);
  const t0=Date.now();for(let n=0;n<90&&(n<4||Date.now()-t0<350);n++){const way=ways[n%ways.length],todo=[...rest].map(o=>[o,(isM(o)?0:10)+R()*(n?3:0)]).sort((a,b)=>a[1]-b[1]).map(o=>o[0]),L=[...fixed.map(o=>({...o}))],left=[];let s=0;
   while(todo.length){let i=todo.findIndex(o=>isM(o)&&L.some(p=>isM(p)&&(feeds(o,p)||feeds(p,o))));if(i<0||n%4===3)i=0;const o=todo.splice(i,1)[0];let b=null,v=-1e9;
    for(let r=1;r<ROWS-1;r++)for(let c=0;c<COLS;c++){const q={...o,c,r};if(c<=way&&c+size(o.k)[0]>way||!fits(L,o.k,c,r,o.u,dim)||!solid(L,q))continue;const near=isM(o)?ARR.kin(q,L).filter(p=>beside(p,q)).length:0,e=near*6+(r%3===2?1.4:0)+(c===0||c+size(o.k)[0]===COLS?.7:0)+(L.some(p=>p.r===r&&(p.c+size(p.k)[0]===c||c+size(o.k)[0]===p.c))?1:0)-r*.06;if(e>v){v=e;b=q}}
    if(b)L.push(b);else left.push(o)}
   // what is left over stands a little closer
   for(const o of[...left])out:for(let r=ROWS-2;r>0;r--)for(let c=0;c<COLS;c++){const q={...o,c,r};if(c<=way&&c+size(o.k)[0]>way||!fits(L,o.k,c,r,o.u,dim)||!solid(L,q,2))continue;L.push(q);left.splice(left.indexOf(o),1);break out}
   const h=ARR.pairs(L);s=new Set(h.flat().map(o=>o.u)).size*4+h.length-left.length*30;if(s>bs){bs=s;best=L}}
  const flat=stay.filter(o=>!hung(o)&&size(o.k)[2]);return[...best,...wall,...flat].map(o=>[o.u,o.k,o.c,o.r])}};
// rooms you have kept: three for the shop, three for the great hall. S.lay={shop:[{n,p},..],hall:[..]}
const LAYS=3,layOf=z=>((S.lay=S.lay||{})[z]=S.lay[z]||[]);
function laySane(s){const L=s.lay;if(!L)return;if(typeof L!=='object'){delete s.lay;return}for(const z of Object.keys(L)){if(!(['shop','hall'].includes(z)||isRm(z))||!Array.isArray(L[z])){delete L[z];continue}L[z]=L[z].slice(0,LAYS).map(l=>l&&typeof l.p==='string'&&l.p.length<6000?{n:String(l.n||'').slice(0,18),p:l.p}:0)}}
// a small plan of a room, from above
const planPic=(L,z,w=62)=>{const[C,R]=dimOf(z),f=k=>k==='bench'||k==='stove'?'var(--ink)':MACH[k]&&MACH[k].make?'var(--teal)':MACH[k]?'var(--och)':'var(--red)';return`<svg class="plan" width="${w}" height="${Math.round(w*(R+2.4)/C)}" viewBox="-.3 -2.6 ${C+.6} ${R+2.9}"><path d="M-.3-2.6h${C+.6}V0H-.3z" style="fill:var(--ink)" opacity=".28"/><path d="M0 0h${C}v${R}H0z" style="fill:var(--paper);stroke:var(--ink)" stroke-width=".22"/>${L.map(([,k,c,r])=>{const[a,b]=r<0?WALL[k]||[1,1]:size(k);return`<path d="M${c+.12} ${(r<0?r*1.1+1.1-b*1.1:r-b+1)+.12}h${a-.24}v${b-.24}h${.24-a}z" style="fill:${f(k)}"${r>=0&&size(k)[2]?' opacity=".35"':''}/>`}).join('')}</svg>`};
UI.layouts=()=>UI.sheet(()=>{const z=GAME.zone(),L=layOf(z),now_=ARR.pack(z);return{t:roomTabs('lays'),b:`<p>Keep a room as it is, and come back to it whenever you like. Anything that no longer fits goes to the tray.</p><div class="rows lays">${Array.from({length:Math.min(LAYS,L.filter(Boolean).length+1)},(_,i)=>{const l=L[i];return l?`<div>${planPic(ARR.open(l.p),z)}<span><b>${esc(l.n||'Layout '+(i+1))}</b><span class="two">${l.p===now_?'<small>This is how it stands now.</small>':btn('lay:'+i,'Use it')+btn('laykeep:'+i,'Keep it as it is now','q')}${btn('layname:'+i,'Name it','q')}</span></span></div>`:`<div>${planPic([],z)}<span>${btn('laykeep:'+i,'Keep the room as it is now','q')}</span></div>`}).join('')}</div>`,f:btn('tidy','Tidy up for me')+btn('clearall','Put everything away','q')}});
const afterRoom=t=>{UI.shut(true);ARR.sel=0;GAME.shopped();GAME.save();GAME.say(t+' Undo takes you back.')},awayN=n=>n?` ${n===1?'One thing is':n+' things are'} in the tray.`:'';
Object.assign(ACT,{lay(i){const z=GAME.zone(),l=layOf(z)[+i];if(!l)return;ARR.keep(z);const n=ARR.set(z,ARR.open(l.p));afterRoom((l.n||'Layout '+(+i+1))+' is back.'+awayN(n))},
 laykeep(i){const z=GAME.zone(),L=layOf(z);while(L.length<+i)L.push(0);L[+i]={n:L[+i]&&L[+i].n||'',p:ARR.pack(z)};GAME.save();UI.redraw();UI.toast('Kept.')},
 layname(i){const l=layOf(GAME.zone())[+i];if(!l)return;UI.sheet(()=>({t:'Name it',b:`<input id="layn" type="text" maxlength="18" autocomplete="off" autocapitalize="sentences" spellcheck="false" aria-label="A name for this layout" placeholder="Layout ${+i+1}" value="${esc(l.n)}">`,f:btn('laynamed:'+i,'Keep the name')}))},
 laynamed(i){const l=layOf(GAME.zone())[+i],e=document.getElementById('layn');if(l&&e){l.n=e.value.replace(/\s+/g,' ').trim().slice(0,18);GAME.save()}UI.layouts()},
 tidy(){const z=GAME.zone();ARR.keep(z);const n=ARR.set(z,ARR.tidy(z)),h=new Set(ARR.pairs(inZ(z)).flat()).size;ARR.show=true;afterRoom(`Tidied.${h?` ${h} machines help each other now.`:''}${awayN(n)}`)},
 clearall(){const z=GAME.zone();ARR.keep(z);ARR.set(z,ARR.list(z).filter(l=>l[1]==='bench'||l[1]==='stove'));afterRoom('All away, but the bench and the stove.')}});
