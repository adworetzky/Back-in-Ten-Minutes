// Dwell: once you have what a job asks for, the job says who to take it to. It goes by what you hold now, so it changes back if the thing is sold or used.
const theThing=(k,n,q)=>{const f=q>1&&isGood(k)?'fine ':'';return n===1?`the ${f}${many(k,1)}`:`the ${n} ${f}${nice(k,n)}`};
const theThings=(m,q)=>Object.keys(m).map(k=>theThing(k,m[k],q)).join(', ').replace(/, ([^,]*)$/,' and $1');
const oldWho=id=>id==='loaf'?'bettany':OPENS[id]&&OPENS[id][0];
// jobs where the thing is only one way of doing it, or is asked for later: what they say already is better
const NOTAKE={sale:1,wind:1,moorroad:1,worksgate:1,orchgate:1,hark:1},ALSO={hallq:1500};
const askWho=id=>OLDNEED[id]&&S.q[id]===OLDNEED[id][0]?oldWho(id):(stepOf(id)||{}).w;
const asksOf=id=>NOTAKE[id]||(Q[id]&&(Q[id].place||'')!==(S.place||''))?[]:jobWants(id).filter(([m])=>Object.keys(m).length);
function jobReady(id){if(typeof S.q[id]!=='number')return null;const s=stepOf(id),L=asksOf(id),w=L.find(([m,q=0])=>Object.keys(m).every(k=>(k==='link'?S.links||0:inHand(k,q))>=m[k]));if(!w||s&&(waits_(id)||s.can&&!val(s.can))||(ALSO[id]||0)>S.p)return null;
 const who=askWho(id);if(NAME[who])return`Take ${theThings(w[0],w[1])} to ${CALLED[who]?low1(CALLED[who]):NAME[who].split(' ')[0]}`;
 const own=s?val(T_(id).g):S.goal&&S.goal[id];return own?`You have all it takes: ${own[0].toLowerCase()+own.slice(1)}`:null}
// how far along you are, for the notes
function jobSoFar(id){if(jobReady(id)||typeof S.q[id]!=='number')return'';const L=asksOf(id);if(L.length!==1)return'';const[m,q=0]=L[0],K=Object.keys(m),said=stepOf(id)?goalFor(id):null;if(K.length===1&&!have(K[0])&&m[K[0]]===1)return said&&said.last?said.t:'';
 const t=K.map(k=>`${cap1(nice(k,m[k]))}: ${fmt(Math.min(m[k],inHand(k,q)))} of ${fmt(m[k])}`).join(', '),plain=q>1&&K.some(k=>isGood(k)&&have(k)>inHand(k,q)&&inHand(k,q)<m[k]);return`${t}.${plain?' Only fine ones will do, or better.':''}`}
{const f=goalT;goalT=id=>jobReady(id)||f(id)}
