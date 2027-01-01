// 道具栏 + 形态注册表：凡人（死霸装 citywalk，默认）→ 使用《青莲剑诀》→ 一剑山海修仙者模式
// 每个形态只需实现 enter()/exit()/frame(dt)，由本模块统一管理道具栏、快捷键、互斥切换
export function createForms(ctx){
  const {world,T,scene,camera,cityRoot,bankai}=ctx;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const sin=Math.sin,cos=Math.cos,atan2=Math.atan2,exp=Math.exp,hypot=Math.hypot;
  let cultivator=false;

  // ---------------- 背包 UI（Tab 打开，选择道具使用后变身） ----------------
  const ITEMS=[
    {id:'mortal',ico:'凡',name:'凡人',key:'F1',desc:'苇渡素袍 · 只可跑跳，纯粹城市漫步'},
    {id:'lotus',ico:'莲',name:'青莲剑诀',key:'F2',desc:'化身一剑山海修仙者，解锁御剑、术法与一剑开天门'},
    {id:'soul',ico:'证',name:'死神代理证',key:'F3',desc:'卍解为黑绳天谴明王（需先修仙）'},
    {id:'iron',ico:'甲',name:'钢铁侠战甲',key:'F4',desc:'封印中 · 后续开放',locked:true},
    {id:'eva',ico:'嗣',name:'碇真嗣的通行证',key:'F5',desc:'封印中 · 后续开放',locked:true},
    {id:'obelisk',ico:'神',name:'奥贝里斯克的巨神兵',key:'F6',desc:'封印中 · 后续开放',locked:true},
  ];
  // 道具徽章：程序化 SVG，暗底 + 主题色，和背包玻璃拟态一致
  const ART={
    mortal:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="m0" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e9e7e0"/><stop offset="1" stop-color="#22252c"/></linearGradient></defs><circle cx="32" cy="32" r="29" fill="#171a20" stroke="#5c606a"/><path d="M32 11c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z" fill="#e9e7e0"/><path d="M20 29l12-3 12 3 4 24H16z" fill="url(#m0)"/><path d="M24 29l8 12 8-12" fill="none" stroke="#101216" stroke-width="3"/><path d="M32 34l-3 19 3 4 3-4z" fill="#b32420"/><path d="M25 47l7 4 7-4" fill="none" stroke="#b32420" stroke-width="2"/></svg>`,
    lotus:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="l0"><stop stop-color="#9ff5e8"/><stop offset="1" stop-color="#12605e"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="#0e2226" stroke="#3fb8a8"/><path d="M32 13l3 17 11-9-6 14 13 1-13 4 6 13-11-8-3 15-3-15-11 8 6-13-13-4 13-1-6-14 11 9z" fill="url(#l0)" opacity=".92"/><path d="M32 8v48" stroke="#dffff8" stroke-width="1.6" opacity=".85"/><circle cx="32" cy="32" r="5" fill="#e6fff9"/></svg>`,
    soul:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#1a1216" stroke="#c33a2f"/><path d="M17 16h30v32H17z" fill="#24171b" stroke="#d14b3a" stroke-width="2"/><path d="M32 20l2 9 9 3-9 3-2 9-2-9-9-3 9-3z" fill="#f2e9de"/><path d="M22 44h20" stroke="#c33a2f" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#e43b2f"/></svg>`,
    iron:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#101b26" stroke="#4a9fd6"/><circle cx="32" cy="32" r="17" fill="none" stroke="#b9d8e8" stroke-width="3"/><circle cx="32" cy="32" r="10" fill="#8ee8ff"/><circle cx="32" cy="32" r="5" fill="#e8fbff"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8" stroke="#8ee8ff" stroke-width="2"/></svg>`,
    eva:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#16161b" stroke="#5a5a66"/><path d="M24 28V21a8 8 0 0 1 16 0v7" fill="none" stroke="#8c8c96" stroke-width="3"/><rect x="20" y="28" width="24" height="20" rx="3" fill="#2b2b33" stroke="#8c8c96" stroke-width="2"/><circle cx="32" cy="38" r="3" fill="#8c8c96"/></svg>`,
    obelisk:`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#16161b" stroke="#5a5a66"/><path d="M32 10l10 38H22z" fill="#2b2b33" stroke="#8c8c96" stroke-width="2"/><path d="M27 42h10" stroke="#8c8c96" stroke-width="2"/><circle cx="32" cy="26" r="3" fill="#8c8c96"/></svg>`,
  };
  const style=document.createElement('style');
  style.textContent=`
  #bagBtn{position:fixed;left:22px;bottom:22px;z-index:2147483003;cursor:pointer;font-family:"MaShanZheng","STXingkai","KaiTi",serif;color:#f2ead9;font-size:18px;letter-spacing:.14em;padding:9px 16px 10px 18px;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:linear-gradient(180deg,rgba(26,30,38,.88),rgba(10,12,16,.92));box-shadow:0 4px 16px rgba(0,0,0,.5);transition:transform .12s,border-color .2s}
  #bagBtn:hover{transform:translateY(-2px);border-color:rgba(255,120,80,.8)}
  #bagBtn kbd{font-family:system-ui,sans-serif;font-size:10px;opacity:.65;margin-left:6px;border:1px solid rgba(255,255,255,.3);border-radius:4px;padding:1px 5px;vertical-align:middle}
  #bagPanel{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483005;display:none;align-items:center;justify-content:center;background:rgba(4,6,10,.72);backdrop-filter:blur(3px);font-family:"MaShanZheng","STXingkai","KaiTi",serif}
  #bagPanel.on{display:flex}
  body.bag-open,body.bag-open canvas,#bagPanel,#bagPanel *{cursor:default!important}
  body.bag-open .invCard,body.bag-open #bagClose{cursor:pointer!important}
  #bagPanel .invBox{width:min(860px,92vw);max-height:86vh;overflow:auto;padding:24px 28px 22px;border-radius:16px;background:linear-gradient(180deg,rgba(24,28,36,.96),rgba(10,12,17,.97));border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 60px rgba(0,0,0,.7)}
  #bagPanel .invHead{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
  #bagPanel .invHead span{font-size:26px;letter-spacing:.18em;color:#f4ecdc;text-shadow:0 0 14px rgba(255,80,40,.45)}
  #bagPanel #bagClose{cursor:pointer;font-family:system-ui,sans-serif;font-size:12px;color:#e9dcc8;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 12px}
  #bagPanel .invGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:14px}
  #bagPanel .invCard{position:relative;cursor:pointer;border-radius:12px;padding:16px 12px 12px;text-align:center;color:#f2ead9;background:linear-gradient(180deg,rgba(40,46,58,.9),rgba(16,19,26,.94));border:1px solid rgba(255,255,255,.16);box-shadow:0 4px 14px rgba(0,0,0,.4);transition:transform .12s,border-color .2s,box-shadow .2s}
  #bagPanel .invCard:hover{transform:translateY(-4px);border-color:rgba(255,120,80,.8);box-shadow:0 0 20px rgba(255,90,50,.35)}
  #bagPanel .invCard .art{width:70px;height:70px;margin:0 auto;display:block;filter:drop-shadow(0 2px 10px rgba(0,0,0,.55));transition:transform .15s}
  #bagPanel .invCard:hover .art{transform:scale(1.06)}
  #bagPanel .invCard .nm{font-size:17px;letter-spacing:.06em;margin-top:6px}
  #bagPanel .invCard[data-id="lotus"].on{border-color:rgba(90,235,210,.95);box-shadow:0 0 22px rgba(50,210,185,.45),inset 0 0 14px rgba(90,235,210,.2)}
  #bagPanel .invCard .ds{font-family:system-ui,sans-serif;font-size:11px;line-height:1.5;opacity:.66;margin-top:6px;min-height:32px}
  #bagPanel .invCard .st{margin-top:8px;font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.1em;padding:3px 8px;border-radius:20px;display:inline-block;background:rgba(255,120,60,.16);color:#ffc9b0;border:1px solid rgba(255,120,80,.45)}
  #bagPanel .invCard.on{border-color:rgba(255,90,60,.95);box-shadow:0 0 20px rgba(255,70,40,.5),inset 0 0 14px rgba(255,120,90,.22)}
  #bagPanel .invCard.locked{filter:grayscale(1) brightness(.62);cursor:not-allowed}
  #bagPanel .invCard.locked .st{background:rgba(255,255,255,.08);color:#bbb;border-color:rgba(255,255,255,.2)}
  #bagPanel .invTip{margin-top:16px;text-align:center;font-family:system-ui,sans-serif;font-size:12px;letter-spacing:.16em;color:rgba(255,255,255,.5)}
  #formToast{position:fixed;left:50%;top:13%;transform:translateX(-50%);z-index:2147483006;pointer-events:none;font-family:"MaShanZheng","STXingkai",serif;font-size:28px;letter-spacing:.14em;color:#ffe9df;text-shadow:0 0 16px rgba(255,80,40,.85),0 2px 0 rgba(0,0,0,.8);opacity:0;transition:opacity .25s;white-space:nowrap}
  #ironHud{position:fixed;right:24px;top:56px;z-index:2147483001;display:none;pointer-events:none;text-align:right;color:#dff4ff;font-family:"MaShanZheng","STXingkai",serif;font-size:18px;letter-spacing:.1em;line-height:1.7;text-shadow:0 0 12px rgba(80,190,255,.85),0 1px 0 rgba(0,0,0,.8);white-space:pre-line}
  body.iron #ironHud{display:block}
  body.iron #play > header, body.iron #hintStack, body.iron .lower, body.iron #horizonTape, body.iron #jadeDial, body.iron #jadeDial + *, body.iron #miniMap, body.iron #windScale{display:none !important}
  body.iron #bankaiBtn{opacity:.35;pointer-events:none}
  body.mortal #bankaiBtn,body.mortal #stompBtn,body.mortal #slashBtn,body.mortal .lower{display:none !important}
  `;
  document.head.appendChild(style);
  const bagBtn=document.createElement('button'); bagBtn.id='bagBtn'; bagBtn.type='button';
  bagBtn.innerHTML='背包 <kbd>Tab</kbd>';
  document.body.appendChild(bagBtn);
  const bagPanel=document.createElement('div'); bagPanel.id='bagPanel';
  bagPanel.innerHTML='<div class="invBox"><div class="invHead"><span>背包 · 道具</span><button id="bagClose" type="button">关闭 Esc</button></div><div class="invGrid"></div><div class="invTip">选择道具使用后变身 · 再按 Tab 收起</div></div>';
  document.body.appendChild(bagPanel);
  const invGrid=bagPanel.querySelector('.invGrid');
  const toastEl=document.createElement('div'); toastEl.id='formToast'; document.body.appendChild(toastEl);
  const ironHud=document.createElement('div'); ironHud.id='ironHud'; document.body.appendChild(ironHud);
  let bagOpen=false;
  function toast(msg){
    toastEl.textContent=msg; toastEl.style.opacity='1';
    clearTimeout(toastEl.__t); toastEl.__t=setTimeout(()=>{toastEl.style.opacity='0';},1600);
  }
  function setBag(open){
    bagOpen=!!open;
    bagPanel.classList.toggle('on',bagOpen);
    if(bagOpen){
      // 引擎在 playing 时会把 canvas 设成 Pointer Lock 并给 body 加 flying（CSS cursor:none）
      // 不退出锁 + 去掉 flying 就没有鼠标指针，点不到道具卡
      try{ if(document.pointerLockElement)document.exitPointerLock(); }catch(e){}
      document.body.classList.remove('flying');
      document.body.classList.add('bag-open');
      refreshBag();
    }else{
      document.body.classList.remove('bag-open');
    }
  }
  bagBtn.addEventListener('click',(e)=>{ e.stopPropagation(); setBag(!bagOpen); });
  bagPanel.querySelector('#bagClose').addEventListener('click',(e)=>{ e.stopPropagation(); setBag(false); });
  bagPanel.addEventListener('click',(e)=>{ if(e.target===bagPanel)setBag(false); });
  function refreshBag(){
    for(const el of invGrid.children){
      const it=ITEMS.find(i=>i.id===el.dataset.id);
      const on=(it.id==='mortal'&&!cultivator&&!bankai.active&&!iron.active)
        ||(it.id==='lotus'&&cultivator)
        ||(it.id==='soul'&&bankai.active)
        ||(it.id==='iron'&&iron.active);
      el.classList.toggle('on',!!on);
      const st=el.querySelector('.st');
      const label=it.locked?'封印中':on?(it.id==='mortal'?'当前形态':'解除'):'使用';
      if(st&&st.textContent!==label)st.textContent=label;
    }
  }
  for(const it of ITEMS){
    const el=document.createElement('div');
    el.className='invCard'+(it.locked?' locked':''); el.dataset.id=it.id;
    el.innerHTML='<div class="art">'+(ART[it.id]||'')+'</div><div class="nm">'+it.name+'</div><div class="ds">'+it.desc+'</div><span class="st"></span>';
    el.addEventListener('click',(e)=>{ e.stopPropagation(); useItem(it.id); });
    invGrid.appendChild(el);
  }

  // ---------------- 钢铁侠飞行形态 ----------------
  const iron={active:false,group:null,pos:null,vel:null,heading:0,phase:0};
  const keys=new Set();
  let camYaw=0,camPitch=.2,camDist=7.2,dragging=false,dragX=0,dragY=0,lastDrag=0;
  let trailTex=null,trails=[],trailAcc=0,lastT=0;

  function buildIron(){
    const g=new T.Group(); g.name='IronMan';
    const red=new T.MeshStandardMaterial({color:0xa8161a,metalness:.72,roughness:.3,emissive:0x2a0505,emissiveIntensity:.6});
    const gold=new T.MeshStandardMaterial({color:0xd6a23e,metalness:.8,roughness:.26,emissive:0x2a1a05,emissiveIntensity:.5});
    const dark=new T.MeshStandardMaterial({color:0x16181d,metalness:.5,roughness:.5,emissive:0x0a0c10,emissiveIntensity:.5});
    const glow=new T.MeshBasicMaterial({color:0xaef0ff,fog:false});
    const glowSoft=new T.MeshBasicMaterial({color:0x7fdcff,transparent:true,opacity:.55,fog:false,blending:T.AdditiveBlending,depthWrite:false});
    const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);g.add(m);return m;};
    // 躯干 / 胸甲 / 反应炉
    add(new T.BoxGeometry(.62,.62,.36),red,0,1.18,0);
    add(new T.BoxGeometry(.44,.34,.06),gold,0,1.28,.19);
    add(new T.BoxGeometry(.5,.2,.34),gold,0,.9,0);
    add(new T.CylinderGeometry(.085,.085,.05,20),glow,0,1.3,.215,Math.PI/2,0,0);
    add(new T.CylinderGeometry(.13,.13,.02,20),glowSoft,0,1.3,.2,Math.PI/2,0,0);
    // 头
    add(new T.BoxGeometry(.3,.32,.3),red,0,1.68,0);
    add(new T.BoxGeometry(.24,.13,.05),gold,0,1.64,.165);
    add(new T.BoxGeometry(.07,.025,.03),glow,-.075,1.69,.185);
    add(new T.BoxGeometry(.07,.025,.03),glow,.075,1.69,.185);
    // 肩 / 臂
    for(const s of [-1,1]){
      add(new T.SphereGeometry(.15,14,10),red,s*.42,1.44,0);
      add(new T.BoxGeometry(.19,.34,.21),red,s*.46,1.22,0,0,0,s*.12);
      add(new T.BoxGeometry(.17,.3,.19),gold,s*.5,.92,0);
      add(new T.BoxGeometry(.14,.14,.16),red,s*.52,.72,.02);
      // 掌心炮
      add(new T.CylinderGeometry(.05,.05,.03,14),glow,s*.52,.64,.1);
      add(new T.CylinderGeometry(.1,.1,.015,16),glowSoft,s*.52,.635,.1);
      // 腿
      add(new T.BoxGeometry(.22,.42,.24),red,s*.17,.62,0);
      add(new T.BoxGeometry(.2,.36,.22),gold,s*.17,.26,0);
      add(new T.BoxGeometry(.23,.14,.36),red,s*.17,.08,.05);
      // 脚底推进器
      add(new T.CylinderGeometry(.075,.1,.05,14),glow,s*.17,.005,-.02);
      add(new T.ConeGeometry(.13,.36,14,1,true),glowSoft,s*.17,-.17,-.02,Math.PI,0,0);
      // 背推
      add(new T.CylinderGeometry(.07,.09,.08,14),glow,s*.14,1.22,-.2,Math.PI/2,0,0);
    }
    g.visible=false; scene.add(g);
    return g;
  }

  function ironEnter(){
    if(iron.active)return;
    if(bankai.active){ bankai.exit(); const b=document.getElementById('bankaiBtn'); if(b)b.innerHTML='卍解 <small style="font-size:12px;letter-spacing:.05em;opacity:.75">B</small>'; const h=document.getElementById('giantHud'); if(h)h.classList.remove('on'); }
    if(!iron.group)iron.group=buildIron();
    const hp=world.hero.root.position;
    iron.pos=new T.Vector3(hp.x,Math.max(1.1,hp.y+0.6),hp.z);
    iron.vel=new T.Vector3();
    const dir=camera.getWorldDirection(new T.Vector3());
    iron.heading=atan2(dir.x,dir.z);
    camYaw=atan2(camera.position.x-hp.x,camera.position.z-hp.z);
    camPitch=.2; camDist=7.2; keys.clear(); dragging=false;
    iron.group.visible=true; iron.group.position.copy(iron.pos);
    world.hero.root.visible=false;
    iron.active=true; lastT=0; trailAcc=0;
    document.body.classList.add('iron');
    refreshBag();
    toast('钢铁侠战甲 · 启动');
  }
  function ironExit(){
    if(!iron.active)return;
    iron.active=false; keys.clear(); dragging=false;
    if(iron.group)iron.group.visible=false;
    world.hero.root.visible=true;
    document.body.classList.remove('iron');
    for(const t of trails)t.mesh.visible=false;
    refreshBag();
  }
  function ensureTrailTex(){
    if(trailTex)return trailTex;
    try{
      trailTex=drawnTexture(64,64,c=>{
        const g=c.createRadialGradient(32,32,1,32,32,30);
        g.addColorStop(0,'rgba(220,250,255,.95)');g.addColorStop(.35,'rgba(120,220,255,.6)');g.addColorStop(1,'rgba(60,160,255,0)');
        c.fillStyle=g;c.fillRect(0,0,64,64);
      });
    }catch(e){}
    return trailTex;
  }
  function spawnTrail(){
    const tex=ensureTrailTex(); if(!tex)return;
    let t=trails.find(x=>x.life<=0);
    if(!t){
      if(trails.length>=48)return;
      const m=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,fog:false});
      const mesh=new T.Mesh(new T.PlaneGeometry(1,1),m); mesh.frustumCulled=false; mesh.renderOrder=8; scene.add(mesh);
      t={mesh,mat:m,life:0,max:.55}; trails.push(t);
    }
    const back=new T.Vector3(-sin(iron.heading),0,-cos(iron.heading));
    t.mesh.position.set(iron.pos.x+back.x*.25+(Math.random()-.5)*.3, iron.pos.y+.02+(Math.random()-.5)*.2, iron.pos.z+back.z*.25+(Math.random()-.5)*.3);
    t.life=t.max; t.mesh.visible=true;
  }
  function ironFrame(){
    if(!iron.active)return;
    if(bankai.active){ ironExit(); return; }   // B 键切卍解时自动让位
    if(world.hero.root.visible)world.hero.root.visible=false;
    const now=performance.now();
    if(!lastT)lastT=now;
    const dt=clamp((now-lastT)/1000,.001,.05); lastT=now;
    iron.phase+=dt;
    // 相机方向（水平）
    const fx=-sin(camYaw), fz=-cos(camYaw);
    const rx=cos(camYaw), rz=-sin(camYaw);
    const f=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0);
    const r=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0);
    const up=(keys.has('Space')?1:0)-(keys.has('KeyC')||keys.has('ControlLeft')?1:0);
    const boost=keys.has('ShiftLeft')||keys.has('ShiftRight');
    const sp=boost?42:17;
    let dx=fx*f+rx*r, dz=fz*f+rz*r;
    const dl=hypot(dx,dz);
    if(dl>0.01){dx/=dl;dz/=dl;}
    const wantX=dx*sp*Math.min(1,dl), wantZ=dz*sp*Math.min(1,dl), wantY=up*(boost?18:10);
    const k=1-exp(-dt*3.6);
    iron.vel.x+=(wantX-iron.vel.x)*k; iron.vel.z+=(wantZ-iron.vel.z)*k; iron.vel.y+=(wantY-iron.vel.y)*k;
    iron.pos.x+=iron.vel.x*dt; iron.pos.y+=iron.vel.y*dt; iron.pos.z+=iron.vel.z*dt;
    // 悬停
    if(dl<0.01&&up===0)iron.pos.y+=Math.sin(iron.phase*1.8)*.006;
    const lim=2200;
    iron.pos.x=clamp(iron.pos.x,-lim,lim); iron.pos.z=clamp(iron.pos.z,-lim,lim);
    iron.pos.y=clamp(iron.pos.y,.55,650);
    const speed=hypot(iron.vel.x,iron.vel.z);
    if(speed>1.2){ let th=atan2(iron.vel.x,iron.vel.z); let dd=th-iron.heading; dd=atan2(sin(dd),cos(dd)); iron.heading+=dd*(1-exp(-dt*7)); }
    const lean=clamp(speed/42,0,1)*.42;
    iron.group.position.copy(iron.pos);
    iron.group.rotation.set(lean*Math.max(0,f), iron.heading, -r*.22*(speed>1?1:0), 'YXZ');
    // 拖尾
    trailAcc+=dt;
    if(speed>2.5||up!==0){ while(trailAcc>.025){trailAcc-=.025; spawnTrail();} } else trailAcc=0;
    for(const t of trails){
      if(t.life<=0)continue;
      t.life-=dt;
      if(t.life<=0){ t.mesh.visible=false; continue; }
      const u=t.life/t.max;
      t.mesh.quaternion.copy(camera.quaternion);
      const sc=.25+1.05*(1-u);
      t.mesh.scale.set(sc,sc,1);
      t.mat.opacity=.75*u;
    }
    // 相机跟随
    const cp=cos(camPitch), sp2=sin(camPitch);
    const tx=iron.pos.x, ty=iron.pos.y+1.15, tz=iron.pos.z;
    camera.position.set(tx+sin(camYaw)*cp*camDist, ty+sp2*camDist, tz+cos(camYaw)*cp*camDist);
    camera.lookAt(tx,ty,tz);
    ironHud.textContent='钢铁侠　'+speed.toFixed(0)+' m/s\n高度 '+iron.pos.y.toFixed(0)+' m'+(boost&&speed>1?'　推进':'');
  }

  // 一剑开天门：统一走引擎技能（数字 8 / T 轮盘），自带完整施法动画与特效；
  // 旧的手动 G 键模拟版已移除（破坏经 city-adapter 钩子转发，与引擎版共享同一条链路）

  // ---------------- 道具使用 ----------------
  function setCultivator(on){
    cultivator=!!on;
    document.body.classList.toggle('mortal',!cultivator);
    try{ if(window.__shinigami)window.__shinigami.set(!cultivator&&!iron.active); }catch(e){}
    refreshBag();
  }
  function toggleBankai(){
    const b=document.getElementById('bankaiBtn');
    if(iron.active)ironExit();
    if(b){ b.click(); }
    else if(bankai.active)bankai.exit(); else bankai.enter();
    setTimeout(refreshBag,50);
  }
  function useItem(id){
    const it=ITEMS.find(i=>i.id===id);
    if(!it)return;
    if(it.locked){ toast(it.name+' · 封印中'); return; }
    if(id==='mortal'){
      if(iron.active)ironExit();
      if(bankai.active){ const b=document.getElementById('bankaiBtn'); if(b)b.click(); else bankai.exit(); }
      setCultivator(false);
      toast('凡人 · 苇渡素袍');
      setBag(false);
    }else if(id==='lotus'){
      if(iron.active)ironExit();
      setCultivator(true);
      toast('青莲剑诀 · 修仙者形态');
      setBag(false);
    }else if(id==='soul'){
      if(!cultivator){ toast('需先使用《青莲剑诀》'); return; }
      if(iron.active)ironExit();
      toggleBankai();
      setBag(false);
    }else if(id==='iron'){
      if(iron.active)ironExit(); else ironEnter();
      setBag(false);
    }
    setTimeout(refreshBag,60);
  }
  const ITEM_KEYS={F1:'mortal',F2:'lotus',F3:'soul',F4:'iron',F5:'eva',F6:'obelisk'};
  const MORTAL_BLOCK=new Set(['KeyT','KeyR','KeyB','KeyE','KeyF','KeyQ','KeyZ','KeyX','KeyV','Digit1','Digit2','Digit3','Digit4','Digit5','Digit6','Digit7','Digit8','Digit9']);
  setCultivator(false);
  const IRON_MOVE=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight','KeyC','ControlLeft']);
  addEventListener('keydown',e=>{
    if(e.code==='Tab'||e.code==='KeyI'){ e.preventDefault(); e.stopPropagation(); if(!e.repeat)setBag(!bagOpen); return; }
    if(e.code==='Escape'&&bagOpen){ e.preventDefault(); e.stopPropagation(); setBag(false); return; }
    if(bagOpen){
      e.preventDefault(); e.stopPropagation();
      if(ITEM_KEYS[e.code]&&!e.repeat)useItem(ITEM_KEYS[e.code]);
      return;
    }
    if(!cultivator&&!iron.active){
      if(MORTAL_BLOCK.has(e.code)){ e.preventDefault(); e.stopPropagation(); return; }
    }
    if(!iron.active)return;
    if(e.code==='KeyB')return;   // 让 B 键切卍解
    keys.add(e.code);
    if(IRON_MOVE.has(e.code)){ e.preventDefault(); e.stopPropagation(); }
  },true);
  addEventListener('keyup',e=>{
    if(iron.active){
      keys.delete(e.code);
      if(IRON_MOVE.has(e.code))e.stopPropagation();
    }
  },true);
  // 背包打开时彻底吞掉鼠标事件，避免 canvas 收到后再次 requestPointerLock
  addEventListener('pointerdown',e=>{ if(bagOpen)e.stopPropagation(); },true);
  addEventListener('mousedown',e=>{
    if(bagOpen){ e.stopPropagation(); return; }
    if(!cultivator&&!iron.active){ const ui=document.elementFromPoint(e.clientX,e.clientY); if(ui&&ui.closest&&ui.closest('#bankaiBtn,#stompBtn,#slashBtn')){ e.preventDefault(); e.stopPropagation(); return; } }
    if(!iron.active)return;
    const ui=document.elementFromPoint(e.clientX,e.clientY); const hit=ui&&ui.closest&&ui.closest('#bagBtn,#bankaiBtn');
    if(hit){ hit.click(); e.preventDefault(); e.stopPropagation(); return; }
    dragging=true; dragX=e.clientX; dragY=e.clientY; lastDrag=performance.now(); e.stopPropagation();
  },true);
  addEventListener('mousemove',e=>{ if(!iron.active||!dragging)return; const dx=e.clientX-dragX,dy=e.clientY-dragY; dragX=e.clientX; dragY=e.clientY; camYaw-=dx*.0048; camPitch=clamp(camPitch+dy*.003,-.35,.95); lastDrag=performance.now(); e.stopPropagation(); },true);
  addEventListener('mouseup',e=>{ if(iron.active)dragging=false; },true);
  addEventListener('wheel',e=>{ if(!iron.active)return; camDist=clamp(camDist*Math.exp((e.deltaY||0)*.00086),3.2,16); e.preventDefault(); e.stopPropagation(); },{capture:true,passive:false});

  function frame(){
    ironFrame();
    refreshBag();
  }
  function exitAll(){ if(iron.active)ironExit(); if(bankai.active)bankai.exit(); }
  return {items:ITEMS,useItem,frame,exitAll,setCultivator,get cultivatorActive(){return cultivator;},get ironActive(){return iron.active;},get iron(){return iron;},get keys(){return [...keys];}};
}
