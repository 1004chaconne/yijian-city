// 卍解 × 一剑山海 — 世界适配器：把「新宿城」塞进一剑山海的引擎（自改 three fork）
// 由 index-QZw2uPju.js 的 loadWorld 钩子调用：await window.__cityHook(world)
let _libs=null;
import {createBankai} from './bankai-mode.js?v=24';
import {createHeroMyoo} from './hero-myoo.js?v=3';
import {createForms} from './forms.js?v=16';
import {createShinigami} from './shinigami.js?v=4';
import {createCoast} from './coast.js?v=16';
import {createTrueSea} from './true-sea.js?v=22';
import {createWingWind} from './wing-wind.js?v=1';
import {createEdinburghDistrict} from './edinburgh/edinburgh-district.js?v=13';
import {createStreetCrowd} from './city/crowd.js?v=3';
import {createLandmarks} from './city/landmarks.js?v=4';

// v55：v0.5 三时段光照（晴昼 / 夕阳 / 夜晚），默认 1 与 v54 夕照相一致
const LIGHT_MODES=[
  {sun:{color:0xffeedd,int:5.45},hemi:{sky:0xc8def5,gnd:0x9aa1a8,int:1.24},env:.56,dir:[-.56,1.05,-.7],mix:[0,0]},
  {sun:{color:0xffd6a0,int:6.1},hemi:{sky:0xa9c4f0,gnd:0x8f8b84,int:1.30},env:.64,dir:[-.66,.35,-.7],mix:[0,0]},
  {sun:{color:0x9ab6e6,int:1.35},hemi:{sky:0x4c6a96,gnd:0x1d2534,int:.88},env:.34,dir:[-.35,.62,-.7],mix:[.28,.62]}
];

// v56：三城元数据（新宿 / 秋叶原 / 纽约中城），数据按需加载，玩法层不接委托与限时挑战
const UNIT=.875;
export const DISTRICTS=[
  {id:'shinjuku',name:'新宿',
   names:['新都心展望塔','东口摩天商业大厦','西新宿金融中心','中央枢纽信息塔'],featured:[]},
  {id:'akihabara',name:'秋叶原',file:'./city/district-akihabara.js?v=1',
   names:['外神田电器会馆','昭和通商厦','昌平桥商务楼','东口数码中心'],featured:[]},
  {id:'midtown',name:'纽约中城',file:'./city/district-midtown.js?v=1',
   names:['中央广场商务塔','东河金融大厦','第五大道中心','时代枢纽大厦'],
   pois:{755:{key:'empire',h:387.8,name:'帝国大厦'},673:{key:'chrysler',h:279.1,name:'克莱斯勒大厦'}}}
];
const districtMeta=id=>DISTRICTS.find(d=>d.id===id)||DISTRICTS[0];

// 隐藏左上角地点/移速 HUD（青岚古径 / 驻足一档 · 0.0米/秒）——城市合成版不需要山海的地点播报
try{
  const _hudHide=document.createElement('style');
  _hudHide.textContent='#place,#height,#notice{display:none!important}';
  document.head.appendChild(_hudHide);
}catch(e){}

function buildThree(F){
  const M={};
  const flagMap={}, geos={};
  for(const [k,v] of Object.entries(F)){
    if(typeof v!=='function')continue;
    let inst=null;
    try{inst=new v();}catch(e){ try{inst=new v(1,1,1,8);}catch(e2){} }
    if(!inst||typeof inst!=='object')continue;
    for(const p in inst){ if(/^is[A-Z]/.test(p)&&inst[p]===true){ if(!flagMap[p])flagMap[p]=v; } }
    if(inst.isBufferGeometry&&inst.type&&!geos[inst.type])geos[inst.type]=v;
  }
  const findFn=(test)=>{ for(const v of Object.values(F)){ if(typeof v!=='function')continue; try{ let i; try{i=new v();}catch(e){i=new v(1,1,1,8);} if(test(i,v))return v; }catch(e){} } };
  const byFlag=(n,f)=>{ if(flagMap[f])M[n]=flagMap[f]; };
  ['Vector2|isVector2','Vector3|isVector3','Vector4|isVector4','Color|isColor','Euler|isEuler','Quaternion|isQuaternion',
   'Matrix4|isMatrix4','Box3|isBox3','Sphere|isSphere','Scene|isScene','Group|isGroup','InstancedMesh|isInstancedMesh',
   'PerspectiveCamera|isPerspectiveCamera','OrthographicCamera|isOrthographicCamera','WebGLRenderer|isWebGLRenderer',
   'DirectionalLight|isDirectionalLight','HemisphereLight|isHemisphereLight','FogExp2|isFogExp2',
   'MeshStandardMaterial|isMeshStandardMaterial','MeshBasicMaterial|isMeshBasicMaterial','MeshLambertMaterial|isMeshLambertMaterial',
   'MeshDepthMaterial|isMeshDepthMaterial','SpriteMaterial|isSpriteMaterial','ShaderMaterial|isShaderMaterial',
   'LineBasicMaterial|isLineBasicMaterial','PointsMaterial|isPointsMaterial',
   'Sprite|isSprite','Points|isPoints','InstancedBufferAttribute|isInstancedBufferAttribute','InstancedBufferGeometry|isInstancedBufferGeometry',
   'WebGLRenderTarget|isWebGLRenderTarget','DepthTexture|isDepthTexture','CanvasTexture|isCanvasTexture']
    .forEach(s=>{const [n,f]=s.split('|');byFlag(n,f);});
  M.Mesh=findFn(i=>i.isMesh&&!i.isInstancedMesh&&!i.isReflector&&!i.isSkinnedMesh);
  M.Object3D=findFn(i=>i.isObject3D&&!i.isMesh&&!i.isGroup&&!i.isLight&&!i.isCamera&&!i.isScene&&!i.isSprite);
  M.Texture=findFn(i=>i.isTexture&&!i.isDataTexture&&!i.isCanvasTexture&&!i.isDepthTexture&&!i.isRenderTargetTexture);
  M.DataTexture=findFn(i=>i.isDataTexture&&!i.isData3DTexture&&!i.isDataArrayTexture);
  // 精简 fork 的 DataTexture(RedFormat) 上传会撞 bindTexture target 冲突；
  // 用 CanvasTexture 承载同一份 Uint8Array，保留 needsUpdate 同步语义
  if(M.DataTexture){
    M.DataTexture=class{
      constructor(data,w,h){
        const cvs=document.createElement('canvas');cvs.width=w;cvs.height=h;
        const ctx=cvs.getContext('2d'),img=ctx.createImageData(w,h);
        const tex=new M.CanvasTexture(cvs);
        // v34：DataTexture 原生 flipY=false；CanvasTexture 默认 true 会让 prints 焦岩遮罩与 surface 上下翻转错位
        tex.flipY=false;
        const sync=()=>{
          if(!data)return;
          const d=img.data;
          for(let i=0,n=w*h;i<n;i++){const v=data[i],j=i*4;d[j]=v;d[j+1]=v;d[j+2]=v;d[j+3]=255;}
          // fork 的纹理上传闸门看 source.version（texture.version 单独增加不会触发重传）
          ctx.putImageData(img,0,0);tex.version++;tex.source.needsUpdate=true;
        };
        sync();
        Object.defineProperty(tex,'needsUpdate',{get(){return false;},set(v){if(v)sync();}});
        return tex;
      }
    };
  }
  // 注意：fork 的默认 BufferAttribute 是量化 Uint16 版；这里按“传 Float32 数组后仍是 Float32”挑真正的基类
  {
    const cands=[];
    for(const [k,v] of Object.entries(F)){
      if(typeof v!=='function')continue;
      try{ const a=new v(new Float32Array([-95,2.5,3]),3); if(a&&a.array instanceof Float32Array&&a.array[0]===-95&&typeof a.setXYZ==='function')cands.push([k,v]); }catch(e){}
    }
    let base=null;
    for(const [k,v] of cands){ for(const [k2,v2] of cands){ if(v2!==v&&Object.getPrototypeOf(v2)===v){ base=v; break; } } if(base)break; }
    if(!base&&cands.length)base=cands[0][1];
    if(base){ M.BufferAttribute=base; M.Float32BufferAttribute=cands.find(c=>c[1]!==base)?cands.find(c=>c[1]!==base)[1]:base; }
    else M.BufferAttribute=findFn(i=>i.isBufferAttribute&&!i.isInstancedBufferAttribute&&!i.isInterleavedBufferAttribute&&!i.isGLBufferAttribute);
  }
  M.BufferGeometry=findFn(i=>i.isBufferGeometry&&!i.isInstancedBufferGeometry&&i.type==='BufferGeometry');
  M.CatmullRomCurve3=findFn(i=>i.isCatmullRomCurve3);
  M.Frustum=findFn(i=>Array.isArray(i.planes)&&i.planes.length===6);
  for(const [t,fn] of Object.entries(geos)){ if(/Geometry$/.test(t))M[t]=fn; }
  if(M.CylinderGeometry&&!M.ConeGeometry){
    M.ConeGeometry=class extends M.CylinderGeometry{ constructor(radius=1,height=1,radialSegments=32,heightSegments=1,openEnded=false,thetaStart=0,thetaLength=Math.PI*2){ super(0,radius,height,radialSegments,heightSegments,openEnded,thetaStart,thetaLength); this.type='ConeGeometry'; } };
  }
  if(!M.TetrahedronGeometry&&M.OctahedronGeometry)M.TetrahedronGeometry=M.OctahedronGeometry;
  for(const v of Object.values(F)){ if(v&&typeof v==='object'&&typeof v.clamp==='function'&&typeof v.degToRad==='function'){M.MathUtils=v;break;} }
  const prim={};
  for(const [k,v] of Object.entries(F)){ if(typeof v==='number'||typeof v==='string'){ (prim[String(v)]||(prim[String(v)]=[])).push(k); } }
  const CONST={DoubleSide:2,BackSide:1,AdditiveBlending:2,RepeatWrapping:1000,MirroredRepeatWrapping:1002,LinearFilter:1006,LinearMipmapLinearFilter:1008,DynamicDrawUsage:35048,RedFormat:1028,RGBAFormat:1023,SRGBColorSpace:'srgb',HalfFloatType:1016,RGBADepthPacking:3201,PCFShadowMap:1};
  for(const [n,val] of Object.entries(CONST)){
    const hits=prim[String(val)];
    if(hits&&hits.length)M[n]=F[hits[0]];
    else if(typeof val==='number')M[n]=val;
  }
  // 贴图加载垫片（fork 未导出 TextureLoader）：统一走 CanvasTexture，
  // 绕开 fork 对 new Texture(HTMLImageElement) 的 bindTexture target 冲突（GIS 4096 WebP 花屏）
  M.TextureLoader=class{
    async loadAsync(url){
      const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img fail '+url));i.src=url;});
      const cvs=document.createElement('canvas');cvs.width=img.naturalWidth||img.width;cvs.height=img.naturalHeight||img.height;
      cvs.getContext('2d').drawImage(img,0,0);
      const t=new M.CanvasTexture(cvs); t.needsUpdate=true; return t;
    }
    load(url,onLoad){ this.loadAsync(url).then(t=>onLoad&&onLoad(t)).catch(e=>console.warn(e)); return new M.CanvasTexture(document.createElement('canvas')); }
  };
  return M;
}

function loadScript(src){
  return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=()=>rej(new Error('script fail '+src)); document.head.appendChild(s); });
}

// 按新宿原始 GIS 车道/树位铺 3D 道路、标线与草地：绕开 fork 对 4096 GIS 底图的花屏问题
function streetOverlay(root,T){
  const A=.16,C=Math.cos(A),S=Math.sin(A),span=CityBounds.span,unit=.875;
  const P=(u,v)=>({x:C*u+S*v,z:C*v-S*u});
  const curbs=[],roads=[],dashes=[],grass=[];
  const tiles=[];
  for(let iu=-2;iu<=2;iu++)for(let iv=-2;iv<=2;iv++)tiles.push([iu,iv,iu%2?-1:1,iv%2?-1:1]);
  for(const [iu,iv,sx,sz] of tiles){
    const ox=iu*span,oz=iv*span;
    for(const pts of window.__CITY__.lanes){
      for(let i=1;i<pts.length-3;i+=2){
        const px0=pts[i]*unit*sx,pz0=pts[i+1]*unit*sz,px1=pts[i+2]*unit*sx,pz1=pts[i+3]*unit*sz;
        const du=px1-px0,dv=pz1-pz0,len=Math.hypot(du,dv);
        if(len<.6||len>170)continue;
        const wdx=C*du+S*dv,wdz=C*dv-S*du;
        const m=P(ox+(px0+px1)*.5,oz+(pz0+pz1)*.5);
        const yaw=Math.atan2(wdx,wdz);
        curbs.push({x:m.x,z:m.z,yaw,w:13.6,l:len+.8,y:.025});
        roads.push({x:m.x,z:m.z,yaw,w:11.0,l:len+.3,y:.055});
        if(len>4.5)dashes.push({x:m.x,z:m.z,yaw,w:.32,l:Math.min(3.0,len*.42),y:.085});
      }
    }
    for(const [kind,px,pz,d] of window.__CITY__.props){
      if(kind!==0)continue;
      const p=P(ox+px*unit*sx,oz+pz*unit*sz);
      grass.push({x:p.x,z:p.z,yaw:0,w:3.2+Math.min(8,d*5),l:3.2+Math.min(8,d*5),y:.035});
    }
  }
  const plane=new T.PlaneGeometry(1,1);plane.rotateX(-Math.PI/2);
  const disc=new T.CircleGeometry(1,8);disc.rotateX(-Math.PI/2);
  const o=new T.Object3D();
  const mats=[];
  const mk=(list,geo,col,vary)=>{
    if(!list.length)return;
    const mat=new T.MeshLambertMaterial({color:vary?0xffffff:col});
    mats.push(mat);
    const im=new T.InstancedMesh(geo,mat,list.length);
    im.frustumCulled=false;im.receiveShadow=true;
    let cA=null,cB=null;
    if(vary){ cA=new T.Color(col);cB=new T.Color(vary); }
    for(let i=0;i<list.length;i++){
      const a=list[i];
      o.position.set(a.x,a.y,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(a.w,1,a.l);o.updateMatrix();
      im.setMatrixAt(i,o.matrix);
      if(cA)im.setColorAt(i,i%3?cA:cB);
    }
    im.instanceMatrix.needsUpdate=true;
    if(im.instanceColor)im.instanceColor.needsUpdate=true;
    im.computeBoundingSphere();root.add(im);
  };
  mk(grass,disc,0x4e6d3d,0x63814a);
  mk(curbs,plane,0x9a9b98);
  mk(roads,plane,0x3b3e44);
  mk(dashes,plane,0xdad6c4);
  return {curbs:curbs.length,roads:roads.length,dashes:dashes.length,grass:grass.length,mats};
}

// 近景地面：树池、井盖、路口斑马线、立体路缘、中央隔离护栏（全部按新宿真实 lanes/props 对齐）
function streetDetails(root,T,span){
  const A=.16,C=Math.cos(A),S=Math.sin(A),unit=.875;
  const P=(u,v)=>({x:C*u+S*v,z:C*v-S*u});
  const pits=[],lids=[],stripes=[],kerbs=[],posts=[],rails=[];
  const ends=new Map(),segList=[];
  for(let iu=-1;iu<=1;iu++)for(let iv=-1;iv<=1;iv++){
    const sx=iu%2?-1:1,sz=iv%2?-1:1,ox=iu*span,oz=iv*span;
    for(const [kind,px,pz] of window.__CITY__.props){
      if(kind!==0)continue;
      pits.push(P(ox+px*unit*sx,oz+pz*unit*sz));
    }
    for(let li=0;li<window.__CITY__.lanes.length;li++){
      const pts=window.__CITY__.lanes[li];
      let acc=0;
      for(let i=1;i<pts.length-1;i+=2){
        const x0=pts[i]*unit*sx,z0=pts[i+1]*unit*sz,x1=pts[i+2]*unit*sx,z1=pts[i+3]*unit*sz;
        const du=x1-x0,dv=z1-z0,len=Math.hypot(du,dv);
        if(len<.5||len>170)continue;
        const a=P(ox+x0,oz+z0),b=P(ox+x1,oz+z1);
        const yaw=Math.atan2(b.x-a.x,b.z-a.z), ux=(b.x-a.x)/len, uz=(b.z-a.z)/len;
        segList.push({x:a.x,z:a.z,ex:b.x,ez:b.z,yaw,len});
        for(const e of [a,b]){
          const k=Math.round(e.x/2)+'|'+Math.round(e.z/2);
          if(!ends.has(k))ends.set(k,{x:e.x,z:e.z,lanes:new Set()});
          ends.get(k).lanes.add(li);
        }
        acc+=len;
        if(acc>=44){acc=0;lids.push({x:(a.x+b.x)*.5-uz*2.1,z:(a.z+b.z)*.5+ux*2.1});}
        const px=-uz*6.45,pz=ux*6.45;
        kerbs.push({x:(a.x+b.x)*.5+px,z:(a.z+b.z)*.5+pz,yaw,w:.38,l:len+.25,y:.11});
        kerbs.push({x:(a.x+b.x)*.5-px,z:(a.z+b.z)*.5-pz,yaw,w:.38,l:len+.25,y:.11});
        if(iu===0&&iv===0&&len>40){
          const n=Math.floor(len/7);
          for(let j=0;j<n;j++){
            const t=(j+.5)/n,hx=a.x+(b.x-a.x)*t,hz=a.z+(b.z-a.z)*t;
            posts.push({x:hx,z:hz,yaw,y:.5});
            if(j<n-1)rails.push({x:hx+ux*len/n*.5,z:hz+uz*len/n*.5,yaw,l:len/n,y:.92});
          }
        }
      }
    }
  }
  // 路口斑马线：≥2 条道路交汇的端点，14m 半径去重后沿道路退 5.2m 横跨 9m 铺白条
  const used=new Map(),gk=(x,z)=>Math.floor(x/14)+'|'+Math.floor(z/14);
  for(const e of ends.values()){
    if(e.lanes.size<2)continue;
    let dup=false,gx=Math.floor(e.x/14),gz=Math.floor(e.z/14);
    for(let dx=-1;dx<=1&&!dup;dx++)for(let dz=-1;dz<=1;dz++){
      const arr=used.get((gx+dx)+'|'+(gz+dz));
      if(arr)for(const u of arr)if((u.x-e.x)**2+(u.z-e.z)**2<196){dup=true;break;}
    }
    if(dup)continue;
    const uk=gk(e.x,e.z);if(!used.has(uk))used.set(uk,[]);used.get(uk).push(e);
    let best=null,bd=1e9;
    for(const s of segList){
      for(const [ex,ez] of [[s.x,s.z],[s.ex,s.ez]]){
        const d=Math.hypot(ex-e.x,ez-e.z);
        if(d<bd&&d<4){bd=d;best=s;}
      }
    }
    if(!best)continue;
    const cx=e.x+Math.sin(best.yaw)*5.2,cz=e.z+Math.cos(best.yaw)*5.2;
    const nx=Math.cos(best.yaw),nz=-Math.sin(best.yaw);
    for(let k=-4;k<=4;k++)stripes.push({x:cx+nx*k*1.06,z:cz+nz*k*1.06,yaw:best.yaw});
  }
  const pitTex=drawnTexture(128,128,c=>{
    c.fillStyle='#b6b3aa';c.fillRect(0,0,128,128);
    c.fillStyle='#8f8c84';c.fillRect(8,8,112,112);
    c.fillStyle='#544c3f';c.fillRect(16,16,96,96);
    for(let i=0;i<160;i++){
      const g=70+Math.floor(((i*37)%50));
      c.fillStyle='rgba('+g+','+(g-6)+','+(g-18)+',.45)';
      c.fillRect(18+((i*53)%92),18+((i*29)%92),2+(i%3),1.5);
    }
    c.strokeStyle='rgba(40,38,34,.35)';c.lineWidth=2;c.strokeRect(7,7,114,114);
  });
  const lidTex=drawnTexture(128,128,c=>{
    c.fillStyle='#4b4e52';c.fillRect(0,0,128,128);
    c.strokeStyle='#666a70';c.lineWidth=5;c.beginPath();c.arc(64,64,56,0,7);c.stroke();
    c.strokeStyle='#3a3d41';c.lineWidth=3;
    for(const r of [42,28,14]){c.beginPath();c.arc(64,64,r,0,7);c.stroke();}
    for(let a=0;a<12;a++){
      const t=a*Math.PI/6;
      c.beginPath();c.moveTo(64+Math.cos(t)*16,64+Math.sin(t)*16);c.lineTo(64+Math.cos(t)*52,64+Math.sin(t)*52);c.stroke();
    }
    c.fillStyle='#7b8086';for(let a=0;a<4;a++){const t=a*Math.PI/2+.4;c.beginPath();c.arc(64+Math.cos(t)*59,64+Math.sin(t)*59,3,0,7);c.fill();}
  });
  const stripeTex=drawnTexture(64,64,c=>{
    c.fillStyle='#ebe8dc';c.fillRect(0,0,64,64);
    for(let i=0;i<180;i++){
      const g=150+((i*29)%70);
      c.fillStyle='rgba('+g+','+g+','+(g-8)+',.25)';
      c.fillRect((i*17)%64,(i*41)%64,2,2);
    }
  });
  const plane=new T.PlaneGeometry(1,1);plane.rotateX(-Math.PI/2);
  const box=new T.BoxGeometry(1,1,1),o=new T.Object3D();
  const dMats=[],groups=[];
  const build=(list,mat,fn,cast)=>{
    if(!list.length)return;
    const im=new T.InstancedMesh(cast?box:plane,mat,list.length);
    im.frustumCulled=false;im.castShadow=!!cast;im.receiveShadow=true;
    for(let i=0;i<list.length;i++){fn(o,list[i]);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
    im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();root.add(im);
    groups.push({im,list,fn,hidden:new Uint8Array(list.length)});
  };
  const flat=(list,tex,fn)=>{
    build(list,new T.MeshLambertMaterial({map:tex}),fn,false);
    if(list.length)dMats.push(groups[groups.length-1].im.material);
  };
  const solid=(list,col,fn)=>{
    build(list,new T.MeshLambertMaterial({color:col}),fn,true);
    if(list.length)dMats.push(groups[groups.length-1].im.material);
  };
  flat(pits,pitTex,(o,a)=>{o.position.set(a.x,.09,a.z);o.rotation.set(0,0,0);o.scale.set(2.2,1,2.2);});
  flat(lids,lidTex,(o,a)=>{o.position.set(a.x,.095,a.z);o.rotation.set(0,0,0);o.scale.set(1.1,1,1.1);});
  flat(stripes,stripeTex,(o,a)=>{o.position.set(a.x,.105,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.55,1,2.8);});
  solid(kerbs,0xb8b5ac,(o,a)=>{o.position.set(a.x,a.y,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(a.w,.22,a.l);});
  solid(posts,0xe4e2d9,(o,a)=>{o.position.set(a.x,a.y,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.12,1,.12);});
  solid(rails,0xe4e2d9,(o,a)=>{o.position.set(a.x,a.y,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.06,.14,a.l);});
  // v34：弹坑内的街景实例（护栏/路缘/白线/井盖）直接零尺度裁掉，避免随 receive() 顶点沉降横挂在坑沿
  const clip=(af)=>{
    if(!af||!af.broken)return;
    for(const g of groups){
      let changed=false;
      for(let i=0;i<g.list.length;i++){
        const a=g.list[i],hit=af.broken(a.x,a.z)?1:0;
        if(hit===g.hidden[i])continue;
        g.hidden[i]=hit;
        fnReset(o,a,g.fn,hit);
        o.updateMatrix();g.im.setMatrixAt(i,o.matrix);changed=true;
      }
      if(changed){g.im.instanceMatrix.needsUpdate=true;g.im.computeBoundingSphere();}
    }
  };
  function fnReset(o,a,fn,hit){fn(o,a);if(hit)o.scale.set(0,0,0);}
  return {pits:pits.length,lids:lids.length,crosswalk:stripes.length,kerbs:kerbs.length,guard:posts.length,mats:dMats,clip};
}

// 街区生活感：沿灯杆人行道摆自动贩卖机、便利店灯箱、街边海报牌
function streetLife(root,T,span,receive){
  const A=.16,C=Math.cos(A),S=Math.sin(A),unit=.875;
  const P=(u,v)=>({x:C*u+S*v,z:C*v-S*u});
  const vend=[],signs=[],boards=[];
  let seed=73421;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let iu=-1;iu<=1;iu++)for(let iv=-1;iv<=1;iv++){
    if(Math.abs(iu)+Math.abs(iv)>1)continue;
    const sx=iu%2?-1:1,sz=iv%2?-1:1,ox=iu*span,oz=iv*span;
    for(const [kind,px,pz] of window.__CITY__.props){
      if(kind!==1&&kind!==2&&kind!==4)continue;
      if(rnd()>.07)continue;
      const p=P(ox+px*unit*sx,oz+pz*unit*sz), side=rnd()<.5?1:-1;
      const q={x:p.x+side*1.75,z:p.z+side*.35,yaw:A+(rnd()-.5)*.45};
      const t=rnd();
      if(t<.42)vend.push(q); else if(t<.78)signs.push(q); else boards.push(q);
    }
  }
  const vendTex=drawnTexture(128,192,c=>{
    c.fillStyle='#f2f0e8';c.fillRect(0,0,128,192);
    c.fillStyle='#c5382e';c.fillRect(0,0,128,22);
    c.fillStyle='#2f6fa8';c.fillRect(0,22,128,8);
    const cols=['#d94a3a','#3d8bc4','#e6b23a','#4a9a6b','#e07b3c','#7955a8'];
    for(let r=0;r<5;r++)for(let k=0;k<6;k++){
      c.fillStyle=cols[(r*6+k)%cols.length];c.fillRect(8+k*19,38+r*20,14,16);
      c.fillStyle='rgba(255,255,255,.75)';c.fillRect(10+k*19,40+r*20,10,2);
    }
    c.fillStyle='#36393e';c.fillRect(14,146,100,34);
    c.fillStyle='#8b9096';c.fillRect(22,156,84,14);
  });
  const signTex=drawnTexture(128,192,c=>{
    c.fillStyle='#f5f2e8';c.fillRect(0,0,128,192);
    c.fillStyle='#d13a2f';c.fillRect(6,8,116,34);
    c.fillStyle='#fff';
    for(let k=0;k<3;k++){c.fillRect(14+k*34,16,24,4);c.fillRect(14+k*34,25,18,4);c.fillRect(14+k*34,33,22,3);}
    c.fillStyle='#f8f5ec';c.fillRect(6,50,116,94);
    c.fillStyle='#24578f';c.fillRect(6,50,116,16);
    c.fillStyle='#e8b53b';c.fillRect(6,66,116,6);
    c.fillStyle='#2a3542';
    for(let r=0;r<4;r++)for(let k=0;k<4;k++)c.fillRect(14+k*27,80+r*14,20-(r%2)*4,5);
    c.fillStyle='#3a8a5c';c.fillRect(6,152,116,32);
    c.fillStyle='#fff';for(let k=0;k<4;k++)c.fillRect(14+k*26,162,18,5);
  });
  const boardTex=drawnTexture(192,128,c=>{
    const g=c.createLinearGradient(0,0,192,128);
    g.addColorStop(0,'#2c5f96');g.addColorStop(.55,'#e2e8ef');g.addColorStop(1,'#e39b4b');
    c.fillStyle=g;c.fillRect(0,0,192,128);
    c.fillStyle='#f6f4ee';c.beginPath();c.arc(144,42,26,0,7);c.fill();
    c.fillStyle='#c93a30';c.fillRect(14,76,104,10);c.fillRect(14,94,72,8);
    c.fillStyle='#2a3440';c.fillRect(14,108,120,6);
  });
  const box=new T.BoxGeometry(1,1,1),o=new T.Object3D();
  const add=(list,mat,fn)=>{
    if(!list.length)return;
    const im=new T.InstancedMesh(box,mat,list.length);
    im.frustumCulled=false;im.castShadow=true;im.receiveShadow=true;
    for(let i=0;i<list.length;i++){fn(o,list[i]);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
    im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();root.add(im);
  };
  const face=(a,d)=>({x:a.x+Math.sin(a.yaw)*d,z:a.z+Math.cos(a.yaw)*d,yaw:a.yaw});
  const body=new T.MeshLambertMaterial({color:0xd8d7d0}),steel=new T.MeshLambertMaterial({color:0x5c6066});
  const lit=t=>new T.MeshBasicMaterial({map:t});
  const vm=lit(vendTex),sm=lit(signTex),bm=lit(boardTex);
  // 街边道具也跟随同一份弹坑高度场，避免坑内浮出自动售货机/广告牌
  if(receive)for(const m of [body,steel,vm,sm,bm])receive(m);
  add(vend,body,(o,a)=>{o.position.set(a.x,.98,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(1.15,1.96,.72);});
  add(vend,vm,(o,a)=>{const f=face(a,.37);o.position.set(f.x,1.02,f.z);o.rotation.set(0,f.yaw,0);o.scale.set(1.04,1.78,.03);});
  add(signs,steel,(o,a)=>{o.position.set(a.x,1.2,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.12,2.4,.12);});
  add(signs,body,(o,a)=>{o.position.set(a.x,2.55,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.92,1.42,.22);});
  add(signs,sm,(o,a)=>{const f=face(a,.12);o.position.set(f.x,2.55,f.z);o.rotation.set(0,f.yaw,0);o.scale.set(.84,1.32,.03);});
  add(boards,steel,(o,a)=>{o.position.set(a.x,1.15,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(.14,2.3,.14);});
  add(boards,body,(o,a)=>{o.position.set(a.x,2.55,a.z);o.rotation.set(0,a.yaw,0);o.scale.set(2.6,1.75,.16);});
  add(boards,bm,(o,a)=>{const f=face(a,.09);o.position.set(f.x,2.55,f.z);o.rotation.set(0,f.yaw,0);o.scale.set(2.48,1.64,.03);});
  return {vending:vend.length,signs:signs.length,boards:boards.length};
}

async function loadCityLibs(T){
  if(_libs)return _libs;
  window.THREE=T;
  window.__DISTRICTS__=window.__DISTRICTS__||{};
  const base=new URL('./city/', import.meta.url).href;
  await loadScript(base+'shinjuku.d1644a266718.js');
  window.__DISTRICTS__.shinjuku=shinjuku;   // 全局 const 登记进统一地图表
  await loadScript(base+'tokyo-shells.9f9a9caabbac.js');
  await loadScript(new URL('./edinburgh/edinburgh-street.js?v=3', import.meta.url).href);
  await loadScript(base+'citylib.js?v=30');
  await loadScript(base+'bankai.js?v=2');   // 改装：刀挂右手 + 导出手臂/前臂节点
  _libs=true;
  return _libs;
}

async function ensureDistrict(id){
  await loadCityLibs(window.THREE);
  const meta=districtMeta(id), store=window.__DISTRICTS__;
  if(meta.file){
    if(!store[meta.id])await loadScript(new URL(meta.file, import.meta.url).href);
    if(!(window.__DISTRICT_ASSETS__&&window.__DISTRICT_ASSETS__[meta.id]))
      await loadScript(new URL('./city/extras-'+meta.id+'.js?v=3', import.meta.url).href);
  }
  if(!store[meta.id])throw new Error('district data missing: '+meta.id);
  window.__CITY__=store[meta.id];
  window.__CITY_ID__=meta.id;
  window.__CITY_POIS__=meta.pois||null;
  return meta;
}

export async function install(world){
  const log={stage:'start'};
  window.__cityLog=log;
  try{
    const F=await import('./three-BUBko260.js?v=20');
    const T=buildThree(F);
    log.stage='three mapped';
    // v55：三时段光照（引擎每帧在 __CITY_TONE__ 段之后读取 globalThis.__CITY_LIGHT__）
    let cityLightMix=null;
    cityLightMix={value:new T.Vector2(0,0)};
    let hourMode=1;
    try{const h=Number(localStorage.getItem('city-hour'));if([0,1,2].includes(h))hourMode=h;}catch(e){}
    function setHour(i){
      if(![0,1,2].includes(i))return;
      hourMode=i;
      const m=LIGHT_MODES[i];
      globalThis.__CITY_LIGHT__={sun:{...m.sun},hemi:{...m.hemi},env:m.env,dir:[...m.dir]};
      if(cityLightMix)cityLightMix.value.set(m.mix[0],m.mix[1]);
      document.body.dataset.hour=String(i);
      try{localStorage.setItem('city-hour',String(i));}catch(e){}
      if(window.__city)window.__city.hour=i;
    }
    setHour(hourMode);
    await loadCityLibs(T);
    log.stage='citylib loaded';

    const scene=world.scene, camera=world.camera;
    // ---- 0) 阶段1(B路线)：保留引擎原生 renderer ----
    // world.sky 的 Ke.render 闭包持有创建时的 renderer 与 depthTexture(rawZ)，
    // 换 renderer 会让原生后期管线绑在旧上下文上，故直接复用 world.renderer。
    const renderer=world.renderer;
    log.aa='native';
    const nativeSkyRender=world.sky&&world.sky.render;
    log.nativeSkyRender=typeof nativeSkyRender;
    // ---- 1) 藏掉一剑山海的原世界（岛屿/海/遗迹/负钟鲲），保留 hero 与原灯光 ----
    log.all=scene.children.map(c=>c.type+':'+(c.name||'')+(c.visible?'':'(h)'));
    // 原灯光必须留在场景里供 Ke.render 的 Y()/sunAndFog 驱动，阶段1 由原生管线统一供光
    // 原版照渊海是无界海面（跟随相机）且其劈海不由城市代理接管 → 必须继续隐藏；
    // 城市旁的海由 true-sea 的有界照渊海提供（只画海面，不画岛群）。
    const HIDE_WORLD=/山雨与飞雪|东溟试剑岛|^潮 · |开天门 · 海啸飞沫|海沫与飞珠|醒海涡 · 青雾|裂潮湾 · 浪尖飞沫|^照渊海$|^破土 · 卷尘$|金阙 · 覆海神掌|天罡 · 回纹云门|燎原 · 翻云|火莲 · 迸绽|负钟鲲/;
    let hidden=0, nativeSun=null;
    for(const c of scene.children){
      if(c===world.hero.root||c===world.boss.root)continue;
      const nm=c.name||'';
      if(c.isDirectionalLight&&!nativeSun)nativeSun=c;
      if(HIDE_WORLD.test(nm)&&c.visible){c.visible=false;hidden++;}
    }
    if(nativeSun){
      nativeSun.castShadow=true;
      nativeSun.shadow.mapSize.set(2048,2048);
      Object.assign(nativeSun.shadow.camera,{left:-1400,right:1400,top:1400,bottom:-1400,near:100,far:5200});
      nativeSun.shadow.camera.updateProjectionMatrix();
      log.nativeSun='ok';
      // v54：收紧阴影窗口（治「飞行时地面一大块像云影的暗斑」）
      // 引擎每帧把正交窗口设为 ±(173+96Yo-45gt-79ho+82eo)，常态约 ±269m，且中心在镜头前约 107m；
      // 高空时几百栋高楼的长影在这个大框里叠成一整块暗区、框外无影，分界线像云影。
      // 这里不动引擎代码：包一层 updateProjectionMatrix，使投影矩阵按「上限」生成，
      // 相机属性仍保留引擎写的原值（引擎的 `Pe.right!==it` 短路判断照常成立）。
      try{
        const shc=nativeSun.shadow.camera;
        const cap=Math.max(60,parseFloat(new URLSearchParams(location.search).get('shadowCap')||'')||130);
        const origUpd=shc.updateProjectionMatrix.bind(shc);
        shc.updateProjectionMatrix=function(){
          const L=shc.left,R=shc.right,Tp=shc.top,B=shc.bottom,s=cap/Math.max(Math.abs(R),1);
          if(s<1){shc.left=L*s;shc.right=R*s;shc.top=Tp*s;shc.bottom=B*s;}
          origUpd();
          shc.left=L;shc.right=R;shc.top=Tp;shc.bottom=B;
        };
        // 高处淡出：镜头越高，阴影越淡（街面/低空保持原样）；引擎每帧写 shadow.intensity=.76+ho*.21
        const sh=nativeSun.shadow;let rawInt=sh.intensity;
        // v58：高空飞行彻底淡出阴影——±130m 阴影窗口随镜头扫过地面时整块街区明暗翻转（秋叶原地块抖动）
        const altFade=()=>{const h=camera.position.y-110;if(h<=0)return 1;const k=Math.max(0,1-h/160);return k*k;};
        Object.defineProperty(sh,'intensity',{configurable:true,enumerable:true,
          get(){return rawInt*altFade();},set(v){rawInt=v;}});
        log.shadowCap=cap;
      }catch(e){ log.shadowCapErr=String(e&&e.message||e).slice(0,120); }
    }
    world.hero.root.visible=true;
    if(world.boss.root)world.boss.root.visible=false;
    log.hidden=hidden;

    // ---- 2) 城市先建在独立场景里，再整体挂进它的场景（便于整体平移/隐藏）----
    const cityScene=new T.Scene();
    // 恢复原版地形弹坑系统：网格下压 + 焦土覆盖 shader（按 cityRoot.position 对齐，允许城市整体平移）
    const aftermath=window.createAftermath?window.createAftermath(cityScene):null;
    const view={scene:cityScene,camera,renderer,light:new T.Vector3(.56,1.13,-1.04).normalize(),center(){},resize(){},aftermath:aftermath?{terrain:aftermath.terrain,receive:(m,lift)=>aftermath.receive(m,lift),receiveDepth:m=>aftermath.receiveDepth&&aftermath.receiveDepth(m)}:null,street:false};
    const cityRoot=new T.Group(); cityRoot.name='CityRoot'; cityRoot.userData.city=true;
    scene.add(cityRoot);
    // B(新区块)：城市固定在花溪之外的新坐标带（海岛城市），不再跟随 hero 贴花溪
    const CITY_X=35000, CITY_Z=0;
    const origWorld={island:world.island,ocean:world.ocean,ruins:world.ruins};
    log.origWorld={island:!!origWorld.island,ocean:!!origWorld.ocean,ruins:!!origWorld.ruins};
    cityRoot.position.set(CITY_X,0,CITY_Z);
    if(aftermath&&aftermath.setOrigin)aftermath.setOrigin(cityRoot.position);

    // v56：可切换城市状态；districtNodes 只记录随城市重建的节点，
    // skyDome 与爱丁堡老城常驻，真海/东溟试剑岛挂主 scene 不受切换影响。
    let fx=null,city=null,cars=null,coast=null,streetClip=null,crowd=null,landmarks=null,seaWorld=null,refreshSigns=null,skylineParcels=[];
    let districtNodes=[],sky=null,street=[0,0],currentDistrict='shinjuku',switching=false;
    const CELL=40, bkey=(cx,cz)=>cx+'|'+cz;
    let bgrid=new Map();
    // bankai/forms 在 install 时取走 city 引用，用代理转发到当前城市
    const cityProxy={
      hit:(...a)=>city&&city.hit(...a),
      press:(...a)=>city&&city.press(...a),
      clearance:(...a)=>city?city.clearance(...a):0,
      update:(...a)=>city&&city.update(...a),
      lod:(...a)=>city&&city.lod(...a),
      reset:(...a)=>city&&city.reset(...a)
    };
    function collectAdded(fn){
      const before=new Set(cityRoot.children),ret=fn();
      for(const c of [...cityRoot.children])if(!before.has(c))districtNodes.push(c);
      return ret;
    }
    async function buildDistrictInto(id,first){
      const meta=await ensureDistrict(id);
      if(!first){
        if(aftermath)aftermath.reset();
        for(const n of districtNodes)cityRoot.remove(n);
        districtNodes=[];
      }
      const t0=performance.now();
      city=await buildCity(view);
      refreshSigns=null;skylineParcels=[];
      log.buildMs=Math.round(performance.now()-t0);
      const detail=window.__CITY_DETAIL__;
      const districtAssets=window.__DISTRICT_ASSETS__&&window.__DISTRICT_ASSETS__[meta.id];
      if(first)sky=skyDome(view);
      for(const c of [...cityScene.children]){
        cityScene.remove(c);
        if(c===sky)cityRoot.add(c);
        else{cityRoot.add(c);districtNodes.push(c);}
      }
      // 车流：沿用 citylib 自带 traffic()，挂 cityRoot 随城市整体平移
      collectAdded(()=>{ try{ cars=window.traffic(cityRoot,aftermath); log.cars='ok'; }
        catch(e){ log.carsErr=String(e&&e.message||e).slice(0,160); console.warn('[city] traffic',e); } });
      collectAdded(()=>{ try{ log.streetOverlay=streetDetails(cityRoot,T,CityBounds.span);
           streetClip=log.streetOverlay&&log.streetOverlay.clip;
           if(log.streetOverlay&&log.streetOverlay.mats)for(const m of log.streetOverlay.mats)aftermath&&aftermath.receive(m); }
        catch(e){ log.streetOverlayErr=String(e&&e.message||e).slice(0,160); console.warn('[city] streetDetails',e); } });
      collectAdded(()=>{ try{ log.streetLife=streetLife(cityRoot,T,CityBounds.span,aftermath&&aftermath.receive); }
        catch(e){ log.streetLifeErr=String(e&&e.message||e).slice(0,160); console.warn('[city] streetLife',e); } });
      // v55/v56：街道人群与地标按当前城市数据重建
      collectAdded(()=>{ try{
          crowd=createStreetCrowd({T,cityRoot,camera,renderer,span:CityBounds.span,lanes:window.__CITY__.lanes,
            broken:aftermath&&aftermath.broken,lightMix:cityLightMix});
          let cv=true;try{cv=localStorage.getItem('city-crowd-visible')!=='0';}catch(e){}
          crowd.setVisible(cv);
          log.crowd={streets:crowd.streets,visible:cv};
        }catch(e){ log.crowdErr=String(e&&e.message||e).slice(0,160); console.warn('[city] crowd',e); } });
      collectAdded(()=>{ try{
          const CA0=Math.cos(.16),SA0=Math.sin(.16);
          const featured=meta.pois?Object.entries(meta.pois).map(([slot,poi])=>{
            const cell=window.__CITY__.cells[+slot],rx=cell[0]*UNIT,rz=cell[1]*UNIT;
            return {x:CA0*rx+SA0*rz,z:CA0*rz-SA0*rx,name:poi.name};
          }):[];
          landmarks=createLandmarks({T,cityRoot,sectors:city.sectors,broken:aftermath&&aftermath.broken,
            names:meta.names,featured,districtName:meta.name});
          log.landmarks=landmarks.names;
        }catch(e){ log.landmarksErr=String(e&&e.message||e).slice(0,160); console.warn('[city] landmarks',e); } });
      // v57：秋叶原电器街屋顶霓虹招牌（随建筑损毁隐藏）
      if(districtAssets&&districtAssets.extras&&districtAssets.extras.districtSigns){
        collectAdded(()=>{ try{
          const coreShim=(city.sectors||[]).map(sec=>({x:sec.x,z:sec.z,list:(sec.list||[]).map(b=>{
            const src=b.source||b;
            return {x:b.x,z:b.z,w:b.w,h:b.h,l:b.l,yaw:b.yaw,office:b.office,tower:!!src.tower,
              slot:src.slot||0,flipX:src.flipX===undefined?1:src.flipX,flipZ:src.flipZ===undefined?1:src.flipZ,
              get dead(){return !!src.dead},get sunk(){return src.sunk||0}};
          })}));
          refreshSigns=districtAssets.extras.districtSigns(T,cityRoot,coreShim,detail,.16);
          log.districtSigns='ok';
        }catch(e){ log.districtSignsErr=String(e&&e.message||e).slice(0,160); console.warn('[city] districtSigns',e); } });
      }
      // v57：纽约中城帝国大厦 / 克莱斯勒大厦精细可破坏模型
      if(meta.pois&&districtAssets&&districtAssets.extras&&districtAssets.extras.skylineModels){
        collectAdded(()=>{ try{
          const parcels=[];
          for(const [slotStr,poi] of Object.entries(meta.pois)){
            const slot=+slotStr;let hit=null,best=1e9;
            for(const sec of city.sectors||[])for(const b of sec.list){
              if((b.source||b).slot!==slot)continue;
              const d=Math.hypot(b.x,b.z);
              if(d<best){best=d;hit=b}
            }
            if(!hit||best>CityBounds.span)continue;
            const src=hit.source||hit;
            hit.poi=src.poi=poi;hit.landmark=src.landmark=poi.name;
            hit.hiddenBySkyline=src.hiddenBySkyline=true;
            parcels.push(hit);
          }
          // 本地裁剪版 Three 缺 Matrix3：补最小逆转置实现供 intactShell 烘焙法线
          if(typeof T.Matrix3!=='function')T.Matrix3=class{
            constructor(){this.elements=[1,0,0,0,1,0,0,0,1]}
            getNormalMatrix(m){
              const a=m.elements,e=this.elements;
              const a00=a[0],a01=a[1],a02=a[2],a10=a[4],a11=a[5],a12=a[6],a20=a[8],a21=a[9],a22=a[10];
              const b01=a22*a11-a12*a21,b11=-a22*a10+a12*a20,b21=a21*a10-a11*a20;
              let det=a00*b01+a01*b11+a02*b21;if(!det){e.fill(0);return this}det=1/det;
              e[0]=b01*det;e[1]=(-a22*a01+a02*a21)*det;e[2]=(a12*a01-a02*a11)*det;
              e[3]=b11*det;e[4]=(a22*a00-a02*a20)*det;e[5]=(-a12*a00+a02*a10)*det;
              e[6]=b21*det;e[7]=(-a21*a00+a01*a20)*det;e[8]=(a11*a00-a01*a10)*det;
              return this;
            }
          };
          const storeShim=(a,x,z,phase,spread)=>{
            try{ spawnDust(CITY_X+x,CITY_Z+z,Math.max(3,spread*.35),1); }catch(e){}
          };
          const skylineLedger=districtAssets.extras.skylineModels(T,cityRoot,parcels,storeShim);
          skylineParcels=parcels.filter(p=>p.structure&&p.structure.groups&&p.structure.groups.length);
          const zero=new T.Matrix4().makeScale(0,0,0);
          for(const p of skylineParcels){
            if(p.batch)p.batch.setMatrixAt(p.id,zero);
            if(p.parts)for(let i=p.parts.first;i<p.parts.end;i++)p.parts.group.mesh.setMatrixAt(i,zero);
            if(p.source&&p.source.batch)p.source.batch.setMatrixAt(p.source.id,zero);
          }
          log.skyline=skylineLedger.state().map(x=>x.name+':'+x.parts);
        }catch(e){ log.skylineErr=String(e&&e.message||e).slice(0,200); console.warn('[city] skylineModels',e); } });
      }
      collectAdded(()=>{ try{ coast=createCoast(cityRoot,T,CityBounds.span,{visual:false}); log.coast=coast.log||'ok'; }
        catch(e){ log.coastErr=String(e&&e.message||e).slice(0,160); console.warn('[city] coast',e); } });
      // v32：把海盆深度注入 citylib 破坏系统，技能 patch 与海盆共用同一高度场
      if(aftermath&&aftermath.setBasin&&coast&&coast.basinDepth)aftermath.setBasin(coast.basinDepth);
      if(first){
        // v38：城西爱丁堡老城街区（常驻，不随城市切换移除）
        try{ log.edinburgh=createEdinburghDistrict(cityRoot,T,aftermath); }
        catch(e){ log.edinburghErr=String(e&&e.message||e).slice(0,160); console.warn('[city] edinburgh',e); }
        // 直接搬入一剑山海原版「照渊海 + 东溟试剑岛」，深度合成在城市凹陷海域内
        try{ seaWorld=createTrueSea({T,camera,cityRoot,renderer,hero:world.hero.root,heavenRef:()=>scene.userData&&scene.userData.heaven,islandScale:.72});
          /* 照渊海并回主 scene：共享主深度/后期；v36 原版出生岛整块平移进海域并启用 */
          if(seaWorld.setIsland)seaWorld.setIsland(true);
          if(seaWorld.mountToMainScene)seaWorld.mountToMainScene(scene);
          log.trueSea=seaWorld.log; }
        catch(e){ log.trueSeaErr=String(e&&e.message||e).slice(0,160); console.warn('[city] trueSea',e); }
      }
      rebuildBGrid();
      street=findStreet();
      log.street=street;
      currentDistrict=meta.id;
      log.district=meta.id;
      log.districtName=meta.name;
      log.cells=window.__CITY__.cells.length;
      return meta;
    }
    async function setDistrict(id){
      const meta=districtMeta(id);
      if(switching||meta.id===currentDistrict)return {id:currentDistrict,skipped:true};
      if(bankai&&bankai.active)return {id:currentDistrict,blocked:'bankai'};
      switching=true;
      try{
        await buildDistrictInto(meta.id,false);
        // 主角落到新城街道出生点（引擎后续帧继续接管姿态）
        const sx=CITY_X+street[0], sz=CITY_Z+street[1];
        try{ world.hero.root.position.set(sx,groundAt(sx,sz),sz); }catch(e){}
        const st={id:meta.id,name:meta.name,cells:log.cells,
          crowd:crowd?crowd.count:0,landmarks:landmarks?landmarks.names:[]};
        if(window.__city){
          Object.assign(window.__city,{city,cityRoot,crowd,landmarks,coast,street,district:meta.id});
          if(window.__city.setCrowdVisible)window.__city.setCrowdVisible(crowd&&crowd.visible!==false);
        }
        try{ localStorage.setItem('city-district',meta.id); }catch(e){}
        const btn=document.getElementById('districtBtn');
        if(btn)btn.textContent=meta.name;
        log.switches=(log.switches||0)+1;
        return st;
      }finally{switching=false;}
    }
    let initDistrict='shinjuku';
    try{const d=localStorage.getItem('city-district');if(DISTRICTS.some(x=>x.id===d))initDistrict=d;}catch(e){}
    await buildDistrictInto(initDistrict,true);

    // 灯光（原灯被藏；关掉 ACES 后按城市参数 2.3 / 1.0）
    const sunDir=new T.Vector3(.56,1.13,-1.04).normalize();
    // 阶段1：光照完全交还原版 Ke.render 的原灯，城市灯仅保留对象引用避免外部依赖报错
    const sun=new T.DirectionalLight(0xffefdf,0);
    sun.castShadow=false;
    sun.shadow.mapSize.set(3072,3072);
    Object.assign(sun.shadow.camera,{left:-1500,right:1500,top:1500,bottom:-1500,near:100,far:6500});
    sun.shadow.normalBias=.62; sun.shadow.bias=-.000082;
    if('radius' in sun.shadow)sun.shadow.radius=1.28;
    const hemi=new T.HemisphereLight(0xe4efff,0x9aa0ad,0);
    scene.add(sun,sun.target,hemi);
    renderer.shadowMap.enabled=true;
    if(T.PCFShadowMap!==undefined)renderer.shadowMap.type=T.PCFShadowMap;
    const fog=new T.FogExp2(0xd2e4f1,0);
    // 原生 V()/sunAndFog() 每帧按「花溪·青岚古径」坐标重写 fog.density/color（原版浓暖雾），
    // 城市公里级视距下会把楼群洗成灰白；城市模式彻底关掉几何雾，
    // 丝绢云与穿云气流仍由原生后期管线正常渲染。
    Object.defineProperty(fog,'density',{configurable:true,get(){return 0.000025;},set(){}}); // v59：几何雾压至 0.000025（4km 约 1%，街景保留层次）
    for(const k of ['setHex','set','setRGB','lerp','lerpColors','copy','multiply','multiplyScalar']){
      if(typeof fog.color[k]==='function')fog.color[k]=()=>fog.color;
    }
    scene.fog=fog;
    function aimSun(){
      const cx=cityRoot.position.x, cz=cityRoot.position.z;
      sun.target.position.set(cx,0,cz);
      sun.position.set(cx+sunDir.x*3000,sunDir.y*3000,cz+sunDir.z*3000);
      sun.target.updateMatrixWorld();
    }
    aimSun();

    // 近景地面：让原版 GIS 底图直接显示（CanvasTexture 垫片已修好 fork 上传问题）
    try{
      if(false){
      const span=CityBounds.span;
      const fine=drawnTexture(512,512,c=>{
        c.fillStyle='#74767a';c.fillRect(0,0,512,512);
        let seed=97531;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
        for(let i=0;i<42000;i++){const l=88+Math.round(rnd()*54);c.fillStyle='rgba('+l+','+l+','+(l+3)+',.55)';c.fillRect(rnd()*512,rnd()*512,1.6,1.6);}
        for(let i=0;i<46;i++){c.fillStyle='rgba(38,40,44,.07)';c.beginPath();c.ellipse(rnd()*512,rnd()*512,26+rnd()*70,16+rnd()*46,rnd()*3,0,7);c.fill();}
        for(let i=0;i<70;i++){c.fillStyle='rgba(150,150,152,.05)';c.beginPath();c.ellipse(rnd()*512,rnd()*512,10+rnd()*26,8+rnd()*18,rnd()*3,0,7);c.fill();}
        c.strokeStyle='rgba(30,31,34,.35)';c.lineWidth=1.2;
        for(let i=0;i<9;i++){c.beginPath();let x=rnd()*512,y=rnd()*512;c.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.5)*90;y+=(rnd()-.5)*90;c.lineTo(x,y);}c.stroke();}
      });
      fine.wrapS=fine.wrapT=T.RepeatWrapping;
      const rep2=span*13/9;
      fine.repeat.set(rep2,rep2);
      if(fine.colorSpace!==undefined)fine.colorSpace=T.SRGBColorSpace;
      fine.anisotropy=8;fine.needsUpdate=true;
      cityRoot.traverse(o=>{
        if(o.isMesh&&o.material&&o.material.type==='MeshLambertMaterial'&&o.material.map&&o.geometry&&o.geometry.type==='PlaneGeometry'){
          o.material.map=fine;o.material.color.setHex(0xc9ccd0);o.material.needsUpdate=true;
        }
      });
      }
    }catch(e){ console.warn('[city] ground detail',e); }
    // ---- 3) 找城市里的街道空点，用于对齐主角出生点 ----
    function findStreet(){
      const CELL=40, grid=new Map(), key=(cx,cz)=>cx+'|'+cz;
      for(const sec of city.sectors||[]) for(const b of sec.list){
        if(b.tree||b.dead)continue;
        const r=Math.hypot(b.w,b.l)*.5;
        const x0=Math.floor((b.x-r)/CELL), x1=Math.floor((b.x+r)/CELL);
        const z0=Math.floor((b.z-r)/CELL), z1=Math.floor((b.z+r)/CELL);
        for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){ const k=key(i,j); let a=grid.get(k); if(!a){a=[];grid.set(k,a);} a.push(b); }
      }
      const free=(px,pz,rad)=>{
        const cx=Math.floor(px/CELL), cz=Math.floor(pz/CELL);
        for(let i=cx-1;i<=cx+1;i++)for(let j=cz-1;j<=cz+1;j++){
          const arr=grid.get(key(i,j)); if(!arr)continue;
          for(const b of arr){
            if(b.dead)continue;
            const c=Math.cos(b.yaw), s=Math.sin(b.yaw), dx=px-b.x, dz=pz-b.z;
            const lx=dx*c-dz*s, lz=dx*s+dz*c;
            if(Math.abs(lx)<b.w*.5+rad&&Math.abs(lz)<b.l*.5+rad)return false;
          }
        }
        return true;
      };
      // 优先落在真实车道顶点上（否则开局常在街区空地，看不到道路与车流）
      const A0=.16,C0=Math.cos(A0),S0=Math.sin(A0),cand=[];
      for(const pts of window.__CITY__.lanes)for(let i=1;i<pts.length-1;i+=2){
        const u=pts[i]*.875,v=pts[i+1]*.875;
        const x=C0*u+S0*v,z=C0*v-S0*u,r=Math.hypot(x,z);
        if(r<320)cand.push([x,z,r]);
      }
      cand.sort((a,b)=>a[2]-b[2]);
      for(const [x,z] of cand)if(free(x,z,1.2))return [x,z];
      for(let r=0;r<220;r+=3)for(let a=0;a<Math.PI*2;a+=Math.PI/16){
        const x=Math.cos(a)*r, z=Math.sin(a)*r;
        if(free(x,z,2.2))return [x,z];
      }
      return [0,0];
    }
    let placed=false, placedAt=[0,0], placeStart=0, lastHero=[0,0];
    function inHome(){
      const intro=document.getElementById('intro');
      return !!(intro&&intro.offsetWidth>0);
    }
    function place(){
      // B(新区块)：城市位置固定，只在首次设置并瞄准太阳
      // 出生点走引擎自身的点位 pose（game-O5 的 spring 点已改到城市街道），不再手改 root.position
      if(!placed){ cityRoot.position.set(CITY_X,0,CITY_Z); aimSun(); placed=true; placedAt=[CITY_X,CITY_Z]; log.placedAt=[CITY_X,CITY_Z]; }
      lastHero[0]=world.hero.root.position.x; lastHero[1]=world.hero.root.position.z;
    }

    // ---- 4) 阶段1(B路线)：恢复引擎原生后期管线，不再另建 skyGate quad ----
    // Ke.render 原生就包含天穹 GLSL、丝绢云、airTex/wingTex/wingZ 按 rawZ 深度合成穿云气流。
    let skyGate=null;
    log.skyGate='native-Ke.render';
    scene.background=null;
    scene.traverse(o=>{ if(o.isMesh&&o.material&&o.material.uniforms&&o.material.uniforms.clock&&o.geometry&&o.geometry.type==='SphereGeometry')o.visible=false; });
    // j0 复刻（boot 原版劈云数学）：heaven 状态 -> skyAxis/skyCut；clockT/rays 每帧驱动
    let gateSkyState=null;   // 兜底：引擎未写 scene.userData.heaven 时用自己的 cleave 钩子状态
    const _sme=(a,b,c)=>{const x=Math.min(1,Math.max(0,(a-b)/(c-b)));return x*x*(3-2*x);};
    const _skyAxis=new T.Vector4(), _skyCut=new T.Vector4(), _eyeV=new T.Vector3();
    function driveSkyUniforms(dt,tSky){
      if(!skyGate)return;
      const u=skyGate.uniforms;
      _eyeV.copy(camera.position);
      u.eye.value.copy(_eyeV);
      u.clockT.value=tSky;
      // 原版 rays：tan(fov/2) 各向异性 × 相机世界矩阵（boot He() 同款）
      const be=Math.tan(camera.fov*Math.PI/360), el=u.rays.value.elements;
      u.rays.value.setFromMatrix4(camera.matrixWorld);
      el[0]*=be*camera.aspect;el[1]*=be*camera.aspect;el[2]*=be*camera.aspect;
      el[3]*=be;el[4]*=be;el[5]*=be;
      // 原版 j0：scene.userData.heaven 由引擎施法时写入；兜底用 __onGateCleave 记录的状态
      let hv=scene.userData?scene.userData.heaven:null;
      if(gateSkyState){ gateSkyState.age+=dt; if(gateSkyState.age>64)gateSkyState=null; }
      if(!hv)hv=gateSkyState;
      if(!hv||hv.age>=64||hv.age<=-2){ _skyCut.set(0,0,0,0); }
      else{
        const {x,z,dx,dz,age,length}=hv;
        const dxn=dx||1,dzn=dz||0;
        const h=Math.max(0,Math.min(length||2600,(_eyeV.x-x)*dxn+(_eyeV.z-z)*dzn));
        const d=Math.hypot(_eyeV.x-x-dxn*h,_eyeV.z-z-dzn*h);
        const S=(1-_sme(d,5200,11000))*(1-_sme(age,48,64));
        const V=(hv.light||1)*(1-_sme(d,1350,4000));
        _skyAxis.set(x,z,dxn,dzn);_skyCut.set(age,S,V,length||2600);
      }
      u.skyAxis.value.copy(_skyAxis);
      u.skyCut.value.copy(_skyCut);
    }
    // 阶段1：色调映射与分辨率交还原版 Ke.render / Ke.size 统一管理，避免城市侧覆盖后期参数
    let myoo=null;
    try{ const {loadGLB}=await import('./glb-loader.js?v=14'); myoo=await loadGLB(T,'./assets/models/myoo_stand5.glb?v=8'); log.myoo=Object.keys(myoo.parts); }
    catch(e){ log.myooErr=String(e&&e.message||e).slice(0,160); console.warn('[city] myoo glb',e); }
    // 刀刃材质：fork 无色调映射，金属高光会被太阳打到过曝成白/橙块 → 改成低金属高粗糙的哑光银
    try{ for(const m of (myoo&&myoo.materials)||[]) if(m.name==='Blade'){ m.metalness=.18; m.roughness=.74; m.color.setHex(0x8f96a0); } }catch(e){}
    // stand5 的腿网格局部 t=0、与 legR(216)/legL(-178) 同轴且双脚底 y=0，无需运行时位移补偿；
    // glbLimb() 用 root.position.y=130.5 作为踝高即可。
    const bankai=createBankai({world,T,city:cityProxy,cityRoot,scene,camera,renderer,dust:spawnDust,myoo,cars});
    const shinigami=createShinigami(world,T);
    window.__shinigami=shinigami; shinigami.set(true);
    const forms=createForms({world,T,scene,camera,cityRoot,bankai});
    // 阶段1(B路线)：穿云气流改由原生 airTex/wingTex/wingZ 合成，停用自制风痕
    let wingWind=null;
    log.wingWind='native-airTex';
    let lastFrameT=0;
    // 只做城市状态更新，渲染/后期整帧交还原版 Ke.render（含 depthTexture rawZ 与天空/云/气流合成）
    world.sky.render=function(le,be,ge,Re,We,$e,Fe,Te,mt){
      place();
      const now=performance.now();
      const dt=Math.min(.05,Math.max(.001,(now-lastFrameT)/1000)); lastFrameT=now;
      // 天气昼夜心跳仍由引擎 scene.userData.weather 自己推进；这里只驱动城市侧动画
      try{ cityProxy.update(dt, fx&&fx.chip); }catch(e){}
      let fp;
      try{
        fp=(bankai.active&&bankai.body)?bankai.body:{x:world.hero.root.position.x-cityRoot.position.x,z:world.hero.root.position.z-cityRoot.position.z};
        cityProxy.lod(fp.x,fp.z,dt);
      }catch(e){ fp={x:0,z:0}; }
      try{ if(cars)cars.update(dt,now,fp.x,fp.z); }catch(e){}
      try{ if(crowd)crowd.update(now/1000,{x:world.hero.root.position.x,z:world.hero.root.position.z,yaw:0},dt); }catch(e){}
      try{ if(landmarks)landmarks.update(now/1000); }catch(e){}
      try{ if(refreshSigns)refreshSigns(); }catch(e){}
      try{ if(skylineParcels.length)for(const p of skylineParcels){
        const row=p.structure;if(row&&row.started&&!row.done)row.break(row.dx||1,row.dz||0,dt,skylineChip);
      } }catch(e){}
      try{ if(coast)coast.frame(dt); }catch(e){}
      try{ updateSmoke(dt); }catch(e){}
      try{ bankai.frame(); }catch(e){ console.warn('[bankai] frame',e); }
      try{ forms.frame(); }catch(e){ console.warn('[forms] frame',e); }
      try{ shinigami.frame(); }catch(e){}
      try{ updateExplosions(dt); }catch(e){}
      if(nativeSkyRender)nativeSkyRender.call(world.sky,le,be,ge,Re,We,$e,Fe,Te,mt);
      // 照渊海与东溟试剑岛：原生后期合成之后叠画（椭圆 clip 内），保留城市/云/气流后期
      try{ if(seaWorld)seaWorld.frame(dt); }catch(e){ console.warn('[city] seaWorld.frame',e); }
    };

    // ---- 5) 世界接口换成"平地城市"适配器 ----
    const noop=()=>{};
    // 建筑碰撞（主角 0.45m 圆 vs 建筑 OBB，世界坐标 -> 城市本地坐标）
    function rebuildBGrid(){
      bgrid=new Map();
      for(const sec of (city&&city.sectors)||[]) for(const b of sec.list){
        if(b.tree||b.dead)continue;
        const r=Math.hypot(b.w,b.l)*.5;
        const x0=Math.floor((b.x-r)/CELL),x1=Math.floor((b.x+r)/CELL);
        const z0=Math.floor((b.z-r)/CELL),z1=Math.floor((b.z+r)/CELL);
        for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){ const k=bkey(i,j); let a=bgrid.get(k); if(!a){a=[];bgrid.set(k,a);} a.push(b); }
      }
    }
    rebuildBGrid();
    function collideBuildings(to,radius){
      if(!to||!Number.isFinite(to.x)||!Number.isFinite(to.z))return false;
      const ox=cityRoot.position.x, oz=cityRoot.position.z;
      const px=to.x-ox, pz=to.z-oz, cx=Math.floor(px/CELL), cz=Math.floor(pz/CELL);
      let hit=false;
      for(let i=cx-1;i<=cx+1;i++)for(let j=cz-1;j<=cz+1;j++){
        const arr=bgrid.get(bkey(i,j)); if(!arr)continue;
        for(const b of arr){
          if(b.dead)continue;
          if(to.y>(b.y||0)+b.h+2.2)continue;   // 明确高过楼顶/女儿墙才允许飞越；低空贴楼身一律实体碰撞
          const c=Math.cos(b.yaw), s=Math.sin(b.yaw), dx=px-b.x, dz=pz-b.z;
          let lx=dx*c-dz*s, lz=dx*s+dz*c;
          const hw=b.w*.5+radius, hl=b.l*.5+radius;
          if(Math.abs(lx)>=hw||Math.abs(lz)>=hl)continue;
          const ox2=hw-Math.abs(lx), oz2=hl-Math.abs(lz);
          if(ox2<oz2)lx=lx<0?-hw:hw; else lz=lz<0?-hl:hl;
          const nx=b.x+lx*c+lz*s, nz=b.z-lx*s+lz*c;
          to.x=nx+ox; to.z=nz+oz; hit=true;
          return hit; // 一次只解一栋，下一帧继续推
        }
      }
      return hit;
    }
    // ---- 爆炸特效 + 地面焦痕（九剑/斩空/技能砸城时触发）----
    let fireTex=null,smokeTex=null;
    try{
      fireTex=drawnTexture(128,128,c=>{
        const g=c.createRadialGradient(64,64,2,64,64,62);
        g.addColorStop(0,'rgba(255,255,245,1)');g.addColorStop(.22,'rgba(255,228,150,.95)');
        g.addColorStop(.5,'rgba(255,140,40,.72)');g.addColorStop(.8,'rgba(180,50,10,.28)');g.addColorStop(1,'rgba(80,20,0,0)');
        c.fillStyle=g;c.fillRect(0,0,128,128);
      });
      smokeTex=drawnTexture(128,128,c=>{
        const g=c.createRadialGradient(64,64,4,64,64,62);
        g.addColorStop(0,'rgba(60,58,56,.75)');g.addColorStop(.55,'rgba(50,48,46,.4)');g.addColorStop(1,'rgba(40,38,36,0)');
        c.fillStyle=g;c.fillRect(0,0,128,128);
      });
    }catch(e){}
    const explosions=[]; const scorches=[]; const explGeo=new T.PlaneGeometry(1,1);
    function addScorch(wx,wz,r){
      try{
        const m=new T.MeshBasicMaterial({color:0x1b1816,transparent:true,opacity:.62,depthWrite:false,fog:true});
        const mesh=new T.Mesh(new T.CircleGeometry(1,30),m);
        mesh.rotation.x=-Math.PI/2; mesh.position.set(wx,0.32,wz); mesh.scale.set(r,r,1); mesh.renderOrder=1;
        scene.add(mesh); scorches.push(mesh);
        if(scorches.length>48){ const old=scorches.shift(); scene.remove(old); old.geometry.dispose(); old.material.dispose(); }
      }catch(e){}
    }
    function spawnExplosion(wx,wy,wz,radius){
      try{
        const g=new T.Group(); g.position.set(wx,wy,wz); scene.add(g);
        const fireMat=new T.MeshBasicMaterial({map:fireTex,transparent:true,opacity:.95,depthWrite:false,depthTest:true,blending:T.AdditiveBlending,fog:false,side:T.DoubleSide});
        const fire=new T.Mesh(explGeo,fireMat); g.add(fire);
        const fireMat2=fireMat.clone(); fireMat2.opacity=.8;
        const fire2=new T.Mesh(explGeo,fireMat2); g.add(fire2);
        const ringMat=new T.MeshBasicMaterial({color:0xffc27a,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});
        const ring=new T.Mesh(new T.RingGeometry(.55,1,44),ringMat); ring.rotation.x=-Math.PI/2; ring.position.y=-wy+.5; g.add(ring);
        let smoke=null,smokeMat=null;
        if(smokeTex){ smokeMat=new T.MeshBasicMaterial({map:smokeTex,transparent:true,opacity:.6,depthWrite:false,fog:true,side:T.DoubleSide}); smoke=new T.Mesh(explGeo,smokeMat); g.add(smoke); }
        explosions.push({g,fire,fire2,fireMat,fireMat2,ring,ringMat,smoke,smokeMat,radius,age:0,dur:1.15});
      }catch(e){}
    }
    function updateExplosions(dt){
      for(let i=explosions.length-1;i>=0;i--){
        const e=explosions[i]; e.age+=dt; const u=e.age/e.dur;
        if(u>=1){ scene.remove(e.g); e.ring.geometry.dispose(); [e.fireMat,e.fireMat2,e.ringMat,e.smokeMat].forEach(m=>m&&m.dispose()); explosions.splice(i,1); continue; }
        const grow=1-Math.pow(1-u,2.2);
        const s=e.radius*(.55+2.35*grow);
        e.fire.quaternion.copy(camera.quaternion); e.fire.scale.set(s,s,1); e.fireMat.opacity=.95*Math.pow(1-u,1.4);
        e.fire2.quaternion.copy(camera.quaternion); e.fire2.rotateZ(u*1.6); e.fire2.scale.set(s*.7,s*.7,1); e.fireMat2.opacity=.7*Math.pow(1-u,1.8);
        const rs=e.radius*(.35+2.1*grow);
        e.ring.scale.set(rs,rs,1); e.ringMat.opacity=.85*Math.pow(1-u,1.5);
        if(e.smoke){ e.smoke.quaternion.copy(camera.quaternion); const ss=e.radius*(.6+1.5*grow); e.smoke.position.y=u*e.radius*.7; e.smoke.scale.set(ss,ss,1); e.smokeMat.opacity=.5*Math.sin(Math.min(1,u*1.25)*Math.PI); }
      }
    }
    // ---- 烟尘（替代 citywalk fx.smoke：fork 上花屏）：塌楼/重踏/技能落点冒灰烟 ----
    const smokes=[]; const SMOKE_MAX=120;
    function spawnDust(wx,wz,size=20,count=6){
      try{
        if(!smokeTex)return;
        for(let i=0;i<count;i++){
          let s=smokes.find(x=>x.life<=0);
          if(!s){
            if(smokes.length>=SMOKE_MAX)continue;
            const m=new T.MeshBasicMaterial({map:smokeTex,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,fog:true});
            const mesh=new T.Mesh(explGeo,m); mesh.frustumCulled=false; mesh.renderOrder=4; scene.add(mesh);
            s={mesh,mat:m,life:0}; smokes.push(s);
          }
          const a=Math.random()*6.283, rr=Math.sqrt(Math.random())*size*.6;
          s.mesh.position.set(wx+Math.cos(a)*rr, groundAt(wx,wz)+4+Math.random()*size*.35, wz+Math.sin(a)*rr);
          s.life=s.max=2.6+Math.random()*2.4;
          s.size=size*(.7+Math.random()*.7);
          s.vy=2.2+Math.random()*3.4; s.vx=Math.cos(a)*(2+Math.random()*4); s.vz=Math.sin(a)*(2+Math.random()*4);
          s.rot=Math.random()*6.28; s.rotSpd=(Math.random()-.5)*.5;
          s.mesh.visible=true;
        }
      }catch(e){}
    }
    function updateSmoke(dt){
      for(const s of smokes){
        if(s.life<=0)continue;
        s.life-=dt;
        if(s.life<=0){ s.mesh.visible=false; continue; }
        const u=1-s.life/s.max;
        s.mesh.position.x+=s.vx*dt; s.mesh.position.z+=s.vz*dt; s.mesh.position.y+=s.vy*dt;
        s.vx*=(1-dt*1.2); s.vz*=(1-dt*1.2); s.vy*=(1-dt*.5);
        s.mesh.quaternion.copy(camera.quaternion); s.mesh.rotateZ(s.rot+u*s.rotSpd);
        const sc=s.size*(1+2.6*u);
        s.mesh.scale.set(sc,sc,1);
        s.mat.opacity=.55*Math.sin(Math.min(1,u*1.15)*Math.PI);
      }
    }
    // 取镜头中心射线打到地面的点（打不到就取主角前方）
    function aimPoint(maxD=420){
      try{
        const hp=world.hero.root.position;
        const o=camera.position, d=camera.getWorldDirection(new T.Vector3());
        if(d.y<-0.06){
          const t=-o.y/d.y;
          if(t>2&&t<maxD){ return {x:o.x+d.x*t, z:o.z+d.z*t, y:0}; }
        }
        const len=Math.hypot(d.x,d.z)||1;
        return {x:hp.x+d.x/len*Math.min(maxD*.28,110), z:hp.z+d.z/len*Math.min(maxD*.28,110), y:0};
      }catch(e){ return {x:0,z:0,y:0}; }
    }
    // 城市技能瞄准：引擎 home 模式默认把 H 锁在脚下封印点，这里改成鼠标/准星射线打城市地面
    let aimX=null, aimY=null;
    addEventListener('mousemove',e=>{ aimX=e.clientX; aimY=e.clientY; },true);
    // 沿鼠标射线步进求交真实高度场（含 64m 弹坑/山坡/海面），再二分细化；
    // 不再用 t=-o.y/d.y 打 y=0 平面，否则坑底落点会漂到坑口
    function groundAt(x,z){
      try{ const h=world.island.height(x,z); return Number.isFinite(h)?h:0; }
      catch(e){ return 0; }
    }
    window.__cityAim=function(H){
      try{
        const locked=!!document.pointerLockElement;
        const px=locked||aimX==null?innerWidth*.5:aimX;
        const py=locked||aimY==null?innerHeight*.5:aimY;
        const nx=px/innerWidth*2-1, ny=1-py/innerHeight*2;
        const o=camera.position;
        const d=new T.Vector3(nx,ny,.5).unproject(camera).sub(o).normalize();
        if(d.y<-0.004){
          let t=2;
          while(t<2400){
            const nt=Math.min(2400,t+Math.max(9,Math.min(110,t*.04)));
            const gap=o.y+d.y*nt-groundAt(o.x+d.x*nt,o.z+d.z*nt);
            if(gap<=0){
              let lo=t,hi=nt;
              for(let i=0;i<8;i++){
                const m=(lo+hi)*.5;
                if(o.y+d.y*m-groundAt(o.x+d.x*m,o.z+d.z*m)<=0)hi=m; else lo=m;
              }
              const ft=(lo+hi)*.5, hx=o.x+d.x*ft, hz=o.z+d.z*ft;
              window.__cityAimMaterial=inSea(hx,hz)?'sea':'earth';
              H.set(hx,groundAt(hx,hz),hz);
              return;
            }
            t=nt;
          }
        }
        const len=Math.hypot(d.x,d.z)||1;
        const fx=o.x+d.x/len*360, fz=o.z+d.z/len*360;
        window.__cityAimMaterial=inSea(fx,fz)?'sea':'earth';
        H.set(fx,groundAt(fx,fz),fz);
      }catch(e){
        const hp=world.hero.root.position;
        window.__cityAimMaterial='earth';
        H.set(hp.x,groundAt(hp.x,hp.z),hp.z);
      }
    };
    function skylineChip(x,y,z,dx,dz){
      try{ spawnDust(CITY_X+x,CITY_Z+z,Math.max(6,y*.06),2); }catch(e){}
    }
    skylineChip.fracture=(x,z,dx,dz,h,spread)=>{
      try{ spawnDust(CITY_X+x,CITY_Z+z,Math.max(8,spread*.5),3); }catch(e){}
    };
    // 技能命中 -> 砸城（世界坐标转城市本地坐标；环形多点命中 + 爆炸/焦痕）
    let lastDmgT=0,lastDmgX=0,lastDmgZ=0,skillHits=0;
    function damageCity(wx,wz,radius,explode=true){
      const now=performance.now();
      if(now-lastDmgT<80&&Math.hypot(wx-lastDmgX,wz-lastDmgZ)<8)return;
      lastDmgT=now;lastDmgX=wx;lastDmgZ=wz;skillHits++;
      const lx=wx-cityRoot.position.x, lz=wz-cityRoot.position.z;
      const big=radius>=95;
      // 半径直接取引擎特效爆炸半径 $e，破坏范围与特效范围线性挂钩
      const blastR=Math.min(1400,radius*(big?1.25:1.05));
      // 建筑破坏半径需覆盖地表沉降区（blastR*1.1），否则沉降圈里的楼基座停在 y=0 形成悬空楼底
      try{ city.hit(lx,lz,0,big,false,null,Math.min(1400,blastR*1.1)); }catch(e){}
      // v57：精细地标塔楼命中后按结构分段塌落
      if(skylineParcels.length)for(const p of skylineParcels){
        const row=p.structure;if(!row||row.done||row.started)continue;
        if(Math.hypot(p.x-lx,p.z-lz)<Math.max(110,blastR*.75)){
          const dx=lx-p.x,dz=lz-p.z,n=Math.hypot(dx,dz)||1;
          try{ row.break(dx/n,dz/n,0,skylineChip); }catch(e){ log.skylineBreakErr=String(e&&e.message||e).slice(0,160); }
        }
      }
      if(aftermath){ try{ aftermath.blast(lx,lz,blastR,big); }catch(e){ log.blastErr=String(e&&e.message||e).slice(0,160); } }
      try{ if(streetClip)streetClip(aftermath); }catch(e){ log.streetClipErr=String(e&&e.message||e).slice(0,160); }
      try{ if(cars)cars.kick(lx,lz,big,0); }catch(e){}
      try{ spawnDust(wx,wz,Math.max(10,radius*.28),big?10:5); }catch(e){}
      if(explode){
        spawnExplosion(wx,groundAt(wx,wz)+2,wz,Math.max(10,radius*.42));
        // v36：移除 y=0.32 的黑灰圆形焦痕贴片（悬浮在坑上方形成硬边圆盘），坑底焦岩已足够
      }
    }
    // 引擎 Bs() 爆炸回调：位置/时机/半径全部取自特效本体，零延迟同步触发
    window.__onSkillBurst=function(wx,wz,id,r){
      if(bankai&&bankai.active)return;
      if(window.__forms&&!window.__forms.cultivatorActive&&!window.__forms.ironActive)return;
      if(!Number.isFinite(wx)||!Number.isFinite(wz)||!Number.isFinite(r))return;
      // r 为引擎特效半径 $e：小技能小坑、大招大坑，同一系数线性映射，不做统一大钳制
      damageCity(wx,wz,Math.max(18,Math.min(900,r*1.15)),true);
    };
    // 引擎「一剑开天门」(heaven) 钩子：原版裂谷打在被替换掉的地形/海洋上，这里转发为城市弹坑 + 照渊海裂谷/水幕
    window.__onGateCleave=function(p){
      try{
        if(bankai&&bankai.active)return;
        if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z))return;
        // v36：只在开阔深海域让出连续 -103m 水沟；岸线带照常砸出弹坑
        if(!isDeepSea(p.x,p.z))damageCity(p.x,p.z,340,true);
        gateSkyState={x:p.x,z:p.z,dx:p.dx||1,dz:p.dz||0,age:0,length:2600,light:1};
        try{ if(seaWorld&&seaWorld.cleave)seaWorld.cleave({x:p.x,z:p.z,dx:p.dx||1,dz:p.dz||0,length:2600}); }catch(e){}
      }catch(e){}
    };
    let lastGateSweepT=0,lastGateSX=0,lastGateSZ=0;
    // v34：海域不再入队城市圆盘；陆地按 70m 密排合并成连续沟，而非间隔 240m 的孤立圆坑
    const gateQueue=[];
    window.__onGateSweep=function(A,S,M){
      try{
        if(bankai&&bankai.active)return;
        if(!Number.isFinite(A)||!Number.isFinite(S))return;
        if(isDeepSea(A,S))return;
        const now=performance.now();
        if(now-lastGateSweepT<45&&Math.hypot(A-lastGateSX,S-lastGateSZ)<60)return;
        lastGateSweepT=now;lastGateSX=A;lastGateSZ=S;
        gateQueue.push({x:A,z:S,m:M||60});
      }catch(e){}
    };
    setInterval(()=>{
      try{
        if(!gateQueue.length)return;
        const pts=[];
        while(gateQueue.length){
          const q=gateQueue.shift();
          if(isDeepSea(q.x,q.z))continue;
          const near=pts.find(p=>Math.hypot(p.x-q.x,p.z-q.z)<70);
          if(near)near.m=Math.max(near.m,q.m); else pts.push({x:q.x,z:q.z,m:q.m});
          if(pts.length>=24)break;
        }
        for(const p of pts.slice(0,3)){
          const idx=pts.indexOf(p);if(idx>=0)pts.splice(idx,1);
          damageCity(p.x,p.z,Math.max(60,Math.min(220,p.m*1.6)),true);
        }
        gateQueue.unshift(...pts);
      }catch(e){}
    },150);
    // 九剑（左键）/ 斩空（右键）落点统一由引擎 __onSkillBurst → __cityAim 鼠标射线驱动；
    // 移除旧的 mousedown 双砸（其 aimPoint 用相机中心射线，俯视时会砸到脚下形成双坑）
    // 海域椭圆（世界坐标）：山体碰撞 / 海面高度 / 海底 floor 的判定窗口
    const SEA_CX=()=>cityRoot.position.x+5800, SEA_CZ=()=>cityRoot.position.z-500;
    const SEA_RX=3074, SEA_RZ=5088;
    function inSea(x,z,pad){
      const dx=(x-SEA_CX())/(SEA_RX*(pad||1)), dz=(z-SEA_CZ())/(SEA_RZ*(pad||1));
      return dx*dx+dz*dz<=1.0;
    }
    // v36：只把「开阔深海域」让给照渊海连续水沟；岸线带（盆地<20m）恢复城市弹坑，
    // 原版出生岛表面（terrain>0）走 island.strike/cleave，不砸城市圆盘
    const CA=Math.cos(.16), SA=Math.sin(.16);
    function isDeepSea(x,z){
      if(!inSea(x,z,1.0))return false;
      if(seaWorld){ try{ const h=seaWorld.terrain(x,z); if(h!==null&&h>0.5)return false; }catch(e){} }
      if(coast&&coast.basinDepth){
        const lx=x-cityRoot.position.x, lz=z-cityRoot.position.z;
        return coast.basinDepth(lx*CA-lz*SA,-lx*SA-lz*CA)>20;
      }
      return true;
    }
    world.island={
      // 原版山体真实高度（碰撞）+ 城市弹坑可走入：引擎贴地/落地全查这里
      height:(x,z)=>{
        if(seaWorld&&Number.isFinite(x)&&Number.isFinite(z)){
          const h=inSea(x,z,1.12)?seaWorld.terrain(x,z):null;
          if(h!==null&&h>0)return h;
        }
        // v43：爱丁堡老城 LiDAR 坡地（城市本地坐标采样；地面网格已按同表抬升）
        // 放在 aftermath 之前：edinburgh 地面是独立网格，不参与 excavate 沉降，忽略弹坑 depth
        if(window.edinburghHeight){
          const eh=window.edinburghHeight(x-cityRoot.position.x,z-cityRoot.position.z);
          if(eh!==null&&Number.isFinite(eh))return eh;
        }
        if(aftermath){ try{ const dv=aftermath.depth(x-cityRoot.position.x,z-cityRoot.position.z);
          // 与 excavate() 的 p.setZ(k,-depth(...)) 同一份高度真相：取消 8m 钳制
          if(Math.abs(dv)>.06)return -dv; }catch(e){} }
        return 0;
      },
      // 山体实体碰撞：目的点插入山体内（地形高度高于身体 0.6m 以上）即视为撞墙 —— 飞行/步行通用
      collide:(from,to)=>{
        if(to&&seaWorld&&Number.isFinite(to.x)&&Number.isFinite(to.z)){
          const h=seaWorld.terrain(to.x,to.z);
          if(h!==null&&h>to.y+.6)return true;
        }
        return collideBuildings(to,1.0);
      },
      aim:()=>null,
      prepareStrike:()=>true,
      prepareEntry:()=>null,
      cullCreek(cam){ try{ if(seaWorld&&seaWorld.cullCreek)seaWorld.cullCreek(cam||camera); }catch(e){} },
      update:noop, reset:noop, harvest:noop,
      // 原版山体特效转发（引擎扫掠 strike("heaven") 落岩石尘土）
      strike:(pos,kind,power,toward,flag,tone)=>{
        if(!pos||!Number.isFinite(pos.x)||!Number.isFinite(pos.z))return;
        if(seaWorld&&inSea(pos.x,pos.z,1.1)){
          seaWorld.islandStrike(pos,kind,power,toward,flag,tone);
          return;
        }
        // 城市区域：复用山的破坏观感 —— 弹坑 + 焦痕 + 尘土 + 爆闪。
        // 半径沿用引擎山体口径 power*1.8+26（projectileHits strike 判定同款），钳到城市尺度
        const pr=Math.max(60,Math.min(480,(power||60)*1.8+26));
        try{ damageCity(pos.x,pos.z,pr,true); }catch(e){}
      },
      cleave:noop,
      scars:new T.Vector2(),
      state:()=>({treesFelled:0,beaconsDown:0}),
    };
    // 海洋桩补全：height=水面 / floor=海底 —— 引擎开天门扫掠靠这俩对海连发 strike("great") 劈海
    world.ocean={
      // v34：接入照渊海原版 R() 水面高度（开天门时 -103m 凹陷），引擎 ws() 在裂谷内取 max(island, ocean) 以便人能顺水凹飞行
      // 注意 seaWorld.ocean.height 用海域本地坐标（相对 cityRoot + SEA_LOCAL 5800,-500）
      height:(x,z)=>{
        if(!inSea(x,z,1.0))return -1000;
        if(seaWorld&&seaWorld.ocean&&seaWorld.ocean.height)
          return seaWorld.ocean.height(x-(cityRoot.position.x+5800),z-(cityRoot.position.z+(-500)));
        return 0;
      },
      // 引擎传 Vector3：返回海底地形高度，NaN 表示不在海域
      floor:(v)=>{
        const x=v&&v.x!==undefined?v.x:v, z=v&&v.z!==undefined?v.z:0;
        if(!seaWorld||!inSea(x,z,1.05))return NaN;
        const h=seaWorld.terrain(x,z);
        return h===null?NaN:h;
      },
      update:noop, reset:noop, paddle:noop, waterStep:noop,
      impact:(x,z,strength)=>{ try{ damageCity(x,z,80+Math.max(0,strength||4)*32); }catch(e){} },
      // 原版劈海转发：strike(pos(world,Vector3), power, kind, toward) -> 照渊海
      strike:(pos,power,kind,toward)=>{
        if(!seaWorld||!pos)return;
        const x=pos.x!==undefined?pos.x:0, z=pos.z!==undefined?pos.z:0;
        if(!inSea(x,z,1.06))return;
        const now=performance.now();
        if(now-(world.ocean._lastT||0)<90&&Math.hypot(x-(world.ocean._lastX||0),z-(world.ocean._lastZ||0))<140)return;
        world.ocean._lastT=now;world.ocean._lastX=x;world.ocean._lastZ=z;
        seaWorld.oceanStrike(pos,power,kind||'great',toward);
      },
      clearSurges:noop, gravity:noop, refresh:noop,
      waveStats:()=>({}), sweepStats:()=>({}),
    };
    world.ruins={
      update:noop, reset:noop, aim:()=>null, cut:()=>null, hit:()=>null, blast:noop, collide:()=>false,
      cleave:noop, harvest:noop, contains:()=>false,
      state:()=>({gateDown:false,peakDown:false}),
    };
    log.stage='swapped';
    log.sceneChildren=scene.children.length;
    window.__city={world,city,cityRoot,view,T,lights:{sun,hemi},fog,street,bankai,damageCity,spawnDust,aftermath,coast,seaWorld,skyGate,district:currentDistrict,setDistrict,DISTRICTS,get skylineParcels(){return skylineParcels},
      crowd,landmarks,setHour,setCrowdVisible:v=>{if(crowd)crowd.setVisible(v);try{localStorage.setItem('city-crowd-visible',v?'1':'0');}catch(e){}},
      hour:hourMode,get skillHits(){return skillHits;}};
    window.__cityOceanHeight=world.ocean.height;
    window.__bankai=bankai;
    window.__forms=forms;
    return log;
  }catch(e){
    log.err=String(e&&e.stack||e).slice(0,1200);
    log.stage=log.stage+':FAILED';
    return log;
  }
}
