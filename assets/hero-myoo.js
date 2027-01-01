// 一剑山海原作主角模型 → 黑绳天谴明王（巨物改装）
//  · 身体：克隆原作主角（骨链 肩→肘→腕 完整，可直接驱动挥刀）
//  · 腿  ：原作腿是三块烘焙刚性件（短靴/束踝/袴），拆出后挂到自建的 踝→膝→髋 骨链，
//          由自研两连杆 IK 精确求解（walker 的近似角只用来定足点）
//  · 装甲：兜 + 红鬼面 + 灰白双角 / 暗紫漆甲 + 金饰 / 三层大袖 / 草摺 / 紫色粗绳腰带 / 巨大弯刃太刀
export function createHeroMyoo(ctx){
  const {T,hero,rig}=ctx;
  const GS=720;                       // 角色单位 → rig 单位（rig 再乘 S=0.14 → 世界米）
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const PI=Math.PI;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const quatY=(a)=>{const q=new T.Quaternion(); q.setFromAxisAngle(V(0,1,0),a); return q;};
  const quatE=(x,y,z)=>{const q=new T.Quaternion(); q.setFromEuler(new T.Euler(x||0,y||0,z||0,'XYZ')); return q;};
  const M=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
  const MAT={
    armor: M(0x392c55,.34,.46), armorL:M(0x4c3b6e,.34,.52), trim: M(0xc9a24a,.66,.34),
    mask:  M(0xc03024,.10,.60),  horn: M(0xd9d3c6,.14,.58), rope: M(0x6b32a0,.04,.93),
    blade: M(0xd8dde5,.48,.28),  edge: M(0xf2f6ff,.66,.18), spine: M(0x4a4e59,.62,.34), gold: M(0xdcb761,.72,.28),
    skin:  M(0xc9a184,.04,.80),  red:  M(0x9e2530,.08,.82), dark: M(0x1a1622,.40,.55),
    hair:  M(0xd8d2c4,.12,.62),  steel:M(0x8e97a6,.55,.40)
  };
  const B=(w,h,d)=>new T.BoxGeometry(w,h,d);
  const C=(r1,r2,h,s)=>new T.CylinderGeometry(r1,r2,h,s||12);
  const add=(p,g,m,x,y,z,rx,ry,rz)=>{
    const o=new T.Mesh(g,m);
    o.position.set(x||0,y||0,z||0); o.rotation.set(rx||0,ry||0,rz||0);
    o.castShadow=true; p.add(o); return o;
  };
  const grp=(p,x,y,z)=>{const g=new T.Group(); g.position.set(x||0,y||0,z||0); p.add(g); return g;};

  // ================= 1) 克隆原作角色 =================
  const root=hero.root.clone(true);
  root.name='MyooHero';
  root.position.set(0,0,0); root.rotation.set(0,0,0); root.scale.setScalar(1);
  root.updateMatrixWorld(true);

  const bodyG=root.children.find(c=>c.getObjectByName('左肩'))||root.children[0];
  const brow=root.getObjectByName('眉目');
  // 头组：眉目的祖先中、父亲为躯干组的那一层（含眉目/面甲/青丝/簪饰）
  let headG=brow?brow.parent:bodyG;
  if(brow){ let p=brow.parent; while(p&&p.parent&&p.parent!==bodyG) p=p.parent; if(p&&p.parent===bodyG) headG=p; }
  const armR=root.getObjectByName('右肩'), armL=root.getObjectByName('左肩');
  const foreR=root.getObjectByName('右肘'), foreL=root.getObjectByName('左肘');
  const wrR=root.getObjectByName('右腕'),   wrL=root.getObjectByName('左腕');
  const handR=root.getObjectByName('剑诀 · 右手');

  // ================= 2) 改色 / 隐藏拖地袍摆 =================
  // 原主角是「白蓝金袍 + 拖地长摆」，天谴明王要「暗紫漆甲 + 金饰」：
  // 隐藏所有下摆过膝的袍片，露出被重绑的腿；袍片残件改成甲色。
  const HIDE=['内裙','前幅','后幅','垂带','披风','褶裳','白襟'];
  const recolor=(o,c,m,r)=>{
    if(!o||!o.isMesh||!o.material)return;
    const one=(x)=>{
      const c2=x.clone();
      if(c2.map){ c2.map=null; }                       // 原贴图会把颜色压成黑/原色，直接剥掉走纯色漆甲
      c2.vertexColors=false;                          // 原作靠顶点色上色，会把漆甲乘黑，必须关掉
      if(c2.color)c2.color.setHex(c);
      if(m!==undefined)c2.metalness=m;
      if(r!==undefined)c2.roughness=r;
      if(c2.emissive&&c2.emissiveIntensity!==undefined)c2.emissiveIntensity=0;
      c2.needsUpdate=true;
      return c2;
    };
    o.material=Array.isArray(o.material)?o.material.map(one):one(o.material);
  };
  root.traverse(function(o){
    if(!o.isMesh)return;
    const n=o.name||'';
    let hide=false;
    for(const h of HIDE) if(n.indexOf(h)>=0){ hide=true; break; }
    if(hide){ o.visible=false; return; }
    if(n.indexOf('青丝')>=0) recolor(o,0x141420,.18,.50);
    else if(n.indexOf('朱绦')>=0) recolor(o,0x9e2530,.08,.82);
    else if(n.indexOf('簪饰')>=0||n.indexOf('束发')>=0) recolor(o,0xc9a24a,.66,.34);
    else if(n.indexOf('鹤隐')>=0||n.indexOf('镇渊')>=0||n.indexOf('掩月')>=0||n.indexOf('眉目')>=0) o.visible=false;
    else if(n.indexOf('袴')>=0||n.indexOf('束踝')>=0||n.indexOf('短靴')>=0) recolor(o,0x392c55,.36,.44);
    else if(n.indexOf('袖')>=0) recolor(o,0x4c3b6e,.32,.52);
    else if(n.indexOf('剑诀')>=0) recolor(o,0x241f33,.30,.58);
    else if(n.indexOf('颈项')>=0) recolor(o,0xc9a184,.04,.80);
    else if(n.indexOf('交领')>=0||n.indexOf('月扣')>=0) recolor(o,0x2b2140,.36,.48);
    else if(n.indexOf('束带')>=0) recolor(o,0x2b2140,.36,.48);
    else recolor(o,0x392c55,.36,.46);
  });

  // ================= 3) 坐标工具（角色空间 = root 的局部空间） =================
  // 角色空间：X 右、Y 上、-Z 前。rig 空间：+Z 前、-X 右手。
  const charMat=(o)=>{                       // o 的变换（相对 root 的局部空间）
    let m=o.matrix.clone(); let p=o.parent;
    while(p&&p!==root){ m.premultiply(p.matrix); p=p.parent; }
    return m;
  };
  const charBox=(o)=>{                        // o 在角色空间的包围盒
    root.updateMatrixWorld(true);
    const inv=new T.Matrix4().copy(root.matrixWorld).invert();
    const b=new T.Box3();
    o.traverse(function(m){
      if(!m.isMesh||!m.geometry)return;
      m.geometry.computeBoundingBox();
      const bb=m.geometry.boundingBox.clone();
      bb.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));
      b.union(bb);
    });
    return b;
  };
  // 把「角色空间的点 p」放到 parent 下（parent 在角色内部）
  const placeChar=(parent,p,rot)=>{
    const cm=new T.Matrix4().compose(p,rot||quatE(0,0,0),V(1,1,1));
    const local=new T.Matrix4().copy(charMat(parent)).invert().multiply(cm);
    const g=new T.Group();
    g.matrix.copy(local); g.matrix.decompose(g.position,g.quaternion,g.scale);
    parent.add(g); return g;
  };

  // ================= 4) 拆腿件 =================
  const legsRaw=[];
  root.children.forEach(function(c){
    if(c===bodyG)return;
    let names=c.name||'';
    c.traverse(function(o){ if(o.isMesh&&o.name) names+='|'+o.name; });
    let type=null;
    if(names.indexOf('短靴')>=0) type='boot';
    else if(names.indexOf('束踝')>=0) type='shin';
    else if(names.indexOf('袴')>=0) type='thigh';
    if(!type)return;
    const box=charBox(c);
    const side=(box.min.x+box.max.x)<0?'L':'R';
    legsRaw.push({group:c,type:type,box:box,side:side});
  });
  const pick=(side,type)=>{ for(const p of legsRaw) if(p.side===side&&p.type===type) return p; return null; };

  // 关节高度（角色空间，实测：靴顶=踝 / 胫顶=膝 / 躯干组原点=髋）
  const ANK_C=0.190, KNEE_C=0.615, HIP_C=1.001;
  const ANK_R=ANK_C*GS, KNEE_R=KNEE_C*GS, HIP_R=HIP_C*GS;
  const bLen=KNEE_R-ANK_R, aLen=HIP_R-KNEE_R;
  const HIP_HALF=0.110*GS;                    // 髋/腿轴到中轴的距离（rig 单位）

  // ================= 5) 容器 =================
  const container=new T.Group(); container.name='MyooHeroRig'; rig.add(container);
  container.add(root);
  root.rotation.y=PI; root.scale.setScalar(GS);   // 角色面朝 -Z → rig +Z

  // ================= 6) 腿骨链（rig 空间） =================
  const legs=[];
  const state={HY:HIP_R, containerY:0, d:[null,null]};
  for(const side of ['R','L']){
    const eBoot=pick(side,'boot'), eShin=pick(side,'shin'), eThigh=pick(side,'thigh');
    if(!eBoot||!eShin||!eThigh) continue;
    const rigSide=(side==='L')?1:-1;                 // 角色左腿 → rig +X
    const axisX=eBoot.group.position.x;             // 腿轴（角色空间）
    const axisZ=eBoot.group.position.z;
    // 角色空间 → rig 空间（含踝点偏移）：M = Ry(π)·S(GS)·T(-P)
    const P=V(axisX,ANK_C,axisZ);
    const Mchar=new T.Matrix4().compose(V(0,0,0),quatY(PI),V(GS,GS,GS))
                     .multiply(new T.Matrix4().makeTranslation(-P.x,-P.y,-P.z));
    const rootG=new T.Group(); rootG.name='MyooLeg'+side; rig.add(rootG);
    const gFoot=new T.Group(); rootG.add(gFoot);
    const gShin=new T.Group(); rootG.add(gShin);
    const gKnee=new T.Group(); gShin.add(gKnee); gKnee.position.set(0,bLen,0);
    const restFoot=new T.Matrix4(), restShin=new T.Matrix4(),
          restKnee=new T.Matrix4().makeTranslation(0,bLen,0);
    const mount=(piece,bone,rest)=>{
      // rest 是骨骼在「踝原点 rig 坐标系」里的静止变换（rig 单位），
      // 必须放在最外层，否则会被角色→rig 的 720 倍缩放二次放大
      const loc=new T.Matrix4().copy(rest).invert().multiply(Mchar).multiply(piece.group.matrix);
      bone.add(piece.group);
      piece.group.matrix.copy(loc);
      piece.group.matrix.decompose(piece.group.position,piece.group.quaternion,piece.group.scale);
    };
    mount(eBoot,gFoot,restFoot);
    mount(eShin,gShin,restShin);
    mount(eThigh,gKnee,restKnee);
    // —— 关节装甲（盖住刚性件接缝）：骨骼在 rig 空间，尺寸要按 GS 换算 ——
    const R=v=>v*GS;
    const greave=grp(gShin,0,0,0);
    add(greave,C(R(.086),R(.074),R(.470),12),MAT.armor,0,R(.155),0);
    add(greave,C(R(.094),R(.098),R(.030),12),MAT.trim,0,R(.385),0);
    add(greave,C(R(.094),R(.100),R(.026),12),MAT.trim,0,R(-.062),0);
    for(let i=0;i<4;i++){
      add(greave,B(R(.152),R(.092),R(.026)),i%2?MAT.armorL:MAT.armor,0,R(-.048+i*.104),R(.092));
      add(greave,B(R(.158),R(.018),R(.032)),MAT.trim,0,R(-.048+i*.104)-R(.050),R(.098));
    }
    for(const s of [-1,1]){
      add(greave,B(R(.022),R(.420),R(.074)),MAT.armorL,s*R(.086),R(.150),0);
      add(greave,new T.TorusGeometry(R(.096),R(.012),8,20),MAT.rope,0,R(.055),0,PI/2,0,0);
    }
    const kneeP=grp(gKnee,0,0,0);
    add(kneeP,B(R(.205),R(.160),R(.195)),MAT.armor,0,R(-.004),R(.010));
    add(kneeP,B(R(.215),R(.022),R(.205)),MAT.trim,0,R(.078),R(.010));
    add(kneeP,B(R(.215),R(.020),R(.205)),MAT.trim,0,R(-.084),R(.010));
    add(kneeP,B(R(.082),R(.062),R(.036)),MAT.gold,0,R(-.004),R(.112));
    add(kneeP,B(R(.190),R(.330),R(.030)),MAT.armor,0,R(.150),R(.150));     // 大腿甲
    for(let i=0;i<2;i++) add(kneeP,B(R(.196),R(.016),R(.036)),MAT.trim,0,R(.150)+R(.075-i*.150),R(.154));
    // 脚掌接触带（rig 单位）
    const strips=[];
    const bx=eBoot.box;
    const cx=(bx.min.x+bx.max.x)/2, cz=(bx.min.z+bx.max.z)/2;
    const lo=(bx.min.x-cx)*GS, hi=(bx.max.x-cx)*GS;
    for(let z=bx.min.z; z<bx.max.z; z+=.02) strips.push({lo:lo,hi:hi,z:-(z+.01-cz)*GS,bottom:-ANK_R});
    const bounds={strips,x:0,z:0,c:1,s:0,lift:0,pitch:0,min:0,
      set(x,z,yaw,lift,pitch){
        this.x=x; this.z=z; this.c=Math.cos(yaw); this.s=Math.sin(yaw);
        const cp=Math.cos(pitch),sp=Math.sin(pitch); this.min=1e6;
        for(const b of strips){
          b.offset=.5*(b.lo+b.hi); b.width=.5*(b.hi-b.lo)+2.4;
          b.along=b.z*cp+(b.bottom+11)*sp; b.span=5.8+13*Math.abs(sp);
          b.floor=Math.max(.8, ANK_R-1.8+lift+b.bottom*cp-b.z*sp-5*Math.abs(sp));
          this.min=Math.min(this.min,b.floor);
        }
      }};
    legs.push({side:rigSide, idx:legs.length, root:rootG, gFoot:gFoot, gShin:gShin, gKnee:gKnee,
      ANK:ANK_R, aLen:aLen, bLen:bLen, bounds:bounds, game:null, data:null,
      set(x,z,yaw,lift,pitch,toe,shinA,thighA){ solveLeg(this,x,z,yaw,lift,pitch); }});
  }

  // ================= 7) 两连杆 IK =================
  function solveLeg(leg,x,z,yaw,lift,pitch){
    const st=state, body=leg.game?leg.game.body:null;
    const d={x:x,z:z,yaw:yaw,lift:lift}; leg.data=d; st.d[leg.idx]=d;
    leg.root.position.set(x,leg.ANK+lift,z);
    leg.root.rotation.y=yaw;
    if(!body){ leg.gShin.rotation.x=0; leg.gKnee.rotation.x=0; leg.gFoot.rotation.x=pitch; return; }
    const sy=Math.sin(yaw),cy=Math.cos(yaw);
    const by=body.yaw||0;
    const rx=Math.cos(by)*leg.side*HIP_HALF, rz=-Math.sin(by)*leg.side*HIP_HALF;
    const dx=(body.x+rx)-x, dz=(body.z+rz)-z;
    const fwd=dx*sy+dz*cy;
    const v=st.HY-(leg.ANK+lift);
    let R=Math.hypot(fwd,v);
    const maxR=leg.aLen+leg.bLen;
    if(R>maxR*0.999){ R=maxR*0.999; }
    const phi=Math.atan2(fwd,v);
    const alpha=Math.acos(clamp((leg.bLen*leg.bLen+R*R-leg.aLen*leg.aLen)/(2*leg.bLen*R),-1,1));
    const sAng=phi+alpha;
    const kf=Math.sin(sAng)*leg.bLen, kv=Math.cos(sAng)*leg.bLen;
    const tAng=Math.atan2(fwd-kf,v-kv);
    leg.gShin.rotation.x=sAng;
    leg.gKnee.rotation.x=tAng-sAng;
    leg.gFoot.rotation.x=pitch;
  }

  // ================= 8) 装甲 =================
  // ---- 兜 + 红鬼面 + 双角（挂在头组下） ----
  const hb=charBox(brow||headG);
  const hc=V((hb.min.x+hb.max.x)/2,(hb.min.y+hb.max.y)/2,(hb.min.z+hb.max.z)/2);
  const helm=placeChar(headG, V(hc.x, hc.y+0.015, hc.z+0.012)); helm.name='MyooHelm';
  add(helm,C(.200,.168,.230,12),MAT.armor,0,.020,0);              // 兜（桶形，压矮加宽）
  add(helm,C(.168,.208,.036,12),MAT.trim,0,-.100,0);              // 颈圈
  add(helm,C(.140,.172,.022,12),MAT.gold,0,-.122,0);
  add(helm,B(.060,.034,.270),MAT.gold,0,.130,0);                  // 顶脊
  add(helm,B(.202,.186,.058),MAT.mask,0,-.020,-.140);             // 红鬼面
  add(helm,B(.212,.034,.062),MAT.gold,0,.070,-.144);              // 眉庇
  add(helm,B(.044,.090,.056),MAT.trim,0,-.038,-.150);             // 鼻梁
  add(helm,B(.048,.042,.050),MAT.dark,-.050,.016,-.152,0,0,.24);  // 眼窝（内斜）
  add(helm,B(.048,.042,.050),MAT.dark, .050,.016,-.152,0,0,-.24);
  add(helm,B(.040,.044,.052),MAT.horn,-.044,-.108,-.154);        // 獠牙
  add(helm,B(.040,.044,.052),MAT.horn, .044,-.108,-.154);
  add(helm,B(.090,.048,.046),MAT.rope,0,-.130,-.148);             // 紫色系绳
  add(helm,B(.150,.046,.072),MAT.gold,0,.100,-.118);              // 前立颊
  for(const s of [-1,1]){
    const h=grp(helm,0,0,0);
    h.position.set(s*.142,.115,.048); h.rotation.set(-.22,0,s*1.02);
    add(h,C(.060,.098,.165,8),MAT.horn,0,.078,0);                 // 角根（粗）
    add(h,C(.034,.064,.135,8),MAT.horn,0,.205,0,0,0,s*.42);
    add(h,C(.012,.036,.080,8),MAT.horn,0,.288,0,0,0,s*.58);
    add(h,B(.090,.078,.090),MAT.trim,0,-.012,0);
  }
  // 兜顶金冠（三棱笈）
  for(let i=-1;i<=1;i++){
    const c=grp(helm,0,0,0);
    c.position.set(i*.055,.140,0); c.rotation.set(-.18,0,i*.26);
    add(c,C(.016,.030,.130,6),MAT.gold,0,.062,0);
    add(c,B(.040,.030,.040),MAT.trim,0,.005,0);
  }
  // 背轮（金色头轮）
  const halo=grp(headG,0,0,0);
  halo.position.set(0,.115,.070);
  add(halo,new T.TorusGeometry(.235,.022,8,28),MAT.gold,0,0,0,0,0,0);
  add(halo,new T.TorusGeometry(.185,.012,6,24),MAT.trim,0,0,0,0,0,0);
  // ---- 三层大袖肩甲（挂在肩骨上） ----
  for(const [sd,sh] of [[-1,armL],[1,armR]]){
    if(!sh)continue;
    const pd=grp(sh,0,0,0);
    pd.position.set(sd*.085,.055,.0); pd.rotation.z=-sd*.16;
    for(let i=0;i<3;i++){
      const w=.300-i*.020, d=.290-i*.020;
      add(pd,B(w,.058,d),i%2?MAT.armorL:MAT.armor,sd*(.030+i*.024),-i*.050,0,0,0,sd*(.16+i*.09));
      add(pd,B(w+.016,.016,d+.016),MAT.trim,sd*(.030+i*.024),-i*.050-.034,0,0,0,sd*(.16+i*.09));
    }
    add(pd,C(.032,.032,.16,10),MAT.rope,sd*.075,-.015,.115,PI/2,0,0);
    add(pd,B(.085,.085,.032),MAT.gold,sd*.015,-.035,.130);
  }
  // ---- 胸甲 / 腹甲（躯干组 = 髋原点） ----
  const chest=grp(bodyG,0,0,0); chest.name='MyooChest';
  for(let i=0;i<3;i++){
    const w=.480-i*.024, d=.300-i*.012, h=.096;
    add(chest,B(w,h,d),i%2?MAT.armorL:MAT.armor,0,.272+i*.100,-.030);
    add(chest,B(w+.016,.015,d+.016),MAT.trim,0,.272+i*.100+.051,-.030);
  }
  add(chest,B(.052,.300,.050),MAT.gold,0,.420,-.180);
  add(chest,C(.205,.215,.046,12),MAT.armor,0,.612,-.010);
  add(chest,C(.188,.204,.016,12),MAT.trim,0,.632,-.010);
  add(chest,B(.470,.104,.290),MAT.armor,0,.148,-.020);
  add(chest,B(.482,.018,.302),MAT.trim,0,.202,-.020);
  for(const s of [-1,1]) add(chest,B(.130,.290,.220),MAT.armorL,s*.242,.430,.030,0,0,s*.18);
  // ---- 草摺（四面板甲）+ 紫色粗绳腰带 ----
  const hipG=grp(bodyG,0,0,0); hipG.name='MyooHip';
  const panels=[[0,.205,0],[0,-.205,PI],[.205,0,PI/2],[-.205,0,-PI/2]];
  for(const [px,pz,ry] of panels){
    const p=grp(hipG,0,0,0); p.position.set(px,0,pz); p.rotation.y=ry;
    for(let r=0;r<3;r++){
      add(p,B(.292,.062,.020),r%2?MAT.armorL:MAT.armor,0,-(.030+r*.086),0);
      add(p,B(.300,.015,.028),MAT.trim,0,-(.030+r*.086)-.034,0);
    }
    for(const s of [-1,1]) add(p,C(.009,.009,.29,8),MAT.rope,s*.138,-.100,0);
  }
  for(const y of [.070,.028]) add(hipG,new T.TorusGeometry(.172,.026,8,24),MAT.rope,0,y,0,PI/2,0,0);
  add(hipG,B(.185,.062,.062),MAT.gold,0,.048,-.172);
  // ---- 巨大弯刃太刀（右手） ----
  // 截面约定（刀局部系，与 swordMount 右手系基底一致）：
  //   刀轴 -Z（刀尖）、柄 +Z；刃宽沿 Y，刃口在 -Y（下劈方向），厚度沿 X；
  //   弯弧 curve 取负（向 -Y 刃侧鼓出）→ 刃口落在弧线外凸侧，即太刀正确的「反り」。
  const swordMount=grp(wrR,0,0,0); swordMount.name='MyooSwordMount';
  const sword=grp(swordMount,0,0,0); sword.name='MyooSword';
  const BL=.86, SEG=8, curve=-.105;
  for(let i=0;i<SEG;i++){
    const t0=i/SEG, t1=(i+1)/SEG;
    const z0=-t0*BL, z1=-t1*BL;
    const y0=curve*Math.sin(t0*PI*.92), y1=curve*Math.sin(t1*PI*.92);
    const dz=z1-z0, dy=y1-y0, len=Math.hypot(dz,dy);
    const w=.165-t0*.100;                      // 宽刃：根部 .165 → 刀尖 .065（贴近设定图斩月刀）
    const seg=add(sword,B(.026,w,len*1.06),MAT.blade,0,(y0+y1)/2,(z0+z1)/2);
    seg.rotation.x=Math.atan2(-dy,dz);
    const ed=add(sword,B(.034,.020,len*1.06),MAT.edge,0,(y0+y1)/2-w*.52,(z0+z1)/2);
    ed.rotation.x=seg.rotation.x;
    const sp=add(sword,B(.030,.016,len*1.06),MAT.spine,0,(y0+y1)/2+w*.52,(z0+z1)/2);
    sp.rotation.x=seg.rotation.x;
  }
  add(sword,C(.014,.014,.24,10),MAT.rope,0,0,.16,PI/2,0,0);
  add(sword,C(.082,.082,.016,16),MAT.gold,0,0,.056,PI/2,0,0);
  add(sword,C(.066,.066,.014,16),MAT.trim,0,0,.044,PI/2,0,0);
  add(sword,B(.110,.100,.030),MAT.gold,0,0,.078);
  add(sword,B(.062,.058,.125),MAT.trim,0,0,.132);
  (function(){
    const wristLocal=charMat(wrR);
    const dir=V(0,-.45,-.89).normalize();
    const Zb=dir.clone().negate(), Xb=V(1,0,0);
    // 必须是右手系：Y = Z × X（用 X×Z 会得到镜像基底，刃口俯仰方向会整个反过来）
    const Yb=new T.Vector3().crossVectors(Zb,Xb);
    const m=new T.Matrix4().set(
      Xb.x,Yb.x,Zb.x,0,
      Xb.y,Yb.y,Zb.y,0,
      Xb.z,Yb.z,Zb.z,0,
      0,0,0,1);
    let grip;
    if(handR){ const g=charBox(handR); grip=V((g.min.x+g.max.x)/2,(g.min.y+g.max.y)/2,(g.min.z+g.max.z)/2); }
    else grip=V(.27,.80,-.03);
    m.setPosition(grip);
    const loc=new T.Matrix4().copy(wristLocal).invert().multiply(m);
    swordMount.matrix.copy(loc);
    swordMount.matrix.decompose(swordMount.position,swordMount.quaternion,swordMount.scale);
  })();
  const TIP=new T.Vector3(0,curve*Math.sin(PI*.92),-BL);
  const MID=new T.Vector3(0,curve*Math.sin(PI*.92)*.86,-BL*.84);

  // ================= 9) 收尾 =================
  const restOf=(o)=>o?{x:o.rotation.x,y:o.rotation.y,z:o.rotation.z}:{x:0,y:0,z:0};
  const posOf=(o)=>o?{x:o.position.x,y:o.position.y,z:o.position.z}:{x:0,y:0,z:0};
  return {
    container:container, root:root, GS:GS, state:state, limbs:legs,
    TIP:TIP, MID:MID, ANK:ANK_R, HIP:HIP_R, aLen:aLen, bLen:bLen, HIP_HALF:HIP_HALF,
    parts:{torso:bodyG, head:headG, armL:armL, armR:armR, armL_fore:foreL, armR_fore:foreR,
           wristR:wrR, wristL:wrL, sword:sword, swordMount:swordMount, hip:hipG},
    rest:{armR:restOf(armR), armL:restOf(armL), foreR:restOf(foreR), foreL:restOf(foreL),
          wristR:restOf(wrR), wristL:restOf(wrL), head:restOf(headG), torso:restOf(bodyG)},
    restPos:{torso:posOf(bodyG), head:posOf(headG)},
    mats:MAT
  };
}
