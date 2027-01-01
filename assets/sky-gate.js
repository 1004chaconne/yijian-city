// 卍解 × 一脚上亿 — 原版天空 pass 完整移植（boot-Cau2mxSo.js 后处理管线的天穹 fragment shader）
// 丝绢云 / 云堤 / 云海 / 劈云(skyAxis+skyCut) / 天门金光 —— 与原版同一份 GLSL、同一套 uniform 数学。
// 用法：adapter 在城市 pass 之前渲染本 quad（清屏后第一笔，depthTest 关闭），城市/海随后覆盖。
import * as F3 from './three-BUBko260.js?v=20';
const {Y:Data3DTexture,_:RedFormat,$:LinearFilter,a0:RepeatWrapping,n:ShaderMaterial,g:Mesh,J:Scene,P:PlaneGeometry}=F3;

const G0=`varying vec2 uv0;\nvoid main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`;
// ---- 噪声/云堤/单体 3D 纹理生成器（boot E0/V0/R0 原样）----
const po=256,Aa=72,Pa=20,Ja=11;
function E0(){const t=new Uint8Array(262144);let e=11237;for(let l=0;l<t.length;l++)e=Math.imul(1664525,e)+1013904223>>>0,t[l]=e>>>24;const r=new Data3DTexture(t,64,64,64);return r.format=RedFormat,r.minFilter=r.magFilter=LinearFilter,r.wrapS=r.wrapT=r.wrapR=RepeatWrapping,r.needsUpdate=!0,r}
function V0(){const o=new Uint8Array(po*Aa*po);let t=2318461;const e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=70;function l(i,a,s,f,v,m){const h=i/Pa+127.5,d=(a-36)/Ja-.5,S=s/Pa+127.5,V=Math.min(f,v,m),_=f/Pa,R=v/Ja,u=m/Pa,p=1+r/V,x=Math.max(0,Math.floor(h-_*p)),b=Math.min(po-1,Math.ceil(h+_*p)),z=Math.max(0,Math.floor(d-R*p)),F=Math.min(Aa-1,Math.ceil(d+R*p)),$=Math.max(0,Math.floor(S-u*p)),P=Math.min(po-1,Math.ceil(S+u*p));for(let k=$;k<=P;k++)for(let g=z;g<=F;g++){const y=((k-S)/u)**2+((g-d)/R)**2;if(y>p**2)continue;let M=(k*Aa+g)*po+x;for(let C=x;C<=b;C++,M++){const q=V*(1-Math.sqrt(y+((C-h)/_)**2)),O=127.5+1.82*Math.min(q,(g+.5)*Ja-76);O>o[M]&&(o[M]=Math.min(255,O+.5))}}}function c(i,a,s,f,v,m){for(let h=0;h<24;h++){const d=h/23,S=d*2-1,V=(.52+.5*e())*Math.sin(Math.PI*(.06+.88*d))**.7,_=i+S*s,R=a+m*S+Math.sin(4*S)*f*.21,u=v*V*(.5+.5*d);l(_,185+u*.32,R,V*s*.37,40+u*.43,f*V);for(let p=0;p<8;p++){const x=e()*2-1,b=u*(.37+.58*e())*(1-x*x),z=14+V*(.07+.24*e())*v;l(_+(e()-.5)*s*.18,190+b,R+x*f*V,z*1.7,z*.8,z)}}}c(-710,-1530,1310,445,476,-168),c(1580,-940,680,562,285,369),c(-1460,470,643,506,361,260),c(714,1487,1416,428,405,238),c(-495,146,422,187,158,-89),c(528,-42,448,220,198,142);const n=new Data3DTexture(o,po,Aa,po);return n.format=RedFormat,n.minFilter=n.magFilter=LinearFilter,n.wrapR=n.wrapS=RepeatWrapping,n.needsUpdate=!0,n}function R0(){const t=new Uint8Array(262144);let e=64348;const r=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let c=0;c<8;c++)for(let n=0;n<8;n++)for(let i=0;i<8;i++){const a=i*8+r()*8,s=n*8+r()*8,f=c*8+r()*8;for(let v=Math.floor(f)-8;v<=f+8;v++)for(let m=Math.floor(s)-8;m<=s+8;m++){const h=(v-f)**2+(m-s)**2;if(!(h>=64))for(let d=Math.floor(a)-8;d<a+8;d++){const S=((v&63)*64+(m&63))*64+(d&63);t[S]=Math.max(t[S],255-31.875*Math.sqrt(h+(d-a)**2))}}}const l=new Data3DTexture(t,64,64,64);return l.format=RedFormat,l.minFilter=l.magFilter=LinearFilter,l.wrapS=l.wrapT=l.wrapR=RepeatWrapping,l.needsUpdate=!0,l}

export const SKY_GLSL=`precision highp sampler3D;
uniform sampler3D noiseTex;
uniform vec3 eye,sun;
uniform vec2 divinePower;
uniform vec4 auraTint;
uniform float verdure,paradise,court;
uniform vec4 dawnRing;
uniform vec3 sacredLight;
uniform vec3 wonderColor;
uniform float wingShade;
uniform vec4 eclipse;
uniform vec4 gate;
uniform vec3 aperture;
uniform mat3 rays;
uniform float clockT;
varying vec2 uv0;
float n(vec3 p){return textureLod(noiseTex,(p+0.5)/64.,0.).r;}
float fb(vec3 p){
 float v=0.53*n(p);
 p=p.zxy*2.07+11.9; v+=.26*n(p);
 p=p.yzx*2.03-2.7; v+=.135*n(p); v+=.065*n(p*2.17);
 return v;
}
uniform sampler3D banks;

uniform vec4 cycle;     // daylight, gold at twilight, distant lightning, hour
uniform vec4 weather;   // cloud cover, precipitation, valley haze, thunderhead
uniform vec4 strata;    // lower and upper cloud heights, upper amount, gorge
uniform vec2 wisps;      // scattered low wisps and high ice streaks in world metres
uniform vec4 rainfall;  // liquid, ice, exposure to precipitation, below deck
uniform vec3 disc, moon;
uniform vec3 climateMap;
uniform vec4 conditions; // fine rain, gusting snow, sunshower, starlit mist
uniform vec3 bolt;       // world direction to the illuminated cloud
uniform vec4 squall;     // severe rain, channel glow, power, elapsed time
float frontAt(vec2 at){
  vec2 p=at-vec2(21248.,16560.);
  return .5+.32*cos(dot(p,vec2(.00116,.00038))-.34)+.18*cos(dot(p,vec2(-.00043,.00154))+.4);
}
float evening(){return smoothstep(12.,16.,cycle.w)*(1.-smoothstep(19.,21.,cycle.w));}
float aboveBanks(){return smoothstep(18.,195.,eye.y-strata.x);}
vec2 windAt(float t){return vec2(10.,-3.)*t;}
vec3 cloudShade(){
  vec3 base=mix(vec3(.012,.037,.072),vec3(.072,.152,.269),cycle.x);
  vec3 dusk=mix(vec3(.189,.183,.361),vec3(.182,.079,.196),evening());
  return mix(base,dusk,cycle.y)*(1.-.47*weather.y*rainfall.w);
}
vec3 cloudLight(){
  vec3 lit=mix(vec3(.126,.29,.41),vec3(1.16,1.27,1.26),cycle.x);
  vec3 dusk=mix(vec3(1.72,.838,.817),vec3(2.14,.557,.276),evening());
  return mix(lit,dusk,cycle.y)+vec3(.35,.56,.9)*cycle.z;
}
uniform vec4 skyAxis; // origin.xz, direction.xz
uniform vec4 skyCut; // seconds since impact, visibility, light, length
vec2 skySide(){return vec2(-skyAxis.w,skyAxis.z);}
vec2 skyCoordinates(vec2 xz){
  vec2 q=xz-skyAxis.xy;
  return vec2(dot(q,skySide()),dot(q,skyAxis.zw));
}
float skyOpening(float along){
  float time=skyCut.x+1.04-sqrt(max(0.,along)*.000016);
  return smoothstep(.0,.83,time)*skyCut.y*smoothstep(-650.,-130.,along)
       *(1.-smoothstep(skyCut.w-1300.,skyCut.w,along));
}
float bladeOpening(vec3 world,inout vec3 displaced){
  if(skyCut.y<.001)return 0.;
  vec2 loc=skyCoordinates(world.xz);
  if(abs(loc.x)>780.)return 0.;
  float amount=skyOpening(loc.y);
  if(amount<.001)return 0.;
  float width=amount*(218.+.132*clamp(world.y,0.,920.));
  float gap=abs(loc.x)-width;
  if(gap>445.)return 0.;
  if(gap< -82. && amount>.99)return 1.;
  float edge=textureLod(noiseTex,vec3(loc.y*.018,world.y*.023,sign(loc.x)*3.+skyCut.x*.26)/64.,0.).r;
  gap+=amount*(edge-.5)*81.;
  float roll=1.-smoothstep(0.,405.,max(0.,gap));
  displaced.xz-=skySide()*sign(loc.x)*(width*.72*roll);
  displaced.y-=amount*roll*(47.*edge+34.);
  return mix(0.,1.-smoothstep(-41.,84.,gap),amount);
}
uniform int blastCount;
uniform vec4 blastSpheres[8];
uniform vec4 blastCaps[8];
// Find the intersection of this ray with the expanding upper front.
float canopyOpening(vec3 ray, out vec2 push){
  push=vec2(0.);
  if(blastCount==0 || abs(ray.y)<.02)return 0.;
  float q=1.88;
  vec2 radial=vec2(0.);
  for(int i=0;i<8;i++){
    if(i>=blastCount)break;
    vec4 cap=blastCaps[i];
    float t=(cap.y-eye.y)/ray.y;
    if(t<8. || cap.w<1.)continue;
    vec2 v=(eye.xz+ray.xz*t-cap.xz)/cap.w;
    if(dot(v,v)<q){
      radial=v;
      q=dot(v,v);
    }
  }
  if(q>=1.88)return 0.;
  float fold=textureLod(noiseTex,vec3(radial*.096,clockT*.051),0.).r-.5;
  float foam=textureLod(noiseTex,vec3(radial*.39+fold*.06,clockT*.113),0.).r-.5;
  float d=sqrt(q)+fold*.21+foam*.091;
  push=radial*(1.-smoothstep(.91,1.31,d))*smoothstep(.51,.87,d);
  return 1.-smoothstep(.73,1.09,d);
}
float blastOpening(vec3 world, inout vec3 displaced) {
  float nearest=1.82;
  vec3 delta=vec3(0.);
  float radius=0.;
  for(int i=0;i<8;i++){
    if(i>=blastCount)break;
    vec4 s=blastSpheres[i];
    vec3 v=world-s.xyz;
    float d2=dot(v,v);
    if(s.w>.5 && d2<nearest*s.w*s.w){
      nearest=d2/(s.w*s.w);
      delta=v;
      radius=s.w;
    }
  }
  if(radius==0.)return 0.;
  if(nearest<.39)return 1.;
  float d=sqrt(nearest);
  vec3 away=delta/(d*radius);
  float curl=textureLod(noiseTex,away*.38+world*.00071-vec3(0.,.087*clockT,0.),0.).r-.5;
  float front=d+.24*curl;
  float roll=(1.-smoothstep(.92,1.34,front))*smoothstep(.61,.98,front);
  displaced-=min(159.,radius*.37)*roll*(away+vec3(0.,.42+curl,0.));
  return 1.-smoothstep(.77,1.09,front);
}
float openCloud(vec3 world,inout vec3 displaced){
  float cut=bladeOpening(world,displaced);
  if(blastCount==0 || cut>.995)return cut;
  return max(cut,blastOpening(world,displaced));
}
float cloudLift(){
  return strata.x-279.;
}
vec3 cloudOrigin(){
  vec2 q=eye.xz+windAt(clockT);
  return vec3(q.x,eye.y-cloudLift(),q.y);
}
float bank(vec3 p) {
  return textureLod(banks,(p+vec3(2560.,-36.,2560.))/vec3(5120.,792.,5120.),0.).r*140.-70.;
}
uniform sampler3D cells;
uniform float fineSky;
uniform vec2 dragonTrace[10];
uniform float dragonShade;
// The shadow follows the same nine bone intervals as the visible dragon.
float dragonShadow(vec2 hit){
  float q=100.;
  for(int i=0;i<9;i++){
    vec2 a=hit-dragonTrace[i], b=dragonTrace[i+1]-dragonTrace[i];
    float f=clamp(dot(a,b)/max(.01,dot(b,b)),0.,1.);
    float r=125.-69.*smoothstep(4.,9.,float(i)+f);
    vec2 v=(a-b*f)/r;
    q=min(q,dot(v,v));
  }
  return .59*dragonShade*(1.-smoothstep(.04,1.72,q));
}
vec3 heavenVault(vec3 d,vec3 sky){
  float shine=skyCut.z;
  vec2 ray=vec2(dot(d.xz,skySide()),dot(d.xz,skyAxis.zw));
  float facing=smoothstep(-.25,.88,ray.y);
  vec3 litSky=sky*mix(vec3(1.),vec3(.42,.54,.72),shine);
  litSky+=vec3(1.,.63,.22)*shine*(.038+.41*facing*exp(-abs(d.y)*3.1));
  if(d.y<=0. || skyCut.y<=.001)return litSky;
  float t=max(470.,1180.-eye.y)/max(d.y,.001);
  vec2 loc=skyCoordinates(eye.xz)+ray*t;
  float opening=skyOpening(loc.y);
  float opacity=opening*smoothstep(.001,.041,d.y);
  if(opacity<.001)return litSky;
  float along=log(1.+(loc.y+710.)*.00045)*6.8;
  float width=290.*opening;
  float span=abs(loc.x)-width;
  if(span>1800.)return litSky;
  float age=skyCut.x;
  vec3 uv=vec3(loc.x*.0043,along,age*.055);
  float fold=fb(uv+1.53*n(uv*1.8));
  float rip=fb(uv*vec3(1.43,3.19,1.1)+fold*.51);
  float edge=span+(fold-.5)*182.+(rip-.5)*79.;
  float nearRim=abs(edge);
  float glow=exp(-nearRim*.0085);
  float filament=exp(-nearRim*.053);
  float flare=n(vec3(uv.x*.69,along*3.4-age*.83,fold*4.));
  vec3 gilded=mix(vec3(.98,.48,.074),vec3(1.08,.86,.57),rip);
  float ridge=smoothstep(.32,.78,fold+.39*(rip-.5));
  vec3 mantle=mix(vec3(.036,.066,.155),vec3(.39,.565,.73),ridge);
  mantle+=vec3(1.3,.61,.16)*glow*ridge;
  float outflow=1.-smoothstep(65.,1470.,max(0.,edge));
  vec3 outside=mix(litSky,mantle,outflow*(.67+.28*shine));
  float stripe=n(vec3(uv.x*29.+fold*2.,along*.63-age*.89,fold));
  float glint=n(vec3(uv.xy*22.,.47));
  vec3 night=vec3(.004,.009,.074)+vec3(.12,.21,.43)*ridge*.49;
  night+=vec3(.045,.235,.286)*stripe*ridge*.8;
  night+=vec3(.65,.94,1.14)*pow(glint,22.)*6.;
  night+=vec3(.037,.33,.39)*exp(-nearRim*.0135)*(.6+.79*stripe);
  vec3 col=mix(night,outside,smoothstep(-12.,16.,edge));
  col+=gilded*(glow*(.34+1.22*shine)*(.33+.74*ridge)*smoothstep(-265.,-48.,edge)+filament*(1.54+2.*flare));
  col+=vec3(3.3,2.65,1.63)*(1.-smoothstep(0.,12.,nearRim))*(.68+flare);
  return mix(litSky,col,opacity);
}
float nightStar(vec3 dir, float size){
  vec3 v=dir*size;
  vec3 cell=floor(v);
  float seed=n(cell);
  vec3 off=fract(v)-.5+.58*(vec3(n(cell.zxy+12.5),n(cell.yzx+1.5),seed)-.5);
  float r2=dot(off,off);
  return smoothstep(.915,.997,seed)*(exp(-r2*173.)+.075*exp(-r2*24.));
}
// The Dipper is part of the star field. Clouds can occult individual stars.
float dipper(vec3 d){
  if(d.z>-.45 || d.y<.18)return 0.;
  vec2 q=d.xy/(-d.z)-vec2(.375,.43);
  vec2 points[7]=vec2[7](vec2(-.173,.08),vec2(-.115,.092),vec2(-.065,.07),
      vec2(-.034,.026),vec2(.06,-.006),vec2(.079,.061),vec2(-.013,.08));
  float r=1.;
  for(int i=0;i<7;i++){
    vec2 v=q-points[i];
    r=min(r,dot(v,v));
  }
  return 2.4*exp(-r*260000.)+.144*exp(-r*9500.);
}
float lightning(vec3 d){
  float gap=max(0.,1.-dot(d,bolt));
  return .24*exp(-gap*8.)+.41*exp(-gap*43.);
}
// The bow hangs in front of the distant cloud bank, opposite the sun
// or moon. Keep its centre low so the upper arc clears mountain passes.
vec3 rainBow(vec3 d){
  vec3 source=mix(moon,disc,cycle.x);
  vec3 axis=normalize(vec3(-source.x,-min(.34,max(.07,source.y)),-source.z));
  float arc=dot(d,axis)-.743;
  vec3 band=vec3(arc+.0095,arc,arc-.0095);
  vec3 hue=exp(-band*band*6250.)*vec3(.69,.56,.66);
  vec3 pearl=vec3(.27,.62,.69)*exp(-arc*arc*3350.);
  float fade=smoothstep(.033,.197,d.y)*(.48+.66*fb(d*6.4+clockT*.025));
  return mix(.37*pearl,hue,cycle.x)*fade;
}

vec3 starVeil(vec3 d){
  float t=clockT;
  float mist=fb(d*vec3(3.,13.,3.)+vec3(t*.041,1.,0.));
  float y=d.y-.19-.124*sin(d.x*4.3+d.z*3.2+t*.037)-mist*.099;
  float silk=exp(-abs(y)*14.)*(.09+.91*mist)*(.32+.82*fb(d*16.+t*.025));
  vec3 light=mix(vec3(.015,.27,.214),vec3(.056,.104,.31),smoothstep(-.07,.2,y))*silk;
  if(d.z<-.4){
    float phase=mod(t+9.,13.);
    float k=floor((t+9.)/13.);
    if(phase<1.45){
      vec2 start=vec2(.6*(n(vec3(3.,k,2.))-.3),.66+.18*n(vec3(k,7.,4.)));
      vec2 p=d.xy/(-d.z)-start;
      vec2 tangent=normalize(vec2(-1.,-.43));
      float tail=phase*.61-dot(p,tangent);
      float width=abs(dot(p,vec2(tangent.y,-tangent.x)));
      float streak=exp(-abs(tail)*10.-width*600.)*smoothstep(-.009,.0,tail);
      light+=vec3(.51,.82,.91)*streak*smoothstep(.0,.14,phase)*(1.-smoothstep(.87,1.45,phase));
    }
  }
  return light*smoothstep(.035,.19,d.y);
}
// Fold long strokes of cloud over one another. A broad spiral in the wind
// turns the end of a stroke upwards, leaving the gaps between them intact.
float silkCloud(vec3 p){
  float base=fb(p*.52);
  p.y+=base*1.55+.47*sin(p.x*1.3+base*5.);
  p.x+=.85*cos(base*5.+p.y);
  return .72*fb(p)+.21*fb(p*vec3(1.85,3.8,2.35))+.07*n(p*14.);
}
vec3 firmament(vec3 d,float clearing,vec2 push){
  float day=cycle.x, dusk=cycle.y;
  float h=clamp(d.y,0.,1.);
  float facing=max(0.,dot(d,disc));
  float r=distance(d,disc), mr=distance(d,moon);
  float west=evening();
  float gold=dusk*(.43+.57*pow(facing,3.));
  float haze=exp(-h*5.4);
  vec3 rim=mix(vec3(.036,.085,.152),vec3(.42,.69,1.02),day);
  vec3 upper=mix(vec3(.0014,.006,.041),vec3(.009,.094,.382),day);
  upper=mix(upper,mix(vec3(.071,.205,.443),vec3(.064,.113,.319),west),dusk);
  rim=mix(rim,mix(vec3(1.61,.686,.57),vec3(2.13,.368,.138),west),gold);
  vec3 sky=mix(upper,rim,haze)+vec3(.008,.041,.189)*day*(1.-dusk)*exp(-abs(h-.32)*4.);
  // A pink belt continues into the antisolar twilight. The golden core
  // belongs to the sun, even when seen through a thin layer of cloud.
  float beltHeight=.154+.077*facing+.057*disc.y;
  float rose=exp(-26.*(h-beltHeight)*(h-beltHeight))*dusk;
  vec3 blush=mix(vec3(1.02,.309,.536),vec3(1.12,.122,.178),west);
  sky=mix(sky,blush,rose*(.38+.25*facing));
  sky+=vec3(.76,.284,.075)*gold*exp(-abs(h-.067)*10.);
  vec3 light=mix(vec3(1.,.794,.52),vec3(1.,.554,.213),dusk);
  float visibility=smoothstep(-.096,.025,disc.y);
  sky+=light*visibility*((.098+.41*dusk)*pow(facing,9.)+.43*exp(-6.*r)+1.21*exp(-28.*r));
  float overhead=smoothstep(.153,.433,h)*dusk;
  sky=mix(sky,upper,.83*overhead);
  // A warm disk and a soft penumbra, no screen-aligned diffraction spikes.
  float radius=.023+.012*dusk;
  sky+=light*visibility*8.*(1.-smoothstep(radius-.0018,radius+.0018,r));
  if(day<.995 && d.y>0.){
    float stars=nightStar(d,91.)*.94+nightStar(d.zxy,178.)*.41+dipper(d);
    float belt=dot(d,normalize(vec3(.83,.26,.45)))+.13*(fb(d*4.)-.5);
    float dust=exp(-abs(belt)*14.)*smoothstep(.3,.75,fb(d*14.));
    vec3 night=vec3(.048,.138,.193)*dust+vec3(.81,1.02,1.14)*stars*(.57+2.7*dust);
    float halo=exp(-abs(mr-.048)*54.);
    night+=vec3(.19,.48,.71)*(.29*exp(-6.5*mr)+.32*halo+.034*exp(-abs(mr-.109)*112.));
    float pearl=1.-smoothstep(.041,.046,mr);
    float crater=smoothstep(.315,.77,fb((d-moon)*73.+13.47)+.035*n(d*683.));
    float lightSide=smoothstep(-.021,.026,d.x-moon.x-.28*(d.y-moon.y));
    night+=vec3(1.11,1.52,1.59)*pearl*(.38+.91*crater)*(.28+.81*lightSide);
    if(conditions.w>.002)night+=conditions.w*(starVeil(d)+.74*night*min(1.,dust*2.));
    sky+=night*(1.-day)*smoothstep(.0,.115,h);
  }
  float under=rainfall.w*weather.y;
  float storm=under*(.75+.24*weather.w);
  if(d.y>-.055 && eye.y<strata.y+190.){
    vec3 clearSky=sky;
    vec2 plane=d.xz/max(.12,h+.158)-.095*push;
    vec2 scroll=windAt(clockT)*.00031+eye.xz*.00015;
    float strokes=fb(vec3(plane*2.+scroll,3.7));
    // Broad mid-level banks and a bright, torn edge facing the sun.
    vec3 p=vec3(plane*vec2(1.42,2.18)+scroll,13.82);
    // Roll the windward end of the cloud back into its own wake.
    vec2 bend=p.xy-vec2(.95,-2.48);
    float turn=3.18*exp(-2.15*dot(bend,bend));
    p.xy+=mat2(cos(turn)-1.,sin(turn),-sin(turn),cos(turn)-1.)*bend;
    float shape=fb(p+.44*fb(p*.67));
    float fringe=fb(p*4.82+shape);
    float density=shape+.19*fringe+.075*strokes+weather.x*.174-.795;
    float edge=smoothstep(-.064,.106,density);
    float sunlit=smoothstep(-.24,.18,shape-fb(p+vec3(sun.xz*.19,.06))+.52*(fringe-.45));
    float soft=pow(max(0.,dot(sun,d)),5.);
    vec3 body=mix(cloudShade(),cloudLight(),.064+.49*sunlit);
    body+=cloudLight()*(.19+.47*soft)*sunlit*exp(-abs(density-.052)*14.);
    body=mix(body,upper,.32*overhead);
    sky=mix(sky,body,edge*smoothstep(-.02,.14,h)*(.57+.42*weather.x)*(1.-.46*strata.w));
    vec3 overcast=mix(vec3(.055,.098,.162),vec3(.24,.333,.406),shape+.31*(fringe-.58));
    overcast*=.18+.82*day;
    sky=mix(sky,overcast,storm*(.68+.3*smoothstep(.03,.4,h)));
    sky+=vec3(.31,.47,.71)*cycle.z*(.075+.39*shape);
    sky=mix(sky,clearSky,max(clearing,smoothstep(strata.y-430.,strata.y+190.,eye.y)));
    sky+=cloudLight()*(.12+.32*fringe)*length(push)*(1.-clearing);
  }
  sky=mix(sky,rim*(.6-.31*under),smoothstep(.03,.33,-d.y));
  return sky;
}
// A rolling shelf joins the banks in wet air. Small octaves erode edges,
// leaving the broad shape in control of the gaps between clouds.
float bankShape(vec3 p) {
  float broad=n(p*vec3(.00143,.00196,.00273));
  vec3 q=p;
  q.z+=234.*(broad-.5);
  q.y+=46.*(broad-.51);
  float fair=(1.-aboveBanks())*(1.-smoothstep(.09,.51,weather.x));
  float f=bank(q)+56.*(broad-.46)-79.*fair;
  float deck=62.-abs(p.y-279.+48.*(broad-.5));
  float mass=(broad-.783+.315*weather.x+.29*weather.y)*274.;
  float shelf=min(deck,mass);
  // From above, the undersides of the fair-weather banks merge into a
  // rolling inversion. Vary the crest over several hundred metres while
  // keeping a continuous core under it. Wind, erosion and cuts are shared.
  float sea=aboveBanks();
  if(sea>.001 && p.y<570.){
    float rolls=textureLod(cells,vec3(p.x*.00054,.72,p.z*.00082),0.).r;
    float hill=298.+118.*broad+168.*(rolls-.38)+48.*weather.x;
    float body=min(p.y-142.,hill-p.y);
    shelf=max(shelf,body-305.*(1.-sea));
  }
  return max(f,shelf);
}
vec3 cloudscape(vec3 d,float jitter,out float depth){
  vec2 push;
  float clearing=canopyOpening(d,push);
  vec3 sky=firmament(d,clearing,push);
  if(skyCut.y>.001 || skyCut.z>.001)sky=heavenVault(d,sky);
  vec3 origin=cloudOrigin();
  float dy=(d.y<0.?-1.:1.)*max(.0001,abs(d.y));
  float t0=(79.-origin.y)/dy, t1=(798.-origin.y)/dy;
  float start=max(100.,min(t0,t1)), finish=min(6650.,max(t0,t1));
  float cost=mix(1.67,1.,fineSky);
  float tr=1., avg=0.;
  vec3 radiance=vec3(0.);
  float facing=pow(max(0.,dot(sun,d)),7.);
  vec3 dark=cloudShade(),lit=cloudLight();
  float sea=aboveBanks();
  float backlight=cycle.y*facing;
  float t=start+jitter*6.*cost;
  for(int i=0;i<66;i++){
    if(t>=finish||tr<.014)break;
    vec3 p=origin+t*d;
    float parting=openCloud(eye+t*d,p);
    float field=bankShape(p);
    if(field< -40. || parting>.995){
      t+=cost*max(27.,-field*.84);
      continue;
    }
    vec3 u=p*vec3(.00162,.00274,.00225);
    float l=textureLod(cells,u,0.).r;
    float m=textureLod(cells,u.zxy*3.27+.233,0.).r;
    float curl=(l-.51)*64.+(m-.48)*22.+(n(p*.093)-.5)*6.;
    float value=field+curl;
    float stepLen=cost*(clamp(8.-.51*value,8.,33.)+.006*t);
    if(value> -7.){
      float a=smoothstep(-7.,33.,value)*(1.-parting);
      float probe=textureLod(cells,u+sun*.042,0.).r;
      float shadow=bankShape(p+sun*87.);
      float crest=smoothstep(128.,493.,p.y);
      float lightness=clamp(.065+.38*crest+.405*smoothstep(-8.,52.,field-shadow)+.61*(l-probe),0.,1.);
      float scatter=exp(-.032*max(.0,shadow+.5*curl));
      vec3 col=mix(dark,lit,lightness*(.25+.75*scatter));
      col+=lit*(.14+.64*facing)*scatter*(1.-.76*a)*(.16+crest);
      // Light scattered back from the deck fills the shadowed pockets.
      // A low sun warms the top without flattening the cool cloud bellies.
      col+=sea*mix(dark,lit,.41)*(.19+.17*crest+.19*scatter);
      col+=vec3(1.,.58,.29)*backlight*scatter*(.12+.77*crest);
      col*=1.-.41*weather.y*(1.-crest)*(1.-sea);
      col=mix(col,sky,.46*smoothstep(830.,5930.,t)*(1.-sea));
      col+=(vec3(1.3,.61,.14)*skyCut.z+lit*.81)*parting*(1.-parting);
      float alpha=(1.-exp(-.043*a*stepLen))*smoothstep(100.,200.,t);
      avg+=t*tr*alpha;
      radiance+=tr*alpha*col;
      tr*=1.-alpha;
    }
    t+=stepLen;
  }
  if(dragonShade>.001 && tr<.98){
    vec3 hit=eye+d*(avg/(1.-tr));
    radiance*=1.-dragonShadow(hit.xz)*(1.-smoothstep(117.,349.,abs(hit.y-strata.x)));
  }
  depth=avg+tr*6800.;
  vec3 total=radiance+tr*sky;
  // Continue past the finite march to the true horizon, including views
  // from above the second layer. Never fill the opening of a sword cut.
  if(sea>.0 && dy<0.){
    float reach=(origin.y-264.)/(-dy);
    vec3 hit=origin+d*reach;
    float opening=openCloud(eye+d*reach,hit);
    float fill=sea*(1.-opening)*smoothstep(.001,.042,-dy);
    float farCloud=fb(vec3(hit.xz*.00068,17.));
    vec3 veil=mix(dark,lit,.26+.78*farCloud);
    total+=fill*tr*(veil-sky);
    total=mix(total,veil,fill*smoothstep(2770.,6080.,reach));
    total=mix(total,sky,fill*.74*smoothstep(3140.,16300.,reach));
    depth+=fill*tr*(min(6800.,reach)-6800.);
  }
  // Higher, thinner cloud fragments. Sample their world-space footprint
  // along the ray and blend into the rider's local wake at close range.
  float tHigh=(strata.y-eye.y)/dy;
  if(tHigh>88. && tHigh<8900.){
    vec3 at=eye+d*tHigh;
    float parting=max(clearing,openCloud(eye+d*tHigh,at));
    vec2 q=at.xz+windAt(clockT)-push*97.;
    float highMass=frontAt(vec2(at.z,-at.x)+windAt(clockT));
    float amount=min(1.,.32+.22*strata.w+.26*weather.x+.42*sea)*smoothstep(.05,.66,highMass);
    vec3 uv=vec3(q.x*.0026,11.,q.y*.0034);
    uv+=.63*fb(uv*1.63);
    float body=fb(uv);
    float edge=fb(uv*5.37+vec3(0.,3.,body*1.7));
    float shape=body+.26*edge-.657;
    float loose=smoothstep(-.058,.14,shape)*amount*smoothstep(88.,241.,tHigh)
      *(1.-smoothstep(3400.,8900.,tHigh))*smoothstep(.004,.074,abs(dy));
    float shoulder=smoothstep(-.16,.19,body-fb(uv+sun*.25)+.4*(edge-.5));
    vec3 col=mix(dark,lit,.084+.19*step(0.,-dy)+.22*edge+.48*shoulder);
    col+=lit*(.18+.37*facing)*shoulder*exp(-abs(shape-.071)*11.);
    loose*=(1.-parting)*mix(tr,1.,smoothstep(0.,120.,depth-tHigh));
    total=mix(total,col,loose);
    depth=mix(depth,min(tHigh,depth),loose);
  }
  // Project ice streamers onto their own wind field. From below they
  // show only through the lower gaps. Above them the sea lies behind.
  float iceRange=(wisps.y-eye.y)/dy;
  if(iceRange>0. && iceRange<33500. && abs(dy)>.012){
    vec2 plane=(eye.xz+d.xz*iceRange+windAt(clockT)*2.35)*.000161-.095*push;
    vec3 u=vec3(plane.x*1.52,plane.y*3.16+plane.x*.69,3.7);
    u.xy+=vec2(.36,.82)*fb(u*1.72);
    float strokes=silkCloud(u);
    float filaments=smoothstep(.51,.725,strokes+.065*weather.x);
    float wispy=smoothstep(.455,.70,silkCloud(u*vec3(.76,1.73,1.4)+7.4));
    float sheer=(.5*filaments+.142*wispy)*(.51+.49*cycle.x)*(.68+.32*weather.x);
    float view=smoothstep(.012,.108,abs(dy))*smoothstep(0.,170.,iceRange)*(1.-smoothstep(14500.,33500.,iceRange));
    float visible=dy<0.?1.:smoothstep(1200.,6600.,depth)*(1.-.87*weather.y*rainfall.w);
    total=mix(total,mix(dark,lit,.64+.34*facing),sheer*visible*view*(1.-clearing));
  }
  total*=mix(vec3(1.),vec3(.23,.35,.49),rainfall.w*weather.w);
  total*=mix(vec3(1.),vec3(.39,.53,.69),rainfall.w*conditions.y);
  if(conditions.z>.001 && d.y>.02)total+=rainBow(d)*conditions.z*rainfall.w;
  total*=mix(vec3(1.),vec3(.32,.45,.61),squall.x);
  if(cycle.z>.002)total+=vec3(.58,.71,1.16)*cycle.z*(.18+lightning(d)*1.76);
  return total;
}
// Work in units of the final aperture radius. Intersect a shallow bounded
// volume over the target so the rolling lip shows parallax as the camera dives.
vec3 storm(vec3 d,vec3 sky,float jitter,inout float depth){
 float radius=aperture.x, open=aperture.y;
 vec3 e=(eye-gate.xyz)/radius;
 float range=max(length(e),.0001);
 vec3 axis=-e/range;
 float facing=dot(d,axis);
 vec3 lateral=d-axis*facing;
 float theta=length(lateral);
 vec3 spoke=lateral/max(theta,.015);
 float r=range*theta+max(0.,-facing)*3.;

 // A gold front races from the centre to the horizon, preserving cloud shadows.
 float envelope=smoothstep(.0,.32,aperture.z+.125*facing);
 float weight=eclipse.x*(.39+.61*envelope);
 float skyLight=dot(sky,vec3(.22,.67,.11));
 vec3 stratus=d*5.+vec3(0.,clockT*.047,-clockT*.026);
 float folds=fb(stratus+.93*fb(stratus*1.72));
 float layer=clamp(.51*skyLight+.87*folds+.089*max(d.y,0.),.0,1.);
 vec3 amber=mix(vec3(.063,.014,.004),vec3(1.55,.643,.072),smoothstep(.39,.99,layer));
 amber+=vec3(.2,.068,.012)*folds;
 float streak=fb(spoke*8.2+vec3(.29*r,.074*clockT,.218*r));
 float glow=exp(-.37*r);
 amber+=vec3(.77,.342,.054)*glow*(.12+.87*smoothstep(.32,.81,streak));
 float throat=.055+.985*open;
 // A darker cavity behind the gold hand keeps the fingers readable.
 vec3 cavity=vec3(.129,.036,.012)+vec3(.48,.206,.035)*folds*folds;
 amber=mix(amber,cavity,open*(1.-smoothstep(.33,1.28,r)));

 float b=dot(e,d);
 float disc=b*b-dot(e,e)+8.41;
 if(disc>.0){
   float slope=(d.y<0.?-1.:1.)*max(.0001,abs(d.y));
   float lo=(-.57-e.y)/slope,hi=(.57-e.y)/slope;
   float start=max(max(.0,min(lo,hi)),-b-sqrt(disc));
   float end=min(max(lo,hi),-b+sqrt(disc));
   if(end>start){
     // Advect the noise with the opening rather than dissolving a static ring.
     float ds=(end-start)/16.;
     float t=start+ds*(.34+.32*jitter);
     vec3 scattered=vec3(0.);
     float transmission=1.;
     for(int k=0;k<16;k++){
       vec3 p=e+t*d;
       t+=ds;
       float radial=length(p.xz);
       float delta=radial-throat;
       if(delta<-.24||radial>2.85)continue;
       float curl=.21*clockT+.58*open-.62*radial-.32*p.y;
       vec2 ring=mat2(cos(curl),sin(curl),-sin(curl),cos(curl))*p.xz/max(.001,radial);
       vec3 q=vec3(ring*(radial-.67*open),p.y*.86+clockT*.051)*4.1;
       float field=fb(q)*.89+.11*n(q*12.2);
       float edge=delta+.76*(field-.5);
       float wall=1.-smoothstep(.05,.77,abs(delta-.22));
       float altitude=p.y+.14*wall-.13*ring.y-.23*(field-.5);
       float bank=1.-abs(altitude)/(.194+.247*wall);
       float thickness=(field-.50+.177*bank)*smoothstep(-.07,.17,edge)
                    *smoothstep(-.08,.19,bank)*(1.-smoothstep(1.73,2.83,radial));
       if(thickness<=.0)continue;
       // Inward lighting sample on the same advected field, brighter on the
       // central lip, darkening towards the underside of the trailing bank.
       vec3 lightStep=vec3(-.47*ring,.19);
       float occ=.67*n(q+lightStep)+.33*n((q+lightStep).zxy*2.07+11.9);
       float lit=clamp(.51+2.37*(field-occ)+.12*altitude,.03,1.);
       float fringe=exp(-3.68*max(.0,edge));
       vec3 shade=mix(vec3(.112,.036,.016),vec3(1.52,.636,.127),lit*lit);
       shade+=vec3(2.6,1.43,.44)*fringe*(.23+1.18*lit);
       float alpha=1.-exp(-thickness*ds*34.);
       scattered+=transmission*alpha*shade;
       transmission*=1.-alpha;
       if(transmission<.024)break;
     }
     float planeR=length(e.xz-d.xz*e.y/slope);
     float lip=exp(-5.8*abs(planeR-throat+.26*(folds-.5)));
     amber+=vec3(2.94,1.57,.42)*lip*(.63+streak);
     amber=amber*transmission+scattered;
   }
 }
 // Lift the ordinary weather bank out of the way of the high-altitude hand.
 // The amber cloud layer and its physical dial share the same world centre.
 float clear=smoothstep(.0,.31,eclipse.x)*smoothstep(-.08,.5,facing);
 depth=mix(depth,max(depth,1.57*range*radius),clear);
 return mix(sky,amber,weight);
}
void main(){
 vec3 d=normalize(rays*vec3(uv0*2.-1.,-1.));
 float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
 float z;
 // Every region occupies the same moving cloud field. Only the local light,
 // height and weather shift with the rider.
 vec3 sky=cloudscape(d,j,z);
 float sacred=dot(sacredLight,vec3(1.));
 if(sacred>.001){
   // Keep the copper observatory, maple and volcanic light local. The
   // horizon silhouettes sit under the same moving sky as the flight.
   vec3 tint=vec3(1.)+sacredLight.x*vec3(-.06,.065,.035)+sacredLight.y*vec3(.26,-.046,-.18);
   sky*=tint*(1.-.29*wingShade*wingShade);
   sky+=sacredLight.y*cycle.x*vec3(.32,.081,.024)*exp(-abs(d.y-.12)*5.);
   if(d.y<.42){
     float horizon=d.y+(eye.y-890.)*.0001+wonderColor.y*.165;
     vec3 ink=mix(cloudShade(),vec3(.018,.076,.105),.61);
     float front=1.-smoothstep(.0,.25,horizon);
     for(int j=0;j<3;j++){
       float k=float(j);
       vec3 p=vec3(normalize(d.xz+vec2(.00001))*(7.+k*2.)+eye.xz*(.00032+k*.00022),k*8.);
       float ridge=.191-.072*k-.53*abs(fb(p)-.54)+.121*(fb(p*3.7)-.5)+.024*(fb(p*16.)-.5);
       float veil=smoothstep(.0,.012,ridge-horizon)*(1.-smoothstep(.02,.285,ridge-horizon));
       sky=mix(sky,ink,veil*sacred*(.23+.084*k)*front*smoothstep(700.,2700.,z));
     }
   }
 }
 if(dawnRing.w>0.){
   // The first light comes through the gap in the astronomical rings.
   float r=distance(d,dawnRing.xyz);
   float heat=exp(-r*2.1);
   float morning=1.-smoothstep(.05,.61,d.y);
   sky*=mix(vec3(.47,.58,.79),vec3(1.2,.76,.50),morning);
   sky+=vec3(1.,.4,.135)*(.31*morning+1.36*heat);
   sky+=vec3(1.52,1.,.36)*(2.7*exp(-14.*r)+9.*(1.-smoothstep(.028,.031,r)));
 }
 if(eclipse.x>.001)sky=storm(d,sky,j,z);
 sky*=mix(vec3(1.),vec3(.13,.31,.42),eclipse.y);
 if(divinePower.x>.001){
   // Keep the high bank behind the emerging claws. A narrow strip of
   // reflected daylight separates the five silhouettes from the sea.
   float field=fb(d*vec3(3.8,18.,3.8)+vec3(clockT*.058,0.,0.));
   float edge=exp(-abs(d.y-.032-.128*field)*6.6);
   float rim=pow(max(0.,dot(d.xz,sun.xz)),4.);
   float clouds=dot(sky,vec3(.25,.58,.17));
   vec3 stormSky=mix(vec3(.003,.014,.034),vec3(.034,.12,.142),field);
   stormSky+=vec3(.045,.119,.143)*min(1.55,clouds)*field;
   stormSky+=mix(vec3(.17,.41,.37),vec3(.85,.62,.269),rim)*edge*(.63+.65*field);
   if(auraTint.w>.0){
     vec3 hues=auraTint.rgb;
     vec3 bank=vec3(.009,.015,.035)+hues*(.018+field*field*.19);
     bank+=hues*(.054*min(1.6,clouds)+edge*(.36+.21*rim));
     stormSky=bank;
   }
   sky=mix(sky,stormSky,divinePower.x);
 }
 gl_FragColor=vec4(sky,z);}`;

// 天空材质工厂：weather 直通引擎 scene.userData.weather 的同一批 uniform（活引用），
// clockT/eye/rays/skyAxis/skyCut 由 adapter 每帧驱动。
export function createSkyGate(T,weatherUniforms,heapVec4,heapVec3){
  const noiz=E0(), banks=V0(), cells=R0();
  const V4=(x,y,z,w)=>new F3.h(x,y,z,w), V3=(x,y,z)=>new F3.V(x,y,z);
  const u={
    noiseTex:{value:noiz}, banks:{value:banks}, cells:{value:cells},
    blastSpheres:{value:Array.from({length:8},()=>V4(0,0,0,0))},
    blastCaps:{value:Array.from({length:8},()=>V4(0,0,0,0))},
    blastCount:{value:0},
    divinePower:{value:V3(0,0,0)}, auraTint:{value:V4(0,0,0,0)},
    dawnRing:{value:V4(0,0,0,0)}, eclipse:{value:V4(0,0,0,0)},
    gate:{value:V4(0,0,0,0)}, aperture:{value:V3(0,0,0)},
    sacredLight:{value:V3(0,0,0)}, wonderColor:{value:V3(0,0,0)},
    conditions:{value:V4(0,0,0,0)},
    verdure:{value:1}, paradise:{value:0}, court:{value:0},
    dragonShade:{value:0}, wingShade:{value:0},
    fineSky:{value:1},
    sun:{value:V3(-.66,.58,-.7).normalize()},
    clockT:{value:0}, eye:{value:new F3.V(0,0,0)}, rays:{value:new F3.a9()},
    skyAxis:{value:V4(0,0,1,0)}, skyCut:{value:V4(-99,0,0,0)},
  };
  // 天气系统同一批 uniform 活引用（cycle/weather/strata/wisps/rainfall/disc/climateMap/bolt/squall）
  if(weatherUniforms)for(const k of ['cycle','weather','strata','wisps','rainfall','disc','moon','climateMap','bolt','squall','conditions'])
    if(weatherUniforms[k]!==undefined)u[k]={value:weatherUniforms[k]};
  const mat=new ShaderMaterial({uniforms:u,vertexShader:G0,fragmentShader:SKY_GLSL,depthTest:false,depthWrite:false,toneMapped:false});
  const scene=new Scene();
  const quad=new Mesh(new PlaneGeometry(2,2),mat);
  quad.frustumCulled=false;scene.add(quad);
  return {scene,uniforms:u,material:mat};
}
