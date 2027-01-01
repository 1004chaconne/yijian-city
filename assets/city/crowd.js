// 卍解 × 一脚上亿 v0.5 — 街道人群系统移植（streetCrowd / createCrowdBatch）
// 与城市版同源：shinjuku.lanes 生成沿街行人，aftermath.broken 裁掉弹坑内行人，
// cityRoot.position 作为世界原点偏移；人群 Points 挂 cityRoot 随城市整体平移。
export function createStreetCrowd({T,cityRoot,camera,renderer,span,lanes,broken,lightMix}){
  const origin=cityRoot.position;
  // v0.5 原版为 20°/27°；城市版放宽到 12°/21° 让低空掠楼时也能看见街道人流
  const start=Math.sin(12*Math.PI/180),full=Math.sin(21*Math.PI/180);
  const c=Math.cos(.16),s=Math.sin(.16);
  const cap=4800;
  const frustum=new T.Frustum(),vp=new T.Matrix4(),sphere=new T.Sphere(),at=new T.Vector3();
  const streets=[],folks=[],tints=[0x101929,0x252f39,0x11191d,0x414557,0xb8432f,0xe36939,
    0xf3b94f,0xe2caaa,0xf6efe1,0x287775,0x629ac3,0x8c5d71].map(v=>new T.Color(v));
  const rings=Array.from({length:16},()=>[]);
  const visible=[],offsets=new Map();
  const pos=new T.BufferAttribute(new Float32Array(cap*3),3).setUsage(T.DynamicDrawUsage);
  const color=new T.BufferAttribute(new Uint8Array(cap*4),4,true).setUsage(T.DynamicDrawUsage);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',pos);geo.setAttribute('coat',color);geo.setDrawRange(0,0);
  const focal={value:1},clock={value:0},floorSize={value:1};
  const mix=lightMix||{value:new T.Vector2(0,0)};
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{focal,clock,floorSize,cityLightMix:mix},
    vertexShader:`
      attribute vec4 coat;
      uniform float focal,clock,floorSize;
      uniform vec2 cityLightMix;
      varying vec3 tint;
      varying vec4 shape;
      void main(){
        float seed=position.y;
        float run=sin(clock*(12.+seed*3.)+seed*100.);
        vec4 eye=modelViewMatrix*vec4(position.x,1.04+.12*seed+.075*abs(run),position.z,1.);
        gl_Position=projectionMatrix*eye;
        float px=focal/max(1.,-eye.z);
        float size=min(25.,max(floorSize,3.1*px)*(.93+.16*seed));
        gl_PointSize=size;
        shape=vec4(1./size,run,coat.a,1.-smoothstep(1400.,2320.,-eye.z));
        tint=coat.rgb*(vec3(1.)-cityLightMix.x*vec3(.31,.58,.69)-cityLightMix.y*vec3(.91,.86,.74));
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying vec4 shape;
      float oval(vec2 p,vec2 r,float aa){
        float d=length(p/r)-1.;
        return 1.-smoothstep(-aa,aa,d*min(r.x,r.y));
      }
      void main(){
        vec2 p=gl_PointCoord-0.5;
        float aa=.53*shape.x;
        float shadow=oval(p-vec2(.035,.342),vec2(.29,.084),aa)*.55;
        float split=.048+.063*abs(shape.y);
        float legs=oval(vec2(abs(p.x)-split,p.y-.19),vec2(.056,.17),aa);
        float head=oval(p-vec2(.02*shape.y,-.296),vec2(.098,.113),aa);
        float shirt=oval(p-vec2(0.,-.052),vec2(.177,.206),aa);
        float silhouette=max(max(legs,head),shirt);
        vec3 rgb=mix(vec3(.014,.019,.028),tint,shirt);
        gl_FragColor=vec4(rgb,max(shadow,silhouette)*shape.z*shape.w);
        #include <colorspace_fragment>
      }`
  });
  const points=new T.Points(geo,mat);
  points.name='街道人群';points.frustumCulled=false;points.visible=false;
  cityRoot.add(points);

  let userVisible=true;
  let attempted=false;
  function prepare(){
    attempted=true;
    const r=randomSeed(8437);
    for(let i=0;i<512;i++){
      const tint=tints[Math.floor(r()*tints.length)];
      folks.push({phase:(r()+r()-1)*.39,offset:r()+r()-1,pace:r()-.5,
        size:r(),r:Math.round(tint.r*255),g:Math.round(tint.g*255),b:Math.round(tint.b*255)});
    }
    for(const lane of lanes){
      for(let i=1;i<lane.length-3;i+=2){
        let dx=lane[i+2]-lane[i],dz=lane[i+3]-lane[i+1];
        const raw=Math.hypot(dx,dz),length=raw*.875-3;
        if(length<20)continue;
        dx/=raw;dz/=raw;
        const x=(lane[i]+lane[i+2])*.4375,z=(lane[i+1]+lane[i+3])*.4375;
        const side=r()<.5?1:-1;
        for(let k=0;k<(length>46?2:1);k++){
          const sign=k?-side:side;
          let u,v,score=0;
          for(const width of [4.9,3.65]){
            const tx=x+dz*width*sign,tz=z-dx*width*sign;
            let available=0;
            for(let m=-2;m<=2;m++){
              const a=tx+dx*m*length*.2,b=tz+dz*m*length*.2;
              const mx=a*c+b*s,mz=b*c-a*s;
              if(!(broken&&broken(mx,mz)))available++;
            }
            if(available>score){u=tx;v=tz;score=available}
            if(score===5)break;
          }
          if(score<3||score===3&&r()<.6)continue;
          const pack=Math.max(1,Math.round(length/43));
          const count=Math.ceil(length*(.18+r()*.21)*(score===5?1.28:.72));
          streets.push({id:streets.length,u,v,dx,dz,length,count,pack,first:Math.floor(r()*512),
            width:1.3,speed:sign*(3.6+2.4*r()),phase:r()});
        }
      }
    }
  }
  function hide(){points.visible=false;geo.setDrawRange(0,0)}
  function reset(){offsets.clear();hide()}
  function setVisible(v){userVisible=!!v;if(!userVisible)hide()}
  function update(time,body,dt=0,step=null){
    if(!userVisible)return hide();
    const down=camera.matrixWorld.elements[9];
    if(!(down>start)||camera.position.y>2320*down||!renderer||!camera)return hide();
    if(!attempted)prepare();
    focal.value=.5*renderer.domElement.height*camera.projectionMatrix.elements[5];
    floorSize.value=Math.min(9.0,6.2*renderer.getPixelRatio());
    clock.value=time;
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const p=pos.array,b=color.array;
    // 世界坐标 -> 城市本地坐标（cityRoot 固定在 35000,0,0）
    const lx=camera.position.x-origin.x, lz=camera.position.z-origin.z;
    const px=(body.x-origin.x)*.78+lx*.22, pz=(body.z-origin.z)*.78+lz*.22;
    const cx=px*c-pz*s, cz=px*s+pz*c;
    const range=730;
    const target=step&&step.stamp?step.stamp:body;
    const tx=(target.x-origin.x)+70*Math.sin(target.yaw||0),tz=(target.z-origin.z)+70*Math.cos(target.yaw||0);
    const radius=step&&step.power?410:280;
    const opacity=T.MathUtils.smoothstep(down,start,full);
    let j=0,n=0;
    for(const ring of rings)ring.length=0;
    for(let u=Math.round((cx-range)/span);u<=Math.round((cx+range)/span);u++){
      const sx=u%2?-1:1;
      for(let v=Math.round((cz-range)/span);v<=Math.round((cz+range)/span);v++){
        const sz=v%2?-1:1;
        const ox=u*span,oz=v*span;
        const key=u*32+v;
        if(!offsets.has(key))offsets.set(key,new Float32Array(streets.length));
        const shifts=offsets.get(key);
        for(const street of streets){
          const x=ox+street.u*sx,z=oz+street.v*sz;
          const d2=(x-cx)**2+(z-cz)**2;
          if(d2>range*range)continue;
          const mx=x*c+z*s,mz=z*c-x*s;
          sphere.center.set(mx+origin.x,1,mz+origin.z);sphere.radius=street.length*.5+4;
          if(!frustum.intersectsSphere(sphere))continue;
          const item=visible[n]||(visible[n]={});n++;
          item.street=street;item.mx=mx;item.mz=mz;
          item.dx=street.dx*sx*c+street.dz*sz*s;item.dz=street.dz*sz*c-street.dx*sx*s;
          const rx=mx-tx,rz=mz-tz;
          const alarm=Math.min(1,(1-(rx*rx+rz*rz)/(radius*radius))*1.65);
          if(dt&&alarm>0){
            const direction=rx*item.dx+rz*item.dz<0?-1:1;
            const hurry=direction*(Math.abs(street.speed)+1.8);
            shifts[street.id]+=dt*alarm*(hurry-street.speed)/street.length;
          }
          item.phase=street.phase+.29*u+.17*v+shifts[street.id];
          const d=d2/(range*range);
          item.fade=opacity*Math.min(1,(1-d)*3);
          rings[Math.min(15,Math.floor(d*16))].push(item);
        }
      }
    }
    fill:for(const ring of rings)for(const item of ring){
      const {street,mx,mz,dx,dz,phase,fade}=item;
      const len=street.length,travel=street.speed*time/len;
      const variation=Math.sin(time*.94+street.phase*14);
      for(let k=0;k<street.count;k++){
        const a=folks[(street.first+k)&511];
        const t=phase+travel+(k%street.pack+a.phase+a.pace*.087*variation)/street.pack;
        const along=(t-Math.floor(t)-.5)*len;
        const wx=mx+dx*along+dz*a.offset*street.width,wz=mz+dz*along-dx*a.offset*street.width;
        if(!frustum.containsPoint(at.set(wx+origin.x,1,wz+origin.z)))continue;
        if(broken&&broken(wx,wz))continue;
        const alpha=fade*Math.min(1,(.5*len-Math.abs(along))*.29,(cap-j)*8/cap);
        p[j*3]=wx;p[j*3+1]=a.size;p[j*3+2]=wz;
        b[j*4]=a.r;b[j*4+1]=a.g;b[j*4+2]=a.b;b[j*4+3]=255*alpha;
        if(++j>=cap)break fill;
      }
    }
    geo.setDrawRange(0,j);points.visible=j>0;
    if(!j)return;
    for(const attr of [pos,color]){
      attr.clearUpdateRanges();attr.addUpdateRange(0,j*attr.itemSize);attr.needsUpdate=true;
    }
  }
  return {update,hide,reset,setVisible,get visible(){return userVisible},get count(){return geo.drawRange.count},
    get streets(){return streets.length},setLightMix(x,y){mix.value.set(x,y)}};
}

function randomSeed(a){
  return function(){
    a|=0;a=a+0x6D2B79F5|0;
    let t=Math.imul(a^a>>>15,1|a);
    t=t+Math.imul(t^t>>>7,61|t)^t;
    return ((t^t>>>14)>>>0)/4294967296;
  };
}
