// Quadra Blocks - v0.1 | Three.js r128 voxel game
const CS=16, NCX=6, NCZ=6, H=48, WX=CS*NCX, WZ=CS*NCZ;
const world=new Uint8Array(WX*H*WZ);
const idx=(x,y,z)=>x+WX*(z+WZ*y);
const get=(x,y,z)=>(x<0||z<0||x>=WX||z>=WZ||y<0)?1:(y>=H?0:world[idx(x,y,z)]);
const set=(x,y,z,b)=>{if(x>=0&&z>=0&&x<WX&&z<WZ&&y>=0&&y<H)world[idx(x,y,z)]=b;};

// ---- Blocks: id -> [top,bottom,side] atlas tiles
const GRASS=1,DIRT=2,STONE=3,SAND=4,WOOD=5,LEAVES=6,PLANK=7;
const BT={1:[0,2,1],2:[2,2,2],3:[3,3,3],4:[4,4,4],5:[6,6,5],6:[7,7,7],7:[8,8,8]};
const HOT=[1,2,3,4,5,6,7];

// ---- Own procedural texture atlas (16x16 tiles)
let seed=1337;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const atlas=document.createElement('canvas');atlas.width=256;atlas.height=16;
const cx=atlas.getContext('2d');
function tile(i,base,v,fn){
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
    let c=fn?fn(x,y,base):base, d=(rnd()-.5)*v;
    cx.fillStyle=`rgb(${Math.max(0,Math.min(255,c[0]+d))|0},${Math.max(0,Math.min(255,c[1]+d))|0},${Math.max(0,Math.min(255,c[2]+d))|0})`;
    cx.fillRect(i*16+x,y,1,1);
  }
}
tile(0,[96,168,56],34);                                   // grass top
tile(1,[134,96,60],30,(x,y,b)=>y<4+(x*7%3)?[96,168,56]:b); // grass side
tile(2,[134,96,60],30);                                   // dirt
tile(3,[125,125,125],36,(x,y,b)=>(x*3+y*5)%11==0?[90,90,90]:b); // stone
tile(4,[222,206,148],20);                                 // sand
tile(5,[105,78,44],26,(x,y,b)=>x%4==0?[78,56,30]:b);      // wood side
tile(6,[160,130,80],20,(x,y,b)=>{const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5));return d%3<1?[120,92,52]:b;}); // wood top
tile(7,[50,130,40],50,(x,y,b)=>(x*5+y*3)%7==0?[30,95,28]:b);     // leaves
tile(8,[184,144,84],18,(x,y,b)=>y%4==3?[130,98,52]:b);    // planks
const tex=new THREE.CanvasTexture(atlas);
tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;
const atlasURL=atlas.toDataURL();

// ---- Terrain
const hash=(x,z)=>{const n=Math.sin(x*127.1+z*311.7+seed*0.0001)*43758.5453;return n-Math.floor(n);};
function vn(x,z){
  const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi,s=t=>t*t*(3-2*t);
  const a=hash(xi,zi),b=hash(xi+1,zi),c=hash(xi,zi+1),d=hash(xi+1,zi+1),u=s(xf),v=s(zf);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
const heightAt=(x,z)=>Math.floor(16+vn(x/32,z/32)*16+vn(x/11,z/11)*5+vn(x/4,z/4)*1.5);
function generate(){
  for(let x=0;x<WX;x++)for(let z=0;z<WZ;z++){
    const h=heightAt(x,z), beach=h<=19;
    for(let y=0;y<=h;y++)set(x,y,z,y===h?(beach?SAND:GRASS):(y>h-4?(beach?SAND:DIRT):STONE));
  }
  for(let i=0;i<70;i++){ // trees
    const x=4+(rnd()*(WX-8))|0,z=4+(rnd()*(WZ-8))|0,h=heightAt(x,z);
    if(get(x,h,z)!==GRASS)continue;
    const th=4+(rnd()*2|0);
    for(let dy=th-2;dy<=th+1;dy++){const r=dy>=th?1:2;
      for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++){
        if(r==2&&Math.abs(dx)==2&&Math.abs(dz)==2)continue;
        if(!get(x+dx,h+1+dy,z+dz))set(x+dx,h+1+dy,z+dz,LEAVES);}}
    for(let dy=1;dy<=th;dy++)set(x,h+dy,z,WOOD);
  }
}

// ---- Chunk meshing (hidden faces culled)
const FACES=[
 {d:[1,0,0],c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],s:.8,t:2},
 {d:[-1,0,0],c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],s:.8,t:2},
 {d:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],s:1,t:0},
 {d:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],s:.5,t:1},
 {d:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],s:.9,t:2},
 {d:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],s:.9,t:2}];
const UV=[[0,0],[1,0],[1,1],[0,1]];
const mat=new THREE.MeshBasicMaterial({map:tex,vertexColors:true});
const scene=new THREE.Scene();
const SKY=0x87ceeb;scene.background=new THREE.Color(SKY);scene.fog=new THREE.Fog(SKY,50,110);
const meshes={};
function buildChunk(cxi,czi){
  const key=cxi+','+czi, P=[],U=[],C=[],I=[];
  for(let y=0;y<H;y++)for(let lz=0;lz<CS;lz++)for(let lx=0;lx<CS;lx++){
    const x=cxi*CS+lx,z=czi*CS+lz,b=world[idx(x,y,z)];if(!b)continue;
    for(const f of FACES){
      if(get(x+f.d[0],y+f.d[1],z+f.d[2]))continue;
      const t=BT[b][f.t],u0=t/16+.001,u1=(t+1)/16-.001,n=P.length/3;
      for(let k=0;k<4;k++){
        P.push(x+f.c[k][0],y+f.c[k][1],z+f.c[k][2]);
        U.push(UV[k][0]?u1:u0,UV[k][1]);C.push(f.s,f.s,f.s);
      }
      I.push(n,n+1,n+2,n,n+2,n+3);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  g.setIndex(I);
  if(meshes[key]){scene.remove(meshes[key]);meshes[key].geometry.dispose();}
  const m=new THREE.Mesh(g,mat);scene.add(m);meshes[key]=m;
}
function setBlock(x,y,z,b){
  set(x,y,z,b);
  const a=x/CS|0,c=z/CS|0;buildChunk(a,c);
  if(x%CS==0&&a>0)buildChunk(a-1,c);
  if(x%CS==CS-1&&a<NCX-1)buildChunk(a+1,c);
  if(z%CS==0&&c>0)buildChunk(a,c-1);
  if(z%CS==CS-1&&c<NCZ-1)buildChunk(a,c+1);
}

// ---- Renderer, camera
const renderer=new THREE.WebGLRenderer({antialias:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.getElementById('game').appendChild(renderer.domElement);
const camera=new THREE.PerspectiveCamera(75,1,0.1,200);
camera.rotation.order='YXZ';
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();

generate();
for(let a=0;a<NCX;a++)for(let c=0;c<NCZ;c++)buildChunk(a,c);

// ---- Player
const sx=WX/2|0,sz=WZ/2|0;
const p={x:sx+.5,y:heightAt(sx,sz)+2,z:sz+.5},v={x:0,y:0,z:0};
let yaw=0,pitch=0,onGround=false,fly=false,sel=0;
const W=.3,PH=1.8,EYE=1.62;
function hits(){
  for(let x=Math.floor(p.x-W);x<=Math.floor(p.x+W);x++)
  for(let y=Math.floor(p.y);y<=Math.floor(p.y+PH-.01);y++)
  for(let z=Math.floor(p.z-W);z<=Math.floor(p.z+W);z++)if(get(x,y,z))return true;
  return false;
}
function move(ax,d){
  p[ax]+=d;
  if(hits()){p[ax]-=d;if(ax==='y'&&d<0)onGround=true;v[ax]=0;}
  else if(ax==='y'&&d<0)onGround=false;
}

// ---- Input
const keys={};
const menu=document.getElementById('menu'),cv=renderer.domElement;
menu.onclick=()=>cv.requestPointerLock();
document.addEventListener('pointerlockchange',()=>{menu.style.display=document.pointerLockElement===cv?'none':'flex';});
addEventListener('mousemove',e=>{
  if(document.pointerLockElement!==cv)return;
  yaw-=e.movementX*.0022;pitch=Math.max(-1.55,Math.min(1.55,pitch-e.movementY*.0022));
});
addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code==='KeyF'){fly=!fly;v.y=0;document.getElementById('mode').textContent=fly?'Fly':'Walk';}
  const n=parseInt(e.key);if(n>=1&&n<=HOT.length)pick(n-1);
});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('wheel',e=>pick((sel+(e.deltaY>0?1:-1)+HOT.length)%HOT.length));
addEventListener('contextmenu',e=>e.preventDefault());

// ---- Hotbar
const hb=document.getElementById('hotbar');
HOT.forEach((b,i)=>{
  const s=document.createElement('div');s.className='slot';
  const ic=document.createElement('i');
  ic.style.backgroundImage=`url(${atlasURL})`;
  ic.style.backgroundSize='512px 32px';
  ic.style.backgroundPosition=`-${BT[b][2]*32}px 0`;
  s.appendChild(ic);hb.appendChild(s);
});
function pick(i){sel=i;[...hb.children].forEach((s,k)=>s.classList.toggle('on',k===i));}
pick(0);

// ---- Raycast (voxel DDA) + highlight
function raycast(o,d,max){
  let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),n=[0,0,0];
  const sxn=Math.sign(d.x),syn=Math.sign(d.y),szn=Math.sign(d.z);
  const dx=d.x?Math.abs(1/d.x):Infinity,dy=d.y?Math.abs(1/d.y):Infinity,dz=d.z?Math.abs(1/d.z):Infinity;
  let tx=d.x>0?(x+1-o.x)*dx:(o.x-x)*dx,ty=d.y>0?(y+1-o.y)*dy:(o.y-y)*dy,tz=d.z>0?(z+1-o.z)*dz:(o.z-z)*dz,t=0;
  while(t<=max){
    if(y>=0&&y<H&&get(x,y,z))return{x,y,z,n};
    if(tx<ty&&tx<tz){x+=sxn;t=tx;tx+=dx;n=[-sxn,0,0];}
    else if(ty<tz){y+=syn;t=ty;ty+=dy;n=[0,-syn,0];}
    else{z+=szn;t=tz;tz+=dz;n=[0,0,-szn];}
  }
  return null;
}
const box=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004,1.004,1.004)),new THREE.LineBasicMaterial({color:0x000000}));
box.visible=false;scene.add(box);
let target=null;
function aim(){
  const d=new THREE.Vector3();camera.getWorldDirection(d);
  target=raycast(camera.position,d,6);
  box.visible=!!target;
  if(target)box.position.set(target.x+.5,target.y+.5,target.z+.5);
}
addEventListener('mousedown',e=>{
  if(document.pointerLockElement!==cv||!target)return;
  if(e.button===0){if(target.y>0)setBlock(target.x,target.y,target.z,0);}
  else if(e.button===2){
    const x=target.x+target.n[0],y=target.y+target.n[1],z=target.z+target.n[2];
    const ov=x+1>p.x-W&&x<p.x+W&&y+1>p.y&&y<p.y+PH&&z+1>p.z-W&&z<p.z+W;
    if(!ov&&y<H&&!get(x,y,z))setBlock(x,y,z,HOT[sel]);
  }
});

// ---- Main loop
let last=performance.now(),fc=0,ft=0;
const posEl=document.getElementById('pos'),fpsEl=document.getElementById('fps');
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min((now-last)/1000,.05);last=now;
  const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);
  const sp=(keys.ControlLeft?8:(fly?10:4.5));
  let mx=-Math.sin(yaw)*f+Math.cos(yaw)*s,mz=-Math.cos(yaw)*f-Math.sin(yaw)*s;
  const l=Math.hypot(mx,mz)||1;v.x=mx/l*sp;v.z=mz/l*sp;
  if(fly){v.y=((keys.Space?1:0)-(keys.ShiftLeft?1:0))*sp;}
  else{v.y=Math.max(v.y-26*dt,-30);if(keys.Space&&onGround){v.y=8.5;onGround=false;}}
  move('x',v.x*dt);move('z',v.z*dt);move('y',v.y*dt);
  if(p.y<-20){p.x=sx+.5;p.z=sz+.5;p.y=heightAt(sx,sz)+2;v.y=0;}
  camera.position.set(p.x,p.y+EYE,p.z);camera.rotation.set(pitch,yaw,0);
  aim();renderer.render(scene,camera);
  fc++;ft+=dt;if(ft>=.5){fpsEl.textContent=Math.round(fc/ft);fc=0;ft=0;}
  posEl.textContent=`${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)}`;
}
requestAnimationFrame(loop);
