// Dwell: the valley. Where things stand, what blocks the way, what can be gathered.
const WW=2400,WH=2040,C=8,TL=26,O=(x,y)=>[x+560,y+140];
const HOUSE={sisters:[150,770,140,118],shop:[330,770,176,130],bakery:[500,470,130,120],post:[916,430,124,118],inn:[306,1160,220,138],mill:[1236,500,130,134],forge:[1370,800,150,128]};
const DOOR={doctor:[838,890],mill:[1296,500],shop:[368,770],bakery:[603,470],inn:[418,1160],post:[956,430],forge:[1434,800],tower:[758,400]};
const PLACE={shop:'Your shop',bakery:"Bettany's bakery",inn:'The Coach Yard inn',post:'Post office',forge:"Una's forge",tower:'The clock tower',doctor:"The doctor's house",mill:'The mill',belfry:'The belfry',frame:'The clock room',hall:'The great hall',attic:'Your attic',station:'The halt',moor:'Stillmoor',works:'The Old Works',orchard:'The Orchard',under:'Under-Square',salt:'Saltry',saltshop:'Your shop in Saltry',tavern:'The Dry Anchor',office:'Harbor office',yard:'The boatyard',lighthouse:'The lighthouse',lamproom:'The lamp room'};

// the villages the coach goes to. each has a land of its own name, its own shop, and its own saved game
const VIL={},VORD=['salt','fen','cor'],ROAM=[],GRID={};
const vil=()=>S&&S.place?VIL[S.place]:null,isShop=n=>n==='shop'||Object.keys(VIL).some(p=>VIL[p].shop===n),vilOf=n=>Object.keys(VIL).find(p=>p===n||VIL[p].rooms[n])||null;
const vstate=p=>!S?null:(S.place||'town')===p?S:(S.others||{})[p]||null,vdone=p=>{const s=vstate(p);return!!(s&&s.over&&s.ending)};
// ---- things that stand about: [picture, x, y] in town coordinates
const DECO=[];{const p=(k,...a)=>{for(let i=0;i<a.length;i+=2)DECO.push([k,a[i],a[i+1]])};
p('pine0',60,150,150,60,250,170,350,20,440,190,440,-40,300,-70,150,-60,20,20,-80,110,-60,-40,-180,60,-190,-80,-320,40,-300,-90,-420,120,-440,-20,-500,240,-110,210,-510,-90,40,430,60,570,-60,430,-70,560,-30,680,-500,400,-520,560,-490,700,-300,600,-330,720,-250,790,-180,700,-100,620,-220,560,-520,860);
p('pine1',110,40,210,-10,360,110,480,60,30,-90,260,330,330,300,240,420,320,460,-130,30,-250,-20,-370,-60,-450,300,-30,180,-520,120,-540,470,-300,680,-140,740,-140,520,-460,800,-540,760,-360,840,400,340,430,-90,-540,20);
p('tree0',600,760,860,700,960,820,560,960,400,960,1230,740,1290,960,590,1390,150,1350,440,1420,1240,1160,890,250,-60,1080,-120,1240,120,1660,360,1640,560,1600,800,1560,900,1640,1280,1400,1380,1240,1500,1340,1640,1420,1780,1300,1700,520,1760,420,1660,320,-420,1100,-480,1260,-400,1400,820,1760,440,1800);
p('tree1',640,680,1010,680,300,1400,500,1360,1220,1380,1300,1100,60,1300,330,560,240,1720,560,1690,960,1740,1360,1480,1540,1500,1740,1540,1800,1020,1780,700,1540,420,1420,300,-520,1180,-440,1520,560,1810,1200,1640,1300,1740,1500,1700);
DECO.push(['stone',1300,330],['stone',1380,250],['stone',1500,270],['stone',206,366],['sign',604,196],['sign',206,470],['sign',672,906],['sign',1012,520],['sign',752,1420],['sign',-250,930],['lamppost',806,622],['lamppost',662,786],['lamppost',640,1126],['lamppost',1330,600],['coach',330,1278],['stall',500,1254],['tower',760,398]);}
// what each thing blocks: dx, dy, w, h
const BASE={tower:[-30,-26,66,30],lamppost:[-6,-7,12,10],coach:[-42,-24,88,30],stall:[-36,-20,72,24],sign:[-7,-7,14,10],stone:[-13,-12,26,15],pine0:[-9,-9,18,13],pine1:[-8,-8,16,11],tree0:[-9,-9,18,13],tree1:[-8,-8,16,12],ash:[-8,-8,16,12],rpine:[-9,-9,18,13],cu:[-22,-14,46,18],sn:[-22,-14,46,18],scrap:[-26,-14,54,18],sand:[-20,-12,42,16],mound:[-32,-22,66,26],cart:[-30,-14,58,18],st0:[-16,-12,34,16],st1:[-32,-14,64,18],st2:[-20,-12,42,16],st3:[-22,-12,46,16],st4:[-12,-12,26,16],rowan:[-8,-8,16,12],cairn:[-20,-10,42,14],vein:[-20,-14,42,18],hulk:[-40,-26,86,32],hulk1:[-40,-26,86,32],stack:[-16,-16,40,20],wclock:[-14,-10,30,14],crane:[-28,-14,64,18],hive:[-18,-14,38,18],nut:[-8,-8,16,12],blos:[-8,-8,16,12],blos1:[-8,-8,16,12],clay:[-22,-14,46,18],oilpress:[-30,-16,62,22],pump:[-12,-12,28,16],notice:[-22,-8,46,12],bench2:[-28,-12,58,16],lampon:[-6,-7,12,10],gate:[-46,-14,96,18],gate_:[-46,-14,14,18],tower2:[-30,-26,66,30],stove2:[-18,-16,38,20],coach2:[-66,-24,140,30],bollard:[-9,-8,20,12],crab:[-18,-14,38,16],nets:[-38,-8,78,12],rod:[-8,-8,20,12],mast:[-40,-14,84,26]};
const TALLS=new Set(['tower','stall','coach','ash','rpine','pine0','pine1','tree0','tree1','rowan','stack','crane','wclock','nut','blos','blos1','oilpress','hulk','hulk1','lampon','st0','st3','st4','rod','mast']);

// ---- gathering: kind -> what it gives, how many, how long to grow back (s), which tool, what is left behind
const NODE={ash:{n:'ash tree',give:'wood',lo:3,hi:4,back:300,tool:'axe',left:'ash_',v:'Cut',ic:'i_axe'},rpine:{n:'pine with a wound in it',give:'resin',lo:2,hi:3,back:480,tool:'axe',left:'pine0',v:'Tap',ic:'i_axe'},cu:{n:'copper rock',give:'copper',lo:3,hi:4,back:300,tool:'pick',left:'rub',v:'Break',ic:'i_pick'},sn:{n:'tin rock',give:'tin',lo:2,hi:3,back:360,tool:'pick',left:'rub',v:'Break',ic:'i_pick'},scrap:{n:'scrap heap',give:'scrap',lo:4,hi:6,back:420,tool:0,left:'scrap_',v:'Pick over',ic:'i_scrap'},sand:{n:'sand',give:'sand',lo:4,hi:5,back:240,tool:0,left:'sand_',v:'Dig',ic:'i_sand'},mound:{n:"burner's mound",give:'charcoal',lo:5,hi:7,back:600,tool:0,left:'mound',v:'Rake out',ic:'i_charcoal'},
 clay:{n:'clay bed',give:'clay',lo:3,hi:4,back:420,tool:0,left:'clay_',v:'Dig',ic:'i_clay'},vein:{n:'silver vein',give:'silver',lo:1,hi:2,back:1500,tool:'pick',left:'rub',v:'Chip at',ic:'i_pick'},tuft:{n:'caught wool',give:'wool',lo:1,hi:2,back:900,tool:0,left:'none',v:'Pick',ic:'i_wool'},hive:{n:'hive',give:'wax',lo:2,hi:3,back:600,tool:0,left:'hive_',v:'Take wax from',ic:'i_wax'},nut:{n:'oil nut tree',give:'oil',lo:2,hi:3,back:540,tool:'axe',left:'nut_',v:'Shake',ic:'i_oil'},hulk:{n:'dead machine',give:'scrap',lo:9,hi:14,back:900,tool:'pick',left:'hulk_',v:'Strip',ic:'i_scrap'},hulk1:{n:'dead machine',give:'scrap',lo:9,hi:14,back:900,tool:'pick',left:'hulk_',v:'Strip',ic:'i_scrap'},
 weed:{n:'sea wrack',give:'clay',lo:3,hi:4,back:300,tool:0,left:'none',v:'Rake',ic:'i_clay'},shoal:{n:'wreck brass',give:'scrap',lo:5,hi:7,back:300,tool:0,left:'none',v:'Hook out',ic:'i_scrap'},glass_:{n:'lightning glass',give:'glass',lo:2,hi:3,back:700,tool:0,left:'none',v:'Pick up',ic:'i_glass'},crab:{n:'broken crate',give:'wood',lo:3,hi:4,back:300,tool:'axe',left:'none',v:'Break up',ic:'i_wood'}};
const NODES=[];{const p=(k,...a)=>{for(let i=0;i<a.length;i+=2)NODES.push([k,a[i],a[i+1]])};
p('ash',250,560,-10,250,80,240,-60,330,-170,250,-280,250,-440,230,-262,606,-140,430,-450,520,-340,560,-200,860,-330,1000,-40,970,560,300,820,900,900,980,1400,960,1660,740);
p('rpine',200,280,-120,330,-390,200,-460,640,-210,640,-300,780);p('mound',-300,400);
p('cu',-330,1560,-250,1500,-70,1500,20,1580,20,1700,-90,1780,-280,1760,-370,1660);p('sn',-250,1610,-130,1700,-270,1690,-80,1640,-190,1590);
p('scrap',560,840,200,1240,880,560,300,604,1560,1090,1630,1070,1690,1110,1590,1160,1670,1180,-200,1420);p('sand',1040,950,1050,1010,1015,1050,1035,1080);p('clay',-200,1640,-120,1655,-150,1725,-60,1712);}
const LN=(L,k,...a)=>{for(let i=0;i<a.length;i+=2)NODES.push([k,a[i],a[i+1],L])};
LN('moor','vein',330,590,150,700,900,640,1240,470,1290,700,560,1130,980,1120,1080,180);LN('moor','tuft',520,640,840,920,470,860,1020,560,660,480,250,960);
LN('works','hulk',270,240,1080,700,330,860);LN('works','hulk1',190,220,1160,650,420,830,1020,640);LN('works','scrap',560,420,700,760,900,300,120,470,1230,500,620,900);
LN('orchard','hive',860,300,930,330,840,400,910,430,760,300);LN('orchard','nut',120,150,240,240,360,120,460,250,150,330,780,620,900,640,1050,600,1120,420,1080,150);
LN('salt','ash',200,420,120,300,330,360,90,560,1560,330,1640,420,1480,420,820,200,960,180);LN('salt','rpine',160,160,300,200,1700,240,1420,200);LN('salt','cu',1660,560,1720,640,1340,200,1240,120);LN('salt','sn',1600,520,1760,540,1120,160);LN('salt','sand',180,960,460,985,620,995,980,1000,1240,990);LN('salt','weed',250,1000,540,1020,900,1012);LN('salt','shoal',420,990,700,1012,1060,1016,1700,930);LN('salt','glass_',1090,480,1010,460,400,620);LN('salt','crab',300,930,1180,940,860,960);LN('salt','hive',1490,250);LN('salt','nut',240,560,520,240);LN('salt','vein',1780,380,1560,180);LN('salt','mound',560,560);

// ---------- grid
const grid=(w,h)=>({w:Math.ceil(w/C),h:Math.ceil(h/C),a:new Uint8Array(Math.ceil(w/C)*Math.ceil(h/C))});
const rect=(g,x,y,w,h,v=1)=>{for(let j=Math.max(0,Math.ceil((y-C/2)/C));j<g.h&&j*C+C/2<y+h;j++)for(let i=Math.max(0,Math.ceil((x-C/2)/C));i<g.w&&i*C+C/2<x+w;i++)g.a[j*g.w+i]=v};
const free=(g,x,y)=>{const i=Math.floor(x/C),j=Math.floor(y/C);return i>=0&&j>=0&&i<g.w&&j<g.h&&!g.a[j*g.w+i]};
const clearLine=(g,a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/3);for(let i=0;i<=n;i++){const t=n?i/n:0,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;if(!free(g,x,y)||!free(g,x+3,y)||!free(g,x-3,y))return false}return true};
// shortest way round; if the spot can't be reached, as close as possible
function route(g,a,b){
 const n=g.w*g.h,D=new Float32Array(n).fill(1e9),P=new Int32Array(n).fill(-1),done=new Uint8Array(n),heap=[];
 const at=(x,y)=>Math.min(g.h-1,Math.max(0,Math.floor(y/C)))*g.w+Math.min(g.w-1,Math.max(0,Math.floor(x/C)));
 const s=at(a.x,a.y),e=at(b.x,b.y),ex=e%g.w,ey=(e/g.w)|0,h=k=>{const dx=Math.abs(k%g.w-ex),dy=Math.abs(((k/g.w)|0)-ey);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 const push=(k,f)=>{let i=heap.push([f,k])-1;while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
 const pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i,q=2*i+1;if(q<heap.length&&heap[q][0]<heap[m][0])m=q;if(q+1<heap.length&&heap[q+1][0]<heap[m][0])m=q+1;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return r[1]};
 D[s]=0;push(s,h(s));let best=s,bh=h(s);
 while(heap.length){const k=pop();if(done[k])continue;done[k]=1;const hk=h(k);if(hk<bh){bh=hk;best=k}if(k===e)break;const x=k%g.w,y=(k/g.w)|0;
  for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=g.w||Y>=g.h)continue;const q=Y*g.w+X;if(g.a[q]||done[q])continue;if(dx&&dy&&(g.a[y*g.w+X]||g.a[Y*g.w+x]))continue;const nd=D[k]+(dx&&dy?1.414:1);if(nd<D[q]){D[q]=nd;P[q]=k;push(q,nd+h(q))}}}
 const pts=[];for(let k=best;k!==-1&&k!==s;k=P[k])pts.push({x:(k%g.w)*C+C/2,y:((k/g.w)|0)*C+C/2});pts.reverse();
 if(best===e&&free(g,b.x,b.y)&&pts.length)pts[pts.length-1]={x:b.x,y:b.y};
 const out=[];let from=a;for(let i=0;i<pts.length;){let j=pts.length-1;while(j>i&&!clearLine(g,from,pts[j]))j--;out.push(pts[j]);from=pts[j];i=j+1}return out}
// ---------- the other places you can walk to. Coordinates there are plain
const LAND={town:{w:WW,h:WH,pre:'g',far:'far',bg:'#33706a'},moor:{w:1400,h:1200,pre:'m',far:'far-moor',bg:'#262125'},works:{w:1300,h:1000,pre:'w',far:'far-works',bg:'#dd9a38'},orchard:{w:1200,h:1100,pre:'o',far:'far-orchard',bg:'#33706a'},under:{w:1000,h:900,pre:'u',far:'far-under',bg:'#262125'},salt:{w:1800,h:1500,pre:'s',far:'far-salt',bg:'#dd9a38'}};
const npos=i=>NODES[i][3]?[NODES[i][1],NODES[i][2]]:O(NODES[i][1],NODES[i][2]),nland=i=>NODES[i][3]||'town';
// ways between them: from, to, the strip you step on, where you come out
const WAY=[['town','moor',...O(520,120),70,44,700,1150],['moor','town',650,1168,100,40,...O(590,222)],['town','works',WW-34,...O(0,1090).slice(1),34,70,60,556],['works','town',0,520,30,80,WW-90,...O(0,1160).slice(1)],['town','orchard',...O(680,1862),90,40,606,60],['orchard','town',560,0,96,30,...O(712,1812)],['under','town',466,846,70,54,...O(670,590)]];
const STONES={widow:['the Widow','st0',300,740],needle:['the Needle','st4',1090,280],oldman:['the Old Man','st2',520,960],table:['the Table','st1',790,330],sisters:['the Two Sisters','st3',1200,620],rowan:['the rowan','rowan',210,430]};
LAND.moor.deco=[...Object.values(STONES).map(([,k,x,y])=>[k,x,y]),['cairn',640,1010],['cairn',450,520],['pondlily',1080,860],['pondlily',1190,900],['tuft',900,1000],['tuft',140,840],['tuft',620,250],['tuft',1310,360],['pine1',60,200],['pine1',1350,140],['pine1',1330,1050],['pine0',90,1120],['sign',760,1130]];
LAND.works.deco=[['stack',700,380],['stack',1240,320],['crane',560,250],['crane',930,820],['wclock',650,480],['tree1',60,340],['tree0',420,960],['tree1',1180,880],['tree1',60,860],['sign',110,500],['pine1',1260,120]];
LAND.orchard.deco=[...[[90,60],[210,50],[330,40],[460,60],[60,250],[300,330],[760,120],[880,110],[1000,90],[1130,280],[1100,520],[960,560],[1130,700],[760,560],[1140,1000],[960,1030]].map(([x,y],i)=>['blos'+(i%2?'1':''),x,y]),['oilpress',330,470],['sign',690,90],['pondlily',900,800],['pondlily',980,880]];
LAND.under.deco=[['fossil',610,640],['ribs',800,350],['confess',170,330],['mstone',360,330]];
LAND.salt.deco=[['bollard',300,975],['bollard',740,985],['bollard',1100,985],['dinghy0',240,1110],['dinghy1',860,1140],['mast',420,1180],['mast',960,1250],['nets',560,960],['nets',1330,940],['rod',1040,640],['rod',620,420],['rod',300,700],['rod',1500,520],['sign',700,60],['sign',1170,830],['notice',760,800],['tree1',420,120],['tree0',1000,330],['pine1',560,120],['pine1',1240,360],['lamppost',520,830],['lamppost',860,850],['lamppost',1180,850],['stall',560,790]];
const SHOUSE={saltshop:['s_shop',700,790,150],tavern:['s_tavern',240,810,160],office:['s_office',1040,820,130],yard:['s_yard',1050,590,180],s_loft:['s_loft',180,460,124],s_shut:['s_shut',430,400,110],lighthouse:['s_light',1540,680,40]};
const SDOOR=k=>k==='lighthouse'?[1539,680]:[SHOUSE[k][1]+38,SHOUSE[k][2]];
function landGrid(n){const L=LAND[n],g=grid(L.w,L.h),R=(...a)=>rect(g,...a);R(0,0,L.w,12);R(0,0,12,L.h);R(L.w-12,0,12,L.h);R(0,L.h-10,L.w,10);
 const put=(k,x,y)=>{const b=BASE[k];if(b)R(x+b[0],y+b[1],b[2],b[3])},el=(x,y,a,b)=>{for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const u=(i*C+4-x)/a,v=(j*C+4-y)/b;if(u*u+v*v<1)g.a[j*g.w+i]=1}};
 for(const d of L.deco||[])put(...d);NODES.forEach(d=>{if(d[3]===n)put(...d)});
 if(n==='moor'){el(1130,862,138,88);R(930,300,160,150)}
 if(n==='works'){if(S&&S.ending==='go')R(0,926,1300,80);R(752,266,240,172);for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const x=i*C,y=j*C;for(const[a,b,c,d]of[[880,-40,900,130],[900,130,1010,260],[1010,260,1190,330],[1190,330,1340,340]]){const t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));if(Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t)<46)g.a[j*g.w+i]=1}}}
 if(n==='orchard'){el(922,832,160,108);R(230,300,150,120)}
 if(n==='under'){g.a.fill(1);for(const[P,w]of[[[[500,880],[500,700],[440,560],[500,420],[500,190]],30],[[[440,560],[270,520],[170,350]],26],[[[500,420],[660,400],[830,350]],26],[[[500,700],[690,720],[850,645]],25]])for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i];for(let j=0;j<g.h;j++)for(let q=0;q<g.w;q++){const x=q*C+4,y=j*C+4,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));if(Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t)<w)g.a[j*g.w+q]=0}}for(const d of L.deco)put(...d)}
 if(n==='salt'){for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const x=i*C+4,y=j*C+4;let s=1e9;const S=[[-30,1010],[260,1000],[520,1040],[860,1030],[1150,1050],[1300,1010],[1360,900],[1480,850],[1640,860],[1720,960],[1840,980]];for(let k=1;k<S.length;k++)if(x>=S[k-1][0]&&x<=S[k][0])s=S[k-1][1]+(S[k][1]-S[k-1][1])*(x-S[k-1][0])/(S[k][0]-S[k-1][0]);if(y>s-4)g.a[j*g.w+i]=1}for(const[x,l]of[[330,240],[760,300],[1120,200]])R(x-14,985,28,l-14,0);R(500,1022,1,1);for(const k of ['saltshop','tavern','office','yard','s_loft','s_shut','lighthouse']){const[,x,y,w]=SHOUSE[k];if(k==='lighthouse')R(1510,650,62,34);else R(x-8,y-108,w+26,112)}}
 if(GRID[n])GRID[n](g,R,el);return g}
const cliffY=x=>{for(let i=1;i<CLIFF.length;i++){const[a,b]=CLIFF[i-1],[c,d]=CLIFF[i];if(x>=a&&x<=c)return b+(d-b)*(x-a)/(c-a||1)}return -1e3};
function townGrid(){const g=grid(WW,WH);
 rect(g,0,0,WW,16);rect(g,0,0,14,WH);rect(g,WW-14,0,14,WH);rect(g,0,WH-10,WW,10);
 for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const x=i*C+C/2,y=j*C+C/2;if(y<cliffY(x)+8){g.a[j*g.w+i]=1;continue}if(x<1540||x>1840)continue;let m=1e9;for(let k=1;k<RIVER.length;k++){const[a,b]=RIVER[k-1],[c,d]=RIVER[k];if(y<Math.min(b,d)-60||y>Math.max(b,d)+60)continue;const t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));m=Math.min(m,Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t))}if(m<52)g.a[j*g.w+i]=1}
 for(const k in HOUSE){const[x,y,w,h]=HOUSE[k],[X,Y]=O(x,y);rect(g,X-12,Y-h-10,w+30,h+15)}{const[X,Y]=O(800,890);rect(g,X-10,Y-110,140,114)}
 const put=(k,x,y)=>{const b=BASE[k],[X,Y]=O(x,y);if(b)rect(g,X+b[0],Y+b[1],b[2],b[3])};for(const d of DECO)put(...d);for(const d of NODES)put(...d);
 {const[x,y]=O(640,528);rect(g,x,y,58,40)}{const[x,y]=O(36,744);rect(g,x,y,108,34)}
 bridgeGrid(g);return g}
function bridgeGrid(g){const[x,y]=O(1064,536);rect(g,x,y,S.bridge?136:36,48,0);if(S.bridge)rect(g,x-20,y,176,48,0)}

// ---------- rooms: 9 tiles wide
const FX=20,FY=96,FW=234,RW=274,tileXY=(c,r)=>r<0?[FX+c*TL-(c>2&&c<7?6:c?0:2),FY-7+(r+1)*27]:[FX+c*TL,FY+(r+1)*TL-3];
const ROOM={shop:{rows:11,fix:[],who:[]},
 bakery:{rows:9,fix:[['oven',5,0],['counter',0,2],['scales',3,2],['plates',5,6]],who:[['bettany',72,146,[72,190]]]},
 inn:{rows:9,fix:[['bar',0,1],['stove_hot',5,0],['mugs',0,6],['mugs',6,4],['chair',5,2],['fern',8,2]],who:[['salome',74,118,[74,164]],['ivo',206,196]]},
 post:{rows:9,fix:[['drawers',2,0],['pcount',2,3],['crate',0,1],['crate',0,2]],who:[['gudrun',118,172,[118,216]]]},
 forge:{rows:9,fix:[['hearth',3,0],['anvil',4,4],['crate',8,3],['crate',8,5]],who:[['una',118,196,[118,214]]]},
 tower:{rows:9,fix:[['pend',3,3],['tea',7,5],['stairs',7,1]],who:[]},
 belfry:{rows:9,fix:[['ropes',1,1],['marks',3,3],['stairs',7,4],['down',0,6]],who:[],up:['tower',206,170]},
 attic:{rows:9,fix:[['bed',1,0],['desk',5,1],['clicks',7,5],['trunk',1,5]],who:[],up:['shop',232,140]},
 frame:{rows:9,fix:[['gframe',0,3],['door9',6,2]],who:[],up:['belfry',206,248]},
 mill:{rows:9,fix:[['mgear',1,1],['sacks',6,1],['mstone',5,5],['doll',1,6]],who:[]},
 doctor:{rows:9,fix:[['desk',5,1],['chart',0,1],['cot',6,6]],who:[['samir',196,178,[196,206]]]},
 hall:{rows:11,fix:[],who:[],hall:1},
 station:{rows:9,fix:[['desk',1,1],['sclock',6,1],['barrels',6,6]],who:[]},
 saltshop:{rows:11,fix:[],who:[]},tavern:{rows:9,fix:[['bar',0,1],['stove_hot',6,0],['mugs',5,5]],who:[['isolde',74,118,[74,164]]]},office:{rows:9,fix:[['pcount',2,3],['drawers',2,0],['map2',0,6]],who:[['brannock',118,172,[118,216]]]},yard:{rows:9,fix:[['ribs',1,3],['barrels',6,1],['bench',5,6]],who:[['sorrel',206,214]]},lighthouse:{rows:9,fix:[['cask',1,1],['stairs',7,1],['sbed',1,6]],who:[]},lamproom:{rows:9,fix:[['lens_',3,3],['jars',0,7],['gbolt',7,2]],who:[],up:['lighthouse',206,170]}};
const FIXW={oven:4,counter:5,plates:3,mugs:3,bar:4,stove_hot:2,scales:1,drawers:6,pcount:4,hearth:4,anvil:1,pend:3,pend_on:3,tea:1,stairs:2,mantel:1,ropes:7,marks:4,down:2,gframe:6,door9:3,tools:2,mgear:4,sacks:2,mstone:3,doll:1,desk:3,chart:3,cot:2,sclock:1,barrels:2,map2:1,ribs:5,cask:2,bed:3,lens_:3,lens:3,jars:4,gbolt:1,clicks:2,trunk:2,sbed:3};
const widthOf=k=>MACH[k]||DECOR[k]?size(k)[0]:FIXW[k];
if(typeof module!=='undefined')Object.assign(module.exports,{});
