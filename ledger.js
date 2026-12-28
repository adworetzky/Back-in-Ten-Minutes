// Dwell: the ledger. What this shop really made, used and sold, counted as it happens, in time the shop has been running (the time you're away counts too).
// S.led={H:[blocks of 20 minutes, 3 at most],D:[blocks of 6 hours, 4 at most],B:[pennies taken, an hour at a time, 24 at most],b:seconds into the last of those}
// a block: d seconds, v lookers in, x of them who found nothing, w wages, c:{way of selling:[things,pennies]}, s:{thing:[sold,pennies]}, m:{thing:made}, f:{material:[in,out]}, h:{helper:trips}
// and in the short blocks only, k:{machine:[made,seconds running,{why not:seconds}]}, and g:{thing:{who:[in,out]}}, who brought it and who used it
// who: the number of a machine, h and a number for a helper, r: and a room, b: and a big build, shop for the customers, post, fire for the boiler, tup for Tuppence, door for what was left on the step, and otherwise you
const LEDGER=(()=>{const HB=1200,HN=3,DB=21600,DN=4,BN=24,blank=k=>({d:0,v:0,x:0,w:0,c:{},s:{},m:{},f:{},h:{},...(k?{k:{},g:{}}:{})});
const fresh=()=>({H:[blank(1)],D:[blank()],B:[0],b:0}),last=L=>L[L.length-1],each=f=>{const L=S&&S.led;if(L){f(last(L.H));f(last(L.D))}},add2=(o,k,a,b)=>{const q=o[k]||(o[k]=[0,0]);q[0]+=a;q[1]+=b};
const roll=(L,len,most,mk)=>{const b=last(L);if(b.d<len)return;for(const k in b.k||{})b.k[k]=tidyK(b.k[k]);b.d=Math.round(b.d);L.push(mk());if(L.length>most)L.shift()},tidyK=q=>[q[0],Math.round(q[1]),Object.fromEntries(Object.entries(q[2]).map(([w,n])=>[w,Math.round(n)]).filter(w=>w[1]))];
return{
 who:'you',
 // everything f moves about is somebody's
 by(who,f){const was=LEDGER.who;LEDGER.who=who;try{return f()}finally{LEDGER.who=was}},
 tick(dt){const L=S.led||(S.led=fresh());roll(L.H,HB,HN,()=>blank(1));roll(L.D,DB,DN,()=>blank());last(L.H).d+=dt;last(L.D).d+=dt;L.b+=dt;while(L.b>=3600){L.b-=3600;L.B.push(0);if(L.B.length>BN)L.B.shift()}},
 flow(k,i,o){if(!i&&!o)return;each(b=>add2(b.f,k,i,o));const L=S&&S.led;if(L){const b=last(L.H),g=b.g||(b.g={});add2(g[k]||(g[k]={}),LEDGER.who,i,o)}},made(k,n){each(b=>{b.m[k]=(b.m[k]||0)+n})},
 sold(k,n,p,how){each(b=>{if(k)add2(b.s,k,n,p);add2(b.c,how,n,p)});const L=S&&S.led;if(L)L.B[L.B.length-1]+=p},
 look(got){each(b=>{b.v++;if(!got)b.x++})},wage(p){if(p)each(b=>{b.w+=p})},trip(id){each(b=>{b.h[id]=(b.h[id]||0)+1})},
 mach(u,dt,why,n){const L=S.led;if(!L)return;const K=last(L.H).k,q=K[u]||(K[u]=[0,0,{}]);if(n)q[0]+=n;if(dt){if(why)q[2][why]=(q[2][why]||0)+dt;else q[1]+=dt}},
 // blocks added together: 'H' for about the last hour, 'D' for about the last day
 sum(w){const L=S.led,T=blank(1);if(!L)return T;const plus=(a,b)=>{for(const k in b){const v=b[k];if(Array.isArray(v)){const q=a[k]||(a[k]=[0,0]);v.forEach((n,i)=>{if(typeof n==='number')q[i]=(q[i]||0)+n;else q[i]=plus(q[i]&&typeof q[i]==='object'?q[i]:{},n)})}else if(typeof v==='object')a[k]=plus(a[k]||{},v);else a[k]=(a[k]||0)+v}return a};for(const b of L[w])plus(T,b);return T},
 // whole numbers, before it is written down
 tidy(){const L=S&&S.led;if(!L)return;for(const b of[...L.H,...L.D]){b.d=Math.round(b.d);for(const k in b.k||{})b.k[k]=tidyK(b.k[k])}L.b=Math.round(L.b);const b=last(L.H);for(const k in b.k)if(!S.put.some(o=>String(o.u)===k))delete b.k[k]},
 // a ledger out of a saved game, or null if there is anything odd about it, and then it starts again
 read(L){try{const num=n=>typeof n==='number'&&n>=0&&n<1e15,obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),pair=(o,ok)=>obj(o)&&Object.keys(o).every(k=>ok(k)&&Array.isArray(o[k])&&o[k].length===2&&o[k].every(num)),item=k=>Object.prototype.hasOwnProperty.call(ITEM,k);
  const good=(b,k)=>obj(b)&&[b.d,b.v,b.x,b.w].every(num)&&pair(b.c,()=>true)&&pair(b.s,item)&&pair(b.f,item)&&obj(b.m)&&Object.keys(b.m).every(k=>item(k)&&num(b.m[k]))&&obj(b.h)&&Object.values(b.h).every(num)&&(!k||obj(b.k)&&Object.values(b.k).every(q=>Array.isArray(q)&&num(q[0])&&num(q[1])&&obj(q[2])&&Object.values(q[2]).every(num)));
  const list=(a,n,k)=>Array.isArray(a)&&a.length>0&&a.length<=n&&a.every(b=>good(b,k));if(obj(L)&&Array.isArray(L.H))for(const b of L.H)if(obj(b)&&'g'in b&&!(obj(b.g)&&Object.keys(b.g).every(k=>item(k)&&pair(b.g[k],()=>true))))b.g={};return obj(L)&&list(L.H,HN,1)&&list(L.D,DN)&&Array.isArray(L.B)&&L.B.length>0&&L.B.length<=BN&&L.B.every(num)&&num(L.b)?L:null}catch{return null}}}})();
