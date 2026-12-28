// Dwell: the first machine. Ottoline's gear cutter stands in the shop from the first day, seized. Mending it is quicker than saving up for one, and it is what her letter asks.
// It is a thing like any other (k:'oldcutter') until it is mended, and a gear cutter after that, in the same place.
const OLDCUT={brass:3,spring:2},oldCut=()=>[...S.put,...S.box].find(o=>o.k==='oldcutter');
DECOR.oldcutter=['Old gear cutter',2];for(const f in ATLAS)if(ATLAS[f].cutter)ATLAS[f].oldcutter=ATLAS[f].cutter;
let oldPic_=null;
// the same picture, gone the color of dust, with a web across it
const oldPic=()=>{if(oldPic_)return oldPic_;const{IMG,SPR}=GAME.art,q=SPR.oldcutter;if(!q||!IMG[q[0]])return null;const[k,sx,sy,w,h,ax,ay,K]=q,cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=w;cv.height=h;c.drawImage(IMG[k],sx,sy,w,h,0,0,w,h);
 c.globalCompositeOperation='source-atop';c.globalAlpha=.62;c.fillStyle='#8f8672';c.fillRect(0,0,w,h);c.globalAlpha=1;c.strokeStyle=PAP;c.lineWidth=K*.8;c.lineCap='round';
 const X=w*.1,Y=h*.16,R=h*.62,A=[.12,.45,.8,1.15,1.45];for(const a of A){c.beginPath();c.moveTo(X,Y);c.lineTo(X+R*Math.cos(a),Y+R*Math.sin(a));c.stroke()}for(const r of[.35,.62,.9]){c.beginPath();A.forEach((a,i)=>{const x=X+R*r*Math.cos(a),y=Y+R*r*Math.sin(a);if(!i)c.moveTo(x,y);else{const b=(a+A[i-1])/2;c.quadraticCurveTo(X+R*r*.86*Math.cos(b),Y+R*r*.86*Math.sin(b),x,y)}});c.stroke()}
 return oldPic_={c:cv,w,h,ax,ay,K}};
UI.oldcut=()=>UI.sheet(()=>oldCut()?{t:"Ottoline's gear cutter",b:`<div class="mach">${thing('oldcutter',84)}<div><p>It hasn't turned for eleven years. The teeth are still good. The shaft has seized, and both springs have gone.</p></div></div><p>Mended, it cuts brass into gears by itself.</p>${needs(OLDCUT)}${canPay(OLDCUT)?'':'<p class="tip">Tap what is missing to see where it comes from.</p>'}`,f:btn('mendold','Mend it','',!canPay(OLDCUT))}:null,{live:1});
ACT.mendold=()=>{if(oldCut()&&canPay(OLDCUT))UI.hand('oldcutter',{at:'bench',n:'The old gear cutter',g:['fit'],quit(){UI.oldcut()},done(){const o=oldCut();if(!o||!canPay(OLDCUT)){UI.oldcut();return}payFor(OLDCUT);o.k='cutter';addXp('engineer',10);SND.play('hammer');UI.shut(true);GAME.after();UI.toast(powered()?'It turns. It has started on your brass.':'It turns. It wants a drive to keep it turning.');GAME.step('mended');GAME.save()}})};
