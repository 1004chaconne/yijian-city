// 精简 GLB 2.0 加载器（只处理静态刚体网格 + PBR 基础材质，供黑绳天谴明王分件模型使用）
// 返回 { group, parts:{name:Object3D}, materials }；坐标系按 glTF 标准（+Y up，节点变换原样应用）
export function loadGLB(T, url){
  return fetch(url).then(r=>{ if(!r.ok) throw new Error('GLB fetch '+r.status+' '+url); return r.arrayBuffer(); }).then(buf=>parseGLB(T,buf));
}

export function parseGLB(T, buf){
  const dv=new DataView(buf);
  if(dv.getUint32(0,true)!==0x46546C67) throw new Error('not glb');
  const version=dv.getUint32(4,true);
  let off=12, json=null, bin=null;
  while(off<buf.byteLength){
    const len=dv.getUint32(off,true), type=dv.getUint32(off+4,true); off+=8;
    if(type===0x4E4F534A) json=JSON.parse(new TextDecoder('utf-8').decode(new Uint8Array(buf,off,len)));
    else if(type===0x004E4942) bin=new Uint8Array(buf,off,len);
    off+=len;
  }
  if(!json) throw new Error('glb no json');
  const COMP={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
  const NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};
  function accessor(i){
    const a=json.accessors[i], bv=json.bufferViews[a.bufferView];
    const C=COMP[a.componentType], n=NUM[a.type], size=C.BYTES_PER_ELEMENT*n;
    const start=(bv.byteOffset||0)+(a.byteOffset||0);
    const stride=bv.byteStride||size;
    let arr;
    if(stride===size){ arr=new C(bin.buffer, bin.byteOffset+start, a.count*n).slice(); }
    else{
      arr=new C(a.count*n); const src=new Uint8Array(bin.buffer, bin.byteOffset+start, stride*(a.count-1)+size);
      for(let k=0;k<a.count;k++) new Uint8Array(arr.buffer,k*size,size).set(src.subarray(k*stride,k*stride+size));
    }
    return {array:arr, itemSize:n, normalized:!!a.normalized, count:a.count};
  }
  // 贴图：GLB 内嵌图片 -> blob URL -> Image -> T.Texture（异步补上 image）
  const texCache=new Map();
  function texture(ti){
    if(texCache.has(ti))return texCache.get(ti);
    let t=null;
    try{
      const tx=json.textures&&json.textures[ti], im=tx&&json.images&&json.images[tx.source];
      if(im&&im.bufferView!==undefined){
        const bv=json.bufferViews[im.bufferView];
        const bytes=new Uint8Array(bin.buffer, bin.byteOffset+(bv.byteOffset||0), bv.byteLength);
        const url=URL.createObjectURL(new Blob([bytes],{type:im.mimeType||'image/png'}));
        // 用 CanvasTexture（fork 的渲染器对 CanvasTexture 走 canvas 上传路径，普通 Texture+Image 不生效）
        const cv=document.createElement('canvas'); cv.width=cv.height=1;
        t=new T.CanvasTexture(cv);
        t.flipY=false; t.wrapS=1000; t.wrapT=1000; t.colorSpace='srgb';
        const img=new Image();
        img.onload=()=>{ t.image=img; t.needsUpdate=true; URL.revokeObjectURL(url); };
        img.onerror=()=>{ URL.revokeObjectURL(url); };
        img.src=url;
      }
    }catch(e){ console.warn('[glb] texture',e); t=null; }
    texCache.set(ti,t);
    return t;
  }
  function material(i){
    const m=(json.materials&&json.materials[i])||{};
    const p=m.pbrMetallicRoughness||{};
    const c=p.baseColorFactor||[1,1,1,1];
    const mat=new T.MeshStandardMaterial({
      color:new T.Color(c[0],c[1],c[2]),
      metalness:p.metallicFactor!==undefined?p.metallicFactor:0.4,
      roughness:p.roughnessFactor!==undefined?p.roughnessFactor:0.5,
      transparent:c[3]<1, opacity:c[3],
      side:m.doubleSided?T.DoubleSide:T.FrontSide
    });
    if(m.emissiveFactor){ mat.emissive=new T.Color(m.emissiveFactor[0],m.emissiveFactor[1],m.emissiveFactor[2]); mat.emissiveIntensity=1; }
    if(p.baseColorTexture&&p.baseColorTexture.index!==undefined){ const t=texture(p.baseColorTexture.index); if(t){ mat.map=t; mat.color.setRGB(1,1,1); } }
    if(m.normalTexture&&m.normalTexture.index!==undefined){ const t=texture(m.normalTexture.index); if(t) mat.normalMap=t; }
    if(mat.map||mat.normalMap) mat.needsUpdate=true;
    mat.name=m.name||('mat'+i);
    return mat;
  }
  const mats=(json.materials||[]).map((_,i)=>material(i));
  function buildMesh(mi){
    const g=new T.Group(), mesh=json.meshes[mi];
    for(const pr of mesh.primitives||[]){
      if(pr.mode!==undefined&&pr.mode!==4) continue;
      const geo=new T.BufferGeometry();
      const attrs=pr.attributes||{};
      if(attrs.POSITION!==undefined){ const a=accessor(attrs.POSITION); geo.setAttribute('position',new T.BufferAttribute(a.array,a.itemSize)); }
      if(attrs.NORMAL!==undefined){ const a=accessor(attrs.NORMAL); geo.setAttribute('normal',new T.BufferAttribute(a.array,a.itemSize)); }
      if(attrs.TEXCOORD_0!==undefined){ const a=accessor(attrs.TEXCOORD_0); geo.setAttribute('uv',new T.BufferAttribute(a.array,a.itemSize)); }
      if(attrs.COLOR_0!==undefined){ const a=accessor(attrs.COLOR_0); geo.setAttribute('color',new T.BufferAttribute(a.array,a.itemSize,a.normalized)); }
      if(pr.indices!==undefined){ const a=accessor(pr.indices); geo.setIndex(new T.BufferAttribute(a.array,1)); }
      const mat=pr.material!==undefined?mats[pr.material]:new T.MeshStandardMaterial({color:0x888888});
      const ms=new T.Mesh(geo,mat); ms.castShadow=true; ms.receiveShadow=true;
      g.add(ms);
    }
    return g;
  }
  const nodeCache=new Map();
  function buildNode(ni){
    if(nodeCache.has(ni))return nodeCache.get(ni);
    const n=json.nodes[ni]; let obj;
    if(n.mesh!==undefined) obj=buildMesh(n.mesh);
    else obj=new T.Group();
    obj.name=n.name||('node'+ni);
    if(n.matrix){ obj.matrix.fromArray(n.matrix); obj.matrix.decompose(obj.position,obj.quaternion,obj.scale); }
    else{
      if(n.translation)obj.position.fromArray(n.translation);
      if(n.rotation)obj.quaternion.fromArray(n.rotation);
      if(n.scale)obj.scale.fromArray(n.scale);
    }
    nodeCache.set(ni,obj);
    for(const c of n.children||[]) obj.add(buildNode(c));
    return obj;
  }
  const group=new T.Group(); group.name='GLBRoot';
  const sc=json.scenes&&json.scenes[json.scene||0];
  for(const ni of (sc?sc.nodes:[])) group.add(buildNode(ni));
  // 收集所有具名对象（含嵌套节点）
  const parts={};
  group.traverse(o=>{ if(o.name&&!parts[o.name])parts[o.name]=o; });
  group.updateMatrixWorld(true);
  return {group,parts,materials:mats,json,version};
}
