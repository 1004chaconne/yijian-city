// 卍解 · 黑绳天谴明王 — 巨物模式（全身 GLB：躯干 + 头 + 双臂 + 太刀 + 双腿）
// 走路：上半身用 walker 步态相位做扭转/侧倾/摆臂/落地压缩；挥刀：蓄力→下劈→命中→硬直→收势
export function createBankai(ctx){
  const {world,T,city,cityRoot,scene,camera,dust,myoo,heroMyoo,cars}=ctx;
  const sin=Math.sin,cos=Math.cos,hypot=Math.hypot,atan2=Math.atan2,exp=Math.exp;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const limit=CityBounds.limit, LIM=limit*1.6;
  const S=.14;                        // 本体缩放：引擎自带模型全高≈1470单位 → ≈205m（原设定"约百米/超三十米"）
  const HIP=window.BANKAI_HIP_Y||725;
  // 步行参数：按引擎自带 Myoo 腿的比例（踝 79.4 / 膝 412 / 大腿顶 669 / 脚长 206）
  const WALK_OPT={
    stance:158, stride:430, reach:220, legLen:626,
    duration:1.15, powerDuration:1.6, pivotDuration:.72,
    kLeg:.749, kFoot:1.35, footZ:140, edge:52, minGap:150
  };
  // 原作主角改装版：踝 136.8 / 膝 442.8 / 髋 720.7（rig 单位），腿长 584，脚掌 215×103
  const HERO_OPT={
    stance:79, stride:390, reach:195, legLen:584,
    duration:1.15, powerDuration:1.6, pivotDuration:.72,
    kLeg:.699, kFoot:1.15, footZ:20, edge:40, minGap:120,
    hull:[[-52,-78],[52,-78],[52,132],[-52,132]]
  };
  // 挥刀时间轴（秒）：蓄力 → 下劈 → 命中硬直 → 收势
  const WIND=.72, STRIKE=.21, HOLD=.44, RECOVER=.74, TRAIL_N=18;
  // 挥刀三段角（肩/肘/腕）：静止 → 举刀过顶 → 下劈入地
  // 肩负角=手向前/上抬（正角=往后甩），腕负角=刃口抬起
  const SHO_RS=0, ELB_RS=0, WRI_RS=-.45;      // 静止：手垂身侧，刃斜指前下（不插地、不压腿）
  const SHO_UP=-2.30, ELB_UP=-.40, WRI_UP=.10;    // 举刀过顶：手抬过肩过顶，刀身竖直向上
  // 原作主角改装版：肩/肘/腕三段角（角色空间绕 +X 正角 = 向前 -Z → rig +Z；负角 = 向后）
  //  静止：刃斜指前下  举刀：手臂向前上方抬起过顶、刃竖直向上
  //  下劈：手臂从身前由上向下压、刃斜插向前方地面
  const HERO_SHO_RS=0, HERO_ELB_RS=0, HERO_WRI_RS=-.45;
  const HERO_SHO_UP=2.55, HERO_ELB_UP=.25, HERO_WRI_UP=-1.21;
  const HERO_SHO_DN=.55, HERO_ELB_DN=-.15, HERO_WRI_DN=-1.48;
  const SHO_DN=-.35, ELB_DN=.35, WRI_DN=.30;      // 下劈：手压到身前，刃口垂直入地
  const TIP=new T.Vector3(0,0,-573), MID=new T.Vector3(0,0,-338);   // 引擎自带刀：sword 节点局部，握点为原点，刀身沿 -Z（刃尖 -573）
  const _tip=new T.Vector3(), _mid=new T.Vector3();
  const cameras=[
    {name:'航拍',tilt:.18,d:285,h:104},
    {name:'街景',tilt:-.03,d:196,h:74},
    {name:'俯瞰',tilt:.56,d:340,h:96}
  ];
  let active=false,legs=null,game=null,root=null,rig=null,upper=null,full=false,big=false,rest=0;
  let walkOpt=WALK_OPT;
  let armL=null,armR=null,foreL=null,foreR=null,sword=null,head=null,torso=null,swing=0,swordRestX=0;
  let armRestX=0,armRestXL=0,foreRestX=0,foreRestXL=0,mode='native',upperY0=0,heroRig=null,heroGS=720;
  const keys=new Set();
  let az=-1.06,dist=340,tilt=.18,focus=96,camIndex=0;
  let trackX=0,trackZ=0,lowHeight=20,lowTarget=20,lowSpeed=0,lastCheck=-1;
  let elapsed=0,impactAge=0,shake=0,last=0,lastDrag=0;
  let dragging=false,dragX=0,dragY=0,downX=0,downY=0,downT=0;
  let landedPulse=0,lastStepSide=0,swordSpring=0;
  let slashT=-1,slashCool=0,slashHit=false,slashRebound=0,hitStop=0;
  let trailMesh=null,trailGeo=null,trailMat=null,trailPts=[];
  let ringMesh=null,ringMat=null,ringAge=9;
  const MOVE_KEYS=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight','KeyE','KeyR','KeyC','KeyF','KeyQ','Tab']);
  let lastChip=0;
  const chip=(x,y,z,ux,uz,strong,secondary)=>{ const now=performance.now(); if(now-lastChip<80)return; lastChip=now; try{ if(dust)dust(x+cityRoot.position.x,z+cityRoot.position.z, strong?20:9, strong?2:1); }catch(e){} };
  function scaledBounds(leg){
    const b=leg.bounds;
    const strips=b.strips.map(q=>({offset:q.offset*S,width:q.width*S,along:q.along*S,span:q.span*S,floor:q.floor*S}));
    return {strips,x:b.x*S,z:b.z*S,c:b.c,s:b.s,min:b.min*S};
  }

  function cameraMode(i,announce=true){
    camIndex=i; const p=cameras[i];
    dist=p.d; tilt=p.tilt; focus=p.h;
    lowTarget=lowHeight=20; lowSpeed=0; lastCheck=-1;
    if(announce) toast(p.name+'视角');
  }
  function toast(msg){
    let el=document.getElementById('giantToast');
    if(!el){ el=document.createElement('div'); el.id='giantToast'; el.style.cssText='position:fixed;left:50%;top:16%;transform:translateX(-50%);z-index:2147483000;pointer-events:none;font-family:"MaShanZheng","STXingkai",serif;font-size:30px;letter-spacing:.16em;color:#ffe9df;text-shadow:0 0 16px rgba(255,70,30,.9),0 2px 0 rgba(0,0,0,.8);opacity:0;transition:opacity .25s'; document.body.appendChild(el); }
    el.textContent=msg; el.style.opacity='1';
    clearTimeout(el.__t); el.__t=setTimeout(()=>{el.style.opacity='0';},1100);
  }
  function requestStomp(){ if(!active||rest>0||big)return; big=true; }
  function requestSlash(){
    if(!active||slashT>=0||slashCool>0||big)return false;
    if(!armR||!sword)return false;
    slashT=0; slashHit=false; slashRebound=0; trailPts.length=0;
    return true;
  }

  function onKeyDown(e){
    if(!active)return;
    if(e.code==='KeyC'&&!e.repeat){ cameraMode((camIndex+1)%3); }
    if(e.code==='Space'){ requestStomp(); }
    if(e.code==='KeyF'&&!e.repeat){ requestSlash(); }
    keys.add(e.code);
    if(MOVE_KEYS.has(e.code)){ e.preventDefault(); e.stopPropagation(); }
  }
  function onKeyUp(e){ if(!active)return; keys.delete(e.code); if(MOVE_KEYS.has(e.code)){ e.stopPropagation(); } }
  function uiTarget(e){
    const ui=document.elementFromPoint(e.clientX,e.clientY);
    return ui&&ui.closest?ui.closest('#stompBtn,#slashBtn,#bankaiBtn,#bagBtn,#bagClose,.invCard,#bagPanel'):null;
  }
  function onDown(e){
    if(!active)return;
    const c=uiTarget(e);
    if(c){ e.preventDefault(); e.stopPropagation(); if(c.id!=='bagPanel')c.click(); return; }   // 指针被画布捕获，这里手动转发 UI 点击
    dragging=true; dragX=downX=e.clientX; dragY=downY=e.clientY; downT=performance.now(); lastDrag=performance.now();
    e.preventDefault(); e.stopPropagation();
  }
  function onMove(e){
    if(!active||!dragging)return;
    const dx=e.clientX-dragX, dy=e.clientY-dragY; dragX=e.clientX; dragY=e.clientY;
    az-=dx*.0048; tilt=clamp(tilt+dy*.003,-.14,.93);
    lastDrag=performance.now(); e.stopPropagation();
  }
  function onUp(e){
    if(!active)return;
    const wasDrag=dragging; dragging=false;
    if(e&&uiTarget(e))return;
    // 左键短按（没拖动）= 挥刀；拖动仍是转视角
    if(e&&wasDrag&&e.button===0){
      const dx=e.clientX-downX, dy=e.clientY-downY;
      if(performance.now()-downT<340&&dx*dx+dy*dy<64) requestSlash();
    }
    if(e){ e.stopPropagation(); }
  }
  function onWheel(e){
    if(!active)return;
    dist=clamp(dist*Math.exp((e.deltaY||0)*.00086),420,1400);
    e.preventDefault(); e.stopPropagation();
  }
  addEventListener('keydown',onKeyDown,true);
  addEventListener('keyup',onKeyUp,true);
  addEventListener('mousedown',onDown,true);
  addEventListener('mousemove',onMove,true);
  addEventListener('mouseup',onUp,true);
  addEventListener('wheel',onWheel,{capture:true,passive:false});
  addEventListener('contextmenu',e=>{ if(active){ e.preventDefault(); e.stopPropagation(); } },true);

  function impact(f,power,pivot){
    const leg=legs&&legs[f.side>0?1:0];
    const fx=f.x*S, fz=f.z*S;
    try{
      if(city&&city.hit){
        // 与原版一致：落步/重踏都带脚掌体（配合行走中的 city.press 逐层压碎，而不是整栋瞬没）
        city.hit(fx,fz,f.yaw,power,false,leg?scaledBounds(leg):null,power?undefined:0);
        try{ if(dust)dust(fx+cityRoot.position.x,fz+cityRoot.position.z,power?62:20,power?20:5); }catch(e){}
        if(power){
          // 重踏范围放大：以脚为中心 12 方向 × 230m + 8 方向 × 360m（脚长≈79m，视觉上踩塌一大片街区）
          const sy=sin(f.yaw),cy=cos(f.yaw);
          for(let i=0;i<12;i++){
            const a=i*Math.PI/6+.26, c=cos(a), s2=sin(a);
            city.hit(fx+sy*170*c+cy*170*s2, fz+cy*170*c-sy*170*s2, a, true, false, null);
          }
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4+.1, c=cos(a), s2=sin(a);
            city.hit(fx+sy*280*c+cy*280*s2, fz+cy*280*c-sy*280*s2, a, false, false, null);
          }
          try{ if(cars)cars.kick(fx,fz,1,f.yaw); }catch(e){}
        }
      }
    }catch(err){ console.warn('[bankai] city.hit',err); }
    shake=power?15:pivot?2.6:6.6; impactAge=0;
  }

  // 刀光弧：记录刀尖/刀身中段世界轨迹，连成一条加色带子
  function ensureTrail(){
    if(trailMesh)return;
    try{
      const pos=new Float32Array(TRAIL_N*2*3), geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3));
      const idx=[]; for(let i=0;i<TRAIL_N-1;i++){ const a=i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); }
      geo.setIndex(idx);
      const mat=new T.MeshBasicMaterial({color:0xff3a14,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
      trailMesh=new T.Mesh(geo,mat); trailMesh.frustumCulled=false; trailMesh.renderOrder=30; scene.add(trailMesh);
      trailGeo=geo; trailMat=mat;
    }catch(e){ console.warn('[bankai] trail',e); }
  }
  function spawnRing(wx,wz){
    try{
      if(!ringMesh){
        ringMat=new T.MeshBasicMaterial({color:0xffc08a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
        ringMesh=new T.Mesh(new T.RingGeometry(.72,1,56),ringMat); ringMesh.rotation.x=-Math.PI/2; ringMesh.renderOrder=15; scene.add(ringMesh);
      }
      ringMesh.position.set(wx,1.4,wz); ringAge=0;
    }catch(e){}
  }
  // 挥刀命中：刀尖落点处一道横向刀痕 + 刀气前推（city.hit 本身就是沿朝向 180m 的胶囊，不用堆点）
  function slashHitFx(){
    const b=game.body, yaw=b.yaw, dx=sin(yaw), dz=cos(yaw);
    const ox=cityRoot.position.x, oz=cityRoot.position.z;
    let px=b.x+dx*860, pz=b.z+dz*860;
    try{
      if(upper&&sword){ upper.updateMatrixWorld(true); _tip.copy(TIP); sword.localToWorld(_tip); px=(_tip.x-ox)/S; pz=(_tip.z-oz)/S; }
    }catch(e){}
    try{
      if(city&&city.hit){
        city.hit(px*S,pz*S,yaw+Math.PI/2,true,false,null);          // 横向刀痕：宽 137m，沿刀锋方向延伸 180m
        city.hit((px+dx*140)*S,(pz+dz*140)*S,yaw,true,false,null);  // 刀气前推
        city.hit((px-dx*30)*S,(pz-dz*30)*S,yaw+Math.PI,false,false,null);
        city.hit(px*S,pz*S,yaw,true,false,null,0);                   // 刃口入地：正下方压实
      }
    }catch(e){ console.warn('[bankai] slash hit',e); }
    shake=24; impactAge=0; landedPulse=Math.max(landedPulse,1);
    try{ for(let i=0;i<7;i++){ const lat=(i-3)*42; dust(ox+(px+dz*lat)*S, oz+(pz-dx*lat)*S, 52, 14); } }catch(e){}
    try{ spawnRing(ox+px*S, oz+pz*S); }catch(e){}
  }

  // 用 GLB 全身模型的腿节点包出 walker 需要的 limb 接口（关节约定同原 bankai.js）
  function glbLimb(tag,side){
    const pt=myoo.parts||{};
    // v6 层级与原版 bankai.js 一致：root(踝) → shin(踝枢轴) → knee(膝枢轴, 大腿网格挂膝上) → foot/toe
    const root=pt[tag], shin=pt[tag+'_shin'], knee=pt[tag+'_knee'], foot=pt[tag+'_foot'], toe=pt[tag+'_toe'];
    if(!root||!shin||!knee||!foot||!toe)return null;
    const ANK=(myoo&&myoo.ank)||root.position.y||79.4;   // 踝高：旧模型 79.4，GLB 校正后 186.9
    const strips=[];
    const big=ANK>100;
    if(big){ for(let z=-94; z<180; z+=10){ const c=z+5, half=c<-40?92:(c<60?102:92); strips.push({lo:-half,hi:half,z:c,bottom:-ANK}); } }
    else { for(let z=-56; z<208; z+=8){ const c=z+4, half=c<0?46:(c<104?50:54); strips.push({lo:4-half,hi:4+half,z:c,bottom:-ANK}); } }
    const bounds={strips,x:0,z:0,c:1,s:0,lift:0,pitch:0,min:0,
      set(x,z,yaw,lift,pitch){
        this.x=x;this.z=z;this.c=Math.cos(yaw);this.s=Math.sin(yaw);
        const cp=Math.cos(pitch),sp=Math.sin(pitch);this.min=1e6;
        for(const b of strips){
          b.offset=.5*(b.lo+b.hi); b.width=.5*(b.hi-b.lo)+2.4;
          b.along=b.z*cp+(b.bottom+11)*sp; b.span=5.8+13*Math.abs(sp);
          b.floor=Math.max(.8,ANK-1.8+lift+b.bottom*cp-b.z*sp-5*Math.abs(sp));
          this.min=Math.min(this.min,b.floor);
        }
      }};
    return {root,side,bounds,dust(){},guide(){},surface(){return null;},locate(){return null;},
      set(x,z,yaw,lift,pitch,toeA,shinA,thighA){
        bounds.set(x,z,yaw,lift,pitch);
        root.position.set(x,ANK+lift,z);
        root.rotation.y=yaw;
        shin.rotation.x=shinA;         // 小腿：绕踝
        knee.rotation.x=thighA-shinA;   // 大腿：绕膝（与原版同约定）
        foot.rotation.x=pitch;
        toe.rotation.x=-toeA;
      }};
  }

  // 按实际刀网格量取刀尖方向（图生站姿模型的刀是斜向前下的，不再是竖直向下）
  function measureSword(){
    if(!sword)return;
    let best=null,bd=0;
    try{
      sword.traverse(o=>{
        if(!o.isMesh||!o.geometry||!o.geometry.attributes||!o.geometry.attributes.position)return;
        const a=o.geometry.attributes.position;
        for(let i=0;i<a.count;i++){
          const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
          const d=x*x+y*y+z*z;
          if(d>bd){bd=d;best={x,y,z};}
        }
      });
    }catch(e){}
    if(best){
      TIP.set(best.x,best.y,best.z);
      MID.set(best.x*.85,best.y*.85,best.z*.85);
    }
  }

  function enter(){
    if(active)return true;
    if(typeof window.makeBankai!=='function'||typeof walker!=='function'){ console.warn('[bankai] makeBankai/walker missing'); return false; }
    rig=new T.Group(); rig.name='MyooRig'; rig.scale.setScalar(S);
    root=new T.Group(); root.name='GiantRoot'; root.position.copy(cityRoot.position); root.add(rig); scene.add(root);
    armL=armR=foreL=foreR=sword=head=torso=null; full=false;
    const pt=(myoo&&myoo.parts)||{};
    // 首选「原作角色改装」的天谴明王：一剑山海主角的模型 + Myoo 装甲（兜/鬼面/角/大袖/草摺/紫绳/太刀）
    if(heroMyoo&&world.hero&&world.hero.root){
      mode='hero'; full=true; walkOpt=HERO_OPT;
      const hm=heroMyoo({T,hero:world.hero,rig});
      heroRig=hm; heroGS=hm.GS;
      upper=hm.container;                       // 角色容器（角色脚底 = 地面）
      legs=hm.limbs;                            // 腿链已在 rig 下，不要再 add
      armL=hm.parts.armL||null; armR=hm.parts.armR||null;
      foreL=hm.parts.armL_fore||null; foreR=hm.parts.armR_fore||null;
      sword=hm.parts.sword||null; head=hm.parts.head||null; torso=hm.parts.torso||null;
      if(armR)armRestX=hm.rest.armR.x; if(armL)armRestXL=hm.rest.armL.x;
      if(foreR)foreRestX=hm.rest.foreR.x; if(foreL)foreRestXL=hm.rest.foreL.x;
      if(sword)swordRestX=sword.rotation.x;
      TIP.copy(hm.TIP); MID.copy(hm.MID);
      upperY0=0;
    }else if(!myoo&&typeof window.makeBankaiBody==='function'){
      full=false;
      legs=window.makeBankai();
      for(const l of legs) rig.add(l.root);
      upper=window.makeBankaiBody(); upper.position.set(0,HIP,0); upper.visible=true; rig.add(upper);
      armL=upper.userData.armL||null; armR=upper.userData.armR||null;
      foreL=upper.userData.armL_fore||null; foreR=upper.userData.armR_fore||null;
      sword=upper.userData.sword||null; head=upper.userData.head||null; torso=upper.userData.torso||null;
      if(sword) swordRestX=sword.rotation.x;
    }else if(myoo&&myoo.group&&pt.legL&&pt.legL_shin&&pt.legL_knee&&pt.legR&&pt.legR_shin&&pt.legR_knee){
      // 全身 GLB：上半身挂进 rig，腿节点移到 rig 下（不能留在 upper 里，否则位置/朝向会被叠加两次）
      full=true; upper=myoo.group; upper.position.set(0,0,0); upper.rotation.set(0,0,0); upper.visible=true; rig.add(upper);
      legs=[glbLimb('legL',-1),glbLimb('legR',1)].filter(Boolean);
      if(legs.length!==2){ console.warn('[bankai] glb legs incomplete, fallback'); rig.remove(upper); upper=null; full=false; legs=window.makeBankai(); for(const l of legs) rig.add(l.root); }
      else for(const l of legs) rig.add(l.root);
      armL=pt.armL||null; armR=pt.armR||null; foreL=pt.armL_fore||null; foreR=pt.armR_fore||null; sword=pt.sword||null; head=pt.head||null; torso=pt.torso||null;
      measureSword();
    }else{
      legs=window.makeBankai();
      for(const l of legs) rig.add(l.root);
      if(myoo&&myoo.group){
        upper=myoo.group; upper.position.set(0,HIP,0); upper.visible=true; rig.add(upper);
        armL=pt.armL||null; armR=pt.armR||null; sword=pt.sword||null; head=pt.head||null;
      }else if(typeof window.makeBankaiBody==='function'){
        upper=window.makeBankaiBody(); upper.position.set(0,HIP,0); rig.add(upper);
        armL=upper.userData.armL; armR=upper.userData.armR; sword=upper.userData.sword;
      } else upper=null;
    }
    game=walker(legs,impact,LIM,walkOpt);
    game.reset();
    for(const l of legs) if(l.game===undefined||l.game===null) l.game=game;
    const hp=world.hero.root.position;
    game.body.x=(hp.x-cityRoot.position.x)/S; game.body.z=(hp.z-cityRoot.position.z)/S;
    game.animate(0,null);
    trackX=game.body.x*S; trackZ=game.body.z*S;
    az=-1.06; cameraMode(0,false);
    last=0; shake=0; impactAge=0; elapsed=0; big=false; rest=0; keys.clear(); dragging=false; lastDrag=0;
    landedPulse=0; lastStepSide=0; swordSpring=0; slashT=-1; slashCool=0; slashHit=false; slashRebound=0; trailPts.length=0;
    ensureTrail();
    world.hero.root.visible=false;
    try{ if(camera.fov!==38){ camera.fov=38; camera.updateProjectionMatrix(); } }catch(e){}
    active=true;
    document.body.classList.add('giant');
    return true;
  }
  function exit(){
    if(!active)return;
    active=false; dragging=false;
    if(root){ scene.remove(root); root=null; }
    if(myoo&&myoo.group&&myoo.group.parent)myoo.group.parent.remove(myoo.group);
    if(trailMesh){ try{ scene.remove(trailMesh); trailGeo.dispose(); trailMat.dispose(); }catch(e){} trailMesh=trailGeo=trailMat=null; }
    if(ringMesh){ try{ scene.remove(ringMesh); ringMesh.geometry.dispose(); ringMat.dispose(); }catch(e){} ringMesh=ringMat=null; }
    trailPts.length=0; ringAge=9;
    rig=null; upper=null; full=false; armL=null; armR=null; foreL=null; foreR=null; sword=null; head=null; torso=null; legs=null; game=null; keys.clear(); big=false; rest=0;
    heroRig=null; walkOpt=WALK_OPT;
    slashT=-1; slashCool=0; slashHit=false; hitStop=0;
    world.hero.root.visible=true;
    try{ if(camera.fov!==56){ camera.fov=56; camera.updateProjectionMatrix(); } }catch(e){}
    document.body.classList.remove('giant');
    const sb=document.getElementById('stompBtn'); if(sb)sb.textContent='重踏';
  }
  function controls(){
    if(slashT>=0)return null;   // 挥刀期间不迈新步（当前步走完落地，双脚扎稳）
    const x=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0);
    const z=(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0);
    let yaw=game.body.yaw;
    if(hypot(x,z)>.13){
      yaw=az+atan2(x,z);
      const tx=clamp(game.body.x+sin(yaw)*212,-LIM/S,LIM/S),tz=clamp(game.body.z+cos(yaw)*212,-LIM/S,LIM/S);
      if(hypot(tx-game.body.x,tz-game.body.z)<14&&!big)return null;
    }else if(!big)return null;
    return {yaw,power:big,distance:dist,aim:false};
  }
  function limitCamera(d,a,h){ return clamp(a,Math.asin(clamp((56-h)/d,-1,1)),d>1350?.73:.9); }
  function frame(){
    if(!active||!game)return;
    if(world.hero.root.visible)world.hero.root.visible=false;   // run() 每帧会把它亮回来
    const now=performance.now();
    if(!last)last=now;
    const d=clamp((now-last)/1000,.001,.05); last=now;
    elapsed+=d; rest=Math.max(0,rest-d);
    if(game.animate(d,controls())){ big=false; rest=3.45; }
    const mv=game.moving;
    // 与原版一致：脚掌落地过程中持续压碎脚下建筑（逐层压沉，而不是一帧整栋消失）
    try{
      if(mv&&mv.t>.065) city.press(scaledBounds(legs[mv.side>0?1:0]),chip,mv.t/mv.duration);
    }catch(e){}
    // ---- 上半身：走路步态 + 挥刀动作 ----
    let slashing=false, slashJustHit=false, slA=0, slB=0;
    if(upper){
      const b=game.body;
      const ph=mv?clamp(mv.t/mv.duration,0,1):0;
      const sw=mv?Math.sin(Math.PI*ph)*mv.side:0;      // +1 = 右脚前迈程度
      const amp=mv?(mv.power?.55:1):0;
      if(mv&&mv.side!==lastStepSide){ landedPulse=Math.max(landedPulse,mv.power?.75:1); lastStepSide=mv.side; }
      landedPulse*=exp(-7.5*d);
      // 挥刀时间轴：A=蓄力程度，B=下劈程度
      let A=0,B=0;
      slashing=slashT>=0;
      if(slashing){
        if(hitStop>0){ hitStop-=d; } else slashT+=d;
        slashRebound=Math.max(0,slashRebound-d*2.2);
        if(slashT<WIND){ const u=slashT/WIND; A=1-(1-u)*(1-u); }
        else if(slashT<WIND+STRIKE){ const u=(slashT-WIND)/STRIKE; B=Math.pow(u,2.3); A=1-B; }
        else if(slashT<WIND+STRIKE+HOLD){ A=0; B=1; }
        else if(slashT<WIND+STRIKE+HOLD+RECOVER){ const u=clamp((slashT-WIND-STRIKE-HOLD)/RECOVER,0,1); const e=u*u*(3-2*u); A=0; B=1-e; }
        else { slashing=false; slashT=-1; slashCool=.35; A=0; B=0; trailPts.length=0; }
        if(slashing&&!slashHit&&slashT>=WIND+STRIKE){ slashHit=true; slashRebound=1; slashJustHit=true; hitStop=.07; }
      } else slashCool=Math.max(0,slashCool-d);
      slA=A; slB=B;
      const w=clamp(A+B,0,1), wl=1-w;
      const sho=SHO_RS+(SHO_UP-SHO_RS)*A+(SHO_DN-SHO_RS)*B;
      const elb=ELB_RS+(ELB_UP-ELB_RS)*A+(ELB_DN-ELB_RS)*B;
      const wri=WRI_RS+(WRI_UP-WRI_RS)*A+(WRI_DN-WRI_RS)*B;
      const bob=mv?44*Math.sin(Math.PI*ph)*amp:0;
      const sink=-58*landedPulse;
      if(mode==='hero'){
        // —— 原作主角改装版：容器=角色（含髋/头/双臂），腿链独立由 IK 驱动 ——
        const hm=heroRig, rs=hm.rest, rp=hm.restPos;
        upper.position.set(b.x,bob*wl+sink,b.z);              // 角色脚底贴地
        upper.rotation.set(0,b.yaw,0);
        hm.state.HY=upper.position.y+hm.HIP;                  // 髋的绝对高度 → IK 用
        const walkTwist=-.26*sw*amp, walkRoll=.11*sw*amp, walkPitch=(mv?.07:0)+.14*landedPulse;
        const slTwist=.40*A-.34*B, slPitch=-.12*A+.34*B, slRoll=-.07*A+.11*B;
        if(torso){
          torso.rotation.set(rs.torso.x+walkPitch*wl+slPitch,
                             rs.torso.y+walkTwist*wl+slTwist,
                             rs.torso.z+walkRoll*wl+slRoll);
          torso.position.set(rp.torso.x,rp.torso.y,rp.torso.z-.018*A+.038*B);
        }
        if(head){
          head.rotation.set(rs.head.x+(.04-walkPitch*.4)*wl+(-.10*A+.26*B),
                            rs.head.y+(-walkTwist*.55)*wl-slTwist*.35,
                            rs.head.z);
        }
        const hsho=HERO_SHO_RS+(HERO_SHO_UP-HERO_SHO_RS)*A+(HERO_SHO_DN-HERO_SHO_RS)*B;
        const helb=HERO_ELB_RS+(HERO_ELB_UP-HERO_ELB_RS)*A+(HERO_ELB_DN-HERO_ELB_RS)*B;
        const hwri=HERO_WRI_RS+(HERO_WRI_UP-HERO_WRI_RS)*A+(HERO_WRI_DN-HERO_WRI_RS)*B;
        if(armL) armL.rotation.set(rs.armL.x+(.30*sw*amp)*wl+(1.10*A+.25*B), rs.armL.y, rs.armL.z-.05+(-.26*A-.10*B));
        if(foreL) foreL.rotation.set(rs.foreL.x+(.30*A+.40*B), rs.foreL.y, rs.foreL.z);
        if(armR) armR.rotation.set(rs.armR.x+(.30*sw*amp)*wl+hsho, rs.armR.y, rs.armR.z+.05+(.34*A-.15*B));
        if(foreR) foreR.rotation.set(rs.foreR.x+helb, rs.foreR.y, rs.foreR.z);
        if(sword){
          const target=-.10*sw*amp*wl;
          swordSpring+=(target-swordSpring)*(1-exp(-11*d));
          const reb=slashRebound>0? .12*slashRebound*Math.sin((1-slashRebound)*26):0;
          sword.rotation.x=swordRestX+(hwri-HERO_WRI_RS)+reb;      // 刃口俯仰（相对静止位）
        }
        if(slashT>=WIND&&slashT<WIND+STRIKE+.10&&sword&&torso){
          try{
            upper.updateMatrixWorld(true);
            _tip.copy(TIP); sword.localToWorld(_tip);
            _mid.copy(MID); sword.localToWorld(_mid);
            trailPts.push({tx:_tip.x,ty:_tip.y,tz:_tip.z,mx:_mid.x,my:_mid.y,mz:_mid.z});
            if(trailPts.length>TRAIL_N)trailPts.shift();
          }catch(e){}
        }
        if(slashJustHit) slashHitFx();
      }else if(full){
        upper.position.set(b.x,bob*wl+sink-26*A+18*B,b.z);   // 蓄力下沉 → 命中压低
        upper.rotation.set(0,b.yaw,0);
        const walkTwist=-.30*sw*amp, walkRoll=.13*sw*amp, walkPitch=(mv?.10:0)+.17*landedPulse;
        // 蓄力：躯干右拧后仰、刀举过顶；下劈：全身前压、刃口朝下入地
        const slTwist=.46*A-.40*B, slPitch=-.22*A+.54*B, slRoll=-.08*A+.13*B;
        if(torso){
          torso.rotation.set(walkPitch*wl+slPitch, walkTwist*wl+slTwist, walkRoll*wl+slRoll);
          torso.position.z=-30*A+72*B;              // 蓄力后坐 → 命中前送
        }
        if(armL){                                    // 左臂同样参与：举刀时前伸上抬，下劈时随之下压
          armL.rotation.x=(-.62*sw*amp)*wl + (-1.35*A+.75*B);
          armL.rotation.z=-.05 + (-.30*A-.10*B);
        }
        if(foreL) foreL.rotation.x=-.08 + (-.35*A+.15*B);      // 左臂屈肘配重
        if(armR){
          armR.rotation.x=(.30*sw*amp)*wl + sho;              // 肩：负角=向前上举（正角=往后甩）
          armR.rotation.z=.05 + (.40*A-.18*B);
        }
        if(foreR) foreR.rotation.x=-.12 + elb;                // 肘：辅助把刀抬到头顶
        if(head){
          head.rotation.y=(-walkTwist*.55)*wl - slTwist*.35;
          head.rotation.x=(.04-walkPitch*.4)*wl + (-.12*A+.30*B);
        }
        if(sword){
          const target=-.10*sw*amp*wl;                   // 刀身走路时轻微滞后
          swordSpring+=(target-swordSpring)*(1-exp(-11*d));
          const reb=slashRebound>0? .12*slashRebound*Math.sin((1-slashRebound)*26):0;
          sword.rotation.x=swordSpring+wri+reb;      // 腕：控制刃口朝向
        }
        // 刀光轨迹采样（下劈阶段 + 命中后 0.1s）
        if(slashT>=WIND&&slashT<WIND+STRIKE+.10&&sword&&torso){
          try{
            upper.updateMatrixWorld(true);
            _tip.copy(TIP); sword.localToWorld(_tip);
            _mid.copy(MID); sword.localToWorld(_mid);
            trailPts.push({tx:_tip.x,ty:_tip.y,tz:_tip.z,mx:_mid.x,my:_mid.y,mz:_mid.z});
            if(trailPts.length>TRAIL_N)trailPts.shift();
          }catch(e){}
        }
        if(slashJustHit) slashHitFx();
      }else{
        // 引擎自带模型：上身原点在髋中心，腿由 walker 驱动
        upper.position.set(b.x,HIP+bob*wl+sink,b.z);
        upper.rotation.set((mv?.05:0)*wl,b.yaw,0);
        if(torso) torso.rotation.set((mv?.05:0)*wl,(mv?.14:0)*sw*amp,0);
        if(armL) armL.rotation.x=(-.36*sw*amp)*wl + (-1.90*A+.80*B);   // 左臂同步抬起
        if(armR) armR.rotation.x=(.15*sw*amp)*wl + sho - (mv&&mv.power?1.15:0);
        if(foreL) foreL.rotation.x=-.10 + (-.35*A+.15*B);
        if(foreR) foreR.rotation.x=elb;
        if(sword) sword.rotation.x=swordRestX+wri;
      }
    }
    // 刀光带渲染/淡出
    if(trailMesh){
      const n=trailPts.length;
      let op=0;
      if(n>=2&&slashT>=0){
        if(slashT<WIND+STRIKE) op=.62;
        else op=Math.max(0,1-(slashT-(WIND+STRIKE))/.30)*.62;
      }
      if(op>.002){
        const pos=trailGeo.attributes.position.array;
        for(let i=0;i<TRAIL_N;i++){
          const p=trailPts[Math.min(i,n-1)];
          pos[i*6]=p.mx; pos[i*6+1]=p.my; pos[i*6+2]=p.mz;
          pos[i*6+3]=p.tx; pos[i*6+4]=p.ty; pos[i*6+5]=p.tz;
        }
        trailGeo.attributes.position.needsUpdate=true;
        trailMat.opacity=op; trailMesh.visible=true;
      } else trailMesh.visible=false;
    }
    // 命中冲击环
    if(ringMesh&&ringAge<1){
      ringAge+=d/.75; const u=Math.min(1,ringAge), r=26+u*190;
      ringMesh.scale.set(r,r,1); ringMat.opacity=.8*Math.pow(1-u,1.6);
      if(u>=1)ringMat.opacity=0;
    }
    impactAge+=d; shake*=exp(-11*d);
    const f=1-exp(-6*d);
    const bx=game.body.x*S, bz=game.body.z*S;
    trackX=lerp(trackX,bx,f); trackZ=lerp(trackZ,bz,f);

    const width=camera.aspect;
    const dCam=Math.min(1500,dist*Math.max(1,.98/width))*(1-.055*clamp(slA+slB,0,1));
    const a=limitCamera(dCam,tilt,focus);
    const lx=trackX+86*S*sin(game.body.yaw), lz=trackZ+86*S*cos(game.body.yaw);
    const cx=lx+sin(az)*dCam*cos(a), cz=lz+cos(az)*dCam*cos(a);
    let cy=focus+sin(a)*dCam;
    const street=1-T.MathUtils.smoothstep(tilt,.01,.146);
    if(street>0&&elapsed-lastCheck>.058){
      lastCheck=elapsed;
      const dx=(bx-trackX)*1.39,dz=(bz-trackZ)*1.39;
      try{ const cl=Math.max(city.clearance(lx,lz,cx,cz,focus),city.clearance(lx+dx,lz+dz,cx+dx,cz+dz,focus)); lowTarget=18+Math.max(0,cl-86)*.22; }
      catch(e){ lowTarget=20; }
    }
    if(street>0){
      const rate=lowTarget>lowHeight?8.7:4.3;
      const e=lowHeight-lowTarget,c=lowSpeed+rate*e,decay=exp(-rate*d);
      const dest=lowTarget+(e+c*d)*decay;
      lowSpeed=clamp((lowSpeed-rate*c*d)*decay,-41,68);
      lowHeight+=clamp(dest-lowHeight,-41*d,68*d);
    }
    cy=Math.max(cy,lerp(16,lowHeight,street));
    const wobble=shake*.32*(1-street);
    const settle=street*shake*.08*sin(impactAge*21);
    const ox=cityRoot.position.x, oz=cityRoot.position.z;
    camera.position.set(ox+cx+wobble*sin(elapsed*46), cy+wobble*cos(elapsed*50)-settle, oz+cz);
    camera.lookAt(ox+lx+wobble*.32*cos(elapsed*56), focus+wobble*sin(elapsed*43)-settle*.47, oz+lz);
    // 重踏按钮文案（冷却 / 已排队）
    const sb=document.getElementById('stompBtn');
    if(sb){ const label=big?'已排队':rest>0?rest.toFixed(1)+' 秒':'重踏'; if(sb.textContent!==label)sb.textContent=label; }
    // 挥刀按钮冷却提示
    const fb=document.getElementById('slashBtn');
    if(fb){ const dis=slashT>=0||slashCool>0; if(fb.__dis!==dis){ fb.__dis=dis; fb.style.opacity=dis?.55:1; fb.style.pointerEvents=dis?'none':'auto'; } }
  }
  function stomp(){ requestStomp(); }
  return {enter,exit,stomp,requestStomp,slash:requestSlash,requestSlash,cameraMode,toggle(){active?exit():enter();},frame,
    get active(){return active;},get slashing(){return slashT>=0;},get body(){return game&&{x:game.body.x*S,z:game.body.z*S};},get cam(){return {az,dist,tilt,focus,camIndex};},
    get rest(){return rest;},get big(){return big;},get scale(){return S;}};
}
