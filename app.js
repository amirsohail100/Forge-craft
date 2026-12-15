// ForgeCraft v1.2 | Three.js r128 | tall world (-64..319), caves, mineshafts, temples, mobs, day-night, 3D hands
const Q=new URLSearchParams(location.search);
let SEED=0;const SEEDSTR=Q.get('seed')||String(Math.random()*1e9|0),MODE=Q.get('mode')==='creative'?'creative':'survival',DIFF=['easy','normal','hard'].includes(Q.get('diff'))?Q.get('diff'):'normal',SURV=MODE==='survival';
for(const c of SEEDSTR)SEED=(SEED*31+c.charCodeAt(0))%100003;
const VS=Object.assign({rd:6,ao:1,aa:1,scale:devicePixelRatio<1.5?1.25:1,bright:30,clouds:1,part:2,aniso:4,bob:1},(()=>{try{return JSON.parse(localStorage.getItem('fc_video')||'{}');}catch(e){return{};}})());
let RD=Math.max(2,Math.min(16,+Q.get('rd')||VS.rd));VS.rd=RD;const CS=16,H=384,$=id=>document.getElementById(id);
const GRASS=1,DIRT=2,STONE=3,SAND=4,WOOD=5,LEAVES=6,PLANK=7,WATER=8,COBBLE=9,DEEPSLATE=10,BRICKS=11,SBRICK=12,SANDSTONE=13,SNOW=14,DBRICK=15,BED=16,TABLE=17,WOOL=18,DOOR=97,DOORO=98;
const BT={1:[0,2,1],2:[2,2,2],3:[3,3,3],4:[4,4,4],5:[6,6,5],6:[7,7,7],7:[8,8,8],8:[9,9,9],9:[10,10,10],10:[11,11,11],11:[12,12,12],12:[13,13,13],13:[14,14,14],14:[15,15,15],15:[16,16,16],16:[17,8,17],17:[18,8,19],18:[20,20,20]};
const SH=106,SEA=126,HARD=[0,.6,.5,1.5,.5,1,.2,.8,0,2,3,2,1.5,.8,.2,3.5,.5,2.5,.8],NAMES=['Empty hand','Grass','Dirt','Stone','Sand','Wood','Leaves','Planks','Water','Cobblestone','Deepslate','Bricks','Stone Bricks','Sandstone','Snow','Deepslate Bricks','Bed','Crafting Table','Wool'];
const DROP={3:9,1:2,6:0},DMG={easy:2,normal:3,hard:5},ZCAP={easy:4,normal:6,hard:9},ATK={101:2,102:2,103:3,104:3,105:4,106:5},PICKB=new Set([3,9,10,11,12,13,15]),AXEB=new Set([5,7,17]),
  ITEMS={100:'Stick',101:'Wooden Pickaxe',102:'Stone Pickaxe',103:'Wooden Axe',104:'Stone Axe',105:'Wooden Sword',106:'Stone Sword',107:'Boat',108:'Raw Porkchop',109:'Raw Mutton',110:'Apple'},FOOD={108:3,109:2,110:4},XPV={pig:2,sheep:2,zombie:5,skeleton:5,creeper:5,spider:5};

// ---- own procedural textures
let rs=1337;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
const atlas=document.createElement('canvas');atlas.width=512;atlas.height=256;   // 16 x 8 tiles, 32x32 px each
const cx=atlas.getContext('2d');
// periodic value noise (cell c px over the 32px tile): soft blotches + fine grain, and neighbouring blocks join without seams
const pn=(x,y,c,sd)=>{const n=32/c,fx=x/c,fy=y/c,ix=Math.floor(fx),iy=Math.floor(fy),tx=fx-ix,ty=fy-iy,s=t=>t*t*(3-2*t),
  h=(a,b)=>{const q=Math.sin((((a%n)+n)%n+sd*7.1)*127.1+(((b%n)+n)%n+sd*3.7)*311.7)*43758.5453;return q-Math.floor(q);};
  const a=h(ix,iy),b=h(ix+1,iy),e=h(ix,iy+1),f=h(ix+1,iy+1),u=s(tx),w=s(ty);return a+(b-a)*u+(e-a)*w+(a-b-e+f)*u*w;};
function tile(i,base,v,fn){const ox=(i%16)*32,oy=(i>>4)*32;
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){
    const c=fn?fn(x>>1,y>>1,base):base,nz=(pn(x,y,8,i)*.5+pn(x,y,4,i+50)*.35+rnd()*.15-.5)*v*1.3,k=a=>Math.max(0,Math.min(255,a+nz))|0;
    cx.fillStyle=`rgb(${k(c[0])},${k(c[1])},${k(c[2])})`;cx.fillRect(ox+x,oy+y,1,1);}}
tile(0,[96,168,56],34);
tile(1,[134,96,60],30,(x,y,b)=>y<4+(x*7%3)?[96,168,56]:b);
tile(2,[134,96,60],30);
tile(3,[125,125,125],36,(x,y,b)=>(x*3+y*5)%11==0?[90,90,90]:b);
tile(4,[222,206,148],20);
tile(5,[105,78,44],26,(x,y,b)=>x%4==0?[78,56,30]:b);
tile(6,[160,130,80],20,(x,y,b)=>Math.max(Math.abs(x-7.5),Math.abs(y-7.5))%3<1?[120,92,52]:b);
tile(7,[50,130,40],50,(x,y,b)=>(x*5+y*3)%7==0?[30,95,28]:b);
tile(8,[184,144,84],18,(x,y,b)=>y%4==3?[130,98,52]:b);
tile(9,[40,96,200],30,(x,y,b)=>(x+y*2)%5==0?[70,130,230]:b);
const mortar=(x,y)=>(y%8==7)||((x+(y>>3)*4)%8==7);
tile(10,[118,118,118],34,(x,y,b)=>(x*7+y*13)%9<3?[86,86,86]:b);
tile(11,[64,64,72],22,(x,y,b)=>y%5==0?[50,50,58]:b);
tile(12,[150,70,55],18,(x,y,b)=>(y%4==3)||((x+((y>>2)%2)*4)%8==7)?[190,180,170]:b);
tile(13,[128,128,128],14,(x,y,b)=>mortar(x,y)?[90,90,90]:b);
tile(14,[218,200,150],14,(x,y,b)=>y%8<1?[196,178,128]:b);
tile(15,[245,248,252],10);
tile(16,[58,58,66],14,(x,y,b)=>mortar(x,y)?[35,35,42]:b);
tile(17,[190,40,40],18,(x,y,b)=>y<5?[235,235,235]:b);
tile(18,[150,110,60],20,(x,y,b)=>(x%5==0||y%5==0)?[90,62,30]:b);
tile(19,[160,120,70],20,(x,y,b)=>y<3?[110,75,38]:(y>9&&x%4<2?[90,90,95]:b));
tile(20,[238,238,238],12);
// ---- block library: nb() makes id + texture + name + hardness; cat 0 building, 1 natural, 2 colored
const B={},CAT=[[],[],[]];let TC=21;
function nb(key,name,cat,base,v,fn,hard,flag,top){const id=19+Object.keys(B).length;if(id>96)return 0;const t=TC++;tile(t,base,v,fn);let tt=t;
  if(top){tt=TC++;tile(tt,top[0],top[1],top[2]);}
  B[key]=id;BT[id]=[tt,tt,t];NAMES[id]=name;HARD[id]=hard;CAT[cat].push(id);if(flag==='p')PICKB.add(id);if(flag==='a')AXEB.add(id);return id;}
const ST=[125,125,125],DS=[64,64,72],OPX=new Set(['3,3','4,3','3,4','10,5','11,5','10,6','6,10','7,10','6,11','12,11','13,11','5,6']);
const ore=c=>(x,y,b)=>OPX.has(x+','+y)?c:b,moss=(x,y,b)=>((x*5+y*7)%6<2)?[70,120,50]:b,crk=(x,y,b)=>((x+y*3)%11==0||(x*2+y)%13==0)?[70,70,70]:b,
  pln=l=>(x,y,b)=>y%4==3?l:b,bark=d=>(x,y,b)=>(x%4==0||x%7==3)?d:b,ring=d=>(x,y,b)=>Math.max(Math.abs(x-7.5),Math.abs(y-7.5))%3<1?d:b,
  wv=(x,y,b)=>(x+y)%4==0?[b[0]+14,b[1]+14,b[2]+14]:b,spk=(c,n)=>(x,y,b)=>(x*7+y*13)%n<3?c:b,bd=c=>(x,y,b)=>(x%15==0||y%15==0)?c:b;
// building blocks (crafted)
nb('msb','Mossy Stone Bricks',0,[128,128,128],14,(x,y,b)=>mortar(x,y)?[90,90,90]:moss(x,y,b),2,'p');
nb('csb','Cracked Stone Bricks',0,[128,128,128],14,(x,y,b)=>mortar(x,y)?[90,90,90]:crk(x,y,b),2,'p');
nb('mcob','Mossy Cobblestone',0,[118,118,118],34,(x,y,b)=>(x*7+y*13)%9<3?[86,86,86]:moss(x,y,b),2,'p');
nb('pand','Polished Andesite',0,[136,136,136],10,null,1.5,'p');nb('pgra','Polished Granite',0,[160,106,90],10,null,1.5,'p');nb('pdio','Polished Diorite',0,[200,200,200],10,null,1.5,'p');
nb('cdsl','Cobbled Deepslate',0,[70,70,78],30,spk([48,48,56],9),3,'p');nb('pdsl','Polished Deepslate',0,[60,60,68],8,null,3,'p');
nb('dtil','Deepslate Tiles',0,[58,58,66],10,(x,y,b)=>(x%8==7||y%8==7)?[35,35,42]:b,3.5,'p');
nb('spl','Spruce Planks',0,[114,84,48],16,pln([80,58,32]),1,'a');nb('bpl','Birch Planks',0,[196,176,120],14,pln([160,140,90]),1,'a');nb('dpl','Dark Oak Planks',0,[66,43,20],14,pln([44,28,12]),1,'a');
nb('rsd','Red Sandstone',0,[186,99,29],14,(x,y,b)=>y%8<1?[150,76,20]:b,.8,'p');
nb('ibk','Iron Block',0,[220,220,220],8,bd([170,170,170]),5,'p');nb('gbk','Gold Block',0,[246,208,61],10,bd([200,160,30]),5,'p');
nb('dbk','Diamond Block',0,[98,237,228],10,bd([60,180,175]),5,'p');nb('cbk','Copper Block',0,[192,107,79],12,null,3,'p');
// natural blocks
nb('gran','Granite',1,[150,103,85],30,spk([128,86,70],8),1.5,'p');nb('dior','Diorite',1,[188,188,188],30,spk([150,150,150],8),1.5,'p');
nb('ande','Andesite',1,[132,134,132],24,spk([108,110,108],8),1.5,'p');nb('tuff','Tuff',1,[108,109,102],18,spk([86,87,80],7),1.5,'p');
nb('grav','Gravel',1,[131,127,126],44,(x,y,b)=>(x*5+y*3)%7==0?[100,98,97]:b,.6);nb('clay','Clay',1,[160,166,179],10,null,.6);
nb('coal','Coal Ore',1,ST,36,ore([30,30,30]),3,'p');nb('iron','Iron Ore',1,ST,36,ore([216,175,147]),3,'p');nb('gold','Gold Ore',1,ST,36,ore([252,238,75]),3,'p');
nb('copp','Copper Ore',1,ST,36,ore([200,110,80]),3,'p');nb('reds','Redstone Ore',1,ST,36,ore([200,20,20]),3,'p');nb('lapi','Lapis Ore',1,ST,36,ore([38,70,190]),3,'p');
nb('diam','Diamond Ore',1,ST,36,ore([93,236,245]),3,'p');nb('emer','Emerald Ore',1,ST,36,ore([23,221,98]),3,'p');
nb('dcoal','Deepslate Coal Ore',1,DS,20,ore([30,30,30]),4,'p');nb('diron','Deepslate Iron Ore',1,DS,20,ore([216,175,147]),4,'p');nb('ddiam','Deepslate Diamond Ore',1,DS,20,ore([93,236,245]),4,'p');
nb('rsand','Red Sand',1,[190,102,33],20,null,.5);nb('pice','Packed Ice',1,[141,180,250],10,null,.5);
nb('slog','Spruce Log',1,[74,52,28],18,bark([50,32,14]),1.5,'a',[[130,100,60],14,ring([96,70,38])]);
nb('blog','Birch Log',1,[216,215,210],12,bark([40,40,40]),1.5,'a',[[196,176,120],14,ring([160,140,90])]);
nb('netr','Netherrack',1,[111,54,53],26,null,.5,'p');nb('obsi','Obsidian',1,[20,18,29],8,null,10,'p');nb('glow','Glowstone',1,[171,131,84],34,null,.5);
const BEDROCK=99;tile(TC,[40,40,40],60,spk([20,20,20],5));BT[99]=[TC,TC,TC];TC++;NAMES[99]='Bedrock';HARD[99]=1e9;
tile(TC,[150,110,60],16,(x,y,b)=>(y%5==4||x%7==0||x%7==6)?[90,62,30]:(y>6&&y<10&&x>9&&x<13)?[210,200,120]:b);BT[97]=[TC,TC,TC];BT[98]=[TC,TC,TC];TC++;NAMES[97]=NAMES[98]='Door';HARD[97]=HARD[98]=1.2;AXEB.add(97);AXEB.add(98);DROP[98]=97;
// colored blocks: wool (white wool already exists), concrete, terracotta
const COL=[['White',[238,238,238]],['Orange',[240,118,19]],['Magenta',[189,68,179]],['Light Blue',[58,175,217]],['Yellow',[248,197,39]],['Lime',[112,185,25]],['Pink',[237,141,172]],['Gray',[62,68,71]],
  ['Light Gray',[142,142,134]],['Cyan',[21,137,145]],['Purple',[121,42,172]],['Blue',[53,57,157]],['Brown',[114,71,40]],['Green',[84,109,27]],['Red',[160,39,34]],['Black',[24,26,32]]];
COL.slice(1).forEach(([n,c])=>nb('w'+n,n+' Wool',2,c,10,wv,.8));
COL.forEach(([n,c])=>nb('c'+n,n+' Concrete',2,c,5,null,1.8,'p'));
[['Terracotta',[152,94,67]],['White Terracotta',[209,178,161]],['Red Terracotta',[143,61,46]],['Brown Terracotta',[77,51,36]],['Black Terracotta',[37,22,16]],['Blue Terracotta',[74,59,91]]]
  .forEach(([n,c])=>nb('t'+n,n,2,c,12,null,1.25,'p'));
const nearest=t=>{t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;return t;};
const atlasURL=atlas.toDataURL();
// padded atlas: each 32px tile sits in a 64px cell with 16px of wrap-around padding, so mipmaps never bleed between blocks
const atlasP=document.createElement('canvas');atlasP.width=1024;atlasP.height=512;
{const q=atlasP.getContext('2d');for(let i=0;i<128;i++){const x0=(i%16)*64,y0=(i>>4)*64,sx=(i%16)*32,sy=(i>>4)*32;q.save();q.beginPath();q.rect(x0,y0,64,64);q.clip();
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)q.drawImage(atlas,sx,sy,32,32,x0+16+a*32,y0+16+b*32,32,32);q.restore();}}
const tex=new THREE.CanvasTexture(atlasP);tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestMipmapLinearFilter;tex.anisotropy=VS.aniso;
const tm=[];
function tileMat(i){if(!tm[i]){const t=tex.clone();t.needsUpdate=true;t.repeat.set(32/1024,32/512);t.offset.set(((i%16)*64+16)/1024,1-((((i>>4)*64)+48)/512));tm[i]=new THREE.MeshBasicMaterial({map:t});}return tm[i];}
function blockMesh(id,s){const b=BT[id],sh=[.8,.8,1,.5,.9,.9],tl=[b[2],b[2],b[0],b[1],b[2],b[2]];
  return new THREE.Mesh(new THREE.BoxGeometry(s,s,s),tl.map((t,i)=>{const m=tileMat(t).clone();m.color.setScalar(sh[i]);return m;}));}
const order=[...Array(256).keys()].sort(()=>rnd()-.5),crackTex=[];
for(let s=0;s<10;s++){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,.65)';
  for(let i=0;i<s*24;i++)g.fillRect(order[i]%16,(order[i]/16)|0,1,1);crackTex.push(nearest(new THREE.CanvasTexture(c)));}

// ---- terrain (infinite, deterministic by seed)
const hash=(x,z)=>{const n=Math.sin(x*127.1+z*311.7+SEED*17.13)*43758.5453;return n-Math.floor(n);};
function vn(x,z){const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,s=t=>t*t*(3-2*t);
  const a=hash(xi,zi),b=hash(xi+1,zi),c=hash(xi,zi+1),d=hash(xi+1,zi+1),u=s(xf),v=s(zf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
// biomes: jittered 256-block cells, climate from a very low-frequency noise at the cell centre, lightly wobbled borders
const BCELL=256,bcache=new Map();
function biomeCell(ix,iz){const k=ix+','+iz;let c=bcache.get(k);if(c)return c;
  const x0=(ix+.15+hash(ix*3.7+11,iz*5.3+7)*.7)*BCELL,z0=(iz+.15+hash(ix*7.1+3,iz*2.9+19)*.7)*BCELL,t=vn(x0/520+500,z0/520+500),m=hash(ix*9.1+2,iz*4.7+5);
  c={x:x0,z:z0,type:t>.7?'desert':t<.27?'snow':(m>.5?'forest':'plains')};bcache.set(k,c);return c;}
function biome(x,z){const wx=x+vn(x/60+13,z/60+27)*24-12,wz=z+vn(x/60+91,z/60+5)*24-12,ix=Math.floor(wx/BCELL),iz=Math.floor(wz/BCELL);let best=1e18,bt='plains';
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const c=biomeCell(ix+a,iz+b),d=(wx-c.x)*(wx-c.x)+(wz-c.z)*(wz-c.z);if(d<best){best=d;bt=c.type;}}return bt;}
const heightAt=(x,z)=>{let h=13+vn(x/40,z/40)*20+vn(x/12,z/12)*5+vn(x/4,z/4)*1.5;const o=vn(x/220+900,z/220+900);
  if(o<.36)h-=(.36-o)*140;                                                         // oceans: continuous at the coast
  const land=Math.min(1,Math.max(0,(o-.36)/.12)),m=Math.min(1,Math.max(0,(vn(x/170+300,z/170-200)-.62)/.3));
  h+=m*m*(3-2*m)*50*land;                                                          // low rolling mountains, faded out near the sea
  return Math.max(60,Math.floor(h+SH));};
const isTree=(x,z,h)=>{const a=x&15,b=z&15;if(!(a>1&&a<14&&b>1&&b<14&&h>SEA+1&&h<SEA+26))return false;const bi=biome(x,z);return bi!=='desert'&&hash(x*1.7+9,z*2.3+4)>(bi==='forest'?.955:bi==='snow'?.99:.985);};
const chunks=new Map(),saved=new Map(),ck=(x,z)=>x+','+z;
function get(x,y,z){if(y<0)return 0;if(y>=H)return 0;const c=chunks.get(ck(x>>4,z>>4));return c?c.d[(y*CS+(z&15))*CS+(x&15)]:1;}
const solid=(x,y,z)=>{const b=get(x,y,z);return b!==0&&b!==WATER&&b!==DOORO;};
// ---- structures: villages (3x3 chunks: well in the middle, one house per chunk) and ruined towers
function flatAt(wx,wz,r,tol){const h=heightAt(wx,wz);for(const [a,b] of [[-r,-r],[r,-r],[-r,r],[r,r]])if(Math.abs(heightAt(wx+a,wz+b)-h)>tol)return false;return true;}
function village(cx,cz){const rx=Math.floor(cx/16),rz=Math.floor(cz/16);if(hash(rx*17.3,rz*29.7)<.35)return null;      // at most one village per 16x16 chunks
  const ccx=rx*16+3+(hash(rx*5.1,rz*7.3)*10|0),ccz=rz*16+3+(hash(rx*9.7,rz*3.1)*10|0);
  if(Math.abs(cx-ccx)>1||Math.abs(cz-ccz)>1)return null;
  const hc=heightAt(ccx*CS+8,ccz*CS+8);if(hc<=SEA+2||hc>SEA+14||!flatAt(ccx*CS+8,ccz*CS+8,20,12))return null;return{center:cx===ccx&&cz===ccz,hc};}
function ruinAt(cx,cz){if(hash(cx*13.1+7.7,cz*3.7+1.3)<.994||village(cx,cz))return 0;const h=heightAt(cx*CS+7,cz*CS+7);return(h>SEA+2&&h<SEA+16&&flatAt(cx*CS+7,cz*CS+7,6,3))?h:0;}
function flat(S,cx,cz,a,b,hc,fl){for(let lx=a;lx<=b;lx++)for(let lz=a;lz<=b;lz++){const h=heightAt(cx*CS+lx,cz*CS+lz);
  for(let y=h+1;y<hc;y++)S(lx,y,lz,DIRT);for(let y=hc+1;y<=Math.max(h,hc+10);y++)S(lx,y,lz,0);S(lx,hc,lz,fl);}}
function level(cx,cz,x0,x1,z0,z1){let m=0;for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)m=Math.max(m,heightAt(cx*CS+x,cz*CS+z));return m;}
function lowest(cx,cz,x0,x1,z0,z1){let m=1e9;for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)m=Math.min(m,heightAt(cx*CS+x,cz*CS+z));return m;}
// building base: only the footprint is built up (cobblestone) to the HIGHEST ground under it - never sunk into a hill, no big dirt cube
function found(S,cx,cz,x0,x1,z0,z1,hb,fl){for(let lx=x0;lx<=x1;lx++)for(let lz=z0;lz<=z1;lz++){const h=heightAt(cx*CS+lx,cz*CS+lz);
  for(let y=h+1;y<=hb;y++)S(lx,y,lz,fl);for(let y=hb+1;y<=hb+10;y++)S(lx,y,lz,0);}}
function houseSpec(cx,cz){const r=hash(cx*3.3+1,cz*5.7+2),r2=hash(cx*7.9+4,cz*2.1+9),r3=hash(cx*1.3+8,cz*8.9+3),T=[[7,7,0],[5,5,1],[9,5,1],[7,5,1]][(r*4)|0],w=T[0],d=T[1];
  return{w,d,roof:T[2],ox:Math.max(1,Math.min(15-w,((16-w)>>1)+((r2*3)|0)-1)),oz:Math.max(1,Math.min(15-d,((16-d)>>1)+((r3*3)|0)-1)),side:(r2*4)|0,wi:(r3*5)|0,ri:(((r+r2)*7)|0)%3};}
function houseBase(cx,cz){const h=houseSpec(cx,cz),x1=h.ox+h.w-1,z1=h.oz+h.d-1,hb=level(cx,cz,h.ox,x1,h.oz,z1);return{h,hb,ok:hb-lowest(cx,cz,h.ox,x1,h.oz,z1)<=5};}
function buildHouse(S,cx,cz,des,snow){const {h,hb,ok}=houseBase(cx,cz);if(!ok)return;       // too steep here: leave the plot empty
  const {ox,oz,w,d}=h,walls=des?[SANDSTONE,B.rsd,SANDSTONE]:snow?[B.spl,COBBLE,B.spl,SBRICK]:[PLANK,BRICKS,SBRICK,B.spl,B.bpl],roofs=des?[SANDSTONE,B.rsd,SANDSTONE]:[PLANK,B.spl,B.dpl];
  const wl=walls[h.wi%walls.length],rf=roofs[h.ri%roofs.length];found(S,cx,cz,ox,ox+w-1,oz,oz+d-1,hb,COBBLE);
  const dx=h.side===2?ox:h.side===3?ox+w-1:ox+(w>>1),dz=h.side===0?oz:h.side===1?oz+d-1:oz+(d>>1);
  for(let i=0;i<w;i++)for(let j=0;j<d;j++){const x=ox+i,z=oz+j,e=i==0||i==w-1||j==0||j==d-1,c=(i==0||i==w-1)&&(j==0||j==d-1);S(x,hb,z,e?COBBLE:PLANK);
    if(e)for(let y=1;y<=4;y++){let b=c?WOOD:wl;
      if(x==dx&&z==dz&&y<=2)b=DOORO;
      else if(y==2&&!c&&(((i==0||i==w-1)&&j==(d>>1))||((j==0||j==d-1)&&i==(w>>1))))b=0;
      S(x,hb+y,z,b);}}
  if(h.roof===0){for(let k=0;k<=((Math.min(w,d)-1)>>1);k++)for(let i=k;i<w-k;i++)for(let j=k;j<d-k;j++)S(ox+i,hb+5+k,oz+j,rf);}
  else if(w>=d){for(let k=0;k<=((d-1)>>1);k++)for(let i=0;i<w;i++)for(let j=k;j<d-k;j++)S(ox+i,hb+5+k,oz+j,rf);}
  else{for(let k=0;k<=((w-1)>>1);k++)for(let j=0;j<d;j++)for(let i=k;i<w-k;i++)S(ox+i,hb+5+k,oz+j,rf);}
  S(ox+1,hb+1,oz+d-2,TABLE);S(ox+w-2,hb+1,oz+d-2,BED);}
function buildWell(S,cx,cz){const hb=level(cx,cz,5,9,5,9);found(S,cx,cz,5,9,5,9,hb,COBBLE);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){const e=i%4==0||j%4==0,c=i%4==0&&j%4==0;S(5+i,hb,5+j,e?COBBLE:WATER);
    if(!e){S(5+i,hb-1,5+j,WATER);S(5+i,hb-2,5+j,WATER);}else for(let y=1;y<=(c?3:1);y++)S(5+i,hb+y,5+j,c?WOOD:COBBLE);
    S(5+i,hb+4,5+j,PLANK);}}
function structures(d,cx,cz){
  const S=(lx,y,lz,b)=>{if(lx>=0&&lx<CS&&lz>=0&&lz<CS&&y>=0&&y<H)d[(y*CS+lz)*CS+lx]=b;};
  mine(S,d,cx,cz);
  const des=biome(cx*CS+8,cz*CS+8)==='desert',v=village(cx,cz);
  if(v){const snow=biome(cx*CS+8,cz*CS+8)==='snow';if(v.center)buildWell(S,cx,cz);else buildHouse(S,cx,cz,des,snow);return;}
  const ft=featAt(cx,cz);if(ft){if(ft>0)buildTemple(S,cx,cz,ft);else buildIgloo(S,cx,cz,-ft);return;}
  const rh=ruinAt(cx,cz);
  if(rh){const hr=level(cx,cz,5,9,5,9);found(S,cx,cz,5,9,5,9,hr,COBBLE);
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){S(5+i,hr,5+j,COBBLE);if(!(i%4==0||j%4==0))continue;
      for(let y=1;y<=7;y++){if(j==0&&i==2&&y<=2)continue;if(hash(cx*31+i*7+y,cz*17+j*5)<.04+(y-1)*.07)continue;S(5+i,hr+y,5+j,(i%4==0&&j%4==0)?DBRICK:SBRICK);}}}}
function topOf(d){for(let y=H-1;y>0;y--){const o=y*CS*CS;for(let i=0;i<CS*CS;i++)if(d[o+i])return y+1;}return 1;}
function lat(cx,cz,n,cell,yn,k1,k2){const L=new Float32Array(n*n*yn);for(let iy=0;iy<yn;iy++)for(let iz=0;iz<n;iz++)for(let ix=0;ix<n;ix++)
  L[(iy*n+iz)*n+ix]=hash((cx*CS+ix*cell)*1.01+iy*cell*.73+k1,(cz*CS+iz*cell)*.97+iy*cell*1.31+k2);return L;}
function tri(L,n,cell,lx,lz,y){const fx=lx/cell,fz=lz/cell,fy=y/cell,ix=fx|0,iz=fz|0,iy=fy|0,tx=fx-ix,tz=fz-iz,ty=fy-iy,i0=(iy*n+iz)*n+ix,i1=i0+n*n;
  const a=L[i0]*(1-tx)+L[i0+1]*tx,b=L[i0+n]*(1-tx)+L[i0+n+1]*tx,c=L[i1]*(1-tx)+L[i1+1]*tx,d=L[i1+n]*(1-tx)+L[i1+n+1]*tx;
  return(a*(1-tz)+b*tz)*(1-ty)+(c*(1-tz)+d*tz)*ty;}
function featAt(cx,cz){if(village(cx,cz))return 0;const bi=biome(cx*CS+8,cz*CS+8),r=hash(cx*9.1+3.3,cz*6.7+5.1);
  if(bi!=='desert'&&bi!=='snow')return 0;if(r<(bi==='desert'?.94:.95))return 0;
  const h=heightAt(cx*CS+8,cz*CS+8);if(h<=SEA+2||h>=SEA+16||!flatAt(cx*CS+8,cz*CS+8,8,4))return 0;return bi==='desert'?h:-h;}
function buildTemple(S,cx,cz,h0){const hc=level(cx,cz,0,14,0,14);found(S,cx,cz,0,14,0,14,hc,SANDSTONE);
  for(let k=0;k<8;k++)for(let i=k;i<15-k;i++)for(let j=k;j<15-k;j++)S(i,hc+1+k,j,((i+j+k)%5==0)?B.rsd:SANDSTONE);
  for(let i=4;i<=10;i++)for(let j=4;j<=10;j++){for(let y=1;y<=5;y++)S(i,hc+y,j,0);S(i,hc,j,(i==7||j==7)?B['tBlue Terracotta']:SANDSTONE);}
  for(let j=0;j<=4;j++)for(let i=6;i<=8;i++)for(let y=1;y<=3;y++)S(i,hc+y,j,0);                       // entrance
  for(let i=6;i<=8;i++)for(let j=6;j<=8;j++)for(let y=hc-4;y<hc;y++)S(i,y,j,0);                      // hidden shaft under the hall
  for(let i=5;i<=9;i++)for(let j=5;j<=9;j++){for(let y=hc-7;y<=hc-5;y++)S(i,y,j,0);S(i,hc-8,j,SANDSTONE);}   // treasure room
  for(const [i,j] of [[5,5],[9,5],[5,9],[9,9]])S(i,hc-7,j,B.gbk);S(7,hc,7,B.rsd);}
function buildIgloo(S,cx,cz,h0){const hc=level(cx,cz,5,11,5,11);found(S,cx,cz,5,11,5,11,hc,SNOW);
  for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++)for(let dy=0;dy<=3;dy++){const d=Math.hypot(dx,dy,dz);if(d<=3.4&&d>2.4)S(8+dx,hc+1+dy,8+dz,SNOW);}
  for(let y=1;y<=2;y++)S(8,hc+y,5,0);S(7,hc+1,10,TABLE);S(9,hc+1,10,BED);}
// abandoned mineshafts: 3x3 corridors with wooden supports every 4 blocks, one vertical entrance shaft per network
function mine(S,d,cx,cz){const rx=Math.floor(cx/12),rz=Math.floor(cz/12);if(hash(rx*7.7+1,rz*3.3+2)<.5)return;
  const cx0=rx*12+((hash(rx*2.1+4,rz*5.3+1)*12)|0),cz0=rz*12+((hash(rx*8.3+2,rz*1.9+7)*12)|0),
    x0=cx0*CS+2+((hash(rx*6.1,rz*9.9)*12)|0),z0=cz0*CS+2+((hash(rx*3.9,rz*7.1)*12)|0),y0=84+((hash(rx*4.7+8,rz*6.1+3)*24)|0),bx=cx*CS,bz=cz*CS;
  const G=(lx,y,lz)=>d[(y*CS+lz)*CS+lx];
  const seg=(ax,lx,lz,t)=>{const sup=t%4===0;for(let o=-1;o<=1;o++){const X=ax?lx:lx+o,Z=ax?lz+o:lz;
    for(let y=0;y<3;y++)S(X,y0+y,Z,(sup&&o!==0&&y<2)?WOOD:(sup&&y===2)?PLANK:0);if(G(X,y0-1,Z)===0)S(X,y0-1,Z,PLANK);}};
  if(cz===cz0)for(let lx=0;lx<16;lx++)seg(true,lx,z0-bz,bx+lx);
  if(cx===cx0)for(let lz=0;lz<16;lz++)seg(false,x0-bx,lz,bz+lz);
  if(cx===cx0&&cz===cz0){const h=heightAt(x0,z0);if(h>SEA+2&&h>y0+6)for(let o=-1;o<=1;o++)for(let q=-1;q<=1;q++)for(let y=y0+3;y<=h+1;y++)S(x0-bx+o,y,z0-bz+q,0);}}
function voidDeath(){toast('You fell out of the world');if(SURV){hurtT=0;hurtP(999);}else{p.x=SP.x;p.y=SP.y;p.z=SP.z;p.vx=p.vy=p.vz=0;fallY=p.y;}}
function oreAt(x,y,z,deep){const r=hash(x*5.3+y*1.7+11,z*3.1+y*2.9+7);
  if(r<.0045&&y<190)return deep?B.dcoal:B.coal;
  if(r<.0075&&y<136)return deep?B.diron:B.iron;
  if(r<.0095&&y<160)return B.copp;
  if(r<.0105&&y<96)return B.gold;
  if(r<.0115&&y<80)return B.reds;
  if(r<.0123&&y<96)return B.lapi;
  if(r<.0128&&y<80)return deep?B.ddiam:B.diam;
  if(r<.0132&&y>SEA+30)return B.emer;
  const q=hash(Math.floor(x/7)*3.1+Math.floor(y/7)*5.7+31,Math.floor(z/7)*2.3+Math.floor(y/7)*1.3+17);
  if(!deep){if(q>.9)return B.gran;if(q<.05)return B.dior;if(hash(Math.floor(x/6)*1.9+Math.floor(y/6)*4.1+71,Math.floor(z/6)*2.9+Math.floor(y/6)*.7+5)>.93)return B.ande;}else if(q>.92)return B.tuff;
  return 0;}
function genChunk(cx,cz){const key=ck(cx,cz);let d=saved.get(key);
  if(!d){d=new Uint8Array(CS*H*CS);const LA=lat(cx,cz,3,8,27,11.3,5.7),LB=lat(cx,cz,3,8,27,3.1,17.9),LC=lat(cx,cz,2,16,14,7.7,13.3);
    for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
      const x=cx*CS+lx,z=cz*CS+lz,h=heightAt(x,z),bi=biome(x,z),dz=h<=SEA+1||bi==='desert';
      for(let y=0;y<=h;y++)d[(y*CS+lz)*CS+lx]=y===h?(dz?SAND:h>=SEA+60?SNOW:h>=SEA+26?STONE:bi==='snow'?SNOW:GRASS):(y>h-4?(dz?(y>h-3?SAND:SANDSTONE):(h>=SEA+26?STONE:DIRT)):((y===0||(y<5&&hash(x*7.1+y,z*9.3+y)<(5-y)*.22))?BEDROCK:(y<64||(y<72&&hash(x*3+y,z*5+y)<.5))?DEEPSLATE:STONE));
      if(h>SEA+2){const yt=Math.min(h-1,200);
        for(let y=10;y<=yt;y++){const i=(y*CS+lz)*CS+lx,b0=d[i];if(!b0||b0===WATER||b0===BEDROCK)continue;
          if((Math.abs(tri(LA,3,8,lx,lz,y)-.5)<.065&&Math.abs(tri(LB,3,8,lx,lz,y)-.5)<.065)||(y<yt-6&&tri(LC,2,16,lx,lz,y)>.92))d[i]=0;}   // tunnels + big caverns
        const rv=Math.abs(vn(x/45+700,z/45+700)-.5),rw=.014*Math.max(0,(vn(x/260+50,z/260+90)-.64)/.36);
        if(rv<rw)for(let y=Math.max(70,h-45);y<=h;y++)if(rv<rw*(1-(h-y)/45)){const i=(y*CS+lz)*CS+lx;if(d[i]!==BEDROCK)d[i]=0;}}   // ravines open to the sky
      for(let y=5;y<h-4;y++){const i=(y*CS+lz)*CS+lx,b=d[i];if(b!==STONE&&b!==DEEPSLATE)continue;const o=oreAt(x,y,z,b===DEEPSLATE);if(o)d[i]=o;}
      if(h<SEA){const q=vn(x/6,z/6);if(q>.72)d[(h*CS+lz)*CS+lx]=B.grav;else if(q<.2)d[(h*CS+lz)*CS+lx]=B.clay;}
      for(let y=h+1;y<=SEA;y++)d[(y*CS+lz)*CS+lx]=WATER;
      if(isTree(x,z,h)){const th=4+((hash(x,z+5)*2)|0);
        for(let dy=th-2;dy<=th+1;dy++){const r=dy>=th?1:2;
          for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(r==2&&Math.abs(a)==2&&Math.abs(b)==2)continue;
            const i=((h+1+dy)*CS+lz+b)*CS+lx+a;if(!d[i])d[i]=LEAVES;}}
        for(let dy=1;dy<=th;dy++)d[((h+dy)*CS+lz)*CS+lx]=WOOD;}
    }}
  if(!saved.has(key))structures(d,cx,cz);chunks.set(key,{cx,cz,d,top:topOf(d),sec:new Array(NS).fill(null),hmin:colMin(cx,cz),dirty:false});}

// ---- meshing
const FACES=[
 {d:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],s:.8,t:2},{d:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],s:.8,t:2},
 {d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],s:1,t:0},{d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],s:.5,t:1},
 {d:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],s:.9,t:2},{d:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],s:.9,t:2}];
const UV=[[0,0],[1,0],[1,1],[0,1]],mat=new THREE.MeshBasicMaterial({map:tex,vertexColors:true});
const scene=new THREE.Scene();scene.background=new THREE.Color(0x87ceeb);scene.fog=new THREE.Fog(0x87ceeb,CS*RD*.45,CS*RD-6);
const wmat=new THREE.MeshBasicMaterial({map:tex,vertexColors:true,transparent:true,opacity:.72,depthWrite:false});
const NS=H/16,EMPTY=0,VR=3,OPQ=new Uint8Array(256).fill(1);OPQ[0]=0;OPQ[WATER]=0;OPQ[DOORO]=0;
const AOF=[.45,.65,.82,1];let buried=false;
const colMin=(cx,cz)=>{let m=1e9;for(let a=0;a<16;a+=5)for(let b=0;b<16;b+=5)m=Math.min(m,heightAt(cx*CS+a,cz*CS+b));return m;};
function clearSec(c,sy){const g=c.sec[sy];if(g){scene.remove(g);g.children.forEach(m=>m.geometry.dispose());}c.sec[sy]=null;}
function clearChunk(c){for(let sy=0;sy<NS;sy++)clearSec(c,sy);}
function buildSec(c,sy){
  const y0=sy*16,y1=Math.min(y0+16,c.top);clearSec(c,sy);if(y0>=c.top){c.sec[sy]=EMPTY;return;}
  const x0=c.cx*CS,z0=c.cz*CS,A={P:[],U:[],C:[],I:[]},W={P:[],U:[],C:[],I:[]},d=c.d,AO=VS.ao;
  const g=(x,y,z)=>(x>=x0&&x<x0+CS&&z>=z0&&z<z0+CS&&y>=0&&y<H)?d[(y*CS+z-z0)*CS+x-x0]:get(x,y,z);
  for(let y=y0;y<y1;y++)for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const i=(y*CS+lz)*CS+lx,b=d[i];if(!b)continue;
    if(lx>0&&lx<15&&lz>0&&lz<15&&y>0&&y<H-1&&OPQ[d[i+1]]&&OPQ[d[i-1]]&&OPQ[d[i+CS]]&&OPQ[d[i-CS]]&&OPQ[d[i+256]]&&OPQ[d[i-256]])continue;   // buried block: no faces
    const x=x0+lx,z=z0+lz,T=b===WATER?W:A;
    if(b===DOORO){const t=BT[b][2],tc=(t%16)*64,tr=(t>>4)*64,a0=(tc+16.3)/1024,a1=(tc+47.7)/1024,w1=1-(tr+16.3)/512,w0=1-(tr+47.7)/512;   // open door = thin panel at the hinge side
      for(const f of FACES){const n=A.P.length/3;for(let k=0;k<4;k++){A.P.push(x+(f.c[k][0]?.2:0),y+f.c[k][1],z+f.c[k][2]);A.U.push(UV[k][0]?a1:a0,UV[k][1]?w1:w0);A.C.push(f.s,f.s,f.s);}A.I.push(n,n+1,n+2,n,n+2,n+3);}continue;}
    for(const f of FACES){const nb=g(x+f.d[0],y+f.d[1],z+f.d[2]);if(b===WATER?nb!==0:OPQ[nb])continue;
      const t=BT[b][f.t],tc=(t%16)*64,tr=(t>>4)*64,u0=(tc+16.3)/1024,u1=(tc+47.7)/1024,v1=1-(tr+16.3)/512,v0=1-(tr+47.7)/512,n=T.P.length/3,sh=[1,1,1,1];
      if(AO&&b!==WATER){const ax=f.d[0]?0:f.d[1]?1:2,t1=(ax+1)%3,t2=(ax+2)%3,bx=x+f.d[0],by=y+f.d[1],bz=z+f.d[2];
        for(let k=0;k<4;k++){const c0=f.c[k],o1=[0,0,0],o2=[0,0,0];o1[t1]=c0[t1]?1:-1;o2[t2]=c0[t2]?1:-1;
          const a=OPQ[g(bx+o1[0],by+o1[1],bz+o1[2])],e=OPQ[g(bx+o2[0],by+o2[1],bz+o2[2])],h=OPQ[g(bx+o1[0]+o2[0],by+o1[1]+o2[1],bz+o1[2]+o2[2])];
          sh[k]=AOF[(a&&e)?0:3-(a+e+h)];}}
      for(let k=0;k<4;k++){T.P.push(x+f.c[k][0],y+f.c[k][1],z+f.c[k][2]);T.U.push(UV[k][0]?u1:u0,UV[k][1]?v1:v0);const v=f.s*sh[k];T.C.push(v,v,v);}
      if(sh[0]+sh[2]<sh[1]+sh[3])T.I.push(n+1,n+2,n+3,n+1,n+3,n);else T.I.push(n,n+1,n+2,n,n+2,n+3);}}
  const grp=new THREE.Group();
  for(const [T,m] of [[A,mat],[W,wmat]]){if(!T.I.length)continue;const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(T.P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(T.U,2));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(T.C,3));geo.setIndex(T.I);grp.add(new THREE.Mesh(geo,m));}
  if(grp.children.length){scene.add(grp);c.sec[sy]=grp;}else c.sec[sy]=EMPTY;}
function remeshBox(x0,y0,z0,x1,y1,z1){const f=Math.floor,ax=f(x0-1)>>4,bx=f(x1+1)>>4,az=f(z0-1)>>4,bz=f(z1+1)>>4,sa=Math.max(0,f(y0-1)>>4),sb=Math.min(NS-1,f(y1+1)>>4);
  for(let cx=ax;cx<=bx;cx++)for(let cz=az;cz<=bz;cz++){const c=chunks.get(ck(cx,cz));if(!c)continue;for(let sy=sa;sy<=sb;sy++)buildSec(c,sy);}}
function setBlock(x,y,z,b){const c=chunks.get(ck(x>>4,z>>4));c.d[(y*CS+(z&15))*CS+(x&15)]=b;c.dirty=true;if(y+1>c.top)c.top=y+1;remeshBox(x,y,z,x,y,z);}
const OFFS=[];let OFFR=0;
function buildOffs(){OFFS.length=0;OFFR=RD;for(let a=-RD-1;a<=RD+1;a++)for(let b=-RD-1;b<=RD+1;b++)if(a*a+b*b<=(RD+1)*(RD+1))OFFS.push([a,b]);OFFS.sort((u,v)=>u[0]*u[0]+u[1]*u[1]-v[0]*v[0]-v[1]*v[1]);}
buildOffs();
const hasN=c=>[[1,0],[-1,0],[0,1],[0,-1]].every(e=>chunks.has(ck(c.cx+e[0],c.cz+e[1])));
// which sections are worth building: the vertical window around the player (so digging down loads ahead of you) + the visible terrain band
function wantSec(c,sy,m){const ps=Math.floor(p.y)>>4;if(Math.abs(sy-ps)<=VR+(m||0))return true;
  if(buried&&Math.max(Math.abs(c.cx-(Math.floor(p.x)>>4)),Math.abs(c.cz-(Math.floor(p.z)>>4)))>1)return false;   // deep underground: the surface is not visible
  return sy>=((c.hmin-48)>>4);}
function secScore(c,sy){const wx=c.cx*16+8-p.x,wy=sy*16+8-(p.y+1.6),wz=c.cz*16+8-p.z,dd=Math.hypot(wx,wy,wz)||1,dot=(wx*dirV.x+wy*dirV.y+wz*dirV.z)/dd;
  return dd/16+(dd<40?-6:0)+(dot<.15?6:0)+(dot<-.5?4:0);}       // near first, then what you are looking at, behind you last
let ucTick=0;
function updateChunks(){
  if(OFFR!==RD)buildOffs();
  const t0=performance.now(),pcx=Math.floor(p.x)>>4,pcz=Math.floor(p.z)>>4;buried=p.y<heightAt(Math.floor(p.x),Math.floor(p.z))-24;
  // phase 1: terrain data, nearest + in view first (about 3 ms per frame at most)
  for(let g=0;g<2&&performance.now()-t0<3;g++){let best=null,bs=1e9;
    for(const [a,b] of OFFS){if(chunks.has(ck(pcx+a,pcz+b)))continue;const wx=(pcx+a)*16+8-p.x,wz=(pcz+b)*16+8-p.z,dd=Math.hypot(wx,wz)||1,sc=dd/16+((wx*dirV.x+wz*dirV.z)/dd<.15&&dd>40?6:0);if(sc<bs){bs=sc;best=[a,b];}}
    if(!best)break;genChunk(pcx+best[0],pcz+best[1]);}
  // phase 2: meshes, a few sections per frame inside a time budget
  for(let cnt=0;cnt<6&&performance.now()-t0<7;cnt++){let bc=null,bsy=0,s0=1e9;
    for(const [a,b] of OFFS){if(a*a+b*b>RD*RD)continue;const c=chunks.get(ck(pcx+a,pcz+b));if(!c||!hasN(c))continue;
      for(let sy=0;sy<NS;sy++){if(c.sec[sy]!==null)continue;if(!wantSec(c,sy))continue;const sc=secScore(c,sy);if(sc<s0){s0=sc;bc=c;bsy=sy;}}}
    if(!bc)break;buildSec(bc,bsy);}
  for(const [k,c] of chunks)if(Math.max(Math.abs(c.cx-pcx),Math.abs(c.cz-pcz))>RD+2){if(c.dirty)saved.set(k,c.d);clearChunk(c);chunks.delete(k);}
  if(++ucTick%45===0)for(const c of chunks.values())for(let sy=0;sy<NS;sy++)if(c.sec[sy]&&!wantSec(c,sy,2))clearSec(c,sy);   // free sections you moved away from
}

// ---- renderer, cameras, lights
const renderer=new THREE.WebGLRenderer({antialias:!!VS.aa});renderer.autoClear=false;
renderer.setPixelRatio(Math.min(devicePixelRatio,2)*VS.scale);$('game').appendChild(renderer.domElement);
tex.anisotropy=Math.min(VS.aniso,renderer.capabilities.getMaxAnisotropy());const cv=renderer.domElement,camera=new THREE.PerspectiveCamera(75,1,.1,220),handCam=new THREE.PerspectiveCamera(70,1,.01,10);
camera.rotation.order='YXZ';
const amb=new THREE.AmbientLight(0xffffff,.9),sunL=new THREE.DirectionalLight(0xffffff,.7);scene.add(amb,sunL);
const handScene=new THREE.Scene();handScene.add(new THREE.AmbientLight(0xffffff,.75));const hl=new THREE.DirectionalLight(0xffffff,.6);hl.position.set(1,2,1);handScene.add(hl);
const sun=new THREE.Mesh(new THREE.PlaneGeometry(22,22),new THREE.MeshBasicMaterial({color:0xfff2a0,fog:false,depthWrite:false}));
const moon=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshBasicMaterial({color:0xdde6ff,fog:false,depthWrite:false}));scene.add(sun,moon);
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=handCam.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();handCam.updateProjectionMatrix();}
addEventListener('resize',resize);resize();

// ---- clouds: one big scrolling layer that follows the player (own pixel texture)
const cloudTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.92)';
  for(let i=0;i<90;i++){const x=(Math.random()*64)|0,y=(Math.random()*64)|0,w=3+((Math.random()*8)|0),h=2+((Math.random()*4)|0);g.fillRect(x,y,w,h);g.fillRect((x+w)%64,y,2,h);}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.repeat.set(3,3);return t;})();
const cloudMat=new THREE.MeshBasicMaterial({map:cloudTex,transparent:true,opacity:.85,fog:false,depthWrite:false,side:THREE.DoubleSide}),cloud=new THREE.Mesh(new THREE.PlaneGeometry(1536,1536),cloudMat);
const RAINC=new THREE.Color(.45,.5,.56);
cloud.rotation.x=-Math.PI/2;cloud.position.y=SEA+80;cloud.visible=!!VS.clouds;scene.add(cloud);
// ---- day-night
const SKYD=new THREE.Color(0x87ceeb),SKYN=new THREE.Color(0x070b1f),DUSK=new THREE.Color(0xff8a4c);let dayT=.3,underwater=false,daylight=1,wetNow=false,air=10,airT=0,swimming=false,lastW=0,swimOff=0;
function updSky(dt){
  dayT=(dayT+dt/300)%1;const a=(dayT-.25)*Math.PI*2,sh=Math.sin(a),d=Math.min(1,Math.max(.12,sh*1.6+.5));daylight=d;
  const col=SKYN.clone().lerp(SKYD,(d-.12)/.88).lerp(DUSK,Math.max(0,1-Math.abs(sh)*4)*.5);col.multiplyScalar(1-.35*WX.rain).lerp(RAINC,.4*WX.rain*d);
  scene.background.copy(col);scene.fog.color.copy(col);if(underwater){scene.fog.color.setRGB(.1*d,.3*d,.6*d);scene.background.copy(scene.fog.color);}{const kk=((.2+.8*d)+(1-(.2+.8*d))*VS.bright/100*.6)*(1-.3*WX.rain);mat.color.setScalar(kk);wmat.color.setScalar(kk);cloudMat.color.setScalar(.3+.7*d);}amb.intensity=.25+.65*d;sunL.intensity=.7*d;
  sunL.position.set(Math.cos(a),Math.max(sh,.1),.3);
  sun.position.set(Math.cos(a)*140,sh*140,30).add(camera.position);moon.position.set(-Math.cos(a)*140,-sh*140,-30).add(camera.position);
  sun.lookAt(camera.position);moon.lookAt(camera.position);
  cloud.visible=!!VS.clouds&&!underwater;cloud.position.set(camera.position.x,SEA+80,camera.position.z);cloudTex.offset.set((camera.position.x+clk*2)/512,-camera.position.z/512);
  const hr=dayT*24;$('clock').textContent=String(hr|0).padStart(2,'0')+':'+String((hr%1)*60|0).padStart(2,'0');}

// ---- physics (player + mobs share it)
function hit(e){for(let x=Math.floor(e.x-e.w);x<=Math.floor(e.x+e.w);x++)for(let y=Math.floor(e.y);y<=Math.floor(e.y+e.h-.01);y++)
  for(let z=Math.floor(e.z-e.w);z<=Math.floor(e.z+e.w);z++)if(solid(x,y,z))return true;return false;}
function mv(e,ax,d){e[ax]+=d;if(hit(e)){e[ax]-=d;if(ax==='y'&&d<0)e.og=true;e['v'+ax]=0;}else if(ax==='y'&&d<0)e.og=false;}

// ---- safe spawn: grass, flat-ish, no trees nearby
function findSpawn(){
  for(let r=0;r<400;r+=3)for(let a=0;a<(r?8:1);a++){
    const x=Math.round(Math.cos(a*.785)*r),z=Math.round(Math.sin(a*.785)*r);let ok=heightAt(x,z)>SEA+1&&!village(x>>4,z>>4)&&!ruinAt(x>>4,z>>4)&&!featAt(x>>4,z>>4);
    for(let i=-3;i<=3&&ok;i++)for(let j=-3;j<=3;j++){const h=heightAt(x+i,z+j);if(h<=SEA+1||isTree(x+i,z+j,h)){ok=false;break;}}
    if(ok)return{x:x+.5,y:heightAt(x,z)+1.01,z:z+.5};}
  return{x:.5,y:heightAt(0,0)+2,z:.5};}
const SP=findSpawn(),p={x:SP.x,y:SP.y,z:SP.z,vx:0,vy:0,vz:0,w:.3,h:1.8,og:false};
{const pc=p.x>>4,pz=p.z>>4;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)genChunk(pc+a,pz+b);
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const c=chunks.get(ck(pc+a,pz+b));for(let sy=0;sy<NS;sy++)if(wantSec(c,sy))buildSec(c,sy);}
 while(hit(p))p.y+=1;}

// ---- weather: rain 1-3 min every few minutes; snow in cold biomes, no precipitation in deserts; darker sky, shorter fog, zombies do not burn in rain
const WX={rain:0,target:0,t:50+Math.random()*80},RN=700,rdx=new Float32Array(RN),rdy=new Float32Array(RN),rdz=new Float32Array(RN),rdg=new Float32Array(RN),rpos=new Float32Array(RN*6);
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rpos,3));
const rainMat=new THREE.LineBasicMaterial({color:0xaec6ff,transparent:true,opacity:.55,fog:false,depthWrite:false}),rainObj=new THREE.LineSegments(rainGeo,rainMat);rainObj.frustumCulled=false;rainObj.visible=false;scene.add(rainObj);
function respawnDrop(i){rdx[i]=p.x+(Math.random()-.5)*30;rdz[i]=p.z+(Math.random()-.5)*30;rdy[i]=p.y+2+Math.random()*18;rdg[i]=heightAt(Math.floor(rdx[i]),Math.floor(rdz[i]))+1;}
for(let i=0;i<RN;i++)respawnDrop(i);
function weatherStep(dt){
  WX.t-=dt;if(WX.t<=0){WX.target=WX.target?0:1;WX.t=WX.target?60+Math.random()*120:120+Math.random()*240;}
  WX.rain+=(WX.target-WX.rain)*Math.min(1,dt*.25);if(Math.abs(WX.target-WX.rain)<.01)WX.rain=WX.target;
  const bi=biome(Math.floor(p.x),Math.floor(p.z)),kind=bi==='desert'?0:bi==='snow'?2:1,amt=WX.rain*(kind?1:0);
  $('wx').textContent=WX.rain<.05?'Clear':kind===0?'Dry (desert)':kind===2?'Snow':'Rain';
  rainObj.visible=amt>.02&&!underwater&&!buried&&!covered(p);if(!rainObj.visible)return;
  rainMat.color.setHex(kind===2?0xffffff:0xaec6ff);rainMat.opacity=kind===2?.9:.55;
  const n=Math.floor(RN*amt),sp=kind===2?3.5:20,len=kind===2?.14:.7;
  for(let i=0;i<RN;i++){const o=i*6;
    if(i>=n){rpos[o]=rpos[o+3]=p.x;rpos[o+1]=rpos[o+4]=-100;rpos[o+2]=rpos[o+5]=p.z;continue;}
    rdy[i]-=sp*dt;if(kind===2)rdx[i]+=Math.sin(rdy[i]*1.7+i)*dt*.6;
    if(rdy[i]<rdg[i]||Math.abs(rdx[i]-p.x)>16||Math.abs(rdz[i]-p.z)>16||rdy[i]>p.y+30)respawnDrop(i);
    rpos[o]=rdx[i];rpos[o+1]=rdy[i];rpos[o+2]=rdz[i];rpos[o+3]=rdx[i]+(kind===2?0:.04);rpos[o+4]=rdy[i]+len;rpos[o+5]=rdz[i]+(kind===2?0:.02);}
  rainGeo.attributes.position.needsUpdate=true;}
// ---- hands: arm pivots at the shoulder (below screen) so it never detaches; offhand shows only the item
function mkHand(arm){const g=new THREE.Group();let a=null;
  if(arm){a=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,1),new THREE.MeshLambertMaterial({color:0xc98c5c}));a.position.z=-.5;g.add(a);}
  g.userData={id:-1,m:null,a};handScene.add(g);return g;}
const HR=mkHand(true),HL=mkHand(false);
function setHeld(g,id){const u=g.userData,key=(id===118&&g===HR)?'118:'+bow.st:id;if(u.id===key)return;u.id=key;if(u.m)g.remove(u.m);u.m=null;
  if(u.a)u.a.visible=!id;
  if(id){const left=g===HL;let m;
    if(id>=100){m=itemMesh(key);const L=left?-1:1,long=id===100||id===117||(id>=120&&id<145);m.scale.x=L;m.rotation.order='YXZ';
      if(id===118){m.position.set(0,.05,-.62);m.rotation.set(-.1,-L*Math.PI/2,L*Math.PI/4);}
      else if(long){m.position.set(-L*.08,.1,-.75);m.rotation.set(-.95,L*.35,L*Math.PI/4);}
      else{m.position.set(0,.2,-.7);m.rotation.set(-.3,L*.6,-L*.15);}}
    else{m=blockMesh(id,.36);m.position.set(0,.12,-.78);m.rotation.y=left?-.6:.6;}
    g.add(m);u.m=m;}}
let swT=-1,eq=1;const swing=()=>{if(swT<0)swT=0;};
function animHands(dt,moving,clk){
  const bob=moving&&p.og&&!fly?Math.sin(clk*9)*.012:0;eq=Math.min(1,eq+dt*5);let s=0;
  if(swT>=0){swT+=dt*4;if(swT>=1)swT=-1;else s=Math.sin(swT*Math.PI);}
  const sw=swimming?Math.sin(clk*7):0,sy=swimming?.25:0,bw=bow.on?Math.min(1,bow.t):0;HR.position.set(.55-(swimming?.1:0)-bw*.3,-.9+bob-(1-eq)*.5+sy,-.3);HR.rotation.set(.2+s*.6+sw*.6,-.1-s*.35-(swimming?.3:0)-bw*.5,-s*.15);
  HL.position.set(-.55+(swimming?.1:0),-.9+bob-(1-eq)*.5+sy,-.3);HL.rotation.set(.2-sw*.6,.1+(swimming?.3:0),0);}
// ---- third-person body
const PL=(()=>{const g=new THREE.Group(),bx=(w,h,d,c,x,y,z,pv)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d).translate(0,pv?-h/2:0,0),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m;};
  bx(.5,.75,.25,0x2fa7a0,0,1.125,0);bx(.5,.5,.5,0xc98c5c,0,1.75,0);bx(.52,.16,.52,0x4a2a5e,0,1.97,0);bx(.1,.08,.02,0x222222,-.12,1.78,-.26);bx(.1,.08,.02,0x222222,.12,1.78,-.26);
  const o={g,armR:bx(.25,.75,.25,0xc98c5c,.375,1.5,0,1),armL:bx(.25,.75,.25,0xc98c5c,-.375,1.5,0,1),legR:bx(.25,.75,.25,0x3a4fa0,.125,.75,0,1),legL:bx(.25,.75,.25,0x3a4fa0,-.125,.75,0,1)};
  g.visible=false;scene.add(g);return o;})();
function updPlayer(clk,moving){PL.g.visible=cam>0;if(!cam)return;
  PL.g.rotation.order='YXZ';PL.g.rotation.y=yaw;
  if(swimming){PL.g.rotation.x=-Math.PI/2+pitch*.8;const c=new THREE.Vector3(0,1,0).applyEuler(PL.g.rotation);PL.g.position.set(p.x,p.y+.3,p.z).sub(c);
    const t=clk*6;PL.armR.rotation.x=Math.PI*(.5+.5*Math.sin(t));PL.armL.rotation.x=Math.PI*(.5-.5*Math.sin(t));
    PL.legR.rotation.x=Math.sin(t*1.6)*.4;PL.legL.rotation.x=-Math.sin(t*1.6)*.4;return;}
  PL.g.rotation.x=0;PL.g.position.set(p.x,p.y,p.z);
  const a=moving?Math.sin(clk*8)*.7:0;PL.legR.rotation.x=a;PL.legL.rotation.x=-a;PL.armL.rotation.x=a;PL.armR.rotation.x=swT>=0?-1.6*Math.sin(swT*Math.PI):-a;}

// ---- inventory: 0-8 hotbar, 36 offhand (no backpack: storage is for chests); survival uses stack counts
const slots=new Array(52).fill(0),cnt=new Array(52).fill(0);if(!SURV)[1,2,3,4,5,6,7].forEach((b,i)=>{slots[i]=b;cnt[i]=64;});
let sel=0,fly=false,inv=false,cursor=0,curN=0,cam=0;const ALL=[1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,100,101,102,103,104,105,106,107];
function icon(id,held){const i=document.createElement('i');if(id>=100){const cv=itemCanvas(id===118?'118:'+(held?bow.st:0):id);cv.u=cv.u||cv.toDataURL();i.style.backgroundImage=`url(${cv.u})`;i.style.backgroundSize='32px 32px';return i;}i.style.backgroundImage=`url(${atlasURL})`;i.style.backgroundSize='512px 256px';i.style.backgroundPosition=`-${(BT[id][2]%16)*32}px -${(BT[id][2]>>4)*32}px`;return i;}
const cur=document.createElement('div');cur.id='cursor';document.body.appendChild(cur);
addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';});
const nTag=n=>{const e=document.createElement('span');e.className='n';e.textContent=n;return e;};
function refresh(){updCraft();
  document.querySelectorAll('.slot[data-i]').forEach(el=>{const i=+el.dataset.i;if(i<0)return;el.innerHTML='';
    if(slots[i]){el.appendChild(icon(slots[i],el.dataset.hb==='1'&&i===sel));if(cnt[i]>1)el.appendChild(nTag(cnt[i]));}
    el.classList.toggle('on',el.dataset.hb==='1'&&i===sel);});
  cur.innerHTML='';if(cursor){cur.appendChild(icon(cursor));if(curN>1)cur.appendChild(nTag(curN));}
  setHeld(HR,slots[sel]);setHeld(HL,slots[36]);}
function addItem(id,n){if(id===5||id===B.slog||id===B.blog)adv('wood');if(id===112)adv('iron');if(id===114)adv('diamond');if(!SURV)return 0;
  for(let j=0;j<9&&n>0;j++)if(slots[j]===id&&cnt[j]<64){const t=Math.min(64-cnt[j],n);cnt[j]+=t;n-=t;}
  for(let j=0;j<9&&n>0;j++)if(!slots[j]){slots[j]=id;const t=Math.min(64,n);cnt[j]=t;n-=t;}
  refresh();return n;}
// ---- crafting (shaped recipes, matched anywhere in the grid)
const R0=[[['W'],{W:5},7,4],[['P','P'],{P:7},100,4],[['PP','PP'],{P:7},17,1],[['P P','PPP'],{P:7},107,1],[['LLL','PPP'],{L:18,P:7},16,1],
 [[' SL','S L',' SL'],{S:100,L:115},118,1],[['F','S'],{F:116,S:100},117,4],
 [['PP','PP','PP'],{P:7},97,3],[['CC','CC'],{C:9},12,4],[['AA','AA'],{A:4},13,1],[['III','III','III'],{I:112},B.ibk,1],[['GGG','GGG','GGG'],{G:113},B.gbk,1],[['DDD','DDD','DDD'],{D:114},B.dbk,1]],RC=[];
const MATK=[7,9,113,112,114],MATCH=['P','C','G','I','D'],TOOLP=[['X','S','S'],['XX',' S',' S'],['XX','XS',' S'],['XXX',' S ',' S '],['X','X','S']];
for(let t=0;t<5;t++)for(let m=0;m<5;m++)R0.push([TOOLP[t].map(r=>r.replace(/X/g,MATCH[m])),{[MATCH[m]]:MATK[m],S:100},120+t*5+m,1]);
for(const [pt,k,id,n] of R0)RC.push([pt,k,id,n],[pt.map(r=>[...r].reverse().join('')),k,id,n]);
function matchCraft(g){let r0=99,r1=-1,c0=99,c1=-1;g.forEach((row,r)=>row.forEach((v,c)=>{if(v){r0=Math.min(r0,r);r1=Math.max(r1,r);c0=Math.min(c0,c);c1=Math.max(c1,c);}}));
  if(r1<0)return null;const h=r1-r0+1,w=c1-c0+1;
  for(const [pt,k,id,n] of RC){if(pt.length!==h||pt[0].length!==w)continue;let ok=true;
    for(let r=0;r<h&&ok;r++)for(let c=0;c<w;c++){const ch=pt[r][c];if(g[r0+r][c0+c]!==(ch===' '?0:k[ch])){ok=false;break;}}
    if(ok)return{id,n};}
  return null;}
function updCraft(){for(const [base,n,out] of [[37,2,41],[42,3,51]]){const g=[];for(let r=0;r<n;r++){g.push([]);for(let c=0;c<n;c++)g[r].push(slots[base+r*n+c]);}
  const m=matchCraft(g);slots[out]=m?m.id:0;cnt[out]=m?m.n:0;}}
function takeOut(o){const r=slots[o];if(!r)return;if(!cursor)curN=0;if(cursor&&(cursor!==r||curN+cnt[o]>64))return;
  const base=o===41?37:42,n=o===41?4:9;cursor=r;curN+=cnt[o];stats.crafted++;if(r===17)adv('table');{const ti=toolOf(r);if(ti&&ti.type===3)adv('pick');}
  for(let k=0;k<n;k++){const j=base+k;if(slots[j]&&--cnt[j]<=0){slots[j]=0;cnt[j]=0;}}}
function retGrid(){for(const j of [37,38,39,40,42,43,44,45,46,47,48,49,50]){if(!slots[j])continue;const left=SURV?addItem(slots[j],cnt[j]):0;if(left>0)cnt[j]=left;else{slots[j]=0;cnt[j]=0;}}}
const SPDM=[2,4,12,6,8],TIER=[0,1,0,2,3],NEED={},SHOVB=new Set([1,2,4,14,B.grav,B.clay,B.rsand]),HOEB=new Set([6]);
[B.iron,B.diron,B.lapi,B.copp,B.cbk].forEach(i=>NEED[i]=1);[B.gold,B.reds,B.diam,B.ddiam,B.emer,B.ibk,B.gbk,B.dbk].forEach(i=>NEED[i]=2);NEED[B.obsi]=3;
function toolOf(t){return(t>=120&&t<145)?{type:((t-120)/5)|0,mat:(t-120)%5}:null;}
function pickOk(b){const ti=toolOf(slots[sel]);return !!ti&&ti.type===3&&TIER[ti.mat]>=(NEED[b]||0);}
function toolMul(b){const ti=toolOf(slots[sel]),w=AXEB.has(b)?2:SHOVB.has(b)?0:HOEB.has(b)?1:-1;
  if(PICKB.has(b))return pickOk(b)?SPDM[ti.mat]:.4;return(ti&&ti.type===w)?SPDM[ti.mat]:1;}
function atkOf(id){const ti=toolOf(id);if(!ti)return 2;return[[2,3,2,3,4],[1,1,1,1,1],[3,4,3,5,6],[2,3,2,4,5],[4,5,4,6,7]][ti.type][ti.mat];}
function dropFor(b){if(PICKB.has(b)&&!pickOk(b))return 0;
  if(b===B.coal||b===B.dcoal)return 111;if(b===B.iron||b===B.diron)return 112;if(b===B.gold)return 113;if(b===B.diam||b===B.ddiam)return 114;
  if(b===B.grav)return Math.random()<.12?116:b;return b in DROP?DROP[b]:b;}
const toast=t=>{const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,2200);};
let FOV=75,SENS=.0022,lpx=p.x,lpz=p.z;
const stats={mined:0,placed:0,kills:0,deaths:0,arrows:0,crafted:0,dist:0},got={};
const ADV=[['wood','First Timber','Collect a log'],['table','Workbench','Craft a crafting table'],['pick','Pickaxe Time','Craft any pickaxe'],['iron','Iron Age','Get an iron ingot'],['diamond','Diamonds!','Get a diamond'],
  ['sleep','Sweet Dreams','Sleep in a bed'],['hunt','Monster Hunter','Defeat a hostile mob'],['bow','Sharpshooter','Shoot an arrow'],['boat','Seafarer','Ride a boat'],['deep','Deep Diver','Reach depth -50']];
function adv(k){if(got[k])return;got[k]=1;const a=ADV.find(x=>x[0]===k);if(a)toast('Advancement made: '+a[1]);}
const VOP=[['rd','Render Distance',[2,3,4,6,8,10,12,16],v=>v+' chunks'],['scale','Render Scale',[.5,.75,1,1.25,1.5,2],v=>Math.round(v*100)+'%'],['bright','Brightness',[0,25,50,75,100],v=>v+'%'],
  ['ao','Smooth Lighting',[0,1],v=>v?'ON':'OFF'],['aa','Anti-aliasing',[0,1],v=>(v?'ON':'OFF')+' (next world load)'],['aniso','Anisotropic Filtering',[1,2,4,8,16],v=>v+'x'],
  ['clouds','Clouds',[0,1],v=>v?'ON':'OFF'],['part','Particles',[0,1,2],v=>['Off','Minimal','All'][v]],['bob','View Bobbing',[0,1],v=>v?'ON':'OFF']];
function saveVS(){try{localStorage.setItem('fc_video',JSON.stringify(VS));localStorage.setItem('fc_rd',VS.rd);}catch(e){}}
function applyVS(k){if(k==='rd')RD=VS.rd;
  if(k==='scale'){renderer.setPixelRatio(Math.min(devicePixelRatio,2)*VS.scale);resize();}
  if(k==='aniso'){tex.anisotropy=Math.min(VS.aniso,renderer.capabilities.getMaxAnisotropy());tex.needsUpdate=true;}
  if(k==='ao')for(const c of chunks.values())for(let sy=0;sy<NS;sy++)if(c.sec[sy])clearSec(c,sy);
  if(k==='clouds')cloud.visible=!!VS.clouds;}
const KEYS=[['Move','W A S D'],['Jump / swim up','Space'],['Sprint','Ctrl'],['Swim mode','Double-tap W in deep water'],['Sneak / swim down','Shift'],['Mine / attack','Left click (hold)'],['Place / use / draw bow','Right click (hold for bow)'],
  ['Hotbar','1-9 or mouse wheel'],['Inventory','E'],['Swap offhand','R'],['Fly (creative)','F'],['Camera view','V'],['Debug screen','F3'],['Leave boat','Shift']];
function openPanel(k){$('panel').style.display='flex';const B2=$('pbody'),row=(a,b,c)=>`<div class="row ${c||''}"><span>${a}</span><b>${b}</b></div>`;
  $('pdone').onclick=(k==='vid'||k==='ctl')?()=>openPanel('opt'):()=>{$('panel').style.display='none';};
  if(k==='stat'){$('ptitle').textContent='Statistics';B2.innerHTML=[['Time played',Math.floor(clk/60)+' min '+Math.floor(clk%60)+' s'],['Distance walked',Math.floor(stats.dist)+' m'],['Blocks mined',stats.mined],['Blocks placed',stats.placed],['Mobs defeated',stats.kills],['Items crafted',stats.crafted],['Arrows shot',stats.arrows],['Deaths',stats.deaths]].map(r=>row(r[0],r[1])).join('');}
  else if(k==='adv'){$('ptitle').textContent='Advancements ('+Object.keys(got).length+'/'+ADV.length+')';B2.innerHTML=ADV.map(a=>row((got[a[0]]?'&#10004; ':'&#9744; ')+a[1],a[2],got[a[0]]?'ok':'')).join('');}
  else if(k==='ctl'){$('ptitle').textContent='Controls';B2.innerHTML=KEYS.map(r=>row(r[0],r[1])).join('');}
  else if(k==='vid'){$('ptitle').textContent='Video Settings';B2.innerHTML='';
    VOP.forEach(o=>{const b=document.createElement('button');b.className='mb';const upd=()=>b.textContent=o[1]+': '+o[3](VS[o[0]]);upd();
      b.onclick=()=>{const v=o[2],i=v.indexOf(VS[o[0]]);VS[o[0]]=v[(i+1)%v.length];upd();saveVS();applyVS(o[0]);};B2.appendChild(b);});
    const fs=document.createElement('button');fs.className='mb';fs.textContent='Fullscreen';fs.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();};B2.appendChild(fs);}
  else{$('ptitle').textContent='Options';
    B2.innerHTML=`<label>FOV: <b id="fv">${FOV}</b><input id="fov" type="range" min="60" max="110" value="${FOV}"></label><label>Mouse sensitivity<input id="sens" type="range" min="1" max="10" value="${Math.round(SENS/.0022*5)}"></label><button class="mb" id="oVid">Video Settings...</button><button class="mb" id="oCtl">Controls...</button>`+row('World seed',SEEDSTR);
    $('fov').oninput=e=>{FOV=+e.target.value;$('fv').textContent=FOV;camera.fov=FOV;camera.updateProjectionMatrix();};$('sens').oninput=e=>{SENS=.0022*e.target.value/5;};
    $('oVid').onclick=()=>openPanel('vid');$('oCtl').onclick=()=>openPanel('ctl');}}
function showName(){const id=slots[sel];if(!id)return;const e=$('itemname');e.textContent=NAMES[id]||ITEMS[id]||'';e.style.opacity=1;clearTimeout(showName.h);showName.h=setTimeout(()=>e.style.opacity=0,1600);}
// ---- item art (own pixel icons) + held item mesh
const MATC=[[[156,122,67],[184,147,90]],[[138,138,138],[170,170,170]],[[242,205,43],[255,230,102]],[[216,216,216],[244,244,244]],[[53,208,192],[127,245,232]]];
const TT=['Shovel','Hoe','Axe','Pickaxe','Sword'],TM=['Wooden','Stone','Golden','Iron','Diamond'];
for(let t=0;t<5;t++)for(let m=0;m<5;m++)ITEMS[120+t*5+m]=TM[m]+' '+TT[t];
Object.assign(ITEMS,{111:'Coal',112:'Iron Ingot',113:'Gold Ingot',114:'Diamond',115:'String',116:'Flint',117:'Arrow',118:'Bow'});
const icCache={};
function itemCanvas(key){if(icCache[key])return icCache[key];
  const id=typeof key==='string'?+key.split(':')[0]:key,st=typeof key==='string'?+key.split(':')[1]:0;
  const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d'),px=(col,x,y)=>{g.fillStyle=col;g.fillRect(x,y,1,1);},
    ln=(x0,y0,x1,y1,col)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)px(col,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n));},
    blob=(col,hi,r)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x-8,dy=y-8;if(dx*dx+dy*dy<=r*r)px(dx+dy<-1?hi:col,x,y);}},HD='#6b4a24';
  if(id===107){for(let x=2;x<14;x++){px('#9a6a34',x,10);px('#9a6a34',x,11);}for(let y=7;y<11;y++){px('#7a5428',2,y);px('#7a5428',13,y);}for(let x=4;x<12;x++)px('#7a5428',x,12);}
  else if(id>=108&&id<=110){const col=id===108?['#e8888c','#b84a50']:id===109?['#c9575c','#8c3036']:['#d62a2a','#8f1010'];
    for(let y=4;y<13;y++)for(let x=3;x<13;x++){const dx=x-8,dy=y-8.5;if(dx*dx/20+dy*dy/20<1)px(dy>1?col[1]:col[0],x,y);}
    if(id===110){px('#4a7a2a',9,2);px('#4a7a2a',9,3);px('#4a7a2a',10,2);px('#5a3a1a',8,3);}else{px('#f4e8dc',5,7);px('#f4e8dc',6,8);}}
  else if(id===111)blob('#2b2b2b','#5a5a5a',4);
  else if(id===112||id===113){const co=id===112?['#bdbdbd','#f0f0f0']:['#c9a21c','#ffe566'];for(let y=6;y<10;y++)for(let x=3;x<13;x++)px(y<8?co[1]:co[0],x,y);}
  else if(id===114){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.abs(x-8)+Math.abs(y-8);if(d<=4)px(d<=1?'#b8fff6':'#35d0c0',x,y);}}
  else if(id===115){ln(3,12,8,4,'#ececec');ln(8,4,13,12,'#d4d4d4');ln(5,9,11,9,'#bdbdbd');}
  else if(id===116)blob('#4a4a4a','#7a7a7a',3);
  else if(id===117){ln(3,12,11,4,'#c8a45a');for(const [x,y] of [[12,3],[13,2],[12,2],[13,3],[11,3],[12,4]])px('#8c8c8c',x,y);
    for(const [x,y] of [[2,13],[1,12],[2,12],[3,13],[1,13],[4,13],[1,11]])px('#f0f0f0',x,y);}
  else if(id===118){for(let t=0;t<=24;t++){const u=t/24,x=(1-u)*(1-u)*12+2*(1-u)*u+u*u,y=(1-u)*(1-u)+2*(1-u)*u+u*u*12;px(t%3==0?'#a8703a':'#8b5a2b',Math.round(x),Math.round(y));}
    const d=[0,2,3.5,5][st],mx=Math.round(6.5+d),my=Math.round(6.5+d);ln(12,1,mx,my,'#e6e6e6');ln(mx,my,1,12,'#e6e6e6');
    if(st>0){ln(mx,my,mx-7,my-7,'#c8a45a');px('#9a9a9a',mx-8,my-8);px('#f0f0f0',mx+1,my+1);}}
  else if(id>=120&&id<145){const t=((id-120)/5)|0,m=(id-120)%5,[c0,c1]=MATC[m],hp=(L)=>L.forEach(([x,y])=>px((x+y)%3==0?c1:c0,x,y));
    if(t===4){ln(2,13,4,11,HD);for(const [x,y] of [[3,10],[4,11],[5,12]])px('#555555',x,y);for(let i=0;i<=8;i++){px(c0,5+i,10-i);px(c1,6+i,10-i);}}
    else{ln(2,13,11,4,HD);
      if(t===0)hp([[10,2],[11,2],[12,2],[9,3],[10,3],[11,3],[12,3],[13,3],[9,4],[10,4],[11,4],[12,4],[13,4],[10,5],[11,5],[12,5]]);
      if(t===1)hp([[9,2],[10,2],[11,2],[12,2],[8,3],[9,3],[8,4]]);
      if(t===2)hp([[9,2],[10,2],[11,2],[8,3],[9,3],[10,3],[11,3],[12,3],[8,4],[9,4],[10,4],[11,4],[9,5],[10,5]]);
      if(t===3)hp([[5,4],[6,3],[7,2],[8,2],[9,2],[10,3],[11,4],[12,5],[13,6],[4,5],[6,2],[11,3],[12,4],[13,5],[4,6]]);}}
  else ln(3,13,12,4,HD);
  const d=g.getImageData(0,0,16,16).data,o=[];
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){if(d[(y*16+x)*4+3]>0)continue;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X>=0&&X<16&&Y>=0&&Y<16&&d[(Y*16+X)*4+3]>0){o.push([x,y]);break;}}}
  o.forEach(([x,y])=>px('#1b1208',x,y));
  return icCache[key]=c;}
// 3D model of an item: every pixel becomes a small block (thickness like real item models)
const pxMat=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),pmCache={};
function itemGeo(key){if(pmCache[key])return pmCache[key];
  const d=itemCanvas(key).getContext('2d').getImageData(0,0,16,16).data,op=(x,y)=>x>=0&&x<16&&y>=0&&y<16&&d[(y*16+x)*4+3]>100,P=[],C=[],I=[],u=.05,th=.06;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){if(!op(x,y))continue;const k=(y*16+x)*4,r=d[k]/255,g=d[k+1]/255,b=d[k+2]/255,x0=(x-8)*u,x1=x0+u,y1=(8-y)*u,y0=y1-u,z0=-th/2,z1=th/2;
    const F=[[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],.95,1],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],.7,1],
      [[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],1,!op(x,y-1)],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],.55,!op(x,y+1)],
      [[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],.8,!op(x+1,y)],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],.8,!op(x-1,y)]];
    for(const f of F){if(!f[5])continue;const n=P.length/3;for(let q=0;q<4;q++){P.push(...f[q]);C.push(r*f[4],g*f[4],b*f[4]);}I.push(n,n+1,n+2,n,n+2,n+3);}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));geo.setIndex(I);return pmCache[key]=geo;}
const itemMesh=key=>new THREE.Mesh(itemGeo(key),pxMat);
// ---- dropped items: pop out of broken blocks / dead mobs, fall to the ground, spin + bob, magnet to the player
const drops=[],dropGeo=new THREE.BoxGeometry(.25,.25,.25),dropMats={};
function dropMesh(id){if(id>=100){const m=itemMesh(id);m.scale.setScalar(.42);return m;}
  const b=BT[id],sh=[.8,.8,1,.5,.9,.9],tl=[b[2],b[2],b[0],b[1],b[2],b[2]];
  const mats=dropMats[id]||(dropMats[id]=tl.map((t,i)=>{const m=tileMat(t).clone();m.color.setScalar(sh[i]);return m;}));return new THREE.Mesh(dropGeo,mats);}
function dropItem(x,y,z,id,n){const m=dropMesh(id);m.position.set(x,y,z);scene.add(m);
  drops.push({m,x,y,z,vx:(Math.random()-.5)*2.2,vy:3.2,vz:(Math.random()-.5)*2.2,id,n,age:0,ph:Math.random()*6.28,ground:false});}
const roomFor=id=>slots.slice(0,9).some((v,j)=>!v||(v===id&&cnt[j]<64));
function dropStep(dt){for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.age+=dt;
  d.vy=Math.max(d.vy-18*dt,-20);const nx=d.x+d.vx*dt,nz=d.z+d.vz*dt,ny=d.y+d.vy*dt;
  if(!solid(Math.floor(nx),Math.floor(d.y),Math.floor(d.z)))d.x=nx;else d.vx=0;
  if(!solid(Math.floor(d.x),Math.floor(d.y),Math.floor(nz)))d.z=nz;else d.vz=0;
  if(solid(Math.floor(d.x),Math.floor(ny-.12),Math.floor(d.z))){d.y=Math.floor(ny-.12)+1.12;d.vy=0;d.vx*=.85;d.vz*=.85;d.ground=true;}else{d.y=ny;d.ground=false;}
  if(get(Math.floor(d.x),Math.floor(d.y),Math.floor(d.z))===WATER)d.vy=Math.max(d.vy,1.4);
  d.m.position.set(d.x,d.y+(d.ground?.06+Math.sin(d.age*3+d.ph)*.05:0),d.z);d.m.rotation.y=d.age*1.6+d.ph;
  let gone=d.age>300||d.y<-10;
  if(!gone&&SURV&&d.age>.5&&roomFor(d.id)){const dx=p.x-d.x,dy=p.y+.7-d.y,dz=p.z-d.z,dist=Math.hypot(dx,dy,dz);
    if(dist<1.1){d.n=addItem(d.id,d.n);if(d.n<=0)gone=true;}
    else if(dist<2.6){const k=Math.min(1,6*dt/dist);d.x+=dx*k;d.y+=dy*k;d.z+=dz*k;d.vy=0;}}
  if(gone){scene.remove(d.m);drops.splice(i,1);}}}
// ---- bow: hold right-click to draw (hotbar icon, hand model, FOV and charge bar follow), release to shoot
const bow={on:false,t:0,st:0};
function endDraw(){bow.on=false;bow.t=0;bow.st=0;$('bowbar').style.display='none';refresh();}
const hasArrow=()=>slots[36]===117||slots.slice(0,9).includes(117);
function mkArrowMesh(){const g=new THREE.Group(),bx=(w,h,d,c,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.z=z;g.add(m);};
  bx(.04,.04,.6,0xc8a45a,0);bx(.09,.09,.12,0x8c8c8c,.34);bx(.12,.02,.16,0xf0f0f0,-.26);bx(.02,.12,.16,0xe0e0e0,-.26);return g;}
function startDraw(){if(SURV&&!hasArrow()){toast('You need arrows');return;}bow.on=true;bow.t=0;bow.st=0;}
function shootBow(){const pw=Math.min(1,bow.t);endDraw();if(pw<.12)return;
  if(SURV){const j=slots[36]===117?36:slots.slice(0,9).indexOf(117);if(j<0)return;if(--cnt[j]<=0){slots[j]=0;cnt[j]=0;}refresh();}
  const a=mkArrowMesh();a.position.copy(eye).addScaledVector(dirV,.6);scene.add(a);
  arrows.push({a,v:dirV.clone().multiplyScalar(12+30*pw),life:8,own:'p',dmg:Math.round(2+6*pw)+(pw>=1?1:0)});stats.arrows++;adv('bow');}
function bowStep(dt){if(!bow.on){if(camera.fov!==FOV){camera.fov=FOV;camera.updateProjectionMatrix();}return;}
  if(slots[sel]!==118){endDraw();return;}
  bow.t+=dt;const pw=Math.min(1,bow.t),st=pw<.2?0:pw<.55?1:pw<1?2:3;$('bowbar').style.display='block';$('bowfill').style.width=(pw*100)+'%';$('bowfill').style.background=pw>=1?'#7fe02a':'#fff';
  camera.fov=FOV-8*pw;camera.updateProjectionMatrix();if(st!==bow.st){bow.st=st;refresh();}setHeld(HR,118);}
function pick(i){if(bow.on)endDraw();sel=i;eq=0;refresh();showName();}
let drag=null;
const markDrag=i=>document.querySelectorAll('.slot[data-i="'+i+'"]').forEach(x=>x.classList.add('drag'));
function slotDown(i,btn){
  if(i<0)return;
  if(i===41||i===51){takeOut(i);refresh();return;}
  if(!inv){pick(i);return;}
  if(cursor){drag={btn,set:[i]};markDrag(i);return;}            // decided on mouse up: click or drag-split
  if(!slots[i])return;
  if(btn===2){const h=Math.ceil(cnt[i]/2);cursor=slots[i];curN=h;cnt[i]-=h;if(cnt[i]<=0){slots[i]=0;cnt[i]=0;}}   // right click: take half
  else{cursor=slots[i];curN=cnt[i];slots[i]=0;cnt[i]=0;}                                                          // left click: take all
  refresh();}
function slotEnter(i){if(drag&&i>=0&&i!==41&&i!==51&&!drag.set.includes(i)&&(!slots[i]||slots[i]===cursor)){drag.set.push(i);markDrag(i);}}
function clickSlot(i,btn){
  if(btn===2){if(!slots[i]||(slots[i]===cursor&&cnt[i]<64)){if(!slots[i]){slots[i]=cursor;cnt[i]=0;}cnt[i]++;curN--;if(curN<=0){cursor=0;curN=0;}return;}}   // right click: drop one
  else if(slots[i]===cursor){const t=Math.min(64-cnt[i],curN);cnt[i]+=t;curN-=t;if(curN<=0){cursor=0;curN=0;}return;}                                    // merge
  [slots[i],cursor]=[cursor,slots[i]];[cnt[i],curN]=[curN,cnt[i]];}                                                                                    // swap / place whole stack
function distribute(d){const k=d.set.length,per=d.btn===2?1:Math.max(1,Math.floor(curN/k));
  for(const j of d.set){if(curN<=0)break;const room=64-(slots[j]===cursor?cnt[j]:0),t=Math.min(per,curN,room);if(t<=0)continue;
    if(!slots[j]){slots[j]=cursor;cnt[j]=0;}cnt[j]+=t;curN-=t;}
  if(curN<=0){cursor=0;curN=0;}}
addEventListener('mouseup',()=>{if(!drag)return;const d=drag;drag=null;document.querySelectorAll('.slot.drag').forEach(x=>x.classList.remove('drag'));
  if(d.set.length===1)clickSlot(d.set[0],d.btn);else distribute(d);refresh();});
function mkSlot(par,i,cls){const s=document.createElement('div');s.className='slot '+(cls||'');s.dataset.i=i;s.dataset.hb=(cls||'').includes('hb')?1:0;
  s.onmousedown=e=>{e.preventDefault();slotDown(i,e.button);};s.onmouseenter=()=>slotEnter(i);par.appendChild(s);}
for(let i=0;i<4;i++){mkSlot($('armor'),-1,'dead');mkSlot($('g2'),37+i);}
mkSlot($('outs'),41,'out');mkSlot($('offh'),36);mkSlot($('hotbar'),36,'off');for(let i=0;i<9;i++)mkSlot($('g3'),42+i);mkSlot($('outs3'),51,'out');for(let i=9;i<36;i++){mkSlot($('store'),i);mkSlot($('store2'),i);}
for(let i=0;i<9;i++){mkSlot($('hrow0'),i,'hb');mkSlot($('hrow1'),i,'hb');mkSlot($('hrow2'),i,'hb');mkSlot($('hotbar'),i,'hb');}
// creative inventory: category tabs + scrolling block grid + hotbar; bottom button switches to the survival layout
const CATS=[['Building Blocks',12,[7,9,11,12,15,13,10,3,17,16,97].concat(CAT[0])],['Natural Blocks',1,[1,2,3,4,5,6,14,10].concat(CAT[1],[99])],['Colored Blocks',B.wOrange||19,[18].concat(CAT[2])],['Tools & Items',138,[100,111,112,113,114,115,116,117,118,107].concat([...Array(25)].map((_,i)=>120+i))],['Food',110,[108,109,110]]];
function showWin(k){['w0','w1','w2'].forEach((id,n)=>$(id).style.display=n===k?'':'none');}
function fillPal(k){const [name,,list]=CATS[k];$('palTitle').textContent=name;$('pal').innerHTML='';
  list.forEach(id=>{const s=document.createElement('div');s.className='slot';s.title=NAMES[id]||ITEMS[id];s.appendChild(icon(id));
    s.onmousedown=e=>{e.preventDefault();if(cursor){cursor=0;curN=0;}else{cursor=id;curN=e.button===2?1:64;}refresh();};$('pal').appendChild(s);});
  for(let n=list.length;n<Math.max(45,Math.ceil(list.length/9)*9);n++)mkSlot($('pal'),-1,'dead');
  [...$('ctabs').children].forEach((b,j)=>b.classList.toggle('on',j===k));}
CATS.forEach((c,k)=>{const b=document.createElement('button');b.className='ctab';b.title=c[0];b.appendChild(icon(c[1]));b.onclick=()=>fillPal(k);$('ctabs').appendChild(b);});
fillPal(0);$('toCre').style.display=SURV?'none':'';$('toSurv').onclick=()=>showWin(0);$('toCre').onclick=()=>showWin(1);
{const g=$('pv').getContext('2d'),r=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
 r('#c98c5c',12,2,8,8);r('#4a2a5e',12,2,8,3);r('#2fa7a0',12,10,8,12);r('#c98c5c',8,10,4,12);r('#c98c5c',20,10,4,12);r('#3a4fa0',12,22,4,14);r('#3a4fa0',16,22,4,14);r('#222',13,6,2,1);r('#222',17,6,2,1);}
// ---- survival health (20 HP = 10 hearts)
let hp=20,hurtT=0,regen=0,fallY=p.y;const pk={x:0,z:0,t:0};
const heartURL=f=>{const c=document.createElement('canvas');c.width=c.height=9;const g=c.getContext('2d'),M=['.XX.XX.','XXXXXXX','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'];
  g.fillStyle='#000';M.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='X')[[0,1],[2,1],[1,0],[1,2]].forEach(o=>g.fillRect(x+o[0],y+o[1],1,1));}));
  M.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='X')return;g.fillStyle=(f==='f'||(f==='h'&&x<3.5))?(y<2&&x%3==1?'#ff8a8a':'#e32020'):'#3a3a3a';g.fillRect(x+1,y+1,1,1);}));return c.toDataURL();};
const HI={f:heartURL('f'),h:heartURL('h'),e:heartURL('e')},hearts=[];
for(let i=0;i<10;i++){const e=document.createElement('span');$('hearts').appendChild(e);hearts.push(e);}
function drawHearts(){hearts.forEach((e,i)=>e.style.backgroundImage=`url(${hp>=2*i+2?HI.f:hp===2*i+1?HI.h:HI.e})`);}
let hunger=20,hacc=0,xp=0,lvl=0;
const hungerURL=f=>{const c=document.createElement('canvas');c.width=c.height=9;const g=c.getContext('2d');
  const meat=[[4,1],[5,1],[6,1],[3,2],[4,2],[5,2],[6,2],[7,2],[3,3],[4,3],[5,3],[6,3],[7,3],[3,4],[4,4],[5,4],[6,4],[7,4],[4,5],[5,5],[6,5]],bone=[[2,6],[1,7],[2,7],[0,8],[1,8]];
  g.fillStyle='#000';for(const [x,y] of meat.concat(bone))for(const o of [[1,0],[-1,0],[0,1],[0,-1]])g.fillRect(x+o[0],y+o[1],1,1);
  for(const [x,y] of meat){g.fillStyle=(f==='f'||(f==='h'&&x>=5))?(y<3?'#d98a3a':'#b5651d'):'#3a3a3a';g.fillRect(x,y,1,1);}
  for(const [x,y] of bone){g.fillStyle=f==='e'?'#555':'#f2e8cf';g.fillRect(x,y,1,1);}return c.toDataURL();};
const HU={f:hungerURL('f'),h:hungerURL('h'),e:hungerURL('e')},hspans=[];
for(let i=0;i<10;i++){const e=document.createElement('span');$('hunger').appendChild(e);hspans.push(e);}
function drawHunger(){hspans.forEach((e,i)=>e.style.backgroundImage=`url(${hunger>=2*i+2?HU.f:hunger===2*i+1?HU.h:HU.e})`);}
const xpNeed=l=>l<16?2*l+7:l<31?5*l-38:9*l-158;
function drawXP(){$('xpf').style.width=(100*xp/xpNeed(lvl))+'%';$('lvl').textContent=lvl>0?lvl:'';}
function addXP(n){xp+=n;while(xp>=xpNeed(lvl)){xp-=xpNeed(lvl);lvl++;}drawXP();}
const bubbleURL=()=>{const c=document.createElement('canvas');c.width=c.height=9;const g=c.getContext('2d');
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){const d=Math.hypot(x-4,y-4);if(d<=4.2){g.fillStyle=d>2.8?'#2f86d6':'rgba(170,220,255,.45)';g.fillRect(x,y,1,1);}}
  g.fillStyle='#fff';g.fillRect(2,2,1,1);g.fillRect(3,2,1,1);g.fillRect(2,3,1,1);return c.toDataURL();};
const BUB=bubbleURL(),bspans=[];let airKey='';
for(let i=0;i<10;i++){const e=document.createElement('span');$('air').appendChild(e);bspans.push(e);}
function drawAir(){const n=Math.ceil(air-.001),k=n+(underwater?'u':'');if(k===airKey)return;airKey=k;
  $('air').style.visibility=(underwater||n<10)?'visible':'hidden';bspans.forEach((e,i)=>e.style.backgroundImage=i<n?`url(${BUB})`:'none');}
function airStep(dt){if(underwater){air=Math.max(0,air-dt/1.5);if(air<=0){airT-=dt;if(airT<=0){airT=1;hurtP(2);}}}else{air=Math.min(10,air+dt*6);airT=0;}drawAir();}
if(!SURV)['hearts','hunger','xp','lvl','air'].forEach(id=>$(id).style.display='none');else{drawHearts();drawHunger();drawXP();}
function hurtP(n){if(!SURV||hurtT>0||n<=0)return;hp=Math.max(0,hp-n);hurtT=.5;regen=0;drawHearts();
  if(hp<=0){stats.deaths++;hp=20;hunger=20;air=10;swimming=false;p.h=1.8;xp=0;lvl=0;drawHunger();drawXP();p.x=SP.x;p.y=SP.y;p.z=SP.z;p.vx=p.vy=p.vz=0;fallY=p.y;
    for(let i=mobs.length-1;i>=0;i--)if(mobs[i].hostile){scene.remove(mobs[i].g);mobs.splice(i,1);}drawHearts();}}
$('mode').textContent=SURV?'Survival':'Creative';$('seedinfo').textContent='Seed: '+SEEDSTR+' | '+MODE+' | '+DIFF;
refresh();

// ---- input
const keys={},pause=$('pause');let mining=false,locked=false,started=false;
const lock=()=>{const r=cv.requestPointerLock({unadjustedMovement:true});if(r&&r.catch)r.catch(()=>cv.requestPointerLock());};$('resume').onclick=lock;$('camBtn').onclick=cycleCam;$('bAdv').onclick=()=>openPanel('adv');$('bStat').onclick=()=>openPanel('stat');$('bOpt').onclick=()=>openPanel('opt');$('bFb').onclick=$('bBug').onclick=()=>toast('Not connected yet');addEventListener('click',()=>{if(!started&&!locked&&!inv)lock();});
function toggleInv(kind){inv=!inv;$('inv').style.display=inv?'flex':'none';$('hotbar').style.display=inv?'none':'flex';
  if(inv){showWin(kind===2?2:(SURV?0:1));document.exitPointerLock();}
  else{retGrid();if(cursor){addItem(cursor,curN);cursor=0;curN=0;}refresh();if(started)pause.style.display='flex';lock();}}
const CAMN=['First Person','Third Person (Back)','Third Person (Front)'];
function cycleCam(){cam=(cam+1)%3;$('camBtn').textContent='Camera: '+CAMN[cam];}
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===cv;if(locked)started=true;pause.style.display=(locked||inv||!started)?'none':'flex';$('hint').style.display=started?'none':'block';if(!locked){mining=false;if(bow.on)endDraw();}});
let yaw=0,pitch=0;
addEventListener('mousemove',e=>{if(!locked)return;yaw-=e.movementX*SENS;pitch=Math.max(-1.55,Math.min(1.55,pitch-e.movementY*SENS));});
addEventListener('keydown',e=>{keys[e.code]=true;
  if(e.code==='KeyW'&&!e.repeat&&locked){const t=performance.now();
    if(t-lastW<350&&!swimming&&!fly&&!riding&&get(Math.floor(p.x),Math.floor(p.y+1),Math.floor(p.z))===WATER){swimming=true;p.h=.6;p.y+=1.22;swimOff=0;}lastW=t;}
  if(e.code==='KeyE')toggleInv();else if(e.code==='Escape'&&inv)toggleInv();
  if(e.code==='F3'){e.preventDefault();const h=$('hud');h.style.display=h.style.display==='block'?'none':'block';}
  if(!locked)return;
  if(e.code==='KeyF'&&!SURV){fly=!fly;p.vy=0;$('mode').textContent=fly?'Creative (Fly)':'Creative';}
  if(e.code==='KeyR'){[slots[sel],slots[36]]=[slots[36],slots[sel]];[cnt[sel],cnt[36]]=[cnt[36],cnt[sel]];eq=0;refresh();}
  if(e.code==='KeyV')cycleCam();
  if(e.code==='ShiftLeft'&&riding){p.y=riding.y+1;riding=null;}
  const n=parseInt(e.key);if(n>=1&&n<=9)pick(n-1);});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('wheel',e=>{if(locked)pick((sel+(e.deltaY>0?1:8))%9);});
addEventListener('contextmenu',e=>e.preventDefault());

// ---- raycast, crack overlay, particles
function raycast(o,d,max){
  let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),n=[0,0,0],t=0;
  const sx=Math.sign(d.x),sy=Math.sign(d.y),sz=Math.sign(d.z),dx=d.x?Math.abs(1/d.x):Infinity,dy=d.y?Math.abs(1/d.y):Infinity,dz=d.z?Math.abs(1/d.z):Infinity;
  let tx=d.x>0?(x+1-o.x)*dx:(o.x-x)*dx,ty=d.y>0?(y+1-o.y)*dy:(o.y-y)*dy,tz=d.z>0?(z+1-o.z)*dz:(o.z-z)*dz;
  while(t<=max){if(y>=0&&y<H&&(solid(x,y,z)||get(x,y,z)===DOORO))return{x,y,z,n,t};
    if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=dx;n=[-sx,0,0];}else if(ty<tz){y+=sy;t=ty;ty+=dy;n=[0,-sy,0];}else{z+=sz;t=tz;tz+=dz;n=[0,0,-sz];}}
  return null;}
const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004,1.004,1.004)),new THREE.LineBasicMaterial({color:0}));box.visible=false;scene.add(box);
const crack=new THREE.Mesh(new THREE.BoxGeometry(1.006,1.006,1.006),new THREE.MeshBasicMaterial({map:crackTex[0],transparent:true,depthWrite:false}));crack.visible=false;scene.add(crack);
const parts=[],pg=new THREE.BoxGeometry(.12,.12,.12);
function burst(x,y,z,b){for(let i=0,nn=Math.round(10*[0,.4,1][VS.part]);i<nn;i++){const m=new THREE.Mesh(pg,tileMat(BT[b][2]));
  m.position.set(x+.2+Math.random()*.6,y+.2+Math.random()*.6,z+.2+Math.random()*.6);
  m.userData={v:new THREE.Vector3((Math.random()-.5)*3,Math.random()*3+1,(Math.random()-.5)*3),life:.7};scene.add(m);parts.push(m);}}

// ---- mobs (peaceful pigs and sheep)
const MT={pig:{b:0xf0a0a8,h:0xe58f98,hp:6},sheep:{b:0xeeeeee,h:0x3a3a3a,hp:8}},mobs=[];
function mkMob(type,x,y,z){
  const t=MT[type],g=new THREE.Group(),mats=[],L=c=>{const m=new THREE.MeshLambertMaterial({color:c});mats.push(m);return m;};
  const body=new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.95),L(t.b));body.position.y=.55;
  const head=new THREE.Mesh(new THREE.BoxGeometry(.42,.42,.4),L(t.h));head.position.set(0,.7,-.62);g.add(body,head);
  const legs=[];for(const [lx,lz] of [[-.2,-.3],[.2,-.3],[-.2,.3],[.2,.3]]){
    const l=new THREE.Mesh(new THREE.BoxGeometry(.16,.3,.16).translate(0,-.15,0),L(t.h));l.position.set(lx,.3,lz);g.add(l);legs.push(l);}
  scene.add(g);mobs.push({type,g,legs,mats,x,y,z,vx:0,vy:0,vz:0,w:.35,h:.9,og:false,hp:t.hp,yaw:Math.random()*6.28,t:0,walk:false,kb:0,hurt:0,fear:0});}
function spawnMob(){const a=Math.random()*6.28,r=14+Math.random()*16,x=Math.floor(p.x+Math.cos(a)*r),z=Math.floor(p.z+Math.sin(a)*r);
  if(!chunks.has(ck(x>>4,z>>4)))return;const h=heightAt(x,z);if(get(x,h,z)===GRASS&&!solid(x,h+1,z)&&!solid(x,h+2,z))mkMob(Math.random()<.5?'pig':'sheep',x+.5,h+1.01,z+.5);}
// ---- boats: craft (5 planks), place on water, right-click to ride (W/S, A/D), Shift to leave, left-click to pick up
const boats=[];let riding=null;
function mkBoat(x,z){const g=new THREE.Group(),M=new THREE.MeshLambertMaterial({color:0x9a6a34}),bx=(w,h,d,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M);m.position.set(px,py,pz);g.add(m);};
  bx(1.2,.12,1.8,0,.06,0);bx(.1,.35,1.8,-.55,.25,0);bx(.1,.35,1.8,.55,.25,0);bx(1.2,.35,.1,0,.25,-.85);bx(1.2,.35,.1,0,.25,.85);
  scene.add(g);const b={g,x,y:SEA+.88,z,yaw,w:.8,h:.5,sp:0};g.position.set(x,b.y,z);g.rotation.y=yaw;boats.push(b);}
function removeBoat(b){if(riding===b)riding=null;scene.remove(b.g);boats.splice(boats.indexOf(b),1);}
function waterHit(){for(let t=0;t<6;t+=.1){const x=eye.x+dirV.x*t,y=eye.y+dirV.y*t,z=eye.z+dirV.z*t,fx=Math.floor(x),fy=Math.floor(y),fz=Math.floor(z);
  if(solid(fx,fy,fz))return null;if(get(fx,fy,fz)===WATER)return{x,z};}return null;}
function stepBoat(dt){const b=riding,fw=(keys.KeyW?1:0)-(keys.KeyS?1:0),st=(keys.KeyA?1:0)-(keys.KeyD?1:0);
  b.yaw+=st*1.6*dt*(fw||b.sp>.3?1:.4);b.sp+=(fw*6-b.sp)*Math.min(1,dt*1.5);
  const nx=b.x-Math.sin(b.yaw)*b.sp*dt,nz=b.z-Math.cos(b.yaw)*b.sp*dt,fx=Math.floor(nx),fz=Math.floor(nz);
  if(get(fx,SEA,fz)===WATER&&!solid(fx,SEA+1,fz)){b.x=nx;b.z=nz;}else b.sp=0;
  b.y=SEA+.88+Math.sin(clk*2)*.03;b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.yaw;
  p.x=b.x;p.z=b.z;p.y=b.y+.2;p.vy=0;p.og=true;}
function mkZombie(x,y,z){
  const g=new THREE.Group(),mats=[],L=c=>{const m=new THREE.MeshLambertMaterial({color:c});mats.push(m);return m;};
  const bx=(w,h,d,c,px,py,pz,pv)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d).translate(0,pv?-h/2:0,0),L(c));m.position.set(px,py,pz);g.add(m);return m;};
  bx(.5,.75,.25,0x2e6fa8,0,1.125,0);bx(.5,.5,.5,0x4f8f4a,0,1.75,0);
  const a1=bx(.25,.75,.25,0x4f8f4a,.375,1.5,0,1),a2=bx(.25,.75,.25,0x4f8f4a,-.375,1.5,0,1);a1.rotation.x=a2.rotation.x=1.4;
  const l1=bx(.25,.75,.25,0x33307a,.125,.75,0,1),l2=bx(.25,.75,.25,0x33307a,-.125,.75,0,1);
  scene.add(g);mobs.push({type:'zombie',g,legs:[l1,l2],mats,x,y,z,vx:0,vy:0,vz:0,w:.3,h:1.8,og:false,hp:12,yaw:0,t:0,walk:false,kb:0,hurt:0,fear:0,hostile:true,cd:0,chase:false});}
function spawnCaveMob(){const x=Math.floor(p.x+(Math.random()-.5)*36),z=Math.floor(p.z+(Math.random()-.5)*36),y=Math.floor(p.y+Math.random()*18-12);
  if(Math.hypot(x+.5-p.x,z+.5-p.z)<8||!chunks.has(ck(x>>4,z>>4)))return;
  if(!solid(x,y-1,z)||solid(x,y,z)||solid(x,y+1,z)||get(x,y,z)===WATER)return;mkMonster(x+.5,y+.01,z+.5);}
function spawnZombie(){const a=Math.random()*6.28,r=16+Math.random()*10,x=Math.floor(p.x+Math.cos(a)*r),z=Math.floor(p.z+Math.sin(a)*r);
  if(!chunks.has(ck(x>>4,z>>4)))return;const h=heightAt(x,z);if(h>SEA&&!solid(x,h+1,z)&&!solid(x,h+2,z)&&get(x,h+1,z)!==WATER)mkMonster(x+.5,h+1.01,z+.5);}
// ---- hostile mobs: zombie (burns), skeleton (bow, burns), creeper (explodes), spider (climbs, neutral by day)
const emberMat=new THREE.MeshBasicMaterial({color:0xff8a1a}),critMat=new THREE.MeshBasicMaterial({color:0xfff2a0}),booms=[],arrows=[];
const ARC={easy:2.6,normal:2,hard:1.4},ADMG={easy:2,normal:3,hard:4},MAXD={easy:10,normal:17,hard:24};
function fxPart(x,y,z,mat,vx,vy,vz,life){const m=new THREE.Mesh(pg,mat);m.position.set(x,y,z);m.userData={v:new THREE.Vector3(vx,vy,vz),life};scene.add(m);parts.push(m);}
const ember=m=>fxPart(m.x+(Math.random()-.5)*.5,m.y+Math.random()*m.h,m.z+(Math.random()-.5)*.5,emberMat,0,2,0,.5);
function critFx(m){for(let i=0;i<10;i++)fxPart(m.x,m.y+m.h*.7,m.z,critMat,(Math.random()-.5)*4,Math.random()*3+1,(Math.random()-.5)*4,.45);}
function mkMon(type,x,y,z,hp,w,h,build){const g=new THREE.Group(),mats=[],L=c=>{const m=new THREE.MeshLambertMaterial({color:c});mats.push(m);return m;},
  bx=(bw,bh,bd,c,px,py,pz,pv)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd).translate(0,pv?-bh/2:0,0),L(c));m.position.set(px,py,pz);g.add(m);return m;};
  const o=build(bx);scene.add(g);
  mobs.push({type,g,legs:o.legs||[],sl:o.sl||[],mats,x,y,z,vx:0,vy:0,vz:0,w,h,og:false,hp,yaw:Math.random()*6.28,t:0,walk:false,kb:0,hurt:0,fear:0,hostile:true,cd:0,chase:false,fuse:0});}
const mkSkeleton=(x,y,z)=>mkMon('skeleton',x,y,z,10,.3,1.8,bx=>{const c=0xd4d4cc;bx(.45,.7,.2,c,0,1.1,0);bx(.5,.5,.5,0xdcdcd4,0,1.7,0);bx(.12,.1,.02,0x222222,-.12,1.75,-.26);bx(.12,.1,.02,0x222222,.12,1.75,-.26);
  const a1=bx(.15,.7,.15,c,.32,1.45,0,1),a2=bx(.15,.7,.15,c,-.32,1.45,0,1);a1.rotation.x=a2.rotation.x=1.4;bx(.06,.75,.12,0x6b4a24,.32,1.35,-.65);
  return{legs:[bx(.15,.75,.15,c,.12,.75,0,1),bx(.15,.75,.15,c,-.12,.75,0,1)]};});
const mkCreeper=(x,y,z)=>mkMon('creeper',x,y,z,10,.3,1.6,bx=>{const c=0x4fa04a;bx(.5,.75,.28,c,0,.75,0);bx(.5,.5,.5,0x5ab455,0,1.375,0);
  bx(.12,.12,.02,0x111111,-.12,1.45,-.26);bx(.12,.12,.02,0x111111,.12,1.45,-.26);bx(.12,.2,.02,0x111111,0,1.25,-.26);
  return{legs:[bx(.25,.375,.25,c,-.14,.375,-.2,1),bx(.25,.375,.25,c,.14,.375,-.2,1),bx(.25,.375,.25,c,-.14,.375,.2,1),bx(.25,.375,.25,c,.14,.375,.2,1)]};});
const mkSpider=(x,y,z)=>mkMon('spider',x,y,z,8,.5,.8,bx=>{bx(.7,.45,.9,0x3b2f2f,0,.45,.3);bx(.5,.4,.5,0x2c2424,0,.45,-.45);bx(.08,.08,.02,0xff2020,-.12,.5,-.71);bx(.08,.08,.02,0xff2020,.12,.5,-.71);
  const sl=[];for(let i=0;i<4;i++)for(const sd of [-1,1]){const l=bx(.9,.07,.07,0x1f1a1a,sd*.65,.4,-.3+i*.28);l.userData.b=sd*(.3-i*.05);l.rotation.z=l.userData.b;sl.push(l);}
  return{sl};});
const popd=new Set();
const mkVillager=(x,y,z)=>mkMon('villager',x,y,z,8,.3,1.8,bx=>{bx(.6,1,.4,0x6b4a2e,0,1,0);bx(.5,.5,.5,0xc9906a,0,1.75,0);bx(.12,.22,.12,0xb07a58,0,1.7,-.3);bx(.12,.08,.02,0x2a5a2a,-.12,1.8,-.26);bx(.12,.08,.02,0x2a5a2a,.12,1.8,-.26);
  bx(.7,.2,.25,0x8a5a38,0,1.25,-.22);return{legs:[bx(.22,.5,.22,0x3b2a1a,.14,.5,0,1),bx(.22,.5,.22,0x3b2a1a,-.14,.5,0,1)]};});
function spawnVillager(x,y,z,hx,hz,key){mkVillager(x,y,z);const m=mobs[mobs.length-1];m.hostile=false;m.home={x:hx,z:hz};m.homeKey=key;}
function populateVillages(){const pcx=Math.floor(p.x)>>4,pcz=Math.floor(p.z)>>4;
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const cx=pcx+a,cz=pcz+b,key=ck(cx,cz);if(popd.has(key)||!chunks.has(key))continue;const v=village(cx,cz);if(!v)continue;popd.add(key);
    if(v.center){for(const [lx,lz] of [[3,7],[12,7]]){const x=cx*CS+lx,z=cz*CS+lz,y=heightAt(x,z)+1;if(!solid(x,y,z)&&!solid(x,y+1,z))spawnVillager(x+.5,y+.01,z+.5,cx*CS+7.5,cz*CS+7.5,key);}}
    else{const {h,hb,ok}=houseBase(cx,cz);if(!ok)continue;for(let k=0,n=Math.random()<.5?2:1;k<n;k++)spawnVillager(cx*CS+h.ox+(h.w>>1)+.5+(k?.6:0),hb+1.01,cz*CS+h.oz+(h.d>>1)+.5,cx*CS+h.ox+h.w/2,cz*CS+h.oz+h.d/2,key);}}}
function toggleDoor(x,y,z){const b=get(x,y,z),nb=b===DOOR?DOORO:DOOR;setBlock(x,y,z,nb);for(const dy of [1,-1]){const o=get(x,y+dy,z);if(o===DOOR||o===DOORO){setBlock(x,y+dy,z,nb);break;}}}
function mkMonster(x,y,z){const r=Math.random();if(r<.4)mkZombie(x,y,z);else if(r<.65)mkSkeleton(x,y,z);else if(r<.85)mkCreeper(x,y,z);else mkSpider(x,y,z);}
function los(m){const o=new THREE.Vector3(m.x,m.y+1.4,m.z),d=new THREE.Vector3(p.x,p.y+1.4,p.z).sub(o),L=d.length();if(L<.1)return true;d.divideScalar(L);return !raycast(o,d,L);}
function covered(m){const x=Math.floor(m.x),z=Math.floor(m.z);for(let y=Math.floor(m.y+m.h)+1;y<Math.min(H,Math.floor(m.y)+30);y++)if(solid(x,y,z))return true;return false;}
const wetM=m=>get(Math.floor(m.x),Math.floor(m.y+.3),Math.floor(m.z))===WATER;
function findShelter(m){let best=null,bd=1e9;
  for(let i=0;i<30;i++){const a=Math.random()*6.28,r=2+Math.random()*13,x=Math.floor(m.x+Math.cos(a)*r),z=Math.floor(m.z+Math.sin(a)*r);
    if(!chunks.has(ck(x>>4,z>>4)))continue;let y=Math.min(H-3,Math.floor(m.y)+3);while(y>0&&!solid(x,y-1,z)&&get(x,y-1,z)!==WATER)y--;
    const w=get(x,y-1,z)===WATER;if(!w&&(solid(x,y,z)||solid(x,y+1,z)||!covered({x:x+.5,z:z+.5,y,h:1.8})))continue;
    const d=Math.hypot(x+.5-m.x,z+.5-m.z);if(d<bd){bd=d;best={x:x+.5,z:z+.5};}}
  return best;}
function shootArrow(m){const o=new THREE.Vector3(m.x,m.y+1.5,m.z),d=new THREE.Vector3(p.x,p.y+1.2,p.z).sub(o),dist=d.length(),v=d.normalize().multiplyScalar(20);v.y+=7*dist/20;
  const a=mkArrowMesh();a.position.copy(o);scene.add(a);arrows.push({a,v,life:6,own:'m'});}
function explode(x,y,z,r){const dirty=new Set(),R2=Math.ceil(r);
  for(let a=-R2;a<=R2;a++)for(let b=-R2;b<=R2;b++)for(let c=-R2;c<=R2;c++){const d=Math.hypot(a,b,c);if(d>r)continue;
    const bx=Math.floor(x)+a,by=Math.floor(y)+b,bz=Math.floor(z)+c;if(by<=0||by>=H)continue;
    const ch=chunks.get(ck(bx>>4,bz>>4));if(!ch)continue;const li=(by*CS+(bz&15))*CS+(bx&15),id=ch.d[li];
    if(!id||id===WATER||id===BEDROCK||(d>r*.7&&Math.random()<.45))continue;
    if(Math.random()<.1)burst(bx,by,bz,id);ch.d[li]=0;ch.dirty=true;dirty.add(ch);}
  remeshBox(x-r,y-r,z-r,x+r,y+r,z+r);
  const f=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffcc66,transparent:true,opacity:.85,fog:false}));f.position.set(x,y,z);scene.add(f);booms.push({f,t:0,r});
  const dist=Math.hypot(p.x-x,p.y+.9-y,p.z-z);
  if(SURV&&dist<r*2){hurtP(Math.max(1,Math.floor((1-dist/(r*2))*MAXD[DIFF])));const l=dist||1;pk.x=(p.x-x)/l*8;pk.z=(p.z-z)/l*8;pk.t=.25;p.vy=Math.max(p.vy,6);p.og=false;}
  for(const m of [...mobs]){const d=Math.hypot(m.x-x,m.y+.5-y,m.z-z);if(d<r*2)hurt(m,Math.max(1,Math.floor((1-d/(r*2))*14)));}}
function stepFx(dt){
  for(let i=booms.length-1;i>=0;i--){const b=booms[i];b.t+=dt;b.f.scale.setScalar(.5+b.t*b.r*6);b.f.material.opacity=Math.max(0,.85-b.t*2.2);if(b.t>.38){scene.remove(b.f);booms.splice(i,1);}}
  for(let i=arrows.length-1;i>=0;i--){const r=arrows[i],q=r.a.position;let dead=false;
    if(!r.stuck){const n=Math.max(1,Math.ceil(r.v.length()*dt/.3)),h=dt/n;
      for(let k=0;k<n&&!dead&&!r.stuck;k++){r.v.y-=14*h;q.addScaledVector(r.v,h);
        if(solid(Math.floor(q.x),Math.floor(q.y),Math.floor(q.z))){r.stuck=true;r.life=Math.min(r.life,12);}
        else if(r.own==='p'){for(const m of mobs){if(Math.abs(q.x-m.x)<m.w+.15&&Math.abs(q.z-m.z)<m.w+.15&&q.y>m.y-.1&&q.y<m.y+m.h+.1){hurt(m,r.dmg);dead=true;break;}}}
        else if(SURV&&Math.abs(q.x-p.x)<.45&&Math.abs(q.z-p.z)<.45&&q.y>p.y&&q.y<p.y+p.h){hurtP(ADMG[DIFF]);pk.x=r.v.x*.2;pk.z=r.v.z*.2;pk.t=.15;dead=true;}}
      if(!r.stuck)r.a.lookAt(q.clone().add(r.v));}
    r.life-=dt;if(r.life<=0)dead=true;
    if(dead){scene.remove(r.a);arrows.splice(i,1);}}}
function hostileAI(m,dt){
  const dx=p.x-m.x,dz=p.z-m.z,dd=Math.hypot(dx,dz)||1,day=daylight>.5&&WX.rain<.3,night=daylight<.5,burner=m.type==='zombie'||m.type==='skeleton';
  m.cd-=dt;m.prov=(m.prov||0)-dt;m.back=false;m.spd=2.3;
  const sees=SURV&&dd<(night?24:16)&&los(m),exposed=!covered(m)&&!wetM(m),burning=burner&&day&&exposed;
  if(burning){m.bt=(m.bt||0)-dt;if(m.bt<=0){m.bt=1;m.hp-=1;if(m.hp<=0){scene.remove(m.g);mobs.splice(mobs.indexOf(m),1);return;}}
    m.mats.forEach(x=>x.emissive.setHex(Math.random()<.5?0x992200:0x331100));if(Math.random()<.35)ember(m);}
  else if(m.burnOn&&!(m.hurt>0))m.mats.forEach(x=>x.emissive.setHex(0));
  m.burnOn=burning;
  let chase=SURV&&(sees||(night&&dd<22));
  if(m.type==='spider'&&day&&m.prov<=0)chase=false;
  if(chase){m.chase=true;m.walk=true;m.yaw=Math.atan2(-dx,-dz);m.t=.5;
    if(m.type==='zombie'||m.type==='spider'){const sp=m.type==='spider';m.spd=sp?3.4:2.3+(DIFF==='hard'?.5:0);
      if(dd<(sp?1.5:1.3)&&Math.abs(p.y-m.y)<1.6&&m.cd<=0){m.cd=1;hurtP(sp?Math.min(DMG[DIFF],3):DMG[DIFF]);pk.x=dx/dd*5;pk.z=dz/dd*5;pk.t=.2;}}
    else if(m.type==='creeper'){m.spd=2.4;
      if(dd<3.2)m.fuse+=dt;else if(dd>7){m.fuse=0;m.g.scale.setScalar(1);m.mats.forEach(x=>x.emissive.setHex(0));}
      if(m.fuse>0){m.walk=false;m.mats.forEach(x=>x.emissive.setHex(Math.floor(m.fuse*10)%2?0xffffff:0));m.g.scale.setScalar(1+Math.min(m.fuse,1.5)*.2);
        if(m.fuse>=1.5){const ex=m.x,ey=m.y+.8,ez=m.z;scene.remove(m.g);mobs.splice(mobs.indexOf(m),1);explode(ex,ey,ez,3.4);return;}}}
    else if(m.type==='skeleton'){m.spd=2;if(dd<5)m.back=true;else if(dd<12)m.walk=false;
      if(m.cd<=0&&sees&&dd<18){m.cd=ARC[DIFF];shootArrow(m);}}}
  else if(burner&&day&&exposed&&(m.sht=(m.sht||0)-dt,m.sht<=0&&(m.shelter=findShelter(m),m.sht=1.5),m.shelter)){
    const sx=m.shelter.x-m.x,sz=m.shelter.z-m.z;m.chase=true;m.walk=true;m.spd=2.6;m.yaw=Math.atan2(-sx,-sz);m.t=.5;}
  else{m.chase=false;if(burner&&day&&!exposed){m.walk=false;m.t=.5;}}
  if(m.type==='spider')m.sl.forEach((l,i)=>l.rotation.z=l.userData.b+Math.sin(clk*(m.walk?12:2)+i)*.3);}
function updMob(m,dt,clk){
  m.t-=dt;if(m.t<0){m.walk=Math.random()<.6;m.yaw+=Math.random()*3-1.5;m.t=1+Math.random()*3;}
  if(m.home&&Math.hypot(m.home.x-m.x,m.home.z-m.z)>12){m.yaw=Math.atan2(-(m.home.x-m.x),-(m.home.z-m.z));m.walk=true;m.t=1;}
  if(m.hostile)hostileAI(m,dt);
  if(m.fear>0){m.fear-=dt;m.walk=true;m.yaw=Math.atan2(-(m.x-p.x),-(m.z-p.z));m.t=.5;}
  const sp=m.fear>0?3.6:(m.chase?(m.spd||2.3):(m.walk?1.3:0));if(m.kb>0)m.kb-=dt;else{const bk=m.back?-1:1;m.vx=-Math.sin(m.yaw)*sp*bk;m.vz=-Math.cos(m.yaw)*sp*bk;}
  m.vy=Math.max(m.vy-26*dt,-30);if(get(Math.floor(m.x),Math.floor(m.y+.3),Math.floor(m.z))===WATER)m.vy=1.5;const ox=m.x,oz=m.z;mv(m,'x',m.vx*dt);mv(m,'z',m.vz*dt);mv(m,'y',m.vy*dt);
  if(m.walk&&m.og&&m.kb<=0&&Math.hypot(m.x-ox,m.z-oz)<sp*dt*.3)m.vy=7.5;
  if(m.type==='spider'&&m.walk&&Math.hypot(m.x-ox,m.z-oz)<sp*dt*.3)m.vy=Math.max(m.vy,4);
  m.g.position.set(m.x,m.y,m.z);m.g.rotation.y=m.yaw;
  m.legs.forEach((l,i)=>l.rotation.x=m.walk?Math.sin(clk*8+(i%3?0:Math.PI))*.6:0);
  if(m.hurt>0){m.hurt-=dt;if(m.hurt<=0)m.mats.forEach(x=>x.emissive.setHex(0));}}
function rayMob(m,o,d){const lo=[m.x-m.w,m.y,m.z-m.w],hi=[m.x+m.w,m.y+m.h,m.z+m.w],oo=[o.x,o.y,o.z],dd=[d.x,d.y,d.z];let a=0,b=1e9;
  for(let i=0;i<3;i++){if(Math.abs(dd[i])<1e-8){if(oo[i]<lo[i]||oo[i]>hi[i])return -1;}
    else{let t1=(lo[i]-oo[i])/dd[i],t2=(hi[i]-oo[i])/dd[i];if(t1>t2)[t1,t2]=[t2,t1];a=Math.max(a,t1);b=Math.min(b,t2);if(a>b)return -1;}}return a;}
function hurt(m,dm){m.hp-=dm||2;const dx=m.x-p.x,dz=m.z-p.z,l=Math.hypot(dx,dz)||1;m.vx=dx/l*6;m.vz=dz/l*6;m.vy=6;m.kb=.35;m.hurt=.25;if(!m.hostile)m.fear=4;else m.prov=15;m.mats.forEach(x=>x.emissive.setHex(0xaa2222));
  if(m.hp<=0){scene.remove(m.g);mobs.splice(mobs.indexOf(m),1);stats.kills++;if(m.hostile)adv('hunt');if(SURV){const lt=(id,n)=>{if(n>0)dropItem(m.x,m.y+.4,m.z,id,n);};if(m.type==='sheep'){lt(18,1);lt(109,1);}if(m.type==='pig')lt(108,1+(Math.random()<.5?1:0));if(m.type==='spider')lt(115,(Math.random()*3)|0);if(m.type==='skeleton')lt(117,(Math.random()*3)|0);addXP(XPV[m.type]||2);}}}

// ---- mouse actions
let target=null,mk='',prog=0,delay=0;const dirV=new THREE.Vector3(),eye=new THREE.Vector3();
addEventListener('mousedown',e=>{if(!locked||riding)return;const id=slots[sel];
  const use1=()=>{if(SURV&&--cnt[sel]<=0){slots[sel]=0;cnt[sel]=0;}refresh();};
  if(e.button===0){let best=null,bt=3.5,isB=false;
    for(const m of mobs){const t=rayMob(m,eye,dirV);if(t>=0&&t<bt&&(!target||t<target.t)){bt=t;best=m;}}
    for(const b of boats){const t=rayMob(b,eye,dirV);if(t>=0&&t<bt&&(!target||t<target.t)){bt=t;best=b;isB=true;}}
    swing();if(best){if(isB){removeBoat(best);addItem(107,1);}else{const crit=!p.og&&p.vy<-.1&&!wetNow;hurt(best,Math.ceil(atkOf(id)*(crit?1.5:1)));if(crit)critFx(best);}}else mining=true;}
  else if(e.button===2){
    for(const b of boats){const t=rayMob(b,eye,dirV);if(t>=0&&t<4&&(!target||t<target.t)){riding=b;adv('boat');toast('Riding boat: W/S move, A/D steer, Shift to leave');return;}}
    if(target){const tb=get(target.x,target.y,target.z);
      if(tb===TABLE){toggleInv(2);return;}
      if(tb===DOOR||tb===DOORO){toggleDoor(target.x,target.y,target.z);return;}
      if(tb===BED){if(daylight<.4){dayT=.25;SP.x=target.x+.5;SP.y=target.y+1.01;SP.z=target.z+.5;adv('sleep');toast('Good morning! Spawn point set');}else toast('You can only sleep at night');return;}}
    for(const m of mobs){if(m.type==='villager'){const t=rayMob(m,eye,dirV);if(t>=0&&t<3.5&&(!target||t<target.t)){toast(['Hrmm.','Hmm!','Hrrm?'][(Math.random()*3)|0]);return;}}}
    if(id===118){startDraw();return;}
    if(FOOD[id]&&SURV&&hunger<20){hunger=Math.min(20,hunger+FOOD[id]);use1();drawHunger();return;}
    if(id===107){const w=waterHit();if(w){mkBoat(w.x,w.z);use1();swing();}return;}
    if(target&&id&&id<100){
      const x=target.x+target.n[0],y=target.y+target.n[1],z=target.z+target.n[2];
      const ov=x+1>p.x-p.w&&x<p.x+p.w&&y+1>p.y&&y<p.y+p.h&&z+1>p.z-p.w&&z<p.z+p.w;
      if(!ov&&y<H&&!solid(x,y,z)){setBlock(x,y,z,id);if(id===DOOR&&y+1<H&&!solid(x,y+1,z))setBlock(x,y+1,z,DOOR);stats.placed++;use1();swing();}}}});
addEventListener('mouseup',e=>{if(e.button===0){mining=false;prog=0;mk='';}if(e.button===2&&bow.on)shootBow();});

// ---- main loop
let last=performance.now(),fc=0,ft=0,clk=0,mobT=0;
function loop(now){requestAnimationFrame(loop);
  const dt=Math.min((now-last)/1000,.05);last=now;clk+=dt;
  const f=riding?0:(keys.KeyW?1:0)-(keys.KeyS?1:0),s=riding?0:(keys.KeyD?1:0)-(keys.KeyA?1:0),sp=keys.ControlLeft?8:(fly?10:4.5);
  const mx=-Math.sin(yaw)*f+Math.cos(yaw)*s,mz=-Math.cos(yaw)*f-Math.sin(yaw)*s,l=Math.hypot(mx,mz)||1;
  p.vx=mx/l*sp;p.vz=mz/l*sp;if(pk.t>0){pk.t-=dt;p.vx+=pk.x;p.vz+=pk.z;}
  const fx=Math.floor(p.x),fz=Math.floor(p.z),head=get(fx,Math.floor(p.y+(swimming?.4:1.62)),fz)===WATER,inW=get(fx,Math.floor(p.y+.4),fz)===WATER||(!p.og&&get(fx,Math.floor(p.y-1.3),fz)===WATER);underwater=head;wetNow=inW;
  if(swimming){const bodyW=get(fx,Math.floor(p.y+.1),fz)===WATER,act=keys.KeyW||keys.KeyS||keys.KeyA||keys.KeyD||keys.Space||keys.ShiftLeft;
    swimOff=(bodyW&&act)?0:swimOff+dt;
    if((!bodyW&&swimOff>.25)||swimOff>2.5||fly||riding){swimming=false;p.h=1.8;let n=0;while(hit(p)&&n++<6)p.y+=.25;}}
  if(fly)p.vy=((keys.Space?1:0)-(keys.ShiftLeft?1:0))*sp;
  else if(swimming){const spd=keys.ControlLeft?5.5:4.2,cp=Math.cos(pitch);
    p.vx=(-Math.sin(yaw)*cp*f+Math.cos(yaw)*s)*spd;p.vz=(-Math.cos(yaw)*cp*f-Math.sin(yaw)*s)*spd;
    p.vy=Math.sin(pitch)*f*spd+(keys.Space?2.5:0)-(keys.ShiftLeft?2.5:0)-((f||s||keys.Space||keys.ShiftLeft)?0:.4);
    if(p.y+.4>SEA+1.1&&p.vy>0)p.vy=0;
    const ax=Math.floor(p.x-Math.sin(yaw)*.7),az=Math.floor(p.z-Math.cos(yaw)*.7);
    if(f>0&&solid(ax,Math.floor(p.y+.3),az)&&!solid(ax,Math.floor(p.y+1.3),az))p.vy=5.5;}
  else if(inW){const wf=keys.ControlLeft?.158:.28;p.vx*=wf;p.vz*=wf;p.vy=Math.max(p.vy*(1-3*dt)-6*dt,-3);
    if(keys.Space){p.vy=head?2.4:1.4;const k=keys.KeyW?1:0,ax=Math.floor(p.x-Math.sin(yaw)*.7*k),az=Math.floor(p.z-Math.cos(yaw)*.7*k);
      if(!head&&k&&solid(ax,Math.floor(p.y+.3),az)&&!solid(ax,Math.floor(p.y+1.3),az))p.vy=5.5;
      if(p.vy<5&&!head&&p.y+1.62>SEA+1.15&&p.vy>0)p.vy=0;}   // floating: cannot rise out of the water by holding Space
    if(keys.ShiftLeft)p.vy=-3;}
  else{p.vy=Math.max(p.vy-26*dt,-30);if(keys.Space&&p.og){p.vy=8.5;p.og=false;}}
  mv(p,'x',p.vx*dt);mv(p,'z',p.vz*dt);mv(p,'y',p.vy*dt);
  if(p.og||inW||fly){const fd=fallY-p.y;if(SURV&&!fly&&!inW&&fd>3.2)hurtP(Math.floor(fd-3));fallY=p.y;}else if(p.y>fallY)fallY=p.y;
  if(riding)stepBoat(dt);
  if(p.y<-60)voidDeath();
  eye.set(p.x,p.y+(swimming?.4:1.62),p.z);dirV.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
  if(cam===0){camera.position.copy(eye);if(VS.bob&&(f||s)&&p.og&&!fly)camera.position.y+=Math.sin(clk*9)*.035;camera.rotation.set(pitch,yaw,0);}
  else{const sg=cam===1?-1:1,r=raycast(eye,dirV.clone().multiplyScalar(sg),4),dd=r?Math.max(.4,r.t-.3):4;
    camera.position.copy(eye).addScaledVector(dirV,sg*dd);camera.rotation.set(sg<0?pitch:-pitch,sg<0?yaw:yaw+Math.PI,0);}
  updateChunks();
  // target + mining
  target=raycast(eye,dirV,6);box.visible=!!target;if(target)box.position.set(target.x+.5,target.y+.5,target.z+.5);
  delay-=dt;
  if(mining&&target){const k=target.x+','+target.y+','+target.z;if(k!==mk){mk=k;prog=0;}
    const b=get(target.x,target.y,target.z);swing();
    if(delay<=0){prog+=dt/(SURV?HARD[b]/toolMul(b):.05);if(prog>=1){burst(target.x,target.y,target.z,b);setBlock(target.x,target.y,target.z,0);stats.mined++;if(SURV){const dr=dropFor(b),bx=target.x+.5,by=target.y+.5,bz=target.z+.5;if(dr)dropItem(bx,by,bz,dr,1);if(b===6&&Math.random()<.08)dropItem(bx,by,bz,110,1);}prog=0;mk='';delay=.2;}}}
  else{prog=0;mk='';}
  crack.visible=prog>0&&!!target;if(crack.visible){crack.position.copy(box.position);crack.material.map=crackTex[Math.min(9,(prog*10)|0)];}
  for(let i=parts.length-1;i>=0;i--){const m=parts[i],u=m.userData;u.life-=dt;u.v.y-=15*dt;m.position.addScaledVector(u.v,dt);
    if(u.life<=0){scene.remove(m);parts.splice(i,1);}}
  // mobs
  mobT-=dt;if(mobT<=0){mobT=2;const pas=mobs.filter(m=>!m.hostile&&m.type!=='villager').length,zs=mobs.filter(m=>m.hostile).length;
    populateVillages();if(pas<8)spawnMob();if(SURV&&daylight<.4&&zs<ZCAP[DIFF])spawnZombie();
    if(SURV&&zs<ZCAP[DIFF]&&p.y<SEA-4&&covered(p))spawnCaveMob();
    }
  for(let i=mobs.length-1;i>=0;i--){const m=mobs[i];if(Math.hypot(m.x-p.x,m.z-p.z)>60){if(m.homeKey)popd.delete(m.homeKey);scene.remove(m.g);mobs.splice(i,1);continue;}updMob(m,dt,clk);}
  scene.fog.near=underwater?.1:CS*RD*.45*(1-.5*WX.rain);scene.fog.far=underwater?16:(CS*RD-6)*(1-.3*WX.rain);$('uw').style.display=underwater?'block':'none';
  updSky(dt);animHands(dt,f||s,clk);updPlayer(clk,f||s);stepFx(dt);bowStep(dt);dropStep(dt);weatherStep(dt);
  if(SURV){hurtT-=dt;regen+=dt;airStep(dt);hacc+=dt*((f||s)?(keys.ControlLeft?3:1):.4);
    if(hacc>30){hacc=0;hunger=Math.max(0,hunger-1);drawHunger();}
    if(regen>4){regen=0;if(hunger>=18&&hp<20){hp++;hacc+=6;drawHearts();}else if(hunger<=0&&hp>(DIFF==='hard'?0:DIFF==='normal'?1:10))hurtP(1);}$('hurt').style.opacity=Math.max(0,hurtT*1.6);}
  renderer.clear();renderer.render(scene,camera);if(cam===0){renderer.clearDepth();renderer.render(handScene,handCam);}
  fc++;ft+=dt;if(ft>=.5){$('fps').textContent=Math.round(fc/ft);fc=0;ft=0;}
  $('pos').textContent=`${p.x.toFixed(1)}, ${(p.y-64).toFixed(1)}, ${p.z.toFixed(1)}`;
  {const dd=Math.hypot(p.x-lpx,p.z-lpz);if(dd<3&&!riding)stats.dist+=dd;lpx=p.x;lpz=p.z;if(p.y<14)adv('deep');}
  if($('hud').style.display==='block'){$('bio').textContent=biome(Math.floor(p.x),Math.floor(p.z));$('chk').textContent=chunks.size;}}
requestAnimationFrame(loop);
