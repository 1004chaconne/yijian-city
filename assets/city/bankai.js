'use strict';
/* 卍解 · 黑绳天谴明王 (Kokujo Tengen Myoo) — procedural armored legs.
   Same limb contract consumed by walker():
     { root, set(x,z,yaw,lift,pitch,toe,shin,thigh), side, dust, bounds, surface, locate, guide }
   Local frame: origin = ankle (79.4 above ground), +Z forward, ground at y = -79.4, x mirrored by side. */
(function(){
  const T=THREE;
  const M=o=>new T.MeshStandardMaterial(o);
  const MAT={
    lacquer : M({color:0x14161a, metalness:.38, roughness:.42, emissive:0x1d222c, emissiveIntensity:.6}),
    lacquer2: M({color:0x1e2127, metalness:.42, roughness:.46, emissive:0x232a36, emissiveIntensity:.55}),
    iron    : M({color:0x22262d, metalness:.46, roughness:.5,  emissive:0x1a1e26, emissiveIntensity:.55}),
    edge    : M({color:0x383c45, metalness:.56, roughness:.38, emissive:0x2a2f3a, emissiveIntensity:.5}),
    bronze  : M({color:0x5c4a29, metalness:.55, roughness:.42, emissive:0x241a0a, emissiveIntensity:.45}),
    bronze2 : M({color:0x836a39, metalness:.6,  roughness:.36, emissive:0x241a0a, emissiveIntensity:.35}),
    cord    : M({color:0x7e1b17, metalness:.05, roughness:.9,  emissive:0x1c0505, emissiveIntensity:.5}),
    rope    : M({color:0x0f0e0d, metalness:.05, roughness:.95, emissive:0x15130f, emissiveIntensity:.5})
  };

  const B=(w,h,d)=>new T.BoxGeometry(w,h,d);
  const C=(rt,rb,h,s=8)=>new T.CylinderGeometry(rt,rb,h,s);
  const Tor=(r,t,rs=8,ts=22)=>new T.TorusGeometry(r,t,rs,ts);
  function add(parent,geo,mat,x,y,z,rx,ry,rz){
    const m=new T.Mesh(geo,mat);
    m.position.set(x||0,y||0,z||0);
    m.rotation.set(rx||0,ry||0,rz||0);
    m.castShadow=m.receiveShadow=true;
    parent.add(m);
    return m;
  }
  function rivets(parent,pts,mat=MAT.bronze2,r=2.3){
    if(!pts.length)return;
    const im=new T.InstancedMesh(new T.SphereGeometry(r,6,4),mat,pts.length);
    const m=new T.Matrix4();
    for(let i=0;i<pts.length;i++){m.makeTranslation(pts[i][0],pts[i][1],pts[i][2]);im.setMatrixAt(i,m);}
    im.instanceMatrix.needsUpdate=true;im.castShadow=false;im.receiveShadow=true;
    parent.add(im);
  }

  function makeLimb(side){
    const root=new T.Group();
    const gFoot=new T.Group(); root.add(gFoot);
    const gToe=new T.Group();  gToe.position.set(0,-52,140); gFoot.add(gToe);
    const gShin=new T.Group(); root.add(gShin);
    const gKnee=new T.Group(); gKnee.position.set(0,412,0); gShin.add(gKnee);
    root.scale.x=side;

    // ================= foot / armored boot (ground at y = -79.4) =================
    add(gFoot,B(108,12,206),MAT.iron,    4,-73.4,45);                 // sole slab  y -79.4..-67.4
    add(gFoot,B(100,42,60), MAT.lacquer, 4,-46.4,-26);                // heel counter
    add(gFoot,B(100,48,92), MAT.lacquer, 4,-43.4,46);                 // mid foot (top -19.4)
    add(gFoot,B(98,53,56),  MAT.lacquer, 4,-40.9,118);                // instep block (z 90..146, top -14.4)
    add(gFoot,B(104,10,12), MAT.edge,    4,-58,-54);                  // heel guard
    add(gFoot,B(104,6,14),  MAT.bronze,  4,-70,-54);                  // heel sole trim
    // stepped instep lames (suneate scales)
    add(gFoot,B(98,10,46),  MAT.lacquer2,4,-16,22,.10);
    add(gFoot,B(96,10,44),  MAT.lacquer2,4,-12,64,.16);
    add(gFoot,B(94,10,42),  MAT.lacquer2,4,-8,104,.22);
    add(gFoot,B(100,5,6),   MAT.bronze,  4,-24,45,.10);
    add(gFoot,B(98,5,6),    MAT.bronze,  4,-20,85,.16);
    add(gFoot,B(96,5,6),    MAT.bronze,  4,-15,124,.22);
    add(gFoot,C(52,58,40),  MAT.iron,    0,-2,-6,0,Math.PI/8,0).scale.set(1,1,1.1); // ankle collar
    add(gFoot,Tor(57,4.5,6,18),MAT.cord, 0,20,-6,Math.PI/2,0,0).scale.set(1,1.06,1); // crimson cord
    add(gFoot,B(6,6,204),   MAT.bronze, -50,-68.5,45);               // sole side trims
    add(gFoot,B(6,6,204),   MAT.bronze,  58,-68.5,45);
    rivets(gFoot,[[-50,-66,-34],[-50,-66,6],[-50,-66,46],[-50,-66,86],[-50,-66,126],
                  [58,-66,-34],[58,-66,6],[58,-66,46],[58,-66,86],[58,-66,126],
                  [-34,-9,44],[-10,-9,44],[14,-9,44],[38,-9,44]]);

    // ================= toe cap (pivot at y=-52, z=140) =================
    add(gToe,B(104,12,68),  MAT.iron,    4,-21.4,34);                 // toe sole  world y -79.4..-67.4, z 140..208
    add(gToe,B(100,39,64),  MAT.lacquer, 4,4.3,33);                   // toe block world y -67.4..-28.4, z 141..205
    add(gToe,B(96,8,58),    MAT.bronze,  4,28,33);                    // toe top plate
    add(gToe,B(102,12,8),   MAT.edge,    4,-8,64);                    // toe nose guard
    add(gToe,B(102,6,5),    MAT.bronze,  4,-18,64.5);                 // toe sole front trim
    rivets(gToe,[[-38,30,58],[-14,30,58],[10,30,58],[34,30,58]]);

    // ================= shin greave =================
    add(gShin,C(60,46,404),MAT.lacquer,0,202,0,0,Math.PI/8,0).scale.set(1,1,1.12);
    add(gShin,C(64,54,150),MAT.lacquer,0,318,-6,0,Math.PI/8,0).scale.set(1,1,1.05); // calf swell
    add(gShin,C(66,66,22,10),MAT.iron, 0,396,0,0,Math.PI/10,0).scale.set(1,1,1.1);  // knee lower ring
    add(gShin,C(48,58,40), MAT.iron,   0,8,0,0,Math.PI/8,0).scale.set(1,1,1.1);     // ankle flare
    add(gShin,Tor(57,4.5,6,18),MAT.cord,0,30,0,Math.PI/2,0,0).scale.set(1,1.1,1);   // crimson cord
    // front 臑当: four stacked lames with bronze hems + rivets
    for(let i=0;i<4;i++){
      const y=56+i*96;
      add(gShin,B(72,102,14),MAT.lacquer2,4,y,56);
      add(gShin,B(74,6,15),  MAT.bronze,  4,y-44,57);
      add(gShin,B(5,86,6),   MAT.bronze, -31,y,63);
      add(gShin,B(5,86,6),   MAT.bronze,  39,y,63);
    }
    rivets(gShin,[[-24,92,63],[32,92,63],[-24,188,63],[32,188,63],[-24,284,63],[32,284,63],[-24,380,63],[32,380,63]]);
    // back 臑当: four stacked lames
    for(let i=0;i<4;i++){
      const y=56+i*96;
      add(gShin,B(70,102,12),MAT.lacquer2,4,y,-54);
      add(gShin,B(72,6,13),  MAT.bronze,  4,y-44,-55);
    }
    rivets(gShin,[[-22,92,-59],[30,92,-59],[-22,188,-59],[30,188,-59],[-22,284,-59],[30,284,-59],[-22,380,-59],[30,380,-59]]);
    // side trims
    add(gShin,B(6,380,10),MAT.bronze,-52,200,12);
    add(gShin,B(6,380,10),MAT.bronze, 60,200,12);

    // ================= knee guard + thigh =================
    add(gKnee,B(86,92,18),MAT.lacquer2,4,4,60,-.1);
    add(gKnee,B(92,8,20), MAT.bronze,  4,-40,62,-.1);
    add(gKnee,B(92,8,20), MAT.bronze,  4,48,62,-.1);
    add(gKnee,C(24,28,14,8),MAT.bronze2,4,6,73,Math.PI/2,0,0);
    add(gKnee,C(12,14,8,8), MAT.iron,   4,6,80,Math.PI/2,0,0);
    add(gKnee,B(12,64,64),MAT.iron,-45,2,34);
    add(gKnee,B(12,64,64),MAT.iron, 53,2,34);
    rivets(gKnee,[[-34,40,69],[42,40,69],[-34,-32,69],[42,-32,69]]);
    add(gKnee,C(72,60,250),MAT.lacquer,0,132,0,0,Math.PI/8,0).scale.set(1,1,1.08);
    // thigh front / back lames
    for(let i=0;i<3;i++){
      const y=54+i*82;
      add(gKnee,B(84,86,14),MAT.lacquer2,4,y,64);
      add(gKnee,B(86,6,15), MAT.bronze,  4,y-38,65);
      add(gKnee,B(5,72,6),  MAT.bronze, -33,y,71);
      add(gKnee,B(5,72,6),  MAT.bronze,  41,y,71);
      add(gKnee,B(80,86,12),MAT.lacquer2,4,y,-62);
      add(gKnee,B(82,6,13), MAT.bronze,  4,y-38,-63);
    }
    rivets(gKnee,[[-26,92,71],[34,92,71],[-26,174,71],[34,174,71],[-26,256,71],[34,256,71]]);
    // 黑绳 — black rope coils at the waist of the thigh
    add(gKnee,Tor(82,12,8,22),MAT.rope,0,246,0,Math.PI/2,0,0).scale.set(1,1.05,1);
    add(gKnee,Tor(80,7,8,22), MAT.rope,0,222,0,Math.PI/2,0,0).scale.set(1,1.05,1);
    // hanging skirt lames (kusazuri): four sides x four lames
    function skirt(px,py,pz,rx,rz,vertical){
      const g=new T.Group(); g.position.set(px,py,pz); g.rotation.set(rx,0,rz); gKnee.add(g);
      const pts=[];
      for(let i=0;i<4;i++){
        const y=-(40+62*i), off=2*i;
        if(vertical){
          add(g,B(12,72,112),i%2?MAT.lacquer2:MAT.lacquer,off,y,0);
          add(g,B(13,7,114), MAT.bronze,off,y-33,0);
          pts.push([off+7,y+10,-36],[off+7,y+10,36]);
        }else{
          add(g,B(118,72,12),i%2?MAT.lacquer2:MAT.lacquer,0,y,off);
          add(g,B(120,7,13), MAT.bronze,0,y-33,off);
          pts.push([-38,y+10,off+7],[38,y+10,off+7]);
        }
      }
      rivets(g,pts);
    }
    skirt(4,236,80,-.10,0,false);
    skirt(4,236,-78,.10,0,false);
    skirt(82,236,0,0,.10,true);
    skirt(-74,236,0,0,-.10,true);

    // ================= sole footprint strips for city.hit / contactHeight =================
    const strips=[];
    for(let z=-56; z<208; z+=8){
      const c=z+4, half=c<0?46:(c<104?50:54);
      strips.push({lo:4-half,hi:4+half,z:c,bottom:-79.4});
    }
    const bounds={strips,x:0,z:0,c:1,s:0,lift:0,pitch:0,shin:0,min:0,
      set(x,z,yaw,lift,pitch){
        this.x=x;this.z=z;this.c=Math.cos(yaw);this.s=Math.sin(yaw);
        const cp=Math.cos(pitch),sp=Math.sin(pitch);this.min=1e6;
        for(const b of strips){
          b.offset=.5*(b.lo+b.hi); b.width=.5*(b.hi-b.lo)+2.4;
          b.along=b.z*cp+(b.bottom+11)*sp; b.span=5.8+13*Math.abs(sp);
          b.floor=Math.max(.8,77.6+lift+b.bottom*cp-b.z*sp-5*Math.abs(sp));
          this.min=Math.min(this.min,b.floor);
        }
      }};

    const tmp=new T.Vector3();
    let shinAngle=0;
    function locate(p,out){
      const cs=Math.cos(shinAngle),sn=Math.sin(shinAngle);
      const y=p.y*cs-p.z*sn, z=p.y*sn+p.z*cs, x=side*p.x;
      return out.set(bounds.x+x*bounds.c+z*bounds.s, root.position.y+y, bounds.z-x*bounds.s+z*bounds.c);
    }
    function surface(at,band){
      let best=null,score=Infinity;
      const r=band<380?60:70;
      for(let k=0;k<12;k++){
        const a=k/12*Math.PI*2;
        const p=new T.Vector3(4+Math.sin(a)*r*.92,band,Math.cos(a)*r*1.1);
        const d=locate(p,tmp).distanceToSquared(at);
        if(d<score){score=d;best=p;}
      }
      return best;
    }
    function dust(){}
    function guide(){}
    function set(x,z,yaw,lift,pitch,toe,shinIn,thigh){
      bounds.set(x,z,yaw,lift,pitch);
      bounds.pitch=pitch; bounds.lift=lift; bounds.shin=shinIn;
      root.position.set(x,79.4+lift,z);
      root.rotation.y=yaw;
      gFoot.rotation.x=pitch;
      gToe.rotation.x=-toe;
      shinAngle=shinIn;
      gShin.rotation.x=shinIn;
      gKnee.rotation.x=thigh-shinIn;
    }
    return {root,set,side,dust,bounds,surface,locate,guide};
  }

  // ================= 黑绳天谴明王 · 上半身（原点=髋部中心，+Z 朝前，单位与双腿一致） =================
  function makeBody(){
    const g=new T.Group(); g.name='MyooUpper';
    const eye=M({color:0x1a0a04, emissive:0xff7a2a, emissiveIntensity:2.6, metalness:0, roughness:1});
    const dark=M({color:0x0d0e12, metalness:.35, roughness:.55, emissive:0x15181f, emissiveIntensity:.5});
    const addM=(geo,mat,x,y,z,rx,ry,rz)=>{ const m=add(g,geo,mat,x,y,z,rx,ry,rz); return m; };

    // ---- 腰 / 黑绳 ----
    addM(B(220,84,160),MAT.lacquer,0,10,0);
    addM(B(230,20,170),MAT.bronze,0,50,0);
    addM(Tor(118,17,8,24),MAT.rope,0,46,0,Math.PI/2,0,0).scale.set(1,1,.86);
    addM(Tor(112,10,8,24),MAT.rope,0,18,0,Math.PI/2,0,0).scale.set(1,1,.86);
    addM(Tor(124,6,6,24),MAT.cord,0,72,0,Math.PI/2,0,0).scale.set(1,1,.86);
    // 草摺（四面板甲，各三列）
    const skirt=(px,pz,vertical)=>{
      const grp=new T.Group(); grp.position.set(px,-6,pz); g.add(grp);
      for(let r=0;r<3;r++){
        const y=-(34+76*r);
        if(vertical){
          add(grp,B(18,78,120),r%2?MAT.lacquer2:MAT.lacquer,0,y,0);
          add(grp,B(20,8,122),MAT.bronze,0,y-36,0);
          add(grp,B(22,70,10),MAT.bronze,0,y,-54);
          add(grp,B(22,70,10),MAT.bronze,0,y,54);
        }else{
          add(grp,B(128,78,18),r%2?MAT.lacquer2:MAT.lacquer,0,y,0);
          add(grp,B(130,8,20),MAT.bronze,0,y-36,0);
          add(grp,B(10,70,22),MAT.bronze,-58,y,0);
          add(grp,B(10,70,22),MAT.bronze,58,y,0);
        }
      }
      return grp;
    };
    skirt(0,88,false).rotation.x=-.10;
    skirt(0,-84,false).rotation.x=.10;
    skirt(120,0,true).rotation.z=.10;
    skirt(-118,0,true).rotation.z=-.10;

    // ---- 躯干（腹甲 / 胸甲 / 背甲） ----
    addM(B(200,120,150),MAT.lacquer,0,120,0);
    for(let i=0;i<3;i++){ addM(B(160,30,16),i%2?MAT.lacquer2:MAT.lacquer,0,86+i*36,80); addM(B(164,6,18),MAT.bronze,0,70+i*36,82); }
    addM(B(280,190,190),MAT.lacquer,0,290,0);
    addM(B(230,150,20),MAT.lacquer2,0,300,96);
    addM(B(240,10,24),MAT.bronze,0,372,98);
    addM(B(240,10,24),MAT.bronze,0,232,98);
    addM(B(50,150,14),MAT.bronze,-88,300,100);
    addM(B(50,150,14),MAT.bronze,88,300,100);
    // 胸口「卍」形饰板（三条竖横铜条）
    addM(B(16,80,8),MAT.bronze2,0,306,108);
    addM(B(64,14,8),MAT.bronze2,0,330,108);
    addM(B(64,14,8),MAT.bronze2,0,296,108);
    addM(B(64,14,8),MAT.bronze2,0,262,108);
    // 背甲 + 背旗/护背
    addM(B(250,170,22),MAT.lacquer2,0,300,-98);
    addM(B(260,12,26),MAT.bronze,0,378,-100);
    addM(B(70,150,16),MAT.iron,0,300,-112);

    // ---- 肩甲（三层大袖） ----
    for(const sd of [-1,1]){
      const sh=new T.Group(); sh.position.set(sd*205,350,0); g.add(sh);
      for(let i=0;i<3;i++){
        add(sh,B(150-16*i,38,196-14*i),i%2?MAT.lacquer2:MAT.lacquer, sd*(20+i*24), -i*34, 0, 0,0, sd*(.16+i*.09));
        add(sh,B(154-16*i,8,200-14*i),MAT.bronze, sd*(20+i*24), -i*34-20, 0, 0,0, sd*(.16+i*.09));
      }
      add(sh,C(26,30,14,10),MAT.bronze2, sd*36,-12,116, Math.PI/2,0,0);
      add(sh,C(14,16,8,8),MAT.iron, sd*36,-12,124, Math.PI/2,0,0);
    }

    // ---- 手臂（上臂 / 笼手 / 拳） ----
    function arm(sd){
      const a=new T.Group(); a.position.set(sd*305,310,24); a.rotation.z=-sd*.2; g.add(a);
      add(a,C(52,58,150,10),MAT.lacquer,0,-78,0);
      add(a,C(58,52,30,10),MAT.iron,0,-10,0);
      add(a,C(54,48,20,10),MAT.bronze,0,-148,0);
      const fore=new T.Group(); fore.position.set(0,-152,0); a.add(fore);
      add(fore,C(58,66,170,10),MAT.lacquer2,0,-85,0);
      for(let i=0;i<3;i++){ add(fore,B(96-8*i,40,18),i%2?MAT.lacquer:MAT.lacquer2,0,-24-i*48,52); add(fore,B(98-8*i,7,20),MAT.bronze,0,-46-i*48,54); }
      add(fore,Tor(62,7,6,18),MAT.cord,0,-160,0,Math.PI/2,0,0);
      add(fore,B(100,92,100),MAT.iron,0,-212,6);
      add(fore,B(104,18,104),MAT.bronze,0,-170,6);
      add(fore,B(104,14,104),MAT.bronze2,0,-250,6);
      return {a,fore};
    }
    const armL=arm(-1), armR=arm(1);

    // ---- 巨大太刀（右手持，刀尖斜指下前方） ----
    const sword=new T.Group();
    add(sword,C(14,14,170,8),MAT.rope,0,0,0);                    // 刀柄
    add(sword,C(20,20,14,12),MAT.bronze2,0,0,88,Math.PI/2,0,0);   // 柄头
    add(sword,B(92,20,26),MAT.bronze,0,0,-94);                   // 刀镡
    add(sword,B(34,12,470),MAT.edge,0,0,-338);                   // 刀身
    add(sword,B(16,14,470),MAT.lacquer,0,0,-338);                // 刀背
    add(sword,B(20,8,60),MAT.bronze,0,0,-120);                   // 鎺
    // 改装：刀改挂「角色右手」（-X 侧 = arm(-1)），握点落在拳心，刃斜指前下方，可随臂举刀
    sword.position.set(0,-215,6); sword.rotation.set(-2.21,0,0);
    armL.fore.add(sword);

    // ---- 颈 / 兜（头盔） / 面甲 / 角 ----
    addM(C(50,56,44,10),MAT.iron,0,430,0);
    const head=new T.Group(); head.position.set(0,522,0); head.scale.setScalar(1.22); g.add(head);
    add(head,B(128,120,128),MAT.lacquer,0,0,0);
    add(head,B(136,16,136),MAT.bronze,0,-52,0);
    add(head,B(108,86,16),MAT.iron,0,-6,68);                       // 面甲
    add(head,B(92,20,14),MAT.bronze,0,30,72);                      // 眉庇
    add(head,B(30,9,8),eye,-34,12,79);                             // 眼
    add(head,B(30,9,8),eye,34,12,79);
    add(head,B(14,44,10),MAT.bronze2,0,-12,78);                    // 鼻梁
    for(const sd of [-1,1]){ add(head,C(9,13,34,6),MAT.bronze2,sd*28,-34,74,Math.PI,0,sd*.18); } // 獠牙
    add(head,B(36,10,10),MAT.iron,0,-38,76);                       // 口
    // 前立（新月形兜饰）
    add(head,Tor(46,9,6,20,Math.PI*1.15),MAT.bronze2,0,92,72,0,0,Math.PI-.575+Math.PI);
    // 双角（弯向上外）
    for(const sd of [-1,1]){
      const horn=new T.Group(); horn.position.set(sd*58,52,4); horn.rotation.set(.1,0,sd*-.55); head.add(horn);
      add(horn,C(6,20,130,8),MAT.bronze2,0,58,0);
      add(horn,C(2,7,70,8),MAT.bronze2,0,148,0,0,0,sd*.22);
      add(horn,B(30,22,30),MAT.bronze,0,-6,0);
    }
    // 兜后垂（錣）
    for(let i=0;i<3;i++){ add(head,B(140-10*i,26,18),i%2?MAT.lacquer2:MAT.lacquer,0,-70-i*24,-64-i*6,.22); add(head,B(142-10*i,6,20),MAT.bronze,0,-84-i*24,-66-i*6,.22); }

    // +Z 朝前 ⇒ 角色右手在 -X 侧：arm(-1) 是右手（持刀），arm(+1) 是左手
    g.userData.armR=armL.a; g.userData.armR_fore=armL.fore;
    g.userData.armL=armR.a; g.userData.armL_fore=armR.fore;
    g.userData.sword=sword; g.userData.head=head; g.userData.torso=g;
    return g;
  }

  window.makeBankai=function(){ return [makeLimb(-1),makeLimb(1)]; };
  window.makeBankaiBody=function(){ return makeBody(); };
  window.BANKAI_HIP_Y=680;
})();
