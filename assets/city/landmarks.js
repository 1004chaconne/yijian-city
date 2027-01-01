// 卍解 × 一脚上亿 v0.5 — 三城地标识别与楼顶标识
// 按原版象限估值算法选出最高价值建筑，挂轻量金色光柱/光环/中文铭牌；
// 城市可指定官方地标名（秋叶原 4 座 / 纽约中城帝国大厦、克莱斯勒大厦）。
const DEFAULT_NAMES=['新都心展望塔','东口摩天商业大厦','西新宿金融中心','中央枢纽信息塔'];

function labelTexture(T,text){
  const cvs=document.createElement('canvas');cvs.width=384;cvs.height=96;
  const ctx=cvs.getContext('2d');
  ctx.fillStyle='rgba(8,18,30,.82)';ctx.fillRect(0,0,384,96);
  ctx.strokeStyle='#d9ad61';ctx.lineWidth=3;ctx.strokeRect(3,3,378,90);
  ctx.fillStyle='#f8dfa2';ctx.font='bold 38px "Microsoft YaHei",sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,192,50);
  const tex=new T.CanvasTexture(cvs);
  if(T.SRGBColorSpace)tex.colorSpace=T.SRGBColorSpace;
  tex.needsUpdate=true;
  return tex;
}

export function createLandmarks({T,cityRoot,sectors,broken,names,featured,districtName}){
  const NAMES=names||DEFAULT_NAMES;
  const values=[0,0,0,0],list=[null,null,null,null],labels=[];
  const taken=new Set();
  // 官方地标优先：按主格坐标锁定对应建筑（不参与象限竞争）
  for(const f of (featured||[])){
    let best=null,bestScore=Infinity;
    for(const sect of sectors||[])for(const b of sect.list){
      if(b.tree||b.tower||taken.has(b))continue;
      const d=Math.hypot(b.x-f.x,b.z-f.z);
      if(d<2&&d-b.h*.0001<bestScore){bestScore=d-b.h*.0001;best=b;}
    }
    if(best){ taken.add(best);labels.push({b:best,name:f.name}); }
  }
  for(const sect of sectors||[])for(const b of sect.list){
    if(b.tree||b.tower||b.h<65||Math.min(Math.abs(b.x),Math.abs(b.z))<150)continue;
    const d2=b.x*b.x+b.z*b.z;
    if(d2<420*420||d2>1250*1250)continue;
    const i=(b.x>0?1:0)+(b.z<0?2:0);
    const value=b.w*b.l*b.h*(b.office?1.35:1);
    if(value>values[i]){values[i]=value;list[i]=b;}
  }
  for(let i=0;i<4;i++)if(list[i]&&!taken.has(list[i]))labels.push({b:list[i],name:NAMES[i]});
  const group=new T.Group();group.name=(districtName||'城市')+' · 地标';
  cityRoot.add(group);
  const markers=[];
  for(let i=0;i<labels.length;i++){
    const item=labels[i];if(!item)continue;
    const {b,name}=item;
    b.landmark=name;
    const g=new T.Group();g.position.set(b.x,b.h+2,b.z);
    const gold=new T.MeshBasicMaterial({color:0xf6c86a,transparent:true,opacity:.72,depthWrite:false});
    const beam=new T.Mesh(new T.CylinderGeometry(.38,.38,24,8),gold);
    beam.position.y=12;g.add(beam);
    const ring=new T.Mesh(new T.CylinderGeometry(5.4,5.4,.45,24,1,true),gold);
    ring.position.y=.5;g.add(ring);
    const tex=labelTexture(T,name);
    const spr=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
    spr.position.y=28;spr.scale.set(42,10.5,1);g.add(spr);
    group.add(g);
    markers.push({b,g,ring,beam,spr,phase:i*1.4});
  }
  function update(time){
    for(const m of markers){
      const dead=m.b.dead||(broken&&broken(m.b.x,m.b.z));
      m.g.visible=!dead;
      if(dead)continue;
      m.ring.rotation.y=time*.45+m.phase;
      m.beam.material.opacity=.58+.16*Math.sin(time*2.1+m.phase);
    }
  }
  return {list:labels.map(x=>x.b),names:labels.map(x=>x.name),markers,group,update,get count(){return markers.length}};
}
