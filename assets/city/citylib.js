'use strict';
// Live and offline replay share the same bus and recorded sample routing.
function cityBus(ctx){
  const limiter=ctx.createDynamicsCompressor();
  limiter.threshold.value=-8;limiter.knee.value=9;limiter.ratio.value=6;
  limiter.attack.value=.005;limiter.release.value=.26;limiter.connect(ctx.destination);
  return limiter;
}
function playCityCue(ctx,bus,buffer,cue,when){
  const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=buffer;src.cue=cue;
  src.playbackRate.value=cue.rate;gain.gain.value=cue.level;
  src.connect(gain);
  if(ctx.createStereoPanner){
    const pan=ctx.createStereoPanner();pan.pan.value=cue.pan;gain.connect(pan).connect(bus);
  }else gain.connect(bus);
  src.start(when+cue.delay);
  return src;
}
function cityAudio(){
  const ctx=new AudioContext(),bus=cityBus(ctx),active=new Set(),clips={},r=randomSeed(2759);
  let air=null,crack=null,fire=0;
  const ready=Promise.all(Object.entries({...foley,hit:impactWav.split(',')[1]}).map(async([name,base64])=>{
    const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
    try{clips[name]=await ctx.decodeAudioData(bytes.buffer)}catch(e){console.warn('Sound unavailable',name)}
  }));
  function cue(name,level,rate,pan,delay=0){
    if(!clips[name]||ctx.state!=='running'||active.size>=24)return;
    const s=playCityCue(ctx,bus,clips[name],{name,level,rate,pan,delay},ctx.currentTime);
    active.add(s);s.onended=()=>active.delete(s);
  }
  function position(x,z,camera){
    const dx=x-camera.position.x,dz=z-camera.position.z,d=Math.hypot(dx,dz)||1;
    const m=camera.matrixWorld.elements;
    return [Math.max(-.87,Math.min(.87,(m[0]*dx+m[2]*dz)*2.35/d)),Math.min(1,882/(d+60))];
  }
  function step(m,breaking,dt,fires){
    if(m&&air!==m){
      air=m;cue('air',m.pivot?.061:m.power?.32:.19,(m.pivot?1.76:m.power?.86:1.16)+r()*.09,m.side*.24);
    }
    if(m&&m!==crack&&breaking>0&&m.t>m.duration*.27){
      crack=m;cue('tear',.38+r()*.27,.76+.25*r(),m.side*.42);
    }
    fire-=dt;
    if(fires&&fire<0){
      fire=1.84+2.62*r();cue('embers',.13,.78+r()*.41,r()-.5);
    }
  }
  function impact(f,power,pivot,hits,cars,camera){
    const [pan,vol]=position(f.x,f.z,camera),weight=vol*(power?1:pivot?.43:.77);
    const speed=(power?.73:pivot?1.14:.93)+.13*r();
    cue('hit',weight,speed,pan*.47);
    if(power)cue('rumble',.59,.71,pan*.18,.18);
    if(hits.count){
      const size=Math.min(1,.43+Math.sqrt(hits.area/180000));
      cue('crush',weight*.83*size,speed*(.56+.29*r()),pan,.032);
      cue('stones',weight*.52*size,.73+.34*r(),pan-.08,.23+r()*.16);
      if(hits.high||cars.tossed||r()<.5)cue('glass',weight*.5,.93+.23*r(),-pan,.19+r()*.28);
      if(hits.high||power)cue('tear',.36,.58,-.51*pan,.52);
    }
  }
  function blast(x,z,camera){
    const [pan,level]=position(x,z,camera);
    cue('hit',.38*level,1.32+r()*.16,pan);cue('glass',.59*level,.77+r()*.23,pan,.053);
  }
  function aircraft(kind,p,camera){
    const [pan,level]=position(p.x,p.z,camera);
    if(kind==='launch'){
      cue('air',.31*level,1.56,pan);
      cue('rumble',.137*level,1.54,-pan,.38);
    }else{
      cue('hit',.25*level,1.83,pan);
      cue('crush',.41*level,1.64,pan,.02);
    }
  }
  function reset(){for(const s of active)s.stop();active.clear();air=crack=null;fire=0}
  return {ctx,step,impact,aircraft,blast,reset,ready,get hit(){return clips.hit}};
}

;
'use strict';
// Fictional USD loss. Use a fixed game conversion of 7 CNY per USD.
// Original residential and office
// amounts from Dongguan Housing and Construction Bureau, 2024 cost indicators.
// https://zjj.dg.gov.cn/attachment/0/314/314701/4333169.pdf
const Loss={
  fromCny:n=>Math.round(n/7),
  floor:(area,office)=>Loss.fromCny(area*(office?4050:3500)),
  vehicle:bus=>Loss.fromCny(bus?680000:150000),
  unit(n){
    const [d,u]=n>=99995000?[1e8,'亿美元']:n>=10000?[1e4,'万美元']:[1,'美元'];
    const value=(n/d).toLocaleString('zh-CN',{minimumFractionDigits:d===1?0:2,maximumFractionDigits:2});
    return [value,u];
  },
  format(n){return this.unit(n).join('')},
  show(node,n){
    const [value,unit]=this.unit(n);
    node.querySelector('b').textContent=value;
    node.querySelector('small').textContent=unit;
  }
};

;
'use strict';
function createView(canvas){
  const T=THREE,renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,5,15000);
  scene.fog=new T.FogExp2(0xd2e4f1,.000294);
  scene.background=new T.Color(0xd4e5f3);
  const sun=new T.DirectionalLight(0xffefdf,5.46);
  sun.castShadow=true;
  sun.shadow.mapSize.set(3072,3072);
  Object.assign(sun.shadow.camera,{left:-1190,right:1190,top:1190,bottom:-1190,near:100,far:6800});
  sun.shadow.normalBias=.62; sun.shadow.bias=-.000082;sun.shadow.radius=1.28;
  scene.add(sun,sun.target,new T.HemisphereLight(0xe4efff,0x979ba8,1.105));
  const light=new T.Vector3(.56,1.13,-1.04).normalize();
  // Snap in light space so a slow pan does not crawl across shadow texels.
  const horizontal=new T.Vector3(0,1,0).cross(light).normalize();
  const vertical=new T.Vector3().crossVectors(light,horizontal);
  function center(x,z){
    const texel=2380/sun.shadow.mapSize.x;
    const ix=Math.round((x*horizontal.x+z*horizontal.z)/texel)*texel;
    const iy=Math.round((x*vertical.x+z*vertical.z)/texel)*texel;
    sun.target.position.copy(horizontal).multiplyScalar(ix).addScaledVector(vertical,iy)
      .addScaledVector(light,x*light.x+z*light.z);
    sun.position.copy(sun.target.position).addScaledVector(light,3450);
  }
  center(0,0);
  function resize(){
    const cover=document.body.dataset.screen==='home'&&!matchMedia('(pointer:coarse)').matches;
    const ratio=cover?Math.min(1.56,Math.max(1.34,devicePixelRatio),2400/innerWidth,Math.sqrt(3280000/(innerWidth*innerHeight))):Math.min(devicePixelRatio,1.6,2160/innerWidth);
    renderer.setPixelRatio(ratio);
    renderer.setSize(innerWidth,innerHeight,false);
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
  }
  addEventListener('resize',resize);resize();
  return {scene,renderer,camera,center,light,resize};
}

;
'use strict';
function skyDome(view){
  const T=THREE;
  const reversed=!!(view.renderer&&view.renderer.capabilities&&view.renderer.capabilities.reversedDepthBuffer);
  const mat=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{sun:{value:view.light},clock:{value:0}},
    vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
        gl_Position.z=${reversed?'0.':'gl_Position.w'};
      }`,
    fragmentShader:`
      varying vec3 dir;
      uniform vec3 sun;
      uniform float clock;
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1019,.0973));
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
        mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      float fbm(vec2 p){
        float a=.52,s=0.;
        for(int i=0;i<5;i++){
          s+=a*noise(p);p=mat2(1.8,1.21,-1.21,1.8)*p+5.7;a*=.492;
        }
        return s;
      }
      void main(){
        vec3 d=normalize(dir);
        float h=max(0.,d.y), l=max(0.,dot(d,sun));
        // Daylight transmittance with a warm forward lobe and blue zenith.
        // Two curved cloud decks avoid the infinite texture stretch at eye level.
        vec3 air=vec3(.642,.777,.881);
        float optical=1.-exp(-3.7*pow(h, .84));
        vec3 sky=mix(air,vec3(.064,.276,.553),optical);
        if(h>0.){
          float haze=pow(l,8.)*.17+pow(l,140.)*.64+pow(l,1100.)*1.83;
          sky+=vec3(1.,.881,.72)*haze;
          vec2 wind=vec2(-.005,.002)*clock;
          vec2 p=d.xz*1.42/sqrt(h*h+.041)+wind;
          vec2 shear=vec2(fbm(p*1.15),noise(p*2.78+9.4));
          float feather=fbm(p*vec2(1.8,4.3)+shear*1.18+wind);
          sky=mix(sky,vec3(.966,1.002,1.024),smoothstep(.48,.83,feather)*.48*smoothstep(.0,.25,h));
          vec2 cumulus=d.xz*2.62/(.25+h*.85)+wind*2.5+shear*.68;
          float mass=fbm(cumulus)+.19*(shear.x-.5);
          float bulb=fbm(cumulus*3.23+mass*1.32);
          float cover=mass+.31*(bulb-.55);
          float density=smoothstep(.478,.629,cover);
          float shadow=fbm(cumulus+sun.xz*.134-vec2(.025,-.04));
          float lit=clamp(.52+3.48*(mass-shadow)+.46*(bulb-.5)+.23*h,0.,1.);
          vec3 cl=mix(vec3(.446,.564,.717),vec3(1.19,1.156,1.095),lit);
          cl+=vec3(.245,.188,.13)*(1.-density)*(.49+pow(l,7.));
          sky=mix(sky,cl,density*smoothstep(.005,.146,h)*.96);
          sky+=vec3(.096,.066,.044)*exp(-h*15.)*smoothstep(0.,.064,h);
        }
        if(${view.street?'true':'false'}){
          vec2 air=d.zy*5.5/(.53+.56*d.x*d.x)+4.;
          float n=fbm(air+vec2(1.52,5.35));
          vec3 base=mix(vec3(.665,.813,.924),vec3(.125,.369,.694),smoothstep(0.,.81,h));
          float haze=pow(max(0.,dot(d,normalize(vec3(.77,.63,-.66)))),6.);
          float stratus=smoothstep(.45,.79,fbm(air*2.+n*1.88));
          float cirrus=fbm(air*vec2(1.,3.5)+6.*n+9.);
          vec3 veil=mix(vec3(.65,.73,.86),vec3(1.13,1.13,1.16),smoothstep(.4,.68,cirrus));
          sky=mix(base,veil,stratus*.55+smoothstep(.57,.88,n)*.38);
          sky+=vec3(.53,.43,.36)*haze*(.55+.65*n);
        }
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`});
  const dome=new T.Mesh(new T.SphereGeometry(10000,36,26),mat);
  dome.frustumCulled=false;dome.renderOrder=100;view.scene.add(dome);
  return time=>mat.uniforms.clock.value=time;
}
function randomSeed(s){
  return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
}
function drawnTexture(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  paint(c.getContext('2d'));
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=4;
  return tex;
}
function facades(split=false,shared=null){
  const trim=randomSeed(21533),rnd=randomSeed(344),pick=a=>a[Math.floor(rnd()*a.length)];
  const atlas=shared||drawnTexture(512,2048,ctx=>{
    function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
    for(let t=0;t<7;t++){
      ctx.save();ctx.translate(0,t*256);
      rect(0,0,512,256,['#d4d2c9','#dfdad2','#9aa9b1','#d6d1c9','#426680','#aeb2ae','#d8d3c7'][t]);
      let tw=[64,32,32,64,16,32,64][t];
      for(let j=0;j<8;j++){
        let y=32*j;
        rect(0,y,512,2,'#676d74');
        for(let x=0;x<512;x+=tw){
          const a=[6,3,1,8,1,2,4][t],w=tw-2*a;
          const glass=pick(['#35475a','#576b7c','#364858','#61717e','#344355','#424b56','#40536a','#789197','#293540']);
          rect(x+a,y+3,w,23,'#272e36');
          rect(x+a+1,y+6,w-2,t===4?25:18,glass);
          if(rnd()<.28)rect(x+a+1,y+6,w/2,14+rnd()*3,'#e0dad465');
          if(t!==4)rect(x+tw/2,y+4,1,21,'#a5a095');
          if(t===1||t===2||t===4)rect(x,y,1,32,'#d4d5d8');
          if(t===0||t===6){
            rect(x+tw-7,y,6,32,'#888b8b');rect(x+tw-7,y,2,32,'#e8e6dd');
            rect(x,y+17,tw,8,'#27334096');rect(x,y+18,tw,1,'#edece9');
            if(t===0)for(let k=1;k<12;k++)rect(x+k*5,y+18,1,8,'#bec2bf');
            else rect(x,y+22,tw,4,'#d5cfbf');
            rect(x,y+26,tw,3,'#eeeeea');rect(x,y+29,tw,3,'#565c62');
          }
          if(t===3){
            rect(x,y,tw,3,'#efe9db');rect(x+tw*.66,y,tw*.34,32,'#c4b8a2');
            if(rnd()<.6)rect(x+tw*.68,y+17,13,9,'#8e9295');
          }
          if(t===5)rect(x,y+24,tw,7,'#758695');
          // Recessed lintels, blinds and uneven sunlight on curtain walls.
          rect(x+a+1,y+5,w-2,3,'#09162459');
          if(t===4||t===2||t===5){
            if((x/tw)%5===0)rect(x,y,2,32,'#d8e2e9');
            rect(x+a+1,y+18,w-2,5,'#0a1e3236');
            rect(x,y+26,tw,2,t===4?'#8faeba':'#d5d6d1');
            if(trim()<.38){
              const end=7+Math.floor(trim()*13);
              for(let k=6;k<end;k+=2)rect(x+a+1,y+k,w-2,1.55,'#c0ced282');
            }
          }else if(trim()<.23){
            rect(x+a+1,y+6,w*.24,14,'#c9b699a0');
            rect(x+a+w*.24,y+6,1,15,'#1c2831');
          }
          if(t===3&&trim()<.55){
            rect(x+tw-19,y+14,15,11,'#4a4744');rect(x+tw-20,y+12,15,11,'#f3efe1');
            for(let k=0;k<4;k++)rect(x+tw-18,y+14+k*2,10,1,'#706866');
          }
          if(trim()<.035)rect(x+a+1,y+8,w*.42,8,'#fbd291b8');
        }
      }
      ctx.restore();
    }
    ctx.translate(0,1792);
    // One roof per box. Large details survive mipmaps in the aerial camera.
    rect(0,0,512,256,'#a4a5a2');
    for(let i=0;i<8;i++)for(let j=0;j<5;j++){
      rect(i*64,j*52,64,52,'#757a7c');
      rect(i*64+2,j*52+2,62,50,trim()<.32?'#a9aca9':'#9b9e9d');
    }
    rect(0,0,512,15,'#373d4a88');rect(0,0,20,256,'#383e4680');
    for(let i=0;i<320;i++)rect(18+trim()*480,trim()*244,trim()*20,trim()*7,'#33302a0f');
    for(const [x,y,w,h] of [[112,53,292,13],[398,53,13,128],[121,160,13,68],[121,210,177,11]]){
      rect(x-5,y+7,w,h,'#444754ad');rect(x,y,w,h,'#d2d2cf');rect(x+2,y+2,w-5,h-5,'#b5b5b2');
    }
    for(const [x,y] of [[65,33],[157,33],[355,146],[355,195]]){
      rect(x-13,y+9,84,45,'#3d4349');
      rect(x,y,84,45,'#e1dfd6');
      for(let k=0;k<2;k++){
        const cx=x+22+k*40,cy=y+22;
        for(const [r,c] of [[18,'#989c9b'],[15,'#424b51'],[5,'#cacaca']]){
          ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
        }
        for(let a=0;a<4;a++)rect(cx-13,cy-9+a*6,26,1.3,'#bababd');
      }
    }
    rect(37,140,139,66,'#363f47');
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){
      const x=50+i*35,y=130+j*32;
      rect(x,y,35,32,'#c6cbd0');rect(x+2,y+2,31,28,'#50677c');
      rect(x+2,y+3,31,8,'#879aaa');
    }
    rect(0,0,512,5,'#f1f2ea');rect(0,251,512,5,'#e1e3db');
    rect(0,0,8,256,'#dadcd7');rect(504,0,8,256,'#dadcd7');
  });
  const m=new THREE.MeshLambertMaterial({map:atlas});
  m.customProgramCacheKey=()=>split?'storeys':'building';
  m.onBeforeCompile=s=>{
    s.vertexShader=(split?'attribute vec4 storey; attribute vec2 fracture; varying vec2 strain;\n':'')+'varying vec4 localUV; varying vec2 roofUV; varying vec2 style;\n'+s.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec3 dim=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      float w=abs(normal.x)>.8?dim.z:dim.x;
      float t=mod(floor(abs(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.31)),7.);
      if(dim.y>78.)t=mod(t,3.)+3.;
      vec2 rep=vec2(max(2.,floor(w/3.+.5))/16.,max(1.,floor(dim.y/3.25+.5))/8.);
      localUV=vec4(uv*rep,normal.y>.5?7.:t,normal.y>.5?1.:uv.y);
      ${split?`
        strain=fracture;
        if(normal.y<.5){
          localUV.xy+=vec2(abs(normal.z)>.5?storey.x:0.,storey.y);
          localUV.z=storey.z;
          localUV.w=min(1.,storey.w+.13*uv.y);
        }`:''}
      float seed=fract(sin(dot(instanceMatrix[3].xz,vec2(.179,.571)))*513.34);
      roofUV=seed<.5?uv:1.-uv;
      style=vec2(seed,uv.y*dim.y);
    `);
    s.fragmentShader=(split?'varying vec2 strain;\n':'')+'varying vec4 localUV; varying vec2 roofUV; varying vec2 style;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      vec2 a=localUV.z>6.5?roofUV:localUV.xy;
      vec2 scale=vec2(1.,.125);
      vec2 at=vec2(a.x,1.-(localUV.z+mix(.01,.99,fract(1.-a.y)))*.125);
      vec4 paint=textureGrad(map,at,dFdx(a)*scale,dFdy(a)*scale);
      float pane=(1.-smoothstep(.13,.34,paint.r))*smoothstep(.009,.054,paint.b-paint.r);
      diffuseColor*=paint;
      diffuseColor.rgb*=.54+.46*smoothstep(0.,.7,localUV.w);
      if(localUV.z>6.5){
        vec2 border=min(a,1.-a);
        float d=min(border.x,border.y);
        diffuseColor.rgb*=(.74+.56*style.x)+.68*(1.-smoothstep(.018,.035,d));
        if(style.x<.33)diffuseColor.rgb*=vec3(.78,.92,1.09);
      }else if(${split?'false':'true'}){
        float entry=1.-smoothstep(3.05,3.38,style.y);
        float wallLine=fract(localUV.x*8.);
        float frame=mix(smoothstep(.02,.07,min(wallLine,1.-wallLine)),.91,smoothstep(.2,.59,fwidth(localUV.x*8.)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.072,.104,.139),entry*frame*.91);
        float signBand=(1.-smoothstep(.29,.42,abs(style.y-3.24)))*step(.59,style.x);
        diffuseColor.rgb=mix(diffuseColor.rgb,style.x>.81?vec3(.09,.4,.43):vec3(.81,.31,.125),signBand*.83);
      }
    `).replace('#include <opaque_fragment>',`
      ${split?`
        // Dark cavities replace damaged glazing. Exposed interior slabs
        // have a raw concrete surface instead of a complete rooftop atlas.
        if(localUV.z>6.5&&strain.y<.5){
          outgoingLight=mix(outgoingLight,vec3(.092,.081,.072),.79);
        }else if(strain.x>.003){
          vec2 cell=floor(localUV.xy*vec2(32.,16.));
          float seed=fract(sin(dot(cell,vec2(3.171,5.487)))*739.8);
          float hole=smoothstep(seed*.6,seed*.6+.21,strain.x);
          outgoingLight=mix(outgoingLight,vec3(.016,.019,.023),hole*(.54+.42*pane));
          outgoingLight+=vec3(.15,.127,.102)*hole*smoothstep(.73,.97,fract(localUV.y*8.));
          pane*=1.-hole;
        }`:''}
      // Cool sky and broken skylines reflected in the glass only.
      if(localUV.z<6.5 && pane>.015){
        vec3 eye=normalize(vViewPosition);
        vec3 reflected=reflect(-eye,normal)*mat3(viewMatrix);
        float horizon=fract(sin(floor(61.*reflected.x+28.*reflected.z)*3.31)*541.7);
        horizon=mix(horizon,.5,smoothstep(640.,1840.,length(vViewPosition)));
        float visible=smoothstep(.03,.23,reflected.y+.11*localUV.w-horizon*.105);
        float grazing=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
        float sheen=(.017+.16*visible+.094*grazing)*pane*(.58+.88*style.x);
        outgoingLight+=vec3(.55,.79,.98)*sheen;
      }
      #include <opaque_fragment>
    `);
  };
  return m;
}
function streetTexture(){
  const t=drawnTexture(1024,1024,c=>{
    function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
    r(0,0,1024,1024,'#525960');
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const x=i*256,y=j*256;
      r(x+14,y+14,228,228,'#a6a5a1');r(x+19,y+19,218,218,'#696a6b');
      r(x+22,y+22,212,212,'#666567');
      for(let k=0;k<2;k++){
        c.save();c.translate(x,y);if(k)c.transform(0,1,1,0,0,0);
        r(16,11,224,1,'#d5d5cf');r(16,244,224,1,'#d5d5cf');
        for(let a=31;a<237;a+=16)r(a,0,9,1,'#dddabc');
        for(let a=1;a<12;a+=3){r(16,a,6,1.6,'#efeeea');r(16,256-a,6,1.6,'#efeeea')}
        c.restore();
      }
    }
  });
  t.repeat.set(50,50);return t;
}

;
'use strict';
// One world-space mask for the entire walkable area. It is sampled on streets,
// smashed building bases and rubble, so the prints follow the broken surface.
function createAftermath(scene){
  const T=THREE,W=2048,span=10000,scale=W/span,rnd=randomSeed(46216);
  const cityOrigin={value:new T.Vector3()};
  const surface=new Uint8Array(W*W),ink=new T.DataTexture(surface,W,W,T.RedFormat);
  ink.minFilter=ink.magFilter=T.LinearFilter;ink.needsUpdate=true;
  // Split only impacted street tiles. Unwalked blocks stay two triangles each.
  // Fine patches share the same asphalt UVs and world-space edge samples.
  const patches=new Map(),divisions=78;
  if(T.RGBADepthPacking===undefined)T.RGBADepthPacking=3201;
  if(T.DynamicDrawUsage===undefined)T.DynamicDrawUsage=35048;
  if(T.HalfFloatType===undefined)T.HalfFloatType=1016;
  const dirty=new Set();
  let road,original,grid,stepSize,cosGrid,sinGrid;
  // v57：地表分区遮罩（0..4），决定不同地表弹坑的下沉系数
  const groundSink=[1,1.17,.82,.91,.84];
  let land=()=>0;
  // v32：由 coast.js 注入海盆深度基底，破坏 patch 与海盆共用同一份高度真相
  let basinDepth=null;
  function setBasin(fn){basinDepth=typeof fn==='function'?fn:null;}
  function terrain(mesh,softGround,surfaceAt){
    land=surfaceAt||((x,z)=>softGround?.(x,z)?1:0);
    road=mesh;original=mesh.geometry.index.array.slice();
    stepSize=road.geometry.parameters.width/divisions;
    cosGrid=Math.cos(road.rotation.y);sinGrid=Math.sin(road.rotation.y);
    grid=new T.PlaneGeometry(stepSize,stepSize,72,72);
  }
  // Fast lane check for traffic. Stop before reaching the steep crater lip.
  function broken(x,z){
    const u=Math.floor(x*scale+W*.5),v=Math.floor(z*scale+W*.5);
    return u>=0&&u<W&&v>=0&&v<W&&surface[u+v*W]>14;
  }
  function depth(x,z){
    const u=(x/span+.5)*W-.5,v=(z/span+.5)*W-.5;
    const a=Math.floor(u),b=Math.floor(v);
    if(a<0||a>=W-1||b<0||b>=W-1)return 0;
    const i=a+b*W,f=u-a,g=v-b;
    const d=((surface[i]*(1-f)+surface[i+1]*f)*(1-g)+(surface[i+W]*(1-f)+surface[i+W+1]*f)*g)/255;
    return d*64-14.5*Math.exp(-((d-.22)**2)*57)*Math.min(1,d*13);
  }
  // A changed texel affects one bilinear footprint. Include both sides of
  // shared edges, even when the footprint crosses the road grid at an angle.
  function dirtyPixel(x,z){
    const u=(x*cosGrid-z*sinGrid)/stepSize+divisions/2;
    const v=(x*sinGrid+z*cosGrid)/stepSize+divisions/2;
    const border=Math.SQRT2/(scale*stepSize);
    for(let i=Math.floor(u-border);i<=u+border;i++)
      for(let j=Math.floor(v-border);j<=v+border;j++)dirty.add(j*divisions+i);
  }
  function excavate(){
    const step=stepSize,size=step*divisions,c=cosGrid,s=sinGrid;
    for(const id of dirty){
      const i=id%divisions,j=Math.floor(id/divisions);
      let patch=patches.get(id);
      if(!patch){
        // Only position, normals and UVs vary. All tiles retire together.
        const g=grid.clone();
        g.setIndex(grid.index);
        const uv=g.attributes.uv;
        for(let k=0;k<uv.count;k++)uv.setXY(k,(i+uv.getX(k))/divisions,1-(j+1-uv.getY(k))/divisions);
        patch=new T.Mesh(g,road.material);patch.rotation.copy(road.rotation);
        const a=(i+.5)*step-size/2,b=(j+.5)*step-size/2;
        patch.position.set(a*c+b*s,0,b*c-a*s);
        patch.receiveShadow=true;(road.parent||scene).add(patch);patches.set(id,patch);
        road.geometry.index.array.fill(0,id*6,id*6+6);road.geometry.index.needsUpdate=true;
      }
      const g=patch.geometry,p=g.attributes.position;
      for(let k=0;k<p.count;k++){
        const u=p.getX(k),v=-p.getY(k);
        const wx=patch.position.x+u*c+v*s, wz=patch.position.z+v*c-u*s;
        // 海域内至少沉到海盆深度，再砸只会更深；绝不再把城市路面抬回 y=0 浮在海面
        const base=basinDepth?basinDepth(wx,wz):0;
        p.setZ(k,-Math.max(base,depth(wx,wz)));
      }
      p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
    }
    dirty.clear();
  }
  function receiveDepth(material){
    const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
    material.customProgramCacheKey=()=>key+'-settled';
    material.onBeforeCompile=(sh,r)=>{
      compile.call(material,sh,r);
      sh.uniforms.prints={value:ink};sh.uniforms.cityOrigin=cityOrigin;
      sh.vertexShader='uniform sampler2D prints; uniform vec3 cityOrigin; varying vec3 markPos;\n'+sh.vertexShader.replace('#include <project_vertex>',`
        vec4 stamp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          stamp=instanceMatrix*stamp;
        #endif
        markPos=(modelMatrix*stamp).xyz;
        #include <project_vertex>
        #ifdef USE_INSTANCING
          float sink=texture2D(prints,(markPos.xz-cityOrigin.xz)/${span}.+.5).r;
          float dep=64.*sink-14.5*exp(-((sink-.22)*(sink-.22))*57.)*min(1.,sink*13.);
          mvPosition.xyz-=viewMatrix[1].xyz*dep;
          gl_Position=projectionMatrix*mvPosition;
        #endif`);
    };
  }
  function receive(material,lift){
    const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
    material.customProgramCacheKey=()=>key+'-ash3-'+(lift||0);
    material.onBeforeCompile=(s,r)=>{
      compile.call(material,s,r);
      s.uniforms.prints={value:ink};
      s.uniforms.cityOrigin=cityOrigin;
      s.uniforms.cityLift={value:lift||0};
      s.vertexShader='uniform sampler2D prints; uniform vec3 cityOrigin; varying vec3 markPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
        vec4 stamp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          stamp=instanceMatrix*stamp;
        #endif
        markPos=(modelMatrix*stamp).xyz;
        #include <project_vertex>
        #ifdef USE_INSTANCING
          // 与 depth() 完全同式的全量沉降：建筑/楼板/废墟/道具随同一高度场整体下沉
          float sink=texture2D(prints,(markPos.xz-cityOrigin.xz)/${span}.+.5).r;
          float dep=64.*sink-14.5*exp(-((sink-.22)*(sink-.22))*57.)*min(1.,sink*13.);
          mvPosition.xyz-=viewMatrix[1].xyz*dep;
          gl_Position=projectionMatrix*mvPosition;
        #endif`);
      // 坑底完全覆盖为碎石焦岩（对齐原版地表破坏观感）：不透明替换 diffuse，柏油/草地/白线彻底消失
      s.fragmentShader='uniform sampler2D prints; uniform vec3 cityOrigin; uniform float cityLift; varying vec3 markPos;\n'
        +s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 locP=markPos-cityOrigin;
        if(locP.y<12.+cityLift){
          vec4 scar=texture2D(prints,locP.xz/${span}.+.5);
          float basin=smoothstep(.0002,.006,scar.r);
          float lip=smoothstep(.012,.10,scar.r)*(1.-smoothstep(.14,.50,scar.r));
          vec2 rp=locP.xz;
          float g1=fract(sin(dot(floor(rp*.53),vec2(12.9898,78.233)))*43758.5453);
          float g2=fract(sin(dot(floor(rp*.13),vec2(39.346,11.135)))*24634.6345);
          float crack=smoothstep(.46,.84,fract(sin(dot(floor(rp*.021),vec2(7.13,3.71)))*91.173));
          vec3 rock=mix(vec3(.095,.084,.073),vec3(.215,.194,.168),g1*.62+g2*.38);
          rock*=1.-crack*.34;
          rock=mix(rock,vec3(.052,.045,.038),smoothstep(.55,.92,scar.r)*.34);
          diffuseColor.rgb=mix(diffuseColor.rgb,rock,basin);
          diffuseColor.rgb*=1.+lip*.14;
          // v32：海域椭圆内统一压成深海床色，抹掉 patch 沿用的城市柏油路网/白线/焦岩
          vec2 seaQ=(locP.xz-vec2(5800.,-500.))/vec2(2900.,4800.);
          float seaM=1.-smoothstep(.96,1.04,length(seaQ));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.22,.28),seaM);
        }`);
    };
  }
  // Heel, lateral arch, metatarsal pad and five separate toe pads.
  const pad=document.createElement('canvas');pad.width=152;pad.height=288;
  const ctx=pad.getContext('2d');ctx.translate(76,68);
  ctx.shadowColor='#fff';ctx.shadowBlur=5;ctx.fillStyle='#fff';
  ctx.beginPath();ctx.moveTo(-24,-23);
  ctx.bezierCurveTo(-16,-66,37,-56,41,-13);
  ctx.bezierCurveTo(40,28,60,87,54,124);ctx.bezierCurveTo(51,153,17,151,-24,156);
  ctx.bezierCurveTo(-57,162,-46,114,-27,89);ctx.bezierCurveTo(0,50,-32,23,-24,-23);ctx.fill();
  for(const [x,z,w,h] of [[-23,181,13.8,20], [4,177,10.5,16],[24,171,8.5,14],[40,164,6.5,12],[52,154,5.4,9]]){
    ctx.beginPath();ctx.ellipse(x,z,w,h,.13,0,2*Math.PI);ctx.fill();
  }
  const pixels=ctx.getImageData(0,0,152,288).data;
  const maxCuts=16000,cuts=new T.BufferGeometry(),lines=[];
  const points=new T.BufferAttribute(new Float32Array(maxCuts*18),3);
  cuts.setAttribute('position',points);cuts.setDrawRange(0,0);
  const fissures=new T.Mesh(cuts,new T.MeshBasicMaterial({color:0x191714,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1}));
  fissures.frustumCulled=false;scene.add(fissures);
  let cursor=0;
  function fissure(f,x,y,u,v,width){
    const c=Math.cos(f.yaw),s=Math.sin(f.yaw);
    const ax=f.x+(x-136)*f.side*c+(y-128)*s,az=f.z-(x-136)*f.side*s+(y-128)*c;
    const bx=f.x+(u-136)*f.side*c+(v-128)*s,bz=f.z-(u-136)*f.side*s+(v-128)*c;
    const w=width*.25/Math.hypot(bx-ax,bz-az),dx=(bz-az)*w,dz=(ax-bx)*w;
    let i=cursor*6;
    const put=(x,z,t)=>points.setXYZ(i++,x+dx*t,.23-depth(x+dx*t,z+dz*t),z+dz*t);
    put(ax,az,1);put(ax,az,-1);put(bx,bz,.72);put(bx,bz,.72);put(ax,az,-1);put(bx,bz,-.72);
    cursor=(cursor+1)%maxCuts;cuts.setDrawRange(0,Math.min(maxCuts*6,cuts.drawRange.count+6));
  }
  function crack(x,y,a,n,w){
    for(let j=0;j<n;j++){
      const b=a+(rnd()-.5)*1.62,len=3+6*rnd();
      const u=x+len*Math.cos(b),v=y+len*Math.sin(b);
      lines.push([x,y,u,v,w*(1-.72*j/n)]);x=u;y=v;
      if(w>2&&j>=2&&j<n-2&&rnd()<.33)crack(x,y,a+(rnd()>.5?.91:-.91),3,1.52);
    }
  }
  let marks=0;
  function stamp(f,power){
    lines.length=0;
    for(let j=0;j<36;j++){
      const angle=(j+rnd())*2*Math.PI/36;
      const dx=Math.cos(angle),dz=Math.sin(angle)*2.14;
      for(let r=76;r>0;r--){
        const px=Math.floor(76+r*dx),pz=Math.floor(139+r*dz);
        if(px<0||px>=152||pz<0||pz>=288||pixels[(pz*152+px)*4+3]<170)continue;
        crack(px+60,pz+60,Math.atan2(dz*.42,dx),3+Math.floor(rnd()*(power?10:6)),2.5+2.4*rnd());
        break;
      }
    }

    const c=Math.cos(f.yaw),s=Math.sin(f.yaw),x=(f.x+71*s)*scale+W*.5,z=(f.z+71*c)*scale+W*.5;
    const k=Math.ceil(220*scale);
    for(let v=Math.floor(z)-k;v<z+k;v++)for(let u=Math.floor(x)-k;u<x+k;u++){
      const dx=(u+.5-W*.5)/scale-f.x,dz=(v+.5-W*.5)/scale-f.z;
      const px=Math.floor(76+f.side*(dx*c-dz*s)),pz=Math.floor(68+dx*s+dz*c);
      if(px< -60||px>=212||pz< -60||pz>=348||u<0||v<0||u>=W||v>=W)continue;
      const value=px<0||px>=152||pz<0||pz>=288?0:pixels[4*(pz*152+px)+3];
      const i=v*W+u;
      if(!value)continue;
      const next=Math.min(255,Math.floor(value*(power?1:.76)*(.89+.13*rnd())));
      const groundX=(u+.5-W*.5)/scale,groundZ=(v+.5-W*.5)/scale;
      const val=Math.min(255,Math.floor(value*(power?1:.76)*(.89+.13*rnd())*(groundSink[land(groundX,groundZ)]||1)));
      if(val<=surface[i])continue;
      surface[i]=val;
      if(road)dirtyPixel(dx+f.x,dz+f.z);
    }
    excavate();
    // Earlier cracks must sink too when a foot lands over its own trail.
    const cx=f.x+71*s,cz=f.z+71*c;
    for(let j=0;j<cuts.drawRange.count;j++){
      const u=points.getX(j),v=points.getZ(j);
      if(Math.abs(u-cx)<185&&Math.abs(v-cz)<185)points.setY(j,.23-depth(u,v));
    }
    for(const line of lines)fissure(f,...line);
    points.needsUpdate=true;ink.needsUpdate=true;marks++;
  }
  // Wind-swept flame sheets share the same draw call. Smoke is emitted
  // separately into the depth-sorted dust volume pass.
  const capacity=36,sites=[],plane=new T.PlaneGeometry(),geo=new T.InstancedBufferGeometry();
  geo.index=plane.index;geo.attributes={...plane.attributes};geo.instanceCount=0;
  const fire=new T.InstancedBufferAttribute(new Float32Array(capacity*3*4),4);
  geo.setAttribute('fire',fire);
  const noise=new T.DataTexture(Uint8Array.from({length:128*128},()=>rnd()*256),128,128,T.RedFormat);
  noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.minFilter=noise.magFilter=T.LinearFilter;noise.needsUpdate=true;
  const flame=new T.ShaderMaterial({
    uniforms:{flow:{value:noise},time:{value:0}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 fire;
      varying vec3 point;
      void main(){
        point=vec3(uv,fire.w);
        vec4 mv=viewMatrix*vec4(fire.x,3.2,fire.y,1.);
        float vertical=abs(viewMatrix[1].z);
        mv.xy+=vec2((uv.x-.5)*1.33,(uv.y-.13)*mix(1.46,.87,vertical))*fire.z;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform sampler2D flow;
      uniform float time;
      varying vec3 point;
      void main(){
        vec2 p=vec2((point.x-.5)*(1.+.33*sin(point.z)),point.y);
        float t=time*(1.4+.22*sin(point.z));
        vec2 q=vec2(p.x,p.y-t)+point.z;
        float a=texture2D(flow,q*.032).r;
        float n=.62*a+.29*texture2D(flow,q*.083+a*.012).r+.09*texture2D(flow,q*.18).r;
        float x=abs(p.x-(.22+.19*cos(point.z))*p.y*p.y+(a-.5)*.32*p.y);
        float heat=(1.-p.y)*.94-2.2*x+n-.65;
        float body=smoothstep(-.04,.17,heat)*smoothstep(0.,.14,p.y);
        float core=smoothstep(.25,.86,heat);
        float glow=exp(-14.*dot(vec2(p.x,p.y-.19),vec2(p.x,p.y-.19)))*smoothstep(0.,.13,p.y);
        vec3 color=mix(vec3(1.19,.104,.006),vec3(1.78,.79,.15),core);
        gl_FragColor=vec4(color*body+vec3(.42,.082,.008)*glow,1.);
        #include <colorspace_fragment>
      }`
  });
  const flames=new T.Mesh(geo,flame);flames.frustumCulled=false;flames.renderOrder=4;scene.add(flames);
  let explosions=0,quiet=0;
  function step(f,power,hit){
    stamp(f,power);
    const hot=hit.hot.sort((a,b)=>b.size-a.size);
    let count=power?5:2;
    let delayed=power?rnd()<.69:rnd()<.32;
    for(const a of hot){
      if(sites.some(b=>(a.x-b.x)**2+(a.z-b.z)**2<74**2))continue;
      if(sites.length===capacity)sites.shift();
      const kind=Math.floor(rnd()*4);
      sites.push({x:a.x,z:a.z,flash:delayed?.49+rnd()*1.57:0,t:-.16-rnd()*.78,emit:0,phase:rnd()*92,
        kind,lean:.35+1.26*rnd(),life:[12,19,29,8][kind]*(.71+.71*rnd()),
        size:(11+Math.min(13,a.h*.18))*(.65+.63*rnd())});
      delayed=false;
      if(!--count)break;
    }
  }
  function update(dt,x,z,smoke,covered,explode){
    quiet-=dt;
    flame.uniforms.time.value+=dt;
    let n=0;
    for(let i=sites.length-1;i>=0;i--){
      const a=sites[i];a.t+=dt;
      if(a.t>=a.life){sites.splice(i,1);continue}
      if(a.t<0||(a.x-x)**2+(a.z-z)**2>1760**2)continue;
      if(covered(a.x,a.z,9,14))continue;
      if(a.flash&&a.t>a.flash&&quiet<=0){
        a.flash=0;quiet=1.65;explosions++;explode(a.x,a.z,a.size);
      }
      const size=a.size*Math.min(1,a.t*2.6,(a.life-a.t)*.22);
      a.emit-=dt;
      const pulse=Math.sin(a.t*2.7+a.phase)*.16+Math.sin(a.t*5.3+a.phase*4)*.09;
      if(a.emit<=0&&size>3){
        smoke(a.x,a.z,size*(1+pulse),a);
        a.emit=[.24,.136,.32,.21][a.kind]*(.66+.89*rnd());
      }
      const heat=Math.max(.01,[.94,.53,.19,.77][a.kind]+pulse)*Math.min(1,(a.life-a.t)*.14);
      if(heat<.115)continue;
      for(let k=0;k<(a.kind===2?1:a.kind===1?2:3);k++){
        const r=a.phase+2.39*k,spread=k?size*(a.kind===3?.37:.15):0;
        fire.setXYZW(n++,a.x+Math.sin(r)*spread,a.z+Math.cos(r)*spread,
          size*heat*(k?.29:.51)*(.94+.1*Math.sin(a.t*8+r)),r);
      }
    }
    geo.instanceCount=n;fire.needsUpdate=true;
  }
  // 技能爆炸用的圆形弹坑：中心碗状下陷 + 坑沿翻起土唇，写入与脚印同一张地表高度场
  function blast(x,z,radius,power){
    const R=Math.max(6,Math.min(1400,radius||48));
    const k=Math.ceil(R*scale);
    // 预细分整个弹坑包围盒的粗格，避免只标记部分格导致坑沿出现硬断层
    if(road){
      const box=Math.ceil(R*1.15/stepSize)+1;
      const ci=(x*cosGrid-z*sinGrid)/stepSize+divisions/2;
      const cj=(x*sinGrid+z*cosGrid)/stepSize+divisions/2;
      for(let j=Math.floor(cj-box);j<=Math.ceil(cj+box);j++)
        for(let i=Math.floor(ci-box);i<=Math.ceil(ci+box);i++)
          if(i>=0&&j>=0&&i<divisions&&j<divisions)dirty.add(j*divisions+i);
    }
    const cx=x*scale+W*.5, cz=z*scale+W*.5;
    for(let v=Math.floor(cz-k);v<=cz+k;v++)for(let u=Math.floor(cx-k);u<=cx+k;u++){
      if(u<0||v<0||u>=W||v>=W)continue;
      const dx=(u+.5-W*.5)/scale-x, dz=(v+.5-W*.5)/scale-z;
      const d=Math.hypot(dx,dz)/R;
      if(d>=1.12)continue;
      // depth() 把 0.22 映射为向上 4.9m 的唇，把 1.0 映射为向下约 14m 的坑底
      let val;
      if(d<.72)val=255*Math.pow(1-(d/.72)**2,.62)*(power?.98:.8);
      else if(d<1.02)val=56*(1-Math.abs(d-.86)/.2);
      else val=0;
      const next=Math.min(255,Math.floor(val*(.9+.2*rnd())));
      const i=v*W+u;
      if(next<=surface[i])continue;
      surface[i]=next;
      if(road)dirtyPixel((u+.5-W*.5)/scale,(v+.5-W*.5)/scale);
    }
    excavate();ink.needsUpdate=true;marks++;
    return R;
  }
  function reset(){
    land=()=>0;
    if(road){road.geometry.index.array.set(original);road.geometry.index.needsUpdate=true}
    for(const p of patches.values()){scene.remove(p);p.geometry.dispose()}
    patches.clear();
    cuts.setDrawRange(0,0);cursor=0;
    surface.fill(0);ink.needsUpdate=true;sites.length=geo.instanceCount=marks=quiet=explosions=0;
  }
  return {terrain,depth,broken,receive,receiveDepth,step,blast,update,reset,setOrigin:v=>{cityOrigin.value=v;},setBasin,get explosions(){return explosions},get count(){return marks},get fires(){return sites.length}};
}

;
'use strict';
// Bilateral Petite surfaces from the official Humanoit calibration and foot solver.
// Object-space material coordinates follow skin through toe roll and ankle loading.
async function makeGiant(){
  const T=THREE, bytes=Uint8Array.from(atob(petite.limbs),c=>c.charCodeAt(0));
  const bin=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const textures=await Promise.all(petite.maps.map(async (uri,i)=>{
    const tex=await new T.TextureLoader().loadAsync(uri);
    tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.anisotropy=4;
    if(!i)tex.colorSpace=T.SRGBColorSpace;
    return tex;
  }));
  // Bound to undeformed skin in millimetres. Each cell carries low-frequency
  // colour, pore depth, melanin and oil. A second octave breaks tiling.
  const R=512,rgba=new Uint8Array(R*R*4),rnd=randomSeed(20852);
  const cells=new Float32Array(R*R);
  for(let k=0;k<cells.length;k++)cells[k]=rnd()-.5;
  function value(x,y,size){
    x/=size;y/=size;
    const i=Math.floor(x),j=Math.floor(y),N=R/size;
    const u=x-i,v=y-j,s=u*u*(3-2*u),t=v*v*(3-2*v);
    const a=i%N,b=(i+1)%N,c=(j%N)*R,d=((j+1)%N)*R;
    return (cells[a+c]*(1-s)+cells[b+c]*s)*(1-t)+(cells[a+d]*(1-s)+cells[b+d]*s)*t;
  }
  for(let y=0;y<R;y++)for(let x=0;x<R;x++){
    const j=y*R+x,p=j*4;
    const a=value(x,y,64),b=value(x+61,y,32),c=value(x,y,8),d=value(x,y+94,4);
    rgba[p]=128+103*a+79*b+47*c+20*d;
    rgba[p+1]=128+45*c+58*d+86*cells[j];
    rgba[p+3]=128+83*b+96*c+62*cells[j];
  }
  for(let k=0;k<4180;k++){
    const x=rnd()*R,y=rnd()*R,r=.82+rnd()**3*2.74,stain=30+167*rnd()**3;
    for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
      const u=Math.floor(x)+i,v=Math.floor(y)+j,p=4*((u&511)+R*(v&511));
      const f=((u-x)**2+(v-y)**2)/(r*r),weight=Math.exp(-f);
      rgba[p+1]=Math.max(0,Math.min(255,rgba[p+1]+38*Math.exp(-1.8*(f-1.25)**2)-79*weight));
      rgba[p+2]=Math.min(255,rgba[p+2]+stain*weight);
    }
  }
  const pores=new T.DataTexture(rgba,R,R,T.RGBAFormat);
  pores.wrapS=pores.wrapT=T.RepeatWrapping;pores.generateMipmaps=true;
  pores.minFilter=T.LinearMipmapLinearFilter;pores.magFilter=T.LinearFilter;pores.needsUpdate=true;
  let offset=0,legIndex=0;
  function geometry(){
    const [count,nix]=new Uint32Array(bin,offset,2);offset+=8;
    const values=new Float32Array(bin,offset,count*14);offset+=values.byteLength;
    const g=new T.BufferGeometry();
    for(const [name,start,n] of [['position',0,3],['pressDelta',3,3],['finish',6,4],['loadMap',10,1],['chart',11,3]]){
      const v=new Float32Array(count*n);
      for(let i=0;i<count;i++)for(let j=0;j<n;j++)v[i*n+j]=values[14*i+j+start];
      g.setAttribute(name,new T.BufferAttribute(v,n));
    }
    g.setIndex(new T.BufferAttribute(new Uint32Array(bin,offset,nix),1));offset+=nix*4;
    const baked=typeof skinLighting==='undefined'?null:skinLighting[legIndex++];
    const fill=baked?Uint8Array.from(atob(baked),c=>c.charCodeAt(0)):Uint8Array.from({length:count*2},(_,i)=>i%2?0:255);
    if(fill.length!==count*2)throw Error('Rebuild skin light for this rig');
    g.setAttribute('lightField',new T.BufferAttribute(fill,2,true));
    g.computeVertexNormals();return g;
  }
  const deform=`
    uniform vec4 pose;
    uniform vec2 kneeShift;
    uniform float loading;
    attribute vec3 pressDelta;
    attribute float loadMap;
    attribute vec4 finish;
    attribute vec3 chart;
    attribute vec2 lightField;
    varying vec3 localP,localN,instep;
    varying vec4 fields;
    varying float plantar,pressure;
    varying vec3 tissue;
    mat2 roll(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 bend(vec3 p,bool vector){
      float b=smoothstep(357.,478.,position.y),k=vector?0.:1.;
      float toe=smoothstep(120.,168.,position.z+.29*position.x);
      vec2 joint=vec2(-63.,139.-.29*position.x)*k;
      p.yz=roll(-pose.y*toe)*(p.yz-joint)+joint;
      // Interpolate the ankle's centreline tangent through the bend.
      float h=position.y-.18*position.z;
      float u=clamp(.5+h/106.,0.,1.),a=u*u*(3.-2.*u);
      float lead=106.*u*u*u*(1.-u*.5)+max(0.,h-53.);
      vec2 axis=vec2(1.,0.);
      p.yz=roll(mix(pose.x,pose.z,a))*(p.yz-k*axis*h)+
          k*(roll(pose.x)*axis*(h-lead)+roll(pose.z)*axis*lead);
      vec2 knee=roll(pose.z)*vec2(412.*k,0.);
      p.yz=roll((pose.w-pose.z)*b)*(p.yz-knee)+knee;
      p.x*=1.+.027*loading*exp(-pow(abs(position.y-254.)/93.,2.));
      p.xz+=kneeShift*k*smoothstep(90.,301.,position.y);
      return p;
    }`;
  const skin=`
    uniform float skinAlpha,residue;
    uniform sampler2D porcelain,relief,matte,vessels,pores;
    varying vec3 localP,localN,instep;
    varying vec4 fields;
    varying float plantar,pressure;
    varying vec3 tissue;
    vec3 onSkin(sampler2D layer,vec3 p,vec3 n){
      vec3 w=pow(abs(n),vec3(3.));
      w/=max(.001,dot(w,vec3(1.)));
      return texture2D(layer,p.zy).rgb*w.x+texture2D(layer,p.xz).rgb*w.y+texture2D(layer,p.xy).rgb*w.z;
    }
    float bell(float x){return exp(-x*x);}
  `;
  // Fit transverse strips to both the relaxed and loaded surface. Each
  // strip supplies its own sole height and width to the rotated wall test.
  function soleBounds(g,side){
    const bins=new Map(),p=g.attributes.position.array,d=g.attributes.pressDelta.array;
    for(let i=0;i<p.length;i+=3){
      if(p[i+1]>-21)continue;
      for(const f of [0,1]){
        const x=side*(p[i]+f*d[i]),z=p[i+2]+f*d[i+2],y=p[i+1]+f*d[i+1];
        const k=Math.floor(z/8);
        if(!bins.has(k))bins.set(k,{lo:x,hi:x,z:k*8+4,bottom:y});
        const q=bins.get(k);
        q.lo=Math.min(x,q.lo);q.hi=Math.max(x,q.hi);q.bottom=Math.min(y,q.bottom);
      }
    }
    const strips=Array.from(bins.values()).sort((a,b)=>a.z-b.z);
    return {strips,set(x,z,yaw,lift,pitch){
      this.x=x;this.z=z;this.c=Math.cos(yaw);this.s=Math.sin(yaw);
      const cp=Math.cos(pitch),sp=Math.sin(pitch);
      this.min=1e6;
      for(const b of strips){
        b.offset=.5*(b.lo+b.hi);b.width=.5*(b.hi-b.lo)+2.4;
        b.along=b.z*cp+(b.bottom+11)*sp;
        b.span=5.8+13*Math.abs(sp);
        b.floor=Math.max(.8,77.6+lift+b.bottom*cp-b.z*sp-5*Math.abs(sp));
        this.min=Math.min(this.min,b.floor);
      }
    }};
  }
  function limb(side,g){
    const bounds=soleBounds(g,side),kneeShift=new T.Vector2();
    const root=new T.Group(),pose=new T.Vector4(),loading={value:1};
    const mat=new T.MeshStandardMaterial({roughness:.51});
    const residue={value:0};
    const ring=[],pos=g.attributes.position;
    for(let i=0;i<pos.count;i++){
      if(pos.getY(i)>130&&pos.getY(i)<345)ring.push(new T.Vector3().fromBufferAttribute(pos,i));
    }
    // The shin between the anklet and knee uses a rigid sagittal rotation
    // plus the solver's lateral correction. Match the skin shader exactly.
    function locate(p,out){
      const c=Math.cos(pose.z),s=Math.sin(pose.z);
      const bend=T.MathUtils.smoothstep(p.y,90,301);
      const x=side*(p.x*(1+.027*loading.value*Math.exp(-(((p.y-254)/93)**2)))+kneeShift.x*bend);
      const z=p.z*c+p.y*s+kneeShift.y*bend;
      return out.set(bounds.x+x*bounds.c+z*bounds.s,root.position.y+p.y*c-p.z*s,bounds.z+z*bounds.c-x*bounds.s);
    }
    function surface(at,band){
      const point=new T.Vector3();
      let score=Infinity,pick;
      for(const p of ring){
        if(Math.abs(p.y-band)>13)continue;
        const d=locate(p,point).distanceToSquared(at)+8*(p.y-band)**2;
        if(d<score){score=d;pick=p}
      }
      return pick||ring[0];
    }
    // Dose is per footfall, independent of frame time, and approaches saturation.
    function dust(amount){
      residue.value=amount>0?1-(1-residue.value)*Math.exp(-amount):0;
    }
    const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
    for(const m of [mat,depth])m.onBeforeCompile=s=>{
      s.uniforms.pose={value:pose};s.uniforms.kneeShift={value:kneeShift};s.uniforms.loading=loading;
      s.vertexShader=deform+'\n'+s.vertexShader.replace('#include <begin_vertex>',`
        tissue=vec3(lightField,loading);pressure=loadMap;
        instep=chart;localP=position;localN=normal;fields=finish;plantar=loading*loadMap;
        vec3 transformed=bend(position+pressDelta*loading,false);`)
        .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(bend(normal,true));');
      if(m===depth)return;
      s.uniforms.residue=residue;
      s.uniforms.pores={value:pores};s.uniforms.vessels={value:vessels};
      s.uniforms.skinAlpha={value:window.useSkinPass ? .37 : 1};
      for(const [i,k] of ['porcelain','relief','matte'].entries())s.uniforms[k]={value:textures[i]};
      s.fragmentShader=skin+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
        vec3 n=normalize(localN),p=localP;
        vec3 base=onSkin(porcelain,p*.00375,n);
        vec3 fine=onSkin(porcelain,p*.014+vec3(.15,.86,.14),n);
        // Project tangent normals into the rest surface before the bent limb is lit.
        vec3 weights=pow(abs(n),vec3(4.));
        weights/=max(.001,dot(weights,vec3(1.)));
        vec3 qSkin=p*.0066;
        vec2 mx=texture2D(relief,qSkin.zy).rg-.5;
        vec2 my=texture2D(relief,qSkin.xz).rg-.5;
        vec2 mz=texture2D(relief,qSkin.xy).rg-.5;
        vec3 slopes=vec3(0.,mx.y,mx.x)*weights.x+vec3(my.x,0.,my.y)*weights.y+vec3(mz,0.)*weights.z;
        float oil=onSkin(matte,p*.0045,n).g;
        vec3 detail=onSkin(pores,p*.0093,n);
        vec3 mottling=onSkin(pores,p.zxy*.0037+vec3(.59,.24,.48),n.zxy);
        float textureTone=detail.x-.5+.69*(mottling.x-.5);
        float warm=fields.y*.78+.12*bell((p.y-395.)/53.)+.23*bell((p.y+11.)/34.)+
                   .22*smoothstep(125.,199.,p.z)+.12*bell((p.z+30.)/21.)*bell((p.y+47.)/24.);
        float sole=smoothstep(30.,72.,-p.y)*smoothstep(-.6,.7,-n.y);
        float nail=smoothstep(.24,.67,fields.w);
        float vein=texture2D(vessels,instep.xy).r*instep.z;
        float skyAccess=clamp(tissue.x,.03,1.);
        float thin=tissue.y;
        // Adapt foot/fusion v13's sRGB skin palette to the Petite rest pose.
        // Its sole faces -Y and its long axis is +Z. Do not reuse Joy UVs.
        float tip=smoothstep(149.,196.,p.z+.42*p.x);
        float ankle=bell((p.y+6.)/23.)*bell((p.z+10.)/25.)*smoothstep(13.,32.,abs(p.x));
        float heel=bell((p.z+18.)/31.)*smoothstep(25.,64.,-p.y);
        float ball=bell((p.z+.23*p.x-129.)/32.);
        float arch=bell((p.z-59.)/43.)*bell((p.x+12.)/26.);
        float knuckles=bell((p.z+.32*p.x-144.)/9.)*(.48+.39*cos(.36*p.x))*smoothstep(.1,.7,n.y);
        float knee=bell((p.y-401.)/43.)*smoothstep(3.,34.,p.z);
        vec3 tint=(pow(max(base,vec3(.01)),vec3(.45455))-vec3(.922,.742,.664))*vec3(.57,.72,.73);
        vec3 grain=vec3(.38,.91,.69)*(.073*textureTone+.044*(detail.y-.5));
        vec3 skin=vec3(.925,.843,.82)+clamp(tint,-.105,.065)*.79+grain;
        float blush=.49*tip+.36*knuckles+.52*ankle+.27*heel+.22*warm;
        skin+=vec3(.014,-.119,-.108)*blush;
        skin-=vec3(.018,.062,.054)*knee;
        float pad=clamp(.96*heel+.96*tip+.91*ball,0.,1.25);
        vec3 soleTone=vec3(.922,.806,.751)+tint*.19+grain;
        soleTone+=vec3(.012,-.088,-.063)*pad+vec3(.004,.019,.033)*arch;
        skin=mix(skin,soleTone,sole);
        skin+=vec3(.016,-.021,-.017)*thin+vec3(.051,.04,.029)*plantar;
        skin+=vec3(-.099,.012,.038)*vein+vec3(.037,.026,.017)*fields.z;
        skin-=vec3(.044,.057,.047)*(detail.z+.55*mottling.z);
        skin+=clamp(fine-base,-.085,.085)*.34;
        skin=mix(skin,vec3(.946,.772,.728),nail);
        // Dry cement and asphalt fines in rest space. Wide stains follow the
        // load field and a broken strip rolls up over the sides of each pad.
        float dirt=0.;
        if(p.y < -27.){
          vec3 deposit=onSkin(pores,p*.00192+vec3(.14,.57,.76),n);
          vec3 grit=onSkin(pores,p.yzx*.021+vec3(.73,.23,.42),n.yzx);
          float patches=(deposit.r-.5)*1.46+(detail.r-.5)*.87+(grit.r-.5)*.53;
          float depth=-p.y+12.*patches+2.4*(grit.g-.5);
          float below=smoothstep(.06,.84,-n.y);
          float rim=smoothstep(67.-17.*residue,77.-9.*residue,depth)*(1.-smoothstep(.12,.67,n.y));
          float loadZone=clamp(.5*pressure+.54*pad+.18-.22*arch,0.,1.);
          float stain=max(rim*(.66+.28*residue)*(1.-.42*arch*below),below*loadZone*smoothstep(38.,68.,depth));
          float grains=clamp(1.02*grit.b+.52*detail.b+.34*(.5-detail.g),0.,1.);
          float coverage=clamp(.65+.98*patches+.78*grains,.14,1.);
          dirt=(.09+.91*residue)*stain*coverage*(1.-nail);
          vec3 cement=vec3(.415,.383,.335)+.17*(mottling.r-.5)+.21*(grit.g-.5)-.16*grains;
          skin=mix(skin,cement,dirt);
        }
        vec3 dermis=pow(max(skin,vec3(.08)),vec3(2.2));
        diffuseColor.rgb=dermis*clamp(1.-fields.x*.55,.4,1.);
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(.565+.52*(oil-.52)+.054*sole-.036*knuckles-.023*tip+.12*(detail.y-.5)+.08*textureTone,.425,.76)-.215*nail;
        roughnessFactor=mix(roughnessFactor,.93,dirt);
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 micro=vec2(dot(slopes,dFdx(p)),dot(slopes,dFdy(p)))*.39;
        vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
        vec3 rx=cross(dy,normal),ry=cross(normal,dx);
        float det=dot(dx,rx);
        float h=.86*vein+.52*fields.z+.097*(detail.y-.5)-.033*detail.z+.068*(mottling.y-.5)+.024*dirt;
        vec3 ridge=((dFdx(h)-micro.x)*rx+(dFdy(h)-micro.y)*ry)*sign(det)/max(.001,abs(det));
        normal=normalize(normal-ridge);
      `).replace('#include <opaque_fragment>',`
        float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 nw=normalize(normal*mat3(viewMatrix));
        vec3 key=normalize(vec3(.56,1.13,-1.04));
        float wrap=dot(nw,key);
        float towardSun=max(0.,dot(normalize(vViewPosition),-mat3(viewMatrix)*key));
        float graz=pow(1.-facing,2.6);
        float terminator=bell((wrap+.16)*2.32);
        float footShade=1.-tissue.z*.31*(1.-smoothstep(-82.,-41.,p.y));
        vec3 fillDir=normalize(vec3(-.93,.68,.47));
        float openSky=clamp(dot(nw,fillDir)*.85+.15,0.,1.);
        float back=pow(max(dot(nw,normalize(vec3(-.53,.35,-.83))),0.),2.65);
        // Soft sky and broad side light, with the directional shadow still
        // supplied by Three's sun. Warmth is confined to short paths.
        vec3 room=vec3(.040,.029,.022)+vec3(.079,.058,.057)*openSky;
        room+=vec3(.19,.134,.081)*back+vec3(.077,.044,.038)*max(0.,-nw.y);
        vec3 soft=vec3(.091,.038,.020)*terminator*(.61+.39*graz);
        soft+=vec3(.155,.077,.039)*pow(vec3(max(.001,thin)),vec3(1.15,2.3,3.5))*
             (.17+.83*clamp(-wrap+.23,0.,1.))*(.34+.76*tip+.16*sole);
        soft+=vec3(.129,.054,.027)*(1.-facing)*smoothstep(-.05,.43,-wrap)*(.16+.46*tip+.14*sole);
        vec3 edge=vec3(1.,.815,.73)*graz*(.032+.49*towardSun)*smoothstep(-.57,.09,wrap);
        // Share the daylight and blue fill used on the buildings. Preserve the
        // sunlit edge while letting shadowed skin sit in the street exposure.
        outgoingLight-=.21*reflectedLight.indirectDiffuse;
        outgoingLight=outgoingLight*vec3(1.,.96,.937)+room*diffuseColor.rgb+
          (soft+edge)*(1.-.78*dirt);
        outgoingLight*=pow(vec3(.245+.755*skyAccess),vec3(.83,1.11,1.19))*footShade;
        outgoingLight*=1.+vec3(.048,.074,.068)*textureTone;
        // Highlight compression for the bright porcelain base.
        vec3 hot=max(vec3(0.),outgoingLight-.695);
        outgoingLight=min(outgoingLight,vec3(.695))+.36*(1.-exp(-hot/.36));
        #include <opaque_fragment>
        gl_FragColor.a=skinAlpha;
      `);
    };
    const mesh=new T.Mesh(g,mat);
    mesh.customDepthMaterial=depth;mesh.frustumCulled=false;
    mesh.castShadow=mesh.receiveShadow=true;
    root.add(mesh); root.scale.x=side;
    const chain=new T.Group();
    if(side>0){
      // Intersect the calibrated surface with a slightly sloping plane in
      // the rigid part of the shin. The ring and this slice share one pose.
      const skinPos=g.attributes.position,index=g.index.array;
      const cross=[],a=new T.Vector3(),b=new T.Vector3();
      const signed=v=>v.y+.144*v.x+.052*v.z-66;
      for(let i=0;i<index.length;i+=3){
        for(let j=0;j<3;j++){
          a.fromBufferAttribute(skinPos,index[i+j]);b.fromBufferAttribute(skinPos,index[i+(j+1)%3]);
          const l=signed(a),r=signed(b);
          if(l<0&&r>=0)cross.push(a.clone().lerp(b,l/(l-r)));
        }
      }
      const center=new T.Box3().setFromPoints(cross).getCenter(new T.Vector3());
      const theta=p=>Math.atan2(p.z-center.z,p.x-center.x);
      cross.sort((a,b)=>theta(a)-theta(b));
      const guide=new T.CatmullRomCurve3(cross,true);
      const edge=guide.getSpacedPoints(104);edge.pop();
      const track=edge.map((p,i)=>{
        const n=edge.length;
        const tangent=edge[(i+1)%n].clone().sub(edge[(i+n-1)%n]);
        return p.clone().addScaledVector(new T.Vector3(tangent.z,0,-tangent.x).normalize(),2.22);
      });
      const loop=new T.CatmullRomCurve3(track,true);
      const silver=new T.MeshStandardMaterial({color:0xfde7c7,metalness:.29,roughness:.29,emissive:0x45372c});
      const thread=new T.Mesh(new T.TubeGeometry(loop,144,.29,6,true),silver);
      const beads=new T.InstancedMesh(new T.SphereGeometry(.78,10,6),silver,126);
      for(let i=0;i<126;i++){
        const r=i%14===0?1.78:1;
        beads.setMatrixAt(i,new T.Matrix4().makeScale(r,r,r).setPosition(loop.getPointAt(i/126)));
      }
      chain.add(beads,thread);root.add(chain);
    }
    function set(x,z,yaw,lift,pitch,toe,shin,thigh){
      bounds.set(x,z,yaw,lift,pitch);bounds.pitch=pitch;bounds.lift=lift;bounds.shin=shin;
      loading.value=1-T.MathUtils.smoothstep(lift,1,22);
      root.position.set(x,79.4+lift,z);root.rotation.y=yaw;
      pose.set(pitch,toe,shin,thigh);
      chain.rotation.x=shin;
    }
    return {root,set,side,dust,bounds,surface,locate,guide:(x,z)=>kneeShift.set(x,z)};
  }
  const left=geometry(),right=geometry();
  const vessels=new T.DataTexture(new Uint8Array(bin,offset,65536),256,256,T.RedFormat);
  vessels.generateMipmaps=true;vessels.minFilter=T.LinearMipmapLinearFilter;vessels.magFilter=T.LinearFilter;
  vessels.needsUpdate=true;
  return [limb(-1,right),limb(1,left)];
}

;
'use strict';
// Merge the Tokyo mesher's original walls and roof planes by neighbourhood.
// Visibility is changed with an index range, never an object per building.
function coverageMaterial(base,inside=false){
  const mat=base.clone(),key=base.customProgramCacheKey?base.customProgramCacheKey():'';
  mat.customProgramCacheKey=()=>key+'-coverage-'+inside;
  mat.onBeforeCompile=(s,r)=>{
    base.onBeforeCompile(s,r);
    s.vertexShader='attribute float lodMix; varying float shellWeight;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      shellWeight=lodMix;
      #include <begin_vertex>`);
    const anchor=base.isMeshDepthMaterial?'#include <clipping_planes_fragment>':'#include <opaque_fragment>';
    s.fragmentShader='varying float shellWeight;\n'+s.fragmentShader.replace(anchor,`
      ${anchor}
      if(shellWeight>0. && shellWeight<1.){
        vec2 pixel=floor(gl_FragCoord.xy);
        float cutoff=fract(52.982*fract(dot(pixel,vec2(.06711056,.00583715))));
        if(cutoff ${inside?'>=':'<'} shellWeight)discard;
      }`);
  };
  return mat;
}
async function tokyoDetail(wall,angle){
  const shellData=window.__DISTRICT_ASSETS__&&window.__DISTRICT_ASSETS__[window.__CITY_ID__];
  const rawShells=shellData&&shellData.tokyoShells||(typeof tokyoShells!=='undefined'?tokyoShells:null);
  if(!rawShells)return null;
  const T=THREE,ca=Math.cos(angle),sa=Math.sin(angle);
  const bytes=Uint8Array.from(atob(rawShells),c=>c.charCodeAt(0));
  const data=new Int16Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const starts=new Uint32Array(window.__CITY__.cells.length);
  for(let i=0;i<data.length;){starts[data[i]]=i+1;i+=2+data[i+1]*7}
  const material=new T.MeshLambertMaterial({vertexColors:true,map:wall.map});
  const shellPaint=coverageMaterial(material,true);
  const shellDepth=coverageMaterial(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),true);
  material.onBeforeCompile=s=>{
    s.vertexShader='attribute vec4 bays; varying vec4 facade;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      facade=bays*vec4(.0009765625,.0009765625,1.,.0009765625);
      #include <begin_vertex>`);
    s.fragmentShader='varying vec4 facade;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      float glassMask=0.;
      vec2 addr=facade.xy;
      if(facade.z<7.5){
        vec2 texel=vec2(addr.x,1.-(facade.z+mix(.014,.986,fract(1.-addr.y)))*.125);
        vec4 paint=textureGrad(map,texel,dFdx(addr)*vec2(1.,.125),dFdy(addr)*vec2(1.,.125));
        if(facade.z<6.5){
          glassMask=(1.-smoothstep(.12,.31,paint.r))*smoothstep(.008,.052,paint.b-paint.r);
          // Recessed panes and a narrow shadow directly under each lintel.
          float reveal=smoothstep(.61,.96,fract(addr.y*8.))*(1.-smoothstep(.16,.69,fwidth(addr.y*8.)));
          paint.rgb*=1.-.46*reveal*glassMask;
          paint.rgb*=.58+.56*smoothstep(0.,.74,facade.w);
        }
        diffuseColor.rgb*=paint.rgb*1.44;
      }
    `).replace('#include <opaque_fragment>',`
      if(glassMask>.01){
        vec3 eye=normalize(vViewPosition);
        vec3 sky=reflect(-eye,normal)*mat3(viewMatrix);
        float building=fract(sin(floor(58.*sky.x+37.*sky.z)*5.376)*1752.);
        float clear=smoothstep(-.06,.14,sky.y+.08*facade.w-.18*building);
        float glint=pow(max(0.,dot(sky,normalize(vec3(.56,1.13,-1.04)))),96.);
        outgoingLight+=glassMask*(vec3(.60,.79,1.)*(.027+.195*clear)+vec3(1.,.89,.75)*.66*glint);
      }
      #include <opaque_fragment>`);
  };
  function visibility(o,visible){
    const patch=o.patch;if(!patch)return;
    const {index,start,end}=patch;
    if(visible)for(let i=start;i<end;i++)index.array[i]=i;
    else index.array.fill(start,start,end);
    index.addUpdateRange(start,end-start);index.needsUpdate=true;
  }
  function prepare(b,scene){
    const items=[];let n=0;
    for(const o of b.list){
      if(o.tree||o.tower)continue;
      const source=o.source||o,offset=starts[source.slot];
      if(!offset)continue;
      items.push(o);n+=data[offset];
    }
    b.shellItems=items;
    if(!n)return;
    const p=new Int16Array(3*n),colors=new Uint8Array(3*n),info=new Int16Array(4*n);
    const ids=n<=65535?new Uint16Array(n):new Uint32Array(n);
    const meshGeo=new T.BufferGeometry();
    const index=new T.BufferAttribute(ids,1).setUsage(T.DynamicDrawUsage);
    let v=0;
    for(const o of items){
      const source=o.source||o,at=starts[source.slot],count=data[at];
      const sx=source.flipX,sz=source.flipZ;
      const building=window.__CITY__.cells[source.slot],c=Math.cos(building[4]*.001),s=Math.sin(building[4]*.001);
      const pattern=source.slot%2;
      const category=[3,pattern?0:6,1,2,5,4];
      const first=v;
      for(let j=0;j<count;j++,v++){
        const t=at+1+7*(sx===sz?j:j+2-2*(j%3));
        const x=.00875*data[t],z=.00875*data[t+1],y=data[t+2]/16000;
        const kind=data[t+4]>>3,cat=data[t+4]&7;
        p[3*v]=Math.round((o.x-b.x+ca*x*sx+sa*z*sz)*80);
        p[3*v+1]=Math.round(80*y*o.h);
        p[3*v+2]=Math.round((o.z-b.z+ca*z*sz-sa*x*sx)*80);
        ids[v]=first;
        info[4*v]=Math.round(1024*(kind===1?.5+(x*c-z*s)/(.875*building[2]):data[t+3]/2048));
        info[4*v+1]=Math.round(1024*(kind===1?.5+(x*s+z*c)/(.875*building[3]):y*Math.max(1,Math.round(o.h/3.34))/8));
        info[4*v+2]=kind===0?category[cat]:kind===1?7:8;info[4*v+3]=Math.round(1024*y);
        const rgb=data[t+5];
        colors[v*3]=rgb&255;colors[v*3+1]=(rgb>>8)&255;colors[v*3+2]=data[t+6];
      }
      o.patch={start:first,end:v,index,weight,live:false,mix:0,jitter:Math.abs(Math.sin(o.x*7.56+o.z*2.41))*57};
    }
    meshGeo.setIndex(index);
    meshGeo.setAttribute('position',new T.BufferAttribute(p,3));
    const weight=new T.BufferAttribute(new Uint8Array(n),1,true).setUsage(T.DynamicDrawUsage);weight.array.fill(255);
    meshGeo.setAttribute('lodMix',weight);
    meshGeo.setAttribute('color',new T.BufferAttribute(colors,3,true));
    meshGeo.setAttribute('bays',new T.BufferAttribute(info,4));
    // Each three consecutive vertices form a flat facet. Quantise normals
    // to signed bytes rather than retaining float normals per vertex.
    const normal=new Int8Array(n*3);
    for(let i=0;i<p.length;i+=9){
      const x=p[i+3]-p[i],y=p[i+4]-p[i+1],z=p[i+5]-p[i+2];
      const a=p[i+6]-p[i],b=p[i+7]-p[i+1],c=p[i+8]-p[i+2];
      const nx=y*c-z*b,ny=z*a-x*c,nz=x*b-y*a;
      const scale=127/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
      for(let j=i;j<i+9;j+=3){
        normal[j]=Math.round(nx*scale);normal[j+1]=Math.round(ny*scale);normal[j+2]=Math.round(nz*scale);
      }
    }
    meshGeo.setAttribute('normal',new T.BufferAttribute(normal,3,true));
    meshGeo.computeBoundingSphere();
    const mesh=b.shell=new T.Mesh(meshGeo,shellPaint);mesh.customDepthMaterial=shellDepth;
    mesh.position.set(b.x,0,b.z);mesh.scale.setScalar(1/80);
    mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);
    mesh.visible=false;
  }
  // The two representations never occupy the same pixels. Neighbourhood
  // allocation and per-building display use different, nested thresholds.
  function blend(o,mix){
    const p=o.patch,value=mix===0||mix===1?mix*255:Math.min(254,Math.max(1,Math.round(mix*255)));
    p.mix=mix;
    if(mix>0){p.weight.array.fill(value,p.start,p.end);p.weight.addUpdateRange(p.start,p.end-p.start);p.weight.needsUpdate=true;}
    const write=a=>{
      const weights=a.batch&&a.batch.geometry.attributes.lodMix;
      if(weights){weights.array[a.id]=value;weights.addUpdateRange(a.id,1);weights.needsUpdate=true;}
    };
    write(o);
    if(o.parts){const {group,first,end}=o.parts,weights=group.mesh.geometry.attributes.lodMix;
      if(weights){weights.array.fill(value,first,end);weights.addUpdateRange(first,end-first);weights.needsUpdate=true;}}
  }
  function resolve(b,x,z,range,toggle,hold,step=1){
    if(!b.shell)return false;
    if(!b.blending&&(b.lastX-x)**2+(b.lastZ-z)**2<4)return false;
    b.lastX=x;b.lastZ=z;
    const sector=Math.hypot(b.x-x,b.z-z);
    let any=false;b.blending=false;
    for(const o of b.shellItems){
      const p=o.patch;
      if(o.dead||o.bands)continue;
      const distance=.51*sector+.49*Math.hypot(o.x-x,o.z-z);
      let visible=distance<range-167-p.jitter+(p.live?114:0);
      // Hold large foreground silhouettes until they leave view. Never hold
      // a whole tile at eviction. Spread its last few changes across the margin.
      if(visible!==p.live&&sector<range+120-p.jitter&&hold(o))visible=p.live;
      p.live=visible;
      if(p.mix!==Number(visible)){
        const next=visible?Math.min(1,p.mix+step):Math.max(0,p.mix-step);
        if(!p.mix)visibility(o,true);
        if(p.mix===1)toggle(o,true);
        blend(o,next);
        if(next===1)toggle(o,false);
        else if(next===0)visibility(o,false);
        else b.blending=true;
      }
      if(p.mix>0)any=true;
    }
    b.shell.visible=any;
    return b.blending;
  }
  function release(b,scene,toggle){
    if(b.shell){scene.remove(b.shell);b.shell.geometry.dispose();b.shell=null}
    for(const o of b.shellItems||[]){
      if(o.patch&&o.patch.mix){blend(o,0);if(!o.dead&&!o.bands)toggle(o,true)}
      if(o.patch)o.patch=null;
    }
    b.shellItems=null;b.lastX=b.lastZ=NaN;
  }
  function release(b,scene,toggle){
    if(b.shell){scene.remove(b.shell);b.shell.geometry.dispose();b.shell=null}
    for(const o of b.shellItems){
      if(o.patch.live&&!o.dead&&!o.bands)toggle(o,true);o.patch=null;
    }
    b.shellItems=null;b.lastX=b.lastZ=NaN;
  }
  return {prepare,release,visibility,resolve,blend,offsets:starts,vertices:data};
}

;
'use strict';
const CityBounds={limit:2240,span:1344};
// Return the lowest patch intersecting a wall. Test the two sole axes
// and both rotated building axes, including a narrow facade clearance.
function contactHeight(sole,a,side,forward,reach=0){
  if(!sole||a.tree||a.h+(reach?85:1)<sole.min)return Infinity;
  const radius=.51*(a.w+a.l)+2+reach;
  if(Math.abs(side)>60+radius||forward< -114-radius||forward>218+radius)return Infinity;
  const ca=Math.cos(a.yaw),sa=Math.sin(a.yaw);
  const c=ca*sole.c+sa*sole.s,s=sa*sole.c-ca*sole.s,C=Math.abs(c),S=Math.abs(s);
  const w=a.w*.5+1,l=a.l*.5+1,dx=w*C+l*S+reach,dz=w*S+l*C+reach;
  let h=Infinity;
  for(const b of sole.strips){
    if(b.floor>=h)continue;
    const u=forward-b.along;
    if(Math.abs(u)>dz+b.span)continue;
    const v=side-b.offset;
    if(Math.abs(v)>dx+b.width)continue;
    if(Math.abs(c*v-s*u)>w+reach+C*b.width+S*b.span)continue;
    if(Math.abs(s*v+c*u)>l+reach+S*b.width+C*b.span)continue;
    h=b.floor;
  }
  return h;
}
// City coordinates are rotated relative to the walking axes so streets recede diagonally.
async function buildCity(view){
  const T=THREE, scene=view.scene, rng=randomSeed(19850321);
  const angle=.16, C=Math.cos(angle),S=Math.sin(angle), X=(x,z)=>C*x+S*z,Z=(x,z)=>C*z-S*x;
  const pick=arr=>arr[Math.floor(rng()*arr.length)];
  const unit=.875,span=CityBounds.span;
  const assets=window.__DISTRICT_ASSETS__&&window.__DISTRICT_ASSETS__[window.__CITY_ID__];
  const inflate=b=>new Response(new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const [asphalt,maskBytes,zoneBytes]=await Promise.all([
    new T.TextureLoader().loadAsync(window.__CITY__.map),
    assets&&assets.packedGround?inflate(assets.packedGround):null,
    assets&&assets.terrainMask?inflate(assets.terrainMask):null
  ]);
  asphalt.colorSpace=T.SRGBColorSpace;asphalt.anisotropy=16;  // v58：4096² GIS 底图高空抗闪烁
  asphalt.wrapS=asphalt.wrapT=T.MirroredRepeatWrapping;
  asphalt.repeat.set(13,13);asphalt.offset.set(-6,-6);
  const landMask=maskBytes?new Uint8Array(maskBytes):null;
  const zones=zoneBytes?new Uint8Array(zoneBytes):null;
  function texel(q){const p=q/span+.5,u=p-Math.floor(p*.5)*2;return Math.min(511,Math.floor((1-Math.abs(1-u))*512))}
  const softGround=landMask?(x,z)=>{const bit=texel(x*C-z*S)+512*texel(z*C+x*S);return (landMask[bit>>3]&(1<<(bit&7)))!==0}:null;
  const surfaceAt=zones?(x,z)=>zones[texel(x*C-z*S)+512*texel(z*C+x*S)]:undefined;
  const ground=new T.Mesh(new T.PlaneGeometry(span*13,span*13,78,78),new T.MeshLambertMaterial({map:asphalt}));
  ground.rotation.order='YXZ';ground.rotation.set(-Math.PI/2,angle,0);ground.receiveShadow=true;scene.add(ground);view.aftermath?.terrain(ground,softGround,surfaceAt);
  const wall=facades(),flat=new T.MeshLambertMaterial(),treeGeo=new T.BufferGeometry();
  for(const material of [wall,flat,ground.material])view.aftermath?.receive(material);
  const detail=typeof tokyoDetail==='function'?await tokyoDetail(wall,angle):null;
  window.__CITY_DETAIL__=detail;
  const lodMaterials=new Map();
  const lodDepth=detail?coverageMaterial(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})):null;
  if(lodDepth)view.aftermath?.receiveDepth(lodDepth);
  const highRadius=matchMedia('(pointer:coarse)').matches?465:700;
  const cube=new T.BoxGeometry(),m=new T.Matrix4(),d=new T.Object3D();
  const homes=[0xb4b8ba,0xf2eee3,0xd2c8b7,0xb4ada6,0xe4dcd2,0xeae4d6,0xbbbcc1,0xabb1b0,0xc9c7c4,0xd5cecc,0x8c9496,0xcbd0d4,0xe2e3e6,0xaaa198,0xe7d5c3,0xcbc5bc];
  const roofs=[0xb2aca7,0xc0beb4,0x9ca3ac,0x787c86,0xd7d0c7,0xb1b0ac];
  const greens=[0x506e40,0x55734c,0x89955a,0x405c40,0x415639,0x4d6748,0x65794e,0x67824b];
  // v58：四叶球树冠（4 枚 Icosahedron 叶簇 + 高频叶缘起伏），替换旧单球噪声树
  const leafSeed=randomSeed(46),leafColor=[],xyz=[],nv=[],uv=[],up=new T.Vector3(0,1,0),tv=new T.Vector3();
  const bud=new T.IcosahedronGeometry(1,0);
  for(const [dx,dy,dz,w,h,l,yaw] of [[.05,.19,-.045,.36,.374,.33,.13],
      [-.238,-.064,.04,.349,.318,.328,1.36],[.14,-.154,-.208,.332,.307,.299,2.09],
      [.176,-.09,.23,.31,.294,.352,3.66]]){
    const {position:p,uv:t}=bud.attributes;
    for(let i=0;i<p.count;i++){
      tv.fromBufferAttribute(p,i).applyAxisAngle(up,yaw);
      const x=tv.x,y=tv.y,z=tv.z,lobe=Math.sin(24*x+17*y+7*z+yaw),r=1+.134*lobe;
      const Y=dy+y*h*r,level=(.85+.56*Y+.21*y+.14*lobe);
      xyz.push(dx+x*w*r+.05*y,Y,dz+z*l*r);
      tv.set(x+dx,y+.19,z+dz).normalize();nv.push(tv.x,tv.y,tv.z);
      uv.push(t.getX(i)+yaw,t.getY(i)+dy);
      leafColor.push(level*(.98+.11*Y),level,level*(1.01-.21*Y));
    }
  }
  bud.dispose();
  treeGeo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  treeGeo.setAttribute('normal',new T.Float32BufferAttribute(nv,3));
  treeGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  treeGeo.setAttribute('color',new T.Float32BufferAttribute(leafColor,3));
  const attrs=Object.values(treeGeo.attributes);
  const bits=attrs.map(a=>new Uint32Array(a.array.buffer,a.array.byteOffset,a.array.length));
  const unique=new Map(),indices=[],crown=treeGeo.getAttribute('position');
  for(let i=0;i<crown.count;i++){
    const key=bits.map((v,j)=>v.subarray(i*attrs[j].itemSize,(i+1)*attrs[j].itemSize).join(',')).join('/');
    if(!unique.has(key))unique.set(key,i);
    indices.push(unique.get(key));
  }
  treeGeo.setIndex(indices);
  const leaves=drawnTexture(256,256,c=>{
    c.fillStyle='rgba(98,98,98,.17)';c.fillRect(0,0,256,256);
    for(let i=0;i<1420;i++){
      const x=leafSeed()*270-7,y=leafSeed()*270-7,b=78+leafSeed()*82;
      for(let j=0;j<9;j++){
        const a=leafSeed()*6.283,r=leafSeed()*8,l=Math.round(b+leafSeed()*94);
        c.fillStyle='rgba('+l+','+l+','+l+',.9)';
        c.beginPath();c.ellipse(x+r*Math.cos(a),y+r*Math.sin(a),2+leafSeed()*2,1.44,a,0,Math.PI*2);c.fill();
      }
    }
  });
  leaves.repeat.set(2.5,1.92);
  const foliage=new T.MeshLambertMaterial({map:leaves,vertexColors:true,alphaTest:.46});
  foliage.color.setScalar(2.08);
  // 树木纳入焦土系统：坑内的树下沉+焦岩化（对齐原版破坏后植被烧毁观感）
  view.aftermath?.receive(foliage);
  const sectors=[],fallen=[],batches=new Set(),destroyed=[],compressed=new Set();
  let total=0;
  function matrix(item,h=item.h,offset=0,scale=1){
    d.position.set(item.x,h*.5+item.y+offset,item.z);
    d.rotation.set(0,item.yaw??angle,0); d.scale.set(item.w*scale,h,item.l*scale);d.updateMatrix();
    return d.matrix;
  }
  function batch(list,geo,mat,shadow=true,replaceable=false){
    if(!list.length)return;
    if(replaceable&&detail){
      if(!lodMaterials.has(mat))lodMaterials.set(mat,coverageMaterial(mat));
      mat=lodMaterials.get(mat);
      geo=geo.clone();
      geo.setAttribute('lodMix',new T.InstancedBufferAttribute(new Uint8Array(list.length),1,true).setUsage(T.DynamicDrawUsage));
    }
    const b=new T.InstancedMesh(geo,mat,list.length);
    if(replaceable&&detail)b.customDepthMaterial=lodDepth;
    for(let i=0;i<list.length;i++){
      const a=list[i]; b.setMatrixAt(i,matrix(a));b.setColorAt(i,a.color);
      a.batch=b;a.id=i;
    }
    b.castShadow=shadow;b.receiveShadow=true;b.computeBoundingSphere();scene.add(b);return b;
  }
  function item(x,z,w,h,l,y,col){
    return {x:X(x,z),z:Z(x,z),w,h,l,y,color:new T.Color(col)};
  }
  const towers=[];
  // Reuse one packed Shinjuku road map, mirror adjacent copies at shared edges.
  // Main geometry, rooftop kits and street props can be culled separately.
  const detailBatches=[],bucket=new Map(),gable=new T.BufferGeometry();
  const roofPositions=[
    -.5,0,-.5,.5,0,-.5,.5,1,0, -.5,0,-.5,.5,1,0,-.5,1,0,
    -.5,1,0,.5,1,0,.5,0,.5, -.5,1,0,.5,0,.5,-.5,0,.5,
    -.5,0,-.5,-.5,1,0,-.5,0,.5, .5,0,.5,.5,1,0,.5,0,-.5];
  gable.setAttribute('position',new T.Float32BufferAttribute(roofPositions,3));
  gable.computeVertexNormals();
  const pitched=new T.MeshLambertMaterial({side:T.DoubleSide});
  function group(x,z,outer=false){
    const i=Math.floor(x/(span/3)),j=Math.floor(z/(span/3)),id=i+32*j+(outer?1024:0);
    if(!bucket.has(id)){
      const cx=(i+.5)*span/3,cz=(j+.5)*span/3;
      const b={x:X(cx,cz),z:Z(cx,cz),outer,list:[],kits:[],tops:[],green:[],stuff:[]};
      bucket.set(id,b);sectors.push(b);
    }
    return bucket.get(id);
  }
  const detailRand=randomSeed(19315);
  const slate=[0x858483,0x827570,0x7e8490,0x727e84,0x5d6570,0x887f75,0x738593,0x8d8179,0x999b9f];
  for(let row=-1;row<=1;row++)for(let col=-1;col<=1;col++){
    const sx=col?-1:1,sz=row?-1:1;
    let slot=0;
    for(const [px,pz,pw,pl,rot,ph,usage] of window.__CITY__.cells){
      const x=col*span+px*unit*sx,z=row*span+pz*unit*sz;
      const sect=group(x,z),a=rot*.001*sx*sz,ca=Math.cos(a),sa=Math.sin(a);
      const w=pw*unit*.956,l=pl*unit*.956;
      const house=usage===411||usage===415, apt=usage===412||usage===413;
      const tall=Math.min(w,l)>12&&rng()<.128;
      const midtown=window.__CITY_ID__==='midtown';
      const poi=midtown&&!row&&!col&&window.__CITY_POIS__?window.__CITY_POIS__[slot]:null;
      const h=midtown?(poi?poi.h:Math.max(4,!row&&!col?Math.min(395,ph*unit):Math.min(142,ph*unit*(.57+.23*rng())))):Math.max(4,Math.min(122,ph*(.89+rng()*.31)+(tall?14+rng()*45:0)));
      const o=item(x,z,w,h,l,0,pick(homes));o.slot=slot++;o.flipX=sx;o.flipZ=sz;o.yaw=angle+a;o.office=!house&&!apt;
      if(h>45&&rng()<.6)o.color.set(pick([0x9bb8c9,0x879caa,0xbab4a9]));
      o.parts=[];sect.list.push(o);total++;
      function kit(dx,dz,dw,dh,dl,base,color,top=false){
        const k=item(x+dx*ca+dz*sa,z-dx*sa+dz*ca,dw,dh,dl,base,color);
        k.yaw=o.yaw;(top?sect.tops:sect.kits).push(k);o.parts.push(k);
        return k;
      }
      if(house&&h<13&&rng()<.72){
        const height=Math.min(3,.20*Math.min(w,l));
        kit(0,0,w+.43,height,l+.35,h-height*.53,pick(slate),true);
      }else if(w>4&&l>3){
        const dx=(rng()-.5)*w*.54,dz=(rng()-.5)*l*.54;
        const rw=Math.min(8,w*(.2+.19*rng())),rl=Math.min(7,l*(.25+.14*rng())),rh=1.22+rng()*2.56;
        kit(dx,dz,rw,rh,rl,h,pick(roofs));
        if(h>15){
          kit(0,-l*.49,w+.25,.67,.32,h,0xd7d8d3);
          if(rng()<.42)kit(-.17*w,.24*l,1.75,2.1,1.67,h,0xa3a6a4);
          if(rng()<.49)kit(dx,dz,.22,3+5*rng(),.22,h+rh,0x646368);
          if(h>30&&w>8){
            kit(.32*w,0,.96,1.1,l*.8,h,0xe1e1d6);
            kit(0,.48*l,w,.5,.28,h+.21,0x858990);
          }
          if(apt&&h>19&&w>6&&h<67){
            for(let j=3.3;j<h-.8;j+=3.3)kit(0,l*.49,w*.94,.22,1.56,j,0xcecbc2);
          }
        }
      }
      // Keep architecture independent of the seeded layout and damage stream.
      if(h>17&&w>10&&l>8){
        const trim=detailRand()<.55?0xe7e2d7:0x96a2ab,side=detailRand()<.5?-1:1;
        const count=Math.min(5,Math.floor(l/4));
        for(let j=0;j<count;j++){
          const dz=(j-(count-1)*.5)*3.1;
          kit(-.34*w,dz,2.6,1.12,2.48,h,0xd4d3cd);
          kit(-.34*w,dz,1.78,.12,1.76,h+1.12,0x505862);
        }
        if(h>25&&w>=13){
          kit(.49*w,0,.42,.73,l,h,trim);
          kit(-.49*w,0,.42,.73,l,h,trim);
          if(detailRand()<.61){
            kit(0,l*.46*side,w+.42,.38,2.76,3.31,trim);
            kit(-.44*w,l*.5*side,w*.087,h-.6,.62,.6,trim);
            kit(.44*w,l*.5*side,w*.087,h-.6,.62,.6,trim);
          }
          if(h>42){
            const gap=h/(Math.ceil(h/15));
            for(let j=gap;j<h-.3;j+=gap)kit(0,0,w+.64,.45,l+.64,j,trim);
            kit(-.503*w,-.31*l,.68,h+1,.13*l,0,0x77828c);
            kit(0,.26*l,.32*w,3.4,.22*l,h,trim);
            kit(0,.26*l,.34*w,.27,.24*l,h+3.4,0x696c72);
          }
        }
      }
    }
    for(const [kind,px,pz,d,turn] of window.__CITY__.props){
      const x=col*span+px*unit*sx,z=row*span+pz*unit*sz,b=group(x,z);
      function add(dx,dz,w,h,l,y,col,tree=false){
        const p=item(x+dx,z+dz,w,h,l,y,col);
        p.tree=true;p.parked=kind===15;p.yaw=angle+turn*sx*sz;(tree?b.green:b.stuff).push(p);
      }
      if(!kind){
        const radius=Math.min(10,3.1+rng()*4.1+d*.16);
        const h=1.9+rng()*2.5;
        add(0,0,.37,h+1,.38,0,0x5e5547);
        add(0,0,radius,radius*1.23,radius,h,pick(greens),true);
        add(radius*.27,radius*.19,radius*.75,radius*.83,radius*.75,h*.9,pick(greens),true);
      }else if(kind===15)add(0,0,1.83,1.48,4.47,0,pick(homes));
      else{
        const height=kind===1?10:kind===2?7:5;
        add(0,0,.21,height,.22,0,0x555963);
        add(0,0,.42,.37,1.66,height,kind===4?0x373f4a:0xdddac5);
      }
    }
  }
  // v38: Edinburgh Old Town district — one-off placement west of Shinjuku (no tiling/mirroring).
  // Uses its own sandstone facade material (no tokyoShells slot) while staying in sectors for damage.
  // v43: LiDAR terrain base, steeper slate gables, chimney stacks and colder weathered sandstone.
  let edWall=null,edRoof=null;
  if(typeof edinburghDistrict!=='undefined'&&edinburghDistrict&&edinburghDistrict.cells){
    const edSand=[0xc2b29c,0xb3a28c,0xcbbca6,0xa79783,0xbca995,0xaf9f8a,0xc6b7a1];
    const edSlate=[0x55565a,0x5d5e63,0x4c4e53,0x62605f];
    const ec=document.createElement('canvas');ec.width=ec.height=512;
    const g2=ec.getContext('2d');
    g2.fillStyle='#a89a88';g2.fillRect(0,0,512,512);
    // coursed ashlar blocks, darker toward the base
    for(let y=0;y<512;y+=12){
      let x=-((y/12)%2)*14;
      while(x<512){
        const bw=20+detailRand()*18;
        const v=148+Math.floor(detailRand()*30)-Math.floor((y/512)*14);
        g2.fillStyle='rgb('+v+','+Math.round(v*.93)+','+Math.round(v*.82)+')';
        g2.fillRect(x+.5,y+.5,bw-1,11);
        g2.fillStyle='rgba(255,255,255,'+(.02+detailRand()*.04)+')';
        g2.fillRect(x+.5,y+.5,bw-1,1);
        x+=bw;
      }
    }
    // rain streaks and soot bands
    for(let i=0;i<160;i++){
      g2.fillStyle='rgba(38,40,42,'+(.03+detailRand()*.05)+')';
      g2.fillRect(detailRand()*512,0,1+detailRand()*2.5,512);
    }
    for(let i=0;i<40;i++){
      g2.fillStyle='rgba(30,32,34,'+(.04+detailRand()*.07)+')';
      g2.fillRect(0,detailRand()*512,512,1+detailRand()*2);
    }
    // 16x16 tall Georgian sash windows with stone lintels and sills
    for(let row=0;row<16;row++)for(let col=0;col<16;col++){
      const x=col*32+9,y=row*32+5;
      g2.fillStyle='#b9ab96';g2.fillRect(x-2,y-2,18,26);
      g2.fillStyle='#2b3238';g2.fillRect(x,y,14,22);
      g2.fillStyle='rgba(150,175,195,.16)';g2.fillRect(x+1,y+1,5,10);
      g2.fillStyle='#c9bca8';g2.fillRect(x,y+10,14,1.2);g2.fillRect(x+6.4,y,1.2,22);
      g2.fillStyle='#d2c6b2';g2.fillRect(x-3,y+22,20,2);
      if(detailRand()<.08){g2.fillStyle='#c9a25e';g2.fillRect(x+1,y+1,12,20);}
    }
    const edTex=new T.CanvasTexture(ec);edTex.colorSpace=T.SRGBColorSpace;
    edTex.wrapS=edTex.wrapT=T.RepeatWrapping;
    // v54：由立面贴图反推法线（窗洞凹/线脚凸/雨痕沟）与粗糙度（玻璃光滑、砂岩粗糙），换标准材质吃低角度暖阳
    const _edNrm=(()=>{
      const S=ec.width,H=ec.height,sd=g2.getImageData(0,0,S,H).data;
      const out=document.createElement('canvas');out.width=S;out.height=H;
      const oc=out.getContext('2d'),img=oc.createImageData(S,H),hf=new Float32Array(S*H);
      for(let i=0;i<S*H;i++){const j=i*4;hf[i]=(sd[j]*.299+sd[j+1]*.587+sd[j+2]*.114)/255;}
      for(let y=0;y<H;y++)for(let x=0;x<S;x++){
        const xl=(x-1+S)%S,xr=(x+1)%S,yd=(y-1+H)%H,yu=(y+1)%H;
        let dx=(hf[y*S+xr]-hf[y*S+xl])*2.4,dy=(hf[yu*S+x]-hf[yd*S+x])*2.4;
        const il=1/Math.sqrt(dx*dx+dy*dy+1),j=(y*S+x)*4;
        img.data[j]=Math.round((-dx*il*.5+.5)*255);img.data[j+1]=Math.round((dy*il*.5+.5)*255);img.data[j+2]=Math.round((il*.5+.5)*255);img.data[j+3]=255;
      }
      oc.putImageData(img,0,0);
      const t=new T.CanvasTexture(out);t.wrapS=t.wrapT=T.RepeatWrapping;return t;
    })();
    const _edRgh=(()=>{
      const S=ec.width,H=ec.height,sd=g2.getImageData(0,0,S,H).data;
      const out=document.createElement('canvas');out.width=S;out.height=H;
      const oc=out.getContext('2d'),img=oc.createImageData(S,H);
      for(let i=0;i<S*H;i++){const j=i*4,lum=(sd[j]*.299+sd[j+1]*.587+sd[j+2]*.114)/255;
        const rv=lum<.30?.17:(.80+Math.min(.08,(lum-.3)*.2));
        const b=Math.round(rv*255);img.data[j]=b;img.data[j+1]=b;img.data[j+2]=b;img.data[j+3]=255;}
      oc.putImageData(img,0,0);
      const t=new T.CanvasTexture(out);t.wrapS=t.wrapT=T.RepeatWrapping;return t;
    })();
    edWall=new T.MeshStandardMaterial({map:edTex,normalMap:_edNrm,normalScale:new T.Vector2(.85,.85),roughnessMap:_edRgh,roughness:1.0,metalness:0.0,color:0xe0d9cc,envMapIntensity:.8,emissive:0xe0d9cc,emissiveIntensity:.05});
    edRoof=new T.MeshStandardMaterial({color:0x55595f,side:T.DoubleSide,roughness:.52,metalness:0.02,envMapIntensity:.9,emissive:0x14171c,emissiveIntensity:.5});
    view.aftermath?.receive(edWall,36);
    view.aftermath?.receive(edRoof,36);
    for(const [px,pz,pw,pl,rot,ph,usage] of edinburghDistrict.cells){
      // item() applies the city's .16 rad rotation; invert it so the district lands at exact px,pz
      const ix=C*px-S*pz,iz=S*px+C*pz;
      const sect=group(ix,iz),a=rot*.001;
      sect.edinburgh=true;
      const house=usage===411||usage===415,apt=usage===412||usage===413;
      const w=pw*.956,l=pl*.956,h=Math.max(4,Math.min(82,ph));
      // v43: LiDAR terrain base (sink 1m so sloped footprints never hover)
      const eh=window.edinburghHeight?window.edinburghHeight(px,pz):0;
      const base=(Number.isFinite(eh)?eh:0)-1.0;
      const o=item(ix,iz,w,h+1.0,l,base,pick(edSand));
      o.yaw=a;o.office=!house&&!apt;o.edBuilding=true;o.parts=[];sect.list.push(o);total++;
      if(w>3.5&&l>3.5){
        // steeper gable for the old town silhouette
        const roofH=Math.max(2.6,Math.min(7.2,Math.min(w,l)*.16+1.2));
        const k=item(ix,iz,w*.98,roofH,l*.98,base+h+1.0,pick(edSlate));
        k.yaw=a;sect.tops.push(k);o.parts.push(k);
        // chimney stacks on both slopes of the ridge
        const nCh=1+Math.floor(detailRand()*2.4);
        for(let ci=0;ci<nCh;ci++){
          const cw=Math.max(1.0,Math.min(2.2,w*.075));
          const ch=1.8+detailRand()*1.5;
          const odx=(detailRand()-.5)*w*.56, odz=(detailRand()-.5)*l*.22;
          const wx=odx*Math.cos(a)+odz*Math.sin(a), wz=-odx*Math.sin(a)+odz*Math.cos(a);
          const cobj={x:px+wx,z:pz+wz,y:base+h+1.0+roofH*.5,h:roofH*.5+ch,w:cw,l:cw,color:new T.Color(pick(edSand)),yaw:a};
          sect.kits.push(cobj);
          o.parts.push(cobj);
        }
      }
    }
  }
  for(const b of sectors){
    batch(b.list,cube,b.list[0]&&b.list[0].edBuilding&&edWall?edWall:wall,true,true);
    for(const [list,geo,mat,range] of [[b.tops,gable,b.edinburgh&&edRoof?edRoof:pitched,1660],[b.kits,cube,flat,1360],[b.stuff,cube,flat,1080],[b.green,treeGeo,foliage,1450]]){
      if(!list.length)continue;
      batch(list,geo,mat);
      detailBatches.push({x:b.x,z:b.z,batch:list[0].batch,range});
    }
    b.list.push(...b.green,...b.stuff);
  }
  // The outer districts share the source parcels and roof specifications.
  // Their windows use inexpensive boxes. Allocate detailed props only near
  // the walker, retaining dead parcels and cars through eviction and re-entry.
  const outerEdge=CityBounds.limit+500;
  const shift=[0,-2*span,2*span],offsets=[0],vary=randomSeed(2098);
  const core=sectors.slice();
  for(const s of core)for(const a of s.list){
    const u=a.x*C-a.z*S,v=a.x*S+a.z*C;
    for(const du of Math.abs(u)<span*.5?shift:offsets)
      for(const dv of Math.abs(v)<span*.5?shift:offsets){
        if(!du&&!dv)continue;
        const x=X(u+du,v+dv),z=Z(u+du,v+dv);
        if(Math.max(Math.abs(x),Math.abs(z))>outerEdge)continue;
        const b=group(u+du,v+dv,true);
        if(a.tree){
          const p={x,z,tree:true,parked:a.parked,yaw:a.yaw,w:a.w,l:a.l,h:a.h,y:a.y,color:a.color};
          (a.batch.material===foliage?b.green:b.stuff).push(p);
        }else{
          const h=Math.min(122,Math.max(4,a.h*(.76+vary()*.54)));
          b.list.push({x,z,y:0,w:a.w,h,l:a.l,color:a.color,yaw:a.yaw,office:a.office,source:a,parts:null});
          total++;
        }
      }
  }
  const suburbs=sectors.slice(core.length);
  for(const b of suburbs){
    b.main=batch(b.list,cube,wall,true,true);b.parcels=b.list.length;
    b.list.push(...b.stuff,...b.green);
  }
  function furnish(b){
    b.active=[];
    for(let i=0;i<b.parcels;i++){
      const a=b.list[i],template=a.source;
      a.parts=[];
      for(const k of template.parts){
        const onRoof=k.y>=template.h-1;
        const part={x:k.x+a.x-template.x,z:k.z+a.z-template.z,
          y:onRoof?k.y+a.h-template.h:k.y*a.h/template.h,
          h:!onRoof&&k.h>template.h*.88?k.h*a.h/template.h:k.h,
          w:k.w,l:k.l,color:k.color,yaw:k.yaw};
        a.parts.push(part);
        (k.batch.material===pitched?b.tops:b.kits).push(part);
      }
    }
    for(const [list,geo,mat] of [[b.kits,cube,flat],[b.tops,gable,pitched],[b.stuff,cube,flat],[b.green,treeGeo,foliage]]){
      const m=batch(list,geo,mat);if(m)b.active.push(m);
    }
    for(const a of b.list)if(a.dead){
      if(a.tree)a.batch.setMatrixAt(a.id,zero);
      else for(const p of a.parts)p.batch.setMatrixAt(p.id,zero);
    }
  }
  function release(b){
    if(b.shellItems)detail.release(b,scene,showBase);
    for(const mesh of b.active){scene.remove(mesh);mesh.dispose()}
    for(let i=0;i<b.parcels;i++)b.list[i].parts=null;
    for(let i=b.parcels;i<b.list.length;i++)b.list[i].batch=null;
    b.active=null;b.kits.length=b.tops.length=0;
  }
  const backdrop=[],frustum=new T.Frustum(),projection=new T.Matrix4(),shellBound=new T.Sphere();
  let initialLoad=true;
  function hold(o){
    if(initialLoad||!view.camera||view.camera.position.lengthSq()<1)return false;
    const radius=.58*Math.max(o.w,o.l,o.h);
    shellBound.center.set(o.x,.5*o.h,o.z);
    if(shellBound.center.distanceToSquared(view.camera.position)>(radius*22)**2)return false;
    shellBound.radius=radius+9;
    return frustum.intersectsSphere(shellBound);
  }
  function lod(x,z,dt){
    const lodDt=dt;
    for(const q of detailBatches){
      const range=q.range+(q.batch.visible?53:-53);
      q.batch.visible=(q.x-x)**2+(q.z-z)**2<range*range;
    }
    let pending=null,nearest=Infinity;
    for(const b of suburbs){
      const d=(b.x-x)**2+(b.z-z)**2;
      if(b.main){b.main.visible=d<5100**2;b.main.castShadow=d<1950**2}
      if(b.active){if(d>1730**2)release(b)}
      else if(d<990**2)furnish(b);
      else if(d<1460**2&&d<nearest){nearest=d;pending=b}
    }
    if(pending)furnish(pending);
    // One nearby block per frame avoids rebuilding a district during a turn.
    if(detail){
      if(x*x+z*z>4)initialLoad=false;
      const step=initialLoad?1:Math.min(.24,(lodDt||1/30)*3.4);
      let nearest=null,best=highRadius*highRadius;
      if(view.camera)frustum.setFromProjectionMatrix(projection.multiplyMatrices(view.camera.projectionMatrix,view.camera.matrixWorldInverse));
      for(const b of sectors){
        const distance=(b.x-x)**2+(b.z-z)**2;
        if(b.shellItems){
          if(distance>(highRadius+140)**2&&!b.shell?.visible)detail.release(b,scene,showBase);
          else detail.resolve(b,x,z,highRadius,showBase,hold,step);
        }else if(distance<best&&(!b.outer||b.active)){nearest=b;best=distance}
      }
      if(nearest){detail.prepare(nearest,scene);detail.resolve(nearest,x,z,highRadius,showBase,hold,step)}
      flush();
    }
    for(const a of backdrop)a.batch.visible=(a.x-x)**2+(a.z-z)**2<6200**2;
  }
  // Outer districts cost a single box per parcel and are hidden by aerial perspective.
  for(let a=-6;a<6;a++)for(let b=-6;b<6;b++){
    if(a>=-1&&a<1&&b>=-1&&b<1)continue;
    const far=[];
    for(let i=0;i<1220;i++){
      const x=(a+rng())*1200,z=(b+rng())*1200;
      const rx=X(x,z),rz=Z(x,z);
      if(Math.max(Math.abs(rx),Math.abs(rz))<=outerEdge)continue;
      // v38: keep the Edinburgh Old Town block clear of distant filler towers
      // v47: exclusion now follows the full LiDAR ground rectangle (terrain extends past the old content bounds)
      if(typeof edinburghDistrict!=='undefined'&&edinburghDistrict&&edinburghDistrict.ground){
        const g=edinburghDistrict.ground;
        if(rx>g.x0-40&&rx<g.x1+40&&rz>g.z0-40&&rz<g.z1+40)continue;
      }
      const h=8+Math.pow(rng(),4)*39+(rng()<.034?100*rng():0);
      far.push(item(x,z,13+rng()*20,h,12+rng()*19,0,pick(homes)));
    }
    const distant=batch(far,cube,wall,false);
    if(distant)backdrop.push({batch:distant,x:X((a+.5)*1200,(b+.5)*1200),z:Z((a+.5)*1200,(b+.5)*1200)});
  }
  // A handful of marked office towers for the timed course.
  const office=[[0,567],[-730,955],[-1110,60],[-794,-712],[115,-1069],[850,-634],[1120,287],[695,1104]];
  for(const [x,z] of office){
    let target,best=1e9;
    for(const s of core)for(const a of s.list){
      if(a.tree||Math.min(a.w,a.l)<13.4)continue;
      const dist=(a.x-x)**2+(a.z-z)**2+Math.max(0,26-a.w)*115;
      if(dist<best){target=a;best=dist}
    }
    const o=target;
    const dh=124-o.h;
    for(const p of o.parts){
      if(p.y>=o.h-1)p.y+=dh;
      else if(p.h>o.h*.88)p.h+=dh;
      p.batch.setMatrixAt(p.id,matrix(p));
    }
    o.h=124;o.batch.setMatrixAt(o.id,matrix(o));
    o.color.set(0x91afbf);o.batch.setColorAt(o.id,o.color);
    o.tower=true;towers.push(o);
  }
  function set(o,mat){if(!o.batch||o.hiddenBySkyline)return;o.batch.setMatrixAt(o.id,mat);batches.add(o.batch)}
  function showBase(o,visible){
    set(o,visible?matrix(o):zero);
    if(o.parts)for(const p of o.parts)set(p,visible?matrix(p):zero);
  }
  const zero=new T.Matrix4().makeScale(0,0,0);
  // Once a roof touches the foot we replace its static mesh with independent
  // sections. Reuse one instance pool per draw, rather than rebuilding the city.
  const limit=9600,segments=cube.clone();
  const charts=new T.InstancedBufferAttribute(new Float32Array(limit*4),4);
  const fractures=new T.InstancedBufferAttribute(new Float32Array(limit*2),2);
  segments.setAttribute('fracture',fractures);fractures.setUsage(T.DynamicDrawUsage);
  segments.setAttribute('storey',charts);charts.setUsage(T.DynamicDrawUsage);
  const slabs=new T.InstancedMesh(segments,facades(true,wall.map),limit);
  // 倒塌楼板纳入同一高度场：否则碎片全部浮在坑口之上
  view.aftermath?.receive(slabs.material);
  slabs.count=0;slabs.frustumCulled=false;slabs.receiveShadow=slabs.castShadow=true;
  slabs.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(slabs);
  // Concrete floors separate from the curtain wall along the crush front.
  const floors=new T.InstancedMesh(cube,flat,4100);
  floors.count=0;floors.frustumCulled=false;floors.castShadow=floors.receiveShadow=true;
  floors.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(floors);
  const rawEdge=new T.Color(0xc1b9aa),beam=new T.Color(0x45413e);
  function wreck(x,y,z,w,h,l,rx,ry,rz,color){
    if(floors.count>=4100)return;
    d.position.set(x,y,z);d.rotation.set(rx,ry,rz,'ZXY');
    d.scale.set(w,h,l);d.updateMatrix();
    floors.setMatrixAt(floors.count,d.matrix);floors.setColorAt(floors.count++,color);
  }
  const ruins=new T.InstancedMesh(cube,flat,18400);
  ruins.count=0;ruins.frustumCulled=false;ruins.receiveShadow=ruins.castShadow=true;
  scene.add(ruins);let rubbleIndex=0;
  function split(a,cx,cz){
    if(a.bands)return;
    // Save the original facade UVs. Intact storeys below the shear line
    // retain their windows until the descending load reaches them.
    const n=Math.min(22,Math.max(2,Math.round(a.h/3.48))),h=a.h/n;
    const wide=a.h>22&&a.w>19?3:a.w>10&&a.h>11?2:1;
    const w=a.w/wide,ca=Math.cos(a.yaw),sa=Math.sin(a.yaw);
    const type=Math.floor(Math.abs(a.x*3.7+a.z*1.31))%7;
    a.pattern=a.h>78?3+type%3:type;
    a.lean=.19+.19*Math.abs(Math.sin(a.x*2.79+a.z*.34));
    a.diagonal=(ca*cx-sa*cz)*Math.min(a.w*.38,a.h*.21);
    a.bands=[];a.spalled=a.vented=false;a.age=0;a.flowX=cx;a.flowZ=cz;
    for(let i=n-1;i>=0;i--)for(let j=0;j<wide;j++){
      const u=(i+.5)/n,local=(j-(wide-1)*.5)*w;
      const twist=(rng()-.5)*1.5,dir=Math.atan2(cx,cz)+twist;
      a.bands.push({x:a.x+local*ca,z:a.z-local*sa,y:u*a.h,
        h,w,u,column:local/a.w,dx:Math.sin(dir),dz:Math.cos(dir),twist,spin:rng()*.43+.46,
        v:i/n,du:j/wide,offset:rng()*.088});
    }
    if(a.patch)detail.visibility(a,false);
    showBase(a,false);
  }
  const soot=new T.Color(0x524b42),charred=new T.Color();
  function drawBreak(a,phase,force=1,chip){
    const clamp=v=>Math.max(0,Math.min(1,v));
    const load=a.direct?clamp((a.sunk||0)/a.h):0;
    const contact=load+(1-load)*clamp(phase*2.9)**2;
    const failure=Math.min(a.h*.28,3+a.h*.11);
    const pressLine=a.h*(1-contact);
    const fall=a.direct?contact:phase;
    const splitY=a.direct?pressLine:failure;
    if(!a.spalled&&fall>(a.direct?.08:.12)&&chip&&a.h>15){
      a.spalled=true;
      const e=Math.min(a.l,a.w)*.41;
      chip(a.x+e*a.flowX,Math.max(3,splitY),a.z+e*a.flowZ,a.flowX,a.flowZ,false,true);
    }
    if(!a.vented&&fall>.61&&chip&&a.h>22){
      a.vented=true;
      const radius=.56*Math.max(a.w,a.l);
      chip(a.x+a.flowX*radius,Math.max(4,splitY*.58),a.z+a.flowZ*radius,a.flowX,a.flowZ,true,true);
    }
    const sideX=Math.cos(a.yaw),sideZ=-Math.sin(a.yaw);
    for(const k of a.bands){
      if(slabs.count>=limit)break;
      const top=k.y+.5*k.h;
      // Intact bays keep their original elevation and full storey height.
      // Pressure releases individual panels, it never scales down the tower.
      const lip=clamp((top-pressLine+.06*k.h)/k.h);
      const released=a.direct?true:phase>.055+k.offset;
      if(released&&k.at==null)k.at=a.age;
      const dt=k.at==null?0:a.age-k.at;
      const u=a.direct?clamp(dt/(.41+.14*k.u+k.offset)):clamp((phase-.065-k.offset-.075*k.u)/.72);
      const gap=4*u*(1-u);
      const bottom=.52+k.u*Math.min(4.1,.94+a.h*.057);
      let roll=0,swing=0,y=k.y,travel=0,tilt=0,peel=0;
      if(a.direct){
        // 城市适配：被压住的楼上层不再悬停原位，同样按自由落体塌进坑底
        // (原版 "Unloaded storeys stay in place" 会留下整层楼板悬空)
        // Tear the exposed facade outwards. Ejected wall strips tumble at
        // their own speed while the loaded core breaks under the moving sole.
        const throwOut=(.68+Math.abs(k.column))*(1.07-(1-u)**3);
        travel=throwOut*(Math.min(24,a.h*.24)+5)*k.spin*force;
        peel=throwOut*k.column*a.w*.71;
        tilt=u*(k.spin+.45)*Math.sign(k.twist)+gap*k.twist*.47;
        const ceiling=bottom; // 城市适配：压顶楼板也一律落到底，避免悬停
        const free=k.y+gap*(k.spin*3.6)-u*u*(k.y-bottom+1.8);
        y=Math.max(bottom,Math.min(free,ceiling+Math.min(1,travel/15)*gap*(free-ceiling)));
      }else{
        // A failed corner buckles first. Several floors remain a rigid block
        // rotating around the same hinge, then separate and fall under gravity.
        const hinge=clamp((phase-.08)/.6);
        const tear=clamp((u-.28)*1.39);
        const lever=Math.max(0,k.y-failure);
        const angle=(.41+a.lean)*hinge*hinge*(2-hinge);
        const skew=(k.x-a.x)*a.flowX+(k.z-a.z)*a.flowZ;
        roll=angle*(k.y>failure?1:.09);
        swing=lever*Math.sin(roll);
        const free=k.y-lever*(1-Math.cos(roll))-skew*Math.sin(roll);
        const drop=k.y>failure?tear*tear:u*u;
        y=Math.max(bottom,free-drop*(free-bottom+1.3));
        tilt=tear*(k.twist*1.39+.4)+gap*tear*.55;
        travel=(Math.min(14,a.h*.19)+3)*tear*k.spin*force;
        peel=a.w*k.column*tear*.6;
      }
      const damage=Math.min(1,Math.max(u,a.direct?.84*lip:phase*1.56,a.shock?.29:0));
      const height=k.h*(1-.24*u);
      d.position.set(k.x+sideX*peel+a.flowX*swing+k.dx*travel,y,k.z+sideZ*peel+a.flowZ*swing+k.dz*travel);
      d.rotation.set(a.flowZ*roll+k.dz*tilt,a.yaw+k.twist*u*.75,-a.flowX*roll-k.dx*tilt,'ZXY');
      d.scale.set(k.w*(1-u*.16),height,a.l*(1-.76*u));d.updateMatrix();
      k.debrisX=d.position.x;k.debrisZ=d.position.z;
      const idx=slabs.count++;
      slabs.setMatrixAt(idx,d.matrix);
      fractures.setXY(idx,damage,k.u>.97||top>=a.h-.01?1:0);
      slabs.setColorAt(idx,charred.copy(a.color).lerp(soot,Math.min(.82,damage*.97)));
      charts.setXYZW(idx,k.du*Math.max(2,Math.round(a.w/3))/16,k.v*Math.max(1,Math.round(a.h/3.25))/8,a.pattern,k.v);
      if(damage>.06&&a.h>11){
        const x=d.position.x,z=d.position.z,ry=d.rotation.y;
        const curl=tilt*(1+.54*k.twist);
        wreck(x+k.dx*gap*2,y+height*.47,z+k.dz*gap*2,
          k.w*(1.02-.37*u),.33+.23*k.spin,a.l*(1.02-.38*u),k.dz*curl,ry,-k.dx*curl,rawEdge);
        if(gap>.38&&a.h>23){
          const dr=.35*k.w*(k.twist<0?-1:1);
          wreck(x+Math.cos(ry)*dr,y,z-Math.sin(ry)*dr,
            .61,k.h*(1-.31*u),.74,k.dz*(tilt+u),ry,-k.dx*(tilt+u),beam);
        }
      }
    }
  }
  function retainRubble(a){
    const batches=a.h>27?9:4;
    for(let j=0;j<batches;j++){
      const k=a.bands[Math.floor(rng()*a.bands.length)];
      const radius=rng()*.34*Math.min(21,Math.max(a.w,a.l));
      d.position.set((k.debrisX??a.x)+k.dx*radius+(rng()-.5)*k.w*.6,1+rng()*1.74,(k.debrisZ??a.z)+k.dz*radius+(rng()-.5)*a.l*.65);
      d.rotation.set(rng()-.5,a.yaw+k.twist,rng()-.5);
      d.scale.set((.21+rng()*.67)*Math.min(a.w,14),.51+rng()*2.2,(.3+rng()*.7)*Math.min(a.l,11));d.updateMatrix();
      ruins.setMatrixAt(rubbleIndex,d.matrix);ruins.setColorAt(rubbleIndex,charred.copy(a.color).lerp(soot,.5+rng()*.49));
      ruins.count=Math.min(18400,ruins.count+1);rubbleIndex=(rubbleIndex+1)%18400;
    }
    ruins.instanceMatrix.needsUpdate=ruins.instanceColor.needsUpdate=true;
    a.bands=null;
  }
  function mark(o,vanish){
    if(o.patch)detail.visibility(o,false);
    // 城市技能命中即整楼清零：不留 3.4m 压扁灰块，坑底只呈现焦岩土坑
    set(o,vanish?zero:matrix(o,Math.min(3.4,.07*o.h),0,1.04));
    if(!o.batch)return;
    o.batch.setColorAt(o.id,new T.Color(0x625c56));o.batch.instanceColor.needsUpdate=true;
    if(o.tree)set(o,zero);
    if(o.parts)for(const p of o.parts)set(p,zero);
  }
  const flush=()=>{for(const b of batches)b.instanceMatrix.needsUpdate=true;batches.clear()};
  // During descent, lower each roof when it meets the sole. The final ground
  // impulse handles the surrounding blocks and books each loss only once.
  function press(sole,chip,phase){
    if(sole.min>210)return;
    const {c,s,x,z}=sole;
    for(const sector of sectors){
      if((sector.x-x)**2+(sector.z-z)**2>680**2)continue;
      for(const a of sector.list){
        if(a.dead||a.tree||a.h+85<sole.min)continue;
        const dx=a.x-x,dz=a.z-z,lateral=dx*c-dz*s;
        const along=dx*s+dz*c;
        let y=contactHeight(sole,a,lateral,along);
        const remaining=a.h-(a.sunk||0);
        if(y>=remaining){
          if(phase<.31||a.h<45||a.sunk||sole.min>a.h+20||!Number.isFinite(contactHeight(sole,a,lateral,along,Math.min(28,9+.16*a.h))))continue;
          // Tall curtain walls fail in the pressure wave before the sole lands.
          a.shock=true;y=a.h-.001;
        }else a.direct=true;
        // v58：城市模式踩塌即整楼清零 + 扬尘，不再 split()+compressed 留半截骨架与悬空楼板
        if(!a.sunk){
          const ix=lateral>=0?c:-c,iz=lateral>=0?-s:s;
          if(a.h>10){
            const lip=.37*Math.min(a.w,a.l);
            chip(a.x+ix*lip,Math.max(4,a.h*.55),a.z+iz*lip,ix,iz);
          }
          a.dead=true;destroyed.push(a);mark(a,true);
        }
        a.sunk=a.h-y;
      }
    }
    // A passing pressure wave breaks glass only. The unsupported frame
    // stays upright until touchdown launches the ground wave.
    flush();
  }
  function clampAlong(n){return Math.max(-24,Math.min(180,n))}
  function hit(x,z,yaw,power,instant=false,sole,rOver){
    const c=Math.cos(yaw),s=Math.sin(yaw),r=rOver!==undefined?rOver:(power?137:53);
    const hot=[],parked=[];
    let count=0,high=0,loss=0,area=0,vehicles=0;
    for(const sector of sectors){
      if((sector.x-x)**2+(sector.z-z)**2>1120**2)continue;
      for(const a of sector.list){
        if(a.dead)continue;
        const dx=a.x-x,dz=a.z-z;
        const forward=dx*s+dz*c,side=dx*c-dz*s;
        const gap=Math.hypot(side,forward-clampAlong(forward))-.46*Math.max(a.w,a.l);
        const touch=contactHeight(sole,a,side,forward)<a.h;
        if(gap>r&&!touch&&!a.sunk)continue;
        // 城市技能传了 rOver 但无 sole：已命中的楼一律走直接压塌（a.direct=true, t=0），
        // 避免走「延迟 + 绕铰点侧旋」的缓倒塌分支产生悬空/歪斜楼板；范围仍由 gap<=r 把守
        const cityMode=rOver!==undefined;
        a.dead=true;destroyed.push(a);compressed.delete(a);
        if(!a.tree){
          count++;if(a.tower)high++;
          const office=a.office||a.tower;
          const floors=Math.max(1,Math.round(a.h/(office?3.47:3.08)));
          const size=a.w*a.l*floors;
          if(!instant&&a.h>11&&Math.abs(side)>34)
            hot.push({x:a.x,z:a.z,h:a.h,size});
          area+=size;
        }else if(a.parked){parked.push(a);vehicles++;}
        // 城市技能：命中即清零，不进 fallen 队列 → 不产生 slabs/floors/ruins 悬空楼板与碎石山
        if(cityMode)mark(a,true);
        else if(instant||a.tree)mark(a);
        else{
          const theta=Math.atan2(dx-s*80,dz-c*80);
          if(touch){a.direct=true;a.sunk=Math.max(a.sunk||0,a.h-.95)}
          fallen.push({a,t:a.sunk?0:-Math.max(0,gap-34)/(power?297:188),power,cx:Math.sin(theta),cz:Math.cos(theta),duration:a.direct?.62+.0019*a.h:.87+.0055*a.h});
        }
      }
    }
    flush();
    return {count,high,loss,area,vehicles,hot,parked};
  }
  function update(dt,chip){
    slabs.count=floors.count=0;
    for(const a of compressed){a.age+=dt;drawBreak(a,0,1,chip)}
    for(let i=fallen.length-1;i>=0;i--){
      const f=fallen[i],a=f.a;f.t+=dt;
      if(f.t<0){if(a.bands)drawBreak(a,0);continue}
      const u=Math.min(1,f.t/f.duration);
      if(!a.bands){
        split(a,f.cx,f.cz);
        if(a.h>15&&chip)chip(a.x,a.h*.77,a.z,f.cx,f.cz,true);
      }
      if(u>=1){
        retainRubble(a);mark(a);fallen[i]=fallen[fallen.length-1];fallen.pop();continue;
      }
      a.age+=dt;drawBreak(a,u,f.power?1.35:1,chip);
    }
    if(floors.count)floors.instanceMatrix.needsUpdate=floors.instanceColor.needsUpdate=true;
    if(slabs.count)fractures.needsUpdate=charts.needsUpdate=slabs.instanceMatrix.needsUpdate=slabs.instanceColor.needsUpdate=true;
    flush();
  }
  function reset(){
    initialLoad=true;
    rubbleIndex=ruins.count=slabs.count=floors.count=0;
    fallen.length=0;
    for(const o of [...destroyed,...compressed]){
      o.dead=false;o.sunk=0;o.shock=o.direct=false;o.bands=null;if(!o.batch)continue;set(o,matrix(o));o.batch.setColorAt(o.id,o.color);o.batch.instanceColor.needsUpdate=true;
      if(o.patch?.live){detail.visibility(o,true);showBase(o,false)}
      else if(o.parts)for(const p of o.parts)set(p,matrix(p));
    }
    for(const b of sectors)if(b.shellItems)b.lastX=b.lastZ=NaN;
    destroyed.length=0;compressed.clear();flush();
  }
  function clearance(x,z,cx,cz,focus=102){
    let h=86;
    const dx=cx-x,dz=cz-z,len=dx*dx+dz*dz,dist=Math.sqrt(len);
    for(const sector of sectors){
      if((sector.x-cx)**2+(sector.z-cz)**2>(dist+450)**2)continue;
      for(const a of sector.list){
        if(a.tree||a.dead||a.h<25)continue;
        const u=((a.x-x)*dx+(a.z-z)*dz)/len;
        if(u<.27||u>1.31)continue;
        const side=Math.abs((a.x-x)*dz-(a.z-z)*dx)/dist;
        const half=Math.min(52,(a.w+a.l)*.37)+17;
        if(side>half+140)continue;
        const along=Math.max(0,(u-1)*dist-half);
        const edge=Math.hypot(Math.max(0,side-half),along);
        const weight=(1-T.MathUtils.smoothstep(edge,0,140))*T.MathUtils.smoothstep(u,.27,.77);
        const need=focus+(a.h+12-focus)/Math.min(1,u);
        if(need>86)h=Math.max(h,86+weight*(need-86));
      }
    }
    return Math.min(142,h);
  }
  return {hit,update,reset,towers,total,clearance,press,lod,slabs,ruins,sectors};
}

;
'use strict';
// Vehicles follow the two axes of the street grid and stop at alternating junctions.
function traffic(scene,aftermath){
  const T=THREE,r=randomSeed(42091),theta=.16,c=Math.cos(theta),s=Math.sin(theta);
  const count=2500,vehicles=[],palette=[0xe5e4e0,0xd6d4d3,0xb8b8b8,0x343735,0x263041,0x5d6373,0xe2e3df,0xa52f27,0xd39236,0xdbd7ce];
  const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),count*2);
  batch.frustumCulled=false;batch.receiveShadow=true;scene.add(batch);
  const ob=new T.Object3D(),white=new T.Color(0xc3d6da);
  for(let i=0;i<count;i++){
    const lane=window.__CITY__.lanes[Math.floor(r()*window.__CITY__.lanes.length)];
    const u=(i%3)-1,v=(Math.floor(i/3)%3)-1;
    vehicles.push({lane,u,v,hit:0,offset:r()*lane[0],dir:i%2?1:-1,
      bus:i%29===0,axis:i%4>=2,speed:7+7*r(),paint:new T.Color(palette[Math.floor(r()*palette.length)])});
  }
  // Extend the mirrored roads into the annex. Only nearby vehicles evaluate
  // individual lane segments, keeping the same visible instance budget.
  const span=CityBounds.span;
  for(const a of vehicles.slice()){
    for(const u of a.u?[a.u]:[0,-2,2])for(const v of a.v?[a.v]:[0,-2,2]){
      if(u===a.u&&v===a.v)continue;
      vehicles.push({...a,u,v,offset:r()*a.lane[0]});
    }
  }
  for(const a of vehicles){
    a.cx=(c*a.u+s*a.v)*span;a.cz=(c*a.v-s*a.u)*span;
    a.sx=a.u%2?-1:1;a.sz=a.v%2?-1:1;
  }
  const debris=[],glass=new T.Color(0x344759),dark=new T.Color(0x312f2e);
  const turn=new T.Quaternion(),translation=new T.Vector3();
  function update(dt,time,x,z){
    let j=0;
    const broken=aftermath?.count&&aftermath.broken;
    for(const a of vehicles){
      if(a.hit)continue;
      const pts=a.lane,span=pts[0],last=a.offset;
      a.offset=(a.offset+dt*a.speed)%span;
      if(Math.abs(x-a.cx)>2070||Math.abs(z-a.cz)>2070){a.x=a.z=Infinity;continue}
      let d=a.dir===1?a.offset:span-a.offset,dx=0,dz=0,yaw=0;
      for(let i=1;i<pts.length-3;i+=2){
        const x=pts[i+2]-pts[i],z=pts[i+3]-pts[i+1],len=Math.hypot(x,z);
        if(len<.001)continue;
        if(d>len&&i<pts.length-4){d-=len;continue}
        dx=pts[i]+(x*d+z*a.dir*1.32)/len;dz=pts[i+1]+(z*d-x*a.dir*1.32)/len;
        yaw=Math.atan2(x*a.sx,z*a.sz);break;
      }
      const u=a.u*CityBounds.span+dx*.875*a.sx,v=a.v*CityBounds.span+dz*.875*a.sz;
      const nx=c*u+s*v,nz=c*v-s*u;
      if(broken&&Math.abs(x-nx)<=1300&&Math.abs(z-nz)<=1300){
        // Leave a vehicle-length gap before the lip. A lane wrap or a car
        // entering the active area must not spawn a vehicle over the hole.
        const lead=a.dir*((a.bus?8:4)+(a.speed-7)*.66);
        if(broken(nx,nz)||broken(nx+lead*Math.sin(theta+yaw),nz+lead*Math.cos(theta+yaw))){
          if(!((a.x-nx)**2+(a.z-nz)**2<16)||broken(a.x,a.z)){
            a.x=a.z=Infinity;continue;
          }
          a.offset=last;
        }else{a.x=nx;a.z=nz;a.yaw=theta+yaw}
      }else{a.x=nx;a.z=nz;a.yaw=theta+yaw}
      if(j>=count*2-440||Math.abs(x-a.x)>1280||Math.abs(z-a.z)>1280)continue;
      ob.position.set(a.x,.68,a.z);
      ob.rotation.set(0,a.yaw,0);
      const len=a.bus?10.5:4.4;
      ob.scale.set(2.04,a.bus?2:1.17,len);ob.updateMatrix();batch.setMatrixAt(j,ob.matrix);
      batch.setColorAt(j++,a.paint);
      ob.position.y+=a.bus?1.4:.77;
      ob.scale.set(1.84,a.bus?1.13:.61,len*(a.bus?.96:.65));ob.updateMatrix();
      batch.setMatrixAt(j,ob.matrix);batch.setColorAt(j++,a.bus?white:glass);
    }
    for(const a of debris){
      const t=Math.max(0,a.t+=dt),air=Math.min(t,a.flight);
      const b=Math.min(.34,Math.max(0,t-a.flight));
      const y=.97+55*air*(a.flight-air)+47*b*(.34-b);
      const drift=air+.39*b;
      const u=a.x+a.vx*drift,v=a.z+a.vz*drift;
      if(j>count*2-4||Math.abs(x-u)>1300||Math.abs(z-v)>1300)continue;
      ob.rotation.set(a.flip*drift,a.yaw+a.spin*drift,Math.PI*Math.min(1,(air+b)/(a.flight+.34))*a.roll);
      turn.copy(ob.quaternion);
      const py=y-(aftermath?.depth(u,v)||0);
      const piece=(h,w,l,d,color)=>{
        translation.set(0,h,0).applyQuaternion(turn);
        ob.position.set(u,py,v).add(translation);
        ob.scale.set(w,l,d);ob.updateMatrix();
        batch.setMatrixAt(j,ob.matrix);batch.setColorAt(j++,color);
      };
      piece(0,2.08,1.09,a.len,a.paint);
      piece(.74,1.84,.65,.69*a.len,glass);
      piece(1.09,1.86,.14,.53*a.len,a.paint);
      piece(-.58,2.14,.29,a.len*.82,dark);
    }
    batch.count=j;if(j)batch.instanceMatrix.needsUpdate=batch.instanceColor.needsUpdate=true;
  }
  function kick(x,z,power,yaw,parked=[]){
    let count=0,loss=0,tossed=0;
    const send=a=>{
      const dx=a.x-x,dz=a.z-z,d=Math.hypot(dx,dz)||1;
      const side=dx*Math.cos(yaw)-dz*Math.sin(yaw);
      if(Math.abs(side)<51||tossed>=(power?14:7)||r()>.74)return;
      const speed=(power?47:32)*(1+r());
      const flight=(power?1.38:1.06)*(.8+.41*r());
      if(debris.length>=106)debris.shift();
      debris.push({x:a.x,z:a.z,t:-Math.max(0,d-57)/485,vx:dx*speed/d,vz:dz*speed/d,flight,
        flip:(r()>.5?1:-1)*Math.PI*2/(flight+.1326),spin:(r()-.5)*6,roll:(r()>.5?1:-1)*(1+Math.floor(2*r())),
        len:a.bus?10.5:4.68,paint:a.paint||a.color||white,yaw:a.yaw||0});
      tossed++;
    };
    for(const a of vehicles){
      if(!a.hit&&Math.hypot(x-a.x,z-a.z)<(power?217:144)){
        count++;a.hit=1;send(a);
      }
    }
    for(const a of parked)send(a);
    return {count,tossed};
  }
  function reset(){debris.length=0;for(const v of vehicles){v.hit=0;v.x=v.z=Infinity}}
  return {update,kick,reset,get airborne(){return debris.filter(a=>a.t>0&&a.t<a.flight).length}};
}

;
'use strict';
// An RGBA atlas ray-marched offline through eight density volumes.
async function makeEffects(scene,aftermath,legs=[]){
  const T=THREE,rand=randomSeed(913),max=2160;
  const {data:encoded,N}=volumes;
  const raw=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const img=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const atlas=new T.DataTexture(img,4*N,2*N,T.RGBAFormat);
  atlas.minFilter=T.LinearMipmapLinearFilter;atlas.magFilter=T.LinearFilter;atlas.generateMipmaps=true;atlas.needsUpdate=true;
  const base=new T.PlaneGeometry(1,1);
  const g=new T.InstancedBufferGeometry();g.index=base.index;g.attributes={...base.attributes};
  function attr(key){const a=new T.InstancedBufferAttribute(new Float32Array(max*4),4);g.setAttribute(key,a);return a}
  const data=attr('cloud'),params=attr('params'),gust=attr('gust');
  // Advect density with two decorrelated octaves of smoothly interpolated flow.
  const stream=randomSeed(932),flow=new T.DataTexture(Uint8Array.from({length:128*128*4},()=>stream()*255),128,128,T.RGBAFormat);
  flow.wrapS=flow.wrapT=T.RepeatWrapping;flow.minFilter=flow.magFilter=T.LinearFilter;flow.needsUpdate=true;
  const sm=new T.ShaderMaterial({uniforms:{atlas:{value:atlas},flow:{value:flow},flowTime:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 cloud,params,gust;
      varying vec2 st;
      varying vec3 light;
      varying vec3 extent;
      varying vec2 eddy;
      varying vec3 lighting;
      void main(){
        st=(uv*.98+.01+vec2(mod(params.w,4.),floor(params.w/4.)))*vec2(.25,.5);
        vec4 mv=viewMatrix*vec4(cloud.xyz,1.);
        vec2 p=position.xy*cloud.w;
        float a=params.z;
        vec2 offset=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
        // Short, ground-hugging pressure sheets become rounder as they roll up.
        offset.y*=mix(gust.x,1.,abs(viewMatrix[1].z));
        offset.x+=offset.y*gust.z;
        mv.xy+=offset;
        vec2 projectedSun=(viewMatrix*vec4(.56,1.13,-1.04,0.)).xy;
        lighting=vec3(dot(offset/cloud.w,projectedSun),gust.y,gust.w);
        extent=vec3(-mv.z,cloud.w,cloud.y+dot(offset,viewMatrix[1].xy));
        eddy=(uv-.5)*6.8+params.w*vec2(8.78,22.9)+vec2(.76,-.57)*a;
        light=vec3(params.xy,smoothstep(0.,5200.,-mv.z));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying vec2 st;
      varying vec3 light;
      varying vec3 extent;
      varying vec2 eddy;
      varying vec3 lighting;
      uniform sampler2D atlas,flow;
      uniform float flowTime;
      #ifdef SOFT_DUST
        uniform sampler2D depthTex,skinMask;
        uniform vec2 clip,screen;
      #endif
      void main(){
        vec2 tile=vec2(4.,2.),cell=st*tile;
        vec2 plane=fract(cell)-.5;
        if(dot(plane,plane)>.249)discard;
        float sec=flowTime*(.74+.71*lighting.z);
        vec2 q=eddy+vec2(.41,-.82)*sec;
        vec2 bend=vec2(-plane.y,plane.x)*(.28+.37*lighting.z);
        q+=bend*2.4;
        vec4 curl=texture2D(flow,q/128.)-.5;
        vec4 finer=texture2D(flow,(q*3.24+1.3*curl.ba+sec*vec2(-1.15,.42))/128.)-.5;
        vec2 advected=plane+curl.rg*.113+finer.rg*.048+bend*curl.a*.51;
        vec4 c=texture2D(atlas,(floor(cell)+clamp(advected+.5,vec2(.014),vec2(.986)))/tile);
        float roll=clamp(.52+lighting.x+.29*curl.z+.17*finer.z,0.,1.);
        vec3 scatter=mix(vec3(.38,.374,.383),vec3(1.49,1.35,1.16),roll);
        c.rgb*=scatter*(1.+.28*curl.z+.19*finer.z);
        c.rgb*=.72+.28*smoothstep(2.,27.,extent.z);
        c.rgb=mix(c.rgb,c.rgb*vec3(.77,.722,.674),lighting.y);
        float coverage=(1.-smoothstep(.38,.495,length(plane)))*(1.+.26*finer.a);
        coverage*=smoothstep(-.55,1.02,extent.z);
        
        #ifdef SOFT_DUST
          float z=texture2D(depthTex,gl_FragCoord.xy/screen).r;
          float gap=clip.x*clip.y/(clip.y-z*(clip.y-clip.x))-extent.x;
          if(lighting.y<-.01&&lighting.y> -4.5){
            float skin=1.-smoothstep(.045,.31,abs(texture2D(skinMask,gl_FragCoord.xy/screen).a-.37));
            coverage*=smoothstep(0.,max(3.,extent.y*(.27+.91*skin)),gap)*(1.-.68*skin);
          }else coverage*=smoothstep(-.094*c.a*extent.y,max(2.,.21*extent.y),gap);
        #else
          coverage*=smoothstep(-.3,max(2.,.12*extent.y),extent.z);
        #endif
        if(lighting.y< -4.5){
          float temp=clamp(light.y+.49*curl.r+.29*finer.y-.9*length(plane),0.,1.);
          vec3 coal=mix(vec3(.048,.04,.035),vec3(1.52,.198,.01),smoothstep(.09,.52,temp));
          gl_FragColor=vec4(mix(coal,vec3(2.3,1.25,.31),smoothstep(.47,.86,temp)),coverage*c.a*light.x);
        }else if(lighting.y<-.01){
          // Black smoke has a dense carbon core, ragged, light-catching edges,
          // and gets thinner as air mixes in above the roof line.
          float density=1.-smoothstep(.035,.43,length(advected));
          float alpha=clamp(c.a*1.64+.64*density+.16*curl.x,0.,1.);
          float sunlit=.019+.11*roll*roll+.042*curl.z+.028*finer.r+.066*(-lighting.y-1.);
          vec3 smoke=mix(vec3(.009,.011,.014),vec3(.89,.91,.95)*sunlit,1.-density*.68);
          gl_FragColor=vec4(mix(smoke,vec3(.61,.69,.75),light.z*.54),alpha*coverage*light.x);
        }else{
          gl_FragColor=vec4(mix(c.rgb*light.y,vec3(.65,.79,.9),light.z),c.a*light.x*coverage);
        }
        gl_FragColor.a=clamp(gl_FragColor.a,0.,1.);
        gl_FragColor.rgb=max(gl_FragColor.rgb,vec3(0.));
        #include <colorspace_fragment>
      }`});
  const bill=new T.Mesh(g,sm);g.instanceCount=0;bill.frustumCulled=false;bill.renderOrder=5;scene.add(bill);
  const bits=new T.InstancedMesh(new T.OctahedronGeometry(.69),new T.MeshLambertMaterial(),1400);
  bits.count=0;bits.receiveShadow=true;bits.frustumCulled=false;scene.add(bits);
  const flakes=[],puffs=[],dummy=new T.Object3D();
  const glass=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2400);
  glass.frustumCulled=false;glass.count=0;scene.add(glass);
  const glints=[],mirror=new T.Color(),cool=new T.Color(0x7391a9),spark=new T.Color(0xfff6e3).multiplyScalar(2.1);
  const shardRandom=randomSeed(19751);
  // Wall panels take a slower ballistic arc than spray and can bounce once.
  const panels=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),920);
  panels.count=0;panels.frustumCulled=false;panels.castShadow=panels.receiveShadow=true;
  panels.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(panels);
  const sheets=[],materials=[0xc5bfb5,0x4e5459,0xb1ada2,0x7b8588,0x555454,0x919ba1].map(c=>new T.Color(c));
  const gravel=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial(),9500);
  aftermath?.receive(gravel.material);
  gravel.count=0;gravel.receiveShadow=true;gravel.frustumCulled=false;scene.add(gravel);
  let cursor=0;
  function burst(x,z,yaw,power){
    const s=Math.sin(yaw),c=Math.cos(yaw),rho=power?2.2:1;
    // Ground-hugging bow wave and slower columns at the heel.
    const count=power?154:84;
    for(let i=0;i<count;i++){
      const along=rand()*225-30,theta=(rand()-.5)*Math.PI*(along<0||along>158?2:.77)+(i%2)*Math.PI+yaw;
      const dx=Math.cos(theta),dz=-Math.sin(theta);
      const front=i%3===0;
      const r0=(25+rand()*30)*rho,v=(front?62+rand()*89:14+rand()*42)*Math.sqrt(rho);
      const scale=(34+rand()**1.6*83)*Math.sqrt(rho)*(along>108?.47:1);
      puffs.push({x:x+s*along+dx*r0,z:z+c*along+dz*r0,dx:dx*v,dz:dz*v,y:4+rand()*13,
        t:-rand()*.16-(front?0:.095),life:front?.97+rand()*1.42:2.7+rand()*3.1,scale,rise:scale*(front?.11:.26+rand()*.5),seed:rand(),front,
        spin:rand()-.5,shade:(front?.74:.51)+rand()*.63,tile:Math.floor(rand()*8)});
    }
    for(let i=0;i<(power?21:11);i++){
      const a=rand()*6.283,delta=rand()*155-40,r=53*rho,sc=(42+68*rand())*Math.sqrt(rho);
      puffs.push({x:x+delta*s+Math.cos(a)*r,z:z+delta*c+Math.sin(a)*r,dx:Math.cos(a)*39,dz:Math.sin(a)*39,y:3,
        t:-.21-rand()*.32,life:4.65+rand()*2.5,scale:sc,rise:sc*.68,seed:rand(),spin:rand()-.5,
        shade:.44+rand()*.65,tile:Math.floor(rand()*8)});
    }
    for(let i=0;i<220*rho;i++){
      const along=rand()*232-41,a=rand()*Math.PI*2,dx=Math.cos(a),dz=Math.sin(a),r=(22+rand()*34)*rho;
      const speed=(22+rand()*69)*Math.sqrt(rho);
      const color=new T.Color().setScalar(.068+rand()*.29);
      const px=x+s*along,pz=z+c*along;
      flakes.push({x:px+dx*r,z:pz+dz*r,dx:dx*speed,dz:dz*speed,vy:8+rand()*93*Math.sqrt(rho),
        y:3+rand()*17,t:0,sz:.16+rand()**3*1.36,color});
      for(let q=0;q<2;q++){
        const w=.38+rand()**2*3.45,offset=rand()*91*rho;
        dummy.position.set(px+dx*offset,rand()*2,pz+dz*offset);
        dummy.scale.set(w*1.4,w*.65,w);dummy.rotation.set(rand(),rand()*3,rand());dummy.updateMatrix();
        gravel.setMatrixAt(cursor,dummy.matrix);gravel.setColorAt(cursor,color);
        cursor=(cursor+1)%9500;gravel.count=Math.min(9500,gravel.count+1);
      }
    }
    gravel.instanceMatrix.needsUpdate=gravel.instanceColor.needsUpdate=true;
  }
  // Every struck roof sheds concrete spalls and a pulse of pulverised material.
  function chip(x,y,z,ux=0,uz=0,strong=false,secondary=false){
    // Eject through the shearing edge. Glass tumbles independently of the
    // concrete and only catches light on brief, properly aligned turns.
    const r=Math.min(35,8+.33*y);
    const jets=secondary?2:y>32?4:2;
    for(let i=0;i<jets;i++){
      const a=rand()*6.283,speed=10+rand()*26,sz=r*(.84+rand());
      const lead=secondary||i===0;
      puffs.push({x,z,dx:ux*34+Math.cos(a)*speed,dz:uz*34+Math.sin(a)*speed,y:y*(lead?.91:.34+.43*rand()),
        t:-.045*rand()-(lead?.023:.12),life:lead?.86+rand()*1.12:1.43+rand()*1.6,scale:sz,rise:sz*.41+6,seed:rand(),
        spin:rand()-.5,shade:lead?.29+rand()*.44:.41+rand()*.58,tile:Math.floor(rand()*8),jet:lead});
    }
    if(y<12&&!strong&&!secondary)return;
    for(let i=0;i<(secondary?4:y>26?9:4);i++){
      const a=rand()*6.283,spd=8+rand()*38;
      flakes.push({x,z,y:y*(.51+.5*rand()),dx:Math.cos(a)*spd+ux*15,dz:Math.sin(a)*spd+uz*15,
        vy:8+rand()*22,t:0,sz:.14+rand()**2*(strong?1.48:.79),color:new T.Color().setScalar(.1+rand()*.39)});
    }
    const R=shardRandom;
    if(y>14){
      const count=secondary?2:y>38?6:3;
      for(let i=0;i<count&&sheets.length<920;i++){
        const spread=(R()-.5)*1.4,speed=(strong?30:21)+R()*49;
        const w=.7+R()**1.4*Math.min(3.5,y*.075);
        sheets.push({x:x+uz*spread*8,y:y*(.78+.19*R()),z:z-ux*spread*8,
          vx:(ux+spread*uz)*speed,vz:(uz-spread*ux)*speed,vy:7+R()*32,
          angle:Math.atan2(ux,uz),t:0,spin:(R()-.5)*13,w,h:.26+R()*.72,
          depth:i%3===0?.54:w*(.42+.41*R()),color:materials[Math.floor(R()*materials.length)]});
      }
    }
    for(let i=0;i<(secondary?9:y>35?16:5)&&glints.length<2400;i++){
      const spread=R()-.5,v=R()*65+21;
      glints.push({x:x+ux*3+uz*spread*9,y:y*(.7+.32*R()),z:z+uz*3-ux*spread*9,t:-R()*.07,
        dx:v*(ux+1.6*uz*spread),dz:v*(uz-1.6*ux*spread),vy:-3+R()*55,
        spin:9+R()*13,phase:R()*6.28,size:.24+R()**2*(y>20?1.12:.67)});
    }
  }
  const smokeRand=randomSeed(105079);
  // Ground fires stop feeding a plume while covered. Test against the current
  // pose, including toe pitch and the leaning shin, before sorting any sprites.
  function covered(x,z,y,pad=0){
    for(const {bounds:b} of legs){
      const dx=x-b.x,dz=z-b.z,u=dx*b.c-dz*b.s,v=dx*b.s+dz*b.c,dy=y-79.4-b.lift;
      if(Math.abs(u)>62+pad||dy< -89-pad)continue;
      const cp=Math.cos(b.pitch),sp=Math.sin(b.pitch);
      const h=dy*cp+v*sp,t=v*cp-dy*sp;
      if(h> -87-pad&&h<32-.37*Math.max(0,t)-.1*Math.max(0,t-110)+pad&&t> -53-pad&&t<205+pad&&Math.abs(u)<(t>65?57:48)+pad)return true;
      if(dy> -51-pad&&Math.hypot(u,v-dy*Math.tan(b.shin))<51+pad)return true;
    }
    return false;
  }
  function smoke(x,z,size,site){
    const r=smokeRand,kind=site.kind;
    const scale=size*(1.22+.71*r())*[.91,1.16,1.71,.83][kind];
    puffs.push({x:x+size*(r()-.5)*.48,z:z+size*(r()-.5)*.48,dx:2+r()*6,dz:-1-r()*6,y:3+size*.17,t:0,
      life:[3.2,5.3,6.7,2.6][kind]*(.78+r()*.49),scale,rise:(58+size*2+r()*42)*[.82,1.26,.57,.76][kind],
      lean:site.lean,seed:r(),kind,spin:r()-.5,shade:.076+.077*r(),tile:Math.floor(r()*8),soot:true});
  }
  function exhaust(x,y,z){
    const r=smokeRand;
    puffs.push({x,y,z,dx:r()-.5,dz:r()-.5,t:0,life:.48+.49*r(),scale:2.84+r()*1.76,
      rise:1,seed:r(),spin:r()-.5,shade:1.87,tile:Math.floor(r()*8),jet:false});
  }
  function flash(x,y,z,size){
    for(let i=0;i<7;i++){
      const r=smokeRand;
      puffs.push({x,y,z,dx:(r()-.5)*size*3,dz:(r()-.5)*size*3,t:0,life:.43+.31*r(),
        scale:size*(2.9+1.5*r()),rise:size*(.5+1.3*r()),seed:r(),spin:r()-.5,shade:.87,tile:Math.floor(r()*8),flash:true});
    }
  }
  function explode(x,z,size){
    const r=smokeRand;
    for(let i=0;i<9;i++){
      const angle=r()*6.28;
      puffs.push({x,z,y:6+size*r()*.46,dx:Math.cos(angle)*size,dz:Math.sin(angle)*size,
        t:-r()*.12,life:.39+r()*.61,scale:size*(1.65+r()),rise:size*(.77+r()),seed:r(),spin:r()-.5,
        shade:1,tile:Math.floor(r()*8),flash:true});
    }
    chip(x,13,z,0,0,true,true);
  }
  const jumping=new Map(),piece=new T.Matrix4(),rock=new T.Object3D(),toss=randomSeed(195);
  function quake(f,power,ruins){
    // Pick existing rubble, retain the exact instance id and restore its
    // transform at rest. Never clone a pile or give the entire street a bounce.
    for(const mesh of [gravel,ruins]){
      const arr=mesh.instanceMatrix.array,rad=power?238:154,c=Math.cos(f.yaw),s=Math.sin(f.yaw);
      for(let i=mesh.count-1;i>=0&&jumping.size<(power?210:115);i--){
        const j=i*16,dx=arr[j+12]-f.x,dz=arr[j+14]-f.z;
        if(Math.abs(dx)>rad+200||Math.abs(dz)>rad+200)continue;
        const id=i+(mesh===gravel?0:10000),u=dx*c-dz*s,v=dx*s+dz*c;
        const dist=Math.hypot(u,v-Math.max(-18,Math.min(174,v)));
        if(dist<51||dist>rad||jumping.has(id)||toss()>.34)continue;
        const width=Math.hypot(arr[j],arr[j+1],arr[j+2]);
        if(width>(power?5.4:3.5))continue;
        mesh.getMatrixAt(i,piece);
        piece.decompose(rock.position,rock.quaternion,rock.scale);
        const strength=(1-dist/rad)**.66*(power?1.55:1),duration=(.55+toss()*.8)*strength;
        jumping.set(id,{i,mesh,t:-(dist-51)/369,duration,spin:(toss()-.5)*13,drift:(u>0?1:-1)*(9+toss()*13),
          c,s,start:rock.position.clone(),rot:rock.rotation.clone(),scale:rock.scale.clone(),lastX:arr[j+12]});
      }
    }
  }
  function bounce(dt){
    for(const [id,a] of jumping){
      if((a.t+=dt)<0)continue;
      const mesh=a.mesh;
      if(a.lastX!==mesh.instanceMatrix.array[a.i*16+12]){jumping.delete(id);continue}
      const t=Math.min(a.duration,a.t),u=Math.min(.23,Math.max(0,a.t-t)),r=t+.31*u;
      rock.position.copy(a.start);
      rock.position.x+=r*a.c*a.drift;rock.position.z-=r*a.s*a.drift;
      rock.position.y+=74*t*(a.duration-t)+44*u*(.23-u);
      rock.rotation.copy(a.rot);rock.rotation.x+=r*a.spin;rock.rotation.y+=.53*r*a.spin;
      rock.scale.copy(a.scale);rock.updateMatrix();mesh.setMatrixAt(a.i,rock.matrix);
      a.lastX=mesh.instanceMatrix.array[a.i*16+12];mesh.instanceMatrix.needsUpdate=true;
      if(u>=.23)jumping.delete(id);
    }
  }
  const forward=new T.Vector3();
  function update(dt,camera){
    bounce(dt);
    sm.uniforms.flowTime.value+=dt;camera.getWorldDirection(forward);
    let n=0;
    for(let i=sheets.length-1;i>=0;i--){
      const a=sheets[i];
      a.t+=dt;a.x+=a.vx*dt;a.z+=a.vz*dt;
      a.y+=dt*(a.vy-77*dt);a.vy-=154*dt;
      if(a.y<1){
        if(a.bounced){sheets[i]=sheets[sheets.length-1];sheets.pop();continue}
        a.bounced=true;a.y=1;a.vy*=-.24;a.vx*=.46;a.vz*=.46;
      }
      const angle=a.t*a.spin;
      dummy.position.set(a.x,a.y,a.z);
      dummy.rotation.set(angle,a.angle+.37*angle,.34+angle*.63,'YXZ');
      dummy.scale.set(a.w,a.h,a.depth);dummy.updateMatrix();
      panels.setMatrixAt(n,dummy.matrix);panels.setColorAt(n++,a.color);
    }
    panels.count=n;if(n)panels.instanceMatrix.needsUpdate=panels.instanceColor.needsUpdate=true;
    n=0;
    for(let i=glints.length-1;i>=0;i--){
      const a=glints[i],t=a.t+=dt;
      if(t<0)continue;
      const y=a.y+t*(a.vy-71*t);
      if(y<=.43){glints[i]=glints[glints.length-1];glints.pop();continue}
      const tilt=a.phase+a.spin*t,gleam=Math.max(0,Math.cos(tilt))**28;
      dummy.position.set(a.x+t*a.dx,y,a.z+t*a.dz);
      dummy.rotation.set(tilt,tilt*.621,tilt*1.37);
      dummy.scale.set(a.size*.64,a.size,.053);dummy.updateMatrix();
      glass.setMatrixAt(n,dummy.matrix);
      glass.setColorAt(n++,mirror.copy(cool).multiplyScalar(.52).lerp(spark,gleam));
    }
    glass.count=n;if(n)glass.instanceMatrix.needsUpdate=glass.instanceColor.needsUpdate=true;
    n=0;
    for(let i=flakes.length-1;i>=0;i--){
      const a=flakes[i];a.t+=dt;const u=a.t,y=a.y+a.vy*u-60*u*u;
      if(y<1){flakes[i]=flakes[flakes.length-1];flakes.pop();continue}
      if(n>=1400)continue;
      dummy.position.set(a.x+a.dx*u,y,a.z+a.dz*u);
      dummy.rotation.set(u*4.4,a.sz+u*6.2,a.sz);dummy.scale.set(a.sz*1.7,a.sz,a.sz*.67);dummy.updateMatrix();
      bits.setMatrixAt(n,dummy.matrix);bits.setColorAt(n++,a.color);
    }
    bits.count=n;if(n)bits.instanceMatrix.needsUpdate=bits.instanceColor.needsUpdate=true;
    for(let i=puffs.length-1;i>=0;i--){
      const p=puffs[i];p.t+=dt;if(p.t>=p.life){puffs[i]=puffs[puffs.length-1];puffs.pop();continue}
      const d=1-Math.exp(-(p.front?2.75:1.25)*Math.max(p.t,0));
      const angle=p.seed*29+p.t*(p.front?4.53:2.26),roll=d*Math.min(16,p.scale*.19);
      const curl=Math.sin(angle)*roll,drop=p.jet?Math.min(.78*p.y,Math.max(0,p.t)*52):0;
      p.px=p.x+p.dx*d+p.t*4+curl;p.pz=p.z+p.dz*d+roll*Math.cos(angle*.7);
      p.py=Math.max(1.7,p.y*(p.front?.58:1)-drop+p.rise*Math.pow(Math.max(0,p.t)/p.life,.71)+.71*roll*Math.cos(angle));
      if(p.soot){
        p.px+=p.t*(4.1+p.seed*2.2+p.t*1.1)*p.lean;p.pz-=p.t*3.2*p.lean;
        p.py=p.y+p.rise*(p.t/p.life)+roll*.43*Math.cos(angle);
      }
      p.dist=forward.x*p.px+forward.y*p.py+forward.z*p.pz;
    }
    puffs.sort((a,b)=>b.dist-a.dist);n=0;
    for(const p of puffs){
      if(n>=max)break;
      if(p.t<0)continue;
      const u=p.t/p.life,f=1-Math.exp(-p.t*(p.jet?12:p.front?9:4.1));
      data.setXYZW(n,p.px,p.py,p.pz,p.scale*(p.soot?.51+1.87*u:.16+f*.57+u*.85));
      if(p.flash){
        gust.setXYZW(n,.77+u*.3,-5,p.spin,p.seed);
        params.setXYZW(n++,1.28*Math.sin(u*Math.PI)**.48,1.14-1.17*u,p.spin*u*4,p.tile);continue;
      }
      if(p.soot){
        const blocked=covered(p.px,p.pz,p.py,p.scale*(.26+u*.44));
        p.visible=T.MathUtils.lerp(p.visible??(blocked?0:1),blocked?0:1,1-Math.exp(-dt*(blocked?24:6)));
        if(p.visible<.02)continue;
      }
      const shape=p.front?.31+.49*u:p.jet?.51+.52*u:.76+.22*u;
      gust.setXYZW(n,shape,p.soot?[-1.5,-1,-3,-1.8][p.kind]:p.jet?1-u:0,p.spin*(1-u)*.71,p.seed);
      params.setXYZW(n,p.soot?p.visible*[.89,1.14,.55,.71][p.kind]*Math.min(1,p.t*8)*(1-u)**1.22:(p.front?.72:p.jet?.47:.56)*f*(1-u)**1.94,
        p.shade*(.83+.41*Math.min(1,p.py/50))+(p.soot?.19:.24)*u,p.spin*(.46+u*4.67),p.tile);n++;
    }
    g.instanceCount=n;data.needsUpdate=params.needsUpdate=gust.needsUpdate=true;
  }
  function reset(){jumping.clear();sm.uniforms.flowTime.value=0;sheets.length=panels.count=glints.length=glass.count=flakes.length=puffs.length=bits.count=cursor=gravel.count=g.instanceCount=0}
  return {quake,covered,exhaust,flash,explode,burst,chip,smoke,update,reset,bill,glass,get jumping(){return jumping.size},get smokeCount(){return puffs.filter(p=>p.soot).length}};
}

;
'use strict';
// A small depth-aware contact pass to keep the building bases and feet grounded.
function makeComposite(view,dust,width=1.64){
  const T=THREE,{camera,renderer,scene}=view;
  const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(1,1)});
  const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1),size=new T.Vector2();
  // Perspective version of Humanoit's 17-sample Separable SSS profile.
  // The skin shader reserves a fractional alpha tag in the offscreen buffer.
  // Reject buildings and dust, and weight both filter axes by camera-space depth.
  window.useSkinPass=true;
  const half=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false});
  const common={
    depthTex:{value:target.depthTexture},screen:{value:size},
    k17:{value:petite.profile.map(v=>new T.Vector4(...v))},
    clip:{value:new T.Vector2(camera.near,camera.far)}
  };
  // Sample the resolved scene depth from a separate pass, so plumes taper
  // into the ground, facades and limbs without a hard intersection line.
  const clouds=new T.Scene();
  clouds.add(dust);
  dust.material.defines={SOFT_DUST:1};
  dust.material.depthTest=false;
  dust.material.uniforms.skinMask={value:target.texture};
  for(const key of ['depthTex','clip','screen'])dust.material.uniforms[key]=common[key];
  const source=`
    varying vec2 st;
    uniform sampler2D pic,depthTex;
    uniform vec2 screen,clip;
    uniform vec4 k17[17];
    float depth(vec2 uv){return clip.x*clip.y/(clip.y-texture2D(depthTex,uv).r*(clip.y-clip.x));}
    vec3 diffuse(vec2 uv,vec4 center,vec2 axis,float z){
      if(abs(center.a-.37)>.022)return center.rgb;
      vec3 sum=center.rgb*k17[0].rgb;
      vec2 stride=axis*${width.toFixed(3)}*screen.y/(max(80.,z)*screen);
      for(int i=1;i<17;i++){
        vec2 q=uv+k17[i].w*stride;
        vec4 value=texture2D(pic,q);
        float gate=1.-smoothstep(3.7,14.,abs(z-depth(q)));
        gate*=1.-smoothstep(.01,.09,abs(value.a-.37));
        sum+=mix(center.rgb,value.rgb,gate)*k17[i].rgb;
      }
      return mix(center.rgb,sum,.87);
    }`;
  const horizontal=new T.ShaderMaterial({depthTest:false,depthWrite:false,
    uniforms:{...common,pic:{value:target.texture}},
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:source+'void main(){vec4 p=texture2D(pic,st);gl_FragColor=vec4(diffuse(st,p,vec2(1.,0.),depth(st)),p.a);}'});
  const shader=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{...common,pic:{value:half.texture}},
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:source+`
      void main(){
        float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float z=depth(st);
        vec3 c=diffuse(st,texture2D(pic,st),vec2(0.,1.),z);
        if(z<3300.){
          float occ=0.;
          vec2 dir=vec2(cos(noise*3.14),sin(noise*3.14));
          float px=clamp(screen.y*${(width<1?1.4:13).toFixed(1)}/z,4.,32.);
          for(int i=1;i<=7;i++){
            vec2 off=dir*(float(i)*.135*px)/screen;
            vec2 dz=z-vec2(depth(st+off),depth(st-off));
            vec2 a=smoothstep(vec2(.7),vec2(4.8),dz)*(1.-smoothstep(vec2(14.),vec2(60.),dz));
            occ+=max(0.,a.x+a.y-.63*smoothstep(2.,10.,-min(dz.x,dz.y)));
            dir=mat2(.3624,.932,-.932,.3624)*dir;
          }
          c*=1.-min(.44,occ*.068)*(1.-smoothstep(1400.,3300.,z));
        }
        vec3 glow=vec3(0.);
        for(int k=0;k<4;k++){
          vec2 dd=vec2(k%2==0?-1.:1.,k<2?-1.:1.)*3.8/screen;
          glow+=max(texture2D(pic,st+dd).rgb-.77,vec3(0.));
        }
        c+=glow*.084;
        float l=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(l),c,1.075);
        c=max(c*vec3(.99,1.016,1.04)-vec3(.009,.004,.001),vec3(0.));
        c+=vec3(.003,.008,.016)*(1.-smoothstep(.0,.28,l));
        c*=1.059-.24*dot(st-.5,st-.5);
        c=mix(c,1.-.23*exp(-max(vec3(0.),c-.77)*3.9),smoothstep(vec3(.77),vec3(.94),c));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(noise-.5)*.012;
      }`});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),shader);screen.add(quad);
  return function(){
    renderer.getDrawingBufferSize(size);
    target.setSize(size.x,size.y);half.setSize(size.x,size.y);
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    quad.material=horizontal;renderer.setRenderTarget(half);renderer.render(screen,ortho);
    if(dust.geometry.instanceCount){
      renderer.autoClear=false;renderer.render(clouds,camera);renderer.autoClear=true;
    }
    quad.material=shader;renderer.setRenderTarget(null);renderer.render(screen,ortho);
  };
}

;
'use strict';
function walker(legs,impact,limit,opt){
  opt=opt||{};
  const sin=Math.sin,cos=Math.cos,mix=THREE.MathUtils.lerp,clamp=THREE.MathUtils.clamp;
  const smooth=t=>t*t*(3-2*t),wrap=r=>Math.atan2(sin(r),cos(r));
  const body={x:0,z:0,yaw:0}, feet=legs.map(l=>({side:l.side})); limit=limit||CityBounds.limit;
  // —— 模型适配参数：默认沿用原设定，巨物模式按该模型真实比例传入 ——
  const STANCE=opt.stance??75, STRIDE=opt.stride??213, REACH=opt.reach??97;
  const LEGLEN=opt.legLen??808, DUR=opt.duration??.91, PDUR=opt.powerDuration??1.17, VDUR=opt.pivotDuration??.53;
  const K=opt.kLeg??1, F=opt.kFoot??1, FZ=opt.footZ??104, EDGE=opt.edge??47, MINGAP=opt.minGap??124;
  const velocity={x:0,z:0};
  const axes=feet.map(()=>({}));
  let next=1,move=null,settle=0,lastPower=false;
  const ramp=(t,a,b)=>smooth(clamp((t-a)/(b-a),0,1));
  function reset(){
    Object.assign(body,{x:0,z:0,yaw:0});
    for(const f of feet)Object.assign(f,{x:STANCE*f.side,z:-FZ*f.side,yaw:f.side*.044});
    next=1;move=null;settle=0;velocity.x=velocity.z=0;lastPower=false;
  }
  reset();
  // Support of the measured forefoot, toe, heel and ankle in the separating
  // plane. A heading change can cross the supporting toes even when ankles clear.
  const hull=opt.hull||[[-36,-40],[-15,-53],[34,-46],[55,96],[53,151],[21,189],[-14,206],[-36,201],[-45,141],[-44,99]];
  function extent(yaw,side,n){
    const a=cos(yaw-n)*side,b=sin(yaw-n);
    let edge=EDGE;
    for(const v of hull)edge=Math.max(edge,a*v[0]+b*v[1]);
    return edge;
  }
  function path(m,t,f){
    const u=smooth(t),sweep=smooth(clamp((t-.04)/.92,0,1));
    const direction=m.last.yaw+m.turn*u;
    const arc=sin(Math.PI*sweep)*m.side*(18+Math.abs(m.turn)*25);
    f.x=mix(m.from.x,m.x,sweep)+arc*cos(direction);
    f.z=mix(m.from.z,m.z,sweep)-arc*sin(direction);
    f.yaw=m.from.yaw+wrap(m.yaw+m.side*.044-m.from.yaw)*sweep;
    return direction;
  }
  function plan(m,anchor){
    const f={side:m.side},samples=48,need=[],clearance=[];
    // Search the support planes ahead of time. A smooth majorant anticipates
    // the obstruction, avoiding a frame-by-frame snap when the closest toe changes.
    for(let i=0;i<=samples;i++){
      const t=i/samples,direction=path(m,t,f);
      let offset=Infinity;
      for(let j=-14;j<=14;j++){
        const delta=j*.087,n=direction+delta+(m.side<0?Math.PI:0);
        const w=extent(f.yaw,f.side,n+Math.PI)+extent(anchor.yaw,anchor.side,n);
        const gap=(f.x-anchor.x)*cos(n)-(f.z-anchor.z)*sin(n);
        offset=Math.min(offset,(Math.max(MINGAP,w+12*K)-gap)/cos(delta));
      }
      need.push(Math.max(0,offset));
    }
    for(let i=0;i<=samples;i++){
      let highest=0;
      for(let j=0;j<=samples;j++)highest=Math.max(highest,need[j]-1.12*(i-j)**2);
      clearance.push(highest);
    }
    const blur=clearance.map((v,i)=>Math.max(need[i],(2*v+(clearance[i-1]??v)+(clearance[i+1]??v))*.25));
    m.avoid=t=>{
      const a=t*samples,k=Math.min(samples-1,Math.floor(a));
      return mix(blur[k],blur[k+1],a-k)*ramp(t,0,.095);
    };
  }
  function start(command){
    const f=feet[next],planted=feet[1-next];
    const diff=wrap(command.yaw-body.yaw);
    const turn=clamp(diff,-1.09,1.09),yaw=body.yaw+turn;
    const pivot=Math.abs(diff)>1.12;
    let length=pivot?14*K:Math.min(STRIDE,command.distance??STRIDE)*(1-.28*Math.abs(turn));
    const cx=clamp(body.x+sin(yaw)*length,-limit,limit),cz=clamp(body.z+cos(yaw)*length,-limit,limit);
    const aiming=command.aim&&!pivot&&Math.abs(diff)<.55;
    const reach=pivot?20*K:aiming?58*F:REACH;
    // Move the final foot inward so the chosen parcel meets the ball of the foot.
    const halfWidth=aiming?37*F:STANCE;
    let x=cx+sin(yaw)*reach+cos(yaw)*halfWidth*f.side,z=cz+cos(yaw)*reach-sin(yaw)*halfWidth*f.side;
    const power=!!command.power&&!pivot;
    move={side:f.side,from:{...f},last:{...body},x,z,cx,cz,yaw,power,turn,pivot,t:0,
      duration:pivot?VDUR:power?PDUR:DUR};
    move.vx=velocity.x;move.vz=velocity.z;
    plan(move,planted);
    return power;
  }
  function animate(dt,command){
    let used=false;
    settle=Math.max(0,settle-dt);
    if(!move&&command)used=start(command);
    const f=feet[next];
    let phase=0,lift=0,pitch=0,flex=0,landed=false,advance=0,hipRise=0;
    if(move){
      const m=move;
      phase=Math.min(1,(m.t+=dt)/m.duration);
      const u=smooth(phase),direction=path(m,phase,f);
      const offset=m.avoid(phase)*f.side;
      f.x+=offset*cos(direction);f.z-=offset*sin(direction);
      // Join the body trajectories with matching tangents on a continuous walk.
      // Ease off only on a change of direction, a stop, or a powered plant.
      const follow=command&&!m.pivot&&!m.power?Math.max(0,cos(wrap(command.yaw-m.yaw))):0;
      m.continue=m.continue===undefined?follow:mix(m.continue,follow,1-Math.exp(-dt*16));
      const a=phase*(1-phase)**2*m.duration,b=phase*phase*(1-phase)*m.continue;
      body.x=mix(m.last.x,m.cx,u-b)+a*m.vx;
      body.z=mix(m.last.z,m.cz,u-b)+a*m.vz;
      body.yaw=direction;
      if(phase>=1){
        velocity.x=m.continue*(m.cx-m.last.x)/m.duration;
        velocity.z=m.continue*(m.cz-m.last.z)/m.duration;
      }
      // Roll over the ball first. Compensate the ankle translation so
      // the tips do not skid backwards while they are still supporting load.
      const stride=m.pivot?.42:clamp(Math.hypot(m.x-m.from.x,m.z-m.from.z)/(STRIDE*1.76),.57,1);
      const release=ramp(phase,.115,.385);
      const kick=(m.power?.62:.71)*stride*ramp(phase,0,.37)*(1-ramp(phase,.37,.76));
      const heel=(m.power?.046:.126)*ramp(phase,.62,.84)*(1-ramp(phase,.84,1));
      pitch=kick-heel;
      flex=kick*(1-.94*release)+.089*ramp(phase,.61,.805)*(1-ramp(phase,.864,1));
      const pivotShift=(139*(1-cos(kick))+63*sin(kick))*K;
      advance=pivotShift*(1-ramp(phase,.15,.51))-78*K*sin(heel);
      const roll=(139*sin(kick)+63*(cos(kick)-1))*K;
      const clear=(194*sin(kick)+79*(cos(kick)-1))*K;
      const arcHeight=(m.power?208:58*stride)*K*ramp(phase,.115,m.power?.53:.435)*
        (1-ramp(phase,m.power?.61:.435,m.power?.994:.943));
      const heelHeight=(39*sin(heel)+78*(cos(heel)-1))*K;
      lift=mix(roll,clear,release)+arcHeight+heelHeight;
      hipRise=9*stride*sin(Math.PI*phase)**2;
      m.fx=f.x+sin(f.yaw)*advance;m.fz=f.z+cos(f.yaw)*advance;m.lift=lift;m.pitch=pitch;
      if(phase>=1){lift=pitch=flex=advance=0;settle=1;lastPower=m.power;landed=true}
    }
    for(let i=0;i<2;i++){
      const a=feet[i],air=i===next?lift:0;
      const shift=i===next?advance:0;
      const x=a.x+shift*sin(a.yaw),z=a.z+shift*cos(a.yaw);
      const h=(body.x-x)*sin(a.yaw)+(body.z-z)*cos(a.yaw);
      const compression=sin(Math.PI*clamp((1-settle)/.225,0,1))**2;
      // Two-link sagittal IK. Shorten the projected reach on the rising knee.
      const distance=clamp(LEGLEN+hipRise-air-(lastPower?26:14)*compression,LEGLEN*.594,LEGLEN*1.012);
      const reach=Math.hypot(distance,h);
      const half=Math.acos(clamp((reach-Math.log1p(Math.exp((reach-821*K)/(6*K)))*6*K)/(836*K),.76,1));
      const slope=Math.atan2(h,distance);
      const shin=slope+half*.79;
      Object.assign(axes[i],{x,z,yaw:a.yaw,air,shin});
      legs[i].set(x,z,a.yaw,air-(i!==next?1.5:0)*compression,i===next?pitch:0,i===next?flex:0,
        shin,slope-half);
    }
    // Keep the knees in separate lanes when a bent leg swings across a turn.
    const a=axes[0],b=axes[1];
    const dx=b.x-a.x,dz=b.z-a.z,dist=Math.hypot(dx,dz)||1;
    const nx=dx/dist,nz=dz/dist;
    let spread=0;
    for(const height of [246,320,400,480].map(h=>h*K)){
      const y=Math.max(a.air,b.air)+height;
      const lead=l=>Math.min(412*K,(y-l.air)/cos(l.shin))*sin(l.shin)-10;
      const projection=l=>lead(l)*(nx*sin(l.yaw)+nz*cos(l.yaw));
      spread=Math.max(spread,(128-dist-projection(b)+projection(a))*.5);
    }
    for(let i=0;i<2;i++){
      const {yaw}=axes[i],side=feet[i].side;
      legs[i].guide?.(spread*(nx*cos(yaw)-nz*sin(yaw)),side*spread*(nx*sin(yaw)+nz*cos(yaw)));
    }
    if(!move)velocity.x=velocity.z=0;
    if(landed){
      impact(f,move.power,move.pivot);
      move=null;next=1-next;
    }
    return used;
  }
  function preview(t){
    for(const l of legs)l.guide?.(0,0);
    legs[0].set(-75,104,-.044,0,0,0,.038,-.24);
    legs[1].set(75,-156,.044,145+5*sin(t*.68),.62+.035*cos(t*.68),.15,.49+.02*cos(t*.68),-.16);
  }
  return {body,feet,reset,animate,preview,get busy(){return !!move},get moving(){return move}};
}

;
'use strict';
// This file is shared by the offline and Toy entries. The Toy build bakes
// its target into the program. URL parameters never select the grant mode.
function stompAccess({freeze,resume,notify}){
  const config=null; // 本地版：重踏直接放开，不再校验 B 站三连
  if(!config)return {allowed:()=>true,refresh(){}};
  const {bvid,mid}=config,$=s=>document.querySelector(s);
  const follow=$('#follow'),info=$('#followNote'),dialog=$('#unlock'),stomp=$('#stomp');
  const note=$('#unlockNote'),video=$('#video'),check=$('#check'),leave=$('#leave');
  const items=Array.from(dialog.querySelectorAll('#actions span'));
  const offline='暂时无法查询，请在哔哩哔哩中打开后重试。';
  const errors={
    unauthorized:'请先登录哔哩哔哩，然后重新检查。',
    denied:'暂时无法读取互动状态，仍可继续普通行走。',
    video_invisible:'关联视频暂不可见，请稍后再试。',
    video_not_found:'关联视频还未上线，请稍后再试。',
    author_mismatch:'视频和作品的作者不匹配，暂时无法解锁。',
    unsupported:offline,toy_context_unavailable:offline
  };
  let granted=false,busy=false,last=0,returnFrom='',relationSerial=0,jumpSerial=0,hintTimer=0,hasLeft=false,again=false;
  function bounded(p){
    let id;
    return Promise.race([p,new Promise((_,fail)=>{id=setTimeout(()=>fail(Error('timeout')),6500)})])
      .finally(()=>clearTimeout(id));
  }
  async function available(key){
    const sdk=window.toy;
    if(typeof sdk?.[key]!=='function')return false;
    if(typeof sdk.isSupport!=='function')return true;
    try{return await bounded(sdk.isSupport(key))===true}catch{return false}
  }
  function paint(flags=[false,false,false]){
    granted=flags.every(Boolean);
    stomp.classList.toggle('locked',!granted);
    stomp.querySelector('use').setAttribute('href',granted?'#down':'#lock');
    stomp.querySelector('kbd').textContent=granted?'空格':'三连解锁';
    stomp.setAttribute('aria-label',granted?'重踏':'重踏，三连后解锁');
    items.forEach((el,i)=>el.classList.toggle('done',flags[i]));
    $('#unlockTitle').textContent=granted?'重踏已解锁':'三连解锁重踏';
    video.hidden=check.hidden=!bvid||granted;
    if(granted)$('#videoRoute').hidden=true;
    leave.classList.toggle('primary',granted||!bvid);
  }
  async function relation(){
    const serial=++relationSerial;
    let following=false;
    try{
      if(await available('getAuthorRelation')){
        const r=await bounded(window.toy.getAuthorRelation());
        following=r.status==='ok'&&r.data?.isFollowing===true;
      }
    }catch{}
    if(serial!==relationSerial)return;
    follow.classList.toggle('following',following);
    follow.textContent=following?'已关注':'去主页关注';
    info.textContent='游戏持续更新中';
  }
  // toy.navigate must run in the original click stack. A capability snapshot
  // taken before the native bridge starts is not a permission decision.
  const routeStatus=$('#routeStatus');
  function hint(type,reason){
    const target=type==='space'?routeStatus:$('#videoRoute');
    target.hidden=false;
    const how=type==='space'?'请在 B 站搜索「棉花躺糖」或 UID '+mid+'，进主页关注。':
      '请在 B 站搜索 '+bvid+'，三连后返回点「重新检查」。';
    target.textContent=reason+how;
  }
  function jump(type,id){
    if(!id)return;
    const token=++jumpSerial, isSpace=type==='space', box=isSpace?routeStatus:$('#videoRoute');
    clearTimeout(hintTimer);
    box.hidden=true;
    hasLeft=false;
    returnFrom=type;
    function fallback(e){
      if(token!==jumpSerial||hasLeft||!returnFrom)return;
      clearTimeout(hintTimer);
      const code=e?.type||e?.code;
      const reason=code==='unsupported'?'当前环境不支持跳转。':code==='not_logged_in'||code==='unauthorized'?'请先登录哔哩哔哩。':code==='sdk'?'跳转服务未就绪，请重试。':'跳转未完成。';
      hint(type,reason);
    }
    if(typeof window.toy?.navigate!=='function'){fallback({type:'sdk'});return}
    try{
      const operation=window.toy.navigate({type,id});
      if(!hasLeft&&token===jumpSerial){
        box.hidden=false;
        box.textContent=isSpace?'正在打开 UP 主空间，请在主页点关注。':'正在打开关联视频…';
        hintTimer=setTimeout(()=>{
          if(token===jumpSerial&&returnFrom===type&&!hasLeft&&!document.hidden)hint(type,'如未跳转，');
        },2200);
      }
      Promise.resolve(operation).catch(fallback);
    }catch(e){fallback(e)}
  }
  follow.onclick=()=>jump('space',mid);
  video.onclick=()=>jump('video',bvid);
  async function verify(manual=false){
    if(!bvid||(!manual&&Date.now()-last<2500))return;
    if(busy){if(manual)again=true;return}
    busy=true;last=Date.now();
    check.disabled=true;
    const had=granted;
    paint();
    note.textContent='正在核对视频的三连状态…';
    try{
      if(!await available('getVideoUserActions')){note.textContent=offline;return}
      const result=await bounded(window.toy.getVideoUserActions({videos:[{bvid}]}));
      const entry=result?.items?.find(i=>i.bvid===bvid);
      if(result?.status!=='ok'||entry?.status!=='ok'){
        note.textContent=errors[result?.status]||errors[entry?.status]||'未能确认这条视频的互动状态，请稍后再试。';
        return;
      }
      paint([entry.liked===true,Number.isInteger(entry.coinCount)&&entry.coinCount>=1,entry.favorited===true]);
      note.textContent=granted?'返回游戏后，点重踏或按空格使用。':'给关联视频点赞、投币并收藏，返回后即可解锁。';
      if(granted&&!had)notify();
    }catch{note.textContent=offline}
    finally{
      busy=false;check.disabled=false;
      if(again){again=false;verify(true)}
    }
  }
  function away(){
    if(!returnFrom)return;
    hasLeft=true;clearTimeout(hintTimer);
  }
  function back(){
    if(document.hidden||!returnFrom||!hasLeft)return;
    const type=returnFrom;returnFrom='';hasLeft=false;++jumpSerial;
    clearTimeout(hintTimer);routeStatus.hidden=$('#videoRoute').hidden=true;
    if(type==='space')relation();else verify(true);
  }
  window.addEventListener('blur',away);
  window.addEventListener('pagehide',away);
  window.addEventListener('focus',back);
  window.addEventListener('pageshow',back);
  document.addEventListener('visibilitychange',()=>document.hidden?away():back());
  function ready(){
    relation();
    if(document.body.dataset.screen==='play'||dialog.open)verify(true);
  }
  if(window.toy)ready();else $('#toySdk')?.addEventListener('load',ready,{once:true});
  check.onclick=()=>{if(busy)return;$('#videoRoute').hidden=true;verify(true)};
  leave.onclick=()=>dialog.close();
  dialog.onclose=()=>{clearTimeout(hintTimer);$('#videoRoute').hidden=true;resume();stomp.blur()};
  paint();
  if(!bvid)note.textContent='关联视频尚未发布，重踏暂未开放。普通行走和限时挑战均可玩。';
  return {
    allowed:()=>granted,
    refresh:()=>verify(),
    open(){freeze();dialog.showModal();leave.focus();if(bvid&&!last)verify(true)}
  };
}

;
'use strict';
// Board 1 stores the final timed run's USD amount in $1,000,000 units.
// Only the Toy adapter deals with bounded integers. The UI always uses USD.
function lossBoard(){
  const $=s=>document.querySelector(s),dialog=$('#ranking'),list=$('#rankRows'),msg=$('#rankMsg');
  const toy=!!$('#toySdk'),cache=new Map(),key='tokyo-bay-runs-usd1',unit=1000000;
  const money=n=>(Math.round(n/unit)/100).toFixed(2)+' 亿美元';
  let period=toy?'all':'local',serial=0,runs=[],pending=null,status='';
  try{runs=JSON.parse(localStorage.getItem(key)||'[]').filter(a=>Number.isSafeInteger(a.usd)&&a.usd>=0)}catch{}
  async function call(method,args){
    const sdk=window.toy;
    if(!toy||!sdk||typeof sdk[method]!=='function')throw Error('unavailable');
    let timer;
    try{
      return await Promise.race([(async()=>{
        if(sdk.isSupport&&!(await sdk.isSupport(method)))throw Error('unsupported');
        return sdk[method](args);
      })(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),7200)})]);
    }finally{clearTimeout(timer)}
  }
  const problem=e=>Number(e?.code)===307044?'请求较多，请稍后刷新。':e?.type==='unauthorized'||Number(e?.code)===-101?'请登录哔哩哔哩后查看个人排名。':'在线榜暂时不可用，可查看本机记录。';
  function finish(usd){
    runs.push({usd,time:Date.now()});runs.sort((a,b)=>b.usd-a.usd);runs.length=Math.min(20,runs.length);
    try{localStorage.setItem(key,JSON.stringify(runs))}catch{}
    status='';
    if(!toy)return;
    status='正在提交本局损失金额';
    const job=call('submitScore',{board:1,score:Math.min(16777215,Math.round(usd/unit))})
      .then(()=>{status='本局已提交，在线榜保留最高金额';cache.clear()})
      .catch(e=>{status='本局仅保存在本机。'+problem(e)})
      .finally(()=>{if(pending===job)pending=null});
    pending=job;
  }
  function row(rank,name,usd){
    const el=document.createElement('li');
    for(const v of [rank,name,money(usd)]){
      const field=document.createElement('span');field.textContent=v;el.append(field);
    }
    list.append(el);
  }
  async function show(mode,force=false){
    period=mode;const seq=++serial;
    for(const button of dialog.querySelectorAll('[data-period]'))button.setAttribute('aria-pressed',button.dataset.period===mode?'true':'false');
    const local=mode==='local',refresh=$('#rankRefresh');
    refresh.hidden=local;refresh.disabled=true;list.replaceChildren();list.scrollTop=0;
    $('#precision').textContent=local?'限时挑战 · 按单局美元损失排列':'限时挑战 · 按个人最高损失排列';
    if(local){
      for(const [i,a] of runs.entries()){
        const d=new Date(a.time),stamp=(d.getMonth()+1)+'月'+d.getDate()+'日 '+d.toTimeString().slice(0,5);
        row(i+1,stamp,a.usd);
      }
      msg.textContent=runs.length?'本机最佳　'+money(runs[0].usd):'完成一次限时挑战，在这里查看损失金额。';
      return;
    }
    msg.textContent='正在读取排行榜…';
    if(pending)await pending;
    if(seq!==serial)return;
    try{
      let result=cache.get(mode);
      if(!result||force){
        const req={board:1,period:mode};
        const [rows,me]=await Promise.all([call('getRankList',{...req,limit:20}),call('getMyRank',req).catch(e=>({error:e}))]);
        result={rows,me};if(seq===serial)cache.set(mode,result);
      }
      if(seq!==serial)return;
      for(const a of result.rows)row(a.rank,a.nickname||'玩家',a.score*unit);
      const me=result.me;
      msg.textContent=me.error?problem(me.error):me.ranked?'我的排名　'+me.rank+'　·　'+money(me.score*unit):'我还未上榜';
      if(!result.rows.length)msg.textContent='本期暂无成绩。'+msg.textContent;
      if(status.includes('仅保存'))msg.textContent=status;
    }catch(e){if(seq===serial)msg.textContent=problem(e)}
    finally{if(seq===serial)refresh.disabled=false}
  }
  for(const b of dialog.querySelectorAll('[data-period]')){
    if(!toy&&b.dataset.period!=='local')b.hidden=true;
    b.onclick=()=>{if(period!==b.dataset.period)show(b.dataset.period)};
  }
  function open(){dialog.showModal();show(period)}
  $('#openRank').onclick=$('#resultRank').onclick=open;
  $('#rankRefresh').onclick=()=>show(period,true);
  $('#rankBack').onclick=()=>dialog.close();
  dialog.onclose=()=>serial++;
  return {finish};
}

;
'use strict';
// World coordinates are metres. Aircraft and pilots have no screen-size scaling.
function airPatrol(view,legs,fx,announce,audio){
  const T=THREE,V=T.Vector3,{scene,camera}=view,r=randomSeed(38891);
  const base=new T.Group();scene.add(base);
  const planes=[],weapons=[],pilots=[],trails=[],sparks=[];
  const temp=new V(),tmp=new V(),front=new V(),right=new V();
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  // Bake a set of coloured primitive parts into a single mesh per moving object.
  function model(build){
    const xyz=[],colors=[],color=new T.Color(),transform=new T.Object3D();
    function part(geo,paint,x=0,y=0,z=0,rx=0,ry=0,rz=0){
      transform.position.set(x,y,z);transform.rotation.set(rx,ry,rz);transform.updateMatrix();
      geo.applyMatrix4(transform.matrix);color.set(paint);
      const p=geo.attributes.position;
      for(let i=0;i<(geo.index?.count??p.count);i++){
        const k=geo.index?geo.index.getX(i):i;
        xyz.push(p.getX(k),p.getY(k),p.getZ(k));colors.push(...color);
      }
      geo.dispose();
    }
    const box=(x,y,z,w,h,d,t,...angles)=>part(new T.BoxGeometry(w,h,d),t,x,y,z,...angles);
    const poly=(paint,...v)=>part(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v.flat(),3)),paint);
    const egg=(x,y,z,w,h,d,t)=>part(new T.SphereGeometry(1,12,8).scale(w,h,d),t,x,y,z);
    build(box,poly,egg,part);
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return new T.Mesh(geo,mat);
  }
  const jet=model((box,tri,egg,part)=>{
    const gray=0x788794,light=0xa1abb1,dark=0x394551;
    part(new T.CylinderGeometry(.93,1.26,10,12).scale(1.13,1,.82),gray,0,0,-1,Math.PI/2);
    part(new T.ConeGeometry(.94,4.5,12),light,0,.02,6.25,Math.PI/2);
    egg(0,.78,3.38,.71,.65,2.16,0x1f374a);
    box(0,1.04,2.53,1.33,.16,.18,light);
    for(const s of [-1,1]){
      box(s*1.12,-.12,-1.36,1.27,1.29,9,gray);
      box(s*1.12,-.13,3.17,1.08,1.04,.05,0x22272c);
      part(new T.CylinderGeometry(.71,.62,1.97,10),dark,s*1.04,-.09,-6.71,Math.PI/2);
      part(new T.CircleGeometry(.42,10),0xffb570,s*1.04,-.09,-7.72);
      const a=[s*.84,0,4.32],b=[s*5.96,-.28,-2.66],c=[s*5.76,-.34,-4.12],d=[s*.96,-.13,-4.69];
      tri(light,a,b,c,a,c,d);tri(gray,a,b,[s*1.21,0,-1.6]);
      tri(dark,[s*1.55,0,-3],[s*2.82,3.17,-6.63],[s*2.94,3.23,-7.9],[s*1.55,0,-3],[s*2.94,3.23,-7.9],[s*1.49,0,-7.36]);
      tri(gray,[s*1.25,0,-4],[s*3.94,.12,-7.12],[s*1.37,.11,-7.69]);
      box(s*5.89,-.28,-3.08,.14,.15,2.42,dark);
      box(s*3.41,-.48,-1.44,.28,.28,3.36,light);
    }
  });
  const missile=model((box,tri,egg,part)=>{
    part(new T.CylinderGeometry(.118,.16,3.28,7),0xe7e1cd,0,0,0,Math.PI/2);
    part(new T.ConeGeometry(.12,.37,7),0x3e454c,0,0,1.81,Math.PI/2);
    box(0,0,-1.34,.77,.063,.51,0x50585b);box(0,0,-1.34,.063,.77,.51,0x50585b);
  });
  function aviator(seated){
    return model((box,tri,egg)=>{
      egg(0,.71,0,.159,.184,.17,0xece4ce);
      egg(0,.73,.113,.154,.094,.091,0x17202c);
      box(0,.22,0,.41,.67,.31,0x474d35);
      box(0,.24,-.15,.42,.56,.18,0x2a3224);
      for(const s of [-1,1]){
        box(s*.139,.23,.163,.057,.61,.031,0x958663);
        if(seated){
          box(s*.122,-.097,.18,.18,.19,.57,0x414731);
          box(s*.129,-.332,.425,.17,.53,.162,0x3b402e,.21);
          box(s*.129,-.61,.46,.17,.13,.269,0x242525);
          box(s*.249,.235,.132,.123,.51,.124,0x565e43,-.61);
        }else{
          box(s*.137,-.28,.066,.171,.43,.2,0x4a503f,-.37);
          box(s*.16,-.62,.076,.164,.4,.17,0x383d2d,.28);
          box(s*.16,-.84,.111,.177,.146,.27,0x292a26);
          box(s*.314,.46,0,.117,.63,.15,0x534e38,0,0,-s*.5);
        }
      }
    });
  }
  const pilot=aviator(false),seated=aviator(true);
  const chair=model((box,tri,egg,part)=>{
    box(0,.245,-.331,.59,1.33,.194,0x252c30);
    box(0,-.227,.063,.64,.204,.81,0x383e40);
    box(0,.843,-.213,.47,.42,.332,0x252628);
    box(0,.954,-.047,.43,.051,.045,0xe9b12d);
    for(const s of [-1,1]){
      box(s*.293,.12,-.392,.077,1.59,.12,0x757e82);
      box(s*.32,-.041,.132,.057,.224,.66,0x22262a);
      part(new T.CylinderGeometry(.074,.088,.47,8),0x4a4b48,s*.168,-.371,-.21);
    }
  });
  const hood=model((box,tri,egg)=>{egg(0,0,0,.76,.461,1.99,0x44607a);box(0,-.235,0,1.37,.08,3.22,0xa4b3b9)});
  const canopy=model((box,tri,egg,part)=>{
    for(let i=0;i<12;i++){
      const a=Math.PI*i/6;
      part(new T.SphereGeometry(3.87,2,7,a,Math.PI/6,0,1.51).scale(1,.59,1),i%3?0xebe6cf:0xdb582c,0,6.6,0);
      const v=new V(-Math.cos(a)*3.78,6.15,Math.sin(a)*3.78);
      const line=new T.CylinderGeometry(.026,.026,v.length(),3);
      line.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.clone().normalize()));
      part(line,0x353943,v.x*.5,.61+v.y*.5,v.z*.5);
    }
  });
  const exhaust=model((box,tri,egg,part)=>{
    for(const s of [-1,1]){
      part(new T.ConeGeometry(.126,2.52,7),0xff941c,s*.175,-1.76,-.24,Math.PI);
      part(new T.ConeGeometry(.157,1.14,9),0xffedb0,s*.175,-1.057,-.24,Math.PI);
    }
  });
  exhaust.material=new T.MeshBasicMaterial({vertexColors:true});
  const glow=new T.Mesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:new T.Color(3,1.15,.19)}));
  const bloom=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  bloom.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 pos=(vMapUv-.5)*2.;
      float r=length(pos);
      float spikes=pow(.5+.5*sin(atan(pos.y,pos.x)*9.+r*5.),4.);
      diffuseColor.a=(1.-smoothstep(.0,1.,r))*(.75+.25*spikes);
      outgoingLight=mix(vec3(2.5,1.28,.47),vec3(.96,.144,.016),smoothstep(.075,.55,r));
      #include <opaque_fragment>`);
  };
  bloom.material.map=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);
  bloom.material.map.needsUpdate=true;bloom.renderOrder=6;
  const wreck=new T.Mesh(new T.TetrahedronGeometry(1),new T.MeshLambertMaterial({color:0x363537}));
  const born=(object,point)=>{const m=object.clone();m.position.copy(point);base.add(m);return m};
  const history=new T.BufferGeometry(),cap=4200;
  const positions=new T.BufferAttribute(new Float32Array(cap*3),3);
  const tint=new T.BufferAttribute(new Float32Array(cap*4),4);
  history.setAttribute('position',positions);history.setAttribute('color',tint);history.setDrawRange(0,0);
  const vapor=new T.Mesh(history,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false}));
  vapor.frustumCulled=false;vapor.renderOrder=3;scene.add(vapor);
  let active=false,wait=0,serial=0,hits=0,kills=0,shots=0;
  function trail(m,hot){
    const a={m,hot,t:0,points:[]};trails.push(a);return a;
  }
  function streaks(dt){
    let n=0;
    for(let i=trails.length-1;i>=0;i--){
      const a=trails[i],q=a.points,life=a.hot?.74:1.52;
      for(const p of q){p.age+=dt;p.x+=dt*4;p.z-=dt*1.9}
      while(q.length&&q[0].age>life)q.shift();
      if(a.m.parent){
        a.t-=dt;
        if(a.t<=0){
          const p=a.m.position.clone().addScaledVector(temp.set(0,0,1).applyQuaternion(a.m.quaternion),a.hot?-2:-7);
          p.age=0;q.push(p);a.t=a.hot?.022:.038;
        }
      }else if(!q.length){trails.splice(i,1);continue}
      let last;
      for(let j=0;j<q.length&&n<cap-12;j++){
        const p=q[j],u=p.age/life;
        temp.subVectors(q[Math.min(q.length-1,j+1)],q[Math.max(0,j-1)]);
        tmp.subVectors(camera.position,p);
        right.crossVectors(temp,tmp).normalize().multiplyScalar((a.hot?.62:.92)+u*(a.hot?1.45:3.26));
        const point=(v,dir,sign)=>{
          const f=v.age/life,h=a.hot&&v.age<.056;
          positions.setXYZ(n,v.x+dir.x*sign,v.y+dir.y*sign,v.z+dir.z*sign);
          tint.setXYZW(n++,h?2:.92,h?.52:.93,h?.08:1,sign===0?(1-f)**1.4*(a.hot?.89:.56):0);
        };
        if(j){
          for(const edge of [-1,1]){
            point(last,front,0);point(last,front,edge);point(p,right,edge);
            point(last,front,0);point(p,right,edge);point(p,right,0);
          }
        }
        last=p;front.copy(right);
      }
    }
    history.setDrawRange(0,n);if(n)positions.needsUpdate=tint.needsUpdate=true;
  }
  function spawn(body){
    const i=serial++,l=legs[i%2],q=l.bounds,side=i%2?1:-1;
    const course=body.yaw+side*(1.22+.6*r()),vec=new V(Math.sin(course),0,Math.cos(course));
    const shift=i%3===0?87:i%3===1?5:-45;
    const center=l.locate(new V(0,143+119*r(),-8),new V());
    center.x+=Math.cos(course)*shift;center.z-=Math.sin(course)*shift;
    const start=center.addScaledVector(vec,-1020);
    const m=born(jet,start);m.rotation.set(0,course,.21*side,'YXZ');
    trail(m,false);planes.push({m,vec,t:0,l,side,fired:false});
  }
  function launch(a){
    const m=born(missile,a.m.position);
    m.position.y-=1.5;
    const p=a.l.surface(m.position,154+172*r());
    weapons.push({m,l:a.l,p,t:0,tail:born(glow,m.position)});
    trail(m,true);shots++;
    audio('launch',m.position);
  }
  function burst(point,size){
    sparks.push({m:born(bloom,point),t:0,life:.25,size:size*4.1});
    fx.flash(point.x,point.y,point.z,size);
    for(let j=0;j<9;j++){
      const m=born(glow,point);m.scale.set(.16,.16,1.12);
      const v=new V(r()-.5,r()-.37,r()-.5).normalize().multiplyScalar(28+r()*46);
      m.lookAt(tmp.copy(point).add(v));
      sparks.push({m,t:0,life:.24+r()*.27,v});
    }
    audio('pop',point);
  }
  function eject(a){
    // Separate the hood and eject from the cockpit side of the contact.
    const p=a.m.position.clone().addScaledVector(a.vec,-7.4);p.y+=1.6;
    burst(a.m.position,8);kills++;
    for(let i=0;i<13;i++){
      const m=born(wreck,a.m.position);m.scale.set(.4+r()*1.1,.3,.62+2*r());
      sparks.push({m,t:0,life:1.8+r(),v:a.vec.clone().multiplyScalar(31*r()).add(new V(44*r()-22,46*r()-15,44*r()-22))});
    }
    const yaw=Math.atan2(a.vec.x,a.vec.z);
    const m=born(seated,p),seat=born(chair,p),flame=born(exhaust,p);
    const chute=born(canopy,p),drogue=born(canopy,p);
    const glass=born(hood,p);glass.position.y+=1;
    seat.rotation.order=m.rotation.order=flame.rotation.order='YXZ';
    seat.rotation.y=m.rotation.y=flame.rotation.y=glass.rotation.y=yaw;
    chute.visible=drogue.visible=flame.visible=false;
    const dir=a.vec.clone().negate();
    pilots.push({m,seat,flame,chute,drogue,glass,dir,yaw,t:0,separated:false,emit:0});
    base.remove(a.m);
  }
  function update(dt,body,loss){
    if(!active&&loss>=1000000000){
      active=true;announce('损失突破 10 亿美元，战机接近',2.45);
    }
    if(!active)return;
    if((wait-=dt)<=0&&planes.length<2){spawn(body);wait=4.8+r()*1.22}
    for(let i=planes.length-1;i>=0;i--){
      const a=planes[i],p=a.m.position;a.t+=dt;
      let touch=false;
      if(a.t<3.69&&a.fired&&a.side>0){
        const goal=a.l.locate(new V(0,188,-5),temp);goal.y=p.y;
        tmp.subVectors(goal,p).normalize();
        if(tmp.dot(a.vec)>.8)a.vec.lerp(tmp,1-Math.exp(-dt*1.32)).normalize();
        a.m.rotation.y=Math.atan2(a.vec.x,a.vec.z);
      }
      const stride=dt*204;
      const steps=Math.ceil(stride/5)||1;
      for(let j=0;j<steps;j++){
        p.addScaledVector(a.vec,stride/steps);
        if(fx.covered(p.x,p.z,p.y,6)){touch=true;break}
      }
      if(touch){eject(a);planes.splice(i,1);continue}
      if(!a.fired&&a.t>1.32){launch(a);a.fired=true}
      a.m.rotation.z=a.side*(.17+.21*Math.sin(a.t*1.7));
      if(a.t>11){base.remove(a.m);planes.splice(i,1)}
    }
    for(let i=weapons.length-1;i>=0;i--){
      const a=weapons[i],p=a.m.position,goal=a.l.locate(a.p,temp);
      a.t+=dt;
      const d=p.distanceTo(goal),move=dt*539;
      a.m.lookAt(goal);
      if(d<=move+1||a.t>5){
        if(d<=move+1){burst(goal,5.75);hits++}
        base.remove(a.m,a.tail);weapons.splice(i,1);continue;
      }
      p.lerp(goal,move/d);a.tail.position.copy(p).addScaledVector(tmp.subVectors(p,goal).normalize(),2);
      a.tail.scale.setScalar(.52+.16*r());
    }
    for(let i=pilots.length-1;i>=0;i--){
      const a=pilots[i],t=a.t+=dt;
      const p=a.m.position,e=Math.max(0,t-.081),ramp=(lo,hi)=>T.MathUtils.smoothstep(e,lo,hi);
      const drogue=ramp(.41,.79)*(1-ramp(1.28,1.64)),open=ramp(1.38,2.16);
      // This is a stylised low-altitude timing for the game. Keep the
      // pilot and seat on the same transform throughout the initial boost.
      if(t<3.31){
        a.glass.position.addScaledVector(a.dir,25*dt);
        a.glass.position.x-=dt*8*Math.cos(a.yaw);a.glass.position.z+=dt*8*Math.sin(a.yaw);
        a.glass.position.y+=dt*(33-24*t);a.glass.rotation.x+=5.8*dt;a.glass.rotation.z+=1.49*dt;
      }else if(a.glass.parent)base.remove(a.glass);
      if(e>0){
        const boost=(1-Math.exp(-e*24))*42*Math.exp(-e*1.06);
        p.y+=dt*((boost-e*9.6)*(1-open)+open*(-6.25+3.18*Math.sin((e-1.9)*5)*Math.exp(-Math.max(0,e-1.93)*2)));
        p.addScaledVector(a.dir,dt*(3.74+13*Math.exp(-e*1.84)));
        p.x+=dt*(open*3.5+3.82*Math.exp(-e*1.2));
      }
      if(!a.separated){
        const pitch=-.22-.34*Math.sin(3.44*e)*Math.exp(-e*1.38);
        a.m.rotation.set(pitch,a.yaw,.165*Math.sin(e*5.16),'YXZ');
        a.seat.position.copy(p);a.seat.rotation.copy(a.m.rotation);
        a.flame.visible=e>0&&e<.41;
        if(a.flame.visible){
          a.flame.position.copy(p);a.flame.rotation.copy(a.m.rotation);
          a.flame.scale.y=(1-ramp(.21,.41))*(1+.16*Math.sin(e*119));
          if((a.emit-=dt)<0){
            fx.exhaust(p.x,p.y-1.21,p.z);a.emit=.022;
          }
        }
        if(e>1.28){
          a.separated=true;base.remove(a.flame);a.m.geometry=pilot.geometry;
        }
      }else if(a.seat.parent){
        a.seat.position.addScaledVector(a.dir,dt*9.6);
        a.seat.position.y-=dt*(9.7+14.2*(e-1.28));a.seat.rotation.x-=dt*2.6;a.seat.rotation.z+=dt*1.3;
        if(e>6.8||a.seat.position.y<1)base.remove(a.seat);
      }
      a.drogue.visible=drogue>.005;
      if(a.drogue.visible){
        a.drogue.position.copy(p);a.drogue.position.y+=.83;
        a.drogue.rotation.set(-1.36+.55*ramp(.72,1.31),a.yaw,.04*Math.sin(t*12),'YXZ');
        a.drogue.scale.set(.198*drogue,.41*ramp(.35,.64),.198*drogue);
      }
      const lines=ramp(1.21,1.74);
      a.chute.visible=lines>.012;
      if(a.chute.visible){
        const shock=Math.sin((e-1.99)*6.27)*Math.exp(-Math.max(0,e-1.99)*1.73)*open;
        const spread=.054*lines+open*(.946+.1*shock);
        a.chute.position.copy(p);
        a.chute.rotation.set(-.83*(1-open)+.133*shock,a.yaw,.078*Math.sin(t*2.7),'YXZ');
        a.chute.scale.set(spread,lines*(1-.07*shock),spread);
        if(a.separated)a.m.rotation.set(-.19+.24*shock,a.yaw,.156*Math.sin(t*2.7),'YXZ');
      }
      if(p.y<2||t>60||p.distanceToSquared(camera.position)>3100**2){
        for(const part of [a.m,a.chute,a.seat,a.flame,a.glass,a.drogue])if(part.parent)base.remove(part);
        pilots.splice(i,1);
      }
    }
    for(let i=sparks.length-1;i>=0;i--){
      const a=sparks[i],t=a.t+=dt;
      if(t>=a.life){base.remove(a.m);sparks.splice(i,1);continue}
      if(a.v){
        a.v.y-=47*dt;a.m.position.addScaledVector(a.v,dt);a.m.rotation.x+=9*dt;a.m.rotation.z+=7*dt;
      }else a.m.scale.setScalar(a.size*Math.sin(Math.PI*Math.sqrt(t/a.life)));
    }
    streaks(dt);
  }
  function reset(){
    base.clear();planes.length=weapons.length=sparks.length=pilots.length=trails.length=0;
    active=false;wait=serial=hits=kills=shots=0;history.setDrawRange(0,0);
  }
  return {update,reset,planes,weapons,pilots,sparks,stats:()=>({active,hits,kills,shots,streak:history.drawRange.count})};
}

;
