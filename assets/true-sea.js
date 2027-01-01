// 卍解 × 一剑山海 — 把原版「照渊海」与「花溪花海小岛」接入城市场景
// 静态复用引擎已加载的同一份 projectileHits 模块（?v=23），绝不产生第二实例；
// 并回主 scene 后与城市共享深度/后期，海域椭圆裁切只作用于海面/浪涌。
import * as P from './projectileHits-Bc1U3p-u.js?v=23';

const SEA_LOCAL_X=5800, SEA_LOCAL_Z=-500;   // 与 coast.js 的地面凹陷椭圆中心一致
// v37：只取原版花溪「花海 + 青岚古木 + 听瀑钟亭」这一片，并往东挪离城市
const ISLAND_DX=2400, ISLAND_DZ=-200;
// 花溪花海原生中心 (-1960,-99) ±512；小岛盒放大到 ±620/±580 留出草甸与岸缘
const CREEK_NX=-1960, CREEK_NZ=-99, CREEK_RX=620, CREEK_RZ=580;
const CREEK_AX=CREEK_NX+ISLAND_DX, CREEK_AZ=CREEK_NZ+ISLAND_DZ;  // anchor/海域本地坐标
const SEABED=-260;   // 与 coast.js 海盆一致
const inCreekNative=(x,z)=>Math.abs(x-CREEK_NX)<=CREEK_RX&&Math.abs(z-CREEK_NZ)<=CREEK_RZ;
const inCreekAnchor=(x,z)=>Math.abs(x-CREEK_AX)<=CREEK_RX&&Math.abs(z-CREEK_AZ)<=CREEK_RZ;
// 与 coast.js 凹陷椭圆一致的裁切半径（海域本地坐标，中心 0,0）
const RX=2900*1.06, RZ=4800*1.06;
const CLIP_RX=RX.toFixed(1), CLIP_RZ=RZ.toFixed(1);
// 原版远山背景片/云片只服务于岛屿内视角，叠在城市上会出现半透明蓝色直边
const BACKDROP=new Set(['天际远岫','云间青嶂','半山行云','青岚·浅濑','白练悬空']);
// 花海岛之外的雪山/松林/远山道具一律不显示
const MOUNTAIN_PROPS=new Set(['霜雪云杉','海上叠翠','崖松','迎客松','远山 · 霜枫','远山 · 翠林','东溟 · 潮汐礁石']);

// 视觉 group 平移 (+ISLAND_DX,0,+ISLAND_DZ)，数据接口统一包一层逆偏移：
// 查询原生高度/流送/打击先减偏移，返回的世界点再加回偏移，保证“整块平移”后碰撞与渲染同源。
// v37：花海岛之外的高度统一回落 -260m 海床，消除隐形山墙与水下一层 -15m 隐形地板。
function wrapIsland(raw,scene,T,SCALE){
  const out={...raw};
  // 原生接口内部对位置参数调用 Vector3 方法（distanceToSquared 等），必须保留真 Vector3
  const vec=(v,dx,dz)=>v?new T.Vector3(v.x+(dx||0),v.y||0,v.z+(dz||0)):v;
  const shift=v=>vec(v,-ISLAND_DX,-ISLAND_DZ);
  const unshift=v=>vec(v,ISLAND_DX,ISLAND_DZ);
  const inside=v=>v&&Number.isFinite(v.x)&&Number.isFinite(v.z)&&inCreekNative(v.x-ISLAND_DX,v.z-ISLAND_DZ);
  out.height=(x,z)=>{
    if(!inCreekNative(x-ISLAND_DX,z-ISLAND_DZ))return SEABED/SCALE;
    const h=raw.height(x-ISLAND_DX,z-ISLAND_DZ);
    return h>0.5/SCALE?h:SEABED/SCALE;   // 干地以外统一 -260m 海床，水下不再有 -15m 隐形地板
  };
  out.prepareStrike=(p,...r)=>inside(p)?raw.prepareStrike(shift(p),...r):false;
  out.strike=(p,...r)=>{
    if(!inside(p))return false;
    if(r[3]&&Number.isFinite(r[3].x))r[3]=shift(r[3]);
    return raw.strike(shift(p),...r);
  };
  out.cleave=c=>inside(c)?raw.cleave({...c,x:c.x-ISLAND_DX,z:c.z-ISLAND_DZ}):false;
  out.harvest=(p,...r)=>inside(p)?raw.harvest(shift(p),...r):false;
  out.collide=(f,t,...r)=>inside(t||f)?raw.collide(shift(f),shift(t),...r):false;
  out.aim=ray=>{
    const o=ray&&ray.origin;
    if(o){o.x-=ISLAND_DX;o.z-=ISLAND_DZ;}
    const p=raw.aim(ray);
    if(o){o.x+=ISLAND_DX;o.z+=ISLAND_DZ;}
    return inside(p)?unshift(p):null;
  };
  out.update=(dt,t,focus,vel,...r)=>{
    const f=shift(focus);
    const v=vel?vec(vel):vel;
    // island.update 读 scene.userData.heaven（原生岛坐标）；仅本次调用临时平移，
    // 调用后立即还原，避免影响同场景照渊海的海域本地坐标
    const hv=scene&&scene.userData&&scene.userData.heaven;
    if(hv&&Number.isFinite(hv.x))scene.userData.heaven={...hv,x:hv.x-ISLAND_DX,z:hv.z-ISLAND_DZ};
    try{ return raw.update(dt,t,f,v,...r); }
    finally{ if(hv)scene.userData.heaven=hv; }
  };
  return out;
}

export function createTrueSea({T,camera,cityRoot,renderer,hero,heavenRef,islandScale}){
  const SCALE=islandScale||1;   // 山体视觉高度系数（世界观上原版山峰对城市过高）
  const log={};
  let drawOn=true;              // A：叠画开关（false=只更新碰撞/植被，不渲染 seaScene，避免浮空岛台）
  const seaScene=new T.Scene();
  const seaCamera=camera.clone();
  seaCamera.layers.mask=camera.layers.mask;
  const sun=new T.DirectionalLight(0xfff0d6,3.15);
  sun.position.set(-420,760,-560);seaScene.add(sun);
  seaScene.add(new T.HemisphereLight(0xcfe6f2,0x2a3b42,1.05));
  // 原版岛高度/流送/打击接口全部用原生坐标；包一层逆偏移，让视觉整块平移与数据一致
  const rawIsland=P.z(seaScene);
  const island=wrapIsland(rawIsland,seaScene,T,SCALE);
  const ocean=P.A(seaScene,seaCamera,island.height,P.B);
  // 山体整体压低：只缩 Y，海岸线(y=0)与水面不动，植被/山体/瀑布在组内保持贴合
  const islandGroup=seaScene.getObjectByName('东溟试剑岛');
  if(islandGroup){
    if(SCALE!==1)islandGroup.scale.y=SCALE;
    islandGroup.position.set(ISLAND_DX,0,ISLAND_DZ);
  }
  // 绕过 modelMatrix 的花草/草甸 ShaderMaterial 用世界偏移补位（anchor 偏移 + 岛平移）
  const seaWorldOffset={value:new T.Vector3(cityRoot.position.x+SEA_LOCAL_X+ISLAND_DX,0,cityRoot.position.z+SEA_LOCAL_Z+ISLAND_DZ)};
  let islandOn=true;   // true=整座原版出生岛显示并参与碰撞/流送
  function setIsland(v){islandOn=!!v;if(islandGroup)islandGroup.visible=islandOn;}
  const seaMesh=seaScene.getObjectByName('照渊海');
  if(!seaMesh)throw new Error('照渊海 not found');
  // 海面网格以 eye.xy 为精细采样中心；归零即固定为相机中心的径向网格，避免 NaN 裁掉整片海
  const eye=seaMesh.material.uniforms.eye;
  if(eye)eye.value.set(0,0,0);

  // 椭圆裁切只给海面 / 浪涌 / 海沫飞珠，绝不再按片元切岛屿山体（否则出现竖直刀口）
  const clipped=new Set();
  let anchor=null;   // 并入主 scene 后的海面挂载组（承担海域世界偏移）
  const seaOrigin={value:new T.Vector2(0,0)};  // 海域中心世界 XZ，供裁切把世界坐标还原为海域本地
  function isSeaSurface(o,m){
    if(o===seaMesh)return true;
    const n=o.name||'';
    if(n==='潮 · 水幕'||n==='潮 · 浪舌'||n==='潮 · 浪沫'||n==='海沫与飞珠')return true;
    if(m&&m.isShaderMaterial&&m.fragmentShader&&m.fragmentShader.includes('vec2 p=cameraPosition.xz+seaPoint.xz;'))return true;
    return false;
  }
  function applyClip(){
    // 停用原版花溪浅滩深度图 floorTex：anchor 是海面全部材质共享的 vec2 uniform，
    // 推到 1280m 采样范围外后，顶点 dep 恒 16、片元 inside/mask 恒 0，
    // 城市海域不再被误判成浅滩刷出整片白沫带（海底实际深度由 coast.js 盆地决定）
    try{
      if(seaMesh&&seaMesh.material&&seaMesh.material.uniforms&&seaMesh.material.uniforms.anchor)
        seaMesh.material.uniforms.anchor.value.set(1e5,1e5);
    }catch(e){}
    // v36：原版顶点着色器在开天门时把「跟随相机的径向盘」换成「沿剑势的有界线性条带」，
    // 条带外根本没有海面顶点 → 海水突然消失并露出三角条纹。屏蔽这条 offset 切换，
    // 保留径向盘完整覆盖 + 片元 -103*sink 水凹，让开天门仍有连续水沟可飞入。
    try{
      const vm=seaMesh&&seaMesh.material;
      if(vm&&vm.vertexShader&&vm.vertexShader.includes('offset=(position.x+shift.x)*crossDir+(position.z+shift.y)*cutAxis.zw;')){
        vm.vertexShader=vm.vertexShader.replace(
          'offset=(position.x+shift.x)*crossDir+(position.z+shift.y)*cutAxis.zw;',
          'offset=position.xz*mix(1.,position.y,gridWeight);');
        vm.needsUpdate=true;
      }
    }catch(e){}
    for(const root of anchor?[seaScene,anchor]:[seaScene])root.traverse(o=>{
      const m=o.material;if(!m||clipped.has(m)||!isSeaSurface(o,m))return;clipped.add(m);
      if(m.isShaderMaterial&&m.fragmentShader.includes('vec2 p=cameraPosition.xz+seaPoint.xz;')){
        if(!m.uniforms.seaOrigin)m.uniforms.seaOrigin=seaOrigin;
        // 并回主 scene 后 built-in cameraPosition 从「海域本地」变成「世界坐标」，
        // 而 eye/rider/anchor/cutAxis/surgeFocus/impacts 全在海域本地坐标。
        // 统一把顶点/片元里所有 cameraPosition.xz 拉回海域本地，精细网格、波纹、劈海裂谷才重新对齐。
        let v=m.vertexShader.replace('uniform vec2 seaOrigin;\n','');
        let f=m.fragmentShader.replace('uniform vec2 seaOrigin;\n','');
        // 兼容上一版只在片元补过一处裁切的 shader，先还原再统一替换，保证幂等
        f=f.replace('vec2 p=cameraPosition.xz-seaOrigin+seaPoint.xz;','vec2 p=cameraPosition.xz+seaPoint.xz;');
        v=v.replace(/cameraPosition\.xz/g,'(cameraPosition.xz-seaOrigin)');
        f=f.replace(/cameraPosition\.xz/g,'(cameraPosition.xz-seaOrigin)');
        f=f.replace('vec2 p=(cameraPosition.xz-seaOrigin)+seaPoint.xz;',
          `vec2 p=(cameraPosition.xz-seaOrigin)+seaPoint.xz;\n if(length(p/vec2(${CLIP_RX},${CLIP_RZ}))>1.0) discard;`);
        m.vertexShader='uniform vec2 seaOrigin;\n'+v;
        m.fragmentShader='uniform vec2 seaOrigin;\n'+f;
        m.needsUpdate=true;
      }else{
        const key=m.customProgramCacheKey?m.customProgramCacheKey():'';
        m.customProgramCacheKey=()=>key+'-seaclip';
        const prev=m.onBeforeCompile;
        m.onBeforeCompile=(s,r)=>{
          if(prev)prev(s,r);
          s.uniforms.seaOrigin=seaOrigin;
          s.vertexShader='varying vec2 seaClipXZ;\n'+s.vertexShader.replace('#include <project_vertex>',
            `#include <project_vertex>
             vec4 seaClipW = modelMatrix * vec4(transformed,1.);
             #ifdef USE_INSTANCING
               seaClipW = modelMatrix * instanceMatrix * vec4(transformed,1.);
             #endif
             seaClipXZ = seaClipW.xz;`);
          s.fragmentShader='uniform vec2 seaOrigin;\nvarying vec2 seaClipXZ;\n'+s.fragmentShader.replace('void main(){',
            `void main(){\n if(length((seaClipXZ-seaOrigin)/vec2(${CLIP_RX},${CLIP_RZ}))>1.0) discard;`);
        };
        m.needsUpdate=true;
      }
    });
  }
  applyClip();
  // 把照渊海海面对象迁进主 scene（保留本地坐标，anchor 承担世界偏移），
  // 与主地形/建筑共享同一深度缓冲和后期管线，彻底废掉独立 seaScene 叠画
  function mountToMainScene(mainScene){
    if(anchor)return anchor;
    anchor=new T.Group();
    anchor.name='seaAnchor · 照渊海';
    // v36：anchor 承担海域世界偏移，让「东溟试剑岛」等常规网格落到城市海域中心；
    // 海面/浪涌 shader 自带 cameraPosition-seaOrigin 补偿，不受 anchor 位移影响。
    anchor.position.set(cityRoot.position.x+SEA_LOCAL_X,0,cityRoot.position.z+SEA_LOCAL_Z);
    for(const o of [...seaScene.children]){
      if(o.isLight)continue;
      anchor.add(o);
    }
    mainScene.add(anchor);
    if(islandGroup)islandGroup.visible=islandOn;
    applyClip();
    log.mounted=true;
    return anchor;
  }
  function hideBackdrops(){
    seaScene.traverse(o=>{ if(o.isMesh&&BACKDROP.has(o.name))o.visible=false; });
  }
  hideBackdrops();
  // v37：只留花海小岛（花海+青岚古木+听瀑钟亭），其它雪山/松林/远山整块隐藏，
  // 不再出现贴着城市的雪壁；绕过 modelMatrix 的花草着色器自带 seaWorldOffset 不按 bbox 裁。
  let culled=0;
  function cullChunks(){
    if(!islandGroup)return;
    culled=0;
    // 先刷新父链 matrixWorld（anchor 的世界偏移），否则子网格拿到未挂载时的旧矩阵
    islandGroup.updateMatrixWorld(true);
    const ox=seaOrigin.value.x, oz=seaOrigin.value.y;
    islandGroup.traverse(o=>{
      if(!o.isMesh||!o.visible||!o.geometry)return;
      const n=o.name||'', m=o.material;
      const bypass=!!(m&&m.isShaderMaterial&&m.vertexShader&&m.vertexShader.includes('projectionMatrix*viewMatrix'));
      if(bypass)return;
      if(MOUNTAIN_PROPS.has(n)){o.visible=false;culled++;return;}
      const g=o.geometry;
      if(!g.boundingBox)g.computeBoundingBox();
      const b=g.boundingBox;
      if(!b||!Number.isFinite(b.min.x))return;
      // 自定义花草/古木实例：几何 bbox 是单位占位盒，真实位置在实例/着色器里，交回原版流送裁切
      if((o.isInstancedMesh||(m&&m.isShaderMaterial))&&(b.max.x-b.min.x)<=2&&(b.max.z-b.min.z)<=2)return;
      o.updateMatrixWorld(true);
      const e=o.matrixWorld.elements;
      let ax,az;
      if(o.isInstancedMesh&&o.instanceMatrix){
        // 实例网格的几何 bbox 是单位盒，取实例采样的中心判定
        const im=o.instanceMatrix.array, cnt=o.count, step=Math.max(1,Math.floor(cnt/24));
        let sx=0,sz=0,kn=0;
        for(let k=0;k<cnt;k+=step){
          const ix=im[k*16+12],iy=im[k*16+13],iz=im[k*16+14];
          sx+=e[0]*ix+e[4]*iy+e[8]*iz+e[12];
          sz+=e[2]*ix+e[6]*iy+e[10]*iz+e[14];
          kn++;
        }
        ax=sx/kn-ox; az=sz/kn-oz;
      }else{
        const cx=(b.min.x+b.max.x)*.5, cy=(b.min.y+b.max.y)*.5, cz=(b.min.z+b.max.z)*.5;
        ax=e[0]*cx+e[4]*cy+e[8]*cz+e[12]-ox;
        az=e[2]*cx+e[6]*cy+e[10]*cz+e[14]-oz;
      }
      if(!inCreekAnchor(ax,az)){o.visible=false;culled++;}
    });
  }
  log.island=Object.keys(island).length;
  log.ocean=Object.keys(ocean).length;
  log.seaMesh=seaMesh.name;
  log.clip=[CLIP_RX,CLIP_RZ];

  // 花原/草甸着色器（向海花原 n5、七境 H4、丹枫汀）绕过 modelMatrix 直接用数据高度定位，
  // islandGroup.scale.y=SCALE 管不到它们 → 花悬空 (1-SCALE)×地形高。运行时把高度项乘 SCALE。
  // 材质是靠近时懒创建的，需每帧跑（替换串在补丁后不复存在，天然幂等）。
  let flowerPatchN=0;
  function patchFlowerShaders(){
    const K=SCALE.toFixed(3);
    const rep=(s,a,b)=>s.includes(a)?s.replace(a,b):s;
    const root=anchor||seaScene;
    root.traverse(o=>{
      const m=o.material;
      if(!m||!m.isShaderMaterial||!m.vertexShader)return;
      if(isSeaSurface(o,m)||clipped.has(m))return;
      let v=m.vertexShader,changed=false;
      const before=v;
      v=rep(v,'projectionMatrix*viewMatrix*vec4(p.x,landInfo.x,p.y,1.)',
        `projectionMatrix*viewMatrix*vec4(p.x,landInfo.x*${K},p.y,1.)`);
      v=rep(v,'vec3 V=vec3(p.x,landInfo.x-.076,p.y)',
        `vec3 V=vec3(p.x,(landInfo.x-.076)*${K},p.y)`);
      v=rep(v,'vec3 V=vec3(p.x,land.x-.052,p.y)',
        `vec3 V=vec3(p.x,(land.x-.052)*${K},p.y)`);
      v=rep(v,'h-.037+top*',`(h-.037)*${K}+top*`);
      // v36：花原/草甸/落叶等 ShaderMaterial 绕过 modelMatrix 直接用数据坐标定位，
      // 岛屿整块平移后必须给这些顶点补世界偏移，否则花草会留在世界原点（离海 40km）
      if(v.includes('projectionMatrix*viewMatrix')){
        if(!m.uniforms.seaWorldOffset){m.uniforms.seaWorldOffset=seaWorldOffset;changed=true;}
        if(!v.includes('uniform vec3 seaWorldOffset;')){v='uniform vec3 seaWorldOffset;\n'+v;changed=true;}
        v=v.replace(/projectionMatrix\*viewMatrix\*vec4\(p\.x,landInfo\.x(\*[\d.]+)?,p\.y,1\.\)/g,
          (_,s)=>`projectionMatrix*viewMatrix*vec4(p.x+seaWorldOffset.x,landInfo.x${s||''}+seaWorldOffset.y,p.y+seaWorldOffset.z,1.)`);
        v=rep(v,'projectionMatrix*viewMatrix*vec4(p,1.)',
          'projectionMatrix*viewMatrix*vec4(p+seaWorldOffset,1.)');
        v=rep(v,'projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.)',
          'projectionMatrix*viewMatrix*(vec4(instanceMatrix*vec4(position,1.))+vec4(seaWorldOffset,0.))');
        v=rep(v,'projectionMatrix*viewMatrix*vec4(V,1.)',
          'projectionMatrix*viewMatrix*vec4(V+seaWorldOffset,1.)');
      }
      if(v!==before){m.vertexShader=v;m.needsUpdate=true;flowerPatchN++;}
    });
  }
  patchFlowerShaders();
  log.flowerShaderPatch=flowerPatchN;

  const V=new T.Vector3(), toward=new T.Vector3(), offset=new T.Vector3();
  const riderLocal=new T.Vector3(), heroLocal=new T.Vector3(), heroVel=new T.Vector3();
  const heroFocusV=new T.Vector3();
  const heroState={mode:'air',speed:0,glide:0,kick:0,facing:0};
  let t=0,islandAcc=0,first=true,lastHX=null,lastHZ=null;
  function frame(dt){
    if(!renderer)return;
    dt=Math.min(.05,Math.max(.001,dt||.016));
    t+=dt;
    // 世界坐标 -> 海域本地坐标（海域挂在城市本地 SEA_LOCAL_X/Z 处）
    offset.set(cityRoot.position.x+SEA_LOCAL_X,0,cityRoot.position.z+SEA_LOCAL_Z);
    seaCamera.position.copy(camera.position).sub(offset);
    seaCamera.position.y+=1.2;  // 略抬视角压掉岸缘水波渗到街面
    seaCamera.quaternion.copy(camera.quaternion);
    seaCamera.projectionMatrix.copy(camera.projectionMatrix);
    seaCamera.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    seaCamera.updateMatrixWorld(true);
    if(eye)eye.value.set(0,0,0);
    seaOrigin.value.set(offset.x,offset.z);
    if(anchor)anchor.position.set(offset.x,0,offset.z);
    seaWorldOffset.value.set(offset.x+ISLAND_DX,0,offset.z+ISLAND_DZ);
    // 水面尾迹靠真实人物位置驱动，而不是高空相机；低空掠水时钳到浪高附近以触发原版飞珠
    let hvx=0,hvz=0;
    if(hero&&hero.position){
      heroLocal.set(hero.position.x-offset.x,hero.position.y,hero.position.z-offset.z);
      hvx=lastHX===null?0:(heroLocal.x-lastHX)/dt; hvz=lastHZ===null?0:(heroLocal.z-lastHZ)/dt;
      lastHX=heroLocal.x;lastHZ=heroLocal.z;
      const speed=Math.min(64,Math.hypot(hvx,hvz));
      heroState.speed=speed;
      heroState.glide=Math.min(1,speed/7);
      heroState.kick=(t*2.1)%1;
      if(speed>.05)heroState.facing=Math.atan2(hvx,hvz);
      riderLocal.set(heroLocal.x,Math.min(heroLocal.y,3.2),heroLocal.z);
    }else{
      riderLocal.copy(seaCamera.position);
    }
    V.copy(seaCamera.position);
    // 真实速度向量（原版花原摆动/尾迹都按 rider 速度标定）
    heroVel.set(hvx,0,hvz);
    camera.getWorldDirection(toward);
    const camD=Math.hypot(V.x,V.z);
    // island.update 第 3 参原版传英雄位置（花溪摆动离地检查/花原可见性都按它算），
    // 之前传相机位置导致「离地<5m」永不成立 → 花不摆动。y 补偿：着色器按数据高度
    // (未缩放)算离地，视觉地形已乘 SCALE → fy = y + (1-SCALE)×h_data
    let fx=heroLocal.x, fz=heroLocal.z, fy=heroLocal.y;
    try{
      const hh=island.height(fx,fz);
      if(Number.isFinite(hh))fy+=(1-SCALE)*hh;
    }catch(e){}
    const heroFocus=heroFocusV.set(fx,fy,fz);
    // v37：流送焦点钳在花海小岛内，城边不再生成整座原版雪峰
    heroFocus.x=Math.max(CREEK_AX-CREEK_RX*.4,Math.min(CREEK_AX+CREEK_RX*.4,heroFocus.x));
    heroFocus.z=Math.max(CREEK_AZ-CREEK_RZ*.4,Math.min(CREEK_AZ+CREEK_RZ*.4,heroFocus.z));
    islandAcc+=dt;
    if(first||(islandAcc>(camD<4600?.05:.4))){
      islandAcc=0;first=false;
      try{ island.update(dt,t,heroFocus,heroVel,false,camD<5200); }catch(e){ log.islandErr=String(e&&e.message||e).slice(0,120); }
      cullCreek(camera);   // 花溪古木/涧草实例视锥流送（世界坐标相机）
      hideBackdrops();cullChunks();
    }
    patchFlowerShaders();
    V.copy(seaCamera.position);
    // 原版劈海同步：引擎把开天门状态写在城市场景 userData.heaven，
    // 照渊海的 Ld 劈海系统读的是本场景 userData.heaven —— 每帧搬运（坐标转海域本地）。
    let hv=null;
    try{ hv=heavenRef&&heavenRef(); }catch(e){}
    if(hv){ hv={x:hv.x-offset.x,z:hv.z-offset.z,dx:hv.dx,dz:hv.dz,age:hv.age,front:hv.front,length:hv.length,light:hv.light,y:hv.y}; }
    seaScene.userData.heaven=hv||null;
    // dt, time, rider, velocity, boost, meshUpdate, wakeEnabled, heroState, zhaoye
    try{ ocean.update(dt,t,riderLocal,heroVel,false,true,true,heroState,null); }catch(e){ log.oceanErr=String(e&&e.message||e).slice(0,120); }
    applyClip();
    log.culled=culled;
    if(!drawOn){ log.draw=false; if(anchor)anchor.visible=false; return; }
    log.draw=true;
    if(anchor){
      anchor.visible=true;
      if(islandGroup)islandGroup.visible=islandOn;
      return;  // 已并入主 scene，由主 renderer 统一渲染，不再走独立 seaScene 叠画
    }
    if(islandGroup)islandGroup.visible=islandOn;
    // 不 clearDepth：城市地面/建筑深度保留，海水与岛屿只在凹陷海域内显影
    const prev=renderer.autoClear;
    renderer.autoClear=false;
    try{ renderer.render(seaScene,seaCamera); }
    catch(e){ log.renderErr=String(e&&e.message||e).slice(0,120); }
    renderer.autoClear=prev;
  }
  // 一剑开天门：将山与海沿剑势劈开（城市世界坐标 -> 海域本地坐标）
  function cleave(ray){
    const ox=cityRoot.position.x+SEA_LOCAL_X, oz=cityRoot.position.z+SEA_LOCAL_Z;
    const len=ray.length||2400;
    const cut={x:ray.x-ox,z:ray.z-oz,dx:ray.dx,dz:ray.dz,length:len,front:ray.front===undefined?len:ray.front,age:0};
    try{ const ok=island.cleave(cut); log.cleaves=(log.cleaves||0)+(ok?1:0); }
    catch(e){ log.cleaveErr=String(e&&e.message||e).slice(0,120); }
    return cut;
  }
  function surge(x,z,power,kind){
    const ox=cityRoot.position.x+SEA_LOCAL_X, oz=cityRoot.position.z+SEA_LOCAL_Z;
    try{ const ok=ocean.strike({x:x-ox,z:z-oz},t,power||180,kind||'rift',0,0); log.surges=(log.surges||0)+(ok?1:0); }
    catch(e){ log.surgeErr=String(e&&e.message||e).slice(0,120); }
  }
  // 原版地形高度（含海底）：世界坐标 -> 海域本地，供山体碰撞 / 海底 floor / 劈海转发使用
  // 返回值已按 SCALE 缩放，与压低后的山体视觉高度一致；花海岛外统一 -260m 海床
  function terrain(wx,wz){
    const lx=wx-(cityRoot.position.x+SEA_LOCAL_X), lz=wz-(cityRoot.position.z+SEA_LOCAL_Z);
    if(Math.hypot(lx/(RX*1.08),lz/(RZ*1.08))>1.12)return null;
    if(!islandOn||!inCreekAnchor(lx,lz))return SEABED;
    try{ const h=island.height(lx,lz)*SCALE; return h>0.5?h:SEABED; }catch(e){ return null; }
  }
  // 山体 strike / 岛屿接口直通（引擎扫掠会调用 strike 落岩石尘土特效）
  function islandStrike(pos,kind,power,toward,flag,tone){
    const lx=pos&&pos.x!==undefined?pos.x-(cityRoot.position.x+SEA_LOCAL_X):0;
    const lz=pos&&pos.z!==undefined?pos.z-(cityRoot.position.z+SEA_LOCAL_Z):0;
    try{ return island.strike({x:lx,y:(pos&&pos.y||0)/SCALE,z:lz},kind,power,toward,flag,tone); }
    catch(e){ log.islandStrikeErr=String(e&&e.message||e).slice(0,120); }
  }
  function oceanStrike(pos,power,kind,toward){
    const lx=pos&&pos.x!==undefined?pos.x-(cityRoot.position.x+SEA_LOCAL_X):0;
    const lz=pos&&pos.z!==undefined?pos.z-(cityRoot.position.z+SEA_LOCAL_Z):0;
    try{ return ocean.strike({x:lx,y:pos&&pos.y,z:lz},t,power||60,kind||'great',0,0); }
    catch(e){ log.oceanStrikeErr=String(e&&e.message||e).slice(0,120); }
  }
  // 花溪「青岚·古木/涧草」的实例流送靠原版 cullCreek(camera) 驱动（世界坐标相机）
  function cullCreek(cam){ try{ return island.cullCreek(cam); }catch(e){ log.cullCreekErr=String(e&&e.message||e).slice(0,120); } }
  return {frame,cleave,surge,island,ocean,seaScene,seaCamera,log,terrain,islandStrike,oceanStrike,cullCreek,mountToMainScene,setDraw(v){drawOn=!!v;log.draw=drawOn;if(anchor)anchor.visible=drawOn;},setIsland};
}
