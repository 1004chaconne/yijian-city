// 地图东缘（城市建筑范围 ±2740 之外）：纯水域 + 东溟秘境群岛
// 全挂 cityRoot 下随城市整体平移；水面用椭圆盘严格限制在坡面内，绝不漫进城区
export function createCoast(root,T,span,{visual=true}={}){
  const A=.16,C=Math.cos(A),S=Math.sin(A);
  const log={};
  // 建筑最大范围 CityBounds.limit+500 = 2740；海湾近岸从 x=2900 起，留 160m 陆地缓冲
  const CX=5800,CZ=-500,RX=2900,RZ=4800;
  const ground=root.children.find(o=>o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'
    &&o.material&&o.material.map&&Math.abs(o.geometry.parameters.width-span*13)<2);
  if(!ground)return {frame(){},err:'ground not found'};
  const g=ground.geometry,p=g.attributes.position,orig=new Float32Array(p.array);
  const coastDepth=(X,Z)=>{
    const d=Math.hypot((X-CX)/RX,(Z-CZ)/RZ);
    if(d>1.06)return 0;
    // 水线窄带 0→6m 快速下沉，海盆 6→260m：开天门裂谷把海面压到 -103m 也远不触底，
    // 大浪/涌浪时海底沙盘绝不会穿出水面
    if(d>1.0){ const u=(1.06-d)/0.06; return 6*u*u*(3-2*u); }
    const u=Math.max(0,Math.min(1,(1.0-d)/0.16));
    return 6+254*u*u*(3-2*u);
  };
  for(let i=0;i<p.count;i++){
    const px=orig[i*3],py=orig[i*3+1];
    p.setZ(i,-coastDepth(px*C-py*S,-px*S-py*C));
  }
  p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  log.slope='ok';

  // 海底沙盘 v2：在盆地包围盒上均匀采样（不再借用地面网格——旧法只取 orig 前 79 行，
  // 盆地大部分区域无覆盖，劈海后 GIS 路网直接穿帮），全量盖住海域内的城市贴图。
  // Y 取「地面实际网格双线性插值面」与解析深度的高者再抬 0.5m：粗网格插值再糙也不露缝
  {
    const vertN=221;
    const EX=RX*1.12, EZ=RZ*1.12;
    const gp=g.parameters, gw=(gp.widthSegments||1)+1, gh=(gp.heightSegments||1)+1;
    const hw=gp.width/2, hh2=gp.height/2;
    const gzAt=(px,py)=>{
      const fx=Math.max(0,Math.min(gw-1.001,(px+hw)/gp.width*(gw-1)));
      const fy=Math.max(0,Math.min(gh-1.001,(hh2-py)/gp.height*(gh-1)));
      const ix=Math.floor(fx), iy=Math.floor(fy), tx=fx-ix, ty=fy-iy;
      const Z=(a,b2)=>p.getZ(b2*gw+a);
      return Z(ix,iy)*(1-tx)*(1-ty)+Z(ix+1,iy)*tx*(1-ty)+Z(ix,iy+1)*(1-tx)*ty+Z(ix+1,iy+1)*tx*ty;
    };
    const depthAt=new Float32Array(vertN*vertN);
    const sp=[],col=[],uv=[],idx=[];
    let seed2=77123;const rnd2=()=>{seed2=(Math.imul(seed2,1664525)+1013904223)>>>0;return seed2/4294967296;};
    for(let j=0;j<vertN;j++)for(let i=0;i<vertN;i++){
      const k=j*vertN+i;
      const px=CX-EX+2*EX*i/(vertN-1), py=CZ-EZ+2*EZ*j/(vertN-1);
      const depth=coastDepth(px*C-py*S,-px*S-py*C);
      depthAt[k]=depth;
      // 岸线浅水带压在水面之下，杜绝 +0.5m 沙盘边缘穿出海面；深海区保留 +0.5m 盖住地面网格
      const bz=Math.max(-depth,gzAt(px,py))+0.5;
      sp.push(px,py,depth>6?bz:Math.min(bz,-.08));
      uv.push(px/180,py/180);
      // 专用海床色分层：浅水暖沙 → 中水沙泥 → 深海蓝灰淤泥（与城市柏油彻底分离）
      const n=rnd2();let r,g,b;
      if(depth>60){ r=.14+n*.04; g=.22+n*.05; b=.29+n*.06; }
      else if(depth>12){ r=.30+n*.10; g=.34+n*.09; b=.33+n*.07; }
      else { const warm=n*.45+.5; r=.62+warm*.26; g=.56+warm*.20; b=.42+warm*.14; }
      col.push(r,g,b);
    }
    for(let j=0;j<vertN-1;j++)for(let i=0;i<vertN-1;i++){
      const a=j*vertN+i,b=a+1,c=a+vertN,d=c+1;
      // 盆内整格覆盖（含岸线过渡带）：只要格子里有水深就填，宁多勿漏——路网一丝都不能露
      if(depthAt[a]>.02&&depthAt[b]>.02&&depthAt[c]>.02&&depthAt[d]>.02){
        idx.push(a,c,b,b,c,d,a,b,d,b,d,c);
      }
    }
    // 海底沙盘 v15：盆地加深到 260m，裂谷 -103m 也绝不触底；
    // 专用程序化海床贴图（沙纹/深海淤泥 + 180m 平铺）与顶点色分层叠加，彻底脱离城市柏油贴图
    if(idx.length){
      const bedCvs=document.createElement('canvas');bedCvs.width=bedCvs.height=512;
      const bc=bedCvs.getContext('2d');
      bc.fillStyle='#dce6ea';bc.fillRect(0,0,512,512);
      let bs=48271;const brnd=()=>{bs=(Math.imul(bs,1664525)+1013904223)>>>0;return bs/4294967296;};
      // 水下沙纹 / 淤泥波痕（无直线、无网格、无车道线）
      for(let k=0;k<420;k++){
        const x=brnd()*512,y=brnd()*512,len=18+brnd()*76,amp=1.5+brnd()*5;
        bc.strokeStyle=brnd()<.5?'rgba(96,120,132,'+(.05+brnd()*.09)+')':'rgba(255,255,255,'+(.05+brnd()*.08)+')';
        bc.lineWidth=.7+brnd()*1.6;
        bc.beginPath();bc.moveTo(x,y);
        bc.quadraticCurveTo(x+len*.5,y-amp,x+len,y+(brnd()-.5)*amp);bc.stroke();
      }
      for(let k=0;k<900;k++){
        const x=brnd()*512,y=brnd()*512;
        bc.fillStyle='rgba(72,92,102,'+(.06+brnd()*.12)+')';
        bc.beginPath();bc.arc(x,y,.5+brnd()*1.6,0,Math.PI*2);bc.fill();
      }
      const bedTex=new T.CanvasTexture(bedCvs);
      bedTex.wrapS=bedTex.wrapT=T.RepeatWrapping;
      if(bedTex.colorSpace!==undefined)bedTex.colorSpace=T.SRGBColorSpace;
      bedTex.needsUpdate=true;
      const sg2=new T.BufferGeometry();
      sg2.setAttribute('position',new T.Float32BufferAttribute(sp,3));
      sg2.setAttribute('color',new T.Float32BufferAttribute(col,3));
      sg2.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      sg2.setIndex(idx);sg2.computeVertexNormals();
      const sm=new T.Mesh(sg2,new T.MeshLambertMaterial({map:bedTex,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
      sm.position.copy(ground.position);sm.quaternion.copy(ground.quaternion);sm.scale.copy(ground.scale);
      sm.name='东溟 · 海底沙盘';
      (ground.parent||root).add(sm);
      log.seabed='deepbed';
    }
  }

  let shoreTex=null;
  if(!visual){
    // 自然沙滩 + 白沫岸线：贴合椭圆岸缘，柔化柏油路面与照渊海之间的直线接缝
    const seg=224,bands=[.995,1.018,1.038,1.055,1.073,1.095];
    const pos=[],uv=[],idx=[];
    const ys=[.16,.30,.42,.36,.20,.10];
    for(let j=0;j<bands.length;j++)for(let i=0;i<=seg;i++){
      const a=i/seg*Math.PI*2,r=bands[j];
      pos.push(CX+Math.cos(a)*RX*r,ys[j],CZ+Math.sin(a)*RZ*r);
      uv.push(i/seg*10,j/(bands.length-1));
    }
    for(let j=0;j<bands.length-1;j++)for(let i=0;i<seg;i++){
      const a=j*(seg+1)+i,b=a+1,c=a+seg+1,d=c+1;
      idx.push(a,c,b,b,c,d);
    }
    const sg=new T.BufferGeometry();
    sg.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    sg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    sg.setIndex(idx);sg.computeVertexNormals();
    const cvs=document.createElement('canvas');cvs.width=256;cvs.height=512;
    const gc=cvs.getContext('2d');
    // UV.y=0（画布底部）朝海侧，UV.y=1（画布顶部）朝城市侧
    const grad=gc.createLinearGradient(0,512,0,0);
    grad.addColorStop(0.00,'rgba(110,196,208,0)');
    grad.addColorStop(0.12,'rgba(126,202,214,.34)');
    grad.addColorStop(0.28,'rgba(236,251,255,.88)');
    grad.addColorStop(0.40,'rgba(248,253,255,.96)');
    grad.addColorStop(0.52,'rgba(180,174,151,.82)');
    grad.addColorStop(0.72,'rgba(210,198,168,.90)');
    grad.addColorStop(0.92,'rgba(202,192,164,.36)');
    grad.addColorStop(1.00,'rgba(196,188,162,0)');
    gc.fillStyle=grad;gc.fillRect(0,0,256,512);
    let seed=91827;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let k=0;k<1400;k++){
      const x=rnd()*256,y=110+rnd()*240;
      const foam=y<300;
      gc.fillStyle=foam?'rgba(245,253,255,'+(.12+rnd()*.42)+')':'rgba(128,118,96,'+(.04+rnd()*.09)+')';
      gc.beginPath();gc.ellipse(x,y,foam?2+rnd()*11:1+rnd()*3,foam?.8+rnd()*2.4:.6+rnd()*1.4,0,0,Math.PI*2);gc.fill();
    }
    shoreTex=new T.CanvasTexture(cvs);
    shoreTex.wrapS=T.RepeatWrapping;shoreTex.wrapT=T.ClampToEdgeWrapping;
    if(shoreTex.colorSpace!==undefined)shoreTex.colorSpace=T.SRGBColorSpace;
    shoreTex.needsUpdate=true;
    const shoreMesh=new T.Mesh(sg,new T.MeshBasicMaterial({map:shoreTex,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.95}));
    shoreMesh.name='东溟 · 沙滩白沫岸线';shoreMesh.renderOrder=3;root.add(shoreMesh);
    log.shore='sand+foam';
  }

  if(visual){
  const tex=(w,h,fn,rep)=>{
    const cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;
    fn(cvs.getContext('2d'),w,h);
    const t=new T.CanvasTexture(cvs);
    if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);}
    if(t.colorSpace!==undefined)t.colorSpace=T.SRGBColorSpace;
    t.needsUpdate=true;return t;
  };
  // 照渊海配色：深青蓝底 + 细波纹（借用一剑山海海面色板）
  const seaTex=tex(512,512,(c,w,h)=>{
    // 纯色底 + 无缝波纹，避免渐变平铺出现棋盘格接缝
    c.fillStyle='#0e4c68';c.fillRect(0,0,w,h);
    let seed=13579;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<1100;i++){
      const x=rnd()*w,y=rnd()*h,l=14+rnd()*70;
      c.strokeStyle='rgba(170,228,242,'+(.04+rnd()*.10)+')';c.lineWidth=.8+rnd()*1.7;
      c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+l*.3,y-7*rnd(),x+l*.7,y+7*rnd(),x+l,y);c.stroke();
    }
    for(let i=0;i<160;i++){
      c.fillStyle='rgba(224,247,255,'+(.06+rnd()*.12)+')';
      c.fillRect(rnd()*w,rnd()*h,2+rnd()*14,.8+rnd()*1.5);
    }
  },26);
  const foamTex=tex(256,256,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    let seed=24680;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<260;i++){
      const x=rnd()*w,y=rnd()*h;
      c.strokeStyle='rgba(225,248,255,'+(.05+rnd()*.12)+')';c.lineWidth=1+rnd()*2;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+18+rnd()*22,y-6+rnd()*12,x+36+rnd()*38,y);c.stroke();
    }
  },16);

  // ---- 椭圆水面：已由照渊海(seaScene)全权接管——旧静态水面盘/泡沫盘是劈谷腔内的
  // 「条纹灰块」元凶（切开腔体时横在谷腔半空），v11 起不再创建，只保留岸线白沫环 ----
  const disk=new T.CircleGeometry(1,96);disk.rotateX(-Math.PI/2);
  // 岸线白沫环，柔化水面边界
  const shoreTex=tex(128,128,(c,w,h)=>{
    const r=c.createRadialGradient(64,64,42,64,64,62);
    r.addColorStop(0,'rgba(225,248,255,0)');r.addColorStop(.55,'rgba(220,246,255,.42)');
    r.addColorStop(.78,'rgba(195,238,250,.22)');r.addColorStop(1,'rgba(180,232,250,0)');
    c.fillStyle=r;c.fillRect(0,0,w,h);
  });
  const shore=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shoreTex,transparent:true,opacity:.75,depthWrite:false}));
  shore.rotation.x=-Math.PI/2;shore.position.set(CX,.32,CZ);shore.scale.set(RX*2.18,1,RZ*2.18);root.add(shore);

  // ---- 东溟秘境群岛（借用原作「远山霜枫 / 丹枫汀苍松 / 石门光柱」语汇）----
  const rock=new T.MeshLambertMaterial({color:0x586168}),cliff=new T.MeshLambertMaterial({color:0x3a434a});
  const mtn=new T.MeshLambertMaterial({vertexColors:true,color:0xffffff});
  const sand=new T.MeshLambertMaterial({color:0xcbbfa2});
  const pine=new T.MeshLambertMaterial({color:0x254b38}),pineHi=new T.MeshLambertMaterial({color:0x36674a});
  const maple=new T.MeshLambertMaterial({color:0xa6442c}),mapleHi=new T.MeshLambertMaterial({color:0xc26836});
  const trunkMat=new T.MeshLambertMaterial({color:0x6a3b28});
  const red=new T.MeshLambertMaterial({color:0x8e2822}),gold=new T.MeshLambertMaterial({color:0xc8a35a});
  const fall=new T.MeshBasicMaterial({color:0xc9f2ff,transparent:true,opacity:.68,depthWrite:false,side:T.DoubleSide});
  const portal=new T.MeshBasicMaterial({color:0x7ef0e0,transparent:true,opacity:.72,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});
  const ringTex=tex(128,128,(c,w,h)=>{
    const r=c.createRadialGradient(64,64,28,64,64,62);
    r.addColorStop(0,'rgba(235,250,255,0)');r.addColorStop(.35,'rgba(220,248,255,.48)');
    r.addColorStop(.6,'rgba(180,235,250,.2)');r.addColorStop(1,'rgba(180,235,250,0)');
    c.fillStyle=r;c.fillRect(0,0,w,h);
  });
  const ringGeo=new T.PlaneGeometry(1,1);ringGeo.rotateX(-Math.PI/2);
  let seed=777;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  function island(x,z,rad,height,kind){
    const s=rad/430,grp=new T.Group();grp.position.set(x,0,z);root.add(grp);
    // 沙滩基座 + 浪花环 + 仙雾环
    const beach=new T.Mesh(new T.CircleGeometry(1,32),sand);
    beach.rotation.x=-Math.PI/2;beach.position.y=.42;beach.scale.set(rad*1.24,1,rad*1.24);grp.add(beach);
    const ring=new T.Mesh(ringGeo,new T.MeshBasicMaterial({map:ringTex,transparent:true,opacity:.85,depthWrite:false}));
    ring.position.y=.46;ring.scale.set(rad*3.1,1,rad*3.1);grp.add(ring);
    const mist=new T.Mesh(ringGeo,new T.MeshBasicMaterial({map:ringTex,color:0x9fe8e0,transparent:true,opacity:.28,depthWrite:false,blending:T.AdditiveBlending}));
    mist.position.y=height*.25;mist.scale.set(rad*3.6,1,rad*3.6);grp.add(mist);
    // 山体：3 层错落锥体 + 海拔分层色（山脚青林 / 山腰灰岩 / 山顶浅雪）
    for(let k=0;k<3;k++){
      const rr=rad*(1-k*.24),hh=height*(.62+k*.2);
      const geo=new T.ConeGeometry(rr,hh,13,4);
      const pa=geo.attributes.position,col=new Float32Array(pa.count*3);
      for(let i=0;i<pa.count;i++){
        const vx=pa.getX(i),vy=pa.getY(i),vz=pa.getZ(i);
        if(Math.abs(vy)<hh*.49){
          const n=.86+.28*Math.sin(vx*.04+k*2.1)+.18*Math.cos(vz*.05-k);
          pa.setX(i,vx*n);pa.setZ(i,vz*n);
        }
        const t=Math.max(0,Math.min(1,(vy+hh*.5)/hh));
        const r=t<.38?.10+.44*t/1.14:.25+.55*(t-.38)/.62;
        const gg=t<.38?.24+.42*t/1.14:.31+.55*(t-.38)/.62;
        const b=t<.38?.16+.46*t/1.14:.33+.56*(t-.38)/.62;
        col[i*3]=r;col[i*3+1]=gg;col[i*3+2]=b;
      }
      geo.setAttribute('color',new T.BufferAttribute(col,3));
      geo.computeVertexNormals();
      const m=new T.Mesh(geo,mtn);
      m.position.set((k-1)*rad*.16,hh*.5-4*s+(k===1?-2*s:0),(k%2?1:-1)*rad*.12);
      m.castShadow=true;m.receiveShadow=true;grp.add(m);
    }
    // 苍松 + 霜枫（按岛尺寸等比放大）
    const trees=kind==='reef'?3:8+Math.floor(rnd()*5);
    for(let i=0;i<trees;i++){
      const a=rnd()*Math.PI*2,d=rad*(.2+rnd()*.56),ty=height*(.12+.42*(1-d/rad));
      const tg=new T.Group();tg.position.set(Math.cos(a)*d,ty,Math.sin(a)*d);
      const h=(9+rnd()*11)*s;
      const trunk=new T.Mesh(new T.CylinderGeometry(.7*s,1.1*s,h,6),trunkMat);
      trunk.position.y=h*.5;tg.add(trunk);
      const mapleTree=rnd()<.42;
      for(let j=0;j<3;j++){
        const cMat=mapleTree?(j%2?mapleHi:maple):(j%2?pineHi:pine);
        const crown=new T.Mesh(new T.IcosahedronGeometry(4.6*s-j*.9*s,1),cMat);
        crown.position.set((rnd()-.5)*2*s,h*.78+j*3.2*s,(rnd()-.5)*2*s);
        crown.scale.set(1.25,.58,1.25);tg.add(crown);
      }
      grp.add(tg);
    }
    // 瀑布
    if(kind!=='reef'){
      const f=new T.Mesh(new T.PlaneGeometry(rad*.24,height*.68),fall);
      f.position.set(rad*.16,height*.34,rad*.56);grp.add(f);
    }
    // 朱柱金顶古亭
    if(kind==='temple'||kind==='main'){
      const py=height*.66,px=-rad*.14,pz=-rad*.08;
      const base=new T.Mesh(new T.BoxGeometry(26*s,4*s,26*s),rock);base.position.set(px,py,pz);grp.add(base);
      for(const sx of [-1,1])for(const sz of [-1,1]){
        const col=new T.Mesh(new T.CylinderGeometry(.85*s,1*s,17*s,8),red);
        col.position.set(px+sx*10*s,py+10*s,pz+sz*10*s);grp.add(col);
      }
      const roof=new T.Mesh(new T.ConeGeometry(23*s,11*s,4),gold);
      roof.position.set(px,py+23*s,pz);roof.rotation.y=Math.PI/4;grp.add(roof);
      const tip=new T.Mesh(new T.SphereGeometry(1.6*s,8,6),gold);tip.position.set(px,py+29*s,pz);grp.add(tip);
    }
    // 秘境石门 + 冲天光柱
    if(kind==='gate'||kind==='main'){
      const px=rad*.48,pz=-rad*.32,py=height*.3;
      for(const sx of [-1,1]){
        const pil=new T.Mesh(new T.BoxGeometry(6*s,42*s,7*s),rock);
        pil.position.set(px+sx*11*s,py+21*s,pz);grp.add(pil);
      }
      const beam=new T.Mesh(new T.BoxGeometry(32*s,6*s,9*s),rock);beam.position.set(px,py+44*s,pz);grp.add(beam);
      const glow=new T.Mesh(new T.PlaneGeometry(18*s,38*s),portal);glow.position.set(px,py+21*s,pz+.2*s);grp.add(glow);
      const lightBeam=new T.Mesh(new T.CylinderGeometry(2*s,7*s,230*s,10,1,true),portal);
      lightBeam.position.set(px,py+125*s,pz);grp.add(lightBeam);
    }
    return grp;
  }
  // 东溟秘境群岛已按用户要求移除：这些装饰锥体悬在 -80m 海盆上方且不在
  // world.island.collide 的地形判定内（无碰撞体积），保留 island() 定义便于回退。
  } // visual

  // ---- 清场：原城市实例（含外圈 LOD/车流）会铺到 ±8200，必须把落入海湾的实例裁掉，
  //      否则海里会浮出一片楼顶碎片。只改实例矩阵为零尺度，不动任何共享文件。 ----
  // pad 1.14：车辆按每帧实时裁剪，且提前 14% 半径收车，杜绝车在海面/岸线白沫上行驶
  const inSea=(x,z)=>Math.hypot((x-CX)/RX,(z-CZ)/RZ)<1.14;
  const m=new T.Matrix4();
  function clipOne(o){
    let changed=false;
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m);
      if(inSea(m.elements[12],m.elements[14])){ m.elements.fill(0); o.setMatrixAt(i,m); changed=true; }
    }
    if(changed)o.instanceMatrix.needsUpdate=true;
  }
  let clipped=0;
  root.traverse(o=>{
    if(!o.isInstancedMesh||!o.instanceMatrix)return;
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m);
      if(inSea(m.elements[12],m.elements[14]))clipped++;
    }
    clipOne(o);
  });
  log.islands=0;log.sea=[CX,CZ,RX,RZ];log.clipped=clipped;

  let phase=0,clipAcc=0;
  return {
    frame(dt){
      if(visual){
        phase+=dt;
        seaTex.offset.x=(seaTex.offset.x+dt*.004)%1;
        seaTex.offset.y=(seaTex.offset.y+dt*.0025)%1;
        foamTex.offset.x=(foamTex.offset.x-dt*.006)%1;
        foamTex.offset.y=(foamTex.offset.y+dt*.0035)%1;
        portal.opacity=.55+.22*Math.sin(phase*1.7);
      }
      if(shoreTex)shoreTex.offset.x=(shoreTex.offset.x+dt*.0025)%1;
      // 车流每帧改写矩阵，必须每帧同步裁剪，否则 0.3s 窗口内会有车漂在海面上
      root.traverse(o=>{ if(o.isInstancedMesh&&o.instanceMatrix&&o.instanceMatrix.count===5000)clipOne(o); });
    },
    log,
    // 供 citylib 破坏系统继承同一份海盆高度真相（原版单一高度场对齐）
    basinDepth:(lx,lz)=>coastDepth(lx,lz),
  };
}
