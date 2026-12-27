// Dwell: which jobs the great clock is waiting on. Worked out from what each job waits for (lessons.js), so a new one is marked by itself.
const MAINQ=(()=>{const L=new Set(),add=id=>{if(L.has(id))return;L.add(id);const B=BEFORE[id]||{};(B.q||[]).forEach(add);if(B.open==='moor')add('moorroad')};for(const id of['loaf',...PIECES.map(p=>p[1]),'door','seven','last'])add(id);return L})();
// nothing is said about any of it until the first piece is back, and the later villages have no such thing
const isMain=id=>!S.place&&!!S.windback&&MAINQ.has(id);
// the mark: a small clock face with a ring on top. The same one is drawn on the map
const CLKMARK=(z=20)=>`<svg class="clkm" width="${z}" height="${z}" viewBox="0 0 24 24" role="img" aria-label="For the great clock"><path d="M9.6 3.6a2.4 2.4 0 1 1 4.8 0" fill="none" stroke="#221c22" stroke-width="2"/><circle cx="12" cy="13.6" r="8.6" fill="#f0e6cb" stroke="#221c22" stroke-width="2.6"/><path d="M12 13.8V8.6M12 13.8l3.8 2.2" fill="none" stroke="#c14830" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const clkPaint=(c,x,y)=>{const r=8;c.lineCap='round';for(const[w,k]of[[8,PAP],[2.4,INK]]){c.lineWidth=w;c.strokeStyle=k;c.beginPath();c.arc(x,y-r-1.5,2.4,Math.PI,0);c.stroke();c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}c.fillStyle=PAP;c.fill();c.lineWidth=2.6;c.strokeStyle=INK;c.stroke();c.strokeStyle=REDD;c.lineWidth=2.3;c.beginPath();c.moveTo(x,y-5);c.lineTo(x,y+.3);c.lineTo(x+3.6,y+2.3);c.stroke()};
// the first job in the way of this one, that you haven't done
const firstOf=(id,seen=[])=>{if(seen.includes(id))return id;const B=BEFORE[id]||{};for(const q of B.q||[])if(st(q)!=='done')return firstOf(q,[...seen,id]);if(B.open==='moor'&&!S.open.moor)return'moorroad';return id};
// where a piece can be started from, for the ones you're not on yet: two at most, and none that has to wait for more pieces
function mainNext(){if(S.place||!S.windback||S.over)return[];const L=[],had=new Set(),on=id=>st(id)>0;for(const[k,q]of PIECES){if(S.part[k]||on(q)||(BEFORE[q].p||0)>P())continue;const f=firstOf(q);if(on(f)||had.has(f)||st(f)==='done'&&f!==q||(BEFORE[f]||{}).p>P())continue;had.add(f);const g=toward(q);if(g&&g.t&&!L.some(l=>l.t===g.t))L.push({q:f,...g})}
 if(!L.length&&PIECES.every(([k])=>S.part[k]))for(const q of['door','seven','last'])if(!st(q)&&Q[q].if())L.push({q,...(q==='seven'?hello(q):{t:Q[q].hint,...(aimWho(Q[q].w)||{})})});
 return L.slice(0,2)}
const dotted_=t=>/[.!?"]$/.test(t)?t:t+'.';
// the top of the notes
function mainCard(){if(S.place||!S.windback||S.over)return'';const L=mainNext(),on=Object.keys(S.goal||{}).filter(isMain).length,n=Math.min(8,P());
 return`<div class="clk"><h3>${CLKMARK(24)}The great clock: ${n} of 8 pieces</h3>${L.map((g,i)=>`<div><span>${on||i?'You could also start here':'Your next piece starts here'}: <b>${esc(dotted_(g.t))}</b></span>${g.at?btn('mainlead:'+i,'Lead me there','q'):''}</div>`).join('')}<p class="tip">${on?`Jobs with this mark lead to ${n<8?'the next piece':'the end of it'}.`:L.length?'':'Nothing more for it just now. Help whoever asks, and it will come.'}</p></div>`}
ACT.mainlead=i=>{const g=mainNext()[+i];if(!g||!g.at)return;const w=Q[g.q]?val(Q[g.q].s[0].w):OPENS[g.q]&&OPENS[g.q][0];S.lead={at:g.at.slice(0,3),n:NAME[w]?low1(called(w)):g.q==='moorroad'?'the gate on the moor road':PLACE[g.at[0]]||'your next piece',...(NAME[w]?{w}:{})};UI.shut();UI.toast(`Follow the red arrow to ${S.lead.n}.`)};
// somebody who wants you about the clock, whatever else they want you for
const mainWant=w=>ORDER.some(id=>isMain(id)&&(!S.q[id]?Q[id].s[0].w===w&&Q[id].if():typeof S.q[id]==='number'&&!!stepOf(id)&&stepOf(id).w===w&&enough(stepOf(id))));
// the first jobs of all have no entry of their own on the map: who has one for you now, or can be given what they asked for
const openNow=()=>S.place||!S.windback?[]:Object.keys(OPENS).filter(id=>id!=='loaf'&&!st(id)&&!((BEFORE[id]||{}).made>S.stat.made)&&!((BEFORE[id]||{}).sold>S.stat.sold)&&!((BEFORE[id]||{}).rec&&!S.rec.includes(BEFORE[id].rec)));
