// Dwell: what is set aside. Whatever your pin and your jobs ask for, and what it takes to make it, the machines, the helpers and the customers leave alone.
// Every job gets its own share. A machine may still use a job's materials to make the very thing that job wants.
// S.hold[k]: 0 what the jobs need, 1 or 2 some of it whatever happens, 3 nothing. S.noaside: nothing is set aside for anybody.

// jobs that ask for something without listing it as a need. A choice of ways is a list; the materials behind the later ways aren't counted unless it ends in 1
const ASK={
 sale:{1:[[{music:1},2]],2:[[{kitchen:1}]],3:[[{birdbox:1}]],4:[[{wood:24,case:4}]]},owes:{1:[[{mantel:1},2],[{birdbox:1}]]},row:{1:[[{music:1}],[{birdbox:1}]]},accounts:{1:[[{candle:6},2]]},
 standard:{1:[[{mantel:1},2],[{watch:1},2]]},contract:{1:[[{silver:4}],[{watch:1},2]]},hallq:{1:[[{wood:40,brass:20}]]},poole:{1:[[{spring:4}],[{oil:2}]]},
 moorroad:{1:[[{charcoal:10}],[{moorlamp:1},0,1]]},worksgate:{1:[[{finesaw:1}]]},orchgate:{1:[[{smoker:1}]]},hark:{1:[[{earhorn:1}]]},
 last:{1:()=>[...(S.call||[]).slice(0,1),'plain'].map(k=>[ARMS[k][2]])},water:{1:[[{wood:60,casting:8,steel:40}],[{mantel:6,dial:12}]]},
 bridge:{1:[[{wood:12,brass:4}]]},cart:{1:[[{wood:6,gear:2}]]},wind:{1:()=>S.vane?[]:[[VANE.m]]}};
// what a job wants now: [[things, least quality, count what is behind them too]]
const jobWants=id=>{const o=OLDNEED[id],i=S.q[id];if(o&&i===o[0])return id==='una'?[[{music:1},2],[{mouse:1},2,1]]:[[{[o[1]]:o[2]},o[3]||0]];const s=stepOf(id),m=s&&val(s.need);if(m&&Object.keys(m).length)return[[m,s.q||0]];const A=ASK[id]&&(ASK[id][i]||id==='wind'&&ASK.wind[1]);return A?val(A):[]};
let KEEP_WHY={};
const keepBack=()=>{COZY.old=1;const lim=cap(),H={},MK={},F={},W={},G=[],left={},soon={},src=[];HOLD=H;MAKE=MK;FOR_=F;KEEP=G;KEEP_WHY=W;if(S.noaside)return;
 const p=S.pin&&S.pin.keep!==0?pinned():null,first=GAME.scene?GAME.tracked():null;
 if(p){src.push([p.t+', pinned',[[p.m,p.q||0]],1]);if(p.rec)soon[outOf(p.rec)]=p.out*p.n}
 const jobs=Object.keys(S.goal||{}).filter(id=>!(p&&(p.id==='j:'+id||id==='wind'&&p.id==='m:vane'))).sort((a,b)=>(b===first)-(a===first));
 for(const id of jobs)src.push([QUEST[id],jobWants(id),id===first]);
 if(S.mend&&!S.mend.done&&MEND[S.mend.i]&&!(p&&p.id===MENDPIN))src.push([MEND[S.mend.i][0],[[MEND[S.mend.i][3]]],0]);
 const note_=(k,t,n,d)=>{const L=W[k]=W[k]||[],w=L.find(w=>w[0]===t);if(w){w[1]+=n;w[2]=w[2]||d}else L.push([t,n,d])};
 for(const[t,ways,top]of src)ways.forEach(([m,q=0,all],i)=>{
  const go=(k,n,q,deep,to)=>{if(k==='link'||!ITEM[k])return;const kit=ITEM[k][1]==='kit',good=isGood(k);
   // a job or a pin may ask for all there is room for. What is only behind it gets less, and least when you're not following it
   if(!good&&!kit){const most=deep?Math.floor(lim*(top?.8:.4)):Math.max(Math.floor(lim*.8),Math.min(lim,n)),a=Math.max(0,Math.min(n,most-(H[k]||0)));if(a){H[k]=(H[k]||0)+a;note_(k,t,a,!deep);if(to)(F[to]=F[to]||{})[k]=((F[to]||{})[k]||0)+a}}
   else if(good)G.push([k,n,q,t]);
   const key=k+(good&&q>1?q:'');if(!(key in left))left[key]=inHand(k,q);const a=Math.min(left[key],n);left[key]-=a;n-=a;if(n>0&&soon[k]&&q<2){const b=Math.min(soon[k],n);soon[k]-=b;n-=b}
   if(q<2&&!kit)MK[k]=(MK[k]||0)+a+n;const r=recFor(k);if(n<=0||!r||!known(r)||!deep&&i&&!all||deep>5)return;const b=Math.ceil(n/REC[r].out);for(const x in REC[r].in)go(x,REC[r].in[x]*b,0,deep+1,q<2&&!kit?k:null)};
  for(const k in m)go(k,m[k],q,0,null)})};
// why something is set aside, in a few words
const whyKept=k=>{const h=S.hold&&S.hold[k],L=KEEP_WHY[k]||[];return h===1||h===2||!L.length?'because you asked':`for "${L[0][0]}"${L.length>1?' and more':''}`};
const asideNow=k=>have(k)?Math.min(have(k),held(k)):0;
const KEEPS=[['What the jobs need','Your pin and your jobs come first. The rest is for the machines.'],['Some, always',''],['Most, always',''],['None','The machines may use all of it.']];
UI.aside=k=>UI.sheet(()=>{const h=n0(S.hold||{},k),L=S.noaside?[]:KEEP_WHY[k]||[],n=held(k);
 return{t:ITEM[k][0],b:`<div class="mach">${ic(k,46)}<div><p><b>${fmt(have(k))} in the stores.</b></p><p>${n?`${fmt(Math.min(n,have(k)))} set aside${n>have(k)?`, out of ${fmt(n)} wanted`:''}.`:'None set aside.'}</p></div></div>
  ${L.length?`<div class="rows">${L.map(([t,a,d])=>`<div><span><b>${esc(t)}</b><br><small>${d?'needs this':'to make what it needs'}</small></span><em>${fmt(a)}</em></div>`).join('')}</div>`:''}
  <p>The machines leave alone:</p><div class="pick">${KEEPS.map(([t,d],i)=>btn(`keepn:${k}:${i}`,`<b>${t}</b>${i===1||i===2?` (${Math.floor(cap()*(i===1?.4:.8))})`:''}${d?`<br><small>${d}</small>`:''}`,i===h?'on':'q')).join('')}</div>${k==='charcoal'&&count('boiler')?'<p class="tip">The boiler still burns it.</p>':''}`,f:btn('stores_','Back to the stores','q')}},{live:1});
Object.assign(ACT,{hold(k){UI.aside(k)},keepn(k,i){S.hold=S.hold||{};S.hold[k]=+i;keepBack();UI.redraw()},stores_(){UI.book('stores')},noaside(){S.noaside=S.noaside?0:1;keepBack();UI.redraw()}});
