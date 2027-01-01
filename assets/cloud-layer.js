// 穿云层：云带 + 穿云气旋（云絮环绕、近身气流丝、白雾涡旋遮罩）
// 模仿「一剑山海」穿云时的气旋感（它的云在自研后处理天空管线里，我们绕过了那条管线，这里用独立层重建）
export function createCloudLayer(ctx){
  const {T,scene,camera}=ctx;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const CLOUD_Y=255, HALF=78;
  const rndSeed=(s)=>{let x=s;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};};

  let puffTex=null,streakTex=null;
  try{
    puffTex=drawnTexture(160,160,c=>{
      const blobs=[[80,82,54],[54,72,40],[106,70,38],[70,104,36],[100,104,34],[44,96,26],[118,96,26]];
      for(const [x,y,r] of blobs){
        const g=c.createRadialGradient(x,y,2,x,y,r);
        g.addColorStop(0,'rgba(255,255,255,.94)');g.addColorStop(.45,'rgba(252,253,255,.62)');
        g.addColorStop(.8,'rgba(232,240,252,.2)');g.addColorStop(1,'rgba(232,240,252,0)');
        c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();
      }
    });
    streakTex=drawnTexture(128,32,c=>{
      const g=c.createLinearGradient(0,0,128,0);
      g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.3,'rgba(255,255,255,.55)');
      g.addColorStop(.55,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');
      c.fillStyle=g;c.fillRect(0,6,128,20);
      const g2=c.createLinearGradient(0,0,0,32);
      g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');
      c.globalCompositeOperation='destination-out';c.fillStyle=g2;c.fillRect(0,0,128,32);
    });
  }catch(e){}

  const geo=new T.PlaneGeometry(1,1);
  const puffs=[];
  {
    const rnd=rndSeed(20261227);
    // 近云（穿云时从身边掠过）
    for(let i=0;i<64;i++){
      const m=new T.MeshBasicMaterial({map:puffTex,transparent:true,opacity:0,depthWrite:false,depthTest:true,fog:false});
      const mesh=new T.Mesh(geo,m); mesh.frustumCulled=false; mesh.renderOrder=6; mesh.visible=false;
      scene.add(mesh);
      puffs.push({mesh,mat:m,r:80+rnd()*620,a:rnd()*Math.PI*2,w:(rnd()<.5?1:-1)*(.05+rnd()*.22),dy:(rnd()-.5)*2*HALF,size:200+rnd()*340,base:.55+rnd()*.4,phase:rnd()*6.28,far:false});
    }
    // 远云（从地面/高空都能看到的云带）
    for(let i=0;i<34;i++){
      const m=new T.MeshBasicMaterial({map:puffTex,transparent:true,opacity:0,depthWrite:false,depthTest:true,fog:false});
      const mesh=new T.Mesh(geo,m); mesh.frustumCulled=false; mesh.renderOrder=5; mesh.visible=false;
      scene.add(mesh);
      puffs.push({mesh,mat:m,r:700+rnd()*1100,a:rnd()*Math.PI*2,w:(rnd()<.5?1:-1)*(.01+rnd()*.035),dy:(rnd()-.5)*2*HALF*.9,size:420+rnd()*560,base:.4+rnd()*.35,phase:rnd()*6.28,far:true});
    }
  }
  const streaks=[];
  {
    const rnd=rndSeed(77123);
    for(let i=0;i<90;i++){
      const m=new T.MeshBasicMaterial({map:streakTex,transparent:true,opacity:0,depthWrite:false,depthTest:false,fog:false,blending:T.AdditiveBlending});
      const mesh=new T.Mesh(geo,m); mesh.frustumCulled=false; mesh.renderOrder=9; mesh.visible=false;
      scene.add(mesh);
      streaks.push({mesh,mat:m,r:3+rnd()*12,a:rnd()*Math.PI*2,dy:(rnd()-.5)*18,w:(rnd()<.5?1:-1)*(2+rnd()*5),len:.5+rnd()*1.6,thick:.035+rnd()*.11,base:.22+rnd()*.4,phase:rnd()*6.28});
    }
  }
  // 白雾 + 旋转气旋纹
  const veil=document.createElement('div');
  veil.id='cloudVeil';
  veil.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:3;opacity:0;overflow:hidden;transition:opacity .18s';
  const swirl=document.createElement('div');
  swirl.style.cssText='position:absolute;left:50%;top:50%;width:170vmax;height:170vmax;margin:-85vmax 0 0 -85vmax;border-radius:50%;opacity:.2;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,0) 0deg,rgba(255,255,255,.34) 10deg,rgba(255,255,255,0) 24deg,rgba(255,255,255,.2) 32deg,rgba(255,255,255,0) 46deg);filter:blur(26px);animation:cloudSpin 5.5s linear infinite';
  const core=document.createElement('div');
  core.style.cssText='position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,255,255,.82),rgba(240,246,255,.46) 58%,rgba(230,240,255,.2));';
  veil.appendChild(core);
  if(!document.getElementById('cloudSpinStyle')){
    const st=document.createElement('style'); st.id='cloudSpinStyle';
    st.textContent='@keyframes cloudSpin{to{transform:rotate(360deg)}}';
    document.head.appendChild(st);
  }
  document.body.appendChild(veil);

  let last=0, px=0, py=0, pz=0, speed=0, hasPrev=false;
  function frame(enabled=true){
    const now=performance.now();
    const dt=clamp((now-last)/1000,.001,.05); last=now;
    const camY=camera.position.y;
    if(!hasPrev){px=camera.position.x;py=camY;pz=camera.position.z;hasPrev=true;}
    const moved=Math.hypot(camera.position.x-px,camY-py,camera.position.z-pz)/dt;
    speed+=(Math.min(140,moved)-speed)*(1-Math.exp(-dt*4));
    px=camera.position.x;py=camY;pz=camera.position.z;

    const d=Math.abs(camY-CLOUD_Y);
    const band=enabled?1-clamp((d-(HALF-10))/120,0,1):0;
    // 云层整体可见度：地面能看到天边云带；飞进云带最浓；远高于云层后淡出
    let layer=0;
    if(enabled){
      if(camY<CLOUD_Y) layer=clamp(1-(CLOUD_Y-camY-140)/520,.22,1);
      else layer=clamp(1-(camY-CLOUD_Y-70)/300,0,1);
    }
    const visible=layer>.01;
    if(!visible){
      if(puffs[0]&&puffs[0].mesh.visible){ for(const p of puffs)p.mesh.visible=false; for(const s of streaks)s.mesh.visible=false; }
      veil.style.opacity='0';
      return;
    }
    const spin=1+speed*.045;
    for(const p of puffs){
      p.a+=p.w*dt*spin;
      const bob=Math.sin(now*.0004+p.phase)*10;
      p.mesh.position.set(camera.position.x+Math.cos(p.a)*p.r, CLOUD_Y+p.dy+bob, camera.position.z+Math.sin(p.a)*p.r);
      p.mesh.quaternion.copy(camera.quaternion);
      const sc=p.size*(.86+.2*Math.sin(now*.0007+p.phase));
      p.mesh.scale.set(sc,sc*.6,1);
      p.mesh.visible=true;
      if(p.far){
        p.mat.opacity=layer*p.base*.62;
      }else{
        const near=clamp((p.r-80)/140,0,1);
        p.mat.opacity=layer*(.3+.7*band)*p.base*(.42+.58*near);
      }
    }
    if(band>.01){
      for(const s of streaks){
        s.a+=s.w*dt*(1+speed*.06);
        const yy=camera.position.y+s.dy;
        s.mesh.position.set(camera.position.x+Math.cos(s.a)*s.r, yy, camera.position.z+Math.sin(s.a)*s.r);
        s.mesh.quaternion.copy(camera.quaternion);
        s.mesh.rotateZ(-s.a+Math.PI*.5);
        const len=s.len*(1+Math.min(.6,speed*.008));
        s.mesh.scale.set(len,s.thick,1);
        s.mesh.visible=true;
        s.mat.opacity=band*s.base*.7;
      }
      veil.style.opacity=(band*.38).toFixed(3);
    }else{
      if(streaks[0]&&streaks[0].mesh.visible)for(const s of streaks)s.mesh.visible=false;
      veil.style.opacity='0';
    }
  }
  return {frame};
}
