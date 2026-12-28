// Dwell: what a workshop is for. One style to a room, each with a perk of its own. The perks themselves are in sim.js, where the shop runs.
// A style brings a wall and a floor with it, which are yours to keep. Wearing them is up to you: the perk works whatever the room looks like.
const STYLES={
 factory:['Factory','Machines in this room run 25% faster.','brick','slab'],
 studio:['Studio','One finished thing in three that you make by hand comes out as two. Fine work sells for 10% more.','tools','bone'],
 show:['Showroom','33% more customers, and they look at the dearest things first.','medal','tiles'],
 store:['Storehouse','50% more room for everything you keep, and helpers work 20% faster.','crates','rough'],
 post:['Post room','Orders pay 40% more, and the next one comes in half the time.','holes','lino']};
const STYLE_AT=25,styleReady=()=>S.stat.sold>=STYLE_AT||!!S.sty;
// the first is free in every room. After that a change costs a fiftieth of all you have earned here, in round figures
const styleCost=z=>{if(!styleOf(z))return 0;const c=Math.max(400,S.stat.earn*.02),t=Math.pow(10,Math.max(1,Math.floor(Math.log10(c))-1));return Math.round(c/t)*t};
const otherRoom=z=>z==='hall'?'shop':'hall',roomSaid=z=>z==='hall'?'great hall':isRm(z)?rmName(siteOf(z)).toLowerCase():'shop';
function styleSane(s){const y=s.sty;if(!y)return;const o={};if(typeof y==='object')for(const z of['shop','hall'])if(typeof y[z]==='string'&&Object.hasOwn(STYLES,y[z])&&!Object.values(o).includes(y[z]))o[z]=y[z];if(Object.keys(o).length)s.sty=o;else delete s.sty}
const wearing=(z,k)=>lookOf(z).w===STYLES[k][2]&&lookOf(z).f===STYLES[k][3];
function setStyle(z,k,wear){const c=styleCost(z),q=STYLES[k];if(!q||styleOf(z)===k||styleOf(otherRoom(z))===k&&S.hall||!styleReady()||S.p<c)return false;S.p-=c;S.sty={...S.sty,[z]:k};if(!S.hall&&S.sty.hall)delete S.sty.hall;const own=allOwn();for(const x of['w'+q[2],'f'+q[3]])if(!own.has(x))(S.own=S.own||[]).push(x);if(wear){setLook(z,'w',q[2]);setLook(z,'f',q[3])}addXp('engineer',5);return true}
UI.style=()=>{UI.sel.sty=null;const z=GAME.zone();UI.sheet(()=>{const on=styleOf(z),k=UI.sel.sty||on,c=styleCost(z),q=STYLES[k],taken=S.hall&&styleOf(otherRoom(z)),poor=S.p<c;
 return{t:roomTabs('style'),b:styleReady()?`<div class="tiles s3">${Object.keys(STYLES).map(i=>btn('styon:'+i,`${lookTile('w',STYLES[i][2])}<small>${STYLES[i][0]}</small>`,'tile'+(i===k?' on':'')+(i===taken?' far':''))).join('')}</div>${k?`<p><b>${STYLES[k][1]}</b> ${k===on?`This is what your ${roomSaid(z)} is.`:k===taken?`Your ${roomSaid(otherRoom(z))} is one already.`:c?`Changing over costs ${fmt(c)} pennies.`:'The first choice is free, and you can change it later.'}</p>`:`<p>What is this ${z==='hall'?'hall':'shop'} for? Tap one to see what it does. The first choice is free, and you can change it later.</p>`}`
  :`<p>Sell ${STYLE_AT} things, and you will know what sort of workshop this is. Then you can say so here, and it will run that way. ${S.stat.sold?`You have sold ${S.stat.sold}.`:''}</p>`,
 f:!styleReady()||!k||k===taken?'':k===on?(wearing(z,k)?'':btn('stywear',`Put up its walls and floor`,'q')):btn('stydo:'+k+':1',`Make it a ${q[0].toLowerCase()}`,'',poor)+btn('stydo:'+k,'The same, but keep my walls','q',poor)}},{cls:'peek',close(){LOOKTRY=null;$('veil').classList.remove('clear');setTimeout(GAME.fit,0)}});$('veil').classList.add('clear');GAME.fit()};
Object.assign(ACT,{styon(k){if(!STYLES[k])return;const z=GAME.zone(),on=styleOf(z)===k;UI.sel.sty=k;LOOKTRY=on?null:{z,t:'w',o:{w:STYLES[k][2],f:STYLES[k][3]}};UI.redraw()},
 stydo(k,wear){const z=GAME.zone();if(!setStyle(z,k,!!wear))return;LOOKTRY=null;UI.sel.sty=null;GAME.save();UI.redraw();UI.hud();UI.toast(`Your ${roomSaid(z)} is a ${STYLES[k][0].toLowerCase()} now.`)},
 stywear(){const z=GAME.zone(),q=STYLES[styleOf(z)];if(!q)return;setLook(z,'w',q[2]);setLook(z,'f',q[3]);LOOKTRY=null;GAME.save();UI.redraw()}});
