// 卍解 × 一剑山海 — 翼尖穿云气流：穿越云层带时翅膀附近出现风痕拖尾（复刻原版穿云观感）
// 每条风痕是一个面向相机的细长面片（CanvasTexture 白痕渐隐），加色混合；
// fork 未导出 Line 类材质，故用 Mesh+Quad 方案（全部走已导出类）。
export function createWingWind({T,scene,hero,cloudBand}){
  const BAND=cloudBand||{lo:230,hi:640};      // 云层带高度（城市 y）
  const PER=40;                               // 每侧风痕池深
  const SIDES=[[2.35,1.05,.25],[-2.35,1.05,.25]];
  const N=PER*SIDES.length;
  // 风痕贴图：横向白带，头亮尾淡
  const cvs=document.createElement('canvas');cvs.width=64;cvs.height=8;
  const gc=cvs.getContext('2d');
  const gr=gc.createLinearGradient(0,0,64,0);
  gr.addColorStop(0,'rgba(255,255,255,.95)');
  gr.addColorStop(.55,'rgba(235,245,255,.45)');
  gr.addColorStop(1,'rgba(220,235,255,0)');
  gc.fillStyle=gr;gc.fillRect(0,0,64,8);
  const tex=new T.CanvasTexture(cvs);
  if(tex.colorSpace!==undefined)tex.colorSpace=T.SRGBColorSpace;
  tex.needsUpdate=true;
  // 每条痕 1 quad = 6 顶点（两三角）
  const pos=new Float32Array(N*6*3);
  const col=new Float32Array(N*6*3);
  const uv=new Float32Array(N*6*2);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  geo.setAttribute('color',new T.BufferAttribute(col,3));
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));
  const mat=new T.MeshBasicMaterial({map:tex,vertexColors:true,transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false});
  const mesh=new T.Mesh(geo,mat);
  mesh.frustumCulled=false;mesh.renderOrder=60;
  scene.add(mesh);
  const streaks=[];
  for(let i=0;i<N;i++)streaks.push({head:new T.Vector3(),dir:new T.Vector3(),life:0,max:.42,on:false,side:i%SIDES.length});
  const v=new T.Vector3(),tmp=new T.Vector3(),last=new T.Vector3(),camDir=new T.Vector3(),side=new T.Vector3();
  let lastT=0,acc=0;
  const cameraRef={c:null};
  function spawn(){
    const now=performance.now()/1000;
    const hp=hero.position;
    let spd=0;
    if(lastT>0){ const ddt=Math.max(.001,now-lastT); spd=Math.hypot(hp.x-last.x,hp.z-last.z)/ddt;
      v.set((hp.x-last.x)/ddt,0,(hp.z-last.z)/ddt); }
    last.copy(hp);lastT=now;
    const inBand=hp.y>BAND.lo&&hp.y<BAND.hi;
    if(!(inBand&&spd>15))return;
    acc^=1; if(acc)return;                    // 隔帧补充，密度适中
    for(const s of streaks){
      if(s.on)continue;
      const o=SIDES[s.side];
      tmp.set(o[0],o[1],o[2]);
      if(hero.localToWorld)hero.localToWorld(tmp);else tmp.add(hp);
      if(!Number.isFinite(tmp.x))continue;
      s.head.copy(tmp);
      s.dir.copy(v).normalize();
      s.life=0;s.max=.34+Math.random()*.2;s.on=true;
      s.head.x+=(Math.random()-.5)*1.1;
      s.head.y+=(Math.random()-.5)*.8;
      s.head.z+=(Math.random()-.5)*1.1;
      break;
    }
  }
  function update(dt,camera){
    if(!hero||!hero.position)return;
    spawn();
    if(camera)cameraRef.c=camera;
    const cam=cameraRef.c;
    if(cam)camDir.set(0,0,-1).applyQuaternion(cam.quaternion);
    let k=0,ku=0,kc=0;
    for(const s of streaks){
      // UV 恒定（0/1 四角）
      const uvs=[0,0, 1,0, 1,1, 0,0, 1,1, 0,1];
      if(!s.on){
        for(let j=0;j<6;j++){pos[k]=pos[k+1]=pos[k+2]=0;col[kc]=col[kc+1]=col[kc+2]=0;k+=3;kc+=3;}
        for(let j=0;j<12;j++)uv[ku++]=j%2;
        continue;
      }
      s.life+=dt;
      const u=s.life/s.max;
      if(u>=1){s.on=false;continue;}
      const len=.6+u*2.9;
      const wid=.055+u*.05;
      const hx=s.head.x,hy=s.head.y,hz=s.head.z;
      const tx=hx-s.dir.x*len, ty=hy-s.dir.y*len, tz=hz-s.dir.z*len;
      // 面片短轴：cross(dir, camDir) 归一 —— 面向相机
      side.set(s.dir.y*camDir.z-s.dir.z*camDir.y, s.dir.z*camDir.x-s.dir.x*camDir.z, s.dir.x*camDir.y-s.dir.y*camDir.x);
      const sl=Math.hypot(side.x,side.y,side.z)||1;
      side.x/=sl;side.y/=sl;side.z/=sl;
      const w=wid;
      const ax=hx+side.x*w, ay=hy+side.y*w, az=hz+side.z*w;
      const bx=hx-side.x*w, by=hy-side.y*w, bz=hz-side.z*w;
      const cx2=tx+side.x*w, cy2=ty+side.y*w, cz2=tz+side.z*w;
      const dx2=tx-side.x*w, dy2=ty-side.y*w, dz2=tz-side.z*w;
      const A=(1-u)*(1-u)*.9;
      const quad=[[ax,ay,az,0],[bx,by,bz,0],[cx2,cy2,cz2,1],[ax,ay,az,0],[cx2,cy2,cz2,1],[dx2,dy2,dz2,1]];
      for(let j=0;j<6;j++){
        pos[k]=quad[j][0];pos[k+1]=quad[j][1];pos[k+2]=quad[j][2];k+=3;
        col[kc]=A*.9;col[kc+1]=A*.96;col[kc+2]=A;kc+=3;
        uv[ku++]=uvs[j*2];uv[ku++]=uvs[j*2+1];
      }
    }
    geo.attributes.position.needsUpdate=true;
    geo.attributes.color.needsUpdate=true;
    geo.attributes.uv.needsUpdate=true;
  }
  return {update,mesh,setBand(lo,hi){BAND.lo=lo;BAND.hi=hi;}};
}
