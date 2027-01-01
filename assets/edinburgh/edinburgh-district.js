// 爱丁堡老城街区地面与街道铺装（独立于新宿 3x3 平铺，挂在 cityRoot 下）
// 建筑由 citylib.js 的 edinburghDistrict.cells 走同一 aftermath 破坏管线
// v43：地面按苏格兰 50cm LiDAR DTM 抬升（window.edinburghHeight），道路/路缘/标线随坡倾斜
// 数据署名见 ./CREDITS.txt、./THIRD_PARTY.md
export function createEdinburghDistrict(root,T,aftermath){
  const D=window.edinburghDistrict;
  if(!D||!D.cells)return {err:'no district data'};
  const OX=D.offset.x,OZ=D.offset.z,BX=D.bounds.x,BZ=D.bounds.z;
  const H=(x,z)=>{const v=window.edinburghHeight?window.edinburghHeight(x,z):0;return Number.isFinite(v)?v:0;};
  const log={cells:D.cells.length,lanes:D.lanes.length};
  const G=D.ground||{x0:OX-BX-90,z0:OZ-BZ-90,x1:OX+BX+90,z1:OZ+BZ+90};
  const gcx=(G.x0+G.x1)/2,gcz=(G.z0+G.z1)/2,gw=G.x1-G.x0,gd=G.z1-G.z0;
  const segX=Math.max(48,Math.round(gw/7.4)),segZ=Math.max(48,Math.round(gd/7.4));

  // 程序化雨后花岗岩/石板地面纹理（v43：冷灰调、更细密石板；v47：UV 改世界尺度）
  const cv=document.createElement('canvas');cv.width=cv.height=512;
  const c=cv.getContext('2d');
  c.fillStyle='#707376';c.fillRect(0,0,512,512);
  // v54：同一套石板排布同步画一张高度图（接缝深=槽、板面=凸），用来反推法线/粗糙度（湿石板高光）
  const hcv=document.createElement('canvas');hcv.width=hcv.height=512;
  const hc=hcv.getContext('2d');hc.fillStyle='#303030';hc.fillRect(0,0,512,512);
  let seed=90125;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const rows=40,h=512/rows;
  for(let r=0;r<rows;r++){
    let x=-(r%2)*8;
    while(x<512){
      const w=11+rnd()*14,v=Math.round(118+rnd()*26);
      c.fillStyle='rgb('+v+','+(v+2)+','+(v+5)+')';
      c.fillRect(x+.5,r*h+.5,w-1,h-1);
      c.fillStyle='rgba(210,220,230,'+(.02+rnd()*.04)+')';
      c.fillRect(x+.5,r*h+.5,w-1,1);
      const hh=Math.round(110+(v-118)*1.9);   // 板面高度随亮度变化，接缝留深
      hc.fillStyle='rgb('+hh+','+hh+','+hh+')';
      hc.fillRect(x+.5,r*h+.5,w-1,h-1);
      x+=w;
    }
  }
  for(let i=0;i<900;i++){
    c.fillStyle='rgba(25,27,30,'+(.03+rnd()*.08)+')';
    c.fillRect(rnd()*512,rnd()*512,1+rnd()*12,1+rnd()*4);
  }
  const tex=new T.CanvasTexture(cv);
  tex.colorSpace=T.SRGBColorSpace;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  // v47：外围草坡纹理（非核心街区不再铺满石材，避免整座山像采石场）
  const gv=document.createElement('canvas');gv.width=gv.height=512;
  const gc=gv.getContext('2d');
  gc.fillStyle='#5a614c';gc.fillRect(0,0,512,512);
  {
    let s2=771;const r2=()=>{s2=(Math.imul(s2,1664525)+1013904223)>>>0;return s2/4294967296;};
    for(let i=0;i<2600;i++){
      const g=Math.round(78+r2()*46);
      gc.fillStyle='rgba('+Math.round(g*.9)+','+g+','+Math.round(g*.74)+','+(.09+r2()*.18)+')';
      gc.fillRect(r2()*512,r2()*512,4+r2()*24,2+r2()*12);
    }
    for(let i=0;i<150;i++){
      gc.fillStyle='rgba(112,100,78,'+(.06+r2()*.12)+')';
      gc.beginPath();gc.ellipse(r2()*512,r2()*512,7+r2()*26,4+r2()*14,r2()*3,0,7);gc.fill();
    }
    for(let i=0;i<1100;i++){
      gc.fillStyle='rgba(134,146,100,'+(.05+r2()*.13)+')';
      gc.fillRect(r2()*512,r2()*512,1+r2()*3,1+r2()*2);
    }
  }
  const gtex=new T.CanvasTexture(gv);gtex.colorSpace=T.SRGBColorSpace;
  gtex.wrapS=gtex.wrapT=T.RepeatWrapping;gtex.repeat.set(2,2);
  // v47：直接用 LiDAR 网格建地面（顶点=高程表节点，8m 间距），按三角面分成 石板(核心区) / 草坡(外围) 两组材质
  const Tt=D.terrain||{x0:G.x0,z0:G.z0,step:8,nx:Math.round((G.x1-G.x0)/8)+1,nz:Math.round((G.z1-G.z0)/8)+1};
  const nx=Tt.nx,nz=Tt.nz,step=Tt.step,nv=nx*nz;
  const pos=new Float32Array(nv*3),uv=new Float32Array(nv*2);
  let hmin=1e9,hmax=-1e9;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const k=j*nx+i,x=Tt.x0+i*step,z=Tt.z0+j*step,y=H(x,z);
    pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=z;
    uv[k*2]=x/39.2;uv[k*2+1]=z/39.2;
    if(y<hmin)hmin=y;if(y>hmax)hmax=y;
  }
  const core=Tt.core||[Tt.x0+200,Tt.z0+200,Tt.x0+(nx-25)*step,Tt.z0+(nz-25)*step];
  const coreCx=(core[0]+core[2])*.5,coreCz=(core[1]+core[3])*.5;
  const coreHx=(core[2]-core[0])*.5+18,coreHz=(core[3]-core[1])*.5+18;
  // v48：城市掩膜（街道22m走廊+建筑轮廓内为石板，其余为草坡）
  let UB=null;
  if(Tt.urban){const s=atob(Tt.urban);UB=new Uint8Array(s.length);for(let i=0;i<s.length;i++)UB[i]=s.charCodeAt(i);}
  const pav=[],gr=[];
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){
    const a=j*nx+i,b=a+1,cc=a+nx,dd=cc+1;
    const mx=Tt.x0+(i+.5)*step,mz=Tt.z0+(j+.5)*step;
    const inCore=Math.abs(mx-coreCx)<coreHx&&Math.abs(mz-coreCz)<coreHz;
    const hAvg=(pos[a*3+1]+pos[b*3+1]+pos[cc*3+1]+pos[dd*3+1])*.25;
    const paved=UB?(UB[a]+UB[b]+UB[cc]+UB[dd]>=510):inCore;
    (paved||hAvg<.8?pav:gr).push(a,cc,b,b,cc,dd);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));
  geo.setIndex(pav.concat(gr));
  geo.addGroup(0,pav.length,0);
  geo.addGroup(pav.length,gr.length,1);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  // v54：由高度/颜色图生成法线图与粗糙度图（标准材质：湿石板/沥青的掠射高光与环境反射）
  const normalFromColor=(src,strength)=>{
    const S=src.width,HH=src.height,sd=src.getContext('2d').getImageData(0,0,S,HH).data;
    const out=document.createElement('canvas');out.width=S;out.height=HH;
    const octx=out.getContext('2d'),img=octx.createImageData(S,HH);
    const Hf=new Float32Array(S*HH);
    for(let i=0;i<S*HH;i++){const j=i*4;Hf[i]=(sd[j]*.299+sd[j+1]*.587+sd[j+2]*.114)/255;}
    for(let y=0;y<HH;y++)for(let x=0;x<S;x++){
      const xl=(x-1+S)%S,xr=(x+1)%S,yd=(y-1+HH)%HH,yu=(y+1)%HH;
      const dx=(Hf[y*S+xr]-Hf[y*S+xl])*strength,dy=(Hf[yu*S+x]-Hf[yd*S+x])*strength;
      const il=1/Math.sqrt(dx*dx+dy*dy+1),j=(y*S+x)*4;
      img.data[j]=Math.round((-dx*il*.5+.5)*255);
      img.data[j+1]=Math.round((dy*il*.5+.5)*255);
      img.data[j+2]=Math.round((il*.5+.5)*255);
      img.data[j+3]=255;
    }
    octx.putImageData(img,0,0);
    return out;
  };
  const roughFromHeight=(src,puddles)=>{
    const S=src.width,HH=src.height,sd=src.getContext('2d').getImageData(0,0,S,HH).data;
    const out=document.createElement('canvas');out.width=S;out.height=HH;
    const oc=out.getContext('2d'),img=oc.createImageData(S,HH);
    let s3=4242;const r3=()=>{s3=(Math.imul(s3,1664525)+1013904223)>>>0;return s3/4294967296;};
    for(let i=0;i<S*HH;i++){const j=i*4,lum=(sd[j]*.299+sd[j+1]*.587+sd[j+2]*.114)/255;
      let rv=.30+lum*.60+(r3()-.5)*.08;rv=Math.max(.26,Math.min(.92,rv));
      const b=Math.round(rv*255);img.data[j]=b;img.data[j+1]=b;img.data[j+2]=b;img.data[j+3]=255;}
    oc.putImageData(img,0,0);
    // 积水：低粗糙度软斑（接缝/低洼处更湿更亮）
    for(let i=0;i<puddles;i++){
      const x=r3()*S,y=r3()*HH,rad=12+r3()*44;
      const g=oc.createRadialGradient(x,y,rad*.08,x,y,rad);
      g.addColorStop(0,'rgba(74,74,74,.85)');g.addColorStop(.65,'rgba(96,96,96,.5)');g.addColorStop(1,'rgba(150,150,150,0)');
      oc.fillStyle=g;oc.beginPath();oc.ellipse(x,y,rad,rad*(.42+r3()*.5),r3()*3,0,7);oc.fill();
    }
    return out;
  };
  const mkTex=(canvas,repeat)=>{
    const t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=T.RepeatWrapping;
    if(repeat)t.repeat.set(repeat,repeat);
    return t;
  };
  const paveNrm=mkTex(normalFromColor(hcv,1.5),1);
  const paveRgh=mkTex(roughFromHeight(hcv,30),1);
  // v54：石板/草坡改标准材质（PBR 光照 + 法线浮雕 + 雨后高光）；自发光仅保留少量暗部托底
  const matPave=new T.MeshStandardMaterial({map:tex,normalMap:paveNrm,normalScale:new T.Vector2(.6,.6),roughnessMap:paveRgh,roughness:1.0,metalness:0.0,color:0xd2cfc8,envMapIntensity:.85,emissive:0x1b1f23,emissiveIntensity:.55});
  const matGrass=new T.MeshStandardMaterial({map:gtex,roughness:.96,metalness:0.0,color:0xbdc4ae,envMapIntensity:.3,emissive:0x151912,emissiveIntensity:.55});
  const ground=new T.Mesh(geo,[matPave,matGrass]);
  ground.receiveShadow=true;
  root.add(ground);
  aftermath&&aftermath.receive(matPave,36);
  aftermath&&aftermath.receive(matGrass,36);
  log.terrain=[+hmin.toFixed(2),+hmax.toFixed(2)];
  log.groundGrid=[nx,nz];
  log.paveTris=pav.length/6;log.grassTris=gr.length/6;

  // v51：道路/路缘改「贴合地形的带状网格」（沿中心线 8m 细分、横向 3 列采样 H）
  // 旧的平直 InstancedMesh 路条在坡上会切进山体，形成黑色大块
  const dashes=[];
  const plane=new T.PlaneGeometry(1,1);plane.rotateX(-Math.PI/2);
  const o=new T.Object3D(),mats=[];
  const mk=(list,col,em)=>{
    if(!list.length)return;
    const mat=new T.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:em==null?.10:em});mats.push(mat);
    const im=new T.InstancedMesh(plane,mat,list.length);
    im.frustumCulled=false;im.receiveShadow=true;
    for(let i=0;i<list.length;i++){
      const a=list[i];o.position.set(a.x,a.y,a.z);
      o.rotation.set(a.pitch||0,a.yaw,0,'YXZ');
      o.scale.set(a.w,1,a.l);o.updateMatrix();im.setMatrixAt(i,o.matrix);
    }
    im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();root.add(im);
    aftermath&&aftermath.receive(mat,36);
  };
  const COLS=3;
  function ribbon(width,yOff,mat){
    const verts=[],uvs=[],idx=[];
    for(const pts of D.lanes){
      const poly=[];
      for(let i=1;i<pts.length-1;i+=2)poly.push([pts[i],pts[i+1]]);
      for(let k=0;k+1<poly.length;k++){
        const x0=poly[k][0],z0=poly[k][1],x1=poly[k+1][0],z1=poly[k+1][1];
        const du=x1-x0,dv=z1-z0,len=Math.hypot(du,dv);
        if(len<.4||len>400)continue;
        const sub=Math.max(1,Math.ceil(len/8));
        const ux=du/len,uz=dv/len,nx=uz,nz=-ux;
        const base=verts.length/3;
        for(let s=0;s<=sub;s++){
          const t=s/sub,cx=x0+du*t,cz=z0+dv*t;
          for(let c=0;c<COLS;c++){
            const off=(c/(COLS-1)-.5)*width,px=cx+nx*off,pz=cz+nz*off;
            verts.push(px,H(px,pz)+yOff,pz);uvs.push(px/39.2,pz/39.2);
          }
        }
        for(let s=0;s<sub;s++)for(let c=0;c<COLS-1;c++){
          const a=base+s*COLS+c,b=a+1,c2=a+COLS,d=c2+1;
          idx.push(a,c2,b,b,c2,d);
        }
        if(len>7){
          // 中线虚线：每 8m 段取中点在中心线上
          for(let s=0;s<sub;s+=2){
            const t=(s+.5)/sub,mx=x0+du*t,mz=z0+dv*t;
            dashes.push({x:mx,z:mz,yaw:Math.atan2(du,dv),w:.24,l:2.2,y:H(mx,mz)+.11,pitch:-Math.atan2(H(x0+du*(s+1)/sub,z0+dv*(s+1)/sub)-H(x0+du*s/sub,z0+dv*s/sub),len/sub)});
          }
        }
      }
    }
    if(!verts.length)return;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(verts),3));
    g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uvs),2));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.receiveShadow=true;
    root.add(mesh);mats.push(mat);
    aftermath&&aftermath.receive(mat,36);
    return idx.length/3;
  }
  // v54：车行道/路缘改标准材质——雨后沥青低粗糙度（.40）吃低角度太阳与天光反射
  const curbMat=new T.MeshStandardMaterial({color:0x97948c,roughness:.78,metalness:0.0,envMapIntensity:.55,emissive:0x1f1e1a,emissiveIntensity:.55});
  const roadMat=new T.MeshStandardMaterial({map:tex,normalMap:paveNrm,normalScale:new T.Vector2(.55,.55),roughnessMap:paveRgh,roughness:1.0,metalness:0.0,color:0x7d828a,envMapIntensity:.9,emissive:0x14171b,emissiveIntensity:.6});
  const curbTris=ribbon(11.6,.05,curbMat);
  const roadTris=ribbon(9.2,.08,roadMat);
  mk(dashes,0xd9d3c2,.22);
  log.curbs=curbTris;log.roads=roadTris;log.dashes=dashes.length;

  // v43：老城街灯（细铁杆 + 暖黄灯罩），沿街两侧交错
  const lamps=[];
  let li=0;
  for(const pts of D.lanes){
    for(let i=1;i<pts.length-3;i+=2){
      li++;
      if(li%3)continue;
      const x0=pts[i],z0=pts[i+1],x1=pts[i+2],z1=pts[i+3];
      const du=x1-x0,dv=z1-z0,len=Math.hypot(du,dv);
      if(len<6||len>170)continue;
      const mx=(x0+x1)*.5,mz=(z0+z1)*.5;
      const nx=dv/len,nz=-du/len,side=(lamps.length%2?1:-1)*6.8;
      lamps.push([mx+nx*side,mz+nz*side,H(mx+nx*side,mz+nz*side)]);
    }
  }
  if(lamps.length){
    const box=new T.BoxGeometry(1,1,1);
    const pole=new T.InstancedMesh(box,new T.MeshLambertMaterial({color:0x1f2327}),lamps.length);
    const head=new T.InstancedMesh(box,new T.MeshBasicMaterial({color:0xd8c48e}),lamps.length);
    pole.frustumCulled=head.frustumCulled=false;pole.castShadow=true;
    const oo=new T.Object3D();
    for(let i=0;i<lamps.length;i++){
      const [x,z,y]=lamps[i];
      oo.position.set(x,y+2.4,z);oo.rotation.set(0,0,0);oo.scale.set(.16,4.8,.16);oo.updateMatrix();pole.setMatrixAt(i,oo.matrix);
      oo.position.set(x,y+4.86,z);oo.scale.set(.55,.4,.55);oo.updateMatrix();head.setMatrixAt(i,oo.matrix);
    }
    pole.instanceMatrix.needsUpdate=true;head.instanceMatrix.needsUpdate=true;
    root.add(pole,head);
    log.lamps=lamps.length;
  }
  log.center=[OX,OZ];
  return log;
}
