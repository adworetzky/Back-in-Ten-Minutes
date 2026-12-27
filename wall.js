// Dwell: the back wall. What may hang there, and how much of the wall it takes, is in sim.js (WALL). Here is what each thing looks like when it does, and the way up and down.
let wallPic=()=>null;
const WALLISH=new Set(['cuckoo','mirror','mask','hclock','doorcard','fossil']);
{
const box_=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],egg=(x,y,a,b)=>Array.from({length:24},(_,i)=>[x+a*Math.cos(i/24*TAU),y+b*Math.sin(i/24*TAU)]);
// [the part of its floor picture that goes up, how: n on a nail, b on a small board, s by itself, how big]
const UP={
 shelf:[box_(0,0,57,28.6),'s'],
 cuckoo:[[[0,0],[34,0],[34,19],[29.5,19],[29.5,40],[4,40],[4,19],[0,19]],'n',.78],
 gclock:[[[0,0],[35,0],[35,17],[31.4,17],[31.4,63],[3,63],[3,17],[0,17]],'s',.74],
 lamp:[[[0,0],[29,0],[29,23],[0,23]],'l',.62],
 fern:[[[0,0],[46,0],[46,29],[37,29],[36,38],[33,48.6],[15,48.6],[11,28],[0,28]],'b',.54],
 bird:[[[0,0],[37,0],[37,20],[31,22],[31,44],[4,44],[4,22],[0,12]],'b',.5],
 horn:[[[0,0],[26,0],[29,18],[28,34],[27,56],[6,56],[6,32],[0,20]],'b',.8],
 owl:[[[0,0],[28,0],[28.6,36],[24.6,37],[24.6,45],[5,45],[5,36],[0,34]],'b',.5],
 globe:[[[0,0],[33,0],[33,31],[20,33],[20,38],[12,38],[12,33],[0,31]],'b',.56],
 kettle:[[[0,0],[34,6],[34,26],[26,34],[2,34],[0,20]],'b',.62],
 mask:[[[0,0],[32,0],[32,24],[24,38],[16,41],[9,38],[0,24]],'n',.54],
 hourglass:[box_(0,0,27,49.6),'b',.8],
 ship:[[[0,0],[52,0],[52,33],[46,45],[9,45],[3,33],[0,33]],'b',.94],
 plant2:[[[0,0],[28,0],[27,30],[25,48.6],[6,48.6],[2,30],[0,20]],'b',.82],
 mirror:[egg(16.4,20.6,16.4,21),'n',.74],
 dollchair:[[[3,0],[13,0],[13,13],[24,13],[24,26],[3,26]],'b',.8],
 jar:[box_(4,0,22,35.6),'b',.6],
 fossil:[[[0,0],[44,0],[49,10],[49,41],[0,41]],'n',.52],
 hclock:[box_(0,0,26,34),'b',.62],doorcard:[null,'n']};
const made={};
wallPic=o=>{const k=o.k,n=k==='shelf'?inOne(o):1,id=k+n;if(made[id])return made[id];const U=UP[k],W=WALL[k];if(!U||!W||!WOOD)return null;const{IMG,SPR}=GAME.art;if(k==='hclock')hclockArt();const q=SPR[k];if(U[0]&&(!q||!IMG[q[0]]))return null;
 const K=4,w=W[0]*26,h=W[1]*27,mk=()=>{const c=document.createElement('canvas');c.width=w*K;c.height=h*K;return c},lay=mk(),g=lay.getContext('2d'),{form,stroke,dot,box,oval}=WOOD,mid=w/2;WOOD.seed(k.length*97+n);g.setTransform(K,0,0,K,0,0);
 const floor=h-6.4,nail=2.6,X=U[0]?U[0].map(p=>p[0]):[0],Y=U[0]?U[0].map(p=>p[1]):[0],x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);let s=U[2]||(w-3)/(x1-x0);const top=U[1]==='b'?floor-(y1-y0)*s+.6:U[1]==='n'?7:U[1]==='l'?5:Math.max(1.6,(h-(y1-y0)*s)/2);
 if(U[1]==='b'){for(const x of[mid-w*.26,mid+w*.26])stroke(g,[[x,floor+3],[x,h-.8]],2.2,'o');form(g,box(3,floor,w-6,3.2),'o',1.4,.6)}
 if(U[1]==='l'){stroke(g,[[mid-9,h-4],[mid-9,10],[mid,6]],2,'o');dot(g,mid-9,h-4,2.4,'o')}
 if(U[1]==='n'){const a=(U[0]?(x1-x0)*s:18)*.28;stroke(g,[[mid-a,top+2.4],[mid,nail],[mid+a,top+2.4]],1.1,'p')}
 if(k==='cuckoo'){for(const[x,l]of[[-4.6,15],[4.6,10]]){stroke(g,[[mid+x,top+29],[mid+x,top+29+l]],1.1,'p');form(g,oval(mid+x,top+31+l,2,3.4),'o',1.2,.5)}}
 if(U[0]){g.save();g.beginPath();U[0].forEach((p,i)=>{const x=mid+(p[0]-(x0+x1)/2)*s,y=top+(p[1]-y0)*s;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.clip();g.drawImage(IMG[q[0]],q[1],q[2],q[3],q[4],mid-(x0+x1)/2*s,top-y0*s,q[3]/q[7]*s,q[4]/q[7]*s);g.restore()}
 else{form(g,box(4,8,18,13),'p',1.5,.8);for(const[a,b]of[[7,19],[7,17],[8,16]])stroke(g,[[a,11.4+(a===8?6:b===17?3:0)],[b,11.4+(a===8?6:b===17?3:0)]],1.3,b===17?'r':'i')}
 if(n>1){const r=4.2+n*2.2;form(g,box(mid-r,h-7.6,r*2,6.4),'o',1.4,.6);for(let i=0;i<n;i++){const x=mid-r+4.2+i*(r*2-8.4)/(n-1);stroke(g,[[x,h-6],[x,h-2.8]],1.7)}}
 dot(g,mid,nail,U[1]==='n'?1.5:0,'o');
 const cv=mk(),c=cv.getContext('2d');WOOD.rim(c,lay,.9*K);c.drawImage(lay,0,0);return made[id]={c:cv,w:w*K,h:h*K,ax:0,ay:h,K}};
}
// a place on the wall, nearest the middle first
function wallSpot(k,list,[COLS]){if(!WALL[k])return null;const L=[];for(const r of WALL[k][1]>1?[-1]:[-2,-1])for(let c=0;c<COLS;c++)if(wallFits(list,k,c,r,0,COLS))L.push([c,r]);return L.sort((a,b)=>Math.abs(a[0]-4.4)-Math.abs(b[0]-4.4)||a[1]-b[1])[0]||null}
const hangBtn=o=>WALL[o.k]&&S.put.includes(o)?btn((hung(o)?'unhang:':'hang:')+o.u,hung(o)?'Take it down':'Hang it up','q'):'';
const moveTo=(o,p)=>{o.c=p[0];o.r=p[1];GAME.shopped();GAME.save()};
Object.assign(ACT,{hang(u){const o=byU(u);if(!o||hung(o))return;const p=wallSpot(o.k,inZ(zOf(o)).filter(q=>q!==o),dimOf(zOf(o)));if(!p){UI.toast('There is no room on the wall. Take something down first.');return}UI.shut(true);moveTo(o,p)},
 unhang(u){const o=byU(u);if(!o||!hung(o))return;const p=GAME.floorFor(o.k);UI.shut(true);if(p)moveTo(o,p);else{S.put.splice(S.put.indexOf(o),1);delete o.z;S.box.push(o);GAME.shopped();GAME.save();UI.toast('There is no room on the floor, so it is in the tray.')}}});
// looking at a thing, with the way up or down
const thingPage=(o,t)=>WALL[o.k]?pg(t,[hung(o)?'Take it down':'Hang it on the wall',()=>{setTimeout(()=>ACT[hung(o)?'unhang':'hang'](o.u),0);return null}],['Leave it there',bye]):pg(t);
