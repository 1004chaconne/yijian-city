// 死霸装：直接借用一剑山海内置「玄锋 · 剑修燕尾」素色版型，仅去掉织锦花纹与红金镶边，
// 保留引擎原生面部/肤色材质，不做全材质着色器重映射（避免误染肤色）。
export function createShinigami(world,T){
  let plainAtlas=null,active=false;
  function atlas(){
    if(plainAtlas)return plainAtlas;
    const cvs=document.createElement('canvas');cvs.width=1920;cvs.height=1792;
    const g=cvs.getContext('2d');
    g.fillStyle='#17181f';g.fillRect(0,0,1920,1792);
    // 极淡布纹，取消全部刺绣/暗纹
    for(let x=0;x<1920;x+=8){ g.fillStyle='rgba(255,255,255,.008)';g.fillRect(x,0,2,1792); }
    // 每套版型仅保留一道素白腰带细线
    for(let row=0;row<2;row++){
      const y=row*896;
      g.fillStyle='#e8e4da';g.fillRect(0,y+268,1920,12);
    }
    const tex=new T.CanvasTexture(cvs);
    if(tex.colorSpace!==undefined)tex.colorSpace=T.SRGBColorSpace;
    tex.needsUpdate=true;plainAtlas=tex;return tex;
  }
  function applyPlain(){
    const root=world.hero&&world.hero.root;if(!root)return 0;
    let sharedAt=null;
    root.traverse(o=>{
      if(!o.isMesh||!o.material||!o.material.map)return;
      const im=o.material.map.image;
      if(im&&im.width===1920&&im.height===1792){sharedAt=o.material.map;}
    });
    const tex=atlas();let n=0;
    root.traverse(o=>{
      if(!o.isMesh||!(o.name||'').includes('玄锋'))return;
      const nm=o.name,old=o.material;if(!old)return;
      const m=old.clone();
      if(sharedAt&&old.map===sharedAt){ m.map=tex; }
      else if(/断云斜披|短靴|束踝|左袴/.test(nm)){ m.vertexColors=false;m.color.setHex(0x181920); }
      else if(nm.includes('衣领与腰封')){ m.vertexColors=false;m.color.setHex(0xe8e4da); }
      o.material=m;o.material.needsUpdate=true;
      if(nm.includes('朱绦'))o.visible=false;
      n++;
    });
    return n;
  }
  function set(on){
    active=!!on;
    try{
      if(!world.hero||!world.hero.outfit)return;
      if(active){
        if(world.hero.outfit.id!=='edge')world.hero.outfit.wear('edge');
        applyPlain();
      }else if(world.hero.outfit.id!=='crane'){
        world.hero.outfit.wear('crane');
      }
    }catch(e){ console.warn('[shinigami]',e); }
  }
  // 引擎异步载入外观后可能把 outfit 重设回 crane，逐帧守住死霸装
  function frame(){
    if(active&&world.hero&&world.hero.outfit&&world.hero.outfit.id!=='edge')set(true);
  }
  return {set,frame,get active(){return active;},get applied(){return active&&world.hero&&world.hero.outfit&&world.hero.outfit.id==='edge';}};
}
