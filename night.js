// Dwell: the shop while you are out. A table that runs short of something goes on with plainer things, and Tuppence sits up when no table is at work.

// everyday things, for which the machines make every part. Never anything with oil, silver, dials or castings in it, and never dearer than what you asked for
const PLAIN_=['mantel','sight','music','kitchen','governor','timer','closer','mouse'];
// what a table goes on with, and only out of what the crates are more than half full of. Never anything worth less than a tenth of it. Without those two it uses up in mice what the good clocks need
const plainer=(m,r)=>{const I=REC[r].in;return PLAIN_.find(q=>q!==r&&S.rec.includes(q)&&S.sale[q]!==0&&ITEM[q][2]<=ITEM[outOf(r)][2]&&ITEM[q][2]*10>=ITEM[outOf(r)][2]&&canStart(m,q)&&Object.keys(REC[q].in).every(k=>n0(S.st,k)-REC[q].in[k]>=Math.max(cap()/2,I[k]||0)))};
const NIGHT=(()=>{const EVERY=1200;let t=0,n=0,made={},sw={},side=new Map();
 const most=o=>Object.keys(o).sort((a,b)=>o[b]-o[a])[0];
 return{start(){t=n=0;made={};sw={};side.clear()},
  // a table waiting for something, at a quarter of its pace. What it was told to make always comes first, and what it uses is only taken once the thing is done
  idle(m,r,why,work){if(playing_||m.k!=='table'||G('engineer',4,0))return;let a=side.get(m);if(!a||!S.rec.includes(a.k)){const k=plainer(m,r);if(!k)return;side.set(m,a={k,pr:0})}a.pr+=work/4/REC[a.k].t;if(a.pr<1)return;side.delete(m);const k=a.k;if(!canStart(m,k))return;
   for(const q in REC[k].in){S.st[q]-=REC[k].in[q];LEDGER.flow(q,0,REC[k].in[q])}give(k,1,machQ(k));finish(k,1);LEDGER.made(k,1);LEDGER.mach(m.u,0,'',1);m.n=n0(m,'n')+1;S.stat.made++;S.once['made_'+k]=1;addXp('engineer',1);const w=why+','+k;sw[w]=(sw[w]||0)+1},
  // one small thing every twenty minutes, out of the sweepings, for as long as no table is working
  tick(dt){if(S.q.start!=='done'||side.size||S.put.some(m=>m.k==='table'&&m.busy)&&powered())return;t+=dt;if(t<EVERY)return;t-=EVERY;const L=['mouse','closer','timer'].filter(k=>S.rec.includes(k)&&S.sale[k]!==0);if(!L.length||goodsN()>=shelfCap())return;
   const k=L[Math.floor(RND()*L.length)];LEDGER.by('tup',()=>give(k,1,1));LEDGER.made(k,1);S.stat.made++;S.once['made_'+k]=1;made[k]=(made[k]||0)+1;n++},
  end(){const w=most(sw);return{tup:n,...(n?{tupk:most(made)}:{}),...(w?{swap:w.split(',')}:{})}}}})();
