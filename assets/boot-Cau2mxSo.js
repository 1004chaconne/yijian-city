import{r as on,w as pi,p as mi,d as jn,o as Po,a as vi,b as Dn,u as ao,c as Go,e as Ya,W as gi,t as xi,f as yi,g as wi,s as bi,h as ki,i as zi,j as Mi,k as Si,l as an,m as Ai,n as Pi,q as Ci,v as Ti,x as sn,y as qi,z as Li,A as ji,B as Di,C as Fi,D as Vi,E as Ri,F as $i}from"./index-QZw2uPju.js?v=27";import{l as Ka,g as Fn,b as _i,e as st,r as Wi,c as Bi,a as Ii,d as Zi,f as Hi,h as Ui,V as nn,i as Oi,j as Ei,R as Gi,S as Xi,k as Ni,p as io,m as rn,n as Yi,C as Ki,o as Vn,q as ya,s as Ra,t as Qi,u as Ji,v as Rn,w as $n,x as qs,y as ln,z as e0,A as t0,B as o0}from"./projectileHits-Bc1U3p-u.js?v=23";import{M as Ye,Y as wa,_ as Ls,$ as Jt,a0 as ro,V as me,h as Oe,a1 as lo,P as pt,n as Ze,g as _e,a2 as no,f as Eo,j as Ut,t as At,c as ba,b as et,N as a0,L as cn,a3 as fn,a4 as s0,a5 as ka,a6 as n0,R as i0,w as Sa,a7 as r0,a8 as l0,J as ls,X as c0,a9 as cs,aa as Nt,K as _n,G as jt,ab as fs,O as Io,ac as dn,T as ds,ad as f0,ae as d0,l as Ha,af as js,i as h0,k as u0,B as Xo,a as Zo,S as va,m as p0,C as Ua,u as Wn,ag as m0,ah as v0,ai as Bn,aj as g0,ak as x0,d as y0,al as In,e as Zt,am as w0,an as Zn,ao as b0,A as Co,ap as Hn,Q as Ho,p as so,Z as Ds,q as k0,r as Fs,aq as z0,ar as Un,as as M0,at as S0,au as A0,o as P0,av as C0}from"./three-BUBko260.js?v=20";import{prepareFoley as T0}from"./foley-LL-EZ9Ol.js?v=20";const hn="zhaoyuan.look";function q0(o=globalThis){const t=Ka.find(l=>{var c,n,i;return l.id===((i=(n=(c=o.document)==null?void 0:c.documentElement)==null?void 0:n.dataset)==null?void 0:i.previewLook)});let e=t??Ka[0],r=!t;if(!t)try{o.localStorage.removeItem(hn)}catch(_){}/* city: force default look */return{get selected(){return e},get persistent(){return r},choose(l){const c=Ka.find(n=>n.id===l);if(c&&(e=c,!t))try{o.localStorage.setItem(hn,l),r=!0}catch{r=!1}}}}const On=`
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
`,L0=`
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
`,{smoothstep:Qa}=Ye;function j0(o,t,e,r,l=!1){if(!o||o.age>=on||o.age<=-pi){r.set(0,0,0,0);return}const{x:c,z:n,dx:i,dz:a,age:s,length:f}=o,v=t.x-c,m=t.z-n,h=Ye.clamp(mi(o,t.x,t.z),0,f),d=Math.hypot(v-i*h,m-a*h),S=(1-Qa(d,5200,11e3))*(1-Qa(s,48,on)),V=o.light*(l?.69:1)*(1-Qa(d,1350,4e3));e.set(c,n,i,a),r.set(s,S,V,f)}const En=`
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
${_i}
float openCloud(vec3 world,inout vec3 displaced){
  float cut=bladeOpening(world,displaced);
  if(blastCount==0 || cut>.995)return cut;
  return max(cut,blastOpening(world,displaced));
}
`,D0=`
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
`,F0=`
vec3 heavenLight(vec3 d,float dist,vec3 c,float sky){
  float range=min(dist,1300.);
  vec2 start=skyCoordinates(eye.xz);
  vec2 slope=vec2(dot(d.xz,skySide()),dot(d.xz,skyAxis.zw));
  vec2 hit=start+slope*dist;
  float lit=(1.-sky)*smoothstep(-65.,68.,hit.y)*exp(-.0067*abs(hit.x));
  float light=skyCut.z;
  c*=mix(vec3(1.),vec3(.69,.82,1.03),light*(1.-lit)*(1.-sky));
  // Gild the ground but leave the dark interior of the airborne fracture visible.
  float heightAboveCut=eye.y+d.y*dist;
  float halo=1.-.92*smoothstep(23.,94.,heightAboveCut)*(1.-smoothstep(.48,.98,skyCut.x));
  // Let the shadow and the displaced water read before gilding the rift.
  float afterglow=smoothstep(.035,.58,skyCut.x);
  c+=light*lit*vec3(.47,.27,.093)*smoothstep(2.,114.,dist)*halo*(.046+.66*afterglow);
  float facing=smoothstep(-.05,.77,slope.y);
  if(facing<=.001 || range<24.)return c;
  float t=(range-21.)*.2;
  float shafts=0.;
  for(int i=0;i<5;i++){
    float s=21.+(float(i)+.5)*t;
    vec2 q=start+s*slope;
    float height=eye.y+s*d.y;
    float beam=abs(q.x)-(.19*height+70.);
    float density=exp(-abs(beam)*.012);
    vec3 drift=vec3(beam*.052+sign(q.x)*7.,q.y*.0022,skyCut.x*.45);
    float strands=textureLod(noiseTex,drift/64.,0.).r;
    shafts+=density*(.15+smoothstep(.47,.94,strands))*smoothstep(0.,125.,q.y);
  }
  c+=vec3(1.04,.671,.285)*shafts*light*facing*t*.00059*mix(halo,1.,sky)*(.17+.83*afterglow);
  return c;
}
`,po=256,Aa=72,Pa=20,Ja=11;function V0(){const o=new Uint8Array(po*Aa*po);let t=2318461;const e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=70;function l(i,a,s,f,v,m){const h=i/Pa+127.5,d=(a-36)/Ja-.5,S=s/Pa+127.5,V=Math.min(f,v,m),_=f/Pa,R=v/Ja,u=m/Pa,p=1+r/V,x=Math.max(0,Math.floor(h-_*p)),b=Math.min(po-1,Math.ceil(h+_*p)),z=Math.max(0,Math.floor(d-R*p)),F=Math.min(Aa-1,Math.ceil(d+R*p)),$=Math.max(0,Math.floor(S-u*p)),P=Math.min(po-1,Math.ceil(S+u*p));for(let k=$;k<=P;k++)for(let g=z;g<=F;g++){const y=((k-S)/u)**2+((g-d)/R)**2;if(y>p**2)continue;let M=(k*Aa+g)*po+x;for(let C=x;C<=b;C++,M++){const q=V*(1-Math.sqrt(y+((C-h)/_)**2)),O=127.5+1.82*Math.min(q,(g+.5)*Ja-76);O>o[M]&&(o[M]=Math.min(255,O+.5))}}}function c(i,a,s,f,v,m){for(let h=0;h<24;h++){const d=h/23,S=d*2-1,V=(.52+.5*e())*Math.sin(Math.PI*(.06+.88*d))**.7,_=i+S*s,R=a+m*S+Math.sin(4*S)*f*.21,u=v*V*(.5+.5*d);l(_,185+u*.32,R,V*s*.37,40+u*.43,f*V);for(let p=0;p<8;p++){const x=e()*2-1,b=u*(.37+.58*e())*(1-x*x),z=14+V*(.07+.24*e())*v;l(_+(e()-.5)*s*.18,190+b,R+x*f*V,z*1.7,z*.8,z)}}}c(-710,-1530,1310,445,476,-168),c(1580,-940,680,562,285,369),c(-1460,470,643,506,361,260),c(714,1487,1416,428,405,238),c(-495,146,422,187,158,-89),c(528,-42,448,220,198,142);const n=new wa(o,po,Aa,po);return n.format=Ls,n.minFilter=n.magFilter=Jt,n.wrapR=n.wrapS=ro,n.needsUpdate=!0,n}function R0(){const t=new Uint8Array(262144);let e=64348;const r=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let c=0;c<8;c++)for(let n=0;n<8;n++)for(let i=0;i<8;i++){const a=i*8+r()*8,s=n*8+r()*8,f=c*8+r()*8;for(let v=Math.floor(f)-8;v<=f+8;v++)for(let m=Math.floor(s)-8;m<=s+8;m++){const h=(v-f)**2+(m-s)**2;if(!(h>=64))for(let d=Math.floor(a)-8;d<a+8;d++){const S=((v&63)*64+(m&63))*64+(d&63);t[S]=Math.max(t[S],255-31.875*Math.sqrt(h+(d-a)**2))}}}const l=new wa(t,64,64,64);return l.format=Ls,l.minFilter=l.magFilter=Jt,l.wrapS=l.wrapT=l.wrapR=ro,l.needsUpdate=!0,l}const Gn=`
uniform sampler3D banks;
${On}
${En}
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
`,$0=`
${Gn}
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
${D0}
${L0}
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
`,{smoothstep:Et,lerp:It}=Ye,ra=1.2,Rt=Math.ceil(vi.distance/ra),Xn=3.8,hs=2.25,xt=48,to=1.25,Nn=xt*to;function un({data:o,width:t},e,r,l){e=e*t-.5,r=r*t-.5,l=l*t-.5;const c=Math.floor(e),n=Math.floor(r),i=Math.floor(l),a=t-1;function s(f,v){const m=((v&a)*t+(f&a))*t;return It(o[m+(c&a)],o[m+(c+1&a)],e-c)}return It(It(s(n,i),s(n+1,i),r-n),It(s(n,i+1),s(n+1,i+1),r-n),l-i)/255}const $a=[.00183,.00235,.00206];function pn(o,t,e,r,l){if(!o||!t||!l)return 1;const c=e.x+10*r,n=e.y-.16*r,i=e.z-3*r,a=un(o.image,c*54e-5,.72,i*82e-5),s=un(o.image,c*$a[0],n*$a[1],i*$a[2]),f=Math.min(Math.abs(e.y-t.base-30),Math.abs(e.y-t.upper-30)),v=.68*a+.32*s+.085*t.cover-.002*(f-52)-.005*Math.max(0,f-58);return It(1,Et(v,.275,.595),l)}function _0(){const o=new Uint8Array(xt**3*4),t=new Uint32Array(o.buffer),e=new wa(o,xt,xt,xt);e.minFilter=e.magFilter=Jt,e.needsUpdate=!0;const r=new me;function l(n){r.copy(n).divideScalar(to).floor().multiplyScalar(to).addScalar(-Nn/2),t.fill(8421504),e.needsUpdate=!0}function c(n,i,a){if(a<.001)return;const s=(n.x-r.x)/to-.5,f=(n.y-r.y)/to-.5,v=(n.z-r.z)/to-.5,m=(2.7+a*6.5)/to;if(s<-m||f<-m||v<-m||s>xt+m||f>xt+m||v>xt+m)return;const h=a*(1-Et(i,.35,hs));if(h*255<.5)return;const d=(2.7+a*(1.1+5.4*(1-Math.exp(-i*7))))/to,S=1/(d*d),V=Math.max(0,Math.ceil(s-d)),_=Math.min(xt,Math.ceil(s+d)),R=Math.max(0,Math.ceil(f-d)),u=Math.min(xt,Math.ceil(f+d)),p=Math.min(xt,Math.ceil(v+d));for(let x=Math.max(0,Math.ceil(v-d));x<p;x++){const b=(v-x)**2;for(let z=R;z<u;z++){const F=b+(f-z)**2;if(F*S>=1)continue;const $=(x*xt+z)*xt;for(let P=V;P<_;P++){const k=1-(F+(s-P)**2)*S;if(k<=0)continue;const g=Math.round(255*k*k*h),y=($+P)*4;if(g<=o[y+3])continue;const M=255*k*h/d;o[y]=128+(P-s)*M,o[y+1]=128+(z-f)*M,o[y+2]=128+(x-v)*M,o[y+3]=g}}}}return{texture:e,origin:r,begin:l,stamp:c}}function W0(o,t,e,r){const l=new lo().copy(new pt(1,1));function c(m,h=4){const d=new no(new Float32Array(h*Rt),h,!1,2);return l.setAttribute(m,d.setUsage(Eo)),d}const n=c("source"),i=c("motion"),a=c("across",3),s=new Ze({transparent:!0,depthWrite:!1,uniforms:{noiseTex:{value:t},rawZ:{value:e},dim:{value:1},cycle:{value:(r==null?void 0:r.uniforms.cycle)??new Oe(1,0,0,8)}},vertexShader:`
      attribute vec4 source, motion;
      attribute vec3 across;
      varying vec3 sampleAt;
      varying vec2 plane;
      varying float opacity;
      varying vec4 clip;
      uniform float dim;
      void main(){
        float side=float(gl_InstanceID%2)*2.-1.;
        float age=source.w, speed=motion.w;
        vec3 dir=motion.xyz;
        vec3 up=cross(across,dir);
        float phase=dot(source.xyz,vec3(.23,.29,-.19))+side*2.12;
        float roll=age*3.7+.58*sin(phase);
        float width=.39+.43*speed+1.92*sqrt(age)+age*.81;
        float spread=1.54+(1.-exp(-age*10.))*(1.52+speed*1.65)+age*1.43;
        vec3 p=source.xyz+across*side*(spread+sin(roll+.5)*width*.38);
        p+=up*(-.52+width*(.36*cos(roll)+.21*sin(phase*1.6))+.47*age);
        p+=vec3(-.79,.18,.29)*age;
        vec3 v=(viewMatrix*vec4(p,1.)).xyz;
        vec3 axis=mat3(viewMatrix)*dir;
        vec2 projected=axis.xy-axis.z*v.xy/min(-.1,v.z);
        float stretch=length(projected);
        vec2 along=stretch>.001?projected/stretch:vec2(1.,0.);
        plane=uv*2.-1.;
        vec2 offset=along*plane.x*(width+min(1.6,stretch)*2.4)+vec2(-along.y,along.x)*plane.y*width;
        v.xy+=offset;
        sampleAt=(vec3(offset,0.)*mat3(viewMatrix)+p-up*age*.56)*1.64;
        opacity=dim*speed*smoothstep(3.5,11.,-v.z)*smoothstep(.0,.043,age)
             *(1.-smoothstep(.35,${Xn},age))*(.83+.45*min(1.,stretch))/(.87+width*.37);
        clip=projectionMatrix*vec4(v,1.);
        gl_Position=clip;
        if(opacity<.001)gl_Position=vec4(2.,0.,0.,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D noiseTex;
      uniform vec4 cycle;
      uniform sampler2D rawZ;
      ${Po}
      varying vec4 clip;
      varying vec3 sampleAt;
      varying vec2 plane;
      varying float opacity;
      void main(){
        float r=dot(plane,plane);
        if(r>1.)discard;
        vec2 uv=clip.xy/clip.w*.5+.5;
        if(behindSurface(texture2D(rawZ,uv).r,0.))discard;
        vec3 q=sampleAt/64.;
        float eddy=texture(noiseTex,q*.53).r;
        float f=.32*eddy+.36*texture(noiseTex,q+eddy*.036).r+.21*texture(noiseTex,q.zxy*2.73).r
                +.11*texture(noiseTex,q.yzx*6.1).r;
        float a=smoothstep(.195,.606,f-.33*r)*(1.-r);
        float edge=texture(noiseTex,q+eddy*.036+vec3(-.003,.008,-.003)).r;
        vec3 col=mix(vec3(.065,.137,.252),vec3(1.21,1.36,1.48),smoothstep(.35,.79,f+.72*(f-edge)));
        col*=mix(vec3(.11,.24,.42),vec3(1.),cycle.x)*mix(vec3(1.),vec3(1.33,.79,.59),cycle.y);
        gl_FragColor=vec4(col,a*opacity);
      }`}),f=new _e(l,s);f.name="御剑 · 云尾",f.frustumCulled=!1,f.visible=!1,o.add(f);function v(m,h){l.instanceCount=m*2,f.visible=m>0,f.visible&&(s.uniforms.dim.value=h,ao(n,m),ao(i,m),ao(a,m))}return{source:n,motion:i,across:a,draw:v}}function B0(o,t,e,r,l){const c=_0(),n=W0(o,t,e,r),i=Array.from({length:Rt},()=>({p:new me,dir:new me,across:new me,time:0,strength:0})),a=new me,s=new me,f=new me,v=new me(1,0,0),m=new me;let h=0,d=0,S=0,V=1,_=!1;const R={wakeMap:{value:c.texture},wakeOrigin:{value:c.origin},rider:{value:m},heading:{value:new Oe(0,0,-1,0)},wakeRight:{value:v},wakePhase:{value:0},levelFlight:{value:1},wakeActive:{value:!1},airWeight:{value:0}};function u(){h=d=S=0,_=R.wakeActive.value=!1,R.airWeight.value=0,R.heading.value.w=0,R.wakePhase.value=0,R.levelFlight.value=V=1,n.draw(0)}function p(x,b,z,F=!1,$=!1,P=0){if(!z)return u();const k=r==null?void 0:r.state,g=k?k.layer:Et(z.y,62,132)*(1-Et(z.y,800,1150));if(g<=.001)return u();_||m.copy(z);const y=a.subVectors(z,m).length(),M=y>($?Math.max(90,Dn(x)):90);M&&u(),_=!0,R.airWeight.value=g*(F?.76:1);const C=x>0?y/x:0,q=Et(C,3,26)*(.78+.22*Et(C,46,160)),O=R.heading.value;if(q>0&&!M){a.divideScalar(y);const B=Et(Math.abs(a.y),.61,.91);v.set(-a.z,0,a.x).normalize(),B>0&&(f.set(Math.cos(P),0,-Math.sin(P)).projectOnPlane(a).normalize(),v.dot(f)<0&&B<1&&f.negate(),v.lerp(f,B).normalize()),O.set(a.x,a.y,a.z,It(O.w,q,1-Math.exp(-x*20)));const W=R.levelFlight,Z=1-Et(Math.abs(a.y),.13,.56),w=1-Math.exp(-x*7);V=It(V,Z,w),W.value=It(W.value,It(Z,V,(k==null?void 0:k.wet)??0),w),Math.abs(W.value-Z)<.001&&(W.value=Z),R.wakePhase.value+=It(3.37*x,.065*y+.92*x,W.value);const j=Math.floor((y+S+1e-8)/ra);for(let L=1;L<=j;L++){const H=Math.min(y,L*ra-S),X=i[h];X.p.copy(m).addScaledVector(a,H),X.p.y+=.78,X.dir.copy(a),X.across.copy(v),X.time=b-x*(1-H/y),X.strength=q*g*pn(l==null?void 0:l.value,k,X.p,X.time,W.value),h=(h+1)%Rt,d=Math.min(Rt,d+1)}S=Math.max(0,y+S-j*ra)}else S=0,O.w*=Math.exp(-x*2.6);for(;d&&b-i[(h+Rt-d)%Rt].time>=Xn;)d--;m.copy(z);const U=O.w>.01;if(R.wakeActive.value=U||d>0&&b-i[(h+Rt-1)%Rt].time<hs,R.wakeActive.value&&(c.begin(z),U)){const B=4+9*O.w;for(let W=0;W<B;W+=ra){s.copy(z).addScaledVector(O,W),s.y+=.78;const Z=pn(l==null?void 0:l.value,k,s,b,R.levelFlight.value)*O.w;c.stamp(s,0,Z*(1-Et(W/B,.2,1)))}}for(let B=0;B<d;B++){const W=i[(h+Rt-d+B)%Rt],{p:Z,dir:w,strength:j}=W,L=b-W.time;L<hs&&c.stamp(Z,L,j),n.source.setXYZW(B,Z.x,Z.y,Z.z,L),n.motion.setXYZW(B,w.x,w.y,w.z,j),n.across.setXYZ(B,W.across.x,W.across.y,W.across.z)}return n.draw(d,F?.55:1),g*R.levelFlight.value}return{uniforms:R,reset:u,update:p}}const Yn=`
uniform sampler3D wakeMap;
uniform vec3 wakeOrigin;
uniform bool wakeActive;
uniform float airWeight;
uniform vec3 rider;
uniform vec4 heading;
uniform vec3 wakeRight;
uniform float wakePhase, levelFlight;
vec4 wakeAt(vec3 p){
  if(!wakeActive)return vec4(0.);
  vec3 uvw=(p-wakeOrigin)/${Nn}.;
  vec3 edge=abs(uvw-.5);
  float rim=max(edge.x,max(edge.y,edge.z));
  if(rim>=.49)return vec4(0.);
  vec4 w=textureLod(wakeMap,uvw,0.);
  w.rgb=(w.rgb-128./255.)*smoothstep(.0,.1,w.a);
  w.a=min(1.,1.62*w.a);
  return w*(1.-smoothstep(.37,.49,rim));
}
`,I0=`
precision highp sampler3D;
uniform sampler3D noiseTex, cells;
uniform sampler2D rawZ;
uniform vec3 eye,sun;
uniform float nearZ,farZ,clockT,fineSky,court,paradise;
uniform mat3 rays;
varying vec2 uv0;
${jn}
${Gn}
${Yn}
float noiseAt(vec3 q){ return textureLod(noiseTex,q/64.,0.).r; }
const vec3 lobeScale=vec3(${$a.join(",")});
void main(){
  vec3 ray=rays*vec3(2.*uv0-1.,-1.);
  float z=texture2D(rawZ,uv0).r;
  float stopAt=cameraMeters(z,nearZ,farZ)*length(ray);
  vec3 d=normalize(ray);
  vec3 origin=cloudOrigin();
  float trans=1.;
  vec3 light=vec3(0.);
  float horizontal=levelFlight;
  // While the bank is still horizontal, a new vertical wake faces the
  // camera head-on. Bring up the bright lips as the bank catches up.
  float lipWeight=1.-weather.y*horizontal*smoothstep(.56,.91,abs(heading.y));
  float start=1.+1.4*horizontal, ratio=mix(1.43,1.35,fineSky);
  float sunward=pow(max(0.,dot(d,sun)),6.);
  vec3 drift=vec3(windAt(clockT),-.16*clockT).xzy;
  vec3 up=cross(wakeRight,heading.xyz);
  vec3 offset=eye-rider-vec3(0.,.78,0.);
  float focus=-dot(offset,d);
  for(int i=0;i<34;i++){
    if(start>=min(stopAt,221.) || trans<.05)break;
    // Concentrate short steps around the sword even with the lens
    // pulled well back. Use longer steps through the distant bank.
    float stepSize=max(.38,.39*abs(start-focus))*mix(1.55,1.,fineSky);
    float dsNear=max(.54,.31*abs(start-focus));
    float dsFar=min(24.,start*.233);
    float stride=min(dsNear,dsFar)*mix(1.45,1.,fineSky);
    float end=min(stopAt,start+mix(min(start*(ratio-1.)+.27,stepSize),stride,horizontal));
    float ds=end-start;
    float t=start+ds*.5;
    start=end;
    vec3 p=eye+d*t;
    vec4 w=wakeAt(p);
    // Pull the sample towards the track so the same filaments curl outwards.
    vec3 swept=p-5.7*w.rgb;
    float rim=length(w.rgb);
    vec3 air=swept+drift;
    vec3 bankPoint=origin+t*d;
    float parting=openCloud(p,bankPoint);
    if(parting>.99)continue;
    vec3 q=air*vec3(.34,.49,.35);
    float folds=noiseAt(q*.33);
    float detail=noiseAt(q+folds*1.43);
    float level=p.y-strata.x;
    if(abs(p.y-strata.y)<abs(level)) level=p.y-strata.y;
    float close=1.-smoothstep(7.,27.,t);
    float strands=smoothstep(.43,.73,folds*.54+detail*.46);
    float density=0., contact=1., lighting=0.;
    // Keep the deep shelf around steep ascents. Blend in the rolling
    // surface over the course of levelling out.
    if(horizontal<1.){
      vec3 u=air*vec3(.006,.013,.006);
      float bankWeight=smoothstep(-32.,18.,bank(bankPoint));
      float large=textureLod(cells,u*.31,0.).r;
      float mid=textureLod(cells,u,0.).r;
      float shape=.47*large+.26*mid+.19*folds+.08*detail;
      float fog=smoothstep(.54,.69,shape+.081*bankWeight);
      float shelf=1.-smoothstep(60.,158.,abs(level-32.+22.*(large-.5)));
      float body=smoothstep(.50,.67,.61*large+.26*mid+.13*folds);
      float bankBody=(.005+.014*bankWeight)*fog+shelf*(.011*weather.y+(.014+.021*weather.x)*body);
      float vapor=close*(.056*fog+.059*strands+.025+.24*rim*(.26+strands));
      density=bankBody*(1.-smoothstep(97.,202.,t))+vapor;
      float top=textureLod(cells,u+sun*.031,0.).r;
      float lit=smoothstep(-.33,.57,mid-top+.31*(detail-.4)+.14*d.y+.19*rim);
      float shade=textureLod(cells,u*.31+sun*.033,0.).r;
      lit=mix(lit,smoothstep(-.14,.31,large-shade+level*.009),shelf);
      lighting=clamp(.025+lit*lit*.35+.0016*level,0.,1.);
    }
    if(horizontal>0.){
      // Follow the large rolls of the distant inversion, then break the
      // surface up with billows 60 m and 16 m across in the same wind.
      vec3 u=air*lobeScale;
      float swell=textureLod(cells,vec3(air.x*.00054,.72,air.z*.00082),0.).r;
      float lobe=textureLod(cells,u,0.).r;
      float tuft=textureLod(cells,u.zxy*3.72+.27,0.).r;
      float h=abs(level-30.);
      float mass=.68*swell+.32*lobe+.085*weather.x-.002*(h-52.)-.005*max(0.,h-58.);
      contact=mix(1.,smoothstep(.275,.595,mass),horizontal);
      float shape=mass+.32*(tuft-.46)+.114*(folds-.5)+.047*(detail-.5);
      float cloud=smoothstep(.417,.57,shape);
      float vapor=.083*cloud+.16*rim*(.21+strands)+.049*close*strands*contact;
      vapor*=smoothstep(3.,11.,t)*(1.-smoothstep(117.,221.,t))*(1.-smoothstep(28.,34.,float(i)));
      vapor*=1.-.74*smoothstep(.0,.37,d.y);
      density=mix(density,vapor,horizontal);
      if(vapor>0.){
        // Light the large rounded tops and smaller windward ridges separately.
        float shade=textureLod(cells,u+sun*lobeScale*13.,0.).r;
        float occlusion=mass+.32*(shade-lobe)-.087*sun.y;
        float edge=textureLod(cells,(u+sun*lobeScale*3.).zxy*3.72+.27,0.).r;
        float relief=.32*(tuft-edge)+.16*(folds-.5)+.07*(detail-.5);
        float glow=smoothstep(.27,.61,occlusion-relief);
        float lit=.042+.72*(1.-glow)+.0026*(level-69.)+.96*relief;
        lighting=mix(lighting,clamp(lit,.01,.92),horizontal);
      }
    }
    density*=(1.-.995*w.a)*smoothstep(1.3,3.5,t);
    // In the frame of the sword, compress the banks on both sides of
    // the bow. The same folds travel aft, rising and rolling outwards.
    vec3 rel=offset+d*t;
    float behind=-dot(rel,heading.xyz);
    float roll=0., crest=0., trough=0., foam=0., glint=0.;
    if(heading.w>.01 && contact>.001 && behind>-14. && behind<17. && t<43.){
      vec2 section=vec2(dot(rel,wakeRight),dot(rel,up));
      float spread=smoothstep(-9.-4.*horizontal,9.,behind);
      float phase=behind*.62-wakePhase+sign(section.x)*11.;
      float clump=horizontal>0.?noiseAt(vec3(section*.61,phase*.47))-.5:0.;
      float lift=horizontal*(.43*sin(phase*.67)+.34*(folds-.5)+1.12*clump);
      float width=(.5+1.27*spread)*(1.-.18*horizontal+lift*.32);
      float opening=(.39+4.23*spread)*(.37+.63*heading.w)+lift*.71+horizontal*(.24-.67*spread);
      vec2 side=vec2(abs(section.x)-opening,section.y+.22-.63*spread);
      side.y-=lift+horizontal*(.27-.23*spread);
      float angle=(1.7+.63*sin(phase)+1.23*horizontal)*exp(-dot(side,side)/(width*width));
      vec2 curl=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*side;
      vec3 uv=vec3(curl*vec2(1.48,2.13),phase)*(1.-.23*horizontal);
      float billow=noiseAt(uv+1.7*noiseAt(uv*.56));
      float fine=noiseAt(uv*3.76+billow);
      float ridge=horizontal>0.?textureLod(cells,vec3(curl*.088,phase*.046),0.).r:0.;
      float cloudlet=mix(.67*billow+.33*fine,.41*billow+.23*fine+.12*folds+.24*ridge,horizontal);
      float radius=length(side)/width+1.94*(.5-cloudlet);
      float pressure=smoothstep(-4.-9.*heading.w,-2.-3.*horizontal,behind)
                    *(1.-smoothstep(6.,17.,behind))*smoothstep(.8,2.1,t)
                    *(1.-smoothstep(6.,15.,abs(section.x)))*heading.w*contact;
      pressure*=mix(1.,smoothstep(2.6,6.,t)*(1.-smoothstep(3.,10.,behind)*.87),horizontal);
      pressure*=lipWeight*lipWeight;
      // The cut exposes the shadowed interior of the bank below the
      // sword. Its lips are lit from above and blend back into the shelf.
      float edge=side.x/width+1.43*(cloudlet-.5);
      float wall=smoothstep(-.68,.33,edge);
      float ceiling=1.-smoothstep(.62,2.37,abs(side.y/width+.5)+2.2*(.5-cloudlet));
      // End the shaded floor below the sunlit lips, even at the point
      // where the opening narrows to the width of the sword.
      float floorMist=1.-smoothstep(.31,1.76-.55*horizontal,
          abs(section.y+1.97-horizontal*.96*(1.-spread))+.92*(.5-cloudlet));
      trough=pressure*(1.-wall)*floorMist;
      float outer=mix(1.,.16+.73*smoothstep(.31,.74,cloudlet+.28*clump),horizontal);
      roll=pressure*max(1.-smoothstep(.22,1.19,radius),.57*outer*wall*ceiling);
      density+=roll*(.31+cloudlet)+(.93-.27*horizontal)*trough;
      float litLip=.27*side.y/width+.61*min(edge,.78)+2.27*(cloudlet-.5);
      float curved=.42*side.y/width+.21*min(edge,.75)+3.13*(cloudlet-.48)+.38*clump+.23;
      crest=smoothstep(-.24,1.08,mix(litLip,curved,horizontal));
      // Smaller vortices peel off each lip and cross the darker channel.
      if(behind>-.9 && behind<9. && abs(section.x)<4.6){
        float age=clamp((behind+.9)*.16,0.,1.);
        float curlPhase=phase*1.87+.88*behind;
        vec2 core=vec2(abs(section.x)-.76-1.88*age,section.y+.35-.58*age);
        core-=(.08+.45*age)*vec2(sin(curlPhase),cos(curlPhase));
        float radius2=length(core)/(.33+.68*age);
        float puff=.62*noiseAt(vec3(core*3.8,curlPhase)*(1.-.4*horizontal))+.38*fine;
        foam=(1.-smoothstep(.05,1.36,radius2+2.26*(.5-puff)))*pressure
            *smoothstep(-.9,.56,behind)*(1.-smoothstep(4.,9.,behind));
        glint=smoothstep(-.12,.94,.76*core.y+.41*sin(curlPhase)+3.33*(puff-.45));
        density+=foam*(1.28-.47*horizontal);
      }
    }
    density*=1.-parting;
    if(density<=0.)continue;
    float a=1.-exp(-ds*density);
    vec3 col=mix(cloudShade()*.72,cloudLight(),lighting);
    col*=mix(vec3(1.),vec3(.49,.69,.88),weather.y*(1.-smoothstep(-18.,67.,level)));
    col+=vec3(.65,.44,.24)*(.17*sunward+.1*rim)*(.12+.83*cycle.x);
    vec3 edgeLight=cloudLight()*vec3(.61,.73,.92);
    edgeLight=mix(edgeLight,vec3(.76,.49,.52),cycle.y*.47);
    vec3 shadow=cloudShade()*.65;
    vec3 shade=mix(shadow,edgeLight,.09*horizontal);
    col=mix(col,mix(shade,edgeLight,crest),min(1.,roll*3.));
    vec3 hollow=mix(cloudShade()*(.31+.35*strands),mix(shadow,edgeLight,.035+.08*strands),horizontal);
    col=mix(col,hollow,min(1.,trough*3.));
    vec3 foamLight=mix(cloudLight(),edgeLight,.68*horizontal);
    col=mix(col,mix(mix(cloudShade()*.7,shade,horizontal),foamLight,glint),min(1.,foam*2.5));
    col+=vec3(1.31,.72,.16)*parting*(.6+skyCut.z);
    light+=col*(a*trans);
    trans*=1.-a;
  }
  gl_FragColor=vec4(light,1.-trans);
}`,mn=2*Math.PI,Z0=[0,.25,.34,.43,.54,1.01],Vs=o=>Z0[o],Rs=o=>st(.055,.416,o);function H0(){const o=Go()?.5:1,t=document.createElement("canvas");t.width=t.height=1536*o;const e=t.getContext("2d");o!==1&&e.scale(o,o),e.translate(768,768),e.strokeStyle=e.fillStyle="white";function r(n,i,a=0,s=mn){e.lineWidth=i,e.beginPath(),e.arc(0,0,n,a,s),e.stroke()}function l(n,i,...a){e.beginPath(),e.moveTo(n,i);for(let s=0;s<a.length;s+=2)e.lineTo(a[s],a[s+1]);e.stroke()}for(const[n,i]of[[735,2],[712,6],[699,2],[647,3],[595,6],[581,2],[526,4],[490,2],[468,5],[425,2]])r(n,i);for(let n=0;n<72;n++){if(e.rotate(mn/72),e.lineWidth=2.5,l(-15,-655,-15,-680,4,-680,4,-666,-6,-666),l(-23,-657,-23,-688,18,-688,18,-654,0,-654),n%3===0&&(e.lineWidth=4,l(-48,-530,0,-569,48,-530),l(-22,-550,-44,-570,-62,-556),l(22,-550,44,-570,62,-556),r(614,10,-1.65,-1.48),e.lineWidth=2,l(-48,-434,0,-395,48,-434),l(-14,-436,0,-418,14,-436,0,-457,-14,-436)),n%9===0){e.lineWidth=5,l(-55,-710,-18,-717,0,-759,18,-717,55,-710);for(let i=0;i<3;i++){let a=-356+i*20;n/9>>i&1?e.fillRect(-48,a,96,10):(e.fillRect(-48,a,40,10),e.fillRect(8,a,40,10))}}for(let i=-2;i<=2;i++)e.fillRect(8*i,-511,2,i===0?18:10)}const c=new ba(t);return c.anisotropy=4,c}function U0(o){const t={etching:{value:H0()},clock:{value:0},power:{value:0},intensity:{value:0}},e=new _e(new pt(2,2),new Ze({uniforms:t,transparent:!0,depthWrite:!1,side:Ut,forceSinglePass:!0,vertexShader:`varying vec2 v;
    void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D etching;uniform float clock,power,intensity;
    void main(){
      float r=length(v);
      float a=atan(v.y,v.x);
      float th=clock*mix(-.13,.17,smoothstep(.65,.69,r));
      vec2 q=mat2(cos(th),sin(th),-sin(th),cos(th))*v;
      float engraving=texture2D(etching,q*.5+.5).a;
      float filigree=.68+.32*sin(a*12.+clock*2.);
      float edge=exp(-36.*abs(r-.67))+.74*exp(-41.*abs(r-.92));
      float ghost=smoothstep(.47,.62,r)*(1.-smoothstep(.88,1.,r));
      float heat=engraving*filigree+.31*edge;
      vec3 bronze=vec3(.084,.022,.008)+vec3(3.7,1.81,.29)*heat*(1.+intensity*.39);
      gl_FragColor=vec4(bronze,power*min(.91,.31*ghost+.78*engraving+.29*edge));
    }`}));e.frustumCulled=!1,e.visible=!1,e.name="天罡 · 回纹云门",o.add(e);const r=new At,l=new me(0,-1,0);function c(n){if(e.visible=!!(n!=null&&n.stage)&&n.age<1&&n.phase>.005,!e.visible)return;const{phase:i,time:a,stage:s,age:f,right:v,toward:m,distance:h,dim:d}=n;t.clock.value=a,t.power.value=d*st(.085,.29,i)*(1-st(.01,.83,f)),t.intensity.value=st(.34,.79,i);const S=h*Vs(s);e.quaternion.setFromRotationMatrix(r.makeBasis(v,m,l)),e.position.copy(n.point),e.position.y+=n.cloudHeight-.042*S,e.scale.setScalar(S*(.08+Rs(i))*(1+f*.51))}return{draw:c}}const O0=`
uniform vec2 divinePower; // abyss storm, stillness
uniform vec4 dawnPhase; // elapsed, envelope, angular radius, light budget
uniform vec4 dawnPath; // start xz, horizontal direction xz
uniform vec3 dawnRider,dawnLeft,dawnRight;
uniform vec2 dawnLens; // zenith weight and elevation
float dawnNoise(vec3 v){
  return textureLod(noiseTex,(v+.5)/64.,0.).r;
}
vec3 dawnSun(vec3 sky,vec3 d,float height,float rise,float light,float facing,float lateral){
  float t=dawnPhase.x;
  float radius=dawnPhase.z;
  float energy=dawnPhase.w;
  vec3 axis=vec3(dawnPath.z*cos(height),sin(height),dawnPath.w*cos(height));
  float sep=distance(axis,d);
  float span=2.*sin(.5*radius);
  float h=d.y*cos(height)-facing*sin(height);
  float facingSun=smoothstep(.0,.87,facing);
  float dawnGlow=exp(-sep*2.2);
  vec3 stratus=d*vec3(6.,52.,6.)+vec3(t*.13,1.7,-t*.16);
  float warp=dawnNoise(stratus.zxy*.37);
  float wisps=dawnNoise(d*vec3(38.,272.,38.)+vec3(t*.29,.2,t*.11));
  float cirrus=dawnNoise(stratus+warp+.48*wisps)+.37*dawnNoise(stratus.zxy*2.43+warp);
  float bank=clamp(dot(sky,vec3(.37,.56,.07)),0.,1.8);
  float horizon=exp(-abs(d.y-.011)*4.1);
  vec3 midnight=mix(vec3(.001,.002,.01),vec3(.009,.022,.048),horizon);
  vec3 night=midnight*(.57+.54*bank+.39*cirrus);
  float red=smoothstep(1.71,2.89,t)*(1.-smoothstep(4.59,5.01,t));
  vec3 rose=mix(vec3(.013,.009,.041),vec3(.395,.071,.034),horizon);
  rose*=.21+.58*bank+.42*cirrus+.39*facingSun;
  rose+=vec3(.94,.20,.054)*dawnGlow*(.31+1.28*horizon);
  // Dark crimson cloud bands outside the disk keep the corona readable.
  vec3 wine=mix(vec3(.047,.004,.02),vec3(.83,.055,.012),exp(-4.9*abs(sep-span)));
  rose=mix(rose,wine*(.54+.59*cirrus)+vec3(.22,.017,.009)*dawnGlow,red);
  vec3 result=mix(night,rose,light);
  float halo=exp(-abs(sep-span)*8.);
  float crest=exp(-420.*abs(d.y-.012));
  float line=smoothstep(1.19,1.69,t)*(1.-.72*rise)*facingSun;
  result+=vec3(2.21,1.01,.23)*line*(.93*crest+.49*exp(-43.*abs(d.y-.012)));
  if(light>.0 && sep<span+.76){
    vec2 plane=vec2(lateral,h);
    float theta=atan(plane.y,plane.x+.000001);
    float radial=sep/span;
    float altitude=smoothstep(-.76,.94,-h/span);
    float grain=dawnNoise(vec3(theta*54.,radial*5.5,t*.42));
    float striation=dawnNoise(plane.xyy*vec3(19.,162.,.0)+t*vec3(.06,-.33,.0));
    float filament=.38+.62*dawnNoise(vec3(theta*127.,radial*.61,t*.16));
    float threads=pow(filament,3.)*(.43+.64*grain);
    float ridge=abs(radial-1.);
    float rim=exp(-230.*ridge)+.39*exp(-270.*abs(radial-1.026));
    float corona=exp(-7.*ridge)*threads;
    float rings=.5*exp(-243.*abs(radial-1.067))+.19*exp(-204.*abs(radial-1.27));
    rings*=smoothstep(.0,.84,sin(11.*theta+.13*t)+.45);
    vec3 radiance=vec3(1.37,.43,.078)*(halo*.41+2.*corona);
    radiance+=vec3(2.41,1.63,.47)*(rim+rings);
    vec3 photosphere=mix(vec3(1.93,.17,.021),vec3(3.43,1.6,.42),altitude);
    photosphere*=.8+.22*striation+.085*grain;
    photosphere+=vec3(1.14,.98,.47)*exp(-5.*radial*radial);
    vec3 crimson=mix(vec3(.82,.012,.004),vec3(2.34,.218,.014),altitude);
    crimson+=vec3(.65,.056,.003)*exp(-3.3*radial*radial);
    crimson*=.83+.21*striation+.095*grain;
    photosphere=mix(photosphere,crimson,red);
    float visible=(1.-smoothstep(.991,1.006,radial))*smoothstep(-.02,.012,d.y+.25*dawnLens.x);
    radiance*=mix(vec3(1.),vec3(1.,.44,.18),red);
    vec3 disc=mix(result,photosphere,visible)+radiance;
    // Long threads float over the bright surface. At the limb they catch
    // the sun first, then reveal a darker underside as the disc rises.
    float fibrous=smoothstep(.75,1.18,cirrus+.14*wisps+.056*striation);
    disc*=mix(vec3(1.),vec3(.65,.33,.29),fibrous);
    disc+=mix(vec3(.39,.205,.068),vec3(.32,.058,.009),red)*fibrous*(1.-fibrous);
    result=mix(result,disc,light*energy*(1.-smoothstep(span+.46,span+.76,sep)));
  }
  return result;
}

vec3 returningSun(vec3 c,vec3 d,float dist,vec4 surface,vec3 sky,vec2 screen,float depth,vec3 luminous){
  float t=dawnPhase.x;
  float weight=dawnPhase.y;
  float power=dawnPhase.w;
  float rise=smoothstep(1.04,2.94,t);
  float light=smoothstep(1.07,2.79,t);
  vec2 axis=dawnPath.zw;
  vec2 side=vec2(-axis.y,axis.x);
  float altitude=mix(-dawnPhase.z-.035,.246,rise)+(dawnLens.y-.246)*dawnLens.x;
  float lateral=dot(d.xz,side);
  float facing=dot(d.xz,axis);
  float beam=smoothstep(.05,.95,facing);
  vec3 point=eye+d*dist;
  vec2 rel=point.xz-dawnPath.xy;
  float forward=dot(rel,axis);
  float crossTrack=abs(dot(rel,side));
  float farFog=smoothstep(130.,1640.,dist);
  float opaque=clamp(surface.a,0.,1.)*(1.-smoothstep(3990.,4820.,dist));
  // At the held zenith, dissolve the far ridge in the solar glare.
  // Keep the rider, hair and wings at their real depth.
  opaque*=1.-smoothstep(.68,1.,dawnLens.x)*smoothstep(5.,14.,distance(point,dawnRider));
  float horizon=exp(-abs(d.y-.014)*4.);
  float hot=smoothstep(4.60,4.79,t)*(1.-smoothstep(5.59,6.37,t));
  float lit=smoothstep(4.57,5.88,t);
  vec3 nightAir=vec3(.002,.004,.017)+farFog*vec3(.006,.016,.029);
  float value=max(0.,dot(c,vec3(.2126,.7152,.0722)));
  float base=value/(.66+value);
  vec3 dark=nightAir+vec3(.015,.023,.052)*base+c*.012;
  // Amber backlight picks out relief without flattening the large shadow
  // shapes. The caster stays in silhouette during the high point.
  vec3 twilight=mix(vec3(.013,.005,.018),vec3(.071,.034,.055),base);
  twilight+=vec3(.29,.087,.035)*farFog*(.43+base)*(.51+.62*beam);
  twilight+=c*vec3(.17,.042,.021)*(.13+smoothstep(8.,36.,dist));
  twilight+=vec3(.65,.21,.035)*beam*pow(max(0.,dot(d.xz,axis)),10.)*farFog*horizon;
  vec3 tone=mix(dark,twilight,light);
  if(opaque<1.){
    vec3 vault=dawnSun(sky,d,altitude,rise,light,facing,lateral);
    float seaHaze=smoothstep(0.,.133,-d.y)*(1.-dawnLens.x);
    vault=mix(vault,mix(vec3(.009,.017,.033),vec3(.148,.052,.044),light),seaHaze);
    tone=mix(vault,tone,opaque);
  }
  float body=distance(point,dawnRider+vec3(0.,1.,0.));
  if(body<4.8&&opaque>.0){
    // Keep the robes in shadow. Reflected light picks out the face, folds and metal trim.
    float detail=dot(surface.rgb,vec3(.34,.55,.11));
    float gild=detail/(detail+.42);
    vec3 shade=vec3(.002,.0008,.004)+vec3(.23,.074,.026)*gild*gild;
    vec3 l=dawnLeft-point,r=dawnRight-point;
    vec3 n=normalize(cross(dFdx(point),dFdy(point))+vec3(.000001));
    float handLight=max(.0,dot(n,normalize(l)))/(1.+dot(l,l)*18.)
                  +max(.0,dot(n,normalize(r)))/(1.+dot(r,r)*18.);
    shade+=vec3(.92,.24,.041)*handLight*(.11+.89*gild);
    // A soft rim on the actual knuckles keeps the folded fingers readable against the robes.
    float knuckles=1.-smoothstep(.085,.15,min(length(l),length(r)));
    shade+=vec3(.84,.39,.105)*knuckles*(.15+.77*gild)*(1.-.58*abs(dot(n,d)));
    tone=mix(tone,shade,dawnLens.x*opaque);
  }
  if(dist<20. && beam>.01 && body<3.6){
    // A sliver of light on the near silhouette keeps the caster readable
    // against dark woodland. Only sample neighbours close to the camera.
    vec2 px=pixel*1.43;
    float seam=max(depthAt(rawZ,screen+px.xy),depthAt(rawZ,screen+vec2(-px.x,px.y)));
    seam=max(seam,max(depthAt(rawZ,screen+vec2(px.x,0.)),depthAt(rawZ,screen-vec2(px.x,0.))));
    float rim=smoothstep(.00027,.0017,seam-depth)*(1.-smoothstep(15.,20.,dist));
    tone+=rim*(1.-smoothstep(1.2,3.6,body))*vec3(1.,.31,.041)*power*beam*(.11+.58*light);
  }
  // Follow the actual struck surface, including both walls and the seafloor
  // of an existing sword cut. A nearer ridge occludes what lies behind it.
  float land=smoothstep(15.,32.,dist)*opaque;
  if(land>.0 && light>.0){
    float bank=1.-smoothstep(2.4,7.1,abs(point.y));
    float glint=0.;
    float lowSun=exp(-abs(d.y+.14)*3.9);
    if(bank>.0&&beam>.0){
      float noiseScale=1./(1.+.008*dist);
      float ripple=dawnNoise(vec3(lateral*32.,d.y*168.+t*.79,t*.16));
      float fine=dawnNoise(vec3(dot(point.xz,side)*.14*noiseScale,forward*.76*noiseScale-t*.95,t*.27));
      float spark=smoothstep(.37,.91,.49*fine+.38*ripple+.31*base);
      float across=abs(lateral+.115*(ripple-.5));
      float ribbon=exp(-across*(4.8+5.*rise));
      glint=bank*beam*lowSun*(.18+spark*spark*3.3)*ribbon;
      tone+=vec3(2.64,1.15,.27)*glint*land*light*power;
    }
    if(skyCut.y>.0 && abs(dot(axis,skyAxis.zw))>.91){
      vec2 coords=skyCoordinates(point.xz);
      float channel=abs(coords.x);
      float reach=smoothstep(.0,38.,coords.y)*(1.-smoothstep(skyCut.w-36.,skyCut.w,coords.y));
      float trough=1.-smoothstep(12.,48.,channel);
      float wall=exp(-abs(channel-42.)*.061);
      float etched=trough*smoothstep(3.29,4.55,t)+wall*smoothstep(4.19,5.12,t);
      tone+=vec3(1.62,.45,.061)*etched*land*skyCut.y*reach*power*(.31+base);
    }
    float sweep=600.*(1.-(t-4.60)/.97);
    float fold=dawnNoise(vec3(forward*.076,crossTrack*.03,t*.7));
    float width=(1.-smoothstep(95.,131.,crossTrack+12.*(fold-.5)))
      *smoothstep(-10.,1.,forward)*(1.-smoothstep(599.,623.,forward));
    float hit=forward-sweep;
    float edge=exp(-.25*abs(hit));
    float trail=exp(-.045*abs(hit));
    float blade=smoothstep(4.57,4.63,t)*(1.-smoothstep(5.56,5.66,t));
    float afterLight=smoothstep(-18.,7.,hit)*smoothstep(4.58,4.66,t);
    float reflection=width*afterLight*(.024+.23*base)*(.5+.78*fold)*(1.-smoothstep(3.,25.,point.y));
    vec3 glow=vec3(1.18,.47,.089)*reflection;
    float pool=mix(.13,1.,smoothstep(10.,142.,forward))*(1.-.89*smoothstep(1.,20.,abs(point.y)));
    glow+=vec3(4.15,1.82,.38)*(edge+.21*trail)*width*blade*(.39+.96*fold)*pool;
    // The moving front relights the water and whitecaps behind it.
    float wash=afterLight*(1.-smoothstep(114.,289.,crossTrack))*smoothstep(-70.,0.,forward);
    tone+=c*vec3(.26,.18,.16)*land*lit;
    tone+=surface.rgb*vec3(.17,.45,.57)*wash*land;
    tone+=glow*power*land;
  }
  // Brief optical scatter where the returning front meets the eye.
  float lane=dot(eye.xz-dawnPath.xy,axis);
  float pass=exp(-abs(600.*(1.-(t-4.60)/.97)-lane)*.017);
  tone+=power*hot*vec3(.49,.201,.048)*(pass*.15+horizon*beam*.18)*smoothstep(28.,74.,dist);
  // The night grade replaces the sky, including the usual additive pass.
  // Reintroduce solar threads and sparks without lighting up the blue flight trails.
  float ember=smoothstep(.0,.21,luminous.r-luminous.b*1.35);
  tone+=luminous*ember*power;
  return mix(c,tone,weight);
}
`;function es(o,t,e,r){const{smoothstep:l}=Ye;return l(o,t,e-36)*(1-l(o,e+36,r))}function E0(){const t=new Uint8Array(262144);let e=11237;for(let l=0;l<t.length;l++)e=Math.imul(1664525,e)+1013904223>>>0,t[l]=e>>>24;const r=new wa(t,64,64,64);return r.format=Ls,r.minFilter=r.magFilter=Jt,r.wrapS=r.wrapT=r.wrapR=ro,r.needsUpdate=!0,r}const G0=`varying vec2 uv0;
void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}`,vn=`
precision highp sampler3D;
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
${$0}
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
 gl_FragColor=vec4(sky,z);
}`,X0=o=>`
precision highp sampler3D;
uniform sampler3D noiseTex;
uniform vec3 eye,sun;
uniform float verdure,paradise,court;
uniform vec4 eclipse;
uniform vec4 gate;
uniform float clockT;
#include <packing>
uniform mat4 canopyMatrix;
uniform sampler2D canopyMap;
uniform float shafts, gliding, nearBlur;
uniform vec4 landfall;
uniform vec4 climate;
uniform vec4 dawnRing;
uniform bool closeup,heavenLens;
uniform vec3 jadeArray; // eclipse, acceleration, discharge
uniform vec4 auraTint;
uniform vec4 gravityLens; // screen centre, seconds relative to collapse, effect strength
uniform vec4 expansion; // recoil, intake, local seconds, stage
uniform vec4 bladeHit; // projected blade contact, real seconds, strength
uniform vec4 fistHit; // projected seal, seconds from contact, signed strength
uniform sampler2D imageTex,skyTex,rawZ,fxTex,airTex;
uniform sampler2D wingTex,wingZ;
uniform float wingOpacity;
uniform sampler3D cells;
uniform float nearZ,farZ,terrainRange,blink,hurt,burst,northernSea,palaceDusk,wonderVeil,wildAir,porcelain;
uniform vec3 sacredLight;
uniform vec3 wonderColor;
uniform float sprint;
uniform vec3 travel;
uniform vec4 omen;
uniform vec2 epicenter;
uniform vec2 pixel;
uniform mat3 rays;
varying vec2 uv0;
${On}
uniform vec4 strikeFeet[6];
${jn}
${o.declarations??""}
${Yn}
${En}
${F0}
${O0}
// Integrate the visible interval of a valley mist layer. World-space noise
// moves through gaps in the cliffs and stops at the first opaque surface.
float veil(vec3 d, float range, float y, float spread){
 float slope=(d.y<0.?-1.:1.)*max(abs(d.y),.001);
 float a=(y-spread-eye.y)/slope,b=(y+spread-eye.y)/slope;
 float lo=max(12.,min(a,b)),hi=min(min(range,1160.),max(a,b));
 if(hi<=lo)return 0.;
 float sum=0.;
 for(int i=0;i<4;i++){
   float s=mix(lo,hi,(float(i)+.5)*.25);
   vec3 p=eye+d*s;
   vec3 q=p*vec3(.007,.062,.013)+vec3(.009*clockT,4.,.002*clockT);
   float band=1.-smoothstep(.18,1.,abs(p.y-y)/spread);
   float w=textureLod(noiseTex,q/64.,0.).r*.7+textureLod(noiseTex,(q.zxy*2.73+7.)/64.,0.).r*.3;
   sum+=smoothstep(.36,.79,w)*band*smoothstep(30.,135.,s);
 }
 return min(.73,(1.-exp(-.0048*(hi-lo)))*sum*.46);
}
// Two patchy ribbons pass between the foothills and the raised shelf.
// Integrate only to the visible wall. Gaps stay open even in valleys.
float lowWisps(vec3 d,float range){
 float dy=(d.y<0.?-1.:1.)*max(abs(d.y),.001);
 float a=(wisps.x-62.-eye.y)/dy,b=(wisps.x+190.-eye.y)/dy;
 float lo=max(20.,min(a,b)),hi=min(min(range,2360.),max(a,b));
 if(hi<=lo)return 0.;
 float sum=0.;
 for(int i=0;i<7;i++){
   float t=mix(lo,hi,(float(i)+.5)/7.);
   vec3 p=eye+d*t;
   p.xz+=windAt(clockT)*.65;
   float h=p.y-wisps.x;
   vec3 q=p*vec3(.0048,.013,.0067);
   float billow=textureLod(noiseTex,q/64.,0.).r;
   float shred=textureLod(noiseTex,(q.zxy*3.5+.024*p.y)/64.,0.).r;
   float fold=(billow-.5)*76.+(shred-.5)*16.;
   float band=1.-smoothstep(6.,46.,min(abs(h-fold),abs(h-119.+fold)*.82));
   float holes=smoothstep(.54-.086*weather.x,.79,.69*billow+.31*shred);
   sum+=band*holes*smoothstep(30.,165.,t)*(1.-smoothstep(1400.,2360.,t));
 }
 return 1.-exp(-sum*(hi-lo)*.00089);
}
// Closest approach of the sight line to a soft ellipsoid in world space.
// Use the same silhouette on the sky and on geometry as it appears behind
// the bank. An intervening wall or the rider cuts the mist off at its depth.
float bankCover(vec3 d,float dist,vec3 centre,vec3 radii,float reach){
 vec3 unitRay=d/radii, aim=(centre-eye)/radii;
 float t=dot(unitRay,aim)/dot(unitRay,unitRay);
 vec3 q=aim-unitRay*max(0.,t);
 return (1.-smoothstep(.46,1.68,dot(q,q)))*smoothstep(.38*reach,reach,min(t,dist));
}
void main(){
 vec2 screen=uv0;
 vec2 shockOffset=screen-epicenter;
 float aspect=pixel.y/pixel.x;
 vec2 pullAxis=uv0-gravityLens.xy;
 float wellDist=length(pullAxis*vec2(aspect,1.));
 float wellAge=gravityLens.z;
 float collapse=0., implosion=0., pressureWave=0.;
 if(gravityLens.w>.001){
   float a=wellAge;
   float strength=gravityLens.w;
   implosion=strength*smoothstep(-5.8,-4.3,a)*(1.-smoothstep(-.35,.04,a));
   collapse=strength*smoothstep(-.68,-.11,a)*(1.-smoothstep(-.06,.28,a));
   float delta=wellDist-1.71*max(.0,a);
   pressureWave=exp(-168.*delta*delta)*strength*smoothstep(-.03,.067,a)*(1.-smoothstep(.46,.89,a));
   float shear=(.034*implosion+.151*collapse)*exp(-3.4*wellDist);
   vec2 bend=vec2(-pullAxis.y/aspect,pullAxis.x*aspect)*shear;
   vec2 warp=pullAxis*(implosion*.045/(.146+wellDist)+collapse*.29-.139*pressureWave);
   screen=clamp(screen+(bend+warp)*4.*screen*(1.-screen),vec2(.001),vec2(.999));
 }
 float radial=length(shockOffset*vec2(aspect,1.));
 float pulse=0.;
 if(omen.y>.001){
    float R=1.17*omen.z;
    float front=(radial-R)/(.022+.042*omen.z);
    pulse=exp(-front*front)*omen.y;
    screen=clamp(screen+shockOffset/max(.002,radial)*(.018*pulse),0.,1.);
 }
 // Perspective optical flow. Sideways dashes translate the field, backwards
 // flight reverses its expansion. Leave the pilot and aiming point in focus.
 vec2 p=screen-.5;
 vec2 flow=p*travel.z-travel.xy;
 float border=smoothstep(.112,.531,length(p*vec2(1.12,.98)));
 // Build compression on the last breath, then pull the frame outward
 // as the edge accelerates. The centre remains sharp through contact.
 float swing=0., load=0., rush=0., rippleFront=0.;
 float strike=0.,front=0.,impactDist=0.;
 vec2 impactOffset=screen-bladeHit.xy;
 float punch=0.,gust=0.,shock=0.;
 if(fistHit.w!=0.){
   float t=fistHit.z, power=abs(fistHit.w);
   impactOffset=screen-fistHit.xy;
   impactDist=length(impactOffset*vec2(aspect,1.));
   float outer=smoothstep(.04,.54,impactDist);
   gust=power*smoothstep(-.124,-.034,t)*(1.-smoothstep(-.034,.014,t));
   punch=step(0.,t)*power*(1.-smoothstep(.014,.087,t));
   float band=(impactDist-.043-3.62*t)/(.03+.24*max(0.,t));
   if(t>=0.)shock=power*exp(-band*band)*(1.-smoothstep(.054,.152,t));
   // Draw the surroundings into the seal before contact. Reverse the
   // displacement on the hit and let the refracting edge outrun the fist.
   screen+=impactOffset*(outer*(.064*gust-.066*punch)-.074*shock);
 }
 if(heavenLens){
   float a=skyCut.x;
   load=smoothstep(-.78,-.27,a)*(1.-smoothstep(-.068,.03,a));
   swing=smoothstep(-.2,-.052,a)*(1.-smoothstep(-.052,.012,a));
   rush=expansion.x*(.71+.145*expansion.w);
   float radius=length(p*vec2(aspect,1.));
   float distanceFromWave=radius-(.06+3.38*max(0.,expansion.z));
   rippleFront=exp(-490.*distanceFromWave*distanceFromWave)*rush;
   // A short inward draw precedes each outward ripple. Pin the edges on
   // compression so a wide monitor never samples beyond the render target.
   vec2 squeeze=(1.-p*p*3.94);
   screen-=p*border*(border*(.2*swing-.027*load-.16*expansion.y)*squeeze
       +rush*vec2(.19,.11)+rippleFront*.082);
   if(bladeHit.w>0.){
     float hit=bladeHit.z;
     strike=bladeHit.w*(1.-smoothstep(.052,.165,hit));
     impactDist=length(impactOffset*vec2(aspect,1.));
     float band=(impactDist-.026-hit*2.54)/(.031+.17*hit);
     front=bladeHit.w*exp(-band*band)*(1.-smoothstep(.17,.45,hit));
     // The wave runs out from the steel, not the centre of the viewport.
     screen-=impactOffset/max(.015,impactDist)*(.009*front+.026*strike*border);
   }
 }
 if(jadeArray.y>0.)screen-=p*border*vec2(.17,.094)*jadeArray.y;
 float drive=max(sprint*.67,blink);
 // Reduced motion caps blink at .3. Only a full burst opens the wide shutter.
 float surge=smoothstep(.3,1.,blink);
 float shutter=mix(border,smoothstep(.099,.45,length(p*vec2(1.12,.98))),surge)*drive;
 // The lens keeps its support inside the render target when reversing or
 // strafing. Only the temporal smear changes sign on a backwards dash.
 vec2 warp=p*(.54+.46*abs(travel.z))-travel.xy*.61*(1.-4.*p*p);
 float stretch=mix(border*border,border,surge)*max(.065*sprint,.154*blink+.18*surge);
 screen=clamp(screen-warp*stretch,pixel,1.-pixel);
 p=screen-.5;
 float rawDepth=texture2D(rawZ,screen).x;
 float z=forwardZ(rawDepth);
 vec3 viewRay=rays*vec3(2.*p,-1.);
 vec3 d=normalize(viewRay);
 float dist=cameraMeters(rawDepth,nearZ,farZ)*length(viewRay);
 vec4 sky=texture2D(skyTex,screen);
 vec4 scene=texture2D(imageTex,screen);
 if(palaceDusk>.001){
   // The court inside the cloud bank has its own violet twilight. Retain
   // the sky's cloud relief and shafts where the sun breaks through.
   float altitude=smoothstep(-.18,.41,d.y);
   vec3 tint=mix(vec3(.27,.177,.35),vec3(.035,.036,.116),altitude);
   float silk=textureLod(noiseTex,(d*vec3(3.,11.,3.)+vec3(clockT*.021,1.,0.))/64.,0.).r;
   float cloudLight=smoothstep(.18,.89,sky.r);
   vec3 ether=sky.rgb*tint+vec3(.09,.05,.151)*cloudLight*silk;
   ether+=vec3(.166,.069,.087)*exp(-abs(d.y-.042-.067*silk)*8.);
   sky.rgb=mix(sky.rgb,ether,palaceDusk);
 }
 if(jadeArray.x>.001){
   vec3 skyShade=vec3(.069,.135,.195);
   sky.rgb=mix(sky.rgb,sky.rgb*skyShade/(1.+sky.rgb*.42),jadeArray.x);
 }
 float pilot=${o.contours?"inkMaskAt(screen,z)":o.focus?"(1.-smoothstep(.065,.187,length(p*vec2(aspect,.77))))*"+o.focus:"0."};
 float cloud=0.; /* city: 关闭云层遮挡/雾化合成（否则高空整片天空色盖在城市上） */
 // The deck must hide the valley at a grazing angle too. Use metres
 // through the bank instead of a fraction of a several-kilometre ray.
 float above=aboveBanks();
 float descent=above*smoothstep(.012,.18,-d.y);
 float through=(dist-sky.a)*max(.29,-d.y);
 cloud=0.; /* city: 关闭云层遮挡/雾化合成（否则高空整片天空色盖在城市上） */
 // Clear rays end at 6800 m in the cloud buffer. Extend only those
 // rays over distant ridges, keeping the bank on downward views.
 float ridge=smoothstep(24.,180.,eye.y+dist*d.y)*(1.-step(1.,z));
 float clearRay=smoothstep(5260.,6750.,sky.a)*smoothstep(2680.,4900.,dist);
 float aboveDeck=mix(1.,smoothstep(35.,231.,eye.y+dist*d.y-strata.x),above);
 cloud*=1.-ridge*clearRay*aboveDeck;
 cloud*=1.-.92*max(divinePower.x,divinePower.y);
 cloud=mix(cloud,1.,divinePower.x*smoothstep(4620.,5140.,dist));
 // Beyond the normal frustum the animal has its own distance haze.
 if(northernSea>0.) cloud=mix(z>=1.?1.:cloud,cloud*.095,northernSea);
 if(porcelain>0.) cloud=mix(cloud,0.,porcelain);
 float highAir=dot(sacredLight,vec3(1.));
 if(highAir>0.) {
    float valley=descent*(1.-smoothstep(-90.,102.,eye.y+dist*d.y-strata.x));
    cloud*=1.-.955*highAir*(1.-valley);
 }
 if(divinePower.x>.0){
   // The sea shades its own daylight haze. Fade that haze at the same
   // distance as the mountains, leaving whitecaps and the claws luminous.
   float offshore=smoothstep(95.,1080.,dist);
   float sea=1.-smoothstep(1.7,7.4,abs(eye.y+d.y*dist));
   float foam=smoothstep(.32,.86,scene.g);
   scene.rgb*=mix(vec3(1.),vec3(.112,.256,.281),divinePower.x*offshore*sea*(1.-foam)*min(scene.a,1.));
 }
 float fac=max(1.-scene.a,cloud);
 vec3 c=mix(scene.rgb,sky.rgb,fac);
 if(scene.a<1.)c=mix(scene.rgb+sky.rgb*(1.-scene.a),sky.rgb,cloud*step(.001,scene.a));
 if(wonderVeil>.0)c=mix(c,sky.rgb,wonderVeil*smoothstep(1220.,1890.,dist));
 if(highAir>0. && d.y<-.025){
    float foot=eye.y+dist*d.y;
    float haze=(1.-smoothstep(95.,480.,foot))*smoothstep(1070.+1020.*wildAir,2170.+1140.*wildAir,dist*length(d.xz));
    c=mix(c,sky.rgb,haze*highAir*(1.-wonderColor.y));
 }
 // Keep the pilot and the horizon sharp. Integrate optical flow and a
 // small aperture disk only where passing flowers are close to the lens.
 if(!closeup && !heavenLens && eclipse.y<.001 && nearBlur>.003 && dist<8.8 && pilot<${o.focus?"1.":".1"}){
    float nearField=nearBlur*(1.-smoothstep(1.5,7.8,dist));
    float circle=nearField*nearField*7.4*verdure${o.focus?"*(1.-pilot)":""};
    float exposure=gliding*border*nearField*(1.-drive)${o.focus?"*(1.-pilot)":""};
    if(circle+exposure>.04){
      vec3 sum=c;
      float weight=1.;
      for(int i=0;i<12;i++){
        float phi=float(i)*2.39996;
        float u=(float(i)+.5)/12.;
        vec2 off=vec2(sin(phi),cos(phi))*sqrt(u)*circle*pixel;
        off-=flow*exposure*(u-.23)*.033;
        vec4 it=texture2D(imageTex,screen+off);
        float w=(.87+.18*min(3.,dot(it.rgb,vec3(.29,.58,.13))))*it.a;
        sum+=it.rgb*w;
        weight+=w;
      }
      c=mix(c,sum/weight,clamp(circle*.7+exposure*.71,0.,.92));
    }
 }
 // The shutter opens towards the preceding position of each pixel. Work on
 // the raw scene only, before air, bloom, HUD and luminous sword details.
 if(shutter>.005){
   float nearField=1.-smoothstep(17.,132.,dist);
   // Integrate from the warped pixel so long trails don't drag the rider
   // into the periphery. Sideways travel still produces parallel streaks.
   vec2 trail=mix(flow,p*travel.z-travel.xy,surge)*shutter*(.174+.126*nearField+.126*blink+.29*surge);
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5;
   vec3 sum=c,weight=vec3(1.);
   int taps=surge>.01?14:8;
   for(int i=0;i<taps;i++){
     float u=(float(i)+.68+jitter*.88)/float(taps);
     vec2 q=screen-trail*u;
     float edge=smoothstep(.0,.019,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
     vec4 layer=texture2D(imageTex,q);
     vec3 sampleColor=layer.rgb+texture2D(skyTex,q).rgb*(1.-layer.a);
     // A subtle separation of wavelengths along the fastest moving edges.
     vec3 w=(1.-u*.62)*edge*(1.+vec3(-1.,0.,1.)*(u-.34)*(.69*drive+.68*surge));
     sum+=min(sampleColor,vec3(5.5))*w;
     weight+=w;
   }
   c=mix(c,sum/weight,min(.9+.08*surge,shutter*(.84+.25*nearField+.32*surge))*(1.-cloud*scene.a));
 }
 float towards=pow(max(dot(sun,d),0.),7.);
 float low=veil(d,dist,34.,25.);
 float high=veil(d,dist,112.,29.);
 vec3 mist=mix(vec3(.338,.516,.584),vec3(.88,.722,.49),towards);
 float veilOpacity=(.54*low+.69*high)*.14*(1.-verdure*.8)*(1.-.84*divinePower.x)*(1.-porcelain); /* v59: 俯视薄雾再淡一档 */
 veilOpacity*=1.-.73*climate.x*(1.-weather.y)*(1.-weather.z);
 c=mix(c,mist,clamp(veilOpacity,0.,.08)*(1.-.79*northernSea)*(1.-.69*wildAir));
 if(above<.99 && !closeup && dist>30. && porcelain<.01){
   float tatters=lowWisps(d,dist)*(1.-above)*(1.-.93*northernSea)*(1.-.93*highAir);
   float wetness=max(weather.z,weather.y);
   vec3 vapour=mix(cloudShade(),cloudLight(),.48+.38*towards);
   c=mix(c,vapour,tatters*(.10+.06*wetness)*(1.-.88*max(divinePower.x,divinePower.y))); /* v59: 低空丝缕雾压淡，街景保留层次 */
 }
 // Longer layers cross the shoulders of distant mountains. At sea the
 // same noise sits lower and softens the polar skyline.
 if(climate.x>.001 && porcelain<.01){
   float cold=climate.z, dust=climate.y;
   vec3 haze=mix(vec3(.55,.78,.89),vec3(1.,.64,.28),dust);
   float layer=veil(d,dist,175.-102.*cold-67.*dust,56.);
   float nearMist=.091*low+.074*high;
   float horizon=smoothstep(490.,1790.,dist)*(1.-smoothstep(.0,.24,abs(d.y)));
   float v=nearMist+.22*layer+horizon*(.12+.32*cold+.37*dust);
   v*=(1.-.83*above)*(.43+.57*max(weather.y,weather.z));
   // Keep the valley mist below roof height. The outer approaches still
   // disappear into the horizon before the ground tiles stream out.
   float clearAir=climate.w*(1.-smoothstep(1570.,2290.,dist));
   c=mix(c,haze,min(.72,v)*climate.x*(1.-.76*clearAir)*(1.-.84*northernSea)*(1.-.82*highAir));
   // Break the high landmarks into silhouettes with narrow, wind-blown
   // ribbons of mist. Foreground geometry occludes the entire ray segment.
   if(climate.w>.001 && dist>70.) {
     float wisp=veil(d,dist,207.-82.*cold-135.*dust,21.);
     float billow=veil(d,dist,319.-63.*cold,35.);
     c=mix(c,mix(vec3(.75,.85,.94),mist,.16),climate.w*(1.-.84*dust)*(.42*wisp+.26*billow));
   }
   vec3 tint=mix(vec3(1.04,1.,.96),vec3(1.42,.97,.63),dust);
   tint=mix(tint,vec3(.65,.84,1.12),cold);
   c*=mix(vec3(1.),tint,climate.x*smoothstep(12.,470.,dist));
 }
 if(court>.001){
   // Only integrate the section of the viewing ray below the suspended city.
   // Clamp at opaque depth to let walls and peaks punch through the fog.
   float dy=(d.y<0.?-1.:1.)*max(abs(d.y),.001);
   float ta=(201.-eye.y)/dy,tb=(42.-eye.y)/dy;
   float lo=max(1.,min(ta,tb)), hi=min(min(dist,1420.),max(ta,tb));
   if(hi>lo){
     float tr=1.;
     vec3 radiance=vec3(0.);
     for(int k=0;k<18;k++){
       float u=(float(k)+.5)/18.;
       float t=lo+(hi-lo)*u*(.12+.88*u);
       float stepLen=(hi-lo)*(.12+1.76*u)/18.;
       vec3 w=eye+t*d;
       vec4 push=wakeAt(w);
       float parting=openCloud(w,w);
       if(parting>.99)continue;
       vec3 f=(w-6.*push.xyz)*.00124+vec3(.0016*clockT,.0,.001*clockT);
       float h=textureLod(noiseTex,f*vec3(.147,.048,.147),0.).r;
       float lump=textureLod(cells,f,0.).r+.41*textureLod(cells,f.zxy*2.82+.233,0.).r+.19*textureLod(cells,f.yzx*7.83-.135,0.).r;
       float value=lump-.69-(w.y-132.)*.007+(.51-h)*.67;
       float density=smoothstep(-.16,.25,value)*smoothstep(0.,.22,1.-abs(w.y-121.)/80.)*smoothstep(3.,42.,t);
       density*=(1.-push.a)*(1.+2.4*length(push.xyz))*(1.-parting);
       float a=1.-exp(-density*stepLen*.071);
       float sunTop=textureLod(cells,f+vec3(-.011,.016,.009),0.).r;
       float lit=smoothstep(-.35,.32,lump-.30-sunTop+(w.y-142.)*.007-value*.44);
       vec3 col=mix(vec3(.127,.204,.37),vec3(.99,1.12,1.35),lit);
       col+=vec3(.19,.16,.12)*smoothstep(.66,1.,lit);
       col+=vec3(1.31,.72,.16)*parting*(.6+skyCut.z);
       radiance+=col*tr*a;tr*=1.-a;
       if(tr<.016)break;
     }
     c=mix(c,c*tr+radiance,court);
   }
 }
 // Diffuse distant shorelines into the same air colour as the open sea.
 float shoreAir=smoothstep(680.,1750.,dist)*(1.-smoothstep(20.,194.,abs(eye.y+d.y*dist)));
 shoreAir*=1.-.94*wonderColor.y*highAir;
 c=mix(c,vec3(.28,.421,.516),.12*shoreAir*(1.-verdure*.67)*(1.-.75*northernSea)); /* city: 减轻远景灰蓝雾化，保留地平线空气透视 */
 // Fold streaming boundaries into the existing sky pass. At most two taps
 // of the shared tileable cloud volume, only on rays that meet a mist bank.
 if(dot(landfall,vec4(1.))>.001 && dist>90.){
   float cover=0.;
   if(landfall.x>.001)cover=max(cover,landfall.x*bankCover(d,dist,vec3(-685.,141.,-4030.),vec3(785.,288.,530.),1280.));
   if(landfall.y>.001)cover=max(cover,landfall.y*bankCover(d,dist,vec3(0.,229.,-5200.),vec3(975.,409.,935.),825.));
   if(landfall.z>.001)cover=max(cover,landfall.z*bankCover(d,dist,vec3(470.,184.,-5370.),vec3(348.,247.,345.),703.));
   if(landfall.w>.001)cover=max(cover,landfall.w*bankCover(d,dist,vec3(-1960.,91.,-377.),vec3(811.,241.,807.),370.));
   if(cover>.001){
     vec3 q=(eye+d*950.)*vec3(.004,.019,.005)+vec3(.011*clockT,0.,.004*clockT);
     float drift=.66*textureLod(noiseTex,q/64.,0.).r+.34*textureLod(noiseTex,(q.zxy*3.17+4.)/64.,0.).r;
     vec3 air=mix(mist,sky.rgb,.21+.59*smoothstep(-.20,.17,d.y));
     c=mix(c,air*(.88+.24*drift),min(.982,cover*(.83+.29*drift)));
   }
 }
 // Grade opaque surfaces and the existing local veils together. Preserve
 // emissive details (especially the guide lights under the suspended peak).
 float skyMask=(1.-porcelain)*(1.-.93*palaceDusk)*(1.-.91*max(divinePower.x,divinePower.y));
 float shelter=1.-smoothstep(0.,145.,eye.y-strata.x);
 float night=(1.-cycle.x)*skyMask;
 float dimAir=weather.y*rainfall.w*skyMask;
 if(!closeup){
   vec3 worldPoint=eye+d*dist;
   float surfaces=scene.a*(1.-cloud);
   float terrainMask=smoothstep(4.,27.,dist)*surfaces;
   float lum=dot(c,vec3(.223,.688,.089));
   float reflectance=1.-.82*smoothstep(1.22,3.9,lum);
   vec3 tint=mix(vec3(1.),vec3(.112,.219,.384),night);
   tint=mix(tint,tint*vec3(1.14,.839,.747),cycle.y*skyMask);
   tint*=mix(vec3(1.),vec3(.41,.56,.702),dimAir);
   c=mix(c,c*tint,reflectance*(.6*surfaces+.4*terrainMask));
   if(dist>14. && dist<farZ && worldPoint.y<strata.x){
     vec2 shadowAt=worldPoint.xz+windAt(clockT)+sun.xz*(strata.x-worldPoint.y)/max(.29,sun.y);
     float shadow=textureLod(noiseTex,vec3(shadowAt*vec2(.00143,.00273),.55).xzy/64.,0.).r;
     c*=1.-.22*weather.x*skyMask*smoothstep(.41,.65,shadow)*terrainMask;
   }
    // Dissolve the sea mesh's far edge into the same sky the pilot sees.
    float coast=smoothstep(3400.,7600.,dist)*(1.-smoothstep(-.015,.075,d.y)); /* v59 city: 远景天色溶解推远，城市楼群不再整片洗蓝 */
    float mountains=smoothstep(1610.,2240.,dist*length(d.xz))*climate.x;
    float horizon=smoothstep(.61*terrainRange,terrainRange-225.,dist*length(d.xz));
    float landFade=mix(max(coast,mountains),horizon,ridge)*.32;
    c=mix(c,sky.rgb,landFade*skyMask*(1.-highAir)*(1.-northernSea));
    // A ragged collar of drifting mist softens the point where a ridge
    // surfaces. Sample the actual wall so the wisp follows its folds.
    float collar=above*(1.-highAir)*smoothstep(114.,356.,dist)*terrainMask;
    if(collar>.001 && abs(worldPoint.y-strata.x-145.)<245.){
      vec3 at=worldPoint;
      at.xz+=windAt(clockT);
      float curl=textureLod(noiseTex,at*vec3(.006,.023,.009)/64.,0.).r;
      float spray=textureLod(noiseTex,at*vec3(.027,.047,.013)/64.,0.).r;
      float height=worldPoint.y-strata.x-125.+137.*(curl-.5);
      float wisp=(1.-smoothstep(22.,168.,abs(height)))*smoothstep(.24,.73,.67*curl+.33*spray);
      c=mix(c,mix(cloudShade(),cloudLight(),.56),.58*collar*wisp*skyMask);
    }
   float curtain=smoothstep(28.,1350.,dist)*shelter;
   float fold=textureLod(noiseTex,vec3((eye.xz+d.xz*min(dist,1200.)+windAt(clockT))*.005,4.)/64.,0.).r;
   vec2 rainAt=eye.xz+d.xz*min(dist,1480.)+windAt(clockT);
   float remote=frontAt(rainAt)*climateMap.y+climateMap.z;
   float showers=smoothstep(.623,.83,remote)*climateMap.x;
   float curtainHeight=1.-smoothstep(strata.x-90.,strata.x+50.,eye.y+d.y*min(dist,1480.));
   float veil=(.46*dimAir+.61*weather.z*shelter)*curtain*(.54+.69*fold);
   veil+=.48*showers*curtainHeight*smoothstep(135.,1200.,dist)*(.24+fold)*(1.-.82*dimAir);
   vec3 wetAir=mix(vec3(.024,.059,.094),vec3(.224,.366,.466),cycle.x);
   wetAir=mix(wetAir,vec3(.584,.686,.714)*(.1+.9*cycle.x),weather.z);
   wetAir=mix(wetAir,vec3(.144,.238,.325)*(.19+.81*cycle.x),.78*conditions.y);
   c=mix(c,wetAir,clamp(veil*skyMask,0.,.83));
   if(conditions.w>.001){
     float height=eye.y+d.y*min(dist,730.);
     float ribbon=exp(-abs(height-23.-fold*64.)*.021);
     vec3 jade=mix(vec3(.028,.31,.348),vec3(.45,.82,.83),cycle.x);
     c=mix(c,jade,conditions.w*skyMask*ribbon*smoothstep(46.,481.,dist)*(.14+.52*fold));
   }
   c*=mix(vec3(1.),vec3(.54,.62,.83),squall.x*smoothstep(12.,185.,dist)*skyMask);
   // A common rain curtain across the far sea and cloud background keeps
   // the far edge of the water mesh from showing up at mountain height.
   float farRain=smoothstep(.0,.7,squall.x)*smoothstep(80.,245.,eye.y)*smoothstep(390.,1460.,dist);
   if(farRain>.001){
     vec3 bank=vec3((eye.xz+windAt(clockT)+d.xz*1610.)*.0042,d.y*8.+clockT*.04);
     float billow=.69*textureLod(noiseTex,bank/64.,0.).r+.31*textureLod(noiseTex,(bank*3.61+5.)/64.,0.).r;
     vec3 front=wetAir*(.19+.52*billow+.23*fold);
     c=mix(c,front,farRain*skyMask*(1.-smoothstep(-.04,.22,d.y)));
   }
   c+=cycle.z*vec3(.31,.46,.91)*(.067+.29*terrainMask*(1.-farRain));
   if(squall.y>.001 && terrainMask>.0){
     for(int i=0;i<6;i++){
       vec4 foot=strikeFeet[i];
       if(foot.w<0. || foot.w>squall.w)continue;
       vec3 delta=(worldPoint-foot.xyz)/squall.z;
       float r2=dot(delta,delta);
       float hit=(.19+.74*cycle.z)*exp(-r2*.003)+2.*exp(-r2*.062);
       c+=vec3(.46,.68,1.4)*hit*terrainMask*squall.y;
     }
   }
 }
 float sceneTransmission=1.-cloud;
 if(airWeight>.001 && !closeup){
   vec4 air=texture2D(airTex,screen);
   float foreground=smoothstep(-.6,2.6,dist-distance(eye,rider));
   float roofline=climate.w*(1.-smoothstep(590.,830.,eye.y));
   // Keep the eight tablets visible in the gorge. Looking up through
   // the top of the bank, less air separates the rider and the peaks.
   float visibility=mix(.08,.94-.35*strata.w,foreground)*(1.-.84*roofline);
   float top=smoothstep(-48.,114.,eye.y-strata.x)*(1.-smoothstep(220.,370.,eye.y-strata.x));
   visibility*=1.-(.15+.52*top)*smoothstep(.17,.69,d.y);
   float weight=airWeight*visibility*(1.-.52*highAir*(1.-strata.w))*(1.-.9*porcelain)*(1.-.86*max(divinePower.x,divinePower.y)); /* city: 恢复原版御剑·云尾翼尖气流 */
   c+=(air.rgb-c*air.a)*weight;
   sceneTransmission*=1.-air.a*weight;
 }
 // The brightest air is along the lit edge of the valley.
 c+=vec3(.316,.16,.056)*towards*towards*smoothstep(36.,419.,dist)*(1.-.86*verdure)*(1.-porcelain)*cycle.x;
 // Broken cloud cover drifts over both hill and instanced vegetation.
 if(verdure>.001 && dist<485.){
   vec3 wp=eye+dist*d;
   float meadow=(1.-smoothstep(40.,88.,wp.z))*smoothstep(-320.,-243.,wp.z);
   vec2 xz=wp.xz+wp.y*vec2(.45,.86)+vec2(clockT*.93,clockT*.29);
   float field=textureLod(noiseTex,vec3(xz*.027,6.2)/64.,0.).r;
   float mottled=textureLod(noiseTex,vec3(xz*.072,42.2)/64.,0.).r;
   float bright=smoothstep(.318,.665,field*.72+mottled*.28);
   c*=mix(vec3(1.),mix(vec3(.303,.485,.696),vec3(1.111,.982,.89),bright),
        meadow*verdure*smoothstep(3.,10.,dist)*(1.-smoothstep(39.,59.,wp.y)));
 }
 // Integrate light between the lens and the depth buffer. Branch shadows
 // are projected from exactly the same map as the leaves on the ground.
 if(shafts>.001){
   float lengthRay=min(dist,49.);
   vec3 from=(canopyMatrix*vec4(eye,1.)).xyz;
   vec3 span=(canopyMatrix*vec4(d*lengthRay,0.)).xyz;
   float jitter=mix(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838)))),.5,${o.contours?".71":"0."});
   float lit=0.;
   float taps=${o.contours?"32.":"16."};
   for(int i=0;i<32;i++){
     if(float(i)>=taps)break;
     float s=(float(i)+jitter)/taps;
     vec3 uvz=from+span*s;
     float visibility=step(forwardZ(uvz.z)-.0001,forwardZ(unpackRGBAToDepth(texture2D(canopyMap,uvz.xy))));
     lit+=visibility*(1.-s*.68);
   }
   float scatter=lit*lengthRay*.00093*shafts*(16./taps);
   c=mix(c,vec3(.053,.187,.26),shafts*(1.-exp(-.012*lengthRay)));
   c+=vec3(1.24,.872,.362)*scatter*(.66+1.53*towards);
 }
 // Use the same warped pixel and depth as the rider, including during a dash.
 if(wingOpacity>0. && depthAt(wingZ,screen)<z){
    c=mix(c,texture2D(wingTex,screen).rgb,wingOpacity);
 }
 vec3 glow=texture2D(fxTex,screen).rgb;
 vec3 bloom=vec3(0.);
 for(int i=0;i<8;i++){
    float phi=float(i)*2.4;
    vec2 u=screen+vec2(cos(phi),sin(phi))*(2.+float(i)*1.72)*pixel;
    vec3 v=texture2D(imageTex,u).rgb;
    // imageTex precedes cloud compositing. Keep hidden water highlights
    // behind the deck without dimming the rider's separate light trails.
    bloom+=max(vec3(0.),v-.95)*sceneTransmission+texture2D(fxTex,u).rgb*.68;
    if(porcelain>0.) bloom+=max(vec3(0.),v-.62)*vec3(.58,.32,.15)*porcelain;
 }

 float halo=exp(-5.8*radial);
 float distanceMask=smoothstep(2.,18.,dist);
 c*=mix(vec3(1.),vec3(.092,.155,.272),omen.x*(.37+.63*distanceMask));
 c+=vec3(.1,.16,.24)*pulse*distanceMask;
 c+=vec3(1.85,.57,.17)*halo*(.095*omen.x+omen.w*2.9);
 if(omen.x>.01&&glow.r+glow.g+glow.b>.01)glow*=1.+omen.x*.24;
  if(eclipse.x+eclipse.y>.001){
    vec3 rel=eye+viewRay*(dist/length(viewRay))-gate.xyz;
    rel.y+=gate.w;
    float reach=max(.1,gate.w*(eclipse.x>.0?.39:1.));
    float ground=exp(-2.5*length(rel)/reach)*distanceMask;
    vec3 dye=mix(vec3(.03,.98,1.85),vec3(2.1,.81,.13),step(.001,eclipse.x));
    float intensity=eclipse.x+eclipse.y;
    vec3 grade=mix(vec3(.32,.62,.78),vec3(.93,.47,.18),step(.001,eclipse.x));
    c*=mix(vec3(1.),grade,intensity*(1.-fac)*.78);
    c+=dye*(ground*(.27+eclipse.w*1.96)*intensity+.12*pulse+halo*eclipse.w*.77);
    c+=glow*.13*intensity+vec3(.024)*eclipse.w;
  }
  if(skyCut.z>.001)c=heavenLight(d,sky.a>1.?min(dist,sky.a):dist,c,fac);
  ${o.grade??""}
  // Deepen the sky behind the wind and lightning without dimming their cores.
  if(surge>.001){
    float background=smoothstep(9.,40.,dist);
    vec3 shade=mix(vec3(.32,.41,.66),vec3(.21,.32,.58),shutter);
    c*=mix(vec3(1.),shade,surge*background);
    // Compress hot clouds behind the wings, before adding the luminous trails.
    c/=1.+c*(.49*surge*background);
  }
  if(jadeArray.x>.001){
    // Lower the distant scenery under the storm. Preserve the luminous jade
    // and high-energy gold instead of blowing out their fine filaments.
    float farScene=smoothstep(7.,45.,dist)*(1.-fac);
    float energy=max(c.r,max(c.g,c.b));
    float protect=smoothstep(.92,3.64,energy);
    float shade=jadeArray.x*farScene*(1.-protect*.92);
    c*=mix(vec3(1.),vec3(.135,.259,.32),shade);
    c*=1.-border*.35*jadeArray.x;
    bloom*=1.-.47*jadeArray.x;
    c+=jadeArray.z*vec3(.18,.28,.21)*(.32+halo);
  }
  c+=bloom*${o.contours?".023":".042"}+glow;
 // Split turquoise wind and violet thunder at the far periphery.
 if(shutter>.006){
   float rim=pow(border,2.7);
   vec3 tint=mix(vec3(.065,.48,.64),vec3(.32,.16,.76),smoothstep(-.17,.27,p.x));
   float beam=.37+.3*sin(clockT*12.3+p.y*6.)+.28*sin(clockT*21.+p.x*7.9);
   c*=1.-shutter*.164;
   c+=tint*shutter*rim*(.052+blink*(.23+.145*beam));
 }
 if(heavenLens||jadeArray.y>.001||pressureWave>.001||collapse>.001||fistHit.w!=0.){
   rush+=.75*pressureWave+.52*collapse;
   rush+=jadeArray.y*.82;
   // Lengthen the peripheral scenery, leaving the engraving in focus.
   // Weight the colour channels at different points along the same ray.
   float smear=border*(rush+.43*swing+.57*strike)+.28*front;
   smear+=smoothstep(.086,.47,impactDist)*(.34*gust+.46*punch)+.25*shock;
   if(smear>.012){
     vec3 sum=vec3(0.);
     float noise=fract(dot(gl_FragCoord.xy,vec2(.75487767,.56984029)));
     for(int i=0;i<9;i++){
       float u=(float(i)+noise)/9.;
       vec2 ray=fistHit.w!=0.?impactOffset:mix(p,impactOffset,max(strike,front));
       vec2 q=screen-ray*u*smear*.236;
       vec4 layer=texture2D(imageTex,q);
       vec3 tap=layer.rgb+texture2D(skyTex,q).rgb*(1.-layer.a);
       sum+=min(tap,vec3(5.))*(1.+vec3(1.28,0.,-1.28)*(u-.5));
     }
     c=mix(c,sum/9.,min(.78,smear*1.26)*(1.-.57*jadeArray.x));
   }
   if(rush+expansion.y>.001){
     vec3 tone=expansion.w<.5?vec3(.14,.95,1.32):expansion.w<1.5?vec3(1.5,.74,.14):vec3(.66,.71,1.41);
     float pressure=mix(.27,.82,border)*rush+.37*expansion.y*border;
     c*=mix(vec3(1.),vec3(.16,.29,.54),pressure);
     c+=tone*rippleFront*(.055+.19*border);
   }
   c*=mix(vec3(1.),vec3(.23,.41,.57),(.36+.64*border)*load);
   if(swing+rush>.001 && border>.15){
     vec2 r=p*vec2(aspect,1.);
     float angle=atan(r.y,r.x)+expansion.w*.91;
     float seed=floor(angle*104.);
     float grain=fract(sin(seed*21.2)*1782.73);
     float fibre=pow(1.-abs(fract(angle*104.)-.5),21.);
     float streak=smoothstep(.34+.34*grain,.93,length(r)+.11*swing+.12*rush);
     float flash=streak*(.04+.87*fibre)*grain*grain*grain;
     c=c*(1.-.36*border*swing)+vec3(1.36,.96,.45)*swing*flash;
     vec3 rays=expansion.w<.5?vec3(.21,.86,1.41):expansion.w<1.5?vec3(1.39,.7,.28):vec3(.52,.88,1.67);
     c+=rays*rush*flash*.81;
   }
   if(fistHit.w!=0.){
     float luma=dot(c,vec3(.21,.72,.07));
     float shade=1.-smoothstep(.34,1.2,luma);
     vec3 hot=fistHit.w<0.?vec3(.29,1.48,2.47):vec3(2.8,1.04,.19);
     c*=1.-shade*min(.82,.19*gust+.52*punch);
     c+=hot*(punch*(.8*exp(-23.*impactDist)+.085*(1.-shade))+.023*shock);
   }
   if(bladeHit.w>.0){
     // Short ink hold. Keep the ridge line, cool steel and white-hot gold
     // legible throughout; the recitation is drawn separately.
     float lum=dot(c,vec3(.2126,.7152,.0722));
     float steel=smoothstep(.5,1.03,lum);
     vec3 shadow=vec3(.002,.009,.013)+vec3(.026,.073,.082)*smoothstep(.062,.68,lum);
     float warmth=smoothstep(-.13,.22,c.r-c.b);
     vec3 bright=mix(vec3(.15,.48,.64),vec3(2.4,1.22,.18),warmth);
     vec3 ink=shadow+bright*steel+vec3(1.83,1.32,.61)*smoothstep(1.21,2.48,lum);
     c=mix(c,ink,.86*strike);
     c+=strike*vec3(2.8,1.06,.12)*(exp(-36.*impactDist)+2.8*exp(-82.*impactDist));
   }
 }
 c+=vec3(.16,.29,.39)*burst;
 c*=1.-.43*dot(p,p);
 c+=vec3(.95,.015,.01)*hurt*smoothstep(.08,.37,dot(p,p));
 // Warm glints against cool occlusion in the fog.
 float y=dot(c,vec3(.21,.72,.07));
 c=mix(vec3(y),c,.912+verdure*.128);
 if(verdure>.001){
   float lowLight=1.-smoothstep(.036,.32,y);
   float sceneMask=verdure*(1.-smoothstep(280.,690.,dist));
   vec3 graded=c*mix(vec3(.77,.951,1.14),vec3(1.113,1.014,.952),1.-lowLight);
   graded+=vec3(.007,.011,.022)*lowLight;
   c=mix(c,graded,sceneMask);
   float lobe=pow(max(dot(sun,d),0.),48.);
   c+=vec3(.087,.068,.036)*lobe*verdure*(1.-shafts)*cycle.x*(1.-dimAir)*smoothstep(4.,47.,dist);
 }
 c*=mix(vec3(.858,.995,1.089),vec3(1.058,1.008,.937),smoothstep(.047,.54,y));
 if(dawnRing.w>0.){
   float r=distance(d,dawnRing.xyz);
   float sunlit=smoothstep(240.,640.,dist);
   c+=vec3(1.,.43,.107)*sunlit*(.78*exp(-r*10.)+1.72*exp(-r*34.));
   float tone=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(tone),c,1.14);
   c*=mix(vec3(.67,.87,1.02),vec3(1.15,.96,.81),smoothstep(.085,.46,tone));
   c=pow(max(c,vec3(0.)),vec3(1.10));
 }
 if(!closeup){
   if(dawnPhase.y>.0)c=returningSun(c,d,dist,scene,sky.rgb,screen,z,glow);
   if(auraTint.w>.0){
     float value=dot(c,vec3(.2126,.7152,.0722));
     float leaf=smoothstep(.005,.09,min(c.g-c.r,c.g-c.b));
     float dry=step(1.5,auraTint.w); // 0 正常，1 云色，2 荒芜枯叶
     float strength=divinePower.x*(1.-smoothstep(.4,1.45,value));
     c=mix(c,c*(auraTint.rgb*.53+.43),strength*.55);
     c=mix(c,value*vec3(1.42,.83,.33),dry*leaf*strength);
   }
   if(gravityLens.w>.001){
     float a=wellAge;
     float strength=gravityLens.w;
     float core=exp(-5.8*wellDist);
     float shade=(.48+.36*smoothstep(.13,.61,wellDist))*(1.-smoothstep(.29,1.4,max(c.r,c.b)));
     c*=1.-shade*implosion;
     c*=1.-.88*collapse*(1.-core);
     // 单次爆光后让冲击波擦去地平线，星尘和仍发亮的引力余迹留在空场。
     float flare=strength*exp(-abs(a-.082)*18.);
     c+=vec3(1.34,.7,.32)*(flare*(.33+3.4*core)+.44*pressureWave);
     float empty=strength*smoothstep(.26,.92,a)*(1.-smoothstep(1.39,2.58,a));
     if(empty>.001){
       vec2 st=uv0*vec2(aspect,1.)*289.+pullAxis*a*3.;
       vec2 cell=floor(st);
       float h=fract(52.982*fract(dot(cell,vec2(.06711,.005838))));
       float stars=smoothstep(.9963,1.,h)*exp(-18.*dot(fract(st)-.5,fract(st)-.5));
       vec3 voidSky=vec3(.002,.002,.006)+vec3(.48,.66,1.)*stars;
       voidSky+=vec3(.52,.2,.079)*exp(-27.*wellDist)*(.3+2.*exp(-abs(pullAxis.y)*266.));
       voidSky+=vec3(.068,.043,.16)*exp(-115.*abs(wellDist-.082-.056*a));
       c=mix(c,voidSky,empty);
     }
   }
   if(divinePower.y>.001){
     // Ink-grey rain and frozen scenery, with the sword and seal left in gold.
     float steel=dot(c,vec3(.2126,.7152,.0722));
     float gold=smoothstep(.09,.44,c.r-c.b)*smoothstep(.03,.18,c.g-c.b)*smoothstep(.25,.85,c.r);
     c=mix(c,steel*vec3(.68,.76,.88),divinePower.y*(1.-gold));
   }
 }
 c+=vec3(.002,.003,.0055);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 ${o.finish?`{vec3 col=gl_FragColor.rgb;
`+o.finish+`
 gl_FragColor.rgb=clamp(col,0.,1.);}`:""}
 gl_FragColor.rgb+=.008*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5);
}`;function N0(o,t,e){Ya(o,e);const r=o.capabilities.reversedDepthBuffer?-1:1,l=new me(-.66,.58,-.7).normalize(),c=l.clone(),n=new me(-.78,.76,.25).normalize(),i=new me(.84,.472,-.93).normalize(),a=new me(-.83,.59,.29).normalize(),s=new me(-.27,.227,-.93).normalize(),f=new et(12772351),v=new et(.283,.42,.522),m=new et(.283*.54,.42*.69,.522*.8),h=new a0(14412279,9150383,1.16),d=new cn(16768937,4.87);d.position.copy(l).multiplyScalar(50);const S=new cn(16773597,.78);S.position.set(1,1,.55),t.add(h,d,S);for(const le of[h,d,S])le.layers.enable(8),le.layers.enable(Wi),le.layers.enable(gi);const V=Bi();t.fog=new fn(9547199,93e-5),t.add(d.target),o.shadowMap.type=s0,d.shadow.mapSize.set(1536,1536),d.shadow.normalBias=.23,d.shadow.bias=r*-39e-5,d.shadow.intensity=.76,Object.assign(d.shadow.camera,{left:-173,right:173,top:173,bottom:-173,near:2,far:698}),Ya(o,d.shadow.camera),d.shadow.camera.updateProjectionMatrix();const _=new me,R=new Uint8Array(256*128*4);for(let le=0;le<128;le++)for(let be=0;be<256;be++){let ge=(be+le*256)*4,Re=le/128,We=Math.max(0,1-Math.abs(.55-Re)*4);R.set([34+141*We,63+120*We,86+113*We,255],ge)}const u=new ka(R,256,128);u.mapping=n0,u.needsUpdate=!0;const p=Go(),x=p||xi(),b=o.getContext(),z=!p&&o.extensions.has("EXT_color_buffer_float");!p&&(z||o.extensions.has("EXT_color_buffer_half_float"))&&(t.environment=u,t.environmentIntensity=.54),o.autoClear=!0,o.setClearColor(0,0),o.toneMapping=i0,o.toneMappingExposure=1.02;const $=yi(o),P={type:z?r0:l0},k=z?Math.min(2,b.getParameter(b.MAX_SAMPLES)||0):0,g=new Sa(16,16,{...P,depthTexture:$,samples:k}),y=new Sa(16,16,{...P,depthBuffer:!1}),M=new Sa(16,16,{...P,depthBuffer:!1}),C=new Sa(16,16,{...P,depthBuffer:!1}),q=new ls,O=new c0(-1,1,1,-1,0,1),U=new cs,B=new cs,W=new Nt;t.userData.lightTrails={fxScene:q,depth:$,pix:W};const Z=Ii();Z.sun=l,Z.seaMist=v.clone(),t.userData.weather=Z;const w={...Z.uniforms,dragonShade:0,dragonTrace:Array.from({length:10},()=>new Nt),northernSea:0,palaceDusk:0,porcelain:0,wonderVeil:0,wildAir:0,canopyMatrix:d.shadow.matrix,canopyMap:null,shafts:0,gliding:0,nearBlur:1,climate:new Oe,dawnRing:new Oe,divinePower:new Nt,auraTint:new Oe(0,0,0,0),gravityLens:new Oe(0,0,0,0),dawnPhase:new Oe,dawnPath:new Oe,dawnRider:new me,dawnLeft:new me,dawnRight:new me,dawnLens:new Nt,sacredLight:new me,wonderColor:new me,wingShade:0,landfall:new Oe(0,0,0,0),closeup:!1,heavenLens:!1,jadeArray:new me,expansion:new Oe,bladeHit:new Oe,fistHit:new Oe,verdure:0,paradise:0,court:0,banks:null,cells:null,fineSky:1,fxTex:C.texture,sun:l,eye:e.position,noiseTex:E0(),clockT:0,rawZ:$,rays:U,pixel:W,imageTex:g.texture,skyTex:y.texture,airTex:M.texture,nearZ:e.near,farZ:e.far,terrainRange:8e3,blink:0,sprint:0,travel:new me,hurt:0,burst:0,skyAxis:new Oe,skyCut:new Oe(0,0,0,0),eclipse:new Oe,gate:new Oe,aperture:new me,omen:new Oe,epicenter:new Nt(.5,.5)},j=new ls,L=Object.fromEntries(Object.entries(w).map(([le,be])=>[le,{value:be}])),H=B0(j,w.noiseTex,$,Z,L.cells),X=Zi(w.strata),Q=Hi(t,L),I=wi(o,t,e,P.type);Object.assign(L,H.uniforms,X.uniforms,I.uniforms);const oe=(le,be)=>new _e(new pt(2,2),new Ze({uniforms:L,vertexShader:G0,fragmentShader:le,depthTest:!1,depthWrite:!1,toneMapped:be})),ne=oe(z?vn:vn.replace("vec4(sky,z)","vec4(sky,sqrt(z/6800.))"),!1),se=oe(I0,!1);se.frustumCulled=!1,j.add(se);const fe=new Map;let Me,ve,ye,Ae=0,he=0;const qe=new et(16768147),Ve=new et(12124148),ee=new et(9942727);function Y(){var mt;const{key:le=1,fill:be=1,front:ge=1,sun:Re=16768937,top:We=14412279,env:$e=.54}=ye.light??{};d.color.setHex(Re),h.color.setHex(We),t.environmentIntensity=$e,d.intensity=(4.87+Ae*.32+he*1.81)*le,h.intensity=(1.16+.16*Ae-.39*he)*be;const Fe=w.skyCut.z;S.intensity=(.78-.35*he+Fe*2.7)*ge,S.color.setHex(16773597).lerp(qe,Fe),S.position.set(1-Fe+w.skyAxis.z*Fe,1,.55*(1-Fe)+w.skyAxis.w*Fe),h.intensity*=1-.26*Fe,Z.tintLights(d,h,S,t);const Te=t.userData.dragonGlow;if(Te){const ue=1-(((mt=Z.state)==null?void 0:mt.day)??1);S.position.lerp(e.getWorldDirection(te).negate().setY(.5),Te),S.color.lerp(Ve,Te),S.intensity+=(.37+1.96*ue)*Te}}function K(le){const be=Fn(le);if(be===ye)return;ye!=null&&ye.contours&&!be.contours&&ve.release(),be.contours&&!ve&&(ve=Ui(o,t,e),Object.assign(L,ve.uniforms)),ye=be,bi(ye);const{bottom:ge=9150383}=be.light??{};if(h.groundColor.setHex(ge),Y(),!fe.has(le)){const Re=X0(be),We=oe(z?Re:Re.replace("vec4 sky=texture2D(skyTex,screen);","$& sky.a=6800.*sky.a*sky.a;"),!0);We.material.name="Zhaoyuan/"+be.id,fe.set(be.id,We)}Me=fe.get(be.id)}const A=q0();K(A.selected.id),o.compile(Me,O),o.setRenderTarget(y),o.compile(ne,O),o.compile(j,e),o.setRenderTarget(null),o.getContext().flush(),o.info.autoReset=!1;function D(le,be,ge){y.setSize(Math.max(2,Math.floor(le*ge)),Math.max(2,Math.floor(be*ge)))}const T=o.getContext(),G=Math.min(o.capabilities.maxTextureSize,T.getParameter(T.MAX_RENDERBUFFER_SIZE));function J(le,be,ge=8e3,Re=!1){L.terrainRange.value=ge,e.far=L.farZ.value=Math.max(5200,ge+600),L.fineSky.value=le?1:0,o.shadowMap.enabled=d.castShadow=le;const We=Math.max(innerWidth,1),$e=Math.max(innerHeight,1),Fe=p&&!le?Math.min(G,960):G,{width:Te,height:mt}=zi(be,We,$e,devicePixelRatio,le,Fe,Re),ue=le?.71:.38;o.setSize(Te,mt,!1),C.setSize(Te,mt),g.setSize(Te,mt),D(Te,mt,ue),M.setSize(Math.ceil(Te*ue*.72),Math.ceil(mt*ue*.72)),W.set(1/Te,1/mt),e.aspect=We/$e,e.updateProjectionMatrix()}let ce=!1,de=!1;const re=new _n;Ya(o,re);const ke=new me(.6,.35,-1).normalize(),E=new fn(0,32e-5),te=new me;function ae(le){return te.z>(e.reversedDepth?0:-1)&&te.z<1&&Math.max(Math.abs(te.x),Math.abs(te.y))<le}const xe=new et(3629419);function Le(le){if(!le)return o.render(t,e);const{fog:be,environmentIntensity:ge}=t,Re=d.intensity,We=h.intensity,$e=S.intensity;E.density=Ye.lerp(be.density,32e-5,le),E.color.copy(be.color).lerp(xe,le),t.fog=E,d.intensity*=1-.7*le,h.intensity*=1-.49*le,S.intensity*=1-.68*le,t.environmentIntensity*=1-.61*le;try{o.render(t,e)}finally{t.fog=be,d.intensity=Re,h.intensity=We,S.intensity=$e,t.environmentIntensity=ge}}function He(le=!1){var mt,ue,co,eo;if((mt=T==null?void 0:T.isContextLost)!=null&&mt.call(T))return;L.closeup.value=le,Q(le),e.updateMatrixWorld();const be=Math.tan(e.fov*Math.PI/360);U.setFromMatrix4(e.matrixWorld).multiply(B.set(be*e.aspect,0,0,0,be,0,0,0,1)),o.info.reset();const ge=!le&&t.userData.wonder;w.divinePower.set(le?0:Ke.divineTide,le?0:Ke.divineStill),!le&&Ke.horizon?w.auraTint.set(...Ke.horizon,Ke.wither?2:1):w.auraTint.set(0,0,0,0);const Re=!le&&Ke.abyss;if(Re&&Re.t>1.32&&Re.t<Re.spec.life+2.6){te.copy(Re.core).project(e);const gt=Re.reduced?.1:Re.directed&&!Re.battle?1:.24;ae(1.6)?w.gravityLens.set(.5+.5*te.x,.5+.5*te.y,Re.t-Re.spec.life,gt):w.gravityLens.w=0}else w.gravityLens.w=0;!le&&Ke.divineDawn?(w.dawnPhase.copy(Ke.divineDawn.phase),w.dawnPath.copy(Ke.divineDawn.path),w.dawnRider.copy(Ke.divineDawn.rider),w.dawnLeft.copy(Ke.divineDawn.left),w.dawnRight.copy(Ke.divineDawn.right),w.dawnLens.copy(Ke.divineDawn.lens)):w.dawnPhase.set(0,0,0,0),L.wonderVeil.value=(ge==null?void 0:ge.veil)??0;const We=(ge==null?void 0:ge.weight)??0;L.wildAir.value=ge!=null&&ge.wild?We:0;const $e=ge==null?void 0:ge.theme;if(L.wingShade.value=$e==="phoenix"?ge.shade:0,L.dragonShade.value=0,$e==="jade"&&ge.spine&&l.y>.13&&(L.dragonShade.value=We*w.cycle.x*Ye.smoothstep(l.y,.13,.32),ge.spine.forEach((gt,za)=>{const No=Math.max(0,gt.y-w.strata.x)/l.y;w.dragonTrace[za].set(gt.x-l.x*No,gt.z-l.z*No)})),w.sacredLight.set($e==="jade"||$e==="tide"?We:0,$e==="maple"||$e==="phoenix"?We:0,$e==="stars"?We:0),w.wonderColor.set($e==="phoenix"?1:0,$e==="tide"?1:0,(ge==null?void 0:ge.spring)??0),o.setRenderTarget(y),o.render(ne,O),p&&!de&&(de=!0,T.flush()),(ue=T==null?void 0:T.isContextLost)!=null&&ue.call(T))return;V(o,t,e,!le&&L.fineSky.value),o.setRenderTarget(g);const Fe=!le&&t.userData.ancestorLayer,Te=!le&&t.userData.tianchui;if(L.porcelain.value=Te?Te.weight:0,L.northernSea.value=Fe?Fe.weight:0,L.palaceDusk.value=Fe?Fe.twilight:0,Te){Te.draw(o,e,g),o.clearDepth(),o.autoClear=!1;try{Le(Te.weight*(.43+.53*Ye.smoothstep(Te.time.value,5,15)))}finally{o.autoClear=!0}}else if(Fe||ge!=null&&ge.far){re.copy(e,!1),re.near=e.far-(Fe?160:1),re.far=48e3,re.updateProjectionMatrix(),Fe||re.layers.set(8),o.render(Fe?Fe.scene:t,re),o.clearDepth();const gt=o.autoClear;o.autoClear=!1;try{Le(w.divinePower.x)}finally{o.autoClear=gt}}else Le(w.divinePower.x);L.airWeight.value>.001&&!le&&(o.setRenderTarget(M),o.render(j,e)),L.canopyMap.value=((co=d.shadow.map)==null?void 0:co.texture)??null,ye.contours&&ve.draw(g),I.draw(g),!((eo=T==null?void 0:T.isContextLost)!=null&&eo.call(T))&&(o.setRenderTarget(C),o.render(q,e),o.setRenderTarget(null),o.render(Me,O))}const Ke={compileLayer(le){const be=o.getRenderTarget();try{o.setRenderTarget(g),o.compile(le,e,t),T.flush()}finally{o.setRenderTarget(be)}},lookSetting:A,weather:Z,divineTide:0,divineStill:0,divineDawn:null,wake:H,blasts:X,size:J,setLook:K,redraw:He,get look(){return ye},get lookCount(){return fe.size},render(le,be,ge,Re,We=0,$e,Fe=!1,Te=null,mt=1){var Us,Os,Es,Gs,Xs,Ns,Ys;if((Us=T==null?void 0:T.isContextLost)!=null&&Us.call(T))return;const ue=e.position;L.nearBlur.value=mt;const co=1-Ye.smoothstep(Math.hypot(ue.x+320,ue.z+4480),1550,2260),eo=1-Ye.smoothstep(Math.hypot(ue.x,ue.z+5200),675,1180),gt=1-Ye.smoothstep(Math.hypot(ue.x-nn,ue.z+50),360,1470),za=1-Ye.smoothstep(Math.hypot(ue.x-1960,ue.z+90),410,1410),No=Math.abs(ue.x-nn);L.landfall.value.set(es(Math.hypot(ue.x+685,ue.z+4030),1360,2010,2470),es(Math.hypot(ue.x,ue.z+5200),1110,1650,1980),es(Math.hypot(ue.x-470,ue.z+5370),714,1e3,1300),Ye.smoothstep(Math.hypot(No,ue.z+80),655,1014)*(1-Ye.smoothstep(Math.max(No-1230,Math.abs(ue.z+360)-1290),36,430))),L.paradise.value=co,L.court.value=eo;const fo=Ye.smoothstep,Yo=fo(Math.hypot(ue.x,ue.z),7100,9800),di=fo(ue.x,5e3,9600)*(1-fo(ue.x,17500,21800))*fo(ue.z,4600,9e3)*(1-fo(ue.z,22200,27500)),Ws=1-fo(ue.z,-800,3400),Bs=((Os=Z.state)==null?void 0:Os.precinct)??0;L.climate.value.set(0,0,0,0);const Is=L.dawnRing.value;Te?Is.set(Te.x-ue.x,374-ue.y,Te.z-ue.z,0).normalize().w=1:Is.w=0,t.fog.density=93e-5-265e-6*Yo+45e-5*Yo*Ws-49e-5*co+55e-5*eo,t.fog.color.setHex(11192273).lerp(f,.31+.42*za+.27*eo);const To=t.userData.ancestorLayer,Ma=To?To.weight*(1-To.twilight):0;if(Ma){const it=Math.max(32e-5,2.3/L.terrainRange.value),Pe=Ye.lerp(it,128e-6,fo(ue.y,1100,5300));t.fog.density+=(Pe-t.fog.density)*Ma}Te&&(t.fog.density=436e-6,t.fog.color.setHex(14466991)),t.fog.density+=(36e-5-t.fog.density)*Bs;const Xa=((Es=t.userData.wonder)==null?void 0:Es.weight)??0;t.fog.density+=(245e-6-t.fog.density)*Xa;const ho=Oi(ue.x,ue.z)*(1-Ye.smoothstep(ue.y,28,60));L.verdure.value=0,L.gliding.value=Fe?0:gt*Ye.smoothstep(($e==null?void 0:$e.length())??0,5,25),L.banks.value||(L.banks.value=V0(),L.cells.value=R0()),L.shafts.value=0 /* city: 关闭体积光/散射雾 */,l.copy(c).lerp(i,gt).lerp(n,za).lerp(s,co).lerp(a,eo).normalize(),Te&&l.set(.36,.53,-1).normalize(),Xa&&l.lerp(ke,Xa).normalize(),Ae=.75+.25*Math.max(gt,co),he=ho,t.userData.jadeArray&&w.jadeArray.copy(t.userData.jadeArray),L.heavenLens.value=!!t.userData.heavenLens&&!Fe,j0(t.userData.heaven,ue,w.skyAxis,w.skyCut,Fe);const Ko=t.userData.heaven,uo=t.userData.punchLens;if(w.fistHit.set(0,0,0,0),!Fe&&(uo!=null&&uo.punch)&&uo.punchView){const{age:it,hit:Pe}=uo.punch;te.copy(uo.knuckle).project(e),it>-.124&&it<.152&&ae(1)&&w.fistHit.set(.5+.5*te.x,.5+.5*te.y,it,Pe.side*Pe.force*uo.punchView)}if(w.bladeHit.set(0,0,0,0),L.heavenLens.value&&(Ko==null?void 0:Ko.impactAge)<.45&&(Ei(Ko,te).project(e),ae(1)&&w.bladeHit.set(.5+.5*te.x,.5+.5*te.y,Ko.impactAge,1)),L.heavenLens.value&&w.skyCut.x<0){const{power:it,compression:Pe,t:Qo,index:jo}=ki(w.skyCut.x);w.expansion.set(it,Pe,Qo,jo)}else w.expansion.set(0,0,0,0);t.fog.color.lerp(ee,w.skyCut.z*.57),Y();if(globalThis.__CITY_TONE__!==false){d.color.setHex(16773087),d.intensity=5.46,S.intensity=0,h.color.setHex(15003647),h.groundColor.setHex(10133677),h.intensity=1.35,t.environmentIntensity=.54;const _cl=globalThis.__CITY_LIGHT__;if(_cl){if(_cl.sun){null!=_cl.sun.color&&d.color.setHex(_cl.sun.color);null!=_cl.sun.int&&(d.intensity=_cl.sun.int)}if(_cl.hemi){null!=_cl.hemi.sky&&h.color.setHex(_cl.hemi.sky);null!=_cl.hemi.gnd&&h.groundColor.setHex(_cl.hemi.gnd);null!=_cl.hemi.int&&(h.intensity=_cl.hemi.int)}null!=_cl.env&&(t.environmentIntensity=_cl.env);if(_cl.dir)l.set(_cl.dir[0],_cl.dir[1],_cl.dir[2]).normalize()}}const hi=Math.max(((Gs=t.userData.tianchui)==null?void 0:Gs.weight)??0,(To==null?void 0:To.twilight)??0,Te?1:0);if(Z.sunAndFog(l,t,hi),Z.seaMist.lerpColors(m,v,w.cycle.x),Ma&&t.fog.color.lerp(Z.seaMist,Ma*(1-.45*w.squall.x)),Z.snowPack.shelter(o,t,le,ue),d.castShadow||d.position.copy(d.target.position).addScaledVector(l,366),d.shadow.intensity=.76+ho*.21,d.shadow.normalBias=.23-ho*.17,d.shadow.bias=r*(-39e-5+ho*26e-5),d.castShadow){const it=Te?525:173+96*Yo-45*gt-79*ho+82*eo,Pe=d.shadow.camera;Pe.right!==it&&(Pe.far=Te?1600:698,Pe.right=Pe.top=it,Pe.bottom=Pe.left=-it,Pe.updateProjectionMatrix()),e.getWorldDirection(_),_.multiplyScalar(Te?635:107+65*Yo-32*gt-54*ho).add(ue),d.target.position.copy(_),d.position.copy(_).addScaledVector(l,Te?790:366)}const Zs=Math.tan(e.fov*Math.PI/360);L.clockT.value=le,X.update(le),L.sprint.value=We;const qo=L.travel.value;$e&&$e.lengthSq()>1?(qo.copy($e).transformDirection(e.matrixWorldInverse),qo.set(qo.x/(2*Zs*e.aspect),qo.y/(2*Zs),-qo.z)):We<.004&&be<.004&&qo.set(0,0,1),L.blink.value=be,L.hurt.value=ge,L.burst.value=Re;const Hs=t.userData.ritual;if(Hs){const{point:it,stage:Pe,phase:Qo,age:jo,dim:Ks,distance:Qs,cloudHeight:ui}=Hs,Na=Math.min(1,Qo*(Pe?4.65:3.25)),Js=Na*Na*(3-2*Na)*Math.max(0,1-jo/(Pe?1.14:2.34))**2*Ks,en=Pe?.82+.035*Pe:1,tn=ui||Qs*.78;L.gate.value.set(it.x,it.y+tn,it.z,tn),Pe&&L.aperture.value.set(Qs*Vs(Pe),Rs(Qo),Qo),L.eclipse.value.set(Pe?Js*en:0,Pe?0:Js,Pe/5,jo>0?Math.exp(-2.67*jo)*en*Ks*(Pe?Math.min(1,jo/.083)**2:1):0)}else L.eclipse.value.set(0,0,0,0);const Lo=t.userData.omen;if(Lo&&(L.omen.value.set(Lo.dark,Lo.shock,Lo.age,Lo.heat),L.epicenter.value.copy(Lo.spot)),!ce&&(ce=!0,!x)){o.setRenderTarget(g),o.compile(t,e),o.setRenderTarget(C),o.compile(q,e);for(const it of q.children){const Pe=(Ys=(Ns=(Xs=it.material)==null?void 0:Xs.uniforms)==null?void 0:Ns.map)==null?void 0:Ys.value;Pe!=null&&Pe.isCanvasTexture&&o.initTexture(Pe)}o.setRenderTarget(null)}He()}};return Ke}const we=(o=0,t=0,e=0)=>new me(o,t,e),{PI:ze,cos:Be,sin:ie,abs:Kn,exp:ha}=Math,zt=ze*2,Xt=o=>Math.max(0,Math.min(1,o)),Je=o=>Xt(o)**2*(3-2*Xt(o)),Ge=(o,t)=>Array.from({length:o+1},(e,r)=>t(r/o,r)),Do=[[-25,0,0,1.95],[-24.6,2.3,1.35,1.8],[-23,4.38,2.77,1.35],[-20,6.15,4.24,.7],[-15,7.74,5.84,.18],[-9,8.59,6.97,.06],[-3,8.67,7.59,.23],[3,8.19,7.52,.32],[9,6.98,6.43,.16],[14,5.33,4.86,-.4],[19,3.4,3,-.95],[24,2.06,1.7,-1.22],[27,2.24,1.26,-1],[29,2.25,.9,-.58],[30.6,.15,.08,-.18]];function gn(o){let t=0;for(;t<Do.length-2&&Do[t+1][0]<o;)t++;const e=Do[t],r=Do[t+1],l=Do[t-1]||e,c=Do[t+2]||r,n=r[0]-e[0],i=Xt((o-e[0])/n);return[1,2,3].map(a=>e[a]+(r[a]-e[a])*Je(i)+i*(1-i)*n*((1-i)*(r[a]-l[a])/(r[0]-l[0])-i*(c[a]-e[a])/(c[0]-e[0])))}function Jo(o,t,e,r=!1,l=!1){const c=new Xo,n=[],i=[],a=[],s=[];for(let f=0;f<=t;f++)for(let v=0;v<=o;v++){const m=e(v/o,f/t);if(n.push(m.x,m.y,m.z),i.push(v/o,f/t),l&&s.push(m.c.r,m.c.g,m.c.b),v<o&&f<t){let h=f*(o+1)+v,d=h+1,S=h+o+1,V=S+1;r?a.push(h,S,d,d,S,V):a.push(h,d,S,d,V,S)}}return c.setAttribute("position",new Zo(n,3)),c.setAttribute("uv",new Zo(i,2)),l&&c.setAttribute("color",new Zo(s,3)),c.setIndex(a),c.computeVertexNormals(),c}function Y0(o,t,e=o.length*2,r=6){const l=new Ua(o),c=new Wn(l,e,1,r,!1),n=c.attributes.position,i=c.attributes.normal;for(let a=0;a<n.count;a++){const s=Math.floor(a/(r+1))/e,f=(typeof t=="function"?t(s):t)-1;n.setXYZ(a,n.getX(a)+f*i.getX(a),n.getY(a)+f*i.getY(a),n.getZ(a)+f*i.getZ(a))}return c}function Ft(o,t,e,r,l=0,c=0,n=12){return new va(1,n,Math.ceil(n*.65)).scale(t,e,r).rotateX(c).rotateY(l).translate(o.x,o.y,o.z)}function xn(o){const t=o?1024:512,e=new Uint8Array(t*t*4);let r=4293;const l=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,c=Float32Array.from({length:256*256},l);function n(a,s,f){const v=a*f,m=s*f,h=Math.floor(v),d=Math.floor(m),S=Je(v-h),V=Je(m-d),_=h&f-1,R=h+1&f-1,u=(d&255)*256,p=(d+1&255)*256;return((1-S)*c[_+u]+S*c[R+u])*(1-V)+((1-S)*c[_+p]+S*c[R+p])*V}for(let a=0;a<t;a++){const s=a/t,f=Je((-ie(zt*s)-.03)*4);for(let v=0;v<t;v++){const m=v/t,h=n(s,m,16),d=n(s,m,64),S=n(s,m,256),V=l()-.5;let _=h*.51+d*.31+S*.18-.5;const R=(a+v*t)*4;if(o){const u=s*52+h*.52+.08*d+ie(m*18)*.46,p=m*98+h*.29+.08*S+.34*ie(s*zt*7),x=Math.floor(p),b=p-x,z=u+x*.5,F=Kn(z-Math.floor(z)-.5),$=b-.67+F*F*1.86,k=.287*(ha(-72*$*$)-1.18*ha(-74*($-.152)**2))+.36*_+.12*V-.12*(1-b),g=.75+.31*_+k*(1-f*.89);e[R]=255*Xt(g+V*.18),e[R+1]=255*Xt(g+.11*h),e[R+2]=255*Xt(g+.16*d)}else{const u=Je((_+.05)*6),p=.7+V*.29+_*.5;e[R]=255*Xt(p+.21-.58*u),e[R+1]=255*Xt(p-.12+.24*u),e[R+2]=255*Xt(p-.2+.36*u)}e[R+3]=255}}const i=new ka(e,t,t);return i.wrapS=i.wrapT=ro,i.generateMipmaps=!0,i.magFilter=Jt,i.minFilter=js,i.anisotropy=4,i.needsUpdate=!0,i}function Ca(o){const t=new Map;function e(l,c){t.has(l)||t.set(l,[]),t.get(l).push(c)}function r(){for(const[l,c]of t){const n=c.length===1?c[0]:p0(c),i=new _e(n,l);i.name="Kun · "+l.name,i.receiveShadow=!0,i.castShadow=l.isMeshStandardMaterial&&n.attributes.position.count>500,o.add(i)}t.clear()}return{add:e,bake:r,trim:(l,...c)=>e(l,Y0(...c))}}function K0(){const o=new jt;o.name="负钟鲲";let t=15873;const e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r={value:0},l={value:.75},c=A=>(A.onBeforeCompile=D=>{D.uniforms.kunPhase=r,D.uniforms.kunDrive=l,D.vertexShader=`uniform float kunPhase, kunDrive;
`+D.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float flex=smoothstep(10.,37.,position.z);
      float pulse=kunPhase-position.z*.129;
      transformed.y+=kunDrive*flex*(5.95*sin(pulse)+.11*position.x*cos(pulse));
      transformed.x+=kunDrive*flex*2.7*cos(pulse*.74);
    `)},A),n=(A,D,T=.18,G=.53,J={})=>new h0({name:A,color:D,metalness:T,roughness:G,...J}),i=(A,D)=>new u0({name:A,color:D}),a=xn(!0),s=xn(!1),f=c(n("靛青鲸皮",16777215,.13,.53,{vertexColors:!0,map:a,bumpMap:a,bumpScale:.21})),v=c(n("龙鳞",2515826,.35,.46)),m=c(n("墨线",925740,.15,.68)),h=c(n("错金",15514216,.55,.38,{emissive:4202506,emissiveIntensity:.36})),d=n("银丝",13100524,.19,.34,{emissive:8427946,emissiveIntensity:.62}),S=d.clone();S.name="飘须",S.emissiveIntensity=.48,S.onBeforeCompile=A=>{A.uniforms.kunPhase=r,A.vertexShader=`uniform float kunPhase;
`+A.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float flutter=kunPhase*1.33-position.z*.303;
     transformed.y+=uv.x*(1.1*sin(flutter)+.49*sin(1.75*flutter));
     transformed.x+=uv.x*1.48*cos(flutter*.8);
   `)};const V=i("瞳火",new et(6,2.2,.19)),{add:_,bake:R,trim:u}=Ca(o),p=A=>.23-.48*Je((A+25)/10);function x(A,D,T=1,G=0){const[J,ce,de]=gn(A),re=ie(D),ke=Be(D),te=.127*(Je((-re-.18)*3)*Je((19-A)/16))*Be(40*D+ie(A*.15)*1.7),ae=.23*ha(-((re-p(A))**2)*1300)*Je((-9-A)*.17),xe=G+te-ae+.038*ie(19*D+A)*Be(A*1.5-3*D),Le=.7*(1-Je((A+24)/21));return we(T*(J+xe)*ke,de+(ce+xe)*re*(1-Le*Je(re)*.6),A)}const b=new et(3302267),z=new et(3428453),F=new et(10399664);_(f,Jo(160,132,(A,D)=>{const T=-25+55.6*(.5-.5*Be(D*ze)),G=A*zt,J=ie(G),ce=x(T,G),de=Je((p(T)-J+.023+ie(T*1.8)*.017)*5.3)*(.57+.43*Je((-T+25)/16)),ke=.85+.11*(ie(G*51+T*1.15)*Be(T*.47-16*G))+.18*e()+.1*ie(86*G-T*2.6);return ce.c=b.clone().lerp(z,Je(J*1.8)).lerp(F,de).multiplyScalar(ke*(1+.39*Be(40*G+ie(T*.15)*1.7)*de)*(1-.62*Je((J-.43)*3)*Je((16-Kn(T))/6))),ce},!1,!0));const $=[];for(const A of[-1,1]){let re=function(E,te,ae=0){const xe=(4.67+2.2*ie(ze*E))*(1-E**1.3)**.65;return we(A*(17.5*E),-2.15*ie(E*ze*1.88)+E*2.76+(xe*.248+ae)*ie(te)-.34*E*xe*Be(te),10.43*E**1.33+(xe+ae)*Be(te))},ke=function(E,te){const ae=(3+1.85*ie(E*ze))*(1-E**1.3)**.7;return we(A*(.12+11.22*E),-.72+1.8*E**2+ae*.275*ie(te),27+7.65*E**1.95+ae*Be(te))};const D=(E,te,ae=.1)=>x(E,te,A,ae),T=Ge(25,E=>D(-25+14.5*E,Math.asin(p(-25+14.5*E)),.18));u(m,T,E=>.09+.125*ie(ze*E),48,8),u(h,Ge(23,E=>{const te=-24.9+14*E;return D(te,Math.asin(p(te))+.08,.075)}),E=>.021+.056*ie(ze*E));for(let E=0;E<10;E++)u(d,Ge(16,te=>D(-24.87+te*(15+E*1.2),-.13-.153*E-.22*ie(te*2.15),.032)),te=>.048*ie(ze*te));const G=D(-15.5,.007,.08),J=(E,te,ae)=>G.clone().add(we(E*A,te,ae));_(m,Ft(G,.47,.54,1.37,A*.24,.13,18)),_(h,Ft(J(.24,0,-.06),.38,.408,1.12,A*.24,.1,18)),_(V,Ft(J(.45,.02,-.08),.27,.29,.69,A*.24,.1,18)),_(m,Ft(J(.72,.035,-.15),.03,.24,.058,A*.24));for(const E of[-1,1]){const te=Ge(16,ae=>D(-18.4+ae*8,.025+E*.108*ie(ae*ze*1.52)+ae*.087,.26));u(v,te,ae=>.06+.22*ie(ae*ze)),u(h,te.map(ae=>ae.clone().add(we(.205*A,.025*E,0))),ae=>.092*ie(ze*ae))}for(let E=0;E<2;E++){const te=Ge(48,ae=>D(-23.7+ae*41,.49+E*.27+.11*ie(10*ae+E*.4)-ae*.43,.11));u(v,te,ae=>.31*ie(ze*ae)**.48,76,9);for(const ae of[-1,1])u(h,Ge(50,xe=>D(-23.7+xe*41,.49+E*.27+.11*ie(10*xe+E*.4)-xe*.43+ae*.036,.27)),xe=>.064*ie(ze*xe)**.4)}for(let E=0;E<9;E++){const te=-21.6+4.4*E,ae=(te+23.7)/41,xe=.49+.11*ie(10*ae)-ae*.43,Le=Ge(23,He=>D(te+1.88*(1-He*.83)*Be(He*ze*2.45+.51),xe+(1-He*.83)*.16*ie(He*ze*2.45+.51),.345));u(h,Le,He=>.09-.055*He,24)}for(let E=0;E<3;E++){const te=Ge(27,ae=>D(-24.74+ae*(11-E*1.7),1.56-(.48+E*.11)*ie(ze*ae*.83)+.166*ie(6.27*ae),.115));u(E===0?h:v,te,ae=>.028+.079*ie(ze*ae),35,5)}for(let E=0;E<4;E++){const te=D(-22.85+E*1.19,-.135-E*.103),ae=Ge(28,xe=>te.clone().add(we(A*(1.37*ie(6*xe+E*.68)*xe+10*xe+2.7*ie(xe*ze)),(2.1*ie(9.5*xe+E*.81)-E*1.23)*xe-2.9*ie(ze*xe),xe*(12.8+2.18*E))));u(S,ae,xe=>.008+(.154-E*.016)*(1-xe)**.86,48)}for(let E=0;E<2;E++){const te=[D(-23.7,.115),we(A*6.7,1.12,-24.2),we(A*8.25,-.52,-23.3),we(A*9.4,-1.47,-19.5),we(A*11.73,-.54,-15.2),we(A*14.57,1.47,-13.38),we(A*16.12,1.67,-10.42),we(A*17.93,.16,-7.82),we(A*20.52,.36,-5.41)];te.forEach((ae,xe)=>{ae.y-=E*(.095*xe+.25*ie(xe)),ae.x+=A*E*.05*xe}),u(S,te,ae=>(E?.116:.184)*(1-ae**1.76)+.016,69,7),u(S,[D(-23.94,.23),we(4*A,2.13+E*.16,-25.88),we(5.31*A,1.35,-27.63-E*.3),we(5.96*A,-.95,-27.36-E*.12),we(7.58*A,-1.98+E*.3,-25.41),we(A*11.9,-.57,-22.2-E)],ae=>.097*(1-ae)+.013,40),u(S,[D(-21,1.31),we(2*A,4.3+E*.14,-20.32),we(3.23*A,5.35+E*.32,-18.3),we(4.1*A,5.96+E*.24,-15.71),we(4.6*A,6.63+E*.17,-12.7),we(6.5*A,7.46,-10.4)],ae=>.093*(1-ae)+.008,38)}const ce=new jt;ce.name="云鳍",o.add(ce),ce.position.set(6.1*A,-1.65,-6.9),$.push(ce);const de=Ca(ce);de.add(f,Jo(36,44,(E,te)=>{const ae=re(te,E*zt);return ae.c=z.clone().lerp(b,.42+.36*Be(E*18*ze+te*6)).lerp(F,.35*Je(-ie(E*zt))),ae},A>0,!0));for(const E of[.97,1.84,2.52,2.99,3.62,4.29,5.87])de.trim(h,Ge(32,te=>re(te,E+.11*ie(te*7),.039)),te=>.018+.051*ie(ze*te),37,5);for(let E=0;E<7;E++){for(const te of[-1,1])de.trim(h,Ge(18,ae=>re(.115+.119*E+.066*(1-.81*ae)*Be(8*ae),ze+te*(.79+.45*(1-.81*ae)*ie(8*ae)),.058)),ae=>.085-.053*ae,21,5);de.trim(v,Ge(12,te=>re(.115+.119*E+.096*ie(ze*te*.68),4.29+1.55*te,.006)),te=>.131*ie(ze*te),15,5)}de.bake(),_(v,Jo(24,26,(E,te)=>ke(te,E*zt),A>0));for(const E of[1.65,2.78])u(h,Ge(24,te=>ke(te,E)),.084)}R();const P=n("石青",6452865,.09,.93,{flatShading:!0,vertexColors:!0}),k=n("岩脊",7964296,.08,.86,{flatShading:!0,vertexColors:!0}),g=n("松针",4352591,.04,.85,{flatShading:!0}),y=n("古木",5586993,.08,.78);function M(A,D,T,G,J=1){const ce=zt*e(),de=(e()-.5)*D,re=(e()-.5)*.27,ke=[1.08,1.2,1.03,1.1,.87,.78,.42,.017],E=Ge(9,()=>.72+e()*.51);_(G,Jo(9,7,(te,ae)=>{const xe=Math.round(ae*7),Le=ce+te*zt,He=E[Math.round(te*9)%9]*ke[xe]*D,Ke=He*Be(Le),le=He*ie(Le),be=T*(ae-.43)+re*Ke+.18*le+.09*D*ie(Le*3+ae*12),ge=we(A.x+Ke+ae*de,A.y+be,A.z+le*J);return ge.c=new et(.65,.69,.73).multiplyScalar((.37+ae*.89)*(.77+.27*e())*(.89+.15*ie(Le*4))),ae>.78&&ge.c.lerp(new et(.27,.43,.26),.42),ge},!0,!0))}for(let A=0;A<25;A++){const D=zt*A/25;M(we(5.9*ie(D),5.16,1.92+5.89*Be(D)),1.46+e()*.73,4.1+e()*1.68,P)}for(const A of[-1,1])for(let D=0;D<30;D++){const T=-16+D*1.01+e()*.8,G=x(T,(D%2===0?.75:1.03)+e()*.23,A),J=(.73+e()*1.27)*(1-.47*Je((-T-8)/7)),ce=J*(1.39+1.33*e());M(G,J*.84,ce,P,1.28);for(let E=0;E<2;E++){const te=G.clone().add(we(A*J*(E?.66:.16),-J*.29,J*(E?.45:-.51)));M(te,J*(.31+.28*e()),ce*(E?.62:.88),E?k:P)}if(D%3!==1)continue;const de=G.clone().add(we(0,ce*.52,0)),re=.85+J*.94,ke=A*(.22+e()*.61);u(y,[G,de,de.clone().add(we(.24*ke,re*.42,.09)),de.clone().add(we(ke,re,.12))],E=>.12*(1-.78*E),7,5);for(let E=0;E<4;E++){const te=.4+.19*E,ae=E*2.4+T,xe=de.clone().add(we(ke*te+.67*Be(ae),re*te,.64*ie(ae)));u(y,[de.clone().add(we(ke*te*.6,re*te-.36,0)),xe],.055,2,4),_(g,Ft(xe,.71-.093*E,.23,.49,ae,0,6));for(let Le=0;Le<3;Le++){const He=ae+Le*2.1,Ke=xe.clone().add(we(.45*ie(He),-.17+e()*.39,.31*Be(He)));_(g,Ft(Ke,.41,.158,.275,He,0,5))}}}R();const C=new jt;C.name="天衡钟",C.position.set(0,7.12,1.86),o.add(C);const q=Ca(C),O=n("铜绿",9600871,.47,.45,{map:s,bumpMap:s,bumpScale:.14}),U=n("乌铜",7824719,.45,.53,{map:s,bumpMap:s,bumpScale:.055}),B=n("鎏金",14263386,.55,.39,{emissive:3414791,emissiveIntensity:.35}),W=n("浮雕",10058575,.49,.48),Z=i("金缮",new et(3.5,1.15,.1)),w=A=>4.12+2.66*(1-A/10)**1.32-.58*Je((A-8.8)/1.2),j=(A,D,T)=>we(T*ie(A),D,-T*Be(A)),L=(A,D,T=.1)=>j(A,D,w(D)+T);function H(A,D,T,G){q.add(A,new ds(T,G,8,80).rotateX(ze/2).translate(0,D,0))}q.add(U,new fs(6.86,6.97,1.48,72).translate(0,-.28,0)),q.add(O,Jo(108,48,(A,D)=>{const T=zt*A,G=D*10;return L(T,G,.036*ie(T*8)*ie(G*1.5))},!0)),q.add(U,new fs(3.48,3.65,.49,72).translate(0,9.91,0));for(const A of[0,.41,1.41,1.71,2.88,3.11,6.63,6.88,8.13,8.46,9.55,9.93])H(A%1>.35?B:W,A,w(A),A===0?.38:.141);for(let A=0;A<12;A++){const D=zt*A/12;q.trim(U,Ge(18,T=>L(D+ze/12,.5+T*9)),.094,22);for(const T of[1.01,2.26,7.56,9]){q.add(T>4?B:W,Ft(L(D,T,.075),.275,.265,.275,0,0,9));for(const G of[-1,1])q.add(W,Ft(L(D+.145*G,T),.14,.14,.14,0,0,7))}for(const T of[-1,1]){const G=Ge(25,J=>L(D+T*(.066+(.2-.152*J)*Be(9*J+1.85)),4.87+T*(.51+(1.01-.76*J)*ie(9*J+1.85)),.074));q.trim(W,G,J=>.165-.088*J,29,6),q.trim(B,G.map(J=>we(J.x*1.025,J.y,J.z*1.025)),.034,24,4),q.trim(W,[L(D+.21*T,4.86),L(D+.16*T,4.46),L(D+.07*T,4.45),L(D,3.89)],J=>.095*(1-J*.57),9,5)}}for(let A=0;A<4;A++){const D=ze*A/2;q.trim(U,Ge(12,T=>j(D,10.1+2.04*ie(T*ze*.5),3.29*Be(T*ze*.5))),.399,22,10),q.trim(B,Ge(12,T=>j(D,10.15+2.42*ie(T*ze*.5),3.68*Be(T*ze*.5))),.091,22),q.add(W,Ft(j(D,10.68,3.46),.52,.58,.9,-D,.37));for(const T of[-1,1])q.trim(B,[j(D+T*.061,10.91,3.38),j(D+T*.112,11.64,3.04),j(D+T*.22,12.08,2.61)],G=>.182*(1-G))}q.add(B,Ft(we(0,12.35,0),.61,.69,.61));for(const A of[0,1.64,3.18,4.82]){const D=Ge(33,T=>L(A+.073*ie(10*T)+.045*(e()-.5),.39+9.57*T,.205));q.trim(U,D,.162,60),q.trim(Z,D.map(T=>we(T.x*1.021,T.y,T.z*1.021)),T=>.052+.064*ie(T*ze),68);for(const T of[7,15,24]){const G=D[T],J=Math.atan2(G.x,-G.z),ce=T===15?-1:1;q.trim(Z,Ge(9,de=>L(J+ce*de*.35,G.y-de*1.31+.31*ie(10*de),.22)),de=>.076*(1-de),16)}}q.bake();const X=new Io;X.name="钟心",X.position.copy(L(0,4.93,.57)),C.add(X);const Q=new _e(new dn(.67),Z);Q.scale.y=1.65,X.add(Q);const I=[];for(let A=0;A<2;A++){const D=new jt;D.name="双重封印",C.add(D);const T=A?7.54:2.22,G=w(T)+.71;D.position.y=T;const J=i("流火印",new et(2.3,.85,.16)),ce=Ca(D);for(const de of[-1,1])ce.add(J,new ds(G,.043,5,100).rotateX(ze/2).translate(0,de*.32,0));for(let de=0;de<28;de++){const re=de*zt/28;ce.trim(J,[j(re-.052,0,G),j(re,.26,G),j(re+.052,0,G),j(re,-.26,G),j(re-.052,0,G)],.043,8,4)}ce.bake(),I.push({ring:D,m:J})}const oe=new f0(new d0([[-1.5,1.2],[0,2],[1.5,1.2],[1.62,.16],[.9,-1.12],[0,-2],[-.9,-1.12],[-1.62,.16]].map(([A,D])=>new Nt(A,D))),{depth:.26,bevelSegments:2,bevelThickness:.11,bevelSize:.12}),ne=n("甲缘",13999441,.64,.37),se=n("玄甲",2120040,.44,.29,{map:s,emissive:403253}),fe=[],Me=[];for(const A of[-1,1])for(let D=0;D<2;D++)for(let T=0;T<7;T++){const G=-13.4+T*3.46+D*1.32,J=.18+.41*D,[ce,de,re]=gn(G),ke=new Io;ke.position.set(A*(ce+.38)*Be(J),re+(de+.47)*ie(J),G),ke.rotation.set(-J,A*ze/2,-.13*A,"YXZ"),ke.scale.set(.98,1.03,.94),ke.updateMatrix(),Me.push({bind:ke,side:A,j:T,row:D,free:!1,spin:we(),v:we(),loose:new Io})}for(const[A,D]of[[oe,ne],[oe.clone().scale(.86,.87,1).translate(0,0,.12),se],[new dn(.42).scale(.84,1.56,.68).translate(0,0,.49),B]]){const T=new Ha(A,D,Me.length);T.frustumCulled=!1,T.instanceMatrix.setUsage(Eo),T.name="古鲲 · 玄甲",o.add(T),fe.push(T)}const ve=new At,ye=new At,Ae=new At().makeScale(0,0,0);let he=0,qe=0;function Ve(){for(const A of Me)A.free=!1;for(const A of I)A.ring.visible=!0;for(const A of fe)Me.forEach(({bind:D},T)=>A.setMatrixAt(T,D.matrix)),A.instanceMatrix.needsUpdate=!0;he=qe=0,C.rotation.set(0,0,0)}function ee(A){o.updateMatrixWorld(!0),he=A*1.7,I[qe]&&(I[qe++].ring.visible=!1);for(const D of Me){if(D.side!==A||D.free)continue;const T=D.loose;D.free=!0,D.sunk=!1,D.age=0,ye.multiplyMatrices(o.matrixWorld,D.bind.matrix),ye.decompose(T.position,T.quaternion,T.scale),D.v.set(A*(5+e()*13),6+e()*12,12*e()-6).applyQuaternion(o.quaternion),D.spin.set(4*e()-2,A*(2+e()*6),4*e()-2)}}function Y(A,D){if(!(!qe||!o.visible)){o.updateMatrixWorld(!0),ve.copy(o.matrixWorld).invert(),Me.forEach((T,G)=>{if(!T.free||T.sunk)return;const J=T.loose;T.age+=A,T.v.y-=22*A,J.position.addScaledVector(T.v,A),J.rotation.x+=T.spin.x*A,J.rotation.y+=T.spin.y*A,J.rotation.z+=T.spin.z*A,J.updateMatrix(),ye.multiplyMatrices(ve,J.matrix),(J.position.y<.15||T.age>5)&&(T.row||D(J.position.x,J.position.z,2.3),T.sunk=!0,ye.copy(Ae));for(const ce of fe)ce.setMatrixAt(G,ye)});for(const T of fe)T.instanceMatrix.needsUpdate=!0}}Ve();function K(A,D,{expose:T=0,hit:G=0,rage:J=0,speed:ce=.55}={}){r.value+=D*(1.28+ce*.92+J*.6),l.value=.53+.51*ce,$.forEach((de,re)=>{de.rotation.z=(re?1:-1)*(.196*ie(r.value*.75+re*.17)-.023+G*.14),de.rotation.x=.114*Be(r.value*.74)}),he*=ha(-D*1.62),C.rotation.z+=he*D,C.rotation.z*=ha(-D*4.4),C.rotation.x=.048*ie(A*1.28)+G*.13,se.emissive.setRGB(G*.49,.026+G*.14,.045),f.emissive.setRGB(.7*G,.25*G,.06*G),V.color.setRGB(6+3*J,2.4-1.94*J,.16),Z.color.setRGB(3.8+4*T,1.27+1.7*T-.8*J,.12+.28*T),Q.rotation.y=1.41*A,Q.scale.setScalar(.65+.58*T+.14*ie(4.84*A)+.66*G),Q.scale.y*=1.65,I.forEach(({ring:de,m:re},ke)=>{de.rotation.y=(ke?1:-1)*r.value*.27;const E=1+.08*T+.021*ie(A*2);de.scale.set(E,1,E),re.color.setRGB(1.66+1.8*T,.69+.97*T-.58*J,.12+.12*T)})}return{root:o,seal:X,update:K,shatter:ee,resetArmor:Ve,debris:Y}}function Q0(){if(typeof document>"u")return new m0;const o=document.createElement("canvas");o.width=512,o.height=256;const t=o.getContext("2d");let e=512141;const r=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,{sin:l,cos:c}=Math;for(let i=0;i<134;i++){const a=i*2.4,s=Math.sqrt(r()),f=256+c(a)*s*207,v=143+l(a)*s*74+l(.044*f)*13;t.strokeStyle="rgb("+Array(3).fill(Math.floor(62+114*r()+.31*(220-v))).join(",")+")",t.lineWidth=2.7+r()*2.4,t.beginPath();for(let m=0;m<34;m++){const h=r()*4.4-2.2,d=10+r()*35;t.moveTo(f+c(m)*4,v+l(m)*6),t.lineTo(f+d*l(h),v-d*c(h))}t.stroke()}const n=new ba(o);return n.anisotropy=2,n}const J0=`
  float relief=0.;
  float metal=0.;
  float facet=floor(rest.w+.5);
  vec3 q=rest.xyz;
  float h=veins(q*vec3(.7,.19,.67));
  float course=veins(q*vec3(2.45,.59,2.4)+h*1.27);
  float weather=veins(q*vec3(6.,3.9,6.));
  float stoneTint=smoothstep(.32,.9,h+course*.24);
  diffuseColor.rgb*=.64+.25*stoneTint+.24*weather+.22*course;
  if(facet==1.){
    float striation=veins(q*vec3(.085,.52,.104)+h*.44);
    float fissure=1.-smoothstep(.004,.054,abs(course-.44)+weather*.035);
    float moss=veins(q*.18+vec3(12.,19.,.68));
    float outcrop=veins(q*vec3(.34,.072,.41)+striation*.61);
    float grit=veins(q*vec3(14.,8.,14.)+course);
    diffuseColor.rgb*=.31+.58*outcrop+.56*weather+.35*striation-.31*fissure;
    vec3 fern=mix(vec3(.032,.081,.044),vec3(.228,.244,.069),weather);
    diffuseColor.rgb=mix(diffuseColor.rgb,fern,.8*smoothstep(.64,.85,moss*.76+course*.24+grit*.24));
    diffuseColor.rgb*=mix(vec3(.81,.94,1.),vec3(1.37,1.22,.98),stoneTint);
    relief=.059*course+.067*outcrop+.028*weather+.009*grit-.029*fissure;
  }else if(facet==2.){
    float quartz=veins(q*19.);
    float vein=abs(course-.35+.11*quartz);
    float joint=1.-smoothstep(.005,.03,vein);
    diffuseColor.rgb*=(.63+.37*quartz+.4*h-.17*joint);
    relief=.013*quartz-.004*joint;
  }else if(facet==3.||facet==4.){
    // Semicylindrical cover tiles and overlapping pan tiles.
    vec2 r=facet==3.?q.xz:q.zx;
    r*=vec2(2.5,1.92);
    float u=fract(r.x)-.5,v=fract(r.y);
    float crown=1.-smoothstep(.01,.211,abs(u));
    float lip=1.-smoothstep(.01,.15,v);
    float keep=1.-smoothstep(.29,1.04,max(fwidth(r).x,fwidth(r).y));
    vec3 glaze=texture(hallPaint,vec3(r/vec2(4.,6.),${Gi}.0)).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,glaze*(.80+.31*weather),.85);
    diffuseColor.rgb*=mix(1.,.84+.32*crown+.12*lip-.14*smoothstep(.84,1.,v),keep);
    relief=(.038*crown+.011*lip+.003*weather)*keep;
    metal=.076+.13*crown;
  }else if(facet>=5.&&facet<=7.){
    vec3 w=facet==5.?q.yxz:(facet==6.?q.xyz:q.xzy);
    float knots=veins(w*vec3(1.79,.33,1.69));
    float flow=veins(w*vec3(8.,.58,9.)+knots*.72);
    float fibre=.5+.5*sin(7.1*knots+flow*7.+w.x*51.+w.z*47.);
    float polish=smoothstep(.14,.58,flow+.17*weather);
    diffuseColor.rgb*=.58+.34*polish+.27*fibre+.21*knots;
    relief=.0039*fibre+.007*flow;
    metal=.081*polish;
  }else if(facet==8.){
    metal=.76;
    float patina=smoothstep(.61,.9,course*.62+weather*.51);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.122,.09),patina*.52);
    relief=.003*weather;
  }else if(facet==9.){
    vec4 spray=texture2D(needles,rest.xy);
    if(spray.a<.37)discard;
    diffuseColor.rgb*=spray.rgb*(.9+.92*rest.y);
  }else if(facet==10.){
    vec2 screenUv=vec2(q.x+q.z,q.y)*vec2(.38,.217);
    diffuseColor.rgb=texture(hallPaint,vec3(screenUv,${Xi}.0)).rgb*(.84+.16*weather);
  }else if(facet>=12.){
    vec3 inlay=texture(hallPaint,vec3(rest.xy,facet-12.)).rgb;
    diffuseColor.rgb=inlay;
    metal=smoothstep(.3,.8,inlay.r)*smoothstep(.08,.38,inlay.g)*.45;
  }else if(facet==0.){
    float rings=sin(52.*course+2.3*h);
    diffuseColor.rgb*=.8+.27*weather+.085*rings;
  }
`,er=`
  vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
  vec3 rx=cross(py,normal),ry=cross(normal,px);
  float det=dot(px,rx);
  vec3 grad=rx*dFdx(relief)+ry*dFdy(relief);
  normal=normalize(normal-sign(det)*grad/max(abs(det),.0002));
`,tr=`
  if(metal>.0){
    vec3 eye=normalize(vViewPosition);
    float rim=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
    vec3 reflected=reflect(-eye,normal);
    vec3 skyDir=mat3(viewMatrix)*vec3(0.,1.,0.);
    vec3 glintDir=mat3(viewMatrix)*normalize(vec3(-.35,.3,-1.));
    float shine=pow(max(0.,dot(reflected,glintDir)),26.);
    float gloss=smoothstep(.0,.99,dot(reflected,skyDir));
    outgoingLight+=metal*(vec3(.31,.48,.59)*gloss*(.23+.57*rim)+vec3(1.12,.855,.52)*shine+.071*rim);
  }
  if(facet==9.)outgoingLight+=diffuseColor.rgb*.31;
`,N=(o=0,t=0,e=0)=>new me(o,t,e),yt=N(0,1,0),us=N(0,0,1),{abs:ut,max:Vt,min:$t,sin:Xe,cos:ct,PI:or}=Math,Pt=2*or,lt=io.umber,kt=io.cinnabar,Fo=io.jade,ts=io.roof,Ie=io.bronze,De=io.gold,oo=io.stone,Ro=10067610,_a=4345940,la=3613982,ps=io.paper,os=new Map;function Qn(o){return os.has(o)||os.set(o,new et(o)),os.get(o)}function ar(){if(typeof document>"u")return null;const o=Go()?.5:1,t=document.createElement("canvas");t.width=1024*o,t.height=1024*o;const e=t.getContext("2d");if(!e)return null;o!==1&&e.scale(o,o),e.fillStyle="#ffffff",e.fillRect(0,0,1024,1024),e.fillStyle="#061d22",e.fillRect(0,32,1024,992),e.textAlign="center",e.textBaseline="middle",e.font='900 181px "STKaiti","KaiTi","FangSong",serif';const r=["听涛门","镇海阁","望潮","观澜"];for(let c=0;c<4;c++){const n=40+245*c;e.strokeStyle="#edb970",e.lineWidth=6,e.strokeRect(18,n+9,988,217),e.lineWidth=2,e.strokeRect(27,n+17,970,201);for(const i of[-1,1]){const a=512+i*414;e.beginPath(),e.moveTo(a,n+59),e.lineTo(a+31,n+114),e.lineTo(a,n+169),e.lineTo(a-31,n+114),e.closePath(),e.stroke(),e.fillStyle="#bc8643",e.fillRect(a-8,n+107,16,16)}for(let i=0;i<r[c].length;i++){const a=512+(i-(r[c].length-1)/2)*218;e.fillStyle="#694222",e.fillText(r[c][i],a+4,n+124),e.fillStyle="#ffdd8a",e.fillText(r[c][i],a,n+119)}}const l=new ba(t);return l.anisotropy=4,l.colorSpace=y0,l}function sr(o){const t=new Bn({side:Ut,vertexColors:!0,map:ar()}),e=Q0();return t.customProgramCacheKey=()=>"zhaoyuan-ruins-3",t.onBeforeCompile=r=>{r.uniforms.ruinTime=o,r.uniforms.needles={value:e},r.uniforms.hallPaint={value:Ni().paint},r.vertexShader=`varying vec4 rest;attribute vec4 originDetail;varying vec2 heat;attribute vec2 surface;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 rest=originDetail;heat=surface;`),r.fragmentShader=`
      varying vec2 heat; varying vec4 rest;uniform float ruinTime;uniform sampler2D needles;
      uniform highp sampler2DArray hallPaint;
      float materialHash(vec3 a){
        a=fract(a*.1031);a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float veins(vec3 v){
        vec3 a=floor(v),f=fract(v);f=f*f*(3.-2.*f);
        vec3 x=vec3(1,0,0),y=x.yxz,z=x.zyx;
        return mix(mix(mix(materialHash(a),materialHash(a+x),f.x),mix(materialHash(a+y),materialHash(a+x+y),f.x),f.y),
          mix(mix(materialHash(a+z),materialHash(a+z+x),f.x),mix(materialHash(a+z+y),materialHash(a+z+x+y),f.x),f.y),f.z);
      }
`+r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        ${J0}
      `).replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance+=max(0.,heat.y)*diffuseColor.rgb;
        float t=max(0.,ruinTime-heat.x);
        totalEmissiveRadiance+=vec3(4.,1.11,.19)*exp(-t*1.87)*(.53+.63*weather);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+er).replace("#include <opaque_fragment>",tr+`
#include <opaque_fragment>`)},Mi(t)}function ua(o,t,e=1,r=0,l){const c=new In;for(const n of o)for(const i of n)c.expandByPoint(i);if(l===void 0)if(r<0)l=1;else if(t===oo||t===Ro)l=2;else if(t===Ie||t===De)l=8;else if(t===ps)l=10;else if(t===lt||t===kt||t===la){const{x:n,y:i,z:a}=c.getSize(N());l=n>i&&n>a?5:i>a?6:7}else l=11;return{faces:o,col:t,shade:e,kind:r,finish:l,bounds:c,at:c.getCenter(N())}}function ea(o,t,e,r,l){const c=[o.slice().reverse(),t];for(let n=0;n<o.length;n++){const i=(n+1)%o.length;c.push([o[n],o[i],t[i],t[n]])}return ua(c,e,r,l)}function nr(o,t){const e=new Xo;let r=0,l=0;const c=new In;for(const V of o){c.union(V.bounds);for(const _ of V.faces)r+=_.length,l+=3*(_.length-2)}const n=c.getCenter(N()),i=new Float32Array(r*3),a=new Float32Array(r*3),s=new Float32Array(r*2),f=new Float32Array(r*4),v=new Float32Array(r*2),m=r<65536?new Uint16Array(l):new Uint32Array(l);let h=0,d=0;for(const V of o)for(const _ of V.faces){const R=Qn(_.cut!==void 0?V.kind<0?10315329:12880466:V.col),u=h;for(const p of _){i[h*3]=p.x-n.x,i[h*3+1]=p.y-n.y,i[h*3+2]=p.z-n.z,a[h*3]=R.r*V.shade,a[h*3+1]=R.g*V.shade,a[h*3+2]=R.b*V.shade;const x=V.finish===9||V.finish>=12;s[h*2]=x?.5:p.u??.5,s[h*2+1]=x?.991:p.v??.991,f[h*4]=x?p.u:p.x,f[h*4+1]=x?p.v:p.y,f[h*4+2]=p.z,f[h*4+3]=_.cut!==void 0?0:V.finish,v[h*2]=_.cut??-100,v[h*2+1]=V.kind,h>=u+2&&(m[d++]=u,m[d++]=h-1,m[d++]=h),h++}}for(const[V,_,R]of[["position",i,3],["uv",s,2],["color",a,3],["surface",v,2],["originDetail",f,4]])e.setAttribute(V,new Zt(_,R));e.setIndex(new Zt(m,1)),e.computeVertexNormals(),e.computeBoundingSphere();const S=new _e(e,t);return S.receiveShadow=!0,S.position.copy(n),S.updateMatrixWorld(),{mesh:S,bounds:c}}function ir(o,t,e){const r=[[],[]],l=[];function n(i){l.some(a=>a.distanceToSquared(i)<1e-8)||l.push(i)}for(const i of o.faces){const a=[[],[]];for(let s=0;s<i.length;s++){const f=i[s],v=i[(s+1)%i.length],m=t.distanceToPoint(f),h=t.distanceToPoint(v);if(m<=1e-5&&a[0].push(f),m>=-1e-5&&a[1].push(f),ut(m)<=1e-5&&n(f),h>1e-5&&m<-1e-5||m>1e-5&&h<-1e-5){const d=m/(m-h),S=f.clone().lerp(v,d);f.u!==void 0&&(S.u=f.u+(v.u-f.u)*d,S.v=f.v+(v.v-f.v)*d),n(S),a[0].push(S),a[1].push(S)}}for(let s=0;s<2;s++)a[s].length>=3&&(a[s].cut=i.cut,r[s].push(a[s]))}if(l.length>2&&o.faces.length>1){const i=N(),a=t.normal;for(const m of l)i.add(m);i.multiplyScalar(1/l.length);const s=N().crossVectors(a,ut(a.y)>.94?us:yt).normalize(),f=N().crossVectors(a,s),v=m=>Math.atan2(f.dot(m)-f.dot(i),s.dot(m)-s.dot(i));l.sort((m,h)=>v(m)-v(h));for(let m=0;m<2;m++){const h=l.map(d=>d.clone());m&&h.reverse(),h.cut=e,r[m].push(h)}}return r.map(i=>i.length?ua(i,o.col,o.shade,o.kind,o.finish):null)}function rr(){let o=50285;const t=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,e=[];let r=[];function l(u,p){e.push({name:u,zone:p,parts:r}),r=[]}function c(u){const p=o;u(),o=p}function n(u,p,x,b){for(let z=0;z<4;z++){const F=z*2.4+u.x+b*Pt,$=u.clone().add(N(p*.19*ct(F),p*(.16+.093*z),p*.26*Xe(F))),P=N(ct(F),.15*Xe(3*F),Xe(F)).multiplyScalar(p*1.49),k=(z===0?N(-Xe(F),.06,ct(F)):N(.31*Xe(F),.58,-.31*ct(F))).multiplyScalar(p),g=[[0,0],[1,0],[1,1],[0,1]].map(([y,M])=>{const C=$.clone().addScaledVector(P,y*2-1).addScaledVector(k,M*2-1);return C.u=y,C.v=M,C});r.push(ua([g],x,1.05+z*.13,0,9))}}function i(u,p,x,b,z){return[N(u-b,p,x-z),N(u-b,p,x+z),N(u+b,p,x+z),N(u+b,p,x-z)]}function a(u,p,x,b,z,F,$,P=0){r.push(ea(i(u,p-z*.5,x,b*.5,F*.5),i(u,p+z*.5,x,b*.5,F*.5),$,.87+t()*.28,P))}function s(u,p,x,b,z=x,F=6,$=0){const P=p.clone().sub(u).normalize(),k=N().crossVectors(P,ut(P.y)>.93?us:yt).normalize(),g=N().crossVectors(P,k),y=(M,C)=>Array.from({length:F},(q,O)=>M.clone().addScaledVector(k,C*ct(Pt*O/F)).addScaledVector(g,C*Xe(Pt*O/F)));r.push(ea(y(u,x),y(p,z),b,.91+t()*.17,$))}function f(u,p,x,b,z,F){a(u,p,x,b+.38,z+.4,.51,De),c(()=>{for(const P of[-1,1]){a(u,p+P*(z*.5+.24),x,b+.95,.17,.69,lt),a(u,p+P*(z*.5+.16),x+.33,b+.62,.082,.096,Ie);for(const k of[-1,1]){const g=N(u+k*(b*.5+.13),p+P*(z*.5+.05),x+.22);s(g,g.clone().addScaledVector(us,.21),.17,De,.09,8)}}});const $=[N(u-b/2,p-z/2,x+.27),N(u+b/2,p-z/2,x+.27),N(u+b/2,p+z/2,x+.27),N(u-b/2,p+z/2,x+.27)];for(let P=0;P<4;P++)$[P].u=P===0||P===3?.005:.995,$[P].v=1-(39+F*245+(P<2?236:0))/1024;r.push(ua([$],16777215,1.13,.5))}function v(u,p,x,b=1){const z=[];for(let F=0;F<b;F++)z.push([[F,0],[F+1,0],[F+1,1],[F,1]].map(([$,P])=>{const k=$/b,g=x(k,P);return g.u=k*p,g.v=P,g}));for(const F of z)r.push(ua([F],16777215,1,0,12+u))}function m(u,p,x,b,z,F){const $=b-z*.77;function P(k,g,y){const M=k<2?1:-1,C=$+(b-$)*g,q=z*g,O=k%2?C:C*y,U=k%2?-q*y:q;return N(u+M*O,p+F*((1-g)**2+.36*ut(y)**3*g**2),x+M*U)}for(let k=0;k<4;k++){const g=k%2?6:12;for(let q=0;q<g;q++){const O=q*2/g-1,U=(q+1)*2/g-1;for(let B=0;B<4;B++){const W=B/4,Z=(B+1)/4,w=[P(k,W,O),P(k,W,U),P(k,Z,U),P(k,Z,O)],j=w.map(H=>H.clone().addScaledVector(yt,-.43)),L=ea(j,w,ts,.83+t()*.33,0);L.finish=k%2?4:3,r.push(L),s(w[0],w[3],q?.087:.23,q?4489616:Ie,q?.085:.23,4),B===3&&(s(w[2],w[3],.17,De,.17,5),s(j[2],j[3],.29,lt,.29,4))}}const y=P(k,1,1),M=y.clone().sub(P(k,.88,1)).multiplyScalar(.68).add(y).addScaledVector(yt,1.05);s(y,M,.32,De,.04);const C=y.clone().addScaledVector(yt,-1.49);s(y,C,.042,Ie,.044,4),s(C,C.clone().addScaledVector(yt,-.88),.36,15817507,.34,9,.86),c(()=>{const q=Z=>C.clone().addScaledVector(yt,Z);s(q(.16),q(.01),.21,Ie,.41,8),s(q(-.88),q(-1.05),.39,Ie,.18,8),s(q(-1.04),q(-1.32),.065,De,.13),s(q(-1.31),q(-1.94),.086,kt,.151);for(let Z=0;Z<4;Z++){const w=P(k,.61+Z*.097,1),j=w.clone().addScaledVector(yt,.42+.085*Z),L=j.clone().lerp(M,.064).addScaledVector(yt,.16);s(w,j,.26,Ie,.12,5),s(j,L,.17,De,.09,5)}const O=k%2===0,U=k<2?1:-1,B=O?N(0,0,U):N(U,0,0),W=O?42:21;for(let Z=0;Z<W;Z++){const w=(Z+.5)*2/W-1,j=P(k,1,w).addScaledVector(yt,-.17);s(j,j.clone().addScaledVector(B,.23),.155,3766407,.138,7)}if(O)for(let Z=-5;Z<=5;Z++){const w=N(u+Z*b*.156,p-.57,x+z*U*.84);a(w.x,w.y,w.z,.38,.36,z*.39,lt),a(w.x,w.y-.044,w.z+U*z*.19,.28,.21,.22,De)}})}s(N(u-$,p+F,x),N(u+$,p+F,x),.37,Ie,.39,7);for(const k of[-1,1])s(N(u+k*$,p+F,x),N(u+k*($+.68),p+F+1.45,x),.39,De,.08)}function h(u,p,x,b,z,F,$){a(u,p+.35,x,2*b+1.45,.7,2*z+1.5,oo),a(u,p+F*.48,x,2*b,F*.94,2*z,Fo);for(const P of[-1,1]){const k=x+P*(z+.16);for(let g=0;g<6;g++){const y=u-b+b*g/3;a(y+b/6,p+F*.46,k,b/3-.39,F*.53,.21,ps,.28+t()*.34);for(let M=1;M<4;M++)a(y+b*M/12,p+F*.46,k+.17*P,.083,F*.58,.13,lt)}for(let g=0;g<=6;g++){const y=u-b+b*g/3;s(N(y,p,k),N(y,p+F,k),.32,kt,.28,8),a(y,p+F-.62,k,1.39,.62,1.09,Ie),a(y,p+F-.2,k,2.23,.34,1.76,kt)}for(const g of[.13,.26,.67,.76,.93])a(u,p+F*g,k+.16*P,2*b+.5,.19,.21,lt);c(()=>{v(rn,6,(y,M)=>N(u+(2*y-1)*b,p+F*(.76+.14*M),k+P*.25));for(let y=-3;y<=3;y++){const M=u+b*y/3;s(N(M,p+.63,k),N(M,p+.91,k),.395,De,.33,8)}const g=u+P*(b+.15);for(let y=-2;y<=2;y++)s(N(g,p+.44,x+y*z*.5),N(g,p+F,x+y*z*.5),.24,kt,.2),y!==2&&a(g,p+F*.46,x+(y+.5)*z*.5,.13,F*.52,z*.5-.44,ps,.23+.13*t());for(const y of[.18,.68,.79])a(g+P*.03,p+F*y,x,.36,.2,z*2+.54,lt);for(let y=-3;y<=3;y++){const M=u+b*y/3;a(M,p+F-.92,k+P*.28,.92,.24,1.13,3371124),a(M,p+F-.44,k+P*.48,2.01,.31,1.1,Fo);for(const C of[-1,1])s(N(M,p+F-1.36,k+P*.24),N(M+C*.89,p+F-.44,k+P*.93),.123,Ie,.178,4)}a(u,p+F*.26,k+P*.4,b*2+.5,.078,.09,Ie)})}$!==null&&f(u,p+F*.67,x+z+.58,b*.89,F*.4,$)}const d=-145;for(const u of[-1,1]){for(const b of[u*9,u*16])for(const z of[-4.3,4.3]){a(b,5.82,d+z,4.7,1.73,4.5,Ro),a(b,7.21,d+z,3.7,1.12,3.7,oo),s(N(b,7.7,d+z),N(b,21,d+z),1.36,kt,1.07,10);for(const F of[8,9,17.9,19,20])s(N(b,F,d+z),N(b,F+.36,d+z),1.44,Ie,1.44,10);a(b,20.54,d+z,4.5,1.24,3.8,lt),s(N(b,16,d+z),N(b-u*4,21,d+z),.47,lt,.51),c(()=>{const F=$=>N(b,$,d+z);s(F(7.77),F(8.03),1.67,Ro,1.5,12),s(F(8.37),F(8.91),1.411,Fo,1.43,12),a(b,6.51,d+z,4.93,.23,4.79,oo),a(b,6.81,d+z,4.18,.22,4.06,Ro),a(b,19.89,d+z,3.28,.52,3.04,2839124),a(b,20.28,d+z,4.83,.21,4.05,Ie);for(const $ of[-1,1])s(N(b,17.79,d+z),N(b+$*2.37,20.69,d+z),.224,kt,.36,4),s(N(b,18.14,d+z),N(b+$*1.89,20.66,d+z),.108,De,.107,4)})}for(let b=0;b<8;b++)a(u*(17.9+b*1.9),10.55,d,1.85,11,4.5,b%2?kt:lt);for(const b of[6,14,16.3])a(24*u,b,d,16,.69,5.5,Ie);c(()=>{const b=12.5*u;for(const z of[-1,1]){const F=d+z*5.37;s(N(b-2.37,19.65,F),N(b+2.37,19.65,F),.132,De,.132,8),v(z===1?Yi:Ki,1,($,P)=>N(b+($-.5)*4.04*z,9.44+10.21*P-.32*(1-P)*ct($*Pt),F+z*(.13*Xe($*Pt*3)+.36*(1-P))),18)}v(rn,5,(z,F)=>N(u*(17.6+14.2*z),14.42+1.48*F,d+2.29)),a(u*24,16.83,d,16.3,.73,6.15,ts),a(u*24,17.34,d,15.76,.41,4.29,Fo),a(u*24,17.73,d,15.5,.35,2.12,ts);for(let z=0;z<8;z++){const F=u*(17.9+z*1.9);for(const $ of[7.42,12.86,15.12])s(N(F,$,d+2.23),N(F,$,d+2.51),.19,Ie,.107,7)}}),l("山门 · 立柱",0),h(u*40,5,d-2,9,5.5,9,u<0?2:3),m(u*40,14,d-2,12.8,8.9,5.5),l(u<0?"望潮殿":"观澜殿",1);const p=u*24,x=-126;a(p,5.66,x,7,1.5,5,Ro),a(p,6.86,x,5.87,1.02,4,oo),a(p,12.85,x,4.42,11.22,2.46,_a,-1),a(p,18.65,x,5.48,.87,3.14,oo),a(p,19.23,x,4.66,.36,2.84,De);for(const b of[-1.77,1.77])a(p+b,13,x+1.24,.12,9.73,.1,Ie);for(let b=0;b<3;b++){const z=10+b*2.87;for(const F of[-1,1])s(N(p,z+1.02,x+1.27),N(p+F*.83,z,x+1.27),.095,De),s(N(p+F*.83,z,x+1.27),N(p,z-.96,x+1.27),.095,De);a(p,z,x+1.3,.28,.58,.18,De)}l("潮纹石刻",1)}for(const u of[-4.5,4.5]){a(0,21.55,d+u,39,2.31,2.65,lt);for(const p of[20.55,22.5])a(0,p,d+u,39.8,.32,2.97,Ie);for(let p=-18;p<=18;p+=2)a(p,23.1,d+u,1.42,1.19,4.5,kt),c(()=>{const x=Math.sign(u),b=d+u+2.29*x;if(a(p,22.91,b,1.35,.66,.21,Fo),a(p,23.43,b,1.68,.28,.45,4290933),s(N(p,22.92,b),N(p,22.92,b+x*.21),.238,De,.146),ut(p)>=8){a(p,21.52,d+u+x*1.36,1.71,1.23,.15,2377032);for(const z of[-1,1])s(N(p+.78*z,21.51,d+u+x*1.49),N(p,21.98,d+u+x*1.49),.063,Ie,.05,4),s(N(p+.78*z,21.51,d+u+x*1.49),N(p,21.04,d+u+x*1.49),.063,Ie,.05,4)}})}f(0,20.15,d+6.29,13.55,4.58,0);for(let u=-7;u<=7;u++){const p=5.25-ut(u)*.31;a(u*.88,18.9-p*.5,d+4.52,.86,p,.42,u%2===0?kt:lt),a(u*.88,18.9-p,d+4.52,.88,.19,.57,Ie)}for(const u of[-1,1])for(let p=0;p<2;p++)s(N(u*(2.55+p*2),19,d+5),N(u*(2.55+p*2),14.3+p*.7,d+5),.094,De);s(N(0,15.91,d+4.7),N(0,15.91,d+5.17),2.37,Ie,2.31,12),s(N(0,15.91,d+5.18),N(0,15.91,d+5.49),2.03,Fo,1.9,12);for(let u=0;u<8;u++){const p=Pt*u/8,x=(b,z)=>N(b*ct(z),15.91+b*Xe(z),d+5.55);s(x(.67,p),x(1.59,p+.21),.11,De,.069,5,.23),s(x(1.59,p+.21),x(1.66,p+.55),.095,De,.069,5,.23)}s(N(0,15.91,d+5.56),N(0,15.91,d+5.81),.64,4766640,.34,8,1.12),m(0,24,d,22.4,8.7,5.7),l("听涛门",0),h(0,26.6,d,12.5,4.51,6.61,null),m(0,33,d,16.36,7.39,5.7),l("门楼",0);const S=20,V=[[1,48],[28,39],[54,32],[72,25],[80,21]].map(([u,p],x)=>Array.from({length:S},(b,z)=>{const F=Pt*z/S,$=p*(.92+.08*Xe(F*5)+t()*.15);return N(ct(F)*$,x===4?u:u+t()*4-2,Xe(F)*$-325)}));for(let u=0;u<V.length-1;u++){const p=V[u],x=V[u+1];for(let b=0;b<S;b++){const z=(b+1)%S;r.push(ea([N(0,p[0].y,-325),p[b],p[z]],[N(0,x[0].y,-325),x[b],x[z]],_a,.79+t()*.52,-1))}l("孤峰 · 玄岩",2)}for(let u=0;u<36;u++){const p=Pt*u/36,x=31+t()*11,b=25+t()*49,z=ct(p),F=Xe(p);if(s(N(z*x,2,-325+F*x),N(z*(x-11),b,-325+F*(x-11)),4+t()*8,t()>.5?6317668:4479068,1+t()*3,7,-1),u%3===1){const $=N(z*(x-11),b,-325+F*(x-11)),P=$.clone().add(N(2.7,5.5,.5));s($,P,.39,la,.16);for(let k=0;k<4;k++){const g=N(z*(x-11)+ct(k*4)*2.3+1.7,b+3.8+k,-325+F*(x-11)+Xe(k*4)*1.6);n(g,2.9,4548155,t())}}u%9===8&&l("石脊",2)}function _(u,p,x,b,z){const F=N(u,p-.88,x),$=F.clone().add(N(b*z*.67,b*.45,0)),P=F.clone().add(N(b*z,b,b*.12));s(F,$,b*.061,la,b*.04,5),s($,P,b*.045,la,b*.022,5);for(let k=0;k<5;k++){const g=$.clone().lerp(P,k/5),y=k*2.37+u,M=g.clone().add(N(ct(y)*b*.35,b*t()*.14,Xe(y)*b*.27));s(g,M,.17,la,.07,4);for(let C=0;C<3;C++){const q=M.clone().add(N(ct(y+C*2.4)*b*.13,t()*b*.06,Xe(y+C*2.4)*b*.16)),O=b*(.135+.049*t()+.05*t());n(q,O,t()>.5?4808753:2705204,t())}}}function R(u,p,x,b,z,F,$){const P=t()*Pt,k=t()>.4?7569799:5464170;let g;for(let y=0;y<7;y++){const M=y/6,C=u+z*M+b*.12*Xe(6*M+P),q=p+F*M,O=b*(.26+.86*(1-M)**.6)*(.88+t()*.22),U=Array.from({length:9},(B,W)=>{const Z=W*Pt/9,w=O*(1+.18*ct(3*Z+P)+.18*Xe(5*Z+P)+t()*.14);return N(C+w*ct(Z),2+(x-2)*M+(t()-.5)*$t(b*.38,3.3),q+w*Xe(Z))});y&&r.push(ea(g,U,k,.8+t()*.46,-1)),g=U}$&&_(u+z+b*.12*Xe(6+P),x-.37,p+F,5+t()*6,(u<0?-1:1)*(.38+.45*t()))}for(const[u,p,x,b,z]of[[-39,3,68,14,1],[-42,11,54,11,-5],[-30,22,62,11,-4],[-33,26,44,13,-3],[-23,29,58,9,-1],[-18,33,36,9,-3],[13,34,42,8,3],[24,29,54,11,2],[31,24,36,11,6],[36,7,62,14,4],[41,9,48,11,4],[42,-8,41,8,4],[-32,-24,69,11,3],[24,-22,77,10,6]]){R(u,p-325,x,b,z,-2,!0);for(let F=0;F<3;F++){const $=(t()-.5)*b*1.73;R(u+$,p-325+b*.65,x*(.5+.48*t()),b*(.19+.27*t()),z+$*.4,-2.6,F===2)}r.length>221&&l("孤峰 · 问松",2)}for(let u=0;u<12;u++){const p=u*Pt/12,x=ct(p)*22,b=Xe(p)*21;R(x,b-325,72+t()*6,6.5,ct(p)*3,Xe(p)*3,u%2===0)}l("云根",2),a(0,80.25,-325,35,1.12,25,oo),c(()=>{a(0,80.97,-325,35.19,.37,25.17,Ro);for(const u of[-1,1]){a(u*16.82,82.35,-325,.21,.19,24.32,kt),a(u*16.82,81.69,-325,.14,.16,24.32,lt);for(let p=-5;p<=5;p++){const x=u*16.82,b=-325+p*2.37;a(x,81.72,b,.29,1.93,.29,lt),s(N(x,82.64,b),N(x,82.94,b),.22,De,.046)}for(const p of[81.72,82.33])a(u*10.29,p,-313.15,13.13,.16,.16,kt);for(let p=0;p<7;p++){const x=u*(3.91+p*2.15),b=-313.15;a(x,81.72,b,.29,1.93,.29,lt),s(N(x,82.64,b),N(x,82.94,b),.22,De,.046)}}for(let u=0;u<5;u++)a(0,80.81-.24*u,-312.22+.64*u,7.7+.27*u,.38,1.08,oo)}),h(0,80.8,-325,14.5,9,10.4,1),m(0,91,-325,20,13.8,6.38),l("镇海阁",2),h(0,94,-325,9,5.8,6.5,null),m(0,100.4,-325,13.3,9,6.9),s(N(0,107,-325),N(0,112.6,-325),.65,De,.06,8);for(let u=0;u<4;u++){const p=107.42+u*.98,x=1.37-u*.26;s(N(0,p,-325),N(0,p+.32,-325),x,Ie,x*.74,10),s(N(0,p+.32,-325),N(0,p+.71,-325),x*.75,De,x*.28,10)}return l("镇海阁 · 重檐",2),e}function lr(o,{impact:t=()=>{},burst:e=()=>{},height:r=(l,c)=>c<-400?-1:5}={}){var Z;const l=new jt,c={value:0},n=sr(c),i=(Z=o.userData.weather)==null?void 0:Z.snowPack;i==null||i.coat(n,!0),o.add(l);const a=(w,j,L)=>{const H={...nr(w,n),zone:j,name:L,parts:w};return l.add(H.mesh),H.mesh.name=L,i==null||i.roof(H.mesh),H.mesh.castShadow=j!==2||L.includes("镇海阁"),H},s=rr().map(w=>a(w.parts,w.zone,w.name)),f=new Set(s),v=[],m=s.filter(w=>w.zone===0).reduce((w,j)=>w+j.parts.length,0);let h=!1,d=!1,S=0,V=0;const _=216,R=[],u=new Ha(new v0(1,0),new Bn,_);u.setColorAt(0,new et(7231808)),u.count=0,u.frustumCulled=!1,l.add(u);const p=new Io,x=(w,j,L,H)=>{for(let X=0;X<L;X++){R.length>=_&&R.shift();const Q=N(Math.random()-.5,Math.random()-.23,Math.random()-.5).normalize(),I=(.24+Math.random()*.71)*H;R.push({p:w.clone().addScaledVector(Q,H),v:Q.multiplyScalar(4+Math.random()*17).addScaledVector(yt,5),c:Qn(j),size:I,age:0,spin:Math.random()*9+2})}};function b(w,j=!1){f.delete(w),w.mesh.visible=!1,s.includes(w)||(l.remove(w.mesh),j||w.mesh.geometry.dispose())}function z(w,j,L,H=!1){if(!w.length)return;if(j.zone===0&&(S+=w.length),v.length>=38){const se=v.shift();b(se)}const X=a(w,j.zone,"崩落"),Q=j.zone===2,I=X.mesh.position.clone(),oe=X.bounds.getSize(N()),ne=N((Math.random()-.5)*10,3+Math.random()*3,Q&&H?-44:Math.random()*12-9);H||ne.addScaledVector(L,17+Math.random()*10),v.push({...X,age:0,center:I,v:ne,axis:L.clone(),angular:N(.38+Math.random()*.67,(Math.random()-.5)*.6,(Math.random()-.5)*1.5),r:Vt(.27,$t(7,oe.y*.42)),major:H,landed:!1})}function F(){for(const w of f)s.includes(w)||b(w);for(const w of v)b(w);f.clear(),v.length=R.length=u.count=0;for(const w of s)f.add(w),w.mesh.visible=!0;S=V=0,h=d=!1}const $=new g0;function P(w){$.ray.copy(w);let j=null;for(const L of f){if(!w.intersectsBox(L.bounds))continue;const H=$.intersectObject(L.mesh,!1)[0];H&&(!j||j.dist>H.distance)&&(j={o:L,point:H.point,dist:H.distance})}return j}function k(w){var j;return((j=P(w))==null?void 0:j.point)??null}function g(w,j,L,H,X=!1){w=w.clone().normalize(),w.normal.y<0&&w.negate();let Q=!1,I=!1;const oe=L===2,ne=(oe?86:L===0?34:21)*Vt(.9,H);for(const se of Array.from(f)){if(se.zone===2!==oe||se.bounds.distanceToPoint(j)>ne)continue;const fe=se.bounds.intersectsPlane(w),Me=se.zone===L&&w.distanceToPoint(se.mesh.position)>0&&w.normal.y>.5;if(!fe&&!Me&&!X)continue;const ve=[],ye=[];for(const he of se.parts){if(!oe&&he.bounds.distanceToPoint(j)>ne){ve.push(he);continue}if(!he.bounds.intersectsPlane(w))(w.distanceToPoint(he.at)>0?ye:ve).push(he);else{const[qe,Ve]=ir(he,w,c.value);qe&&ve.push(qe),Ve&&ye.push(Ve)}}if(ye.length===0&&!X)continue;if(se.zone===0&&se.name==="听涛门"&&ut(j.x)<19&&(I=!0,w.distanceToPoint(N(0,20,-140))>0)){const he=[];for(let qe=ve.length-1;qe>=0;qe--){const Ve=ve[qe].bounds;Ve.max.y<21&&Ve.min.x>-7.5&&Ve.max.x<7.5&&he.push(...ve.splice(qe,1))}z(he,se,N(0,-.7,.24))}if(Q=!0,b(se),ve.length)if(X){const he=a(ve,se.zone,"峰基");v.length>=38&&b(v.shift()),v.push({...he,sink:!0,age:0,base:he.mesh.position.y,travel:he.bounds.max.y+4})}else f.add(a(ve,se.zone,se.name));z(ye,se,w.normal,!0);const Ae=Vt(1,Math.floor(ye.length/7));for(let he=0;he<ye.length;he+=Ae)x(ye[he].at,ye[he].col,3,oe?1.55:.61)}return Q?(V++,(I||S>m*.43)&&(h=!0),oe&&j.y<=83&&(d=!0),x(j,De,17,.68),e(j.clone(),oe?3:2),j):null}function y(w,j,L=1){let H=P(j);if(ut(j.direction.z)>.001){const X=(-145-j.origin.z)/j.direction.z,Q=j.at(X,N());if(X>0&&Math.abs(Q.x)<9&&Q.y>4&&Q.y<22&&(!H||H.dist>X+12)){const I=[...f].find(oe=>oe.zone===0&&oe.bounds.intersectsPlane(w));I&&(H={point:Q,o:I})}}return H?g(w,H.point,H.o.zone,L):null}function M(w,j){let L=!1;const H=new Set([...f].filter(I=>I.bounds.distanceToPoint(w)<=j)),X=[...H].some(I=>I.zone===2),Q=[...H].some(I=>I.zone===0&&I.name!=="山门 · 立柱");for(const I of Array.from(f)){if(!H.has(I)&&!(X&&I.zone===2)&&!(Q&&I.zone===0))continue;const oe=I.zone===2,ne=Array.from({length:oe?2:6},()=>[]);for(const se of I.parts){const fe=Math.floor((.5+Math.atan2(se.at.z-w.z,se.at.x-w.x)/(2*Math.PI))*ne.length)%ne.length;ne[fe].push(se)}b(I);for(const se of ne)if(se.length){const fe=se[0].at,Me=N(fe.x-w.x,0,fe.z-w.z).normalize();Me.y=.37+Math.random()*.65,z(se,I,Me),x(fe,se[0].col,8,oe?1.65:.78)}oe&&(d=!0),I.zone===0&&I.name==="听涛门"&&(h=!0),L=!0}return L&&(V++,S>m*.43&&(h=!0),e(w.clone(),3)),L}function C(w,j=9){let L=null,H=j>120?64:j>32?20:5;for(const ne of f)if(!(ne.bounds.distanceToPoint(w)>H))for(const se of ne.parts){const fe=se.bounds.distanceToPoint(w);fe<H&&(H=fe,L=ne)}if(!L)return null;const X=L.zone===2;if(j>=145){const ne=X?Vt(18,$t(51,w.y)):Vt(7,$t(15,w.y)),se=N(w.x,ne,w.z);return g(new x0(yt,-ne),se,L.zone,2.1,X)}const Q=j>32,I=Q?12*Math.sqrt(j/72):2.22;let oe=0;for(const ne of Array.from(f)){if(ne.zone===2!==X||ne.bounds.distanceToPoint(w)>I)continue;const se=[],fe=[];for(const ve of ne.parts){if(ve.bounds.distanceToPoint(w)>I){se.push(ve);continue}if(X&&ve.kind<0&&!Q){se.push(ve);continue}fe.push(ve)}if(!fe.length)continue;b(ne),oe+=fe.length,se.length&&f.add(a(se,ne.zone,ne.name));const Me=$t(Q?4:1,fe.length);for(let ve=0;ve<Me;ve++){const ye=fe.filter((he,qe)=>qe%Me===ve),Ae=ye[0].at.clone().sub(w).normalize();z(ye,ne,Ae)}}if(x(w,X?_a:lt,Q?40:9,Q?1.13:.56),e(w.clone(),Q?2.2:.8),Q&&L.zone===0&&ut(w.x)<10&&w.y>=10&&w.y<31){for(const ne of Array.from(f))ne.zone!==0||!["听涛门","门楼"].includes(ne.name)||(b(ne),z(ne.parts,ne,yt,!0));h=!0}return S>m*.43&&(h=!0),oe||X?w:null}function q(w){const j=N();for(const L of f)if(!(L.bounds.distanceToPoint(w)>2.4))for(const H of L.parts){const X=H.bounds;if(j.copy(w),j.y+=.96,X.distanceToPoint(j)>1.08)continue;if(w.y>X.max.y-.74){w.y=X.max.y+.08;continue}if(w.y+2.04<X.min.y)continue;const Q=ut(w.x-X.min.x)<ut(w.x-X.max.x)?X.min.x-.69-w.x:X.max.x+.69-w.x,I=ut(w.z-X.min.z)<ut(w.z-X.max.z)?X.min.z-.69-w.z:X.max.z+.69-w.z;ut(Q)<ut(I)?w.x+=Q:w.z+=I}return w}function O(w,j){var H,X;c.value+=w;let L=0;for(let Q=v.length-1;Q>=0;Q--){const I=v[Q],oe=I.mesh.position;if(I.age+=w,I.sink){const se=$t(1,Vt(0,(I.age-.37)/1.55));oe.y=I.base-I.travel*se*se,se===1&&(b(I),v.splice(Q,1));continue}const ne=I.major?.52:.03;if(I.age<ne){const se=1-(1-I.age/ne)**3;oe.copy(I.center).addScaledVector(I.axis,se*(I.zone===2?4.7:2.24)),oe.y+=se*1.14;continue}if(I.landed)oe.y-=w*3.7,I.mesh.scale.setScalar(Vt(.001,$t(1,(I.end-I.age)*.95)));else{I.v.y-=24*w,oe.addScaledVector(I.v,w),I.mesh.rotation.x+=I.angular.x*w,I.mesh.rotation.z+=I.angular.z*w,I.mesh.rotation.y+=I.angular.y*w;const se=r(oe.x,oe.z);if(oe.y<Vt(se,0)+I.r&&I.v.y<0){I.landed=!0,I.end=I.age+1.9;const fe=N(oe.x,Vt(0,se),oe.z);se<0&&t(oe.x,oe.z,I.major?$t(9,2.5+I.r):1),L++<3&&(e(fe,I.major?2:.72),(X=(H=o.userData).onDebris)==null||X.call(H,fe,se<0?"sea":I.zone===2?"rock":"gate")),x(fe,I.zone===2?_a:lt,I.major?21:8,I.major?1.36:.54)}}I.age>(I.end??9)&&(b(I),v.splice(Q,1))}for(let Q=R.length-1;Q>=0;Q--){const I=R[Q];if(I.age+=w,I.v.y-=22*w,I.p.addScaledVector(I.v,w),I.age>3.8){R.splice(Q,1);continue}const oe=r(I.p.x,I.p.z);if(I.p.y<=Vt(oe,0)&&I.v.y<0){if(oe<0){I.size>1.19&&I.spin>9&&L++<1&&t(I.p.x,I.p.z,.48),R.splice(Q,1);continue}I.p.y=oe+.03,I.v.y*=-.31,I.v.x*=.68,I.v.z*=.68}}u.count=R.length;for(let Q=0;Q<R.length;Q++){const I=R[Q],oe=I.size*$t(1,(3.8-I.age)*1.38);p.position.copy(I.p),p.scale.set(oe,oe*.52,oe*.73),p.rotation.set(I.spin*I.age,I.spin,I.spin*.61*I.age),p.updateMatrix(),u.setMatrixAt(Q,p.matrix),u.setColorAt(Q,I.c)}R.length&&(u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0)}function U(){return{gateDown:h,peakDown:d,cuts:V,damage:$t(1,S/m),fragments:R.length,falling:v.length}}function B(w,j){for(const L of f){const H=Si(w,L.bounds);if(H<=j||H>w.front)continue;const X=N(w.x+H*w.dx,0,w.z+H*w.dz);L.bounds.clampPoint(X,X),M(X,45)}}function W(w,j,L){for(const H of f){if(H.bounds.distanceToPoint(w)>j)continue;H.mesh.updateWorldMatrix(!0,!1);const X=H.zone===2&&!H.name.includes("镇海阁")?"rocks":"buildings";L(X,H.mesh.position,H.bounds.getSize(N()).length()).bind(H.mesh,H.mesh.matrixWorld,null,!s.includes(H)),H.zone===0&&(S+=H.parts.length),H.zone===2&&(d=!0),b(H,!0)}S>m*.43&&(h=!0)}return{update:O,reset:F,aim:k,cut:y,hit:C,blast:M,collide:q,state:U,cleave:B,harvest:W}}function cr(){const t=new Uint8Array(1048576);let e=3249513;for(let l=0;l<t.length;l++)e=Math.imul(e,1664525)+1013904223>>>0,t[l]=e>>>24;const r=new wa(t,64,64,64);return r.format=b0,r.minFilter=r.magFilter=Jt,r.wrapS=r.wrapT=r.wrapR=ro,r.needsUpdate=!0,r}const Jn=`
  uniform vec4 pulse; // time from impact, stage (0 = lotus), opacity, wet
  uniform vec4 form;  // horizontal and vertical reach, opening, cooling
  uniform vec4 tips[4]; // contact x,z, leading edge height, nozzle radius
  const float TAU=6.283185307;
  float sat(float x){return clamp(x,0.,1.);}
  vec2 ray(float a){return vec2(cos(a),sin(a));}
  // Curved petal centre lines in normalised radial and vertical coordinates.
  vec2 lotusBow(float u,float inner){
    float bend=4.*u*(1.-u);
    vec2 low=vec2(u+.063*bend,.63*u-.097*bend);
    vec2 high=vec2(.461*u-.029*bend,u+.021*bend);
    return mix(low,high,inner);
  }
  float twist(float u,float inner){
    return .33*inner+.177*u*u+.124*form.z+.072*pulse.x;
  }
  vec2 plumeAxis(vec4 tip,float u){
    float swing=sin(6.3*u+tip.x*13.-pulse.x*3.83);
    return tip.xy+vec2(tip.x*.68*u+.024*swing,.051*swing-.041*u)*u;
  }
  float pressureLip(float a){
    return 1.+.069*sin(a*5.+form.z*1.3)+.029*cos(a*11.+.65*pulse.x);
  }
`,fr=`
  uniform vec3 bounds;
  varying vec3 exitPoint;
  varying float exitDepth;
  void main(){
    exitPoint=position*bounds;
    exitPoint.y-=.04;
    vec4 view=modelViewMatrix*vec4(exitPoint,1.);
    exitDepth=-view.z;
    gl_Position=projectionMatrix*view;
  }
`,dr=`
  precision highp sampler3D;
  uniform sampler3D cells;
  uniform vec3 bounds,observer;
  uniform vec2 clipZ;
  varying vec3 exitPoint;
  varying float exitDepth;
  ${Jn}
  vec4 eddy(vec3 v){return textureLod(cells,(v+.5)/64.,0.);}
  // The field returns a distance, a local thickness, the heat at the source
  // and a highlight on the crest. Skip the noise lookups in empty space.
  vec4 blossom(vec3 p,float r){
    vec2 ry=vec2(r/form.x,p.y/form.y-.235*form.w);
    float a=atan(p.z,p.x+.00001);
    float outer=sat(dot(ry,vec2(.628,.59)));
    float inner=sat(dot(ry,vec2(.358,.835)));
    // Fold only azimuth, leaving gaps between the nine outer and six inset
    // petals. The rim of each one curves upward as the crown unfurls.
    float low=abs(fract((a-twist(outer,0.))*(9./TAU)+.5)-.5)*(TAU/9.);
    float high=abs(fract((a-twist(inner,1.))*(6./TAU)+.5)-.5)*(TAU/6.);
    float lobe=4.*outer*(1.-outer);
    float cup=4.*inner*(1.-inner);
    vec2 sl=ry-lotusBow(outer,0.);
    vec2 sh=ry-lotusBow(inner,1.);
    float first=length(vec3(sl,low*ry.x*.79))-(.027+.145*lobe);
    float second=length(vec3(sh,high*ry.x*.90))-(.028+.119*cup);
    float stem=length(vec2(ry.x*1.21,(ry.y-.312)*.422))-.119;
    float spacing=min(first,second);
    float d=min(spacing,stem);
    float tip=first<second?outer:inner;
    return vec4(d*form.x,.156*form.x,.72-.36*tip+.49*step(stem,spacing),tip);
  }
  vec4 pillars(vec3 p){
    vec4 best=vec4(8.,.1,0.,0.);
    for(int j=0;j<4;j++){
      if(float(j)>=pulse.y)break;
      vec4 tip=tips[j];
      if(tip.z<.001)continue;
      float u=sat(p.y/tip.z);
      vec2 offset=p.xz-plumeAxis(tip,u);
      float width=tip.w*(.86+.28*u+.29*cos(8.*u)-.73*smoothstep(.78,1.,u));
      float d=length(vec3(offset,max(0.,p.y-tip.z)*.69))-width;
      if(d<best.x)best=vec4(d,tip.w,1.-.78*u,u);
    }
    return best;
  }
  vec4 shockFront(vec3 p){
    float a=atan(p.z,p.x+.00001);
    float front=pressureLip(a);
    float r=length(p.xz*vec2(1.1,.84))/form.x;
    float y=p.y/form.y;
    // Fast, compressed radial wall. Open a hole behind the leading edge to
    // expose the finger marks; only scattered curls remain above the rim.
    float crest=.50+.19*cos(13.*a+form.z*3.)+.067*sin(21.*a-pulse.x*7.);
    float rolled=length(vec2(r-.836*front,(y-crest)*.43))-.14;
    float heel=length(vec2(r-.641*front,y*.659))-.267;
    float disk=max(r-.72,y*.611-.24+.98*form.z);
    float d=min(min(heel,rolled),disk);
    return vec4(d*form.x,.185*form.x,.44+.49*r,1.-abs(r-.87));
  }

  void main(){
    vec3 dv=exitPoint-observer;
    float farSide=length(dv);
    vec3 dir=dv/max(.000001,farSide);
    vec3 lo=vec3(-bounds.x,-.04,-bounds.z),hi=lo+vec3(bounds.x*2.,bounds.y,bounds.z*2.);
    vec3 inv=1./(dir+vec3(.00000023));
    vec3 tin=(lo-observer)*inv,tout=(hi-observer)*inv;
    vec3 a=min(tin,tout),b=max(tin,tout);
    float entry=max(max(a.x,a.y),max(a.z,0.)),endT=min(min(b.x,b.y),b.z);
    if(endT<=entry)discard;
    float t=pulse.x,age=form.w,wet=pulse.w,alive=pulse.z;
    bool flower=pulse.y<.5, palm=pulse.y>4.5;
    float h=max(.0016,(endT-entry)/(wet>.5?24.:36.));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float u=entry+(.19+.62*grain)*h;
    float alpha=0.,front=-1.;
    vec3 color=vec3(0.);
    vec3 soot=flower?vec3(.006,.021,.069):vec3(.041,.022,.016);
    vec3 smoke=flower?vec3(.156,.487,.553):vec3(.532,.376,.232);
    vec3 hue=flower?vec3(.006,.179,1.59):vec3(1.38,.189,.012);
    vec3 blaze=flower?vec3(.014,1.74,1.38):vec3(3.052,1.095,.063);
    vec3 white=flower?vec3(1.12,3.87,4.22):vec3(3.77,2.94,1.048);
    float energy=1.-smoothstep(.05,.874,age);
    float speed=palm?.19:flower?.167:.47;
    float compression=palm?min(1.,form.y/form.x*1.76):1.;
    for(int i=0;i<38;i++){
      if(u>=endT||alpha>.982)break;
      vec3 p=observer+dir*u;
      float r=length(p.xz);
      vec4 volume;
      if(flower)volume=blossom(p,r);
      else if(palm)volume=shockFront(p);
      else volume=pillars(p);
      float radius=volume.y;
      if(volume.x>.59*radius){
        u+=max(h,(volume.x-.39*radius)*.45*compression);
        continue;
      }
      // Advect the texture through each form instead of scaling a still puff.
      vec2 normal=p.xz/max(.004,r);
      float up=p.y/max(.025,form.y);
      vec3 stream=vec3(p.xz,p.y-speed*t);
      if(flower){
        stream.xy-=normal*form.x*(.23*form.z+.177*up);
        stream.xy+=vec2(-p.z,p.x)*(.29*up-.16*t);
      }else if(palm){
        stream.xy-=normal*form.x*(.697+.116*up);
        stream.z+=.076*sin(10.*r-4.*t);
      }else{
        stream.xy+=vec2(.046*up,.022*t);
      }
      vec3 q=stream*(1.53/max(.058,radius));
      vec4 f=eddy(q);
      vec4 m=eddy(q.yzx*2.53+(f.xyz-.5)*1.41+vec3(.29*t,.21*t,4.));
      vec4 s=eddy(q.zxy*6.42+(m.xyz-.5)*1.93-vec3(.84*t,.57*t,.1*t));
      float billow=.63*f.x+.261*m.x+.109*s.x;
      float breakup=(billow-.5)*(1.04+.34*age)+(s.y-.5)*.157;
      float body=-volume.x/radius+breakup;
      float density=smoothstep(-.08,.42,body)*smoothstep(-.039,.016,p.y);
      density*=sat(1.05-.53*age+.28*(f.y-.5));
      if(density>.002){
        float facing=sat(.17+.62*up+.24*normal.y);
        float diffuse=sat(.276+.34*facing+.73*(f.z-.45)+.61*(m.z-.45));
        float pores=smoothstep(.14,.76,billow);
        vec3 vapor=mix(soot,smoke,diffuse*diffuse*(.56+.61*pores));
        float veins=1.-smoothstep(.006,.054,abs(.332*f.w+.44*m.w+.228*s.w-.529));
        float tongues=smoothstep(.41,.81,.47*f.y+.31*m.y+.22*s.y);
        float burn=sat(.23+.56*volume.z+.14*body+.91*tongues-.59*pores)*energy;
        float lace=veins*sat(.14+.87*burn+.38*volume.w)*energy;
        vec3 fire=mix(hue,blaze,smoothstep(.25,.87,burn+.12*volume.w));
        fire=mix(fire,white,smoothstep(.74,1.,burn+.31*lace));
        vec3 c=vapor+fire*(burn*1.21+lace*.85)+hue*.16*energy;
        // Salt spray stays translucent and cold. Let the ocean's own
        // occluding wave fronts and ballistic jets take over the silhouette.
        vec3 steam=mix(vec3(.26,.46,.62),vec3(1.49,1.82,1.89),diffuse)+fire*.107*burn;
        c=mix(c,steam,wet);
        float w=1.-exp(-density*h*mix(2.96,1.43,wet)/radius);
        if(front<0.&&w>.026)front=u;
        color+=(1.-alpha)*w*c;
        alpha+=(1.-alpha)*w;
      }
      u+=h;
    }
    if(alpha*alive<.012)discard;
    // Scale the view-space exit depth by distance travelled along the same
    // ray. This remains exact after rotation and non-uniform vertical scale.
    float depth=max(clipZ.x,exitDepth*max(entry,front)/max(.000001,farSide));
    #ifdef USE_REVERSED_DEPTH_BUFFER
      gl_FragDepth=clipZ.x/(clipZ.y-clipZ.x)*(clipZ.y/depth-1.);
    #else
      gl_FragDepth=clipZ.y/(clipZ.y-clipZ.x)*(1.-clipZ.x/depth);
    #endif
    gl_FragColor=vec4(color/max(alpha,.001),alpha*alive);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function hr(o){const t=new pt(1,1,1,20),e=new lo;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv);const r=[];let l=33776;const c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<186;a++)r.push(a,c(),c(),c());e.setAttribute("key",new no(new Float32Array(r),4)),e.instanceCount=r.length/4;const n=new Ze({uniforms:o,transparent:!0,side:Ut,depthWrite:!1,blending:Co,vertexShader:`
      ${Jn}
      attribute vec4 key;
      varying vec3 trail;
      vec3 spine(float u, float spark) {
        float age=pulse.x, i=key.x, n=key.y, m=key.z;
        float a=i*2.39996+.26*m;
        float s=mix(u,sat(age*(.83+.37*n)-.33*m-.116*(1.-u)),spark);
        if(pulse.y<.5) {
          // Each of the fifteen plumes sheds glowing threads along both edges.
          float slot=mod(i,15.);
          float inner=step(9.,slot);
          vec2 ry=lotusBow(s,inner);
          float flare=sin(3.14159*s);
          a=TAU*mod(slot,9.)/mix(9.,6.,inner)+twist(s,inner);
          a+=sign(m-.5)*(.139+.26*inner)*flare+.088*(n-.5);
          float r=form.x*ry.x*(.91+.19*n)+spark*s*.16;
          float y=form.y*(ry.y+.224*form.w+(.19*m-.085)*flare);
          y+=spark*(.29*m*s-.311*s*s*s);
          return vec3(ray(a)*r,y).xzy;
        }
        if(pulse.y>4.5){
          float reach=form.x*pressureLip(a);
          float r=reach*(.54+.43*s+.16*(m-.5));
          float y=form.y*((.34+.54*n)*sin(3.14159*s)+.087*m);
          a+=.12*s*s;
          return vec3(ray(a)*r/vec2(1.1,.84),y).xzy;
        }
        int j=int(mod(i,pulse.y));
        vec4 tip=tips[j];
        float width=tip.w*(.62+.63*m+.32*s);
        vec2 xz=plumeAxis(tip,s)+width*ray(a+s*2.81+age*1.73);
        float y=tip.z*s*(.68+.56*n);
        xz+=spark*s*s*.146*ray(a);
        return vec3(xz,y).xzy;
      }
      void main(){
        float t=pulse.x,n=key.y,m=key.z;
        float u=uv.y;
        float spark=step(.5,mod(floor(key.x/15.),2.));
        float w=mix(.0017+.0034*n,.00083+.0011*n,spark);
        float strength=smoothstep(.047,.19,t)*(1.-smoothstep(.12+.34*n,.92+.08*m,form.w));
        float taper=mix(.14+.86*sin(3.14159*u),.17+.83*u,spark);
        trail=vec3(uv.x*2.-1.,u,strength*pulse.z*taper*(.63+.36*sin(6.*t+key.w*6.28+u*5.)));
        vec4 p=modelViewMatrix*vec4(spine(u,spark),1.);
        vec4 q=modelViewMatrix*vec4(spine(u+.008,spark),1.);
        vec2 delta=q.xy-p.xy;
        vec2 tangent=vec2(-delta.y,delta.x)/max(.000001,length(delta));
        p.xy+=tangent*trail.x*w*taper*length(modelViewMatrix[0].xyz)*strength;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      uniform vec4 pulse;
      varying vec3 trail;
      void main(){
        float x=abs(trail.x);
        float edge=1.-smoothstep(.01,.19,x)+.21*(1.-smoothstep(.03,1.,x));
        float f=sin(3.14159*trail.y);
        float cold=1.-step(.5,pulse.y);
        vec3 dye=mix(vec3(1.8,.39,.036),vec3(.016,.941,1.55),cold);
        vec3 spark=mix(vec3(2.71,1.63,.343),vec3(.549,2.29,2.43),cold);
        gl_FragColor=vec4(mix(dye,spark,f*f),max(0.,trail.z*f*edge));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});n.forceSinglePass=!0;const i=new _e(e,n);return i.frustumCulled=!1,i.name="燎原 · 焰丝",i.renderOrder=1,i}function ur(o,t){const e=new Oe,r=new Oe,l=new me,c=new Nt,n=new me,i=new At,a=new me(0,1,0),s=Array.from({length:4},()=>new Oe),f=new w0(2,1,2).translate(0,.5,0),v={observer:n,bounds:l,form:e,pulse:r,clipZ:c,tips:s,cells:cr()},m=new Ze({uniforms:Object.fromEntries(Object.entries(v).map(([_,R])=>[_,{value:R}])),vertexShader:fr,fragmentShader:dr,side:Zn,transparent:!0,depthTest:!0,depthWrite:!0}),h=new _e(f,m);h.name="燎原 · 翻云",h.visible=!1,h.frustumCulled=!1,h.renderOrder=-3;const d=hr(m.uniforms);h.add(d),o.add(h);function S(){h.visible=!1}function V(_){if(!_||_.age<=0||_.age>=3.4)return S();const{age:R,stage:u=0,distance:p,point:x,dim:b=1,right:z,toward:F,water:$=!1}=_,P=u===0,k=u===5,g=P?3.16:k?1.26:1.21+.29*u,y=$?Math.min(g,1.32):g,M=b*(1-st(.49*y,y,R))*($?.41:P?.59:1);if(M<.01)return S();const C=st(.046,P?.77:k?.45:.51,R),q=st(.115*y,.91*y,R),O=1-Math.exp(-9.15*R);r.set(R,u,M,$?1:0),h.visible=!0,h.position.copy(x);const U=P?Vn(_):k?p:_.size;if(h.scale.set(U,U*($?.52:1),U),h.quaternion.setFromRotationMatrix(i.makeBasis(z,a,F)),m.depthWrite=!$&&!P,P){const B=(.065+.274*O+.288*C+.076*q)*($?.782:1),W=.067+.378*O+.168*C+.086*q;e.set(B,W,C,q),l.set(1.19*B,.056+W*(1.195+.245*q),1.19*B),d.geometry.instanceCount=180}else if(k){h.position.addScaledVector(F,-.16*p);const B=.13+.55*O+.251*C+.16*q,W=.036+.187*O-.097*q;e.set(B,W,C,q),l.set(B*1.14,.064+W*1.39,B*1.5),d.geometry.instanceCount=144}else{let B=0,W=.1;const Z=ya(u);for(let w=0;w<u;w++){const j=Z[w],L=Math.max(0,R-(1-j.h)*.419),H=1-Math.exp(-L*(5.95-.581*u)),X=(.452+.171*u)*H*(.52+.48*j.h)+.087*q,Q=j.w*(.046+.045*H+.026*q);s[w].set(j.x,j.z+.047,X,Q),B=Math.max(B,X),W=Math.max(W,Math.abs(j.x)*1.68+.024+1.84*Q)}if(B<.002)return S();e.set(W,B,C,q),l.set(W,.066+B+.187,.312),d.geometry.instanceCount=42*u}d.visible=!$&&q<.97,c.set(t.near,t.far),n.subVectors(t.position,h.position),n.set(n.dot(z),n.y,n.dot(F)).divide(h.scale)}return{draw:V,clear:S,cells:v.cells}}const{max:ms,min:Wa,PI:pr,cos:Ba,sin:Uo}=Math,$s=pr*2,ca=(o=0,t=0,e=0)=>new me(o,t,e),vs=o=>ms(0,Wa(1,o)),Gt=o=>vs(o)**2*(3-2*vs(o)),ei=o=>Gt((o-.68)/.16),ti=.10072;function oi(o,t){const e=vs((o-.5)/.5),r=e*e*(1.47-.47*e)*(t<.8?1.64:5.5);return 2.91*o+1.63*Gt((o-.45)/.16)+$s*r}const yn=`
 uniform float age,phase,clock,dim,spread,form,charge;
 const float tau=6.2831853;
 float sat(float f){return clamp(f,0.,1.);}
 float hash(vec2 p){
  vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);
 }
 float field(vec2 p){
  vec2 i=floor(p),s=fract(p); s=s*s*(3.-2.*s);
  return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
 }
 float fb(vec2 p){
  return .528*field(p)+.283*field(p*2.061+5.2)+.133*field(p*4.15-3.53)+.056*field(p*8.511);
 }
 vec3 fire(float k){
   return mix(vec3(.018,1.21,.564),vec3(.077,.64,1.72),smoothstep(.21,.8,k));
 }
 float gild(float angle){
   return smoothstep(.58,.68,phase)*(1.-smoothstep(.0,.24,age))*pow(max(0.,cos(angle)),8.);
 }
`,mr=`
 ${Po}
 uniform sampler2D depthMap;uniform vec2 pix;
 void depthClip(){if(behindSurface(texture2D(depthMap,gl_FragCoord.xy*pix).r,.00000034))discard;}
`;function Mo(o,t,e){const r=new pt(1,1,o,t),l=new lo;return l.setIndex(r.index),l.setAttribute("position",r.attributes.position),l.setAttribute("uv",r.attributes.uv),l.setAttribute("key",new no(new Float32Array(e),4)),l.instanceCount=e.length/4,l}const ai=`
 attribute vec4 key;
 vec3 petal(float x,float u){
   float layer=key.y,id=key.z;
   float b=smoothstep(.01+.15*layer,.94,spread);
   float a=key.x+.057*sin(2.*clock+id*42.)*u+.121*sin(3.14159*u)+.026*x*(1.-u);
   float curve=sin(3.14159265*u);
   float width=pow(max(.0,curve),.72+.34*u)*(.119-.045*layer)*(.83+.31*u);
   float len=(.467-.201*layer)*(.95+.05*id);
   float pitch=mix(1.17+.27*layer,.005+.81*layer,b);
   float r=.033+u*len*cos(pitch)+(.079-.033*layer)*curve-.051*x*x*curve;
   float y=-.073+.049*layer+u*len*sin(pitch)+(.141-.032*layer)*u*u*u;
   y+=width*(.54*x*x+.19*abs(x))-.039*curve*b+.022*id*u;
   float w=x*width;
   vec3 p=vec3(cos(a)*r-sin(a)*w,y,sin(a)*r+cos(a)*w);
   p*=form;
   float dt=max(0.,age-id*.089);
   float burst=smoothstep(.0,.86,dt);
   float spin=dt*(5.+id*16.);
   vec3 pivot=vec3(.22*cos(a),.08,.22*sin(a));
   if(dt>.0){
     p-=pivot;
     p.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xy;
     p.yz=mat2(cos(spin*.57),sin(spin*.57),-sin(spin*.57),cos(spin*.57))*p.yz;
     p=pivot+p*(1.-burst);
     vec3 impulse=vec3(cos(a),.38+id*1.25,sin(a));
     p+=impulse*dt*(1.11+1.38*id)-vec3(0.,dt*dt*2.15,0.);
   }
   return p;
 }
`,vr=ai+`
 varying vec3 viewPoint;
 varying vec4 data;
 varying float gold;
 void main(){
   float x=uv.x*2.-1.;
   vec4 p=modelViewMatrix*vec4(petal(x,uv.y),1.);
   viewPoint=p.xyz;data=vec4(x,uv.y,key.y,key.z);
   gold=gild(key.x);
   gl_Position=projectionMatrix*p;
 }
`,gr=`
 varying vec3 viewPoint;
 varying vec4 data;
 varying float gold;
 void main(){
  float x=min(1.,abs(data.x)),u=sat(data.y),layer=data.z,id=data.w;
  vec2 st=vec2(2.*data.x+11.*id,3.4*u-.81*clock);
  float f=fb(st+vec2(.61*fb(st.yx*1.12),0.));
  if(age>.24 && (age-.24)*1.77>f*.54+.58*u)discard;
  vec3 n=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
  vec3 v=normalize(-viewPoint);
  float fres=1.-sat(abs(dot(n,v)));
  float caustic=pow(sat(dot(n,normalize(v+vec3(-.71,.41,.35)))),27.);
  float glint=pow(sat(abs(dot(n,normalize(v+vec3(.43,.65,.27))))),56.);
  float edge=max(exp(-40.*(1.-x)),exp(-37.*(1.-u)));
  float spine=exp(-71.*x)+.56*exp(-82.*abs(x-.021));
  float rib=pow(sat(cos(22.*x+u*2.4+f*1.46)),21.)*.47;
  float silk=pow(sat(cos(81.*x-f*6.42+u*7.25)),13.);
  float streams=exp(-34.*abs(f-.542));
  float pigment=smoothstep(.11,.94,layer+.18*sin(id*22.)+.16*sin(3.7*u+f));
  vec3 jade=vec3(.006,.769,.318);
  vec3 azure=vec3(.017,.481,1.06);
  vec3 pearl=vec3(.96,1.89,2.23);
  vec3 c=mix(jade,azure,pigment);
  c=mix(c,vec3(1.94,.58,.041),gold);
  c=mix(c,vec3(.099,.45,.94),.19*silk);
  vec3 vein=mix(c,pearl,.21+.38*smoothstep(.49,.94,u));
  vec3 color=c*(.043+.27*f+.57*f*f+.13*silk+.126*rib);
  color*=.66+.58*u+.19*id;
  color+=c*(.32*streams+.51*spine+.91*fres*fres);
  color+=pearl*pow(1.-u,3.)*(.25+layer*.52);
  color+=vein*(edge*1.62+.31*spine+.35*rib);
  color+=vec3(1.32,1.98,2.21)*(caustic*.67+.68*glint+.122*spine);
  float pulse=exp(-99.*abs(f-.46))*(.16+.92*charge);
  color+=vec3(.42,.86,.85)*pulse;
  gl_FragColor=vec4(color*dim*(1.+.38*charge),1.);
 }
`;function xr(o,t){const{fxScene:e,depth:r,pix:l}=o.userData.lightTrails,c={depthMap:{value:r},pix:{value:l}};for(const R of["clock","age","phase","dim","spread","form","charge"])c[R]={value:0};const n=[],i=(R,u,p,x=!1)=>{const b=new Ze({uniforms:c,side:Ut,forceSinglePass:!0,depthTest:!x,depthWrite:!x,transparent:x,blending:x?Co:Hn,vertexShader:yn+u,fragmentShader:yn+(x?mr:"")+p}),z=new _e(R,b);return z.visible=!1,z.frustumCulled=!1,n.push(z),(x?e:o).add(z),z},a=[];for(let R=0;R<5;R++){const u=[12,10,9,8,6][R];for(let p=0;p<u;p++)a.push($s*(p+.47*R)/u,R/4,.5+.49*Uo(471*p+53.21*R),p)}const s=i(Mo(16,24,a),vr,gr);s.name="佛怒火莲 · 莲身";const f=yr(i,c,a),v=new At,m=ca(),h=ca(),d=ca(),S=ca();function V(){for(const R of n)R.visible=!1}function _(R){const{center:u,toward:p,size:x,phase:b,age:z=0,time:F,dim:$=1}=R;if(!u||x<.001||z>3.6){V();return}const P=Gt((b-.16)/.172),k=Gt((b-.22)/.226)-Gt((b-.47)/.11)*.75+Gt((b-Ra)/.21)*.75,g=Gt((b-.462)/.092)*(1-Gt((b-.566)/.09));c.clock.value=F,c.age.value=z,c.phase.value=b,c.dim.value=$,c.spread.value=k,c.form.value=P,c.charge.value=g,S.subVectors(t.position,u).normalize();const y=Gt((b-.46)/.19),M=ms(.08,Wa(1.5,.46-Math.asin(ms(-1,Wa(1,S.y))))),C=ei(b),q=M*(1-y)+.72*(1-C)*y;d.copy(S),d.y=0,d.lengthSq()<1e-4&&d.copy(p),d.normalize().lerp(p,y).normalize(),m.set(d.z,0,-d.x),h.copy(d).multiplyScalar(Uo(q)),h.y=Ba(q),d.multiplyScalar(Ba(q)),d.y=-Uo(q),v.makeBasis(m,h,d);const O=oi(b,$)+(1-Math.exp(-z*12))*2*$;for(const U of n)U.position.copy(u),U.position.y+=ti*C*x,U.quaternion.setFromRotationMatrix(v),U.rotateY(O),U.scale.setScalar(x),U.visible=!0;s.visible=P>.005&&z<.91,f(R,O)}return{update:_,hide:V}}function yr(o,t,e){const r=o(new va(1,40,28),`
    varying vec3 p,v,n;
    void main(){
     p=position;
     float scale=max(.0,1.-smoothstep(.0,.29,age));
     float angle=atan(p.z,p.x);
     vec3 local=p*vec3(.077,.089,.077)*(.963+.044*sin(9.*angle+clock*2.));
     local.y+=.126;
     vec4 a=modelViewMatrix*vec4(local*scale*(.46+.54*form),1.);
     v=-a.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*a;
    }
 `,`
   varying vec3 p,v,n;
   void main(){
    float f=fb(p.xz*4.+p.y*2.-clock*.49);
    float b=pow(sat(abs(dot(normalize(n),normalize(v)))),1.24);
    float stripe=exp(-42.*abs(f-.59));
    vec3 c=vec3(.028,.62,.9)*(.24+.64*f+stripe)+vec3(2.63,3.92,3.43)*(b+.21*charge);
    gl_FragColor=vec4(c*dim,1.);
   }
 `),l=[];for(let f=0;f<57;f++)l.push(f*2.399963,f%7/7,.5+.5*Uo(f*3.91),f);const c=o(Mo(5,17,l),`
    attribute vec4 key;varying vec2 v;
    void main(){
      float u=uv.y,a=key.x+.24*u;
      float tip=exp(-530.*(u-.92)*(u-.92));
      float r=.042+(.059+.038*key.y)*u*u;
      float w=(.0019+.0063*tip)*(uv.x*2.-1.);
      float height=.037+(.128+.067*key.z)*u;
      vec3 p=vec3(r*cos(a)-w*sin(a),height,r*sin(a)+w*cos(a));
      v=vec2(tip,key.y);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*form*(1.-smoothstep(0.,.26,age)),1.);
    }`,`
    varying vec2 v;
    void main(){gl_FragColor=vec4((vec3(.28,1.13,.91)+vec3(2.,2.33,2.61)*v.x)*dim,1.);}
 `),n=[];for(let f=0;f<2;f++)for(let v=0;v<9;v++)n.push(f,v/9,.5+.5*Ba(v*49.2),v);const i=o(Mo(2,54,n),`
   attribute vec4 key; varying vec4 v;varying float heat;
   vec3 curve(float u){
     float k=key.y;
     float spin=(1.-smoothstep(.052,.275,phase));
     float orbit=.133+.263*spin+.218*spread;
     float a=key.x*3.14159265+phase*13.+clock*1.13-u*(3.97+1.38*spin)+k*.52;
     float r=orbit*(1.+.37*u)+.091*sin(u*6.+key.y)*spin+.093*k;
     r*=.47+.53*spin+.39*u;
     float y=.058+sin(a+clock*.55)*(.129+.07*spin)+u*u*.185+.056*cos(k*5.+u*4.);
     return vec3(cos(a)*r,y,sin(a)*r);
   }
   void main(){
     float u=uv.y;
     vec3 a=curve(u),b=curve(u+.003);
     vec4 p=modelViewMatrix*vec4(a,1.);
     vec3 tangent=mat3(modelViewMatrix)*(b-a);
     vec3 side=normalize(cross(tangent,p.xyz)+vec3(.0000001));
     float k=key.y;
     float width=key.w<.1?.184:key.w<1.1?.062:.006+.027*key.z;
     float grow=.62+.38*smoothstep(.0,.078,phase);
     p.xyz+=side*length(modelMatrix[0].xyz)*(uv.x*2.-1.)*width*(1.-u*.76)*grow;
     gl_Position=projectionMatrix*p;
     v=vec4(uv.x*2.-1.,u,key.x,key.y);
     heat=(1.-smoothstep(.195,.348,phase)+.27*charge)*dim;
   }`,`
   varying vec4 v;varying float heat;
   void main(){
     depthClip();
     float x=abs(v.x);
     vec2 q=vec2(v.x*1.69+11.*v.w,v.y*5.7-clock*3.3);
     float f=fb(q+fb(q*1.1));
     float l=1.-smoothstep(.0,1.,v.y);
     float density=exp(-4.15*x)*(.25+1.44*f*f);
     float noise=smoothstep(.019,.32,f-.32*x-.27*v.y);
     vec3 rgb=fire(v.z)*(.22+1.31*f)*density*1.51;
     rgb+=vec3(.6,1.42,1.6)*pow(max(.0,density),3.)*l;
     float gain=v.w<.02?1.:.32;
     float cap=smoothstep(.0,.066,v.y);
     gl_FragColor=vec4(rgb*gain*heat*l*noise*cap*(1.-smoothstep(.8,1.,x)),1.);
   }`,!0),a=o(Mo(5,12,e),ai+`
   varying vec4 data;
   varying float gold;
   void main(){
     float h=uv.y,x=uv.x*2.-1.;
     vec3 p=petal(.0,.942);
     float a=key.x;
     float k=key.z;
     float heat=.44+.53*k+.15*sin(clock*5.28+key.x);
     float w=.052+.032*k;
     float rise=(.144+.136*k)*heat*h;
     vec2 outwards=vec2(cos(a),sin(a));
     p.xz+=outwards*(rise*.68+.026*h*sin(7.*h+clock*3.+k*33.));
     p.y+=rise-.019;
     p.xz+=vec2(-outwards.y,outwards.x)*(.04*h*cos(4.*h-key.y-clock*4.7));
     // Tongues lean opposite the petal velocity, flaring out at the rim.
     float curl=h*(.35+.51*k)*smoothstep(.55,.7,phase)*(1.-smoothstep(.0,.22,age));
     p.xz=mat2(cos(curl),sin(curl),-sin(curl),cos(curl))*p.xz;
     gold=gild(a);
     vec4 q=modelViewMatrix*vec4(p,1.);
     q.x+=x*length(modelMatrix[0].xyz)*w*(1.-.51*h);
     data=vec4(x,h,k,key.y);
     gl_Position=projectionMatrix*q;
   }`,`
   varying vec4 data;
   varying float gold;
   void main(){
     depthClip();
     float h=sat(data.y);
     vec2 q=vec2(1.73*data.x+13.*data.z,h*3.07-clock*3.21);
     float f=fb(q+fb(q+1.));
     float x=abs(data.x+.57*h*(f-.5)+.19*h*sin(clock*3.+h*7.+data.z*18.));
     float density=1.-smoothstep(.0,.94,x+h*(.91-.42*f));
     float flame=smoothstep(.11,.42,f-.19*x-.34*h)*density;
     vec3 col=mix(vec3(.005,1.19,.376),vec3(.031,.82,1.58),data.w);
     col=mix(col,vec3(1.96,.71,.072),gold);
     col*=flame*(1.08+.17*charge);
     col+=vec3(.64,1.15,1.22)*pow(flame,3.);
     float life=1.-smoothstep(.08,.61,age);
     gl_FragColor=vec4(col*dim*life*form*smoothstep(.0,.12,h),1.);
   }`,!0),s=wr(o,t);return(f,v)=>{const{phase:m,age:h=0}=f;i.visible=(m<.348||t.charge.value>.001)&&h===0,r.visible=h<.29,c.visible=h<.26&&t.form.value>.012,a.visible=h<.61&&t.form.value>.12,s(f,v)}}function wr(o,t){const e=[];for(let v=0;v<292;v++){const m=(v+.5)/292;e.push(v*2.399963,m,.5+.5*Uo(v*72.862),.5+.5*Uo(v*7.143))}const r=o(Mo(1,1,e),`
   attribute vec4 key;varying vec2 v;varying vec3 tint;
   void main(){
    float f=fract(key.y+clock*(.23+.14*key.w));
    float death=smoothstep(.42,2.11,age);
    float a=key.x+f*1.72;
    float r=(.12+.41*key.z+.24*f)*(1.+death*3.);
    float h=(f-.31)*(.44+.23*key.w);
    float flash=pow(sat(.5+.5*sin(11.7*clock+31.*key.y)),4.);
    vec3 p=vec3(cos(a)*r,h,sin(a)*r);
    p+=age*vec3(cos(key.x),.44+key.w,sin(key.x))*(.19+key.w*.51);
    vec4 o=modelViewMatrix*vec4(p,1.);
    v=uv*2.-1.;
    float size=(.0023+.0044*key.z+.012*flash*key.y)*length(modelMatrix[0].xyz);
    o.xy+=v*size;
    gl_Position=projectionMatrix*o;
    tint=mix(fire(key.w),vec3(.78,1.4,1.46),.29)*(.38+1.58*flash)*sin(f*3.14159)*dim*(1.-death);
   }`,`
   varying vec2 v;varying vec3 tint;
   void main(){
    depthClip();
    float d=length(v);
    float glow=exp(-12.*d*d)+.28*exp(-3.*d);
    float star=.63*exp(-30.*min(abs(v.x),abs(v.y)));
    gl_FragColor=vec4(tint*(glow+star)*(1.-smoothstep(.58,1.,d)),1.);
   }`,!0),l=[];for(let v=0;v<2;v++)for(let m=0;m<12;m++)l.push(v,$s*m/12,m/12,.5+.5*Ba(m*31.4+v*5.54));const c=o(Mo(3,14,l),`
    attribute vec4 key;varying vec4 v;
    void main(){
      float h=uv.y;
      float spin=1.-smoothstep(.052,.275,phase);
      float a=key.x*3.14159265+phase*13.+clock*1.13;
      float b=key.y+clock*2.+h*2.63;
      float r=(.133+.263*spin)*(.47+.53*spin);
      float y=.058+sin(a+clock*.55)*(.129+.07*spin);
      vec3 p=vec3(cos(a)*r,y,sin(a)*r);
      float sway=h*(.33+.42*key.z)*(1.+.38*cos(5.*h+clock+key.y));
      vec3 q=vec3(.046*cos(b),.036*sin(b),.054*sin(b+key.y*.54));
      q.y+=h*(.16+.18*key.w)+h*h*.073*sin(2.14*clock+key.y+3.71*h);
      q.xz+=vec2(sin(a-.49*h),-cos(a-.49*h))*sway*.43;
      p+=q;
      vec4 o=modelViewMatrix*vec4(p,1.);
      o.x+=(uv.x*2.-1.)*(.081-.056*h)*length(modelMatrix[0].xyz);
      v=vec4(uv.x*2.-1.,h,key.x,key.y);
      gl_Position=projectionMatrix*o;
    }`,`
    varying vec4 v;
    void main(){
      depthClip();
      float h=sat(v.y);
      vec2 q=vec2(v.x*1.7+v.w,h*3.15-clock*3.4);
      float f=fb(q+.91*fb(q));
      float x=abs(v.x+.31*h*sin(h*6.+v.w+clock*4.)+.54*h*(f-.51));
      float flame=(1.-smoothstep(.03,.93,x+.46*h))*smoothstep(.12,.59,f-.24*h);
      float fade=(1.-smoothstep(.123,.291,phase))*dim;
      float tip=smoothstep(0.,.14,h)*(1.-smoothstep(.64,1.,h));
      vec3 c=fire(v.z)*flame*.662+vec3(.163,.56,.45)*pow(flame,3.);
      gl_FragColor=vec4(c*fade*tip,1.);
    }`,!0),n=Array.from({length:25},()=>new Oe);t.trace={value:n};const i=[];for(let v=0;v<2;v++)for(let m=0;m<6;m++){const h=m<2?0:(m%2?-1:1)*(m-1);i.push(v,h,[.196,.051,.019,.014,.009,.012][m],m)}const a=o(Mo(1,96,i),`
   attribute vec4 key;uniform vec4 trace[25];varying vec4 v;varying float veil;
   vec3 at(float u){
     float k=sat(u)*24.;
     int i=min(23,int(floor(k)));
     vec4 trail=mix(trace[i],trace[i+1],k-float(i));
     float s=smoothstep(0.,.12,u);
     float drift=s*key.y;
     float a=trail.w+key.x*3.14159265+.089*drift+.027*drift*sin(u*24.-4.*clock);
     float r=(.304+.165*spread+.102*s+.038*drift)*(1.-.38*u);
     vec3 p=trail.xyz+vec3(r*cos(a),.077+.25*(1.-spread),-r*sin(a));
     return (modelViewMatrix*vec4(p,1.)).xyz;
   }
   void main(){
    float u=uv.y;
    vec3 p=at(u);
    vec3 tangent=at(u+.003)-at(u-.003);
    vec3 side=normalize(cross(p,tangent)+vec3(.0000001));
    float size=length(modelMatrix[0].xyz);
    p+=side*(2.*uv.x-1.)*size*key.z*(1.-u*.74);
    // Seen down the throw axis, the nearest coils pass across the petals.
    // Keep a soft window on the blossom using the view ray's miss distance.
    float rim=length(cross(normalize(p),modelViewMatrix[3].xyz))/size;
    veil=.045+.81*smoothstep(.22,.52,rim);
    v=vec4(2.*uv.x-1.,u,key.x,key.w);
    gl_Position=projectionMatrix*vec4(p,1.);
   }`,`
    varying vec4 v;varying float veil;
    void main(){
      depthClip();
      float u=sat(v.y);
      float core=max(.0,1.-abs(v.x));
      float f=field(vec2(u*21.-clock*9.,2.*v.x+71.*v.w));
      float alpha=smoothstep(${Ra},.635,phase)*(1.-smoothstep(.0,.22,age))*dim;
      alpha*=veil*(1.-.27*smoothstep(.86,.988,phase));
      float fade=1.-smoothstep(.17,1.,u+age*3.);
      vec3 tint=mix(vec3(2.8,.74,.071),vec3(.026,1.54,2.11),v.z);
      float w=v.w<.5?.41:v.w<1.5?1.1:.76;
      vec3 c=tint*core*core*(.37+1.45*f*f);
      c+=vec3(1.,1.2,1.1)*pow(core,6.)*smoothstep(.21,.89,f);
      gl_FragColor=vec4(c*alpha*fade*w,1.);
    }`,!0);a.name="佛怒火莲 · 双焰螺旋";const s=new Ho,f=ca();return(v,m)=>{const{phase:h,age:d=0,size:S,dim:V=1}=v;if(r.visible=d<2.11,c.visible=h<.291&&d===0,a.visible=h>Ra&&d<.22&&!!v.source,!a.visible)return;const _=Wa(.174,h-Ra);s.copy(a.quaternion).invert();for(let R=0;R<n.length;R++){const u=h-R*_/(n.length-1);Qi(v,u,f),f.y+=ti*ei(u)*Ji(v.distance,u),f.sub(a.position).applyQuaternion(s).divideScalar(S),n[R].set(f.x,f.y,f.z,oi(u,V)-m)}}}const br=`
  uniform float age, power, lift;
  attribute vec4 seed;
  varying vec4 coord;
  varying vec3 eye;
  void main(){
    float x=uv.x*2.-1., u=uv.y;
    float layer=seed.y, id=seed.z;
    float t=max(0.,age-.128*layer-.052*id);
    float jet=1.-exp(-8.4*t);
    float spread=1.-exp(-4.16*max(0.,t-.061));
    float curl=sin(3.141593*u);
    float radius=1.-.68*layer;
    float height=.245+.52*layer;
    float width=pow(max(0.,curl),.57+.16*u)*seed.w;
    float yaw=seed.x+.14*curl+.079*u*layer+power*(.61*spread+.134*t);
    float heat=sin(19.*u-6.*t+id*53.+x*4.);
    float r=.035+radius*(u+.068*curl)-.055*x*x*curl;
    r*=.33*jet+.67*spread;
    float y=lift-.031*curl+(.29+.13*layer)*width*x*x;
    y+=height*(u-.083*curl+.046*id*u)+.15*(1.-spread)*u+.054*u*u*u*(1.-layer);
    y+=.035*u*u*power*(sin(6.*t+seed.x*23.)+.53*heat*curl);
    y*=jet;
    float w=x*width*jet*(.34+.66*spread);
    float drift=smoothstep(1.36+id*.47,3.27,t);
    y+=drift*(.18+.3*id);
    w*=1.-.87*drift;
    vec3 p=vec3(r*cos(yaw)-w*sin(yaw),y,r*sin(yaw)+w*cos(yaw));
    coord=vec4(x,u,layer,id);
    vec4 view=modelViewMatrix*vec4(p,1.);
    eye=view.xyz;
    gl_Position=projectionMatrix*view;
  }
`,kr=`
  precision highp sampler3D;
  uniform sampler3D cells;
  uniform float age, power;
  varying vec4 coord;
  varying vec3 eye;
  void main(){
    // MSAA can interpolate outside the narrowest triangles at a petal tip.
    // Clamp before taking an exponential so a subpixel rim never blows out.
    float x=min(1.,abs(coord.x)), u=clamp(coord.y,0.,1.), layer=coord.z, id=coord.w;
    // Advect the eddies of the explosion through the petal fibres.
    vec3 uvw=vec3(6.*coord.x,3.*u-2.3*age,38.*id+.63*age);
    vec3 n=textureLod(cells,uvw/64.,0.).xyz;
    vec3 m=textureLod(cells,(uvw*2.93+2.14*n)/64.,0.).xyz;
    float f=.64*n.x+.36*m.x;
    float burnout=smoothstep(1.32,3.26,age);
    float fuel=.21+.53*f+.16*m.z+.11*(1.-u)-1.12*burnout;
    if(fuel<0.)discard;
    float edge=1.-x;
    float mid=exp(-39.*x);
    float silk=cos(43.*coord.x+7.*f-3.*u);
    float veins=pow(max(0.,silk),13.);
    float flame=exp(-29.*abs(f-.493));
    vec3 normal=normalize(cross(dFdx(eye),dFdy(eye)));
    float sheen=pow(max(0.,1.-abs(dot(normal,normalize(eye)))),3.);
    vec3 azure=vec3(.018,.061,.45), jade=vec3(.008,.79,.67);
    vec3 shell=mix(azure,jade,smoothstep(.21,1.19,.83*f+.49*layer+.14*u));
    shell*=.25+.96*f*f+.11*silk+.25*mid+.27*veins+.67*flame+.48*sheen;
    vec3 gold=vec3(2.98,.97,.13);
    vec3 rim=mix(vec3(.19,1.98,2.65),gold,smoothstep(.19,.68,layer+.39*f));
    vec3 c=shell+rim*(.18*mid+1.5*exp(-37.*edge)+.55*exp(-143.*abs(edge-.098)));
    c+=gold*(.33*exp(-43.*abs(x-.032))+.12*veins*flame+exp(-27.*fuel));
    c+=mix(vec3(.91,1.59,1.18),gold,layer)*pow(u,6.)*(.11+.49*f);
    gl_FragColor=vec4(c*power,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,zr=`
  uniform float age, power, lift;
  attribute vec4 seed;
  varying vec4 trail;
  varying float torch;
  vec3 stem(float u,float t){
    float id=seed.y, k=seed.z;
    float a=seed.x, h=0., r=0.;
    if(seed.w<.5){
      float s=1.-exp(-5.*t);
      r=(.034+(.055+.18*id)*u*u)*s;
      h=(lift+(.73+.23*k-.106*id)*u)*s;
      a+=power*(.75*s+.44*t+.36*sin(4.*u))+.18*u;
    }else if(seed.w<1.5){
      float s=max(0.,t-.12*(1.-u));
      r=.09+(.32+1.16*k)*(1.-exp(-1.9*s));
      h=lift+(.93+1.17*id)*s-.94*s*s;
      a+=.41*power*s;
    }else{
      float s=1.-exp(-6.4*t);
      float bend=sin(5.*u-7.6*t+seed.x);
      r=(.028+u*(.08+.16*id)+.031*bend)*s;
      h=(lift+.203+u*(.649+.22*k+.078*bend))*s;
      a+=power*(1.83*t+.76*u)+.241*bend;
    }
    return vec3(cos(a)*r,h,sin(a)*r);
  }
  void main(){
    torch=step(1.5,seed.w);
    float u=uv.y, spark=seed.w-2.*torch;
    float t=max(0.,age-mix(.068*seed.y,.64*seed.z,spark));
    float tip=exp(-pow(abs(u-.951)*19.,2.));
    float alpha=smoothstep(0.,.162,t)*
        (1.-smoothstep(mix(1.07,.45,spark),mix(2.31,1.67,spark),t));
    float width=mix(.006+.013*tip,.003+.006*u*u,spark);
    if(torch>.5){
      width=(.044+.018*sin(17.*u-11.*t+seed.x))*sin(3.14159*u);
      alpha*=.65+.33*sin(seed.x+age*8.-4.*u);
    }
    vec4 p=modelViewMatrix*vec4(stem(u,t),1.);
    vec4 q=modelViewMatrix*vec4(stem(u+.009,t),1.);
    vec2 v=q.xy-p.xy;
    float x=uv.x*2.-1.;
    p.xy+=vec2(-v.y,v.x)/max(.0001,length(v))*length(modelViewMatrix[0].xyz)*x*width;
    trail=vec4(x,tip,seed.z,alpha*power*mix(.55+.38*u,u,spark));
    gl_Position=projectionMatrix*p;
  }
`,Mr=`
  varying vec4 trail;
  varying float torch;
  void main(){
    float x=min(1.,abs(trail.x));
    vec3 c=mix(vec3(3.,.67,.041),vec3(.28,1.19,2.11),step(.89,trail.z));
    float alpha=(.34*exp(-x*4.)+exp(-x*14.)+.98*trail.y*exp(-x*3.))*trail.w;
    if(torch>.5){
      c=vec3(2.73,.32,.018);
      alpha=pow(max(0.,1.-x),1.61)*trail.w;
    }
    gl_FragColor=vec4(c,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function wn(o,t,e,r,l,c,n){const i=new pt(1,1,o,t),a=new lo;a.setIndex(i.index),a.setAttribute("position",i.attributes.position),a.setAttribute("uv",i.attributes.uv),a.setAttribute("seed",new no(new Float32Array(e),4)),a.instanceCount=e.length/4;const s=new Ze({side:Ut,forceSinglePass:!0,uniforms:r,vertexShader:l,fragmentShader:c,transparent:n,depthWrite:!n,blending:n?Fs:Hn,blendSrc:k0,blendDst:so,blendSrcAlpha:Ds,blendDstAlpha:so}),f=new _e(a,s);return f.frustumCulled=!1,n&&(f.renderOrder=7),f}function Sr(o,t){const e={age:{value:0},lift:{value:0},power:{value:1},cells:{value:t}},r=new jt;r.name="火莲 · 迸绽",r.visible=!1,o.add(r);let l=6452;const c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,n=[],i=[];for(const[a,s]of[8,9,7,5].entries()){const f=[.282,.206,.169,.14][a];for(let v=0;v<s;v++)n.push(2*Math.PI*(v+a*.414)/s,a/3,c(),f)}for(let a=0;a<296;a++)i.push(a*2.39996,c(),c(),a<30?2:a<72?0:1);return r.add(wn(14,24,n,e,br,kr,!1)),r.add(wn(1,20,i,e,zr,Mr,!0)),function(s){r.visible=!!s&&!s.stage&&s.age>0&&s.age<3.3,r.visible&&(r.position.copy(s.point),r.scale.setScalar(Vn(s)),r.rotation.y=Math.atan2(-s.right.z,s.right.x),e.age.value=s.age,e.power.value=s.dim,e.lift.value=s.water?.097:.048)}}const{sin:So,cos:ga,PI:Ao,max:Ht,min:Oa}=Math,wt=(...o)=>new me(...o),nt=(o,t,e)=>{const r=Oa(1,Ht(0,(e-o)/(t-o)));return r*r*(3-2*r)},Ar=wt(0,1,0);function Pr(){const t=new Uint8Array(262144),e=new Float32Array(256*256);let r=617321;for(let n=0;n<e.length;n++)e[n]=(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;function l(n,i,a){n*=a/256,i*=a/256;const s=n|0,f=i|0,v=nt(0,1,n-s),m=nt(0,1,i-f),h=(s+1)%a,d=(f+1)%a;return(e[s+256*f]*(1-v)+e[h+256*f]*v)*(1-m)+(e[s+256*d]*(1-v)+e[h+256*d]*v)*m}for(let n=0;n<256;n++)for(let i=0;i<256;i++){let a=0;for(let f=4;f<=128;f*=2)a+=(l(i,n,f)-.5)*Math.pow(4/f,.46);const s=4*(i+256*n);t[s]=Oa(255,Ht(0,128+a*165)),t[s+1]=255*l(i,n,32),t[s+2]=255*e[i+256*n],t[s+3]=255}const c=new ka(t,256,256);return c.wrapS=c.wrapT=ro,c.magFilter=Jt,c.minFilter=js,c.generateMipmaps=!0,c.needsUpdate=!0,c}const Cr=`
  attribute float part;
  varying float region, altitude;
  uniform vec2 deck;
  varying vec2 st;
  varying vec3 P,N,E;
  void main(){
    region=part;st=uv;P=position;
    altitude=(deck.x-(modelMatrix*vec4(position,1.)).y)*deck.y;
    if(part<.5)P.y=uv.y; 
    vec4 view=modelViewMatrix*vec4(position,1.);
    E=-view.xyz;
    N=normalMatrix*normal;
    gl_Position=projectionMatrix*view;
  }
`,Tr=`
  varying float region, altitude;
  varying vec2 st;
  varying vec3 P,N,E;
  uniform float appear,charge,clock,dim;
  uniform sampler2D turbulence;
  float ridge(float x, float width){
    return 1.-smoothstep(width,width+max(.0007,fwidth(x)*.78),abs(x));
  }
  float band(float x,float a,float b){
    return smoothstep(a,a+.022,x)*(1.-smoothstep(b-.022,b,x));
  }
  float folds(vec2 v){
    float x=v.x,y=v.y;
    float a=ridge(y-.087+.112*x+1.12*x*x,.0025)*band(x,-.19,.31);
    float b=ridge(y+.045+.45*x+.38*x*x,.0031)*band(x,-.277,.232);
    float c=ridge(x+.076+1.21*(y+.19)*(y+.19)-.34*y,.0034)*band(y,-.34,.157);
    float d=ridge(x-.021+.42*y*y+.12*y,.0018)*band(y,-.28,.079);
    return min(1.,a+b+c+d);
  }
  float filigree(vec2 p){
    float r=length(p);
    float ang=atan(p.y,p.x);
    float a=mod(ang+.392699,.785398)-.392699;
    vec2 q=r*vec2(cos(a),sin(a));
    // Interlocked seal-script meanders inside a double circular bezel.
    float f=ridge(r-.142,.0024)+ridge(r-.156,.0018);
    f+=ridge(r-.058,.0024)+ridge(r-.039,.0018);
    f+=ridge(q.x-.112,.0023)*band(q.y,-.042,.041);
    f+=ridge(q.y+.024,.0023)*band(q.x,.072,.13);
    f+=ridge(q.x-.082,.0023)*band(q.y,-.029,.041);
    f+=ridge(q.y-.019,.0027)*band(q.x,.075,.117);
    f+=ridge(q.y,.0025)*band(q.x,.099,.151);
    f+=ridge(r-.15,.003)*smoothstep(.68,.93,cos(32.*ang));
    f+=ridge(r-.036*cos(a*4.),.0026);
    f+=1.-smoothstep(.009,.02,r);
    return min(1.,f);
  }
  void main(){
    vec3 n=normalize(N), eye=normalize(E);
    float facing=abs(dot(n,eye));
    float rim=pow(1.-facing,2.18);
    vec2 uvRock=vec2(P.x+.38*P.z,P.y-.28*P.z)+max(0.,region-2.)*vec2(.394,.771);
    vec3 hot=texture2D(turbulence,uvRock*vec2(1.44,.94)+vec2(.021,-.12)*clock).rgb;
    vec3 cold=texture2D(turbulence,uvRock*2.85+vec2(.077*hot.r,.151*hot.r-.023*clock)).rgb;
    float m=hot.r*.36+cold.r*.5+cold.g*.14;
    float filament=sin(70.*P.y+39.*P.z+7.*m);
    float flare=sin(clock*3.7+P.y*8.+m)*.5+.5;
    float pattern=0.,groove=0.,nail=0.,cuff=0.,damascene=0.;
    float fingerstep=region>1.5?1.:0.;
    if(region<.5){
      vec2 p=P.xy+vec2(.0,.018);
      float side=smoothstep(.025,.088,abs(P.z));
      float vein=sin(34.*P.x+.82*sin(P.y*11.));
      groove=folds(P.xy)*smoothstep(.02,.099,P.z);
      groove+=.29*pow(max(0.,vein),8.)*band(P.y,-.42,.22)*step(P.z,.0);
      pattern=filigree(p)*side;
      float outer=ridge(abs(p.x)+.69*p.y*p.y-.229,.0017)*band(p.y,-.36,.18);
      pattern+=outer*side+.45*groove;
      float pair=abs(abs(P.y+.454)-.057);
      cuff=1.-smoothstep(.058,.059,abs(P.y+.454));
      pattern+=ridge(pair,.004)+ridge(pair-.012,.0016);
      pattern+=ridge(P.y+.454+.022*cos(14.*st.x),.0028)*cuff;
      pattern+=ridge(P.y+.454-.022*cos(14.*st.x),.0028)*cuff;
    }else if(region>5.5){
      float y=P.y+.014*cos(st.x*8.);
      pattern=ridge(y-.569,.004)+.72*ridge(y-.604,.002);
      pattern+=.81*ridge(abs(y-.686)+.099*abs(fract(4.45*st.x)-.5)-.045,.003);
      groove=.6*band(y,.32,.58)*pow(max(0.,cos(13.*P.x+2.*P.y)),10.);
      cuff=band(y,.554,.754);
    }else{
      float t=st.y;
      float f=sin(st.x);
      float across=cos(st.x);
      vec2 np=abs(vec2(across*1.35,(t-2.61)*3.69));
      float nailD=pow(dot(np*np,np*np),.25);
      nail=(1.-smoothstep(.935,1.02,nailD))*step(f,0.);
      float k=abs(fract(t+.5)-.5);
      float v=k-.03*sin(st.x*3.);
      groove=(ridge(v-.026,.019)+.56*ridge(v-.122,.008))*band(t,.72,2.21)*(.5+.5*f);
      float joint=band(t,.73,1.29)+band(t,1.72,2.23);
      float knuckle=v-.075*across*across+.042*sin(2.3*st.x);
      float folds=cos(47.*knuckle+.96*sin(t*37.));
      groove+=.88*(pow(max(0.,folds),8.)+.49*ridge(knuckle-.023,.019))*joint;
      float pad=ridge(nailD-1.04,.045)*step(f,0.);
      groove+=pad*.76;
      float pale=band(t,2.29,2.393)*(1.-smoothstep(.25,.58,abs(across)));
      pattern=.098*pad+.176*groove+.103*pale;
      float bandD=abs(t-1.537);
      float rhombus=abs(fract(st.x*2.228)-.5)*.236;
      pattern+=ridge(bandD-.151,.008)+.72*ridge(bandD-.119,.006);
      pattern+=ridge(bandD+rhombus-.104,.009);
      pattern+=.74*ridge(abs(t-.56)-.05,.009);
      pattern+=.58*ridge(abs(across)-.823,.014)*band(t,.12,2.71);
      damascene=band(t,.13,.798)*ridge(abs(across)-.63+.28*sin(t*17.),.021);
      pattern+=.51*damascene;
      cuff=band(t,1.39,1.68)*.91;
    }
    vec3 light=normalize(mat3(viewMatrix)*vec3(-.45,.74,-.51));
    float direct=.5+.5*dot(n,light);
    vec3 refl=reflect(-eye,n);
    float lobe=pow(max(0.,dot(refl,light)),28.);
    float sheen=pow(max(0.,dot(refl,normalize(vec3(.51,.66,.56)))),8.);
    float glass=pow(max(0.,1.-abs(refl.y-.13)),16.);
    vec3 dark=vec3(.068,.022,.008);
    vec3 amber=vec3(1.27,.42,.04);
    vec3 color=mix(dark,amber,direct*direct*.69+.15);
    color*=.73+.36*m+.044*filament;
    color+=vec3(.86,.44,.11)*(.087+.21*charge+.21*rim);
    color=mix(color,color*.52+vec3(.41,.249,.108),nail*.84);
    color=mix(color,vec3(.078,.05,.019)+color*.32,cuff*.76);
    color*=1.-.57*min(groove,1.);
    color+=vec3(1.,.81,.42)*(sheen*.56+glass*.24+lobe*1.88);
    color+=vec3(1.3,.61,.099)*rim*(1.21+charge);
    float cracks=abs(.741*hot.r+.27*cold.r+.17*cold.g-.592+.023*filament);
    float seam=1.-smoothstep(.004,.026,cracks);
    float core=1.-smoothstep(.01,.112,cracks);
    float heat=(.47+charge*.53)*(.4+flare*.61);
    float molten=smoothstep(.38,.81,m);
    color*=.22+.78*molten+.17*cold.g;
    color+=vec3(1.32,.173,.008)*(.126+.64*molten)*(.72+.35*charge);
    color+=vec3(2.55,.66,.025)*(core*.53+.82*seam)*(1.-.76*nail)*heat;
    color+=vec3(1.84,.96,.18)*pow(seam,4.)*heat*(.23+.72*cold.g);
    color+=vec3(.5,.187,.005)*(.095+.139*charge)*fingerstep*(1.-.88*nail);
    color+=vec3(.183,.077,.021)*sin(17.*P.z+sin(P.y*29.))*.19;
    color=mix(color,vec3(1.,.55,.148)*(.82+charge*1.24+flare*.29),min(1.,pattern));
    color+=vec3(1.25,.9,.29)*min(1.,pattern)*charge;
    float edge=P.y+.157*(hot.r-.5)+.041*(cold.r-.5);
    float wrist=region>5.5 ? 1.-smoothstep(.573,.94,edge) : region>1.5 ? (1.-smoothstep(.267,.56,edge)) : smoothstep(-.726,-.425,edge);
    color+=vec3(4.6,1.67,.078)*wrist*(1.-wrist)*3.;
    // Cut through the same world-space level as the storm, starting at
    // the distal pads. Flecks of refracted light catch the moving cloud lip.
    float open=smoothstep(-.072,.126,altitude+.022+.17*(hot.r-.5)+.054*(cold.r-.5));
    color+=vec3(3.34,1.97,.28)*4.*open*(1.-open);
    float fade=appear*wrist*open;
    if(fade<.018)discard;
    // Preserve a dark occlusion seam between the adjoined knuckles.
    float seamShade=1.-.52*smoothstep(.64,1.,abs(cos(st.x)))*fingerstep;
    color*=seamShade*(.81+.19*charge);
    gl_FragColor=vec4(color*dim,fade);
  }
`;function qr(o){return new Ze({uniforms:o,transparent:!0,depthWrite:!1,side:Zn,blending:Co,vertexShader:`
      varying vec3 N,E,P;
      attribute float part;
      varying float region, altitude;
      uniform vec2 deck;
      uniform float charge,clock;
      void main(){
        region=part;P=position;
        altitude=(deck.x-(modelMatrix*vec4(position,1.)).y)*deck.y;
        if(part<.5)P.y=uv.y;
        float wave=sin(position.y*42.-clock*8.+sin(position.x*48.));
        float radius=(part>1.5?.025:.019)*(.72+.33*charge+.11*wave);
        vec4 view=modelViewMatrix*vec4(position+normal*radius,1.);
        E=-view.xyz;
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec3 N,E,P;
      varying float region, altitude;
      uniform float appear,charge,dim;
      void main(){
        float v=abs(dot(normalize(N),normalize(E)));
        float wrist=region>1.5?1.-smoothstep(.34,.54,P.y):smoothstep(-.713,-.393,P.y);
        float opacity=smoothstep(.046,.82,v)*(.34+.42*charge)*wrist;
        gl_FragColor=vec4(vec3(1.25,.326,.029)*dim,opacity*appear*smoothstep(-.016,.155,altitude));
      }`})}function Lr(o,t,e,r){const l=new lo;l.setAttribute("position",new Zo([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,2,3,0]),l.instanceCount=e?32:44;const c=new Ze({uniforms:t,defines:{IS_FINGER:e?1:0,SEED:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,charge;
      uniform vec2 deck;
      varying vec2 uv0;
      varying float bright;
      varying vec2 source;
      void main(){
        float i=float(gl_InstanceID)+float(SEED)*3.111;
        float u=fract(i*.371+clock*(.174+.024*cos(i)));
        float a=i*2.401+clock*.49+u*3.4;
        float r=.097+.131*u+.052*cos(i*5.23);
        float size=.137+.107*u+.072*sin(i*31.);
        #if IS_FINGER
          vec3 base=vec3(cos(a)*r,.197+.507*u,-.032+sin(a)*r);
        #else
          r*=1.03;size*=1.05;
          vec3 base=vec3(cos(a)*r,-.334+sin(a)*r*.63,-.159-.585*u);
        #endif
        vec4 mv=modelViewMatrix*vec4(base,1.);
        mv.xy+=position.xy*size*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
        uv0=position.xy;
        source=vec2(i*.543,-clock*.34+i*.21);
        float opening=smoothstep(-.17,.245,(deck.x-(modelMatrix*vec4(base,1.)).y)*deck.y);
        bright=sin(u*3.14159)*(.82+.17*charge)*opening;
      }`,fragmentShader:`
      varying vec2 uv0;
      varying float bright;
      uniform float appear,dim;
      uniform sampler2D turbulence;
      varying vec2 source;
      void main(){
        vec2 p=source+uv0*vec2(.42,.24);
        float n=texture2D(turbulence,p).r;
        vec3 curl=texture2D(turbulence,p*1.93+n*.139).rgb;
        float f=.57*n+.31*curl.r+.12*curl.g;
        float body=1.-dot(uv0,uv0);
        float density=smoothstep(.13,.72,body+.97*(f-.5)) * smoothstep(.25,.694,f)*smoothstep(0.,.47,body);
        vec3 smoke=mix(vec3(.164,.01,.002),vec3(2.41,.241,.008),smoothstep(.31,.67,f));
        smoke+=vec3(3.11,1.76,.217)*smoothstep(.58,.91,f);
        gl_FragColor=vec4(smoke*dim,density*bright*appear);
      }`}),n=new _e(l,c);n.frustumCulled=!1,n.renderOrder=139,o.add(n)}function Ea(o,t,e,r,l){const c=h=>l===0||h<.76?h:.76+.24*So((h-.76)*Ao/.48),n=r+1,i=(e+1)*n,a=new Xo,s=new Zt(new Float32Array(i*3),3),f=new Zt(new Float32Array(i*2),2),v=[];for(let h=0;h<=e;h++)for(let d=0;d<=r;d++){const S=h*n+d;f.setXY(S,d*2*Ao/r,3*c(h/e)),h&&d&&v.push(S-n-1,S-1,S,S-n-1,S,S-n)}a.setIndex(v),a.setAttribute("position",s),a.setAttribute("uv",f),a.setAttribute("part",new Zt(new Float32Array(i).fill(l),1));const m=new _e(a,t);return m.frustumCulled=!1,m.renderOrder=137,o.add(m),h=>{for(let S=0;S<=e;S++){const V=h(c(S/e));for(let _=0;_<=r;_++){const R=S*n+_,u=_*2*Ao/r,p=V(ga(u),So(u));if(l===0&&(f.setY(R,p.y),p.y<-.23)){const x=-p.y-.23,b=Oa(1.48,x*8),z=x-b/8,F=p.z,$=ga(b),P=So(b);p.y=-.23-P/8-z*$-F*P,p.z=($-1)/8-z*P+F*$}s.setXYZ(R,p.x,p.y,p.z)}}s.needsUpdate=!0,a.computeVertexNormals();const d=a.attributes.normal;for(let S=0;S<=e;S++){const V=S*n,_=V+r,R=wt().fromBufferAttribute(d,V).add(wt().fromBufferAttribute(d,_)).normalize();d.setXYZ(V,R.x,R.y,R.z),d.setXYZ(_,R.x,R.y,R.z)}}}function jr(o,t){const e=[[-.962,.004,.004,-.02],[-.771,.104,.081,-.02],[-.57,.176,.119,-.015],[-.5,.165,.11,-.007],[-.419,.167,.105,0],[-.34,.187,.114,0],[-.26,.231,.13,-.007],[-.16,.267,.132,-.004],[-.044,.278,.113,.002],[.092,.277,.099,.001],[.186,.278,.09,-.004],[.224,.268,.079,-.005],[.261,.22,.057,-.013],[.287,.131,.03,-.029],[.301,.005,.002,-.041]],r=new Ua(e.map(([l,c,n])=>wt(l,c,n)));Ea(o,t,60,64,0)(l=>{const c=r.getPoint(l);return(n,i)=>{const a=c.y*n,s=Math.exp(-((a+.169)**2/.008+(c.x+.146)**2/.032)),f=Math.exp(-((a-.17)**2/.012+(c.x+.086)**2/.034)),v=Math.sign(i)*Math.abs(i)**.59,m=.009*nt(-.19,.24,c.x)*ga(44*a-.85+c.x*4),h=c.z*v+Oa(i,0)*m+Ht(i,0)*(.081*s+.038*f-.024*Math.exp(-15*a*a-46*c.x*c.x));return wt(a,c.x-.093*a*nt(.03,.23,c.x),h)}})}function Dr(o,t,e){const r=Rn[e][7],l=Ea(o,t,36,24,1),c=e===0;let n=-1,i=-1;return a=>{const s=nt(.145+e*.024,.51+e*.018,a),f=nt(.62,.823,a)*(1-nt(.823,.987,a)),v=(1-s)*(c?.114:.164)-.057*f,m=nt(.841,1,a);if(n===v&&m===i)return;n=v,i=m;const{angle:h,pts:d}=$n(e,v),S=new Ua(d.map(_=>wt(..._)),!1,"catmullrom",.343),V=wt(ga(h),-So(h),0);l(_=>{const R=S.getPoint(_),u=S.getTangent(_),p=V.clone().cross(u).normalize(),x=u.clone().cross(p),b=_*3,z=.097*Math.exp(-64*(b-1)**2)+.065*Math.exp(-51*(b-2)**2),F=r*(1-.26*_+z+.064*Math.exp(-16*b*b))*Math.sqrt(Ht(1e-6,1-Math.pow(Ht(0,(b-2.62)/.38),2)))*(.44+.56*nt(0,.33,b));return R.z+=(.1/(.772*qs)-1.11*F-R.z)*m*nt(0,.36,_),($,P)=>wt().copy(R).addScaledVector(x,$*F).addScaledVector(p,P*F*(P>0?1.11:.91))})}}function Fr(o,t,e){const r=new jt;return r.name="天指 · "+(e+1),o.add(r),Ea(r,t,59,40,2+e)(l=>{const c=l*3,n=m=>Math.exp(-33*(c-m)**2),i=.116*n(1.06)+.086*n(2.03),a=Math.sqrt(Ht(1e-5,1-Math.pow(Ht(0,(c-2.694)/.306),2))),s=(.141-.042*l+i*.14+.005*So(c*Ao*2-.65))*a,f=-.138+.207*l+.021*So(Ao*2*l),v=nt(2.24,2.47,c)*(1-nt(2.77,2.93,c));return(m,h)=>{const d=h>0?h*(1.09+.043*So(c*Ao*2-1.1)):h*.919+v*(.33*h+.33)*h;return wt(m*s,.571-1.041*l,f-s*d)}}),(l,c)=>{if(r.visible=e<l,!r.visible)return;const{x:n,y:i,z:a,w:s,h:f}=ya(l)[e],v=nt(.16,.49,c);r.position.set(n*(1+.048*(1-v)),i,a),r.scale.set(s,f,s)}}function Vr(o,t){const e=new jt;o.add(e);const r=Ea(e,t,30,56,6);let l=0;return c=>{if(e.visible=c>1,c<2||c===l)return;l=c;const n=ya(c),i=n[0].w*.132-n[0].x;r(a=>{const s=(.81+.2*nt(.2,.7,a))*Math.sqrt(Ht(1e-5,1-Ht(0,(a-.766)/.234)**2));return(f,v)=>{const m=f*i*s,h=ga((m-n[0].x)*Ao*2/(i*.5*4/c));return wt(m,.944-.699*a+.047*f*f,-.139+.091*a-v*(.174+.009*h)*s)}})}}function Rr(o){const t=new jt;t.name="金阙 · 覆海神掌",t.visible=!1,o.add(t);const e={charge:{value:0},deck:{value:new Nt},dim:{value:1},clock:{value:0},appear:{value:0},turbulence:{value:Pr()}},r=new Ze({uniforms:e,vertexShader:Cr,fragmentShader:Tr,transparent:!0,side:z0}),l=new jt,c=new jt;t.add(l,c),jr(l,r);const n=Rn.map((h,d)=>Dr(l,r,d)),i=Array.from({length:4},(h,d)=>Fr(c,r,d)),a=qr(e);for(const h of[l,...c.children]){for(const d of[...h.children]){const S=new _e(d.geometry,a);S.frustumCulled=!1,S.renderOrder=138,h.add(S)}Lr(h,e,h!==l,h===l?0:c.children.indexOf(h))}const s=Vr(c,r),f=new At,v=new At().makeBasis(wt(-1,0,0),wt(0,0,-1),wt(0,-1,0));function m({center:h,point:d,cloudHeight:S,right:V,toward:_,size:R,phase:u,age:p=0,time:x=0,dim:b=1,stage:z=5}){const F=nt(.134,.32,u)*(1-nt(.075,.44,p));if(t.visible=F>.001,!!t.visible){if(e.appear.value=F,e.deck.value.set(d.y+S,1/Ht(.001,R)),e.charge.value=nt(.44,.748,u),e.clock.value=x,e.dim.value=b,t.position.copy(h),f.makeBasis(V,Ar,_),l.visible=z>=5,c.visible=!l.visible,c.visible){t.quaternion.setFromRotationMatrix(f),t.scale.setScalar(R),s(z);for(const $ of i)$(z,u);return}for(const $ of n)$(u);l.scale.z=1-.228*nt(.938,1,u),t.quaternion.setFromRotationMatrix(f.multiply(v)),t.scale.setScalar(R*qs)}}return{update:m,hide(){t.visible=!1}}}const{sin:je,cos:Ot,PI:ta,min:$r,max:_r,exp:oa}=Math,Wr=(...o)=>new me(...o),mo=[2.9,1.23,.18],vo=[4.1,2.15,.62];function Br(o,t){const e=xr(o,t),r=Rr(o),l=U0(o),c=ur(o,t),n=Sr(o,c.cells),i=new Un(16777215,0,0,1.81);o.add(i);function a(){c.clear(),n(null),l.draw(null),o.userData.ritual=null,e.hide(),r.hide(),i.intensity=0}function s(f,v){if(!f){o.userData.ritual&&a();return}o.userData.ritual=f,l.draw(f),c.draw(f),n(f);const{age:m,phase:h,dim:d,time:S,stage:V,point:_,center:R,right:u,toward:p,distance:x,size:b}=f;V?(r.update(f),e.hide()):(e.update(f),r.hide());const z=o.userData.omen,F=R.clone().project(t),$=(1-st(.1,2.7,m))*d;F.z>0&&F.z<1&&(z.spot.set(.5+.5*F.x,.5+.5*F.y),m>0&&(z.age=m,z.heat=0,z.shock=oa(-1.68*m)*d*(V?st(.004,.079,m):1))),i.color.setHex(V?16758332:5761791),i.position.copy(R),i.position.y+=m?x*.13:.1,i.distance=_r(7,b*2.1,m?x*1.65:0),i.intensity=(V?1.15:1.8)*$*st(0,.18,h)*$r(6500,(2+b*.42+(m?x*.87*oa(-4*m):0))**1.81);const P=(k,g,y,M)=>k.clone().addScaledVector(u,g).addScaledVector(p,M).add(Wr(0,y,0));if(V&&m<.64){const k=f.cloudHeight,g=x*Vs(V)*1.08*Rs(h),y=st(.01,.17,h)*(1-st(.001,.64,m))*d,M=P(_,0,k,0);for(let C=0;C<10;C++){const q=C*2.4+S*(.059+C*.038),O=g*(.81+.031*C);v(68,U=>{const B=q+U*4.7;return P(M,Ot(B)*O,.021*x*je(3*B+q),je(B)*O)},x*(C%3?.0012:.004),C%3?mo:vo,y*(C%3?1:.39))}for(let C=0;C<4+V;C++){const q=2.4*C+.03*S,O=(.5+.5*je(C*155+S*8))**3*y,U=(B,W)=>{const Z=je(W*811+C*179+Math.floor(S*14))*.037*je(ta*B),w=g*(.73+1.22*B+Z);return P(M,Ot(q)*w+Z*g,x*(Z+.088*je(8*B+C)-B*.19),je(q)*w)};v(28,U,x*.0036,vo,O*2),v(28,U,x*.016,mo,O*.22)}}if(V&&h>.29&&m<.7){const k=st(.29,.75,h)*(1-st(.05,.7,m))*d,g=P(_,0,f.cloudHeight,0),y=V===5?14:V*3+2;for(let M=0;M<y;M++){const C=M*2.4+S*.04,q=(.46+.21*je(M*11))*Ot(C),O=.4*je(C),U=P(_,x*q,-.025*x,O*x),B=x*(.94+.2*je(M*3))*(.27+.78*st(.65,1,h)),W=(w,j)=>{const L=je(j*83.5+M+Math.floor(S*15))*.049*x*je(ta*w),H=U.clone().lerp(g,.32*w*w);return H.y=U.y+B*w,H.addScaledVector(u,L+.033*x*je(14*w+M)).addScaledVector(p,L*.72)},Z=k*(.5+.5*je(M*43+S*7.41))**4;v(29,W,.0017*x,vo,Z*1.9),v(29,W,.013*x,mo,Z*.25)}}if(V&&m>0&&m<.74){const k=f.r,g=1-oa(-6.1*m),y=d*(1-st(.09,.74,m)),M=_.clone();f.printed&&(M.y=f.ground);for(let C=0;C<2;C++){const q=k*(C?.016:.051);v(128,O=>{const U=O*2*ta,B=k*g*(1.16-.19*C+.034*je(7*U)+.016*Ot(19*U));return P(M,Ot(U)*B,k*(.042+.071*C+.041*je(6*U+m*9)),je(U)*B)},q,C?vo:mo,y*(C?1.7:.68),!1)}if(!f.water)for(let C=0;C<36;C++){const q=C*2.4,O=.68+.31*je(C*89.17),U=m*(1.17+.42*O);U>1||v(10,B=>{const W=U*(.38+B*.62),Z=k*(.073+1.41*O*W),w=k*(.08+4*W*(1-W)*(.61+.37*Ot(C*31)));return P(M,Ot(q)*Z,w,je(q)*Z)},.009*k,C%3?mo:vo,1.4*y)}}if(m>0&&V&&!f.water)if(V<5){const k=ya(V);for(let g=0;g<k.length;g++){const y=k[g],M=m-.46*(1-y.h);if(M<=0||M>1.22)continue;const C=(1-oa(-6*M))*b,q=P(_,y.x*b,0,(y.z+.05)*b);for(let O=0;O<6;O++)v(28,U=>{const B=O*ta/3+U*2.7+M*2.2,W=C*(.082+.12*U);return P(q,Ot(B)*W+y.x*C*.36*U,C*(.024+U*(.46+.26*je(O*5+g))+.19*M),je(B)*W)},.0038*b,O%2?mo:vo,d*1.13*(1-st(.18,1.22,M)))}}else for(let k=0;k<3;k++){const g=m-k*.071;if(g<=0||g>=1.81)continue;const y=x*(.25+1.16*(1-oa(-2.52*g)));v(164,M=>{const C=2*ta*M,q=y*(1+.026*je(9*C+.9*k)+.006*je(48*C+g));return P(_,Ot(C)*q,x*(.025+.043*g+.02*je(C*6)),je(C)*q-.16*x)},x*(k===0?.012:.004),k===0?vo:mo,d*1.42*(1-st(.5,1.81,g)))}}return{clear:a,draw:s}}const{PI:Oo,sin:as,cos:ss}=Math,Ir=2*Oo,tt=(o=0,t=0,e=0)=>new me(o,t,e),gs=`
float hash(vec2 p){
 vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float n2(vec2 p){
 vec2 u=fract(p),k=floor(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(k),hash(k+vec2(1,0)),u.x),mix(hash(k+vec2(0,1)),hash(k+1.),u.x),u.y);
}
float fb(vec2 p){
 return .53*n2(p)+.27*n2(p*2.17+37.)+.14*n2(p*4.18-11.)+.06*n2(p*9.36);
}`,Zr=`
${Po}
uniform sampler2D opaqueZ;uniform vec2 pixel;
void check(){ if(behindSurface(texture2D(opaqueZ,gl_FragCoord.xy*pixel).x,.0000009))discard; }
`,Hr="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function xs(o,t,e,r,l=Hr,c=0){const{fxScene:n,depth:i,pix:a}=o.userData.lightTrails,s=new Ze({uniforms:{...e,opaqueZ:{value:i},pixel:{value:a}},vertexShader:l,fragmentShader:Zr+r,side:Ut,transparent:!0,depthWrite:!1,depthTest:!1,forceSinglePass:!0,blending:Co}),f=c?new Ha(t,s,c):new _e(t,s);return f.visible=!1,f.frustumCulled=!1,n.add(f),f}function bn(o){const t=Go()?.5:1,e=document.createElement("canvas");e.height=e.width=1024*t;const r=e.getContext("2d");t!==1&&r.scale(t,t),r.translate(512,512),r.strokeStyle=r.fillStyle="white",r.lineJoin="round";const l=(i,a)=>{r.lineWidth=a,r.strokeRect(-i,-i,2*i,2*i)},c=(i,...a)=>{r.lineWidth=i,r.beginPath();for(let s=0;s<a.length;s+=2)r.lineTo(a[s],a[s+1]);r.stroke()};l(489,10),l(470,3),l(388,9),l(376,3);for(let i=0;i<4;i++){r.rotate(Oo/2);for(let a=-5;a<=5;a++){const s=a*71;c(6,s-36,406,s+20,406,s+20,439,s-1,439,s-1,425,s-18,425,s-18,454,s+36,454)}c(6,447,388,447,446,405,446,405,407,429,407,429,428,418,428)}if(o)c(10,0,-359,0,359),c(10,-359,0,359,0),r.textBaseline="middle",r.textAlign="center",r.font='bold 314px "STKaiti", "KaiTi", "FangSong", "SimSun", serif',["镇","地","翻","天"].forEach((i,a)=>r.fillText(i,a<2?-185:185,a%2?194:-173,314));else{for(const i of[318,333,352])r.beginPath(),r.lineWidth=i===333?9:4,r.arc(0,0,i,0,Ir),r.stroke();for(let i=0;i<4;i++)c(12,158,359,356,359,356,161,321,260,270,312,248,323,270,347),r.rotate(Oo/2);c(33,-142,-157,142,-157),c(31,-235,12,-235,-29,235,-29,235,12),c(34,0,-152,0,35,-35,105,-89,159,-170,169,-170,106,-121,106),c(34,0,19,60,118,125,164,179,164,179,107,138,107)}const n=new ba(e);return n.anisotropy=4,n}function Ur(o,t){const e=[],r=[],l=[],c=[],n=new At,i=new cs,a=tt(),s=[1,.51,.108],f=[1,.78,.34],v=[.39,.16,.054],m=[.024,.38,.27];function h(y,M,C,q=tt(1,1,1),O=new Ho){const U=y.attributes,B=e.length/3;n.compose(C,O,q),i.getNormalMatrix(n);for(let W=0;W<U.position.count;W++)a.fromBufferAttribute(U.position,W).applyMatrix4(n),e.push(a.x,a.y,a.z),a.fromBufferAttribute(U.normal,W).applyMatrix3(i).normalize(),r.push(a.x,a.y,a.z),l.push(...M);if(y.index)for(const W of y.index.array)c.push(B+W);else for(let W=0;W<U.position.count;W++)c.push(B+W)}const d=new va(1,14,10),S=new va(1,9,6),V=(y,M,C,q,O,U,B,W)=>h(new S0(q,O,U,2,B),W,tt(y,M,C)),_=(y,M,C,q,O,U=!1)=>h(U?S:d,O,y,tt(M,C,q)),R=tt(0,1,0);function u(y,M,C,q,O=0){const U=M.clone().sub(y);h(new fs(O,C,U.length(),8),q,y.clone().lerp(M,.5),tt(1,1,1),new Ho().setFromUnitVectors(R,U.normalize()))}function p(y,M,C,q=23){const O=new Ua(y);return h(new Wn(O,q,M,8,!1),C,tt()),O}V(0,.245,0,.95,.45,.95,.047,m);for(const[y,M,C,q]of[[.021,1,.042,s],[.053,.985,.021,f],[.084,.974,.044,v],[.104,.974,.012,s],[.381,.97,.025,s],[.411,.99,.03,v],[.434,1,.021,f],[.461,.95,.035,s],[.49,.83,.034,v],[.521,.694,.03,s]])V(0,y,0,M,C,M,.009,q);for(const y of[-1,1])for(const M of[-1,1]){V(.455*y,.235,.455*M,.083,.33,.083,.011,s),_(tt(.424*y,.494,.424*M),.047,.067,.047,f);for(let C=0;C<7;C++){const q=(C+1)*.105-.42;_(tt(.484*y,.155,q),.012,.013,.013,f,!0),_(tt(q,.325,.484*y),.013,.013,.012,f,!0)}}for(const y of[-1,1]){const M=(q,O,U)=>tt(y*q,O,y*U),C=p([M(-.26,.55,.21),M(.15,.591,.245),M(.388,.659,.102),M(.365,.82,-.036),M(.198,.94,-.04),M(.143,.913,0)],.076,s,44);for(let q=0;q<24;q++){const O=q/24,U=C.getPointAt(O),B=C.getTangentAt(O);h(new ds(.075,.009,5,16),q%2?f:v,U,tt(1,1,1),new Ho().setFromUnitVectors(tt(0,0,1),B)),q%2&&u(U,U.clone().add(M(.045+.074*O,.02+.108*O,-.025)),.037,s)}_(M(.161,.923,0),.118,.113,.101,s),_(M(.089,.885,.013),.095,.054,.074,f),_(M(.064,.871,.008),.055,.015,.074,v);for(const q of[-1,1]){_(M(.115,.952,q*.078),.042,.03,.025,v),_(M(.108,.955,q*.093),.023,.019,.017,[1,.19,.02]);const O=[M(.172,.98,.046*q),M(.208,1.046,.067*q),M(.307,1.069,.086*q),M(.356,1.126,.116*q)];p(O,.017,f),u(O[1],M(.231,1.128,.078*q),.019,s),p([M(.084,.906,.052*q),M(.079,.837,.126*q),M(.189,.763,.158*q),M(.271,.789,.151*q),M(.241,.817,.161*q)],.009,f)}}_(tt(0,.702,0),.106,.106,.106,m);for(let y=0;y<4;y++)for(const M of[-1,1]){const C=y*Oo/2,q=(O,U)=>tt(.479*as(C)+M*O*ss(C),U,.479*ss(C)-M*O*as(C));p([q(.147,.193),q(.213,.208),q(.259,.265),q(.322,.283),q(.385,.235),q(.332,.195),q(.302,.233),q(.338,.25)],.006,s,33),p([q(.146,.278),q(.183,.296),q(.223,.276),q(.205,.246),q(.184,.265)],.005,f),p([q(.217,.174),q(.284,.213),q(.374,.176)],.004,s,13),_(q(.391,.29),.013,.013,.013,f,!0)}const x=new Xo;for(const[y,M]of[["position",e],["normal",r],["color",l]])x.setAttribute(y,new Zo(M,3));x.setIndex(c);const b=new Ze({uniforms:{clock:t},vertexColors:!0,vertexShader:`varying vec3 p,n,v,c;
  void main(){p=position;n=normalMatrix*normal;c=color;vec4 a=modelViewMatrix*vec4(position,1.);v=-a.xyz;gl_Position=projectionMatrix*a;}`,fragmentShader:gs+`varying vec3 p,n,v,c;uniform float clock;
  void main(){
    vec3 N=normalize(n),V=normalize(v);
    vec3 L=normalize(vec3(-.62,.85,.57));
    float d=max(.0,dot(N,L)),edge=clamp(1.-dot(N,V),0.,1.);
    vec2 u=vec2(p.x+p.z,p.y)*5.;
    float f=fb(u+fb(u*.8));
    float vein=exp(-69.*abs(f-.54));
    float gold=step(.3,c.r);
    float gloss=pow(max(0.,dot(N,normalize(V+L))),22.)+pow(max(0.,dot(N,normalize(V+vec3(.7,.52,.25)))),9.);
    float sweep=exp(-39.*pow(abs(p.y+p.x*.19-.55-.52*sin(clock*3.)),2.));
    vec3 col=c*(.3+1.12*d+1.15*edge*edge+.53*sweep+f*.52);
    col+=vec3(1.,.58,.19)*(gloss*1.89*(.16+.84*gold)+vein*(.15+.64*(1.-gold)));
    col+=c*gold*1.71*pow(edge,3.)+c*(1.-gold)*(.1+1.94*f*f);
    gl_FragColor=vec4(col,1.);
  }`}),z=new _e(x,b);o.add(z),z.visible=!1;const F=bn(!1),$=bn(!0),P=[];for(let y=0;y<5;y++){const M=xs(o,new pt(1,1),{map:{value:y===4?$:F},amp:{value:1}},`
    varying vec2 v;uniform sampler2D map;uniform float amp;
    void main(){check();float f=texture2D(map,v).a;gl_FragColor=vec4(vec3(2.08,1.02,.12)*amp*f,1.);}`);P.push(M)}const k=xs(o,new pt(2,2),{map:{value:$},amp:{value:1},clock:t},`
 varying vec2 v;uniform sampler2D map;uniform float amp,clock;
 void main(){
  check();
  vec2 d=abs(v-.5)*2.;float r=max(d.x,d.y);
  float f=texture2D(map,v).a;
  vec3 col=mix(vec3(.32,1.4,.77),vec3(3.4,1.57,.18),.5+.5*cos(r*12.-clock*3.));
  gl_FragColor=vec4(amp*col*(f+.39*exp(-63.*abs(r-.958))),1.);
 }`);function g(y,M,C,q){z.position.copy(y),z.scale.setScalar(M),z.rotation.y=C,z.visible=!0;for(let O=0;O<5;O++){const U=P[O],B=C+O*Oo*.5;U.visible=!0,U.material.uniforms.amp.value=q,O===4?(U.position.copy(y),U.position.y-=.002*M,U.rotation.set(Oo*.5,C,0,"YXZ"),U.scale.setScalar(M*.98)):(U.position.copy(y).addScaledVector(tt(.479*as(B),.243,.479*ss(B)),M),U.rotation.set(0,B,0),U.scale.set(.262*M,.254*M,1))}}return{body:z,ground:k,panels:P,set:g}}function Or(o,t){const r=new Ha(new M0(1,6),new Ze({uniforms:{clock:t},vertexShader:`
   uniform float clock; varying vec3 p,n,v,c;
   void main(){
    p=position;
    vec3 k=p*vec3(8.,11.,14.);
    float rock=.078*sin(k.x)*cos(k.y)*sin(k.z)+.089*sin(k.y*.54+k.x*.4)*cos(k.z*.4);
    vec4 a=modelViewMatrix*instanceMatrix*vec4(position*(1.+rock),1.);
    n=normalMatrix*mat3(instanceMatrix)*normal;v=-a.xyz;
    c=instanceColor;
    gl_Position=projectionMatrix*a;
   }`,fragmentShader:gs+`
   varying vec3 p,n,v,c;uniform float clock;
   void main(){
    float rim=clamp(1.-dot(normalize(n),normalize(v)),0.,1.);
    vec2 uv=(p.xy+.66*p.z)*3.;
    float f=fb(uv+fb(uv*1.83+clock*.35));
    float cracks=exp(-42.*abs(f-.475));
    float h=pow(max(0.,f-.46)*3.,2.);
    vec3 col=vec3(.055,.036,.058)*(.3+f)+c*(.091+cracks*3.4+h*1.26+3.*rim*rim);
    col+=vec3(2.,1.83,1.21)*pow(rim,5.);
    gl_FragColor=vec4(col,1.);
   }`}),22);o.add(r),r.visible=!1,r.frustumCulled=!1;const l=xs(o,new pt(1,1),{clock:t},gs+`
   varying vec2 v;varying vec3 tint;uniform float clock;varying float offset;
   void main(){
    check();
    float x=v.x*2.-1.,y=v.y*1.35-.24;
    vec2 uv=vec2(x*2.7,y*6.-clock*5.4);
    float f=fb(uv+vec2(offset,4.9));
    float q=abs(x+(.12+y*.35)*(f-.5));
    float tail=1.-smoothstep(.0,1.04,y);
    float hot=exp(-q*(6.6+y*5.))*(.17+1.67*f*f)*tail;
    float fingers=exp(-12.*abs(q-.25*f*tail))*(.47+.53*sin(28.*x+16.*f))*tail;
    float wave=exp(-8.*q*q)*tail*tail*(.3+f);
    float shell=exp(-14.*abs(q-.22))*exp(-26.*y*y);
    float glow=exp(-3.5*length(vec2(x,y*3.4)));
    vec3 rgb=tint*(hot*1.57+fingers+wave*.51+shell+glow*.7)+vec3(2.,1.5,.86)*pow(hot,2.);
    gl_FragColor=vec4(rgb*smoothstep(-.18,.01,y)*(1.-smoothstep(.78,1.,q)),1.);
   }`,`
   varying vec2 v;varying vec3 tint;varying float offset;
   void main(){
    v=uv;tint=instanceColor;offset=instanceMatrix[3].x;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,22),c=new Io,n=tt(),i=tt(),a=new At,s=new et;let f=0;const v=()=>{f=0};function m(d,S,V,_,R,u,p,x){f>=22||p<.002||_<.01||(c.position.copy(S),c.scale.setScalar(_),c.rotation.set(x+t.value*1.81,x*3.5,t.value*1.085),c.updateMatrix(),r.setMatrixAt(f,c.matrix),s.fromArray(u).multiplyScalar(p),r.setColorAt(f,s),n.crossVectors(V,i.subVectors(d.position,S)).normalize(),i.crossVectors(n,V).normalize(),a.makeBasis(n.multiplyScalar(_*8),V.clone().multiplyScalar(R),i),a.setPosition(c.position.addScaledVector(V,R*(.5-.24/1.35))),l.setMatrixAt(f,a),l.setColorAt(f,s),f++)}function h(){for(const d of[r,l])d.count=f,d.visible=f>0,f&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}return r.setColorAt(0,s),l.setColorAt(0,s),{heads:r,fire:l,star:m,begin:v,flush:h}}const{PI:si,sin:Qe,cos:Ct,min:ys,max:$o,exp:Er}=Math,ns=si*2,aa=(o=0,t=0,e=0)=>new me(o,t,e),pa=o=>$o(0,ys(1,o)),Tt=o=>pa(o)**2*(3-2*pa(o)),Ta=[.26,2.25,1.66],sa=[3.28,1.38,.17],kn=[.32,1.57,3.46],zn=["seal","stars"];function Gr(o,t){const e={value:0},r=Ur(o,e),l=Or(o,e);new At,new Io;const c=[r.body,...r.panels,r.ground,l.heads,l.fire],n=()=>{for(const m of c)m.visible=!1};let i=null,a=null;function s(){i=a=null,n()}function f(m,h,d,S,V){zn.includes(h)&&(i={point:m.clone(),kind:h,radius:d,age:0,water:V,...(a==null?void 0:a.kind)===h?a:{}},a=null)}function v(m,h,d,S,V){var q;e.value=m,n();const _=zn.includes((q=d.giant)==null?void 0:q.kind)?d.giant:null;if(i&&(i.age+=h,i.age>2.44&&(i=null)),!_&&!i)return;const R=_?d.goal:i.point,u=_?_.kind:i.kind,p=_?pa(_.time/_.life):1,x=_?0:i.age,b=t.position.distanceTo(R),z=!_&&i.size||ys(137,$o(7.6,b*.43)),F=!_&&i.radius||an[u].r,$=(_?null:i.yaw)??Math.atan2(t.position.x-R.x,t.position.z-R.z);_&&(a={size:z,yaw:$,kind:u});const P=Tt(p/.31),k=(d.reduced?.57:1)*(x&&i.water?1-.74*Tt(x/.49):1),g=P*(1-Tt(x/2.32))*k,y=o.userData.omen;if(y){const O=R.clone().project(t);O.z>0&&O.z<1&&y.spot.set(.5+O.x*.5,.5+O.y*.5),y.dark=$o(y.dark,.83*g),x>0&&(y.shock=$o(y.shock,.87*(1-Tt(x/.92))*k),y.heat=$o(y.heat,.68*Er(-4.8*x)*k),y.age=x)}const M=(O,U,B)=>R.clone().addScaledVector(aa(O*Ct($)+B*Qe($),U,B*Ct($)-O*Qe($)),z),C=(O,U,B,W,Z=1,w=!0)=>S(O,U,z*B,W,Z*g,w);if(u==="stars"){l.begin();const O=an.stars.life,U=p*O+x,B=[];for(let Z=0;Z<ln.length;Z++){const{main:w,large:j,at:L,x:H,z:X}=ln[Z],Q=w?O:j?L-.17-Z%3*.12:ys(1.12,L-.1),I=pa(1-(L-U)/Q);if(I<=0)continue;const oe=Tt(I*4.8),ne=U-L,se=w?I**3.1:j?I**2.75:I**1.56,fe=Z*2.4,Me=w?M(-.278,.81,-.28):j?M(.88*Ct(fe),.54+.21*Qe(fe),-.23+.29*Qe(2*fe)):M(1.42*Qe(fe)-.54,1.32+.44*Qe(fe*7),-.6),ve=R.clone().add(aa(H,0,X)),ye=w?[3.8,.91,.13]:Z%3===1?[.12,1.27,3.9]:Z%3===2?[1.3,.29,3.78]:[3.7,.52,.07],Ae=oe*k*(w?1.07:j?.86:.61);if(ne>0){if(ne<.68)for(let K=0;K<2;K++){const A=z*(w?.62:j?.254:.132)*Tt(ne/.61);C(42,D=>aa(A*Ct(D*ns),A*(K?.24:.11),A*Qe(D*ns)).add(ve),.008,ye,Ae*(1-ne/.68),!1)}continue}const he=Me.clone().lerp(ve,se),qe=Me.clone().sub(ve).normalize(),Ve=z*oe*(w?.119:j?.058+.012*Qe(Z*4):.023+.008*Ct(Z)),ee=z*(w?1.63:j?1.13:.73)*(.47+.65*I);l.star(t,he,qe,Ve,ee,ye,Ae,Z*17),Z<7&&B.push(he);const Y=aa().crossVectors(qe,aa().subVectors(t.position,he)).normalize();for(let K=0;K<(w?13:j?6:3);K++){const A=(K%2?1:-1)*(.5+.96*Qe(K*71.8+4.27*Z)**2);C(16,T=>he.clone().addScaledVector(qe,(T*(.77+.22*Ct(K*3.45))+.017)*ee).addScaledVector(Y,Ve*(A+(.31+.42*T)*Qe(K*5.22+T*10.34-5*m))),(w?.0034:.0019)*(K%4+1),ye,Ae*.97)}}l.flush();const W=1-Tt((p-.46)/.36);if(W>.001){for(let Z=0;Z<4;Z++)C(86,j=>{const L=ns*j+.44*m+Z*.98,H=.83+Z*.088;return M(H*Ct(L),.57+Qe(L)*(.182+.087*Qe(.7*m+Z)),.34*Qe(L)+.22*Ct(L+Z)-.21)},.003,Z%2?kn:sa,.91*W,!1);for(let Z=1;Z<B.length;Z++)C(5,w=>B[Z].clone().lerp(B[Z-1],w),.0022,kn,.91*W,!1)}}if(u==="seal"){const O=pa((p-.648)/.352)**2.9,U=(.382+.04*Qe(p*4.39))*(1-O)-.89*Tt(x/.83),B=$+.29+(1-Tt(p/.73))*1.23,W=.648*P*(1-.99*Tt((x-.17)/.88)),Z=M(0,U,0);W>.002&&x<1.03&&r.set(Z,z*W,B,k*(1+.12*Qe(m*5)));const w=r.ground;w.visible=!0,w.position.copy(M(0,.019+.054*x,0)),w.rotation.set(-si/2,B,0,"YXZ"),w.scale.setScalar(z*(.16+.434*P)+F*.56*Tt(x/.82)),w.material.uniforms.amp.value=g*(.77+.45*O);const j=(L,H,X)=>M(L*Ct(B-$)+H*Qe(B-$),X,H*Ct(B-$)-L*Qe(B-$));for(let L=0;L<4;L++){const H=L<2?1:-1,X=L===0||L===3?1:-1;if(!x){const Q=W*.488,I=oe=>j(H*Q*(1.1+.33*oe),X*Q*(1.1+.33*oe),U*(1-oe)+.013);C(11,I,.004,sa,1.27),C(11,I,.022,Ta,.3);for(let oe=0;oe<4;oe++){const ne=(m*.61+oe/4)%1;C(4,fe=>j(H*(Q+.05),X*(Q+.05),U+ne*.82+fe*.18),oe%2?.005:.002,oe%2?sa:Ta,.83*(1-ne))}}for(let Q=0;Q<3;Q++){const I=.385+.081*Q+.25*x,oe=.033+Q*.045+$o(0,U)*(.15+Q*.21);C(8,ne=>j(H*I*(1-ne)+X*I*ne,X*I*(1-ne)-H*I*ne,oe),.004,Q%2?Ta:sa,.83,!1)}}for(let L=0;L<15;L++){const H=L*2.4+p;C(25,Q=>M(Ct(H+Q*1.26)*(.57+.13*Q+.51*x),.049+Q*(.32+.055*Qe(L*5.4)+.44*x),Qe(H+Q*1.26)*(.57+.13*Q+.51*x)),.003,L%3?sa:Ta,.82)}}}return{draw:v,clear:s,strike:f}}const{PI:_t,sin:Se,cos:dt,pow:na,min:ws,max:bs,exp:Mn}=Math,ko=_t*2,Ue=(o=0,t=0,e=0)=>new me(o,t,e),ks=o=>ws(1,bs(0,o)),qt=o=>ks(o)**2*(3-2*ks(o)),qa=[.08,1.64,2.35],Sn=[.74,.33,2.5],Vo=[3.45,1.28,.16],is=[3,.38,.034],La=[3.2,2.74,1.7];function Xr(){const o=Go()?.5:1,t=document.createElement("canvas");t.width=t.height=1536*o;const e=t.getContext("2d");o!==1&&e.scale(o,o),e.translate(768,768),e.strokeStyle=e.fillStyle="white";const r=(n,i=2,a=ko,s=0)=>{e.lineWidth=i,e.beginPath(),e.arc(0,0,n,s,a+s),e.stroke()},l=(n,...i)=>{e.lineWidth=n,e.beginPath();for(let a=0;a<i.length;a+=2)e.lineTo(i[a],i[a+1]);e.stroke()};for(const n of[740,733,705,681,572,563,531,507,356,342,246,232])r(n,n===563||n===733?5:2.2);for(let n=0;n<144;n++)e.rotate(ko/144),l(n%3?2:5,0,708,0,n%3?720:731),n%3===0&&l(3,-13,687,0,697,13,687);for(let n=0;n<8;n++){e.rotate(_t/4);for(let i=0;i<3;i++){const a=596+i*24;(n^n>>1)>>i&1?l(12,-62,a,62,a):(l(12,-62,a,-9,a),l(12,9,a,62,a))}l(4,-100,575,-147,610,-88,661,-98,634,-59,659),l(4,100,575,147,610,88,661,98,634,59,659),l(4,0,298,-28,411,0,503,28,411,0,298),l(5,0,334,0,470),l(2,-183,470,-33,413,-95,420,0,278,95,420,33,413,183,470),e.save(),e.rotate(_t/8),l(3,-34,594,0,533,34,594,0,739,-34,594),l(6,0,561,0,689);for(let i=0;i<4;i++)l(2,-11-i*7,449+i*14,0,438+i*14,11+i*7,449+i*14);e.restore()}for(let n=0;n<24;n++){e.rotate(ko/24),r(547,6,.18,.02),l(4,-8,270,0,310,8,270,0,251,-8,270),l(2,-25,269,0,339,25,269),l(2,0,214,0,n%2?186:123);for(let i=0;i<3;i++)r(384+i*19,2,.13,.06)}const c=new ba(t);return c.anisotropy=4,c}function Nr(o){const t=Xr(),{fxScene:e,depth:r,pix:l}=o.userData.lightTrails,c=new pt(2,2),n=[];for(let s=0;s<5;s++){const f={map:{value:t},tint:{value:new et},depth:{value:r},px:{value:l},amp:{value:1}},v=new _e(c,new Ze({transparent:!0,depthTest:!1,depthWrite:!1,side:Ut,forceSinglePass:!0,blending:Co,uniforms:f,vertexShader:"varying vec2 st;void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      ${Po}
      varying vec2 st;uniform sampler2D map,depth; uniform vec2 px; uniform vec3 tint;uniform float amp;
      void main(){
        if(behindSurface(texture2D(depth,gl_FragCoord.xy*px).r,.000001))discard;
        float d=length(st-.5)*2.;
        float line=texture2D(map,st).a;
        float aura=exp(-23.*abs(d-.733))+.8*exp(-46.*abs(d-.952))+.35*exp(-13.*abs(d-.45));
        gl_FragColor=vec4(tint*amp*(line*1.4+.13*aura),1.);
      }`}));v.visible=!1,e.add(v),n.push(v)}let i=0;function a(s,f,v,m,h,d,S=0){if(d<.001||f<.14||i>=n.length)return;const V=n[i++];V.visible=!0,V.position.copy(s),V.rotation.set(m,S,v,"YXZ"),V.scale.setScalar(f),V.material.uniforms.tint.value.fromArray(h),V.material.uniforms.amp.value=d}return{wheel:a,begin(){i=0;for(const s of n)s.visible=!1}}}function Yr(o){const t={time:{value:0},fury:{value:0}},e=new _e(new va(1,64,36),new Ze({uniforms:t,vertexShader:`varying vec3 p;varying vec3 n;varying vec3 v;
      void main(){
        p=position;n=normalMatrix*normal;
        vec4 q=modelViewMatrix*vec4(p,1.);v=-q.xyz;gl_Position=projectionMatrix*q;
      }`,fragmentShader:`
      uniform float time,fury;
      varying vec3 p,n,v;
      float hash(vec3 u){u=fract(u*.1031);u+=dot(u,u.yxz+33.33);return fract((u.x+u.y)*u.z);}
      float n3(vec3 p){
        vec3 a=floor(p),u=fract(p); u=u*u*(3.-2.*u);
        vec3 X=vec3(1,0,0),Y=vec3(0,1,0),Z=vec3(0,0,1);
        return mix(mix(mix(hash(a),hash(a+X),u.x),mix(hash(a+Y),hash(a+X+Y),u.x),u.y),
          mix(mix(hash(a+Z),hash(a+Z+X),u.x),mix(hash(a+Z+Y),hash(a+1.),u.x),u.y),u.z);
      }
      void main(){
        vec3 u=p*3.+vec3(.25,-.92,.11)*time;
        float clouds=n3(u)+.54*n3(u*2.07+.09*time)+.26*n3(u*5.)+.12*n3(u*12.);
        float veins=exp(-43.*abs(clouds-.96));
        float rim=1.-max(0.,dot(normalize(n),normalize(v)));
        vec3 color=vec3(.009,.003,.021)+vec3(.057,.012,.063)*clouds*clouds;
        color+=vec3(3.2,.34,.045)*(veins*.66+pow(max(.0,clouds-.69),3.)*2.1);
        color+=vec3(3.75,1.47,.27)*(pow(rim,2.4)*3.6+fury*.71);
        gl_FragColor=vec4(color,1.);
      }`}));return o.add(e),e.visible=!1,e}function Kr(o,t){const e=Nr(o),r=Yr(o),l=o.userData.omen={dark:0,flash:0,heat:0,shock:0,spot:new Nt(.5,.5),age:0},c=new Un(16756054,0,200,1.5);o.add(c);const n=[];function i(f,v,m,h,d=0,S=!1){n.length>=4&&n.shift(),n.push({point:f.clone(),kind:v,radius:m,slope:d,water:S,axis:h.clone().normalize(),age:0})}function a(){n.length=0,c.intensity=0,r.visible=!1,e.begin(),l.dark=l.heat=l.shock=0}function s(f,v,m,h,d){const{goal:S,giant:V,hero:_}=m,{wheel:R}=e;e.begin(),r.visible=!1;const u=m.reduced?.54:1,p=Ue(1,0,0).applyQuaternion(t.quaternion),x=S.distanceTo(_.position),b=($,P,k,g)=>{c.intensity=P*u,c.position.copy($),c.distance=k,c.color.fromArray(g)};c.intensity=0;let z=0;l.heat=l.shock=0;const F=($,P,k,g,y,M,C)=>{const q=P.clone().sub($),O=q.length(),U=Math.floor(f*15)+k*17,B=(W,Z)=>{const w=Z*71.49+U*41,j=k+W*15;return $.clone().addScaledVector(q,W).addScaledVector(Ue(Se(j)*.035+.016*Se(w)+.044*dt(W*6+U),.017*Se(w*1.25)+.025*dt(j),.05*dt(j*1.42)+.02*dt(w)),O*Se(_t*W))};h(35,B,g*4.1,y,M*.23),h(35,B,g,y,M*2);{const W=B(.55,19);h(17,(Z,w)=>W.clone().addScaledVector(q,Z*.35).addScaledVector(p,(Z*.18+Se(w*41+U)*.018)*O*(k%2?1:-1)),g*.54,y,M*1.2)}};if(V&&(!V.kind||V.kind==="great"||V.kind==="nova")){const $=ks(V.time/V.life),P=V.nova,k=qt($/.32),g=qt(($-.68)/.31),y=(P?1.08:.85)*ws(77,bs(13,x*.45)),M=S.clone().add(Ue(0,y*(.57-.5*g),0)),C=f*.51+$*$*1.34,q=P?Vo:qa;z=(P?.96:.68)*k,b(M,68*k*y**1.19,y*2.25,P?[1,.38,.084]:[.15,.64,1]),R(M,y*(.27+.73*k),-C,-1.24,q,k*.97*u),R(S.clone().add(Ue(0,.3+y*.087,0)),y*(.2+.69*k),C,-1.55,P?is:Vo,k*.72*u);const O=M.clone().add(Ue(0,y*.28,0)),U=Math.atan2(_.position.x-S.x,_.position.z-S.z);if(P){r.visible=!0,r.material.uniforms.time.value=f,r.material.uniforms.fury.value=g,r.scale.setScalar(.015+y*(.09+.22*k)*k*(1-.65*g)),r.position.copy(M),R(M,y*.57,-C*.54,-.16,Vo,k*.88*u,U);for(let B=0;B<6;B++){const W=B*_t/3+C,Z=w=>Ue(dt(W+w*4.1),.21*Se(w*_t*2+W),Se(W+w*4.1)).multiplyScalar(y*(.29+w*.63)).add(M);h(45,Z,.008*y,is,k*1.54),h(45,Z,.035*y,is,k*.31)}}for(let B=0;B<(P?16:8);B++){const W=B*ko/(P?16:8)+C+.16*g,Z=Ue(dt(W),.09*Se(B*9.23+f*5),Se(W)),w=M.clone().addScaledVector(Z,y*(.86-.66*g));w.y+=y*(.15+.12*Se(f*2+B));const j=Ue(-dt(W)*(.25+g),-1,-Se(W)*(.25+g)).normalize(),L=k*y*(.28+.1*(B%2)+.17*g);d.set(74+B,w,j,L,-W),k>.25&&(h(4,H=>w.clone().addScaledVector(j,(H-.48)*L),.014*y,q,k*2.2),h(5,H=>w.clone().addScaledVector(j,(H-.84)*L),.041*y,q,.26*k))}for(let B=0;B<(P?7:3);B++){const W=C+B*2.415,Z=O.clone().addScaledVector(Ue(dt(W),2+Se(B*23),Se(W)),y*(1+Se(B*5)*.33)),w=M.clone().addScaledVector(Ue(dt(W),.06,Se(W)),y*(B%2?.24:.89));F(Z,w,B,.0049*y,B%2?Sn:q,k*u)}if($>.68)for(let B=0;B<9;B++){const W=B*2.4;h(16,Z=>Ue(dt(W+Z*1.3)*Z,Z*2,Se(W+Z*1.3)*Z).multiplyScalar(y*.84).add(S),y*.004,q,g*1.8)}}for(let $=n.length-1;$>=0;$--){const P=n[$];P.age+=v;const{kind:k,point:g,radius:y,axis:M,age:C}=P,q=k==="great"||k==="nova",O=k==="nine"?.64:k==="rift"?.89:q?2.34:1.37;if(C>=O){n.splice($,1);continue}const U=C/O,B=1-U,W=(1-qt(U))*(P.water?1-.76*qt(C/.46):1),Z=k==="nova"?Vo:k==="great"||k==="rain"?qa:k==="rift"?Sn:Vo;if($===n.length-1){const j=g.clone().project(t);j.z<1&&j.z>0&&(l.spot.set(.5+j.x*.5,.5+j.y*.5),l.shock=(q?1:k==="nine"?.14:.56)*(1-qt(C/.85))*u,l.age=C,l.heat=(q?1:k==="nine"?.12:.58)*Mn(-C*4.73)*u),V||b(g.clone().add(Ue(0,.2*y,0)),(q?105:56)*na(y,1.28)*Mn(-C*3.8),y*1.8,Z),z=bs(z,(q?.68:.24)*W)}if(k==="rift"){const j=Ue(-M.z,0,M.x),L=H=>g.clone().addScaledVector(M,(H-.5)*2.2*y*(.65+.35*qt(C*8))).addScaledVector(j,4*Se(H*_t)+y*C*.28);for(let H=0;H<4;H++)h(42,X=>{const Q=L(X);return Q.y+=Se(_t*X)*(.38+2.4*U*H)+(X-.5)*y*P.slope,Q},H===0?1.04:.21,H===0?La:qa,2.2*B);continue}const w=y*(1-na(B,3.4));if(k==="great"){const j=Ue(-M.z,0,M.x);for(let L=0;L<8;L++){const H=C-.042*(L%4);if(H<0||H>1.27)continue;const X=L%2?1:-1,Q=.047+.047*Math.floor(L/2),I=oe=>{const ne=Math.sin(_t*oe),se=g.clone().addScaledVector(M,(2*oe-1)*y*(.58+.59*qt(H*4)));return se.addScaledVector(j,X*y*(.014+.62*H*Q*3.2)*ne),se.y+=.4+Q*y*ne*(.58+1.34*Se(H*3.23)),se};h(62,I,y*.005,L<2?La:Z,2.1*W*(1-qt(H/1.26))),h(62,I,y*.044,Z,.27*W*(1-qt(H/1.08)))}continue}if(k==="nova"){const j=(1-qt(C/(P.water?.49:.92)))*u*(.55+.45*dt(C*44)**2);if(j>.001){const L=g.clone().add(Ue(0,y*2.55,0));h(16,H=>g.clone().lerp(L,H),y*.057,La,j*2.9,!1),h(16,H=>g.clone().lerp(L,H),y*.23,Z,j*.56,!1);for(let H=0;H<9;H++){const X=H*ko/9+C;F(L,g.clone().addScaledVector(Ue(dt(X),0,Se(X)),w*.81),H,y*.004,Z,j)}}!P.water&&C<1.52&&R(g.clone().add(Ue(0,1+C*y*.11,0)),(.45+U)*y,-.32*f,-1.56,Z,W*.68)}if(P.water){if(k==="nova"&&C<1.33)for(let j=0;j<11;j++){const L=ko*j/11+.17*Se(j*83),H=u*(1-qt(C/1.33))*na(.5+.5*Se(20*C+j*6.87),3);if(H<.014)continue;const X=y*(.54+.16*Se(j*3)+.32*C),Q=g.clone().add(Ue(0,y*(.18+.33*Se(_t*C*.84)),0)),I=g.clone().add(Ue(dt(L)*X,.48,Se(L)*X));F(Q,I,j+7,y*.0028,[.25,1.36,4.3],H*1.45)}continue}for(let j=0;j<(q?3:1);j++){const L=H=>{const X=H*ko,Q=w*(.58+.14*j+.016*Se(X*11+C*3));return Ue(dt(X)*Q,y*(.013+.029*j+.018*Se(4*X+j*2)*B)+.28,Se(X)*Q).add(g)};h(96,L,y*(.0035+.002*j),j===0?La:Z,W*(j===1?1.43:.76),!1),j===1&&h(96,L,.056*y,Z,.245*W,!1)}if(k!=="nine")for(let j=0;j<(q?107:54);j++){const L=j*2.39996,H=.61+.4*Se(j*59.73),X=.17+.73*na(.5+.5*Se(j*2.357),2),Q=ws(1,U*(.93+.57*H));h(6,oe=>{const ne=Q*(.73+.27*oe),se=dt(L)*ne*H,fe=Se(L)*ne*H;return Ue(se,X*ne*2.39-1.81*ne*ne,fe).multiplyScalar(y*1.3).add(g)},y*(.0019+.002*H),j%3===1?Z:Vo,na(B,2)*2.9)}}l.dark=z*(m.reduced?.42:1)}return{draw:s,clear:a,strike:i}}const{sin:Ee,cos:Dt,max:_o,min:Qr,hypot:Jr,abs:el,PI:xa}=Math,Qt=2*xa,An=512;function tl(){let o=21407;const t=new Uint8Array(16384*4);for(let r=0;r<t.length;r++)o=Math.imul(1664525,o)+1013904223>>>0,t[r]=o>>>24;const e=new ka(t,128,128);return e.wrapS=e.wrapT=ro,e.magFilter=Jt,e.minFilter=js,e.generateMipmaps=!0,e.needsUpdate=!0,e}const ol=`
  attribute vec4 startAt, travel, sizeSpin, flame, soil;
  uniform float clock;
  varying vec2 st;
  varying vec4 drift, tint, ash;
  varying vec2 lightSide;
  void main(){
    float age=clock-startAt.w, s=age/travel.w;
    if(s<0.||s>=1.){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    // Drag brakes the airborne mass while dust keeps rising. Smaller
    // pieces of the same jet lag behind its head and wrap around it.
    float stride=1.-pow(1.-s,4.1);
    float curl=sin(3.141593*pow(s,.68));
    float radius=sizeSpin.x*(.19+.95*sqrt(stride)+.27*s);
    float apex=sizeSpin.z;
    vec3 offset=travel.xyz*stride;
    offset.y+=apex*curl+radius*(.093+.57*s);
    vec2 wind=vec2(1.62,-.44)*age*stride;
    vec2 crosswind=vec2(-travel.z,travel.x);
    offset.xz+=wind+crosswind*sizeSpin.w*curl*.134;
    vec4 center=modelViewMatrix*vec4(startAt.xyz+offset,1.);
    vec3 direction=mat3(modelViewMatrix)*(travel.xyz+vec3(0.,apex*1.82,0.));
    float foreshorten=length(direction.xy)/max(.001,length(direction));
    vec2 forward=direction.xy/max(.001,length(direction.xy));
    if(foreshorten<.01)forward=vec2(0.,1.);
    vec2 side=vec2(forward.y,-forward.x);
    float stretch=1.+(sizeSpin.y-1.)*foreshorten*(1.-smoothstep(.16,.82,s));
    // A cloud too close to the eye should never obscure the player.
    float cover=smoothstep(.9,3.55,-center.z/max(.01,radius));
    vec2 delta=side*position.x+forward*stretch*position.y;
    center.xy+=radius*delta;
    gl_Position=projectionMatrix*center;
    st=position.xy;
    drift=vec4(s,soil.a,sizeSpin.w,age);
    tint=vec4(flame.rgb,flame.a*cover);
    ash=vec4(soil.rgb,curl);
    lightSide=vec2(dot(side,vec2(-.46,.89)),dot(forward,vec2(-.46,.89)));
  }
`,al=`
  uniform sampler2D grains;
  uniform float glow;
  varying vec2 st, lightSide;
  varying vec4 drift, tint, ash;
  void main() {
    float s=drift.x, seed=drift.y;
    float extent=dot(st,st);
    if(extent>1.||tint.a<.006)discard;
    float theta=seed*24.+drift.z*(1.9*s+.47*ash.a);
    mat2 spin=mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
    vec2 p=(spin*st)*(.018+.009*s)+vec2(seed,seed*.63-drift.w*.012);
    vec3 a=texture2D(grains,p).rgb;
    vec2 q=p+(a.gb-.5)*.008;
    vec3 b=texture2D(grains,q*2.17+vec2(.0,.04*drift.w)).rgb;
    vec3 c=texture2D(grains,q*4.55+b.gb*.013).rgb;
    vec2 grit=texture2D(grains,q*11.91+vec2(.08*s,-.05*s)).rg;
    float field=.42*a.r+.287*b.r+.178*c.r+.115*grit.r;
    // Separation at the edges, self-shadowing underneath the lip and
    // incandescent seams where the pressure front tears the dust apart.
    float shell=.76-extent+1.26*(field-.5)-.38*s;
    float body=smoothstep(-.09,.44,shell)*smoothstep(.0,.31,1.-extent);
    body*=.51+.49*smoothstep(.17,.77,field);
    float alpha=tint.a*body*smoothstep(.0,.064,s)*(1.-smoothstep(.26,1.,s));
    if(alpha<.003)discard;
    float light=smoothstep(.16,.94,field+.173*dot(lightSide,st)+.19*(b.g-.5));
    vec3 mineral=ash.rgb*(.19+light*1.92);
    float lip=1.-smoothstep(.0,.353,abs(shell-.18));
    mineral+=vec3(.54,.429,.312)*light*light*lip;
    float ignite=1.-smoothstep(.14,.96,s);
    float heat=(.13+.66*light*light+.45*lip+.18*grit.g)*ignite*ignite;
    gl_FragColor=vec4(mineral+tint.rgb*(glow*heat),alpha);
  }
`,Ia=[1.39,1.82,2.32],zs=[.18,1.37,.99],Wt=[2.06,.865,.135],sl=[3.65,.413,.046],Ms=[1.14,.51,2.26],Ss=[.083,.91,2.23],Pn={rift:[.24,.187,.3],great:[.19,.25,.31],heaven:[.36,.24,.13],rain:[.23,.31,.33],nine:[.34,.288,.225],seal:[.32,.27,.166],nova:[.167,.129,.19],stars:[.174,.091,.064],meteor:[.224,.103,.065],lotus:[.17,.355,.388],palm:[.442,.309,.196]};function nl(o,t,e,r){const l=e?31:24;for(let c=0;c<l;c++){const n=(c+t())/l,i=(n-.5)*(e?2.22:2.42),a=.039*Ee(i*7)+.023*Ee(i*24)+.011*Ee(i*49),s=.39+.61*Ee(xa*n),f=(e?.19:.142)*n;for(const v of[-1,1]){const m=a+v*(e?.061:.031),h=v*(e?.46:.29)*s*(.84+.33*t()),d=(e?.408:.174)*s*(.61+.81*t());o(i,m,.048,h,{h:d,size:(e?.104:.067)*s,delay:f,life:e?1.91:1.24,stretch:1.86,spin:v,light:e?Ss:Ms,heat:.76}),o(i,m,.026,h*.48,{h:d*.25,size:(e?.131:.069)*s,delay:f+.089,life:e?1.63:.95,light:e?Ss:Ia,heat:.22}),(e||c%2===0)&&o(i,m,.13,h*.84,{h:d*(1.12+.42*t())+_o(0,r*i)*.15,size:.027,delay:f+.022,life:.69,stretch:3.7,light:Ia,heat:1.47})}}}function il(o,t){for(let e=0;e<4;e++){const r=e*xa*.5,l=Dt(r),c=Ee(r);for(let n=0;n<19;n++){const i=((n+t())/19-.5)*2,a=l-c*i,s=c+l*i,f=.094+t()*.105,v=.018+el(i)*.071;o(a*.245,s*.245,a*.453,s*.453,{h:f,size:.119,delay:v,life:1.86,spin:e%2?1:-1,stretch:1.39,light:zs,heat:.68}),o(a*.246,s*.246,a*.259,s*.259,{h:f*.48,size:.086,delay:v+.089,life:1.39,light:Wt,heat:.39})}for(let n=0;n<9;n++){const i=l+c,a=c-l,s=(1+n)/9;o(.238*i,.238*a,.138*i*s,.138*a*s,{h:.44*s,size:.086,stretch:1.87,delay:.121+.013*n,life:1.32,light:Wt,heat:.66+.44*s})}}}function rl(o,t){const e=t()*Qt;for(let r=0;r<7;r++){const l=e+r*Qt/7;for(let c=0;c<11;c++){const n=(c+.38*t())/11,i=l+.166*Ee(c*1.98+r)+.19*n,a=Dt(i),s=Ee(i),f=c%3===0;o(a*n*.76,s*n*.76,a*.194,s*.194,{h:f?.32+.36*t():.082+.16*t(),size:f?.062:.095,delay:n*.318,life:f?1.36:1.78,stretch:f?3.7:1.4,light:Ms,heat:f?1.34:.36}),c%2===1&&o(a*n*.76,s*n*.76,-s*.16,a*.16,{h:.157*t(),size:.074,delay:n*.327+.09,life:1.19,light:Wt,heat:.73})}}for(let r=0;r<29;r++){const l=Qt*r/29;o(0,0,.127*Dt(l),.127*Ee(l),{h:.21+t()*.72,size:.074,stretch:3.8,life:1.68,delay:.1*t(),light:r%3?Ms:Ia,heat:1.01})}}function ll(o,t,e){const r=e?6:13,l=t()*Qt;for(let c=0;c<r;c++){const n=l+c*Qt/r,i=.27+.56*t(),a=.46*Dt(n)+.249,s=.48*Ee(n)+.114,f=e?4:9;for(let v=0;v<f;v++){const m=(v+1)/f;o(.032*Dt(n),.032*Ee(n),a*m,s*m,{h:i*m,size:.057+.069*(1-m),life:(e?1.23:2.24)*(.83+.29*m),delay:.01*c+.15*(1-m),stretch:1.82,light:sl,heat:.46+1.09*m})}}}function cl(o,t){for(let e=0;e<8;e++){const r=Qt*(e+.5)/8;for(let l=0;l<13;l++){const c=l/12,n=Ee(xa*c),i=r+.346*Dt(xa*c),a=Dt(i),s=Ee(i),f=.47+.49*n+.056*t();o(.191*a,.191*s,f*a,f*s,{h:.084+.198*n,size:.093,life:2.09,spin:c<.5?-1:1,delay:.064+.102*(1-n),light:e%2?zs:Ss,heat:1.31}),l%2===0&&o(.21*a,.21*s,.72*f*a,.72*f*s,{h:.071+.049*n,size:.138,life:1.54,delay:.132+.064*n,light:zs,heat:.49,opacity:.67})}}}function fl(o,t,e,r){if(e<5){const c=ya(e);for(const n of c){const i=(1-n.h)*.411,a=n.x*r,s=(n.z+.044)*r,f=.102*n.w*r,v=e<3?34:23;for(let m=0;m<v;m++){const h=Qt*(m+t())/v,d=Dt(h),S=Ee(h),V=.32+.52*t();o(a+f*d,s+f*S,.319*d,.319*S,{h:V,size:.089,life:1.68,delay:i,stretch:2.39,light:Wt,heat:1.21}),o(a+f*d,s+f*S,.61*d,.61*S,{h:.182*t(),size:.135,life:2.18,delay:i+.051,light:Wt,heat:.39})}}for(let n=0;n<84;n++){const i=Qt*(n+t())/84,a=Dt(i),s=Ee(i),f=.91+.184*t(),v=.17+.052*Ee(i*11);o(v*a,v*s,f*a,f*s,{h:.046+.069*t(),size:.109+.052*t(),life:1.68,delay:.041+.067*t(),spin:1.26*Ee(i*5),light:Wt,opacity:.73,heat:.45})}return}const l=r*qs;for(let c=0;c<5;c++){const[,,n,[i,a]]=$n(c,0).pts,s=Math.atan2(n[1]-a,n[0]-i);for(let f=0;f<9;f++){const v=s+(f-4)*.187;o(-i*l,-a*l,.203*Dt(v),.203*Ee(v),{h:.07+.09*t(),size:.071,life:.944,delay:.036,light:Wt,heat:.87})}}for(let c=0;c<92;c++){const n=Qt*(c+t())/92,i=Dt(n),a=Ee(n),s=l*(.35+.026*Ee(n*7)),f=.571+.091*t()+.062*Ee(7*n),v=.064+.043*t();o(i*s,a*s-.16*l,i*f,a*f,{h:.074+.061*t(),size:.126,delay:v,life:1.23,stretch:1.3,light:Wt,heat:.49}),c%2===0&&o(i*s,a*s-.16*l,i*f*.74,a*f*.74,{h:.144+.136*t(),size:.083,delay:v+.034,life:1.11,light:Wt,heat:.79})}}function dl(o,t,e){const r=e?1:3;for(let l=0;l<r;l++)for(let c=0;c<(e?5:9);c++){const n=(c-(e?2:4))*(e?.174:.156),i=(l-(r-1)*.5)*.33+.063*Ee(c*1.51),a=l*.102+.057*t();for(let s=0;s<3;s++){const f=t()-.5;o(n,i,f*.252,-.053-.11*t(),{h:.139+.286*t(),size:.093,life:e?.67:.991,delay:a,stretch:2.35,light:e?Wt:Ia,heat:.78})}}}function hl(o,t){const e=new lo;e.setAttribute("position",new Zo([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,2,3,0]);const r=["startAt","travel","sizeSpin","flame","soil"].map(p=>{const x=new no(new Float32Array(An*4),4);return x.setUsage(Eo),e.setAttribute(p,x),x}),[l,c,n,i,a]=r,s={value:0},f={value:1},v=new Ze({vertexShader:ol,fragmentShader:al,uniforms:{clock:s,glow:f,grains:{value:tl()}},depthWrite:!1,transparent:!0}),m=new _e(e,v);m.name="破土 · 卷尘",m.frustumCulled=!1,m.renderOrder=2,o.add(m);let h=0,d=0,S=63811;e.instanceCount=0;const V=()=>(S=Math.imul(1664525,S)+1013904223>>>0)/4294967296;function _(p,x,b,z,F=0,$=0,P="earth",k=0){if(!p||!Object.hasOwn(Pn,x)||!Number.isFinite(b)||b<=0||P==="sea"||P==="air")return;const g=Jr((z==null?void 0:z.x)||0,(z==null?void 0:z.z)||0),y=g?z.x/g:1,M=g?z.z/g:0,C=Pn[x],O=P==="rock"||P==="gate"?[.76,.84,.99]:P==="wood"?[1,.826,.62]:[1,1,1];function U(B,W,Z,w,{h:j,size:L,life:H,light:X,heat:Q,delay:I,stretch:oe=1.12,spin:ne=V()-.5,opacity:se=.871}){const fe=p.x+b*(y*B-M*W),Me=p.z+b*(M*B+y*W),ve=b*(y*Z-M*w),ye=b*(M*Z+y*w),Ae=t?t(fe,Me):p.y;if(Ae<-3&&B*B+W*W>.79)return;const he=s.value+I+.03*V(),qe=b*L*(.79+.46*V()),Ve=H*(.84+.308*V()),ee=_o(0,Ae,p.y-.205*b)+qe*.176,Y=t?_o(0,t(fe+ve,Me+ye)):p.y,K=_o(-.424*b,Qr(.407*b,Y-ee))*(x==="stars"||x==="meteor"?.36:.84);l.setXYZW(h,fe,ee,Me,he),c.setXYZW(h,ve,K,ye,Ve),n.setXYZW(h,qe,oe,b*j,ne),i.setXYZW(h,X[0]*Q,X[1]*Q,X[2]*Q,se),a.setXYZW(h,C[0]*O[0],C[1]*O[1],C[2]*O[2],V()),d=_o(d,he+Ve),e.instanceCount=_o(e.instanceCount,h+1),h=(h+1)%An}switch(x){case"rift":case"great":case"heaven":nl(U,V,x!=="rift",F);break;case"seal":il(U,V);break;case"nova":rl(U,V);break;case"stars":case"meteor":ll(U,V,x==="meteor");break;case"lotus":cl(U,V);break;case"palm":fl(U,V,$||1,k>0?k/b:1);break;case"nine":case"rain":dl(U,V,x==="nine");break}m.visible=e.instanceCount>0;for(const B of r)B.needsUpdate=!0}function R(){m.visible=!1,e.instanceCount=h=d=s.value=0}function u(p,x=!1){e.instanceCount&&(s.value+=p,f.value=x?.42:1,s.value>=d&&R())}return{strike:_,update:u,clear:R}}function ul(o){const e=new lo,r=new pt(1,1);e.index=r.index,e.setAttribute("position",r.attributes.position),e.setAttribute("uv",r.attributes.uv);const l=new no(new Float32Array(540*4),4),c=new no(new Float32Array(540*4),4);e.setAttribute("origin",l),e.setAttribute("velocity",c),e.instanceCount=0;const n={value:0},i=new Ze({uniforms:{clock:n},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock;
      attribute vec4 origin,velocity;
      varying vec2 disc; varying vec3 info; varying float veil;
      void main(){
        float age=clock-origin.w;
        float size=abs(velocity.w);
        float s=clamp(age/(1.65+size*.073),0.,1.);
        float radius=size*(.21+1.84*sqrt(s));
        vec3 pos=origin.xyz + velocity.xyz*(1.-exp(-age*2.2)) + vec3(1.65,1.96,0.)*age;
        vec4 v=modelViewMatrix*vec4(pos,1.);
        veil=smoothstep(radius*.21,radius*1.62,-v.z);
        v.xy+=position.xy*radius;
        disc=uv*2.-1.;
        info=vec3(s,velocity.w<0.?1.:0.,dot(origin.xyz+velocity.xyz,vec3(.14,.62,.41)));
        gl_Position=projectionMatrix*v;
        if(s>=1.||age<0.)gl_Position=vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      varying vec2 disc; varying vec3 info; varying float veil;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
      }
      void main(){
        float s=info.x;
        if(dot(disc,disc)>1.||veil<.01)discard;
        vec2 p=disc*2.45+info.z+vec2(.45*s,-s*1.9);
        float a=noise(p);
        p+=vec2(a-.5,.45-a)*.87;
        float n=.48*a+.27*noise(p*2.07)+.16*noise(p*4.6)+.09*noise(p*10.5);
        float alpha=(1.-smoothstep(.22,.96,length(disc)+.77*(n-.5)))*smoothstep(0.,.078,s)*pow(1.-s,1.38);
        vec3 ash=mix(vec3(.034,.022,.024),vec3(.68,.56,.42),smoothstep(.28,.84,n+.22*disc.y));
        ash=mix(ash,ash*vec3(.72,.92,1.22),info.y);
        float flame=smoothstep(.31,.86,n-.13*disc.y+.095);
        vec3 incandescence=vec3(5.6,1.48,.11)*flame*flame+vec3(2.1,1.7,.75)*pow(flame,6.);
        ash+=incandescence*exp(-s*6.8);
        gl_FragColor=vec4(ash,.76*alpha*veil);
      }`}),a=new _e(e,i);a.frustumCulled=!1,a.visible=!0,o.add(a);let s=0,f=.25;function v(d,S=1,V=!1){const _=S>5,R=_?96:Math.min(22,Math.ceil(S*8));for(let u=0;u<R;u++){const p=(u+Math.random())*6.283/R,x=Math.cos(p),b=Math.sin(p),z=_&&u%3===0,F=S*(.79+Math.random()*1.7),$=S*(.65+Math.random()*2.8),P=n.value+Math.random()*(_?.38:.18);l.setXYZW(s,d.x+x*S,d.y+Math.random()*S,d.z+b*S,P),c.setXYZW(s,$*x,S*(z?1.25+Math.random()*2.56:Math.random()*1.32),$*b,F*(V?-1:1)),f=Math.max(f,P+1.67+.073*F),e.instanceCount=Math.max(e.instanceCount,s+1),s=(s+1)%540}l.needsUpdate=c.needsUpdate=!0,a.visible=!0}function m(d){n.value+=d,n.value>=f&&h()}function h(){a.visible=!1,e.instanceCount=s=f=0}return{add:v,update:m,clear:h}}const{cos:fa,sin:at,PI:Ne,max:pl}=Math,vt=o=>Ye.smoothstep(o,0,1),As=[.18,1.43,1.73],Bo=[2.45,1.28,.32],St=(o,t,e)=>new me(o,t,e);function ml(o,t,e){const{phase:r,power:l,forward:c}=o.lunge,{x:n,z:i}=o.evade,a=(f,v,m)=>St(t.x-n*m-i*f,t.y+v,t.z-i*m+n*f),s=(c?2.7:2.1)*vt(r*4);for(const f of[-1,1]){for(let v=0;v<3;v++){const m=at(r*9+2*v+f),h=S=>a(f*(.14+.06*v+(.72+.21*v+.2*m)*S**1.5),.08+.14*v+(.18+.09*v)*at(Ne*S)+.1*S*m,-.32+.18*v+s*S*(1-.17*v+.09*m)),d=l*(1-v*.19);e(14,h,.27,v?As:Bo,.32*d),e(14,h,.026,[1.54,1.62,1.37],.65*d)}for(let v=0;v<12;v++){const m=(v*.618+r*1.63+f*.14+1)%1,h=f*(.24+.91*m+.17*fa(21*v)),d=.08+(.12+.37*at(6.6*v)**2)*at(Ne*m);e(4,S=>a(h*(1+S*.19),d+.08*S,s*(m+.1*S)),.033,Bo,.84*l*at(Ne*m))}}}const vl=St(0,1,0),Wo=Array.from({length:29},()=>St()),da=Array.from({length:29},()=>St()),Cn=(o,t)=>Wo[t],gl=(o,t)=>da[t],Tn=[1.24,2.12,2.36],ja=2.31;function xl(o,t,e,r,l,c,n){const i=o.size("sword");if(i<.001)return;const a=o.transition,s=St(0,.018,-1).normalize().applyQuaternion(e),f=t(0,-.064,-.35);if(!a){r.set(0,f,s,ja);return}const v=c?.28:1,m=n?n.localToWorld(St(.173,.018,.11)):t(.18,1,.09),h=a.to==="wings"||a.to==="zhaoye",d=St(),S=St();if((h||!a.to)&&!a.recall){const k=vt(h?a.phase/a.handoff:a.phase);if(S.lerpVectors(f,m,k),d.copy(s),h){const g=at(Ne*k);S.addScaledVector(s,1.57*g),S.y-=.24*g,d.y+=.37*g,d.normalize();for(const y of[-1,1])l(13,M=>t(y*(.06+.58*M*M),-.09+k*(.85+.27*M),-1.83*(1-M)+M*.43),.065,y<0?As:Bo,v*g)}r.set(0,S,d,ja*i,k*Ne);return}const V=a.recall??a,_=Ai(V),R=V.entry==="ground",u=t(0,1,0);u.y-=Pi(a);const p=o.jumpSpin<1?new Ho().setFromAxisAngle(vl,o.facing).slerp(e,vt((o.jumpSpin-.88)/.12)):e,x=Ci(V)-.102;function b(k,g,y){const M=Math.min(1,k/x),C=.63*M+.37*vt(M),q=vt(k/.12),O=at(Ne*C),U=2*Ne*C-1.12,B=1.09+(V.entry==="swap"?.5:.32)*O,W=vt(sn(V,k)/qi),Z=R?.46:-.25,w=1.03+(.21+.39*fa(U))*O+(Z-1.03)*vt((C-.52)/.48);g.set(B*fa(U),w-1,B*at(U)).applyQuaternion(p).add(u).lerp(m,1-q).lerp(f,W);const j=R?.26:.47,L=U+Ne-(Ne-1.12+j)*vt((C-.54)/.46);return y.set(at(L),.018+.32*at(2*Ne*C),-fa(L)).normalize().applyQuaternion(p).lerp(s,W).normalize(),.93*at(Ne*C)-.54*at(2*Ne*C)}const z=b(_,S,d);if(a.recall&&S.lerp(m,vt(Ti(a))),r.set(0,S,d,ja*i,z),a.recall)return;const F=v*at(Ne*Math.min(1,_/.24));if(F>.001)for(const k of[-1,1]){const g=.055+.22*_/.24;l(16,y=>{const M=k*Ne/2+Ne*(y+_*5);return St(g*fa(M),g*at(M),.13*_).applyQuaternion(p).add(m)},.026,Bo,F*1.55)}const $=v*vt(_/.1)*(1-vt((_-x)/.22));if($>0){for(let g=0;g<Wo.length;g++){const y=g/(Wo.length-1),M=pl(0,_-.23*(1-y)),C=ja*vt(M/.21);b(M,Wo[g],da[g]),Wo[g].addScaledVector(da[g],-.24*C),da[g].multiplyScalar((.51-.33*y)*C).add(Wo[g]),da[g].y+=.08*at(Ne*y)}const k=g=>g*(2-g);l(28,Cn,.138,As,$*.63,k),l(28,Cn,.021,Tn,$*1.28,k),l(28,gl,.019,Bo,$*1.36,k)}const P=sn(V,_);if(P>.54){const k=(P-.54)/.46,g=v*at(Ne*k);for(const y of[-1,1])l(16,M=>t(y*(.05+k*.51*at(Ne*M)),-.032+.08*k*at(Ne*M),-.26+(M-.5)*(.42+2.35*k)),.045,y<0?Tn:Bo,g)}}function yl(o){const t=new pt(1,1);t.rotateX(-Ne/2);const e=new Ze({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float strength;
    void main(){vec2 p=v*2.-1.;float a=1.-smoothstep(0.,1.,length(p));gl_FragColor=vec4(.016,.022,.035,strength*a);}`}),r=new _e(t,e);r.visible=!1,o.add(r);const l=St(),c=St(),n=St(0,1,0);return(i,a)=>{if(r.visible=a.visible&&!i.flying&&i.mode!=="swim"&&i.gap<1.9&&i.wading<.09,!r.visible)return;const s=r.position.copy(a.position);s.y-=i.gap;const f=(v,m)=>i.groundAt(l.set(s.x+v,s.y,s.z+m),s.y+.35);c.set(f(-.22,0)-f(.22,0),.44,f(0,-.22)-f(0,.22)),r.quaternion.setFromUnitVectors(n,c.normalize()),s.y+=.047,r.scale.set(1.06+i.gap*.62,1,1.41+i.gap*.68),e.uniforms.strength.value=.68*(1-vt(i.gap/1.9))}}function wl(){const o=new Uint8Array(4096);let t=9413;for(let r=0;r<o.length;r++)t=Math.imul(t,1664525)+1013904223>>>0,o[r]=t>>>24;const e=new ka(o,16,64);return e.wrapS=e.wrapT=ro,e.minFilter=e.magFilter=Jt,e.needsUpdate=!0,e}const _s=`
  uniform float phase, strength;
  varying vec2 polar;
  varying float fold;
`,bl=_s+`
  void main(){
    float a = uv.x * 6.2831853;
    float r = uv.y - .41;
    float wave = sin(5.*a - phase*6.) + .6*sin(8.*a + phase*9.) + .28*cos(17.*a - phase*13.);
    float radius = 1. + r + .044*wave + .036*sin(3.*a + phase*3.);
    float z = min(r, 0.)*.72 + .23*r + .07*wave;
    vec4 p = modelViewMatrix*vec4(radius*cos(a), radius*sin(a), z, 1.);
    fold = smoothstep(.65, 2.8, -p.z)*(.73 + .15*wave);
    polar = vec2(uv.x, r);
    gl_Position = projectionMatrix*p;
  }
`,kl=_s+`
  void main(){
    float edge = polar.y + .024*sin(113.0973*polar.x + phase*8.);
    float opacity = smoothstep(-.41,-.06,edge)*(1.-smoothstep(-.06,.14,edge));
    gl_FragColor = vec4(.016,.035,.11, opacity * fold * strength * .79);
  }
`,zl=_s+`
  ${Po}
  uniform sampler2D zBuffer, eddies;
  uniform vec2 pixel;
  vec4 noiseAt(vec2 p){
    return texture2D(eddies, (p+.5)/vec2(16.,64.))-.5;
  }
  float arc(float d, float width){
    // A fork resets at the end of its sector. Limit derivatives there so
    // the antialiasing kernel cannot draw a radial line down the seam.
    float aa = clamp(.58*fwidth(d), .0001, .035);
    float core = 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
    return core*min(1.,width/aa)+.18*exp(-abs(d)*68.);
  }
  void main(){
    float u = polar.x - phase*.105;
    float r = polar.y;
    // The radial shear winds the torn vapour around the same broken lip
    // as the current. Each octave turns at a slightly different speed.
    vec2 flow = vec2(u + .26*r + .09*r*r, r);
    vec4 a = noiseAt(flow*vec2(16.,7.) + vec2(-phase,phase*4.));
    vec4 b = noiseAt(flow*vec2(32.,21.) + a.rg*1.45 - phase*5.);
    vec4 c = noiseAt(flow*vec2(112.,66.) + b.rg*1.9 + phase*8.);
    float plume = .5 + .57*a.x + .31*b.z + .12*c.y;
    float cut = r-.26*a.y-.127*b.w-.055*c.z;
    float air = smoothstep(-.4,-.03,r)*(1.-smoothstep(.05,.585,r));
    float wisp = exp(-abs(cut)*9.) + .73*exp(-abs(cut-.17)*26.);
    vec3 mist = mix(vec3(.018,.068,.32),vec3(.16,.79,1.24),plume);
    vec3 color = mist*air*plume*(wisp+.05+.52*plume);

    vec4 drift = noiseAt(vec2(16.*u,phase*3.));
    vec4 wire = drift*.16 + noiseAt(vec2(32.*u,phase*7.))*.09
              + noiseAt(vec2(80.*u,phase*10.))*.047 + noiseAt(vec2(224.*u,phase*15.))*.026
              + noiseAt(vec2(464.*u,phase*18.))*.011;
    float d = r - wire.x;
    float spark = smoothstep(-.37,.24,drift.y);
    float gold = smoothstep(-.24,.16,drift.z);
    vec3 blue = vec3(.28,1.53,3.84), amber = vec3(4.1,1.34,.16);
    vec3 charge = mix(blue,amber,gold);
    color += (charge + vec3(.7))*arc(d,.006)*(.17+spark);
    color += mix(amber,blue,gold)*arc(r-wire.y,.0038)*(.86-.71*spark);
    // A fork begins exactly on the parent arc, then diverges and burns out.
    float f = fract(u*13.+drift.w*.29);
    float fork = d-(wire.z*1.9+.45)*f;
    color += charge*arc(fork,.0048)*(1.-f)*air;
    color += blue*arc(r+wire.w,.0031)*(.7-.65*gold);
    color += amber*arc(r-.34-wire.z*1.44,.003)*smoothstep(.025,.32,drift.w)*air;
    if(behindSurface(texture2D(zBuffer,gl_FragCoord.xy*pixel).r,.0000007))discard;
    gl_FragColor = vec4(color*strength*fold,1.);
  }
`;function Ml(o){const{fxScene:t,depth:e,pix:r}=o.userData.lightTrails,l={phase:{value:0},strength:{value:0}},c=new pt(1,1,128,5);function n(h,d,S){const V=new Ze({uniforms:{...l,...S},vertexShader:bl,fragmentShader:d,transparent:!0,depthWrite:!1,depthTest:!S,side:Ut,forceSinglePass:!0,blending:S?Co:A0}),_=new _e(c,V);return _.frustumCulled=!1,_.visible=!1,h.add(_),_}const i=n(o,kl),a=n(t,zl,{eddies:{value:wl()},zBuffer:{value:e},pixel:{value:r}});i.name="风雷翅 · 虚空内缘",a.name="风雷翅 · 雷涡";const s=new me,f=new Ho,v=new me(0,0,1),{smoothstep:m}=Ye;return function(d,S,{hero:V,show:_,reduced:R,blinkPhase:u=0,dashDir:p},x){const b=!_&&u>0&&u<.94&&(p==null?void 0:p.lengthSq())>.001;if(i.visible=a.visible=b,!b)return;const z=m(u,0,.21),F=m(u,.09,.37),$=m(u,.44,.91);l.phase.value=R?.13*u:u+.07*d,l.strength.value=z*(1-m(u,.58,.94))*(R?.28:1),s.copy(p).applyQuaternion(f.copy(x.quaternion).invert());const P=R?1.35:2.75-F-4.1*$;a.position.copy(V.position).y+=1.04,a.position.addScaledVector(p,P*(.52+.48*Math.abs(s.z))),s.multiplyScalar(3*s.z).add(v).normalize(),a.quaternion.setFromUnitVectors(v,s).premultiply(x.quaternion),a.scale.setScalar(R?2.75:1.6+z*.94+F*1.78+$*1.37),i.position.copy(a.position),i.quaternion.copy(a.quaternion),i.scale.copy(a.scale)}}const ft=(o=0,t=0,e=0)=>new me(o,t,e),{sin:ot,cos:Yt,PI:wo,min:Ga,max:Mt}=Math,rs=2*wo,ma=o=>Ga(1,Mt(0,o)),Bt=o=>ma(o)**2*(3-2*ma(o)),Ps=568,ni=1140,go=[.13,1.63,2.03],ia=[2.54,1.1,.26],Kt=[1.54,2.21,2.94],Cs=[.008,1.96,1.72],Za=[.008,.65,3.75],qn=.32;function Sl(o){const{fxScene:t,depth:e,pix:r}=o.userData.lightTrails,l={zBuffer:{value:e},pixel:{value:r},axis:{value:ft(0,0,-1)},drift:{value:ft()},clock:{value:0},flight:{value:0},rush:{value:0},flash:{value:0},dim:{value:1}};function c(v,m,h){const d=`
     uniform float clock,flight,rush,flash,dim;
     uniform vec2 pixel;
     uniform vec3 axis,drift;
   `,S=new Ze({uniforms:l,transparent:!0,depthTest:!1,depthWrite:!1,side:Ut,forceSinglePass:!0,blending:Co,vertexShader:d+m,fragmentShader:d+`
       ${Po}
       uniform sampler2D zBuffer;
       void depthTest(){if(behindSurface(texture2D(zBuffer,gl_FragCoord.xy*pixel).r,.0000007))discard;}
     `+h}),V=new _e(v,S);return V.visible=!1,V.frustumCulled=!1,t.add(V),V}const n=new lo().copy(new pt(1,1)),i=new Float32Array(ni*4);let a=18753;for(let v=0;v<i.length;v++)i[v]=((a=Math.imul(a,1664525)+1013904223)>>>0)/4294967296;n.setAttribute("seed",new no(i,4)),n.instanceCount=Ps;const s=c(n,`
  attribute vec4 seed;
  varying vec2 v;varying vec3 tint;
  void main(){
    vec3 p=mod(seed.xyz*58.-drift+29.,58.)-29.;
    vec3 view=mat3(viewMatrix)*p;
    vec3 dir=mat3(viewMatrix)*axis;
    float distance=length(p);
    float fade=(1.-smoothstep(19.,28.5,distance))*smoothstep(2.,7.,-view.z);
    float surge=flash*step(.9,dim);
    if(gl_InstanceID>=${Ps})fade*=surge;
    float k=seed.w;
    float thick=mix(.49,1.51,k);
    float len=(.54+flight*1.46+3.11*rush+8.62*flash+10.8*surge)*(.38+k*k);
    len=min(len,max(.5,-view.z*1.41));
    vec3 a=cross(dir,view);
    vec3 side=a*inversesqrt(max(.00001,dot(a,a)));
    float streak=seed.z>.876?1.:0.;
    float width=thick*max(.009,-view.z*pixel.y*2.85)*(1.+4.6*streak)*(1.+1.22*surge);
    view+=dir*position.y*len+side*position.x*width;
    float peripheral=smoothstep(.21,.74,length(view.xy)/max(.15,-view.z));
    fade*=.044+.956*peripheral;
    float power=(.087*flight+.344*rush+.62*flash+.15*surge)*fade*dim;
    vec3 color=mix(vec3(.48,.85,.91),vec3(.56,.42,.98),step(.0,view.x)*(.25+.53*flash));
    tint=color*power*(.3+1.52*k*k)*(1.-.78*streak);
    v=uv*2.-1.;
    gl_Position=projectionMatrix*vec4(view,1.);
  }`,`
    varying vec2 v;varying vec3 tint;
    void main(){
      depthTest();
      float f=max(0.,1.-abs(v.x));
      float l=max(0.,1.-v.y*v.y);
      gl_FragColor=vec4(tint*(f*f+pow(f,9.))*l*(1.+.52*v.y),1.);
    }`),f=c(new pt(1,1,112,17),`
    varying vec2 v; varying float light;
    void main(){
      float a=uv.x*6.2831853;
      float u=uv.y;
      float x=sin(a*5.-u*3.+clock*5.4)+.34*sin(a*15.+u*5.6-clock*7.);
      float cone=pow(u,.72);
      float r=.47+cone*(2.02+.89*rush+1.82*flash);
      r+=x*(.045+u*.23);
      float z=-.97+u*(4.65+.75*rush+1.63*flash);
      vec3 p=vec3(r*cos(a),r*sin(a),z+.156*x*u);
      vec4 q=modelViewMatrix*vec4(p,1.);
      light=smoothstep(1.35,4.05,-q.z);
      v=vec2(a,u);
      gl_Position=projectionMatrix*q;
    }`,`
    varying vec2 v;varying float light;
    void main(){
      depthTest();
      float a=v.x,u=v.y;
      float broad=.48+.24*sin(a*4.+clock*3.4)+.28*cos(a*9.-clock*4.2+u);
      float fine=.49+.21*sin(a*31.+u*3.+clock*2.)+.21*cos(a*55.+u*5.-clock*3.)+.09*cos(a*15.-clock*5.);
      float ridge=u-.33-.043*sin(7.*a+clock*4.);
      float first=exp(-21.*abs(ridge));
      float second=exp(-37.*abs(ridge-.088));
      float flutter=.64+.36*sin(43.*u-clock*19.+cos(5.*a));
      float haze=pow(max(0.,fine),3.)*(1.-smoothstep(.28,.95,u))*smoothstep(.01,.33,u);
      float flow=.052*flight+.44*rush+.9*flash;
      float density=(haze*(.17+.23*flutter)+(.44*first+.22*second)*broad*fine)*light*dim*flow;
      vec3 col=mix(vec3(.32,.92,1.17),vec3(.79,.63,1.24),smoothstep(-.2,.38,cos(a)));
      gl_FragColor=vec4(col*density,1.);
    }`);return{uniforms:l,vapor:f,streaks:s}}function Al(){const o=Array.from({length:256},()=>({at:ft(),drift:ft(),age:0,life:0,tone:Kt,gain:0})),t=[0,0];let e=0;function r(){for(const i of o)i.life=0;t.fill(0)}function l(i){for(const a of o)a.age<a.life&&(a.age+=i)}function c(i,a,s,f,v,m){const h=i.distanceTo(a),d=Ga(h*14,s*168),S=t[f]+d;for(let V=1;V<=S;V++){const _=(V-t[f])/d,R=o[e],u=e*2.39996,p=.19+.56*ot(e*1.31)**2;R.at.lerpVectors(i,a,_),R.drift.set(Yt(u)*p,ot(u*1.73)*p+.18,ot(u)*p),R.age=(1-_)*s,R.life=.48+.21*Yt(u*.71)**2,R.tone=e%5?v:Kt,R.gain=m*(.75+1.22*Yt(u*1.63)**2),e=(e+1)%o.length}t[f]=S-Math.floor(S)}function n(i,a,s){for(const f of o){if(f.age>=f.life)continue;if(s>=i.count)break;const{at:v,drift:m,age:h,tone:d}=f;i.setXYZ(s,v.x+m.x*h,v.y+m.y*h,v.z+m.z*h);const S=f.gain*(1-Bt(h/f.life));a.setXYZ(s++,d[0]*S,d[1]*S,d[2]*S)}return s}return{clear:r,advance:l,emit:c,writeParticles:n}}function Pl(o,t,e,r,l){const n=Array.from({length:49},()=>ft()),i=n.map(()=>ft()),a=new Float32Array(49),s=(m,h)=>a[h],f=(m,h)=>n[h],v=(m,h)=>i[h];return(m,h,d,S,V,_)=>{const R=7+11*d+9*S+18*V;let u=0,p=h;for(let F=1;F<e.length&&u<R;F++){const $=e[F];u+=p.distanceTo($.center),$.distance=u,p=$.center}if(u=Ga(R,u),u<.02)return;const x=(.58+.42*d+.28*S+.95*V)*_,b=.84+.16*d+.25*S+.77*V;let z=1;for(let F=0;F<=48;F++){const $=F/48,P=u*$;for(;e[z].distance<P;)z++;const k=e[z-1],g=e[z],y=(P-k.distance)/Mt(1e-4,g.distance-k.distance),M=n[F].lerpVectors(z===1?h:k.center,g.center,y),C=Bt((o.position.distanceTo(M)-.65)/1.8),q=V?1+V*(.54*Math.exp(-((P-1.4)**2))-.27*Bt(P/5)):1;a[F]=C*(.58+.42*Bt(P/.65))*(1-Bt($))*q}t(48,f,.69*b,Za,.31*x,s),t(48,f,.32*b,Cs,.82*x,s),t(48,f,.09*b,Kt,1.46*x,s);for(let F=0;F<2;F++){for(let $=0;$<=48;$++){const P=u*$/48,k=P*(1.12-.26*F)/b-m*(3.2+F)+F*wo,g=(.16+.13*Bt(P/3))*Bt(P/1.45)*a[$]*b;i[$].copy(n[$]).addScaledVector(r,Yt(k)*g).addScaledVector(l,ot(k)*g*.72)}t(48,v,.119*b,F?Za:Cs,.42*x,s),t(48,v,.032*b,Kt,.89*x,s)}}}function Cl(o,t,e){const{uniforms:r,vapor:l,streaks:c}=Sl(o),n=r.axis.value,i=ft(),a=ft(),s=ft(),f=ft(),v=ft(),m=ft(0,1,0),h=ft(0,0,1),d=new At,S=[],V=Al(),_=Pl(t,e,S,s,f),u=Array.from({length:96},()=>({center:ft(),left:ft(),right:ft(),age:0,distance:0}));let p,x,b=!1,z=0,F=0;function $(){for(;S.length;)u.push(S.pop());V.clear()}function P(){b=!1,z=F=0,l.visible=c.visible=!1,$()}function k(g,y,M,C,q,O=0){var Ve,ee,Y;const{hero:U,show:B,reduced:W,dashDir:Z,blinkPhase:w=0}=M,j=ma(M.sprint||0),L=ma(M.blink??M.fly??0),H=((Ve=M.motion)==null?void 0:Ve.mode)??"sword";if((p!==H||x!==((ee=M.motion)==null?void 0:ee.epoch))&&(p=H,x=(Y=M.motion)==null?void 0:Y.epoch,P()),B||M.backlit||M.wheelLifted||M.motion&&(!M.motion.flying||M.motion.transition)){P();return}const X=W?.39:1,Q=U.position;a.subVectors(Q,i);const I=w>0?Mt(125,Dn(y)):125;(!b||a.lengthSq()>I**2)&&(P(),a.setScalar(0),n.set(0,0,-1).applyQuaternion(U.quaternion)),i.copy(Q),b=!0;const oe=a.length();L>.01&&(Z==null?void 0:Z.lengthSq())>.001?n.copy(Z).normalize():oe>.024&&n.copy(a).normalize();const ne=ma(Mt(M.run||0,oe/Mt(.001,y*56))),se=W||!U.visible||p!=="sword"?0:M.swordJet||0,fe=Mt(L,se*.68,W?0:(M.dragonRush??0)*.8),Me=Mt(ne,j,fe);w?z=0:F>.52&&j<.52&&(z=.57),F=j,z=Mt(0,z-y*2.8),r.clock.value=g,r.flight.value=ne,r.rush.value=j,r.flash.value=fe;const ve=O*(1-fe);r.dim.value=X*(1-.82*ve);const ye=W?0:fe;if(r.drift.value.addScaledVector(a,.43-.29*fe-.07*ye),r.drift.value.set(r.drift.value.x%58,r.drift.value.y%58,r.drift.value.z%58),c.visible=Me>.046,c.geometry.instanceCount=ye>0?ni:Ps,l.visible=Me>.21,v.copy(Q).y+=.88,s.crossVectors(n,Math.abs(n.y)>.974?h:m).normalize(),f.crossVectors(s,n).normalize(),d.makeBasis(s,f,n.clone().negate()),l.position.copy(v),l.quaternion.setFromRotationMatrix(d),!U.visible||M.transform||p!=="sword"&&!q)S.length&&$();else{V.advance(y);for(const G of S)G.age+=y;for(;S.length>1&&(S.at(-1).age>.66||S[0].age>=qn);)u.push(S.pop());const K=S[0],A=p==="wings",D=!K||(A?Mt(K.left.distanceToSquared(q[0].tip),K.right.distanceToSquared(q[1].tip)):K.center.distanceToSquared(C))>4e-4,T=X*(1-.26*(M.scenic??0))*(1-.3*ve);if(D){const G=u.pop()||S.pop();if(G.center.copy(C),G.age=G.distance=0,A&&(G.left.copy(q[0].tip),G.right.copy(q[1].tip)),K){const J=Ga(K.age,.08);A?(V.emit(K.left,G.left,J,0,go,T),V.emit(K.right,G.right,J,1,ia,T)):V.emit(K.center,C,J,0,Cs,1.28*T)}S.unshift(G)}if(S.length>1){const G=(1-Bt(S[0].age/qn))*T;if(!A)_(g,C,ne,j,Mt(L,se),G);else{const J=S.length-1,ce=(.62+.43*ne+1.13*L+.39*j)*G,de=(re,ke)=>(1-Bt(re))*(1-Bt(S[ke].age/.66));for(const re of["left","right"]){const ke=re==="left"?go:ia,E=(te,ae)=>S[ae][re];e(J,E,.082+.051*j,ke,ce,de),e(J,E,.31+.28*L,ke,ce*(.24+.17*j+.23*L),de)}}}}if(Mt(Me,z)<.056)return;const Ae=(.15*ne+.62*j+1.24*fe)*X*(1-.86*ve),he=(K,A,D)=>v.clone().addScaledVector(s,Yt(K)*A).addScaledVector(f,ot(K)*A).addScaledVector(n,D);if(se){const K=M.swordPhase;for(const A of[-1,1])for(let D=0;D<2;D++){const T=G=>{const J=.12+G*(1.8+D*.7)+.19*ot(G*5-K*11)*G,ce=-.92+G*(.53+D*.94)+.28*ot(G*5+K*8+D)*G;return v.clone().addScaledVector(n,1.17-7.35*G).addScaledVector(s,A*J).addScaledVector(f,ce)};e(22,T,.36,D?Za:go,.51*se),e(22,T,.106,D?go:Kt,.97*se),e(22,T,.036,Kt,1.24*se)}for(let A=0;A<38;A++){const D=(.618*A+K*(1.35+.4*ot(A)))%1,T=A*2.4+D*.38,G=.7+.43*Yt(A*5.4)+1.36*D;e(4,ce=>he(T+.11*ce,G+ce*.3,1.15-6.6*D-ce*(.53+.29*Yt(A))),.044,A%3?Kt:ia,se*ot(wo*D)**2*1.45)}for(let A=0;A<2;A++){const D=(K-.21*A)/.53;if(D<=0||D>=1)continue;const T=se*ot(wo*D)*(1-.32*A);for(const G of[-1,1]){const J=ce=>{const de=(G<0?wo:0)+(ce-.5)*2.72,re=.63+2.55*D+.045*ot(de*5+D*4);return he(de,re,.98-4.65*D-.39*Yt(wo*ce))};e(30,J,.5,Za,.48*T),e(30,J,.19,go,.79*T),e(30,J,.055,Kt,1.03*T)}}}const qe=L>.09?26:Mt(j,se)>.04?16:8;for(let K=0;K<qe;K++){const A=(K*.381966+g*(1.31+.32*ot(K*16.7)))%1,D=K*2.39996+.17*ot(g*2.8+K),T=.95+.71*A+.46*ot(K*37.1)**2,G=de=>{const re=.42*A+.58*de,ke=T*(.42+re**1.52*2.27)+.32*L*re;return he(D+.73*re+.08*ot(re*9+K+3*g),ke,1.45-7.25*re)},J=se>0||Yt(D)<0?go:ia,ce=Ae*ot(A*wo);e(12,G,.012+.017*fe,K%3?J:Kt,.88*ce),K%2&&e(12,G,.109+.068*fe,J,.113*ce)}if(z>.01)for(let K=0;K<2;K++){const A=1.17+5.68*(1-z)+K*.56,D=1-4.2*(1-z),T=K?go:ia,G=J=>he(J*rs,A*(1+.028*ot(J*rs*7+g*13+K)),D+.137*ot(J*rs*5+K));e(57,G,.038,T,.71*z*X,!1),e(57,G,.221,T,.13*z*X,!1)}}return{draw:k,clear:P,writeParticles:V.writeParticles}}const Ce=(o=0,t=0,e=0)=>new me(o,t,e),{cos:ht,sin:pe,PI:rt,pow:ii,max:bo,min:Ts}=Math,zo=o=>Ts(1,bo(0,o)),xo=o=>zo(o)*zo(o)*(3-2*zo(o)),Lt=[.18,1.43,1.73],Da=[.83,.51,2.5],bt=[2.45,1.28,.32],Fa=[.26,1.83,1.58],yo=[2.7,.39,.08],Tl=Ce(),Va=Ce(),ri=Ce(),li=`${Po}
uniform sampler2D opaqueDepth;
uniform vec2 invScreen;
void occlude(){if(behindSurface(texture2D(opaqueDepth,gl_FragCoord.xy*invScreen).r,.0000008))discard;}`;function ci(o){const{depth:t,pix:e}=o.userData.lightTrails;return{opaqueDepth:{value:t},invScreen:{value:e}}}function ql(o,t){const e=new Xo,r=57e3,l=new Zt(new Float32Array(r*3),3),c=new Zt(new Float32Array(r*4),4),n=new Zt(new Uint16Array(r*3),1);for(const h of[l,c,n])h.setUsage(Eo);e.setAttribute("position",l),e.setAttribute("ink",c),e.setIndex(n);const i=new Ze({vertexShader:"attribute vec4 ink;varying vec4 pigment;void main(){pigment=ink;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:ci(o),fragmentShader:li+"varying vec4 pigment;void main(){occlude();float f=max(0.,1.-abs(pigment.w));gl_FragColor=vec4(pigment.rgb*(f*f*.46+pow(f,10.)),1.);}",transparent:!0,side:Ut,blending:Fs,blendSrc:so,blendDst:so,blendEquation:C0,blendSrcAlpha:Ds,blendDstAlpha:so,depthWrite:!1,forceSinglePass:!0}),a=new _e(e,i);a.frustumCulled=!1,a.renderOrder=8,o.userData.lightTrails.fxScene.add(a);let s=0,f=0;const v=(h,d,S,V,_=1,R=!0)=>{if(s+2*h+2>r||_<=0)return;const u=typeof R=="function"?R:null;let p=d(0,0),x=p;for(let b=0;b<=h;b++){const z=b/h,F=b<h?d((b+1)/h,b+1):x,$=u?u(z,b):R?ii(bo(0,pe(rt*z)),.57):1;Va.crossVectors(Tl.subVectors(F,p),ri.subVectors(t.position,x)).normalize().multiplyScalar(S*($+.012));const P=_*(u?$:$*.88+.12);for(let k=-1;k<=1;k+=2)l.setXYZ(s,x.x+k*Va.x,x.y+k*Va.y,x.z+k*Va.z),c.setXYZW(s,V[0]*P,V[1]*P,V[2]*P,k),s++;b&&(n.setXYZ(f,s-4,s-3,s-2),n.setXYZ(f+3,s-3,s-1,s-2),f+=6),p=x,x=F}};function m(){a.visible=f>0,a.visible&&(ao(l,s),ao(c,s),ao(n,f)),e.setDrawRange(0,f),f=0,s=0}return{path:v,flush:m}}function Ll(o,t,e,r){const l=hl(o,e),{path:c,flush:n}=ql(o,t),i=ul(o),a=Br(o,t),s=Kr(o,t),f=Gr(o,t),v=Li(92);o.add(v.root);const m=[],h=[],d=[],S=new Xo,V=new Zt(new Float32Array(2800*3),3),_=new Zt(new Float32Array(2800*3),3);S.setAttribute("position",V.setUsage(Eo)),S.setAttribute("color",_.setUsage(Eo));const R=new P0(S,new Ze({transparent:!0,depthWrite:!1,blending:Fs,blendSrc:so,blendDst:so,blendSrcAlpha:Ds,blendDstAlpha:so,vertexColors:!0,vertexShader:"varying vec3 tint;void main(){tint=color;vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(148./-v.z,1.5,9.);}",uniforms:ci(o),fragmentShader:li+"varying vec3 tint;void main(){occlude();float f=max(0.,1.-length(gl_PointCoord-.5)*2.);gl_FragColor=vec4(tint*f*f,1.);}"}));R.frustumCulled=!1,o.userData.lightTrails.fxScene.add(R);function u(P,k="hit",g=1){const y=k==="enemy"?yo:k==="dash"?Da:k==="ready"?Lt:bt;h.length>=22&&h.shift(),m.length>2700&&m.splice(0,65),h.push({origin:P.clone(),age:0,tone:y,scale:g,kind:k});for(let M=0;M<(k==="nova"?220:65);M++){const C=Ce(Math.random()-.5,Math.random()-.47,Math.random()-.5).normalize().multiplyScalar((3+Math.random()*25)*g);m.push({position:P.clone(),velocity:C,tone:y,age:0,life:.4+Math.random()*.85})}}function p(P,k,g,y,M,C=0,q=0){c(90,O=>Ce(ht(O*rt*2)*k,C+q*pe(O*rt*2)*k,pe(O*rt*2)*k).add(P),g,y,M,!1)}const x=Cl(o,t,c),b=yl(o),z=ji(o,t,c),F=Ml(o);function $(P,k,g){var he,qe,Ve;if(i.update(k),l.update(k,g.reduced),s.draw(P,k,g,c,v),f.draw(P,k,g,c),a.draw(g.ritual,c),g.hero.visible&&g.palms&&g.stance){const ee=g.stance==="lotus"?[.044,1.68,2.24]:g.stance==="stars"||g.stance==="rift"?Da:g.stance==="nova"||g.stance==="seal"||g.stance==="palm"?bt:Fa,Y=g.stance==="geng",K=xo(Y?(g.phase-.8)*5:(g.phase-.52)*2.35),A=xo(g.phase*7)*(1-K)*(g.reduced?.38:1),[D,T]=g.palms.map(G=>G.localToWorld(Ce(0,-.096,0)));for(const[G,J]of[D,T].entries()){if(!G&&(Y||g.stance==="nine"||g.stance==="rift"))continue;const ce=(G?1:-1)*P*5.2;for(let de=0;de<3;de++){const re=ke=>{const E=ce+ke*5.3+de*2.094,te=(.057+.072*ke+.014*pe(E*4))*A;return Ce(ht(E)*te,pe(E)*te,.068*pe(E*1.5+ce)).applyQuaternion(t.quaternion).add(J)};c(20,re,.004,ee,A*(Y?.78:1.89)),c(16,re,.018,ee,A*(Y?.12:.34))}}!Y&&D.distanceTo(T)<.74&&c(26,G=>D.clone().lerp(T,G).add(Ce(0,pe(G*rt)*.075*pe(G*10+P*8),0)),.008,ee,A*1.23)}let{hero:y,head:M,goal:C,boss:q,windup:O,run:U,fly:B,shot:W,giant:Z,charge:w,echo:j,enemy:L,show:H}=g;const X=y.position,Q=y.quaternion,I=(ee,Y,K)=>Ce(ee,Y,K).applyQuaternion(Q).add(X);if(b(g.motion,y),y.visible&&!H&&!g.transform&&xl(g.motion,I,Q,v,c,g.reduced,g.spine),(he=g.motion.lunge)!=null&&he.power&&y.visible&&!H&&!g.reduced&&ml(g.motion,X,c),g.swordRush>0&&y.visible&&!H&&!g.reduced){const ee=g.swordRush;for(const Y of[-1,1])c(18,K=>I(Y*(.085+.45*K*K),-.08+.09*pe(K*rt)+.14*K*K,-1.25+K*(2.5+1.52*ee)),.052,Lt,.92*ee)}const oe=g.motion.takeoff;if(oe&&!g.motion.gear&&!g.reduced&&y.visible){const ee=oe.age/.4,Y=oe.point;for(const K of[-1,1])c(13,A=>{const D=-oe.side*.1+K*(.029+.24*ee+.15*A),T=.21+A*(.34+.77*ee),G=(.046+.13*ee)*pe(rt*A);return Ce(Y.x+D*ht(oe.yaw)+T*pe(oe.yaw),Y.y+.042+G,Y.z-D*pe(oe.yaw)+T*ht(oe.yaw))},.092+.086*ee,[.89,.93,.77],(1-ee)**2*.36)}const ne=y.visible&&!H&&!g.transform&&g.motion.mode==="sword"&&!g.motion.transition?1-xo(bo(U,B,g.swordJet)*3):0;for(let ee=-1;ne>0&&ee<=1;ee+=2)c(19,Y=>I(ee*(.03+.1*Y)+.04*pe(Y*5+P*9),-.09+.028*pe(Y*6+2*ee+P*4),-.76+Y*1.81),.095,Lt,.85*ne*(1-.65*(g.scenic??0)));if(g.dragonRush>0&&!g.reduced&&!H)for(const ee of[-1,1])for(let Y=0;Y<3;Y++){const K=A=>I(ee*(1.1+.92*Y+3.1*pe(A*1.9)+1.2*A*A),-2.35+.54*Y+.61*pe(A*5+P*4+Y)+2.2*A,-4.3+Y*1.5+(24+6*Y)*A);c(26,K,.19,Lt,.16*g.dragonRush),c(26,K,.042,Y===1?bt:Lt,.82*g.dragonRush)}const se=z.draw(P,k,g);F(P,k,g,t);const fe=r.update(k,P,H||g.wheelLifted||!g.motion.flying?null:X,g.reduced,g.blinkPhase>0||g.dragonRush>0,y.rotation.y);x.draw(P,k,g,g.motion.mode==="sword"?v.pommel:X,se,fe);const Me=zo(g.sprint||0),ve=zo(g.blink??B??0),ye=g.reduced?.42:1;if(I(0,1.2,0),W)for(let ee=0;ee<W.blades.length;ee++){const Y=W.blades[ee],K=Y.delay;let A=W.starts[ee];if(!A){const Le=(ee/8-.5)*2.95;if(A=I(2.6*pe(Le),1.16+1.55*ht(Le)+.055*pe(P*3+ee),-1.1),W.time>=K){const He=K?g.prevPos.clone().lerp(X,1-(W.time-K)/k):W.origin;W.starts[ee]=A.sub(X).add(He)}}const D=Y.duration,T=zo((W.time-K)/D);if(T>=1)continue;const G=C.clone().add(Ce(Y.x,0,Y.z)),J=Ce((ee%2?1:-1)*(ee%7+2),1.3+ee*11%9,0).applyQuaternion(W.orientation),ce=(qe=W.blinkMotion)==null?void 0:qe.call(W,K,Ce()),de=(Ve=W.blinkMotion)==null?void 0:Ve.call(W,K+D,Ce()),re=Le=>{const He=A.clone().lerp(G,Le).addScaledVector(J,pe(Le*rt));return W.blinkMotion&&He.add(W.blinkMotion(K+D*Le,ri)).addScaledVector(ce,Le-1).addScaledVector(de,-Le),He},ke=re(T),E=re(T+.01).sub(ke).normalize(),te=(1.87+.19*ht(ee*.73))*(1.24+2.8*pe(T*rt));v.set(ee+1,ke,E,te,ee%5*.38-.8);const ae=bo(0,T-.23),xe=Le=>re(ae+(T-ae)*Le);c(9,xe,.115+.27*T,ee%4?Fa:bt,1.36),c(7,xe,.66,Fa,.28)}if(Z&&!Z.nova){const ee=Z.time/Z.life,Y=Ts(115,bo(26,C.distanceTo(X)*.81)),K=xo((ee-.49)/.48),A=Ce(.68-.49*K,1,0).normalize().applyAxisAngle(Ce(0,1,0),t.rotation.y),D=Ce(A.y,-(.68-.49*K)*A.y,0).applyAxisAngle(Ce(0,1,0),t.rotation.y),T=C.clone().addScaledVector(A,Y*(.84-.48*K));v.set(73,T,A.clone().negate(),Y*xo(ee*3.9),P*.83);for(let G=0;G<7;G++){const J=Y*(.064+.039*pe(G*7.1));c(33,ce=>T.clone().addScaledVector(A,(ce-.49)*Y).addScaledVector(D,pe(ce*7+G+P*3)*J).add(Ce(0,0,ht(ce*7+G+P*3)*J)),Y*.0035,G%3?Lt:bt,1.5)}c(6,G=>T.clone().addScaledVector(A,(G-.49)*Y),Y*.034,Lt,.78)}if(g.ward){const ee=Ce(0,16.4,-136.8),Y=g.ward.charge,K=3.7+pe(P*1.8)*.22+Y*1.42,A=(D,T)=>Ce(K*T*ht(D),K*T*pe(D),.055*pe(5*D)).add(ee);for(const D of[.68,.75,.98,1.05])c(72,T=>A(T*2*rt,D),.061+.07*Y,bt,.7+Y,!1);for(let D=0;D<12;D++){const T=rt*D/6+P*.43;c(5,G=>A(T+G*.41,.85+.16*ht(G*rt*2)),.091,bt,1.3),c(6,G=>A(T+G*2.62,.72),.039,Lt,.8)}Y>0&&(p(g.ward.mark,8,.22,yo,1.8),p(g.ward.mark,8*(1-Y),.12,bt,2),c(32,D=>ee.clone().lerp(g.ward.mark,D).add(Ce(.22*pe(62*D+P*13),7*pe(rt*D),.1)),.11,yo,Y))}if(w>0||g.danger){const ee=g.mark;p(ee,g.radius,.34,yo,1.6),p(ee,g.radius*(1-zo(w)),.22,bt,1.4);for(let Y=0;Y<3;Y++)p(ee,g.radius,.095,yo,.85,Y*.9-.9);c(28,(Y,K)=>M.clone().lerp(ee,Y).add(Ce(.16*pe(K*73+Math.floor(P*17)),3.1*pe(Y*rt),0)),.26,yo,w*.95)}if(j&&j.start.distanceToSquared(j.end)>.01){const ee=j.left/j.life,{end:Y}=j,K=Y.clone().sub(j.start).normalize(),A=K.clone().cross(Math.abs(K.y)>.96?Ce(0,0,1):Ce(0,1,0)).normalize(),D=A.clone().cross(K).normalize();for(let T=0;T<6;T++)c(78,(G,J)=>j.start.clone().lerp(Y,G).addScaledVector(A,ht(G*19+T*1.047+P*2)*(.53+.84*ee)+(T%2?.34*pe(J*42.68+Math.floor(P*16)*4+T):0)).addScaledVector(D,pe(G*19+T*1.047+P*2)*(.53+.84*ee)+.11*ht(J*47+P*5+T)).add(Ce(0,.91,0)),.112,T%2?Da:Lt,.84*ee*ye*xo(Y.distanceTo(j.start)/45));p(j.start,1.4,.18,Da,ee*1.5,.2)}g.expose>0&&(p(C,5.9,.22,bt,1.65,0,.24),p(C,6.75,.1,Lt,1.2,0,-.23));let Ae=0;for(let ee=d.length-1;ee>=0;ee--){const Y=d[ee];Y.age+=k;const K=Y.age/Y.life;if(K>=1){d.splice(ee,1);continue}const A=Y.r*(1-(1-K)**3),D=(g.reduced?.41:1.28)*(1-K)**2;c(28,T=>Ce(A*ht(T*rt*2),A*(.14+.06*pe(T*rt*6)),A*pe(T*rt*2)).add(Y.origin),.052*Y.r,Y.tone,D,!1)}for(let ee=h.length-1;ee>=0;ee--){const Y=h[ee];if(Y.age+=k,Y.age>=1){h.splice(ee,1);continue}let K=Y.age;if(Y.kind==="nova")for(let A=0;A<30;A++){const D=Ce(pe(137*A),ht(A*7.132),ht(56*A)).normalize();c(5,T=>Y.origin.clone().addScaledVector(D,Y.scale*(2+T*5+12*K)*(1-.3*pe(A))*Math.sqrt(K)),.24*(1-K),A%3?bt:Lt,1.6*(1-K))}if(p(Y.origin,(1-(1-K)**3)*11*Y.scale,.5*Y.scale,Y.tone,(1-K)*2),Y.kind==="thunder"||Y.kind==="enemy")for(let A=0;A<5;A++)c(45,(D,T)=>Ce((.35+D*3)*pe(T*82+A+~~(P*14)),D*85,(1+D*2)*pe(T*6+A)).add(Y.origin),.42,Y.tone,3*(1-K))}for(let ee=m.length-1;ee>=0;ee--){const Y=m[ee];if(Y.age+=k,Y.age>Y.life){m.splice(ee,1);continue}if(Y.position.addScaledVector(Y.velocity,k),Y.velocity.y-=k*6,Ae<2800){V.setXYZ(Ae,Y.position.x,Y.position.y,Y.position.z);const K=4*(1-Y.age/Y.life);_.setXYZ(Ae++,Y.tone[0]*K,Y.tone[1]*K,Y.tone[2]*K)}}Ae=x.writeParticles(V,_,Ae);for(let ee=0;ee<176&&Ae<2800;ee++){V.setXYZ(Ae,X.x+pe(ee*61.28+P*.095)*8,X.y+pe(ee*66.17+P*.37)*6,X.z+pe(ee*31+P*.16)*8);const Y=ii(bo(0,pe(P*1.3+ee)),5)*(1-.73*bo(Me,ve));_.setXYZ(Ae++,Y*3,Y*1.7,Y*.7)}ao(V,Ae),ao(_,Ae),S.setDrawRange(0,Ae),v.flush(),n()}return{draw:$,wingBeat:z.beat,burst:u,contact(P,k,g){d.length>=112&&d.shift();const y=g==="meteor"?yo:g==="nine"||g==="rain"?Fa:bt;d.push({origin:P.clone(),age:0,life:Ts(.65,.28+.004*k),r:k,tone:y}),m.length>2760&&m.splice(0,12);for(let M=0;M<12;M++){const C=M*2.4,q=Ce(ht(C),.24+.92*Math.random(),pe(C)).multiplyScalar(k*(1+Math.random()));m.push({position:P.clone(),velocity:q,tone:y,age:0,life:.24+.33*Math.random()})}},scatter(P,k,g,y,M){["earth","wood","rock","gate"].includes(M)&&l.strike(P,k,g,y,0,0,M,0)},strike(P,k,g,y,M=0,C="air",q=0,O=0){["earth","wood","rock","gate"].includes(C)&&l.strike(P,k,g,y,M,q,C,O),!(k==="palm"||k==="lotus"||k==="meteor"||k==="heaven")&&(k==="seal"||k==="stars"?f.strike(P,k,g,y,C==="sea"):s.strike(P,k,g,y,M,C==="sea"))},dust:i.add,clear(){i.clear(),l.clear(),s.clear(),f.clear(),a.clear(),x.clear(),z.clear(),r.reset(),h.length=m.length=d.length=0}}}const fi=`(function(){"use strict";const j=Math.PI*2,M=32e3;function L(){let b=48707;const h=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,e=(t,n)=>t+h()*(n-t),v={};let f;const r=t=>{f=new Float32Array(Math.ceil(M*t))};function i(t,n=.176){const a=Math.min(f.length,Math.round(M*.27));let c=0,l=0;for(let g=0;g<f.length;g++)g<a&&(c+=f[g]*f[g]),l=Math.max(l,Math.abs(f[g]));const m=Math.min(.95/Math.max(l,.001),n/Math.sqrt(c/a+1e-6));for(let g=0;g<f.length;g++)f[g]*=m*Math.min(1,(f.length-g)/620);v[t]=f}function s(t,n,a,c,l,m=.002,g=6,B=.032){let x=0,k=1,S=a-c;const z=Math.exp(-g/(n*M)),C=Math.exp(-1/(B*M)),R=Math.floor(t*M),W=Math.min(f.length-R,Math.ceil(n*M));for(let u=0;u<W;u++){x+=(c+S)*j/M;const q=Math.min(1,u/(m*M),(W-u)/110);f[R+u]+=Math.sin(x)*k*q*l,k*=z,S*=C}}function o(t,n,a,c,l,m=.003,g=5){const B=Math.floor(t*M),x=Math.min(f.length-B,Math.ceil(n*M)),k=Math.exp(-g/(n*M)),S=(c/a)**(1/x);let z=0,C=0,R=1,W=a*j/M;for(let u=0;u<x;u++){const q=W/(1+W);z+=q*(h()*2-1-z),C+=q*.35*(z-C),f[B+u]+=l*R*(z-C)*Math.min(1,u/(m*M),(x-u)/120),R*=k,W*=S}}function d(t,n,a,c=0){o(t,.078,n*3.6,n,a*.75,9e-4),s(t,.129,n*1.21,n,a*.26,.0011,7,.008),s(t+.001,.083+.36*c,n*2.46,n*2.4,a*(.08+c*.13),.0014),c&&s(t+.001,.22,n*3.74,n*3.73,a*.052*c,.001)}r(3.45),s(0,1.78,151,47,.49,.006,5,.069),s(.04,2.1,104,84,.155,.025,5,.27),s(.163,2.47,61,37,.174,.058,6,.69),s(.07,.89,236,122,.12,.005,7,.182),o(0,.18,9400,255,.51,.002),o(.005,.92,860,138,.68,.009),o(.031,3.32,279,58,1.4,.078,4.9);for(let t=0;t<10;t++)o(.12+t*.119+e(0,.052),.74,e(145,408),68,.62/(1+t*.25),.039);i("pressure",.264),r(1.57),o(0,.19,980,4890,.38,.009),o(.034,.33,5450,545,.31,.012),s(.012,.23,2110,330,.096,.009,4.6,.044);for(const[t,n,a]of[[1,.093,1.39],[1.009,.071,1.1],[2.51,.047,.93],[4.03,.026,.57],[6.01,.014,.27]])s(.033,a,831*t,733*t,n,.002,6,.017);i("steel",.136),r(1.75),o(.001,.219,3600,138,.71,.002),s(0,.34,378,119,.26,.001),s(.014,.24,530,310,.119,.002);for(let t=0;t<14;t++){const n=.028+t*t*.0031+e(0,.029),a=e(200,460);d(n,a,e(.29,.49)),o(n,.081,e(1500,5300),430,e(.26,.58),.001)}for(let t=0;t<11;t++){const n=.09+t*.025+t*t*.0017;s(n,.11,348-t*15,297-t*12,.089,.004)}s(.633,.72,157,69,.267,.019),o(.608,1.124,630,285,.65,.036),o(.652,.97,5680,1370,.196,.057),i("wood"),r(2.32),o(0,.16,1830,393,.89),o(.032,1.86,634,140,1.06,.022),s(.005,.85,177,77,.37,.007);for(let t=0;t<36;t++){const n=(t+h())/36,a=.036+1.57*n*n;d(a,e(243,1130),(.46-.25*n)*h()),o(a,.12,e(950,2820),350,.173*(1-n*.74))}i("earth"),r(3.21),o(0,.308,2900,520,.92,.003),s(0,.39,323,128,.24,.004),s(.028,1.12,124,57,.259,.019),o(.004,2.87,511,86,1.34,.039,4.26);for(let t=0;t<35;t++){const n=(t+h())/35,a=.051+n**1.45*2.03,c=.83*(1-.83*n)*e(.56,1),l=e(61,154);s(a,.325,l*1.7,l,.289*c,.003),o(a,.39,l*5,l*.6,c*1.22),d(a+.026,e(230,770),c*.62)}i("rock"),r(2.96),o(0,.31,2150,284,.863,.001),s(0,.86,141,83,.35,.004),s(.033,.36,316,257,.12);for(let t=0;t<5;t++){const n=.078+t*.11+e(0,.043);o(n,.679,799,113,.679,.011),s(n,.47,189,e(65,128),.151,.003)}for(let t=0;t<46;t++){const n=(t+h())/46,a=.117+n*n*2.02;d(a,e(330,1340),e(.13,.48)*(1-.71*n),1)}o(.333,2.49,1260,251,.49,.041,5),i("gate",.144),r(3.47),o(0,.38,1920,370,.92,.004),s(.006,.76,201,61,.287,.015),o(.036,1.18,338,1300,1.19,.121),o(.114,3.08,1470,327,.77,.277,3.93),o(.169,2.9,8460,1680,.31,.308,4);for(let t=0;t<72;t++){const n=h(),a=.058+n*n*2.52,c=e(213,1920),l=(1-n*.68)*e(.4,1);s(a,e(.033,.116),c*.71,c,.066*l,.002,5,.017),o(a,.147,c*2,c*.9,.224*l,.007)}i("sea"),r(3.4),o(0,.266,4200,651,.83,.002),o(.009,.8,412,87,.79,.006);const w=[[1,.266],[1.004,.135],[1.48,.115],[2.017,.161],[2.423,.09],[3.15,.053],[5.143,.053],[8.512,.035],[13.03,.02]];for(const[t,n]of w)s(.006,3.25/t**.44,122*t,110*t,n,.006,5.2,.018);s(.231,2.25,136,51,.137,.18,4.14,.9),i("boss",.157),r(2.94),o(0,2.78,960,125,.82,.037,2.35),o(.043,2.65,3680,849,.28,.145,2.63);for(let t=0;t<99;t++){const n=.039+2.72*h()**1.38,a=e(.094,.51)*(1-n/3.44),c=e(207,864);o(n,.076,e(1980,8620),765,a,.0011),s(n+.003,.082,1.89*c,c,.43*a,.0015,6,.012)}i("embers",.12),r(.54),o(0,.038,6410,1370,.52,6e-4,6.1),s(0,.48,798,763,.32,.001,7.4,.007),s(.001,.27,1353,1312,.149,.001,6.98,.012),s(.002,.092,2476,2403,.094,.0012,7,.011),s(.009,.47,266,167,.28,.003,7,.061),o(.003,.134,992,166,.45,.0021,4.93),i("woodblock",.137),r(1.98);for(const[t,n]of[[59,1],[91,.62],[123,.31],[168,.26],[218,.17],[352,.07]])s(0,1.94*(59/t)**.57,1.77*t,t,n,.0026,5,.027),s(.027,.72,t*.97,t*.883,n*.18,.015,6,.12);o(4e-4,.091,4610,162,.81,.0013,6.2),o(.007,.46,826,173,1.18,.0042,4.8),i("drum",.221),r(4.79);for(const[t,n]of[[72,.49],[107.8,.42],[149,.77],[150.8,.31],[199,.27],[261.9,.36],[322.2,.31],[325.7,.27],[503,.141],[764,.086],[1302,.043],[2461,.035]])s(0,4.7*(72/t)**.31,t*(t<262?.925:1.031),t,n,.006+6.6/t,4.65,.27);o(0,.2,4930,155,.95,7e-4),o(.005,.84,914,160,1.19,.007),i("bronze",.204),r(1.11);for(const[t,n]of[[0,1],[.016,.74],[.046,.91],[.122,.47],[.172,.52],[.303,.34]])o(t,.069,e(7200,11800),460,1.55*n,4e-4,5.8),o(t+.003,.31,e(1170,2300),101,1.82*n,.0013,5.4),s(t,.16,e(2250,4730),180,.24*n,7e-4,6,.0025);o(.049,.99,490,97,2.46,.013,4.5),s(.019,.61,206,65,.31,.003,5,.044),i("arc",.183),r(3.72);for(let t=0;t<23;t++){const n=t===0?0:3*(t/23)**1.5+e(0,.056),a=(1-n/4)**1.36*e(.65,1.29),c=e(67,219);o(n,e(.62,1.54),c*2.61,c*.34,a,e(.019,.093),3.78),o(n+.036,.642,c*4.1,82,.38*a,.028,4.36),s(n,.52,c*.91,c*.61,.066*a,.042,4.8,.12)}i("roll",.178),r(3.1),s(0,1.21,297,52,.46,.012,4.3,.073),s(.07,1.74,97,39,.34,.038,4,.23);for(let t=0;t<57;t++){const n=2.68*(t/57)**1.47,a=e(.53,1.5)*(1-n/3.1);o(n,.427,e(201,701),e(123,804),a,.052,3.95),o(n,.296,e(1500,4800),573,.37*a,e(.01,.067),4.85),s(n,.219,e(102,206),e(44,109),a*.114,.016,4,.047)}i("combustion",.22),r(2.67),o(0,.105,10490,670,1.1,5e-4),o(.007,.722,3950,227,.67,.053),s(.006,.34,1930,205,.16,.002,4.4,.069);for(const[t,n]of[[191,.48],[266,.35],[493,.32],[496,.21],[914,.11],[1327,.079],[2536,.041]])s(.009,2.64*(191/t)**.43,t*1.42,t,n,.002,4.48,.014);i("resonance",.157),r(1.48);for(let t=0;t<153;t++){const n=(t+h())/153,a=1.36*n**1.76,c=e(112,390)*(1+5.43*n),l=(1-.77*n)*e(.31,.82);s(a,e(.051,.152),c*.52,c,l,.0024,5,e(.004,.025)),o(a,.056,3.26*c,c,l*.48,.0015)}o(.017,.72,378,2240,1.08,.108,3.44),i("bubbles",.153),r(3.26),o(0,2.95,462,123,1.18,.181,3.62),o(.035,3.17,1950,339,.93,.242,3.74),o(.087,2.89,9860,1460,.36,.326,3.35);for(let t=0;t<210;t++){const n=2.81*h(),a=e(.087,.41)*(1-.77*n/2.81);o(n,e(.1,.39),e(1510,9930),e(312,1360),a,.0073,5),t%3===0&&s(n,.084,e(284,671),e(823,1810),.097*a,.002,5,.014)}i("breaker",.128),r(.64),o(0,.081,1900,216,1.12,.0016,4.2),o(.004,.31,710,112,1.54,.006,4.6),s(0,.23,385,178,.54,.002,5.7,.014),s(.003,.35,291,241,.27,.004,6,.022),s(.006,.45,156,109,.46,.006,5.4,.041),s(.008,.63,128,64,.95,.009,5.1,.037),o(.038,.51,314,71,1.15,.021,4.1),i("stamp",.238),r(.8),o(0,.115,2470,320,1.19,.002,4.7),s(0,.31,389,141,.49,.003,5.2,.023),s(.003,.62,161,53,.86,.008,5.4,.033),s(.025,.74,102,67,.34,.026,5.8,.091),o(.002,.58,832,106,2.5,.014,4.5);for(let t=0;t<12;t++){const n=.012+t*.029+e(0,.019),a=1-t/14;o(n,.26,e(360,1460),176,1.36*a,.018,4.2),s(n,.28,e(148,280),e(67,129),.18*a,.012,5,.062)}i("ignition",.235),r(1.86),o(0,.145,3100,310,.66,.006),s(0,.26,420,186,.32,.006,5,.024),s(.004,.84,159,147,.31,.017),s(.005,1.83,302,293.66,.4,.011,5.2),s(.01,1.51,743,736,.18,.012),s(.009,1.24,745,739,.1,.024),s(.003,.53,1437,1424,.08,.005),i("sunBell",.193),r(.57),o(0,.16,5400,580,1.3,.001),s(.002,.34,165,388,.63,.003,5,.014),s(.004,.24,480,1040,.26,.002,5,.019);for(let t=0;t<12;t++){const n=.02+t*.019+h()*.012,a=e(530,2350);s(n,.135,a*.56,a,.159*(1-n*2.7),.002,5,.009),o(n,.164,5400,770,.47*(1-n*2))}i("drop",.165),r(.24),d(0,936,1.15,.52),s(.001,.215,640,565,.45,.001,5,.007),d(.024,1543,.85,.23),s(.024,.18,426,274,.34),i("lock",.176),r(.38),o(0,.072,5570,1550,.91,.001),s(0,.26,815,587,.53,.002,5.5,.008),s(.001,.36,1207,1176,.24,.003),s(.002,.22,2070,2050,.123),i("jade",.172),r(.25),o(0,.21,4280,380,1.42,.001,4.29),s(.002,.23,886,437,.48,.002,5,.012);for(const t of[.009,.021,.033,.059,.111])d(t,e(470,1480),e(.66,1.04)*(1-6*t));i("flint",.165);function p(t,n){let a=0;for(let c=0;c<f.length;c++)a+=.29*(f[c]-a),f[c]=a;i(t,n)}r(.226),o(0,.218,380,1380,1.3,.061,3.6),o(.023,.195,1260,260,.76,.044,3.6),o(.049,.159,2040,540,.18,.032,3.7),p("sleeve",.077),r(.148),o(0,.146,680,1580,.95,.031,3.5),o(.023,.119,1460,390,.75,.023,3.4),s(.016,.112,438,297,.061,.022,4.2,.033),p("wrist",.074),r(.128),o(0,.119,1560,465,.71,.018,3.8),s(.003,.114,580,434,.109,.012,4.7,.027),s(.008,.116,878,856,.033,.016,4.1,.031),p("finger",.081),r(.232),o(0,.116,330,1230,.76,.032,2.3),o(.019,.192,1110,318,1.31,.016,4.2),s(.017,.188,358,203,.184,.016,5.1,.026),o(.043,.183,1520,345,.38,.032,3.9),p("handClap",.092),r(.261),o(0,.164,330,1200,.89,.048,2.8),o(.026,.221,1320,243,1.19,.037,3.9),s(.023,.184,287,143,.093,.038,4.1,.046),o(.044,.212,630,121,1.54,.027,4),p("palmWind",.079),r(1.64),o(0,1.48,92,570,2.2,.27,3.7),o(.14,1.33,690,82,1.22,.18,4.1),s(.22,1.24,112,39,.23,.13,4.6,.13),i("dragonWind",.106),r(1.71);for(const t of[0,.26,.52]){o(t,.37,510,3910,.54,.095,3.9),o(t+.067,.43,2780,220,.71,.026,5.2);for(let n=0;n<10;n++){const a=e(1470,4350);s(t+.083+h()*.035,.84,a*.97,a,.026,.014,4.3,.034)}}o(.36,1.29,230,85,1.17,.32,3.1),i("dragonClaws",.092),r(1.26),o(0,.65,540,3520,.68,.24,2.5);for(let t=0;t<36;t++){const n=h(),a=.06+.42*n,c=e(1360,3980)*(.72+.4*n);o(a,e(.026,.09),c*1.37,c*.25,e(.07,.29),.003),s(a,e(.19,.57),c*.93,c,e(.012,.039),.006,5,.043)}o(.36,.58,1480,170,.57,.045),o(.41,.74,431,80,1.26,.017),s(.414,.65,146,54,.137,.019,5.3,.056),i("dragonScale",.086),r(1.51),o(0,.69,145,816,2.37,.23,2.55),o(.25,.67,710,114,1.76,.12,3.8);for(const t of[.369,.469]){o(t,.26,2260,320,.84,.003,5.2),s(t,.76,154,61,.35,.006,5,.024);for(const n of[573,842,1302,1863,3177])s(t,.97,n*1.08,n,.036,.008,5.3,.011)}i("dragonBelt",.104),r(1.88),o(0,1.38,147,73,2.51,.19,3.9),o(.061,.56,2470,241,.62,.1),o(.19,1.28,266,1398,.76,.33,3.2),s(.062,1.42,95,44,.36,.085,3.75,.19),i("dragonMantle",.147),r(2.42),o(0,2.24,76,428,1.7,.6,2.1),o(.25,1.82,220,2580,.72,.86,1.94);for(let t=0;t<29;t++){const n=e(380,1530);s(h()*.62,1.68,n*.76,n*1.37,.012,.71,1.89,.61)}o(1.08,1.03,1680,63,.82,.28,3.21),i("dragonCrown",.08),r(2.28),o(0,2.14,152,47,3.7,.4,2.4),o(0,1.48,325,1183,1.54,.47,2.65),o(.45,1.57,736,64,2.24,.28,2.53),s(.39,1.67,102,33,.43,.28,3.74,.31),i("dragonWake",.137),r(.79),o(0,.147,4310,485,.83,.004,4.2),o(.006,.325,1320,175,1.29,.007),o(.008,.67,279,64,2.43,.01),s(.004,.59,176,49,.53,.007,5.65,.022),s(.009,.43,318,98,.23,.006,6.6,.012),i("dragonInk",.168),r(2.15),F(f,h),o(0,1.88,390,75,2.8,.32,2.95),o(.24,1.43,1430,151,.9,.25,3.8),i("dragonRoar",.146),r(2.36),s(0,1.34,116,38,.74,.009,5.17,.056),o(0,.47,1450,185,1.29,.009),o(.017,1.96,218,49,3.52,.062,4.82),o(.08,1.93,638,129,.84,.29,4.1);for(let t=0;t<22;t++)o(.046+h()**2*.74,e(.04,.13),e(385,1350),108,.31);i("dragonLand",.214),r(.717),A(f,h,.65),o(.09,.51,2690,166,.61,.042,4.1),i("zhaoyeRise",.142),r(1.037),A(f,h,1),o(.134,.38,5300,418,.66,.012,4.3),o(.15,.83,960,97,1.9,.058,4.2),s(.143,.66,122,44,.38,.013,4.9,.081),i("zhaoyeBreak",.182),r(.603),o(0,.59,1150,124,1.18,.099,3.7),o(.051,.54,495,78,1.97,.13,3.4),o(.093,.37,1950,348,.22,.087,3.7),i("zhaoyeGlide",.091);for(const t of[-1,1]){r(.208),o(0,.048,3670,930,.61,.0024,4.2),o(.002,.139,825,218,1.28,.004,3.4),s(.002,.086,98,168+t*12,.21,.003,5.2,.013),o(.009,.194,5260,1620,.49,.018,2.1);for(let n=0;n<92;n++){const a=.006+.185*h()**1.2,c=e(450,3250),l=e(.044,.227)*(1-3.8*a);s(a,.033,c*.74,c,l,5e-4,5,.004),o(a,.033,c*3.1,c,1.2*l,.001)}for(let n=0;n<14;n++){const a=e(.014,.17),c=e(350,1200);s(a,.047,c*.57,c,.16,.001,4.6,.008)}i(t<0?"waterStepL":"waterStepR",.107)}return v}function A(b,h,e){let v=0,f=0,r=0,i=0,s=0,o=0;const d=.145*e;for(let w=0;w<b.length;w++){const p=w/M,t=h()*2-1,n=Math.min(1,p/d),a=Math.max(0,p-d),c=n*n*Math.exp(-a*8.7),l=Math.sqrt(n)*Math.exp(-a*5.2/e);f+=.009*(t-f);const m=n*Math.exp(-a*3.5/e);v+=j/M*(42+74*m+174*f+7*Math.sin(87*p));const g=Math.max(0,Math.sin(v))**6,B=t*(.38+g)+1.15*(g-.155),x=j/M*(151+316*m+39*Math.sin(29*p));i+=x*(B-r-.42*i),r+=x*i;const k=j/M*(465+2380*c);o+=k*(t-s-.89*o),s+=k*o;const S=Math.tanh(i*1.9)+.19*Math.sin(v*.5);b[w]=l*.72*o+m*e*e*S*(.78+.22*Math.sin(85*p))}}function F(b,h){let e=0,v=0,f=0,r=0,i=0,s=0;for(let o=0;o<b.length;o++){const d=o/M,w=Math.min(1,d/.19)*Math.exp(-1.48*Math.max(0,d-.47)),p=Math.sin(123*d+1.1*Math.sin(17*d));v+=.006*(h()*2-1-v),e+=j/M*(42+107*w+9*p+v*266);const t=Math.max(0,Math.sin(e)),n=(t**5-.17)*.84+(h()-.5)*(.41+1.1*t),a=j/M*(186+406*w+20*p),c=j/M*(588+773*w+117*Math.sin(24*d));i+=a*(n-f-.39*i),f+=a*i,s+=c*(n-r-.28*s),r+=c*s;const l=.7*i+.55*s+.19*Math.sin(e*.5),m=Math.min(1,d/.18)*Math.exp(-1.92*Math.max(0,d-.73));b[o]+=m*(.83+.17*p)*Math.tanh(l*1.74)}}const I=L();self.postMessage(I,Object.values(I).map(b=>b.buffer))})();
`,Ln=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",fi],{type:"text/javascript;charset=utf-8"});function jl(o){let t;try{if(t=Ln&&(self.URL||self.webkitURL).createObjectURL(Ln),!t)throw"";const e=new Worker(t,{name:o==null?void 0:o.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(fi),{name:o==null?void 0:o.name})}}function $l(o,t={}){Go()||T0(jl);const e=new ls,r=new _n(56,innerWidth/innerHeight,.085,5200);let l=t.renderer;if(!l){try{l=Di()}catch(h){throw o&&o.fail("无法开启 3D 画面。请关闭其他游戏后重试，或用支持 WebGL 2 的浏览器打开。"),h}document.body.appendChild(l.domElement)}const c=N0(l,e,r),n=t.look||(document.documentElement.dataset.previewHero==="reed"?Fi($i.male):Vi()),i=Object.assign(Ri(n),{look:n});t.outfit&&i.outfit.wear(t.outfit),t.mask&&i.masks.wear(t.mask);const a=K0(),s=e0(e),f=t0(e,r,s.height,o0),v=Ll(e,r,s.height,c.wake),m=lr(e,{impact:(h,d,S)=>f.impact(h,d,S),burst:(h,d)=>{v.burst(h,"hit",Math.min(3,d||1)),h.y>2&&v.dust(h,Math.min(3.5,d||1),h.z<-240)},height:s.height});return e.add(i.root,a.root),{scene:e,camera:r,sky:c,hero:i,boss:a,island:s,ocean:f,ruins:m,fx:v,renderer:l}}export{$l as createWorld};
