import{f as B2,bh as W2,e as O2,j as Fc,p as pa,a3 as We,L as W0,at as El,k as Cr,H as rr,I as Go,b as cr,c as E2,r as Uc,l as Gl,bi as G2}from"./index-QZw2uPju.js?v=27";import{aG as Z2,j as Ee,w as Ic,$ as vo,P as ha,a1 as O0,n as Kt,g as lt,a5 as xo,_ as lr,h as Te,X as X2,aH as Zl,D as K2,M as rt,aa as ho,V as pe,b as Pe,K as H2,ak as Y2,t as Zo,Q as Xl,a2 as E0,d as Kl,aI as Q2,a0 as Xa,aJ as Hl,i as G0,ai as mo,ah as fr,O as Dn,aK as ur,l as ds,f as oo,B as He,a as Se,k as Z0,al as Dt,aA as Ba,E as dr,G as jo,aL as Yl,aj as J2,e as Zt,af as qc,ag as Lc,c as pr,C as e3,ao as Nc,F as Vc,aM as t3,am as p1,ab as Ql,aN as o3,aO as n3,A as s3,aP as a3,aQ as i3,aB as r3,aC as c3,o as hr}from"./three-BUBko260.js?v=20";const l3=!0,Jl={id:"original",name:"原貌",kind:"自然光影",note:"天光映入山海，明暗随云影流转。",colors:["#7bb8d9","#edf1e0","#64877d","#173449"]},f3={id:"cinema",name:"霁影",kind:"电影写实",note:"林荫淡雅，暖阳照亮衣纹。",colors:["#809aac","#f7d096","#62654a","#172a31"],light:{sun:16768957,top:13229295,bottom:10850687,key:1.13,fill:.91,front:1.07,env:.62},focus:.9,finish:`
    vec3 average=vec3(0.);
    vec2 reach=pixel*1.24;
    average+=texture2D(imageTex,screen+vec2(reach.x,0.)).rgb;
    average+=texture2D(imageTex,screen-vec2(reach.x,0.)).rgb;
    average+=texture2D(imageTex,screen+vec2(0.,reach.y)).rgb;
    average+=texture2D(imageTex,screen-vec2(0.,reach.y)).rgb;
    vec3 detail=(scene.rgb-average*.25)/(scene.rgb+average*.25+vec3(.057));
    col+=clamp(detail,-.34,.34)*.105*(1.-fac)*(1.-shutter);
    float l=dot(col,vec3(.23,.68,.09));
    float sunlit=smoothstep(.43,.96,l);
    float leaf=smoothstep(.01,.2,col.g-col.r)*(1.-smoothstep(-.09,.08,col.b-col.g));
    col=mix(vec3(l),col,.81);
    col+=leaf*vec3(.035,-.019,-.044);
    col=mix(col,col*col*(3.-2.*col),.22);
    col+=vec3(.002,.023,.025)*(1.-sunlit)+sunlit*vec3(.055,.011,-.04);
    col=col*.966+vec3(.016,.011,.01);
  `},u3={id:"jade",name:"青岚",kind:"柔光国漫",note:"青光映衣，云雾柔和。",colors:["#82c6d6","#fff7df","#50a69a","#16465b"],light:{sun:16772047,top:13298426,bottom:8560542,key:1.02,front:1.21,env:.51},focus:.96,surface:`
    float slope=dot(normal,normalize(vec3(.56,.72,.46)));
    float lightPlane=.42*smoothstep(-.38,.04,slope)+.58*smoothstep(.18,.57,slope);
    vec3 paper=diffuseColor.rgb*mix(vec3(.3,.48,.77),vec3(1.61,1.56,1.43),lightPlane);
    float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.7);
    outgoingLight=mix(outgoingLight,paper+totalEmissiveRadiance,blendWeight);
    outgoingLight+=rimWeight*vec3(.25,.56,.54)*edge*smoothstep(.14,.65,normal.y+.34*normal.x);
  `,finish:`
    float l=dot(col,vec3(.22,.67,.11));
    float jadeLeaf=smoothstep(.005,.16,col.g-col.r)*smoothstep(-.015,.16,col.g-col.b);
    float blueSky=smoothstep(.02,.24,col.b-col.r)*smoothstep(55.,500.,dist);
    float silk=smoothstep(.34,.84,l);
    col=mix(col,vec3(.13*l+.035,.76*l+.14,.78*l+.035),.44*jadeLeaf);
    col+=vec3(-.041,.089,.024)*blueSky;
    col+=vec3(.029,.081,.088)*(1.-silk)+vec3(.048,.048,.005)*silk*(1.-smoothstep(.56,.91,l));
    float lightStep=.32*smoothstep(.12,.22,l)+.37*smoothstep(.39,.53,l)+.31*smoothstep(.67,.82,l);
    col+=vec3((lightStep-l)*.156)*(1.-smoothstep(100.,410.,dist));
    col=mix(col,vec3(.63,.86,.88),smoothstep(38.,310.,dist)*(1.-fac)*.18);
    col=mix(col,vec3(1.,.982,.936),smoothstep(.74,1.,l)*.119);
  `},d3={id:"dusk",name:"绮霞",kind:"霞光动画",note:"橙金勾边，山影染上紫霞。",colors:["#927fb3","#ffbfaa","#c8797d","#42355c"],light:{sun:16756841,top:15711477,bottom:9861544,key:1.14,fill:1.17,front:1.18,env:.39},focus:.98,surface:`
    float f=dot(normal,normalize(vec3(.78,.52,.32)));
    vec3 violet=diffuseColor.rgb*vec3(.43,.3,.67);
    vec3 silk=diffuseColor.rgb*vec3(2.05,1.34,.94);
    vec3 tint=mix(violet,silk,.33*smoothstep(-.4,-.21,f)+.67*smoothstep(.12,.29,f));
    float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.36);
    outgoingLight=mix(outgoingLight,tint+totalEmissiveRadiance,blendWeight);
    outgoingLight+=rimWeight*rim*vec3(.89,.38,.18)*smoothstep(.01,.51,f);
  `,finish:`
    float l=dot(col,vec3(.24,.66,.10));
    float distanceAir=smoothstep(41.,430.,dist);
    float cloudLight=smoothstep(.49,.92,l);
    float horizon=1.-smoothstep(.035,.53,max(d.y,0.));
    float towardsLight=pow(max(0.,dot(d,sun)),7.);
    float air=max(fac,distanceAir*.62);
    vec3 duskSky=mix(vec3(.36,.34,.65),vec3(1.,.672,.544),.72*horizon+.26*towardsLight);
    vec3 roses=mix(duskSky,vec3(1.,.91,.731),cloudLight);
    col*=vec3(1.08,.957,.956);
    col+=vec3(.089,.018,.111)*(1.-smoothstep(.16,.81,l));
    col+=vec3(.10,.036,-.016)*cloudLight*(1.-.61*smoothstep(.51,.93,l));
    col=mix(col,mix(col,roses,.69),air);
    col+=vec3(.113,.057,.026)*towardsLight*smoothstep(4.,111.,dist);
    col=mix(col,vec3(.94,.588,.621),.14*distanceAir*(1.-fac));
  `},p3={id:"wash",name:"烟岫",kind:"青绿水墨",note:"淡墨勾山，花与红绸留一抹朱色。",colors:["#ddd6bc","#eff0dc","#8ba39c","#303f40"],light:{sun:16773078,top:14280152,bottom:9542801,fill:1.03,front:.93,env:.42},focus:.93,finish:`
    float l=dot(col,vec3(.24,.66,.10));
    vec2 dx=vec2(pixel.x,0.)*1.29, dy=vec2(0.,pixel.y)*1.29;
    float zmax=max(max(depthAt(rawZ,screen+dx),depthAt(rawZ,screen-dx)),
                   max(depthAt(rawZ,screen+dy),depthAt(rawZ,screen-dy)));
    float stroke=smoothstep(.016,.18,(zmax-z)/max(.00015,1.-z));
    float haze=smoothstep(43.,535.,dist);
    float tint=.26*smoothstep(.08,.26,l)+.45*smoothstep(.17,.65,l)+.29*smoothstep(.51,.84,l);
    float reed=smoothstep(.002,.16,col.g-col.r);
    vec3 ink=mix(vec3(.079,.139,.147),vec3(.342,.501,.491),tint);
    vec3 parchment=vec3(.998,.974,.895);
    ink=mix(ink,parchment,tint*(.94-.26*reed));
    ink=mix(ink,parchment,haze*.39+fac*.12);
    ink*=1.-stroke*(.22+.2*smoothstep(5.,45.,dist))*(1.-.75*haze);
    float red=smoothstep(.063,.331,col.r-max(col.g,.81*col.b));
    vec3 seal=mix(vec3(.43,.094,.046),vec3(.99,.635,.522),smoothstep(.15,.86,l));
    ink=mix(ink,seal,.91*red);
    float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005838))))-.5;
    ink+=vec3(grain*.019);
    float fire=clamp(length(glow)*2.+omen.x*.42+eclipse.x*.4+hurt*.56+skyCut.z*.37*fac,0.,1.);
    col=mix(ink,col,.115+.885*fire);
  `};function ep(e,t,o){const s=new Z2({side:Ee}),a=new Ic(1,1,{depthTexture:B2(e),minFilter:vo,magFilter:vo}),n={inkNormal:{value:null},inkDepth:{value:null}};function r(i){a.samples=i.samples,a.setSize(i.width,i.height);const l=o.layers.mask,p=t.overrideMaterial,d=e.shadowMap.autoUpdate;try{e.shadowMap.autoUpdate=!1,o.layers.set(W2),t.overrideMaterial=s,e.setRenderTarget(a),e.render(t,o),n.inkNormal.value=a.texture,n.inkDepth.value=a.depthTexture}finally{t.overrideMaterial=p,o.layers.mask=l,e.shadowMap.autoUpdate=d}}function c(){a.dispose(),n.inkNormal.value=n.inkDepth.value=null}return{uniforms:n,draw:r,release:c}}const ef=`
uniform sampler2D inkNormal, inkDepth;

float inkMeters(float z){
  return nearZ*farZ/(farZ+z*(nearZ-farZ));
}
float inkMaskAt(vec2 q, float sceneZ) {
  float z=depthAt(inkDepth,q);
  return texture2D(inkNormal,q).a*step(z,sceneZ+.000017);
}
`,h3=ef+`
vec3 keyLine(vec3 c, vec2 uv, float sceneZ, float pilot, float flicker){
  vec4 here=texture2D(inkNormal,uv);
  float z=depthAt(inkDepth,uv);
  float line=0., ridge=0., inner=0.;
  float scale=clamp(.00105/pixel.y,.85,1.85);
  vec3 N=normalize(here.xyz*2.-1.+vec3(.0001));
  for(int i=0;i<8;i++){
    float phi=float(i)*.785398;
    vec2 axis=vec2(cos(phi),sin(phi));
    vec2 q=uv+axis*pixel*scale;
    vec4 tap=texture2D(inkNormal,q);
    float nz=depthAt(inkDepth,q);
    float outside=tap.a*max(step(nz,sceneZ+.000015),step(z,sceneZ+.000015)*.56);
    line=max(line,outside*(.94-.16*axis.y-.068*axis.x));
    if(pilot>.12){
      inner=max(inner,1.-tap.a);
      float gap=inkMeters(nz)-inkMeters(z);
      float crease=1.-dot(N,normalize(tap.rgb*2.-1.+vec3(.0001)));
      float stroke=.46*smoothstep(.048,.135,gap)+.22*smoothstep(.56,1.32,crease);
      ridge=max(ridge,tap.a*stroke);
    }
  }
  vec3 ink=mix(vec3(.009,.007,.027),vec3(.027,.022,.059),smoothstep(.3,.92,N.y));
  float edge=max((1.-pilot)*smoothstep(.005,1.12,line),pilot*max(inner*.36,ridge*.72));
  return mix(c,ink,clamp(edge*(1.-.56*flicker),0.,.955));
}

vec3 paintedGrade(vec3 c,vec2 screen,float dist,float sceneZ,float pilot,vec3 view){
  // Smooth a little stipple in the undergrowth. A colour-dependent weight
  // keeps the borders of petals and shadow shapes crisp while moving.
  float background=1.-pilot;
  float nearScene=background*(1.-smoothstep(120.,350.,dist));
  vec3 raw=texture2D(imageTex,screen).rgb;
  if(nearScene>.01 && sceneZ<1. && dist>2.5) {
    vec3 sum=raw;
    float total=1.;
    for(int i=0;i<6;i++){
      float a=float(i)*1.0472;
      vec2 q=screen+vec2(cos(a),sin(a))*pixel*1.19;
      vec4 tap=texture2D(imageTex,q);
      vec3 diff=(raw-tap.rgb)/(raw+.129);
      float w=tap.a/(1.+1.77*dot(diff,diff));
      sum+=tap.rgb*w;total+=w;
    }
    c+=clamp(sum/total-raw,-.075,.075)*nearScene*.81;
  }
  float value=dot(c,vec3(.2126,.7152,.0722));
  float light=smoothstep(.17,.68,value);
  // Keep the sun and volumetric sky continuous. Cel breaks belong to
  // surfaces, and the blue cast in the low tones separates their planes.
  vec3 tint=mix(vec3(.78,.928,1.143),vec3(1.04,1.015,.975),light);
  vec3 opaque=c*tint+vec3(.005,.006,.014)*(1.-light);
  opaque=mix(vec3(dot(opaque,vec3(.21,.72,.07))),opaque,1.104);
  c=mix(c,max(opaque,vec3(.001)),nearScene*.76);
  float treeAir=shafts*smoothstep(5.,51.,dist)*(1.-smoothstep(90.,260.,dist));
  c+=treeAir*vec3(.012,.036,.061);
  float canvas=background*(1.-smoothstep(350.,850.,dist))*smoothstep(3.,6.,dist);
  float skyWash=pow(max(0.,dot(view,sun)),5.);
  c+=canvas*skyWash*vec3(.035,.022,.011);
  return c;
}
`,m3=ef+`
float celValue(vec3 c){return dot(c,vec3(.24,.67,.09));}

// Keep a small continuous slope inside each plane. Wide penumbrae would
// restore the plastic sheen, hard steps alone would crawl on a moving camera.
float inkPlane(float v){
  return .24*v+.15*smoothstep(.075,.155,v)+.18*smoothstep(.252,.34,v)
    +.17*smoothstep(.44,.532,v)+.15*smoothstep(.651,.737,v)+.11*smoothstep(.84,.924,v);
}

// A dry brush on the near bank only. A depth ratio is independent of the
// near plane. Reject regular slopes by comparing opposite taps in device Z.
float celBank(vec2 uv,float z,float dist){
  vec2 nib=pixel*clamp(.00128/pixel.y,.84,2.3);
  vec2 x=vec2(nib.x,0.),y=vec2(0.,nib.y);
  vec4 q=vec4(depthAt(rawZ,uv+x),depthAt(rawZ,uv-x),
              depthAt(rawZ,uv+y),depthAt(rawZ,uv-y));
  vec2 gap=(q.xz+q.yw-2.*z)/max(.00006,1.-z);
  float edge=smoothstep(.043,.38,max(gap.x,gap.y));
  return edge*(.51-.34*smoothstep(12.,69.,dist))*(1.-smoothstep(72.,235.,dist));
}

// The ink catches on the underside of the shape. Depth jumps draw one
// stroke on the overlapping fold, not a double seam on every polygon.
vec2 celStroke(vec2 uv,float z,float coverage,vec3 view) {
  vec3 N=texture2D(inkNormal,uv).rgb*2.-1.;
  float front=inkMeters(depthAt(inkDepth,uv));
  float distanceFade=smoothstep(6.,25.,front);
  float width=closeup ? .00128 : .00156-.00041*distanceFade;
  vec2 nib=pixel*clamp(width/pixel.y,.89,3.15);
  float outline=0.,fold=0.;
  vec2 borderNormal=vec2(0.);
  for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 along=vec2(cos(a),sin(a));
    vec2 q=uv+nib*along*(1.+.16*along.y-.08*along.x);
    vec4 tap=texture2D(inkNormal,q);
    float nz=depthAt(inkDepth,q);
    outline=max(outline,tap.a*step(nz,z+.000012));
    if(coverage>.055){
      vec3 delta=N-(tap.rgb*2.-1.);
      float gap=inkMeters(nz)-front;
      float depth=smoothstep(.028,.114,gap);
      float turn=smoothstep(.56,2.4,dot(delta,delta));
      float pressure=.86-.22*along.y+.07*along.x;
      fold=max(fold,pressure*mix(.43,max(.65*depth,.37*turn),tap.a));
      borderNormal+=along*(1.-tap.a);
    }
  }
  // Warm colour only on the lit, inner lip. The outside remains a dark
  // silhouette. Project the sun onto the two camera axes including roll.
  vec2 toSun=vec2(dot(normalize(rays[0]),sun),dot(normalize(rays[1]),sun));
  float grazing=dot(borderNormal,toSun)+.58*length(borderNormal)*dot(view,sun);
  float rim=smoothstep(.66,1.63,grazing)*smoothstep(-.32,.46,dot(view,sun));
  float interior=coverage*fold*(1.-.57*distanceFade);
  return vec2(max((1.-coverage)*smoothstep(.045,.95,outline),interior),coverage*rim);
}

// Cloud bands are sampled on the sky sphere. Their shape follows the wind
// and the view direction, never the screen or a new random seed each frame.
vec3 celClouds(vec3 c,vec3 d,float value){
  vec3 p=d*vec3(6.,11.,6.)+vec3(clockT*.024,0.,-clockT*.018);
  float w=textureLod(noiseTex,p/64.,0.).r;
  float k=textureLod(noiseTex,(p.zxy*2.31+2.9*w+15.)/64.,0.).r;
  float l=textureLod(noiseTex,(p.yzx*7.12+1.6*k+23.)/64.,0.).r;
  float shape=.57*w+.29*k+.14*l-.5;
  float day=smoothstep(.12,.62,value);
  float rise=smoothstep(-.02,.52,d.y+shape*.24);
  float glint=pow(max(.00001,dot(d,sun)),9.);
  float t=clamp(value+day*(shape*.47-.23*rise+.04),.0,1.);
  float light=mix(inkPlane(t),t,.66*glint+.31*weather.y);
  float crest=smoothstep(.617,.644,t)*(1.-smoothstep(.65,.702,t));
  vec3 deep=mix(vec3(.043,.075,.105),vec3(.177,.365,.345),light);
  vec3 warm=vec3(1.,.862,.617);
  vec3 pale=mix(vec3(.715,.847,.819),warm,clamp(.35+.76*glint+.85*(c.r-c.b),0.,1.));
  vec3 outColor=mix(deep,pale,smoothstep(.34,.96,light));
  outColor+=vec3(.105,.091,.064)*crest*day+glint*.104;
  return mix(c,outColor,.81*day);
}

vec3 celLandscape(vec3 c,float value,float dist,float edge,float dim,vec3 view) {
  float level=inkPlane(value+.084*(1.-smoothstep(.07,.41,value)));
  float haze=smoothstep(36.,425.,dist);
  vec3 pigment=mix(vec3(.022,.03,.046),vec3(.174,.351,.339),smoothstep(.015,.54,level));
  pigment=mix(pigment,vec3(.711,.812,.718),smoothstep(.36,.85,level));
  pigment=mix(pigment,vec3(.993,.907,.718),smoothstep(.72,1.,level));
  // Red ribbons, autumn leaves, lit windows and bronze retain local colour.
  float cinnabar=smoothstep(.047,.31,c.r-max(c.g,c.b*.95));
  float warm=smoothstep(.06,.37,c.r-c.b);
  vec3 paint=mix(pigment,c,.29+.37*warm+.27*cinnabar);
  // Keep moonlit roads and unlit tiles distinct. Lift the lower midtones,
  // while leaving night skies, magical blackouts and the sun alone.
  vec3 night=c*vec3(.92,1.12,.93)+vec3(.042,.073,.064)*smoothstep(.015,.169,value);
  paint=mix(paint,night,.71*dim*(1.-smoothstep(.18,.62,value)));
  // Backlit silhouettes stay dark, but keep separation down the valley.
  float air=haze*(1.-smoothstep(.14,.51,value))*(.37+.63*cycle.x);
  paint+=vec3(.063,.09,.081)*air+vec3(.055,.044,.014)*haze*smoothstep(.21,.65,value);
  float horizon=pow(max(.00001,dot(view,sun)),4.);
  float backlight=smoothstep(155.,1160.,dist)*(1.-smoothstep(.12,.39,value));
  paint+=mix(vec3(.011,.036,.036),vec3(.148,.096,.044),horizon)
    *backlight*(.42+.58*cycle.x)*(1.-weather.y*.6);
  paint=mix(paint,vec3(.037,.048,.059),edge*(1.-.56*warm));
  return paint;
}
`,g3={id:"cel",name:"斩云",kind:"国漫三渲二",note:"松青压暗，云隙透金。衣袂重墨，远山轻勾。",colors:["#3f6d69","#ffdda3","#97aea1","#172328"],contours:!0,light:{sun:16769463,top:13952221,bottom:10000524,fill:1.08,front:1.03,env:.34},declarations:m3,finish:`
    float value=celValue(col);
    float skyLayer=clamp(fac,0.,1.);
    float edge=0.;
    float dim=1.-cycle.x*(1.-.76*dimAir);
    if(skyLayer<.99 && dist<235. && pilot<.99)edge=celBank(screen,z,dist);
    vec3 paint=celLandscape(col,value,dist,edge,dim,d);
    if(skyLayer>.01)paint=mix(paint,celClouds(col,d,value),skyLayer);
    float spell=clamp(omen.w+eclipse.w+blink+hurt*.6+gravityLens.w+divinePower.y,0.,1.);
    float fire=smoothstep(.025,.53,length(glow)+.024*length(bloom));
    float protect=max(fire,max(spell,smoothstep(.86,1.,value)*.69));
    paint=mix(paint,col,max(protect,pilot));
    vec2 stroke=celStroke(screen,z,pilot,d);
    vec3 line=vec3(.037,.026,.044);
    float pressure=1.-max(spell,fire)*.89;
    pressure*=1.-.54*pilot*smoothstep(.65,.95,value)*smoothstep(.025,.24,col.r-col.b);
    paint=mix(paint,line,stroke.x*.95*pressure);
    vec3 rim=mix(vec3(.56,.805,.866),vec3(1.,.812,.467),cycle.x);
    paint=mix(paint,rim,stroke.y*pressure*mix(.34,.88,cycle.x));
    float tooth=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005838))))-.5;
    col=paint+.017*tooth*(1.-protect);
  `},v3={id:"ink",name:"漫绘",kind:"明快赛璐璐",note:"晴空亮彩，山海分色，人物清晰勾线。",colors:["#498abc","#f8df89","#4aa268","#113764"],contours:!0,declarations:h3,grade:`
    c=paintedGrade(c,screen,dist,z,pilot,d);
    c=keyLine(c,screen,z,pilot,clamp(omen.w+eclipse.w+blink,0.,1.));
  `,finish:`
    float value=dot(col,vec3(.23,.68,.09));
    vec3 pigment=col-vec3(value);
    float day=cycle.x*(1.-.68*dimAir);
    float blue=smoothstep(.015,.24,col.b-col.r);
    float green=smoothstep(.01,.18,col.g-max(col.r,col.b*.95));

    // Keep a slope between light bands for small details and moving water.
    float plane=.40*value+.095*smoothstep(.056,.165,value)+.13*smoothstep(.226,.327,value)
      +.15*smoothstep(.412,.53,value)+.135*smoothstep(.60,.721,value)+.09*smoothstep(.808,.92,value);
    float sunlit=smoothstep(.39,.74,value);
    vec3 shade=mix(vec3(.016,.022,.082),vec3(.041,.024,-.018),sunlit);
    vec3 land=vec3(plane)+pigment*1.19+shade;
    land+=vec3(-.038,.042,.018)*blue+vec3(.031,.047,-.021)*green;
    land+=vec3(-.022,.007,.041)*smoothstep(130.,960.,dist)*(1.-sunlit);

    // Blend into the same continuous sky palette through clouds and fog.
    // This also covers a downward view through the moving cloud deck.
    float haze=smoothstep(510.,2650.,dist)*skyMask*(1.-highAir)*(1.-northernSea);
    float skyWeight=1.-clamp(scene.a*sceneTransmission,0.,1.)*(1.-haze);
    float white=smoothstep(.66,.94,value);
    vec3 air=col+pigment*.29;
    air+=mix(vec3(-.052,.007,.073),vec3(.042,.021,.005),white);
    air+=vec3(-.07,.005,.044)*blue*day;
    vec3 background=mix(land,air,skyWeight);

    // Near foliage is already painted in its own shader. Preserve the pilot,
    // spell flashes, moonlight and the original highlights of the sun.
    float nearPaint=(1.-skyWeight)*(1.-smoothstep(65.,280.,dist));
    float protect=clamp(omen.w+eclipse.w+blink+gravityLens.w+divinePower.y,0.,1.);
    protect=max(protect,smoothstep(.04,.59,length(glow)+.021*length(bloom)));
    float light=mix(.34,.92,min(1.,day+.64*cycle.y));
    float opacity=light*smoothstep(.008,.16,value)*(1.-smoothstep(.94,1.,value));
    col=mix(col,background,opacity*(1.-.5*nearPaint)*(1.-max(protect,pilot)));
  `},c0=[Jl,f3,u3,d3,p3,g3,v3].map(e=>Object.freeze(e)),x3=e=>c0.find(t=>t.id===e)??Jl;function tp(e,t=1){const o=c0.indexOf(x3(e));return c0[(o+t+c0.length)%c0.length]}const Lt=-1960,{abs:is,sin:Xn,cos:wa,exp:y3}=Math,Ot=(e,t,o)=>{const s=Math.max(0,Math.min(1,(o-e)/(t-e)));return s*s*(3-2*s)},h1=(e,t)=>y3(-e*e-t*t),fc=475,uc=478,Rc=(e,t)=>is(e-Lt)<fc&&is(t+90)<uc;function op(e,t){return Ot(fc+180,fc-180,is(e-Lt))*Ot(uc+180,uc-180,is(t+90))}const tn=e=>Lt+2.45*Xn((193-e)*.054)*Ot(0,70,e),Ua=e=>tn(e)-5.5-.6*Xn(e*.14),tf=e=>15.5+.65*Xn((e-150)*.051)+.32*wa(e*.104),of=e=>tf(e)-.58;function nf(e,t){return Ot(47,85,t)*Ot(247,213,t)*Ot(130,48,is(e-Lt))}function sf(e,t){return Ot(79,46,t)*Ot(-290,-246,t)*Ot(184,122,is(e-Lt))}function w3(e,t){const o=e-Lt,s=is(o),a=(o/304)**2+((t+24)/329)**2;if(a>1.57)return-21;const n=13.7+1.47*Xn(t*.039+o*.012)+.6*wa(o*.105+t*.058)+.38*wa(o*.17)*wa(t*.096)+2.5*Xn(o*.044)*Xn(t*.027)+4.3*Ot(8,80,s)+13.9*h1((o-70)/44,(t+210)/49)+10.5*h1((o+89)/46,(t+95)/60),r=Ot(44,84,t)*Ot(285,228,t);let c=n;if(r>0){const i=is(e-tn(t)),l=Ot(2.6,17,i)*(2.4+1.6*Xn(t*.121+o*.22)+.52*Xn(t*.54)*wa(o*.47)),p=1.51*Ot(2.63,.73,is(e-Ua(t)));c+=(tf(t)+l-p-n)*r*Ot(65,26,s)}return c-(c+21)*Ot(.71,1.46,a+.045*Xn(t*.055)+.032*wa(e*.088+t*.064))}function np(e,t){const o=new ha(1,1),s=new O0().copy(o);o.dispose();const a=new Kt({uniforms:{clockT:t.clockT,cycle:t.cycle,rainfall:t.rainfall,squall:t.squall,conditions:t.conditions,driftOffset:t.driftOffset},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clockT;
      uniform vec4 rainfall, conditions, squall;
      uniform vec3 driftOffset;
      varying vec2 uv0;
      varying float alpha, ice;
      vec3 random3(float i){
        vec3 p=fract(vec3(i)*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.xxy+p.yzz)*p.zyx);
      }
      void main(){
        vec3 seed=random3(float(gl_InstanceID)+1.);
        vec3 salt=random3(float(gl_InstanceID)+9347.);
        ice=step(salt.x,rainfall.y/max(.001,rainfall.x+rainfall.y));
        float t=clockT;
        vec3 gust=vec3(-3.8,-23.-8.*salt.y,1.1);
        vec3 drift=gust*t+vec3(2.55,8.,-.64)*driftOffset.y;
        gust+=vec3(2.55,8.,-.64)*(conditions.x-1.95*squall.x);
        if(ice>.5){
          drift=vec3(-1.8*t+.69*sin(t*1.34+salt.z*43.),-t*(1.3+1.54*salt.y),.56*t+cos(t+seed.x*55.));
          drift+=vec3(-driftOffset.x,-2.7*driftOffset.z,2.3*driftOffset.z);
          drift.y+=conditions.y*1.25*sin(t*3.+seed.x*47.);
          gust=vec3(-11.,-4.7,2.86);
        }
        vec3 rel=mod(seed*46.+drift-cameraPosition+23.,46.)-23.;
        float r=length(rel);
        vec3 pos=mat3(viewMatrix)*rel;
        vec2 down=normalize((mat3(viewMatrix)*gust).xy+vec2(.0001));
        float size=mix(.75,1.25,salt.z);
        vec2 drop=vec2(.024+r*.0012,.59+squall.x*.39)*mix(1.,.72,conditions.x);
        vec2 flake=mix(vec2(.091),vec2(.094,.178),conditions.y)*mix(1.31,.76,smoothstep(3.,19.,r));
        vec2 dim=mix(drop,flake,ice)*size;
        pos.xy+=mat2(down.y,-down.x,down.x,down.y)*(position.xy*dim);
        uv0=uv-.5;
        alpha=smoothstep(1.6,4.7,r)*(1.-smoothstep(14.,23.,r));
        alpha*=mix(.31,.85,ice)*min(1.,rainfall.x+rainfall.y);
        alpha*=1.+1.04*conditions.x+1.36*conditions.z;
        alpha*=1.+conditions.y*.31*smoothstep(6.,13.,r);
        alpha*=mix(smoothstep(9.,17.,r),1.,rainfall.z);
        gl_Position=projectionMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      varying vec2 uv0;
      varying float alpha, ice;
      uniform vec4 cycle;
      void main(){
        float feather=1.-smoothstep(.04,.50,length(uv0));
        vec3 col=mix(vec3(.34,.58,.81),vec3(.73,.925,1.),cycle.x);
        col+=cycle.y*vec3(.31,.075,.013)+vec3(.5)*cycle.z;
        gl_FragColor=vec4(col,alpha*feather);
      }`}),n=new lt(s,a);return n.name="山雨与飞雪",n.frustumCulled=!1,n.renderOrder=3,e.add(n),r=>{const c=t.rainfall.value;n.visible=!r&&c.x+c.y>.002;const i=t.fineSky.value?7300:3160;s.instanceCount=Math.floor(i*(1+1.9*t.conditions.value.y+1.65*t.squall.value.x))}}const b3=`
uniform vec4 rainfall;
float rainRipples(vec2 at,float t){
  vec2 q=at*1.38;
  vec2 cell=floor(q);
  vec3 h=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yzx+33.33);
  vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
  float age=fract(t*1.76+seed.z);
  vec2 p=fract(q)-.5+.37*(seed.xy-.5);
  float r=length(p);
  float stripe=1.-smoothstep(.0,.041,abs(r-.32*age));
  return stripe*(1.-age)*smoothstep(.0,.12,age)*rainfall.x;
}
`,z3=[["白栎坳","north","村落",1294,396,2,"一圈白栎围住谷底坡田，田头那株老树高过所有屋脊。","木楼顺等高线错开，低石墙在树下围出半月形晒场。","母亲往蓝布包上绣白栎叶，女儿把鲜叶贴在旁边比大小。","越国镜州 · 五里沟"],["织烟坊","north","城镇",1230,357,2,"两道河湾夹着青瓦长街，蓝布从桥头一直晾到坡顶。","廊桥跨过窄河，两岸染坊前低后高，隔三间留一条水巷。","染工揭下防染的栎叶，露出白纹，再把整匹蓝布卷上竹筒。","越国岚州 · 嘉元城"],["枕霞谷","north","宗门",1164,309,1,"青崖与丹枫环抱谷地，一线碧溪绕过悬廊下的窄瀑。","赭墙黛瓦的主殿踞石肩，木廊贴崖而行，只在瀑顶跨溪一次。","弟子把绣白叶的蓝布包系上鹤背，退到檐下目送它向西北飞。","越国太岳山脉 · 黄枫谷"],["归帆港","north","港口",950,210,2,"一高一矮两片石崖夹住港口，崖缝里挤满白帆。","长短木栈桥交替伸向湾心，崖顶的接鹤台正对内陆。","水手从鹤背取下蓝布包，翻出白叶那面给船头的老人看。","天南北岸 · 无边海"],["量松门","north","宗门",1258,312,2,"松林顺山脊起伏，一串土黄色校场露在树冠之间。","三道木门卡在上山弯处，峰顶练功院沿崖边排开。","新徒踮脚往门柱上刻身高，师兄笑着把他的脚跟按下去。","越国镜州 · 七玄门"],["缺轮井","north","遗迹",1155,356,3,"废矿陷成漏斗，井底露出一轮缺了半边的青石圆盘。","斜井旁散放倒扣的矿斗，半圈石柱沿盘面刻度排列。","老矿工放下一盏油灯，井底竟亮起两团一模一样的火。","越国灵石矿 · 古传送阵"],["杳春涧","north","山水",1300,305,3,"两壁青苔在涧底接成一线，花树只在雾层下方开花。","崖顶草亭围着一道天缝，竹梯在半山腰断成两截。","采药人沿断梯放下空篓，提起时篓底盛着一捧落花。","越国 · 血色禁地"],["剪雾驿","north","城镇",1044,250,3,"两脊平行伸入雾里，脊间笔直的白石道遥指西北港口。","驿舍贴南坡逐间降低，路北每隔一程立一座铜铃架。","脚夫在雾里摇铃，远处的铃依次响起，驮队这才起行。","天道盟 · 溪国驿路"],["候雪院","north","宗门",1134,232,2,"三峰围出一片松林，山腰云开时能看见并排的白屋顶。","三院分据山腰，廊桥在松梢上会合，交点留圆形露台。","守院人捧黑瓷盘候在露台上，第一片雪落下才敲响小磬。","天道盟 · 落云宗"],["叠笏岭","north","山水",1235,228,3,"十余面直立青岩向东倾斜，峰顶平齐如一排笏板。","窄栈道绕行岩背，向阳岩面只凿小龛，保留整片石纹。","拓碑人把长纸铺下石壁，纸尾在云里被另一双手接住。","天道盟 · 云梦山"],["分香寺","north","宗门",1320,220,2,"雾松尽头升起两缕直烟，山风越过峰顶便把烟吹向两侧。","双塔分立鞍部两肩，薄瓦经堂藏在连接两塔的长廊下。","小僧抱着一炉香火走过云桥，依次引燃两座塔前的香。","天道盟 · 北境宗派"],["折圭山","north","宗门",1024,345,1,"山门建在白石岭东麓。向西越过重岭，才到宗门世代看守的分玉峡。","两列灰瓦配殿夹着百级白阶，阶顶正殿供着一方断圭。","弟子用细绳量过断圭的影子，把绳结系在渡江人的行囊上。","正道盟 · 太真门"],["换蹄集","north","城镇",966,298,2,"石山西麓由灰转黄，车辙在山口汇成一把展开的扇子。","马棚和驼棚分占长街两头，街心架高凉棚供商旅换驮。","商贩把货袋从驼背搬到马背，一匹小马伸嘴去够驼铃。","正道盟 · 风都国西缘"],["雨檐洞","north","山水",974,410,3,"岩层向外挑出一截天然石檐，细瀑在檐前垂成珠帘。","茶寮借岩顶作屋面，沿滴水线内侧摆一排矮木凳。","茶娘把三只空壶推到檐下，听着水声挨个换回满壶。","正道盟 · 西部山道"],["捣玉村","north","村落",1080,391,3,"苍灰山坡露出数道白脉，山下碎石滩一直铺到村头。","石屋围着水碓排成两弧，打磨棚沿引水渠向下游延伸。","磨玉匠对日查看薄片，孩子隔着另一片学他的样子。","正道盟 · 风都国村镇"],["悬烛宫","north","宗门",1372,337,1,"黑崖被一道竖缝剖开，缝里数百点朱灯连成一簇烛火。","两壁吊楼上下咬合，底层尖檐挂灯，崖顶只露一座门楼。","掌灯人乘藤篮沉入崖缝，所过之处灯火依次由红转白。","魔道六宗 · 合欢宗"],["听骨窟","north","宗门",1394,255,2,"灰白石拱一重套着一重，远看像巨兽露出山外的肋骨。","石拱根部开成低矮洞门，最深的一道拱下悬着黑木楼。","蒙眼的门徒侧耳贴住岩壁，随山腹的回声挨个挪动木偶。","魔道六宗 · 鬼灵门"],["黑茧里","north","村落",1350,390,3,"深紫桑林顺斜谷蔓延，树冠上浮着一片片银白细网。","高脚竹屋藏在桑树间，屋顶挂细网，底层让给运叶小车。","养蚕人把空茧串成一串挂在窗前，一只银蛾停在最后一枚上。","魔道六宗 · 御灵宗属地"],["反照坪","north","遗迹",1420,410,3,"黑色熔岩铺平谷底，几道殷红石脉直通山腰的残楼。","焦木柱沿石脉排成放射状，残存的屋瓦全翻着亮面。","拾瓦人举起一片残瓦，映出的却是一座灯火通明的楼。","魔道六宗 · 魔焰门"],["九栅关","north","城镇",1216,460,1,"重关山在此裂开宽口，九道横墙逐层落向南方草海。","关墙借山肩起落，九座门洞左右错开，最高一层设会盟楼。","九位执旗人从不同关楼走下，在同一方石台上交换旗位。","九国盟 · 阗天城"],["风字垒","north","遗迹",1010,470,3,"旱坡上一条深沟绕了半圈，沟内两道矮墙交叉如风字。","碎石垒墙只到腰际，缺口顺风向留出，墙角残存一座土楼。","牧童沿旧墙放纸鸢，线被墙头挂住，纸鸢恰好成了楼上的旗。","九国盟 · 丰原国边地"],["摊粮坡","north","村落",1103,455,2,"山北缓坡被削成几级宽台，入秋后台面一片金黄。","圆仓贴山脚紧排，朝阳面全部铺成平场，坡底留车道。","运粮人推着空车折返，晒场上的人顺手往车里丢了一捆稻草。","九国盟 · 边地屯田"],["倒钟壑","north","山水",1320,458,2,"环崖向谷底内收，深处有一口倒扣山头的青铜巨钟。","崖边七座石台都向钟顶倾斜，断索垂进终年不散的薄雾。","巡山人把水碗放在台上，钟身无声，碗里的水却泛起同心纹。","天南险地 · 坠魔谷"],["续篙渡","north","港口",1396,468,3,"染川绕出一片浅滩，两岸竹篙密得像长在水边的芦苇。","泊船石阶分修上下两层，竹棚顺着涨水时的岸线转弯。","老艄公接起两截断篙，试过水深，才把长篙递给年轻人。","九国盟 · 东南水路"],["驮日城","west","城镇",820,380,1,"赭色台地托起一面巨大的金盘，夕阳没入沙丘后盘心仍亮。","夯土院围着深井层层抬高，最高的风塔顶端立一面铜镜。","匠人擦去镜上浮沙，转动铜镜，把最后一道日光送到驼队脚下。","极西之地 · 沙漠西部绿洲"],["行木观","west","宗门",785,310,2,"风蚀台地上立着几条巨大的木腿，背上驮着方正楼阁。","木腿分跨两道深沟，关节处搭检修小台，腹下吊着升降笼。","工匠在大木腿旁蹲下，扶一只巴掌大的木驼学走路。","极西之地 · 千竹教"],["鸣瓮丘","west","山水",870,306,3,"沙浪间露出成排的赤岩圆丘，每座顶端都有一道风孔。","空陶瓮半埋在背风坡，瓮口朝向各处风孔，高低错落。","听风人沿坡走过，听到低音便用木塞堵上一只陶瓮。","天南西界 · 大沙漠"],["残晷驿","west","遗迹",880,399,3,"长直驿道在流沙中时隐时现，孤柱的长影横过整条旧路。","驿站外墙只剩西北角，院心石柱周围露出半圈刻度。","赶驼人用脚拨开积沙，等柱影碰到一道刻痕才叫醒同伴。","极西之地 · 旧驼道"],["掘月井","west","村落",792,471,2,"月牙形盐壳嵌在沙坡底部，几行矮树点出地下水渠的走向。","小院沉入地面半层，井口用拱券遮阳，矮树沿竖井分布。","挑水人把葫芦系在井绳上，伏在井口等底下的人拉动绳结。","极西之地 · 绿洲聚落"],["卧毡谷","west","村落",869,477,3,"两座沙丘背风面夹出一道窄谷，毡毯铺在坡上如彩色石层。","毡房贴谷壁单排摆开，门朝谷底，压毡用的石磙停在坡脚。","两位毡匠各抬一头抖落细沙，一行小脚印又从毡面穿过去。","极西之地 · 沙漠南缘"],["千绳庭","grass","城镇",1175,600,1,"浅丘顶上撑开一面彩绳织成的大伞，草痕从四面汇向伞下。","绳幕从中央高杆垂向两圈毡帐，朝牧道的一侧留出宽口。","牧人按紧一枚旧绳结，给褪色的绳幕添上一道鲜红。","天澜草原 · 部族会聚地"],["走帐坡","grass","村落",985,580,3,"及膝深草中压着几排淡色圆圈，最远那圈只余一弯浅痕。","新毡帐沿旧营地南侧散开，营尾半圈帐子已经拆成木架。","一家人正把毡顶卷上车，小狗还趴在原来门槛的位置。","慕兰草原 · 游牧营地"],["鸣鬃集","grass","城镇",1050,640,2,"两条黄土牧道在缓坡相交，跑马道绕出一只细长的椭圆。","木栏顺跑道围合，马市搭在外圈，几座矮棚专放鞍具。","扎辫人将红穗编入马鬃，马一甩头，红穗就扫过他的鼻尖。","天澜草原 · 部族互市"],["宿雁弯","grass","山水",1100,552,3,"鹿环河转弯处积着一线白沙，越冬雁群把沙线又延长一截。","观雁棚贴芦苇顶搭建，细木板沿干岸铺到最后一簇苇丛。","守棚人伏下身子让雏雁过桥，等最后一只走远才抬头。","慕兰草原 · 河谷湿地"],["追影台","grass","遗迹",1276,655,3,"坡顶一列长石向南偏斜，落日时石影连成一条深色细线。","三层夯土台被雨水冲出豁口，石列尽头留着一对空柱础。","放羊的孩子踩着石影走到尽头，又向空柱础跳了一步。","天澜草原 · 旧祭场"],["听穹帐","grass","宗门",1275,555,2,"平坦草海正中升起一座蓝顶大帐，帐顶银环映着流云。","蓝帐向天敞开圆孔，四座小帐沿银环投下的影子散列。","观星人转动银环，帐内的学徒追着光斑往地毯上缀银珠。","突兀部族 · 天澜圣殿"],["白酪滩","grass","村落",1320,611,3,"浅滩后方草色浓绿，岸上一片片白色酪饼从远处便能认出。","毡棚背对河风，木架沿岸摊开，圈栏与河边隔一条草带。","挤奶人把第一碗奶倒进浅碟，两只小羊挤着凑了过来。","天澜草原 · 河畔牧场"],["裁风驿","grass","城镇",1380,650,2,"草浪止于南麓一道低鞍，山口横着几面补满方布的长幔。","避风墙斜接山口，长幔封住墙缝，车棚缩在墙根背风处。","驿卒剪下吹破的布角，缝上南来车队留下的一块花缎。","天澜草原 · 大晋商路"],["环玺京","south","城镇",1178,840,1,"璧江绕过平原上一方朱印，重重金瓦朝城心逐层升起。","宫台沿南北中轴叠建，水街环绕朱墙，四座平桥对齐城门。","舆图官压着纸角补绘一座新坊，窗外匠人还在给那排房子上梁。","大晋 · 晋京"],["冰绡关","south","城镇",941,744,2,"山口垂着一整幅半透明冰瀑，关楼的暗影从冰后透出来。","石廊贴着冰瀑后壁走，关楼两翼伸出三角形的陡瓦顶。","采药人进关前解下背篓，先拿软刷扫净药叶上的冰晶。","大晋 · 霜郡"],["百碾埠","south","港口",1048,761,2,"璧江在此流出峡谷，沿岸大水轮一架比一架低。","碾坊顺水渠依次排开，仓房退到高地，卸粮台探出河岸。","船工肩头的米袋漏出一线白米，麻雀排成一队跟进仓门。","大晋 · 湳郡"],["分卷台","south","宗门",1158,735,3,"青障山腹裂开一道笔直豁口，两侧石层如摊开的书页。","书楼各占一壁，隔谷相对的两扇高窗间架一条运书索道。","抄书人把新卷装进索篮，收回篮子时里头多了一枝桃花。","大晋儒宗 · 天圣宗"],["丝雨坞","south","村落",1290,784,3,"雨簪溪转过竹林，半山细雨在层层黑瓦间织成银线。","竹楼以斜撑挑出溪岸，檐沟逐户衔接，末端汇入大瓷缸。","修伞人撑开一把新伞放在檐沟下，蹲着看伞底有没有漏光。","大晋 · 东部山乡"],["扶桑棚","south","村落",1410,738,3,"迭云岭背后一片矮桑依山分垄，白墙在桑间排成横线。","蚕室全朝东开长窗，窗下架竹席，桑垄尽头各留一间叶库。","采桑女把一篮嫩叶吊上二楼，空篮再落下来时盛着午饭。","大晋 · 华云州内陆"],["百羽宫","south","宗门",980,823,2,"百羽宫外门坐落在山林间。向东越过草木稀疏的黑石坡，才是落羽火山。","弟子在外门院里养护受伤的山禽，等它们长齐飞羽便送回东山。","饲鸟人伸臂接住一只大鸟，肩上的小鸟沿他后颈挪到另一边。","大晋陇州 · 岳阳宫"],["叠瓷市","south","城镇",1255,837,2,"溪口白土坡被挖成一排浅窟，几缕窑烟斜斜越过青瓷屋脊。","龙窑沿坡斜上，试釉小铺在坡脚夹道而建，碎瓷铺满街心。","窑工拿两片青瓷对着天光比色，等云过以后又换了个位置。","大晋京畿 · 金江郡"],["雨蜕寨","south","村落",921,918,3,"南坡密林常年冒着水汽，几棵巨木从雾里举起竹楼。","树屋借粗枝搭平台，窄藤桥绕过主干，桥下垂着成串虫笼。","老人将一排空蝉蜕摆上窗台，孩子悄悄往排尾添了一枚。","大晋 · 南疆郡"],["翻云阶","south","遗迹",1080,913,2,"雁回峰间横着一道浅色长阶，阶身没入云里又从更高处折出。","石阶每过一峰便换方向，最后一段朝天竖起，尽端仅余门框。","挑灯人登上最后一级平阶，一盏脱手的纸灯继续向上爬。","大晋南疆 · 昆吾山"],["合汛堰","south","山水",1305,915,3,"璧江下游忽然展宽，几列鱼鳞形石堤将急流分成细股。","看水楼架在最高堤头，木桩刻度朝岸，楼下留出汛期水道。","河工摸到桩上新鲜的水印，回头把悬在栏边的浮标升高一格。","大晋 · 南部江道"],["墨屏谷","south","山水",1412,893,2,"深色岩峰在迭云岭尽头合拢，晨雾从林间升起如白兽奔走。","谷口亭子只剩一面刻有兽迹的石屏，屏后小径消失在树根间。","画师刚摹完屏上最后一枚爪印，脚边的软泥里又多了一枚。","大晋 · 万妖谷"]],k3=[["叠霄城","inner","城镇",400,490,1,"叠霄城先有观星台，后有码头。海雾最浓时，船家靠头顶的二十八宿灯辨认归航的方向。","第一批泊船的人沿山结庐，久而久之，灰瓦绕着白石殿长成了一座城。","老渔人把白叶蓝布包里的针线分给船工。趁天盘转过两格，正好缝完一面赤帆。","天星城 · 星宫"],["接斗台","inner","宗门",406,349,2,"削平的山顶高过夜云，南望恰与城顶铜环齐平。","北坡凿长阶通天台，台心留圆池映星。","小道童捞起池里最后一片叶，师父才展星图。","内十二岛 · 01 · 登星岛"],["纸鸢坳","inner","村落",460,378,3,"两道竹岭夹出风口，天上飘着一群彩鱼。","纸坊沿渠排开，山脊只留放鸢的草坡。","女孩把断线接回竹轮，两条纸鱼又并肩飞了。","内十二岛 · 02"],["螺书院","inner","宗门",533,421,2,"白岩层层回卷，螺壳似的山洞正迎旭日。","藏书龛沿洞壁盘旋，外圈设通风晒书廊。","抄书人把贝片夹进书页，合卷时抖出细沙。","内十二岛 · 03"],["绛帆埠","inner","港口",542,500,2,"狭长沙洲横在航道边，大片赤帆铺满浅滩。","染池靠淡水井，晾帆架从井边直排到海堤。","染工在每幅帆角印一尾小鲸，晾干便装船送往叠霄城。","内十二岛 · 04"],["荔火坞","inner","村落",521,566,3,"红土坡上荔枝成林，熟时满山像点了灯。","果园石垣逐级收窄，坡脚连排矮窑烘果。","挑夫故意走得慢，等小儿把最后一枝插进箩里。","内十二岛 · 05"],["玉甑山","inner","山水",460,609,3,"圆山腰间开着一圈泉眼，白汽沿沟口漫下。","临泉搭竹棚，石槽分流到下方三座浴池。","卖糕婆婆掀开泉上的蒸笼，白雾一下遮住了人。","内十二岛 · 06"],["换桅津","inner","港口",392,642,2,"深湾两翼如臂，潮落后露出一排斜卧的桅木。","船坞并列朝南开口，坞尾架高门吊运长木。","木匠从旧桅上锯下刻着身高的那一段还给船主。","内十二岛 · 07 · 南明岛"],["陶鲤镇","inner","城镇",330,598,2,"褐色山梁拖进海里，细长窑烟贴着梁背走。","龙窑顺坡上攀，山脚店铺檐下悬满陶鱼。","学徒把第一尾开裂的陶鲤挂在自家门楣上。","内十二岛 · 08"],["眠鹤滩","inner","山水",268,557,3,"芦苇围成浅白的滩涂，细水分出无数支汊。","木栈绕开巢地，观鹤棚压到芦尖以下。","渡娘收篙让船随水漂过，直到雏鹤钻回芦丛。","内十二岛 · 09"],["听铎宫","inner","宗门",265,487,2,"数道石梁悬在海洞上，涨潮时洞口喷出水雾。","四座小殿各踞一梁，檐铎由海边向山上渐小。","弟子挨檐轻摇铜铎，给缺了一角的系上红绳。","内十二岛 · 10"],["砚心潭","inner","遗迹",288,419,3,"黑色石台中央一汪清水，俯瞰像未干的墨迹。","旧学舍只存半面照壁，水下石案仍排得齐整。","来客在岸边蘸水临字，回头时第一行已干了。","内十二岛 · 11"],["白穗庄","inner","村落",332,354,2,"山腹聚起淡水，白穗梯田沿山弯成半轮月。","田头立高脚粮仓，水碓沿出海溪流逐级错开。","碾米人搁下量斗，捧起新米让盲眼老父闻香。","内十二岛 · 12"],["凛灯洲","inner","港口",409,221,2,"北岬直迎寒流，蓝冰沿礁脊堆成锯齿。","石屋半埋在背风坡，坡顶灯室罩厚云母片。","守夜人拂去灯罩上的霜，朝海雾中一盏小灯挥手。","外二十四岛 · 01"],["衣雪峰","inner","山水",465,252,3,"低矮的灰峰覆满白花，远看常年披雪。","沿花坡散放蜂箱，山腰搭一座无墙草亭。","养蜂人摘下斗笠，一只迷路的蜂还跟着他走。","外二十四岛 · 02"],["断晷岩","inner","遗迹",536,261,3,"两片崩开的石壁在午时才透进一道日光。","巨晷横跨裂谷，断针斜插在西侧石阶里。","测时人沿光缝撒一线白砂，恰好接上旧刻度。","外二十四岛 · 03"],["浮篆阙","inner","遗迹",587,306,2,"海上石台时隐时现，倒影里却总有一座高阙。","白玉门框悬空相套，最内一道门下留空井。","画师在井沿铺开旧画，画里的门又少了一重。","外二十四岛 · 04 · 虚天殿"],["风梳岭","inner","宗门",617,368,2,"十余座窄峰向西斜倒，峰隙间云丝飞快穿过。","各峰腰嵌一间石室，高低索桥穿过云层。","新入门的少年走到索桥中央，终于松开了扶绳。","外二十四岛 · 05"],["青沫湾","inner","村落",663,421,3,"潮水卷起发光的绿藻，整条小湾夜里泛青。","渔屋沿高潮线退后一排，屋前竹架垂晒海菜。","女孩捧一瓢青光走进暗屋，片刻后窗纸亮了。","外二十四岛 · 06"],["望曙港","inner","港口",667,493,1,"双岬朝东豁开一道水门，日轮从门缝里升起。","红白两座灯楼隔水相对，内湾长栈呈扇形铺开。","守灯人擦亮灯罩，水手把白叶蓝布包送上西行的船。","外二十四岛 · 07"],["回舶市","inner","城镇",641,556,2,"两道海流在砾岸前交汇，渔船顺涡绕岸而行。","浮市绕石码头接成一圈，跳板横连相邻两船。","茶贩提壶跨过三块跳板，给转回来的船工续水。","外二十四岛 · 08"],["抱珠浦","inner","村落",625,625,3,"沙嘴弯成蚌壳，内湖水底一格格珠笼清晰可见。","岸上白墙围小院，水边挑出低矮的分珠台。","采珠女把两颗歪珠比在耳旁，妹妹笑着点头。","外二十四岛 · 09"],["栖蜃阁","inner","宗门",579,674,2,"海蚀穹洞连着蓝湖，水雾把楼影托上半空。","阁楼倒挂在洞顶，木梯一直垂到湖心小舟上。","掌舟人等水中梯影对齐船头，才伸手去接来客。","外二十四岛 · 10"],["一去台","inner","遗迹",531,727,2,"赤石高台从南岸探出，台外海面平得像镜子。","石门前铺一列发亮的足印，门后只剩断崖。","白发妇人每年多缝一双鞋，整齐摆在门边。","外二十四岛 · 11 · 皇明岛"],["鲸息丘","inner","遗迹",462,732,3,"潮沟深处露出一副巨骨，弯肋比两侧山丘还高。","无顶石祠嵌进肋骨之间，旧舟翻扣作供桌。","船匠把一艘小木船搁上潮头，送它穿过白骨。","外二十四岛 · 12 · 妖兽墓穴"],["烟橘岛","inner","村落",394,761,3,"岛南暖雾常驻，北坡一层层橘树垂到滩头。","果舍用黑石压瓦，晒皮的藤匾从屋顶排到院中。","路过的脚夫在井台放下一枚铜钱，取走两只橘子。","外二十四岛 · 13"],["伏猿崖","inner","山水",337,732,3,"石崖像蹲踞的巨猿，藤蔓从双臂间垂入潮潭。","旧采藤栈沿峭壁转折，尽头留一座歇脚棚。","采藤人刚解下果袋，一只小猿已在棚顶探头。","外二十四岛 · 14 · 海猿岛"],["雁梢岛","inner","港口",269,717,2,"三条细长沙脊朝东南散开，候鸟满天时如雁尾。","信舟停在沙脊之间，驿楼屋顶立三排风旗。","驿卒给去弦月屿的旧信换了油纸，又收回怀里。","外二十四岛 · 15 · 尾星岛"],["沉钟岛","inner","城镇",212,678,1,"三座大峰夹出深谷，海湾退潮时露出半口铜钟。","石城贴西坡筑三重街市，东坡钟坊沿溪排开。","铸钟师把耳朵贴上新钟，学徒在另一面轻弹指甲。","外二十四岛 · 16 · 魁星岛"],["桑绫岛","inner","村落",171,622,2,"成片桑林覆盖缓坡，山下溪水映着五色长绫。","蚕房靠坡开高窗，染坊沿溪下游设晾绫长廊。","织娘拆开一段青绫，把织歪的小雁改成回头的样子。","外二十四岛 · 17 · 桑星岛"],["沙印门","inner","宗门",156,558,2,"金砂翻过山脊，几道深色石脉把沙坡截成数段。","石墙沿着石脉折转，内院围出一方平整沙场。","晨课散后弟子耙平沙面，绕开一排细小鸟爪印。","外二十四岛 · 18 · 苦门岛"],["归缆湾","inner","港口",132,495,2,"西岸礁石密布，唯一深槽穿过两道白浪。","缆桩由外向内渐密，槽尾建带顶修船台。","老水手把归船的绳结逐一解开，只留一枚空环。","外二十四岛 · 19"],["浮铜湖","inner","山水",158,422,3,"四汪碧湖嵌在青灰岩里，湖上漂着连片铜砂。","木槽从湖口接到石池，池边布两座矮炉。","淘铜人仰躺湖面打盹，草帽随着微波漂远。","外二十四岛 · 20 · 魔湖岛"],["瓦雨镇","inner","城镇",165,356,2,"山谷接住西来的雨云，青瓦屋顶随溪一路转弯。","连檐廊街下穿暗渠，屋脊兽口将雨水引进大缸。","补伞匠在兽口下转一圈新伞，低头找漏下的雨点。","外二十四岛 · 21"],["栖铃岫","inner","宗门",227,310,3,"老榕从岩缝盘出，半边树冠悬在深绿色海面上。","树根间砌石坛，三座木堂沿粗枝高低搭建。","小徒把一枚铜铃挂上新枝，系铃的红绳还嫌长。","外二十四岛 · 22"],["缚云礁","inner","遗迹",274,260,3,"一块平顶巨岩悬在礁盘上方，云从岩底缓缓漏下。","四角铁索锚入石墩，独缺西北一座锚亭。","老匠在铁索上画道白线，次日那线又高了一尺。","外二十四岛 · 23"],["剪浪村","inner","村落",334,250,3,"两道薄礁在岸前交错，把来浪分成细碎白纹。","船板拼出挡风矮墙，院内小屋共用一条烘网廊。","祖孙一人捏住一端，把破网裁成两只浅水兜。","外二十四岛 · 24"],["弦月屿","inner","山水",150,735,2,"月牙形石湾向东北开口，湾中能望见沉钟岛三峰。","洞府藏在瀑后，门前只留一畦药草和一张石案。","闭关人拆开雁梢岛送来的油纸，信里落出一枚雁羽。","小寰岛"],["木髓屿","outer","山水",83,225,2,"老林沿山裂成两半，青绿矿脉像树根直探海底。","崖腰支木绞车，洗石槽沿坡接到南岸小船台。","淘石人把青晶举向日光，里面竟有一片完整的叶子。","碧灵岛"],["惊弦礁","outer","遗迹",48,298,3,"雷云低压铁灰山脊，细亮电光在峰间来回跳动。","山顶残台分据三峰，铜索下坠几乎触到海面。","采石人隔湾望着铜索，等最后一点蓝光熄灭。","雷空岛"],["霜鳍港","outer","港口",83,396,1,"银白岩鳍斜出深水，北去木髓屿的航道夹在鳍间。","仓楼沿礁脚连成折线，海图楼独占最北一角。","领航人把一叶青晶按在图上，船工顺着指尖向北望。","银鲨岛"],["磬峡岛","outer","宗门",53,518,2,"两峰对峙如开合的巨贝，风过峡口发出低鸣。","两岸各凿半座石殿，中间以悬空乐台相连。","琴师忽然按住琴弦，隔海传来一声悠长的鲸鸣。","双峰岛"],["焰藓潭","outer","山水",94,674,3,"深潭陷在环形石壁中，夜里青焰沿着苔痕游走。","高处遗下观潭竹棚，折断的长梯伸进水里。","采藓人看见潭底睁开两点金光，悄悄合上竹篓。","磷火潭"],["藏岚屿","outer","山水",176,821,3,"海兽吐出的浓雾一团团聚拢，只露一株红冠老松。","松根下辟小洞室，碎石径没入雾里的乱花丛。","隐士拎着水壶走入白雾，片刻后花上落起小雨。","雾中岛"],["玄垣墟","outer","遗迹",267,868,1,"黑岩台地东南骤然塌陷，兽潮留下的爪痕横贯旧城。","玄武岩断墙围住半条商街，旧铺前搭漂木棚。","老行商擦亮招牌上的金字，把它重新挂回空门框。","奇渊岛 · 黑石城"],["吞潮眼","outer","山水",351,893,2,"孤礁外海水直坠深渊，巨大鳞背偶尔截断白浪。","礁尖仅余石砌测深台，绳轮朝着渊心倾斜。","测深人松开最后一圈绳，满船的人都盯着空轮。","万丈海"],["绯枝汀","outer","山水",489,887,3,"绯红珊瑚退潮时连成树林，枝间藏着细蓝水道。","竹排搁在潮沟口，架空窄桥跨过最密的珊瑚丛。","赶海人把搁浅的小兽托回水里，一路红枝接连摇动。","红瑚岛"],["披萝岛","outer","港口",558,836,2,"密林把石峰裹成翠塔，垂藤几乎扫到停船的桅尖。","以架空木栈串起林缘竹楼，栈道尽头接石阵台。","采药客拨开垂藤，竹篓里掉出一只打盹的小兽。","凝翠岛"],["失汐台","fog","遗迹",765,88,3,"孤岛刚露出海面，岩壁上旧潮痕还高过人头。","盐灶早已熄灭，沉没的驿舍只露一角灰瓦。","独行的测深人以篙轻触屋脊，在篙身又刻一痕。","七灵岛 · 其一"],["三痕屿","fog","山水",892,63,3,"三条新出水的石脊平行破雾，脊上尚无一株草。","最高处各叠一堆白石，三堆恰能连成一线。","探海人蹲在石堆后，等雾散到能看见第三堆。","七灵岛 · 其二至其四"],["负碑屿","fog","宗门",1011,105,2,"岛背高拱如巨鳌，通体黝黑的石碑沿脊背竖起。","白石道院贴地围成方庭，一条石径贯穿碑林。","拓碑人揭下湿纸，背光看见一幅陌生的海岸线。","七灵岛 · 灵鳌岛"],["醒海涡","fog","山水",1149,71,2,"环礁中海水向天翻涌，旋雾深处时有青光升起。","弧形石阵沿礁内壁断续露头，阵心没入水眼。","观潮人松开一片白羽，羽毛逆着旋流越升越高。","大漩涡"],["丹翎洲","fog","宗门",1283,112,2,"锈红岩层在东侧散成羽状，雨后第一抹青苔浮现。","低矮丹房伏在岩层之间，地火烟道从崖孔伸出。","小药师把一只破陶碗倒扣在新苔上，挡住盐雾。","七灵岛 · 灵凤岛"],["龟文礁","fog","遗迹",1422,77,3,"六角石柱铺到雾里，潮水顺着龟甲般的细缝涨落。","石柱顶散布方形榫孔，残柱脚围出一圈空地。","勘地师拿细绳逐孔相连，一座旧殿的轮廓慢慢显出。","七灵岛 · 灵龟岛"]],M3={north:["岚川诸国","天南","枫谷与层崖围出河谷，山门落在石肩，村镇沿低岸生长。"],west:["赭风碛","极西之地","风蚀台地间露出旧驿道。背风坡有夯土院，长影沿沙丘移动。"],grass:["长缨原","天澜草原","河曲切开草甸。毡帐顺坡散列，风向从系绳与草浪上读出。"],south:["承璧州","大晋","高山夹着宽阔盆地。都城围水铺开，重檐与平桥沿江互相借景。"],inner:["回星海","乱星海 · 内星海","群岛围住峰城。近岸白堤托起灰瓦，山腰朱桥横跨石隙。"],outer:["坠潮洋","外星海","浪蚀礁脊露出深水。人迹缩到崖下，修补过的栈道留下迁居的痕迹。"],fog:["沉雾海","无边海","雪色天际把岛群压成一线。岸标用深色石材，暖灯从雾里显现。"]},S3=[...z3,...k3].map(([e,t,o,s,a,n,r,c,i,l])=>({id:t+"-"+s+"-"+a,name:e,region:t,type:o,u:s,v:a,tier:n,terrain:r,building:c,life:i,reference:l,x:(s-800)*64,z:(a-500)*64})),A3="M 728 389 Q 700 331 782 261 L 856 210 885 155 944 177 926 214 963 192 1015 162 1058 174 1137 139 1194 181 1260 142 1340 160 1423 137 1501 197 1480 244 1555 307 1489 369 1549 425 1475 468 1440 532 1471 607 1425 650 1463 697 1538 745 1512 827 1562 908 1457 962 1308 975 1220 942 1146 974 1018 952 928 973 837 893 877 855 797 771 899 694 930 623 875 569 773 541 712 484 Z",af=[["砚屏山脉",49,[[906,195],[965,247],[917,319],[940,382],[899,491],[968,540]]],["横秋岭",41,[[990,329],[1045,289],[1094,260],[1146,294],[1172,288],[1235,225],[1280,186]]],["暮烛岭",39,[[1440,201],[1390,256],[1399,334],[1350,390],[1375,446],[1458,486]]],["重关山",29,[[1011,467],[1135,480],[1190,498],[1237,464],[1282,462]]],["青障",40,[[944,640],[955,691],[1034,689],[1099,765],[1195,756],[1269,712]]],["迭云岭",58,[[1339,678],[1400,713],[1365,779],[1340,858],[1408,905]]],["雁回峰群",33,[[894,830],[977,808],[1045,840],[1099,910],[1140,931]]],["残照台地",22,[[754,327],[781,373],[807,389],[820,456],[786,499]]]],m1="1258 858",C3=[["染川","M1156 294 Q1164 298 1162 309 Q1158 328 1184 336 T1230 357 Q1234 381 1271 383 C1300 385 1295 404 1326 419 Q1331 441 1374 459 Q1387 465 1396 468 Q1430 479 1457 473"],["青络水","M1102 257 C1071 253 1086 207 1030 218 Q1000 195 939 210"],["鹿环河","M998 510 C1041 555 1061 544 1100 552 S1131 558 1145 569 C1200 613 1228 567 1275 606 C1288 617 1300 615 1320 611 S1355 597 1377 620 Q1411 634 1454 621"],["璧江",`M986 692 Q971 739 1048 761 C1121 768 1083 836 1178 840 C1212 841 1239 848 ${m1} C1287 874 1292 894 1305 915 Q1325 948 1322 961`],["雨簪溪",`M1348 778 C1320 774 1297 772 1290 784 C1275 810 1267 818 1255 837 Q1248 848 ${m1}`]],sp=["白栎坳","织烟坊","枕霞谷","归帆港","望曙港","叠霄城"],ap=[[914,202],[852,165],[712,184],[654,323]],ip=[{name:"人界全图",box:[0,0,1600,1e3],title:"一海七境",intro:"从山谷织坊飞向环山海城。先看海陆轮廓，再放大看屋脊、岸线和当地人留下的生活痕迹。"},{name:"岚川诸国",box:[879,132,681,410],title:"四方山门",intro:"西有石脊，东有暮烛岭，北面看海，南面通草原。以河流和鞍部组织四方聚落，虚线只表明聚落的分组。"},{name:"星海群岛",box:[0,144,727,787],title:"一城与三十六岛",intro:"回星海的内十二岛和外二十四岛都属于内海。弦月屿另计。再向西或向南才进入坠潮洋。"},{name:"山川水系",box:[694,93,884,906],title:"山分水合",intro:"八条山脊控制地势起伏，五段水系连接谷口与冲积平地。线条是地形生成的控制草图，河床高程还需实测。"},{name:"飞行样段",box:[296,137,1084,445],title:"蓝布包的去向",intro:"一只白栎叶纹的蓝布包串起山村、织坊、宗门和港口。出港后看两座灯楼，最后对准叠霄城的观星环。"}],Nt=S3.map(e=>({...e,x:(e.u-600)*64,z:(e.v-124)*64})),g1=Nt.find(e=>e.name==="候雪院"),ft={x:g1.x+2160,z:g1.z},v1=Nt.map((e,t)=>({action:e.id,name:e.name,region:e.region,site:e,wonder:void 0,extraWonder:void 0,stage:t+15,pose:[e.x,500,e.z,-.25,e.name],heading:0})),x1={枕霞谷:[-100,572,410,35,-308,223],折圭山:[137,582,351,-83,-377,279],悬烛宫:[65,521,399,-73,-268,278],九栅关:[-186,716,435,39,-160,292],驮日城:[96,621,256,0,-175,160],千绳庭:[-105,675,223,0,-223,127],环玺京:[-220,600,331,0,-272,98],叠霄城:[731,90,142,155,0,149],望曙港:[115,731,282,-46,-50,78],沉钟岛:[135,726,320,-40,-280,172],霜鳍港:[-105,710,299,0,-75,145],玄垣墟:[-205,689,390,125,-240,195]},y1={枕霞谷:[-180,423],九栅关:[180,353],叠霄城:[-120,258,!0],折圭山:[180,303],悬烛宫:[60,489],驮日城:[180,260,!0],千绳庭:[240,298],环玺京:[-180,262],沉钟岛:[180,314,!0],望曙港:[240,320,!0],霜鳍港:[-120,245],玄垣墟:[-180,299]};function $3({name:e,x:t,z:o}){if(!y1[e])return;const[s,a,n]=y1[e],r=1700;return{label:n?"自东飞入":"自南飞入",flightLength:r*2,heading:n?Math.PI/2:0,pose:[t+(n?r:s),a,o+(n?s:r),-.29]}}function T3(e,t){const{x:o,z:s,name:a}=e;function n(r,c,i,l,p,d=t(o+c,s+i),u=!1){return{label:r,heading:l,meadow:u,pose:[o+c,Math.max(d,t(o+c,s+i))+1.65,s+i,p]}}if(a==="叠霄城")return n("东港集市",402,-93,Math.PI-.26,-.074,6.16);if(a==="枕霞谷")return n("枫溪观瀑",16,159,.052,.118);if(a==="悬烛宫")return n("地宫入口",0,-588,0,.047,54.35);if(a==="织烟坊")return n("染坊街",153*Math.SQRT1_2,53*Math.SQRT1_2,Math.PI/4-.32,-.076,5.15);if(a==="千绳庭")return n("金穗花原",-54,446,0,-.06,void 0,!0);if(a==="白栎坳")return n("绯霞花坡",0,390,0,-.115,void 0,!0);if(a==="候雪院")return{label:"云上雪岭",heading:.13,pose:[ft.x+95,1410,ft.z+184,-.1]};if(a==="鸣瓮丘")return n("风过沙脊",-400,660,-.36,-.14,107);if(a==="量松门")return n("翠林松涛",50,405,.12,-.12,99);if(a==="续篙渡")return n("丹枫河湾",0,261,-.74,-.23,43);if(["环玺京","九栅关","驮日城"].includes(a))return n("长街",0,69,0,.026)}function rp(e){for(const t of v1){const{x:o,z:s,name:a,type:n,tier:r,region:c}=t.site;let i=0,l=n==="港口"?185:[0,170,115,76][r],p=0,d=0,u=Math.max(0,e(o,s))+[0,12,7,4][r],f=Math.max(0,e(o,s))+[0,62,42,28][r];(n==="宗门"||a==="环玺京")&&(u+=13),a==="织烟坊"&&([i,l,f,p,d,u]=[132,132,50,0,0,9]),a==="行木观"&&(l=149,f+=10,u+=37),a==="倒钟壑"&&(l=138,u+=24,f+=19),a==="听骨窟"&&(l=168,u+=46,f+=14),(a==="雨檐洞"||a==="冰绡关"||a==="玉甑山"||a==="弦月屿"||a==="杳春涧")&&(l+=33,u+=17,f+=10),/翻云阶|浮篆阙|惊弦礁|缚云礁|鲸息丘|叠笏岭|木髓屿|藏岚屿|墨屏谷|伏猿崖|雨蜕寨/.test(a)&&(l+=52,u+=25,f+=12),/宿雁弯|合汛堰|绯枝汀|焰藓潭|眠鹤滩|浮铜湖/.test(a)&&(f+=26,d=-24),x1[a]&&([i,l,f,p,d,u]=x1[a]),(a==="吞潮眼"||a==="醒海涡")&&([l,f,u]=[128,60,4]);for(let m=0;m<16;m++){const h=m/20,g=e(o+i+(p-i)*h,s+l+(d-l)*h);f=Math.max(f,(g+6-h*u)/(1-h))}t.close=T3(t.site,e),t.flight=$3(t.site),t.heading=Math.atan2(i-p,l-d),t.pose=[o+i,f,s+l,Math.atan2(u-f,Math.hypot(i-p,l-d)),M3[c][0]+"　·　"+a]}return v1}function cp(e,t,o=1/0,s=o){let a=null,n=1/0;for(const r of Nt){const c=(e-r.x)**2+(t-r.z)**2;c<n&&c<(r.tier===1?s:o)**2&&(a=r,n=c)}return a}function lp(e,t){return Math.abs(e)<3400&&t>=-6500&&t<1600}function Bc(e,t){const o=e/64+600,s=t/64+124;return s<151?"fog":o<715?(o-400)**2+(s-490)**2<305**2?"inner":"outer":s<524?o<919?"west":"north":s<692?"grass":"south"}const Es=17,si=(Es-1)/2,un=96,w1=9,{smoothstep:P3,clamp:j3}=rt,rf=`
uniform vec4 snowArea;
uniform sampler2D snowCover;
float powderAt(vec2 p) {
  if(snowArea.w<.001)return 0.;
  vec2 uv=(p-snowArea.xy)*snowArea.z;
  return textureLod(snowCover,uv+.5,0.).r*(1.-smoothstep(.39,.48,max(abs(uv.x),abs(uv.y))));
}
`;function cf(e){return{snowArea:{value:(e==null?void 0:e.area)??new Te},snowCover:{value:(e==null?void 0:e.cover)??null}}}function D3(){const e=new Map,t=new Uint8Array(Es*Es),o=new xo(t,Es,Es,lr);o.minFilter=o.magFilter=vo,o.needsUpdate=!0;const s=new Te(0,0,1/(Es*un),0),a=new Te,n={value:null};let r=0,c=0,i=0;function l(v,y,k,w){const z=Math.round(y.x/un),C=Math.round(y.z/un),M=z*un!==s.x||C*un!==s.y;if(r+=k,!M&&r<.1)return c;if(v>=i){for(const[S,T]of e)v-T.seen>80&&e.delete(S);i=v+10}const A=w.snow*(1+.75*w.gale);if(!e.size&&!A&&!s.w)return r=0,0;const b=M?k:r;r=0;let $=0;for(let S=-si,T=0;S<=si;S++)for(let j=-si;j<=si;j++,T++){const F=(C+S)*65536+z+j,V=e.get(F),O=Math.hypot((z+j)*un-y.x,(C+S)*un-y.z),E=A*(1-P3(O,260,680)),D=V?V.mass-Math.max(0,v-V.seen-b)/75:0,R=E>0?E/18:-(.013+.023*w.day+.105*w.rain),_=j3(Math.max(0,D)+b*R,0,1);_>0?V?(V.mass=_,V.seen=v):e.set(F,{mass:_,seen:v}):V&&e.delete(F),t[T]=Math.round(255*_),$=Math.max($,_),!j&&!S&&(c=_)}return s.set(z*un,C*un,1/(Es*un),$),o.needsUpdate=!0,c}function p(v,y=!1){const k=v.onBeforeCompile,w=v.customProgramCacheKey();v.customProgramCacheKey=()=>w+(y?"/snowRoof":"/snow"),v.onBeforeCompile=function(z,C){k.call(this,z,C),Object.assign(z.uniforms,{snowArea:{value:s},snowCover:{value:o},roofArea:{value:a},roofDepth:n}),z.fragmentShader=_3+z.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if(snowArea.w>.001){
          vec3 location=cameraPosition-vViewPosition*mat3(viewMatrix);
          float up=(normal*mat3(viewMatrix)).y;
          diffuseColor.rgb=settledSnow(location,up,diffuseColor.rgb,${y?"1.":"0."});
        }`)}}const d=240,u=512;let f,m,h,g=0;function x(v,y,k,w){if(s.w<.001||k<g&&Math.hypot(w.x-a.x,w.z-a.y)<26&&Math.abs(w.y+970-a.z)<210)return;f||(f=new X2(-d/2,d/2,d/2,-d/2,0,2048),f.up.set(0,0,-1),f.layers.set(w1),h=new Zl({side:Ee,colorWrite:!1}),n.value=new K2(u,u),m=new Ic(u,u,{depthTexture:n.value})),g=k+.6;const z=A=>Math.round(A*u/d)*d/u;a.set(z(w.x),z(w.z),w.y+970,1/d),f.position.set(a.x,a.z,a.y),f.lookAt(a.x,w.y,a.y);const C=y.overrideMaterial,M=v.getRenderTarget();try{y.overrideMaterial=h,v.setRenderTarget(m),v.render(y,f)}finally{y.overrideMaterial=C,v.setRenderTarget(M)}}return{step:l,coat:p,shelter:x,area:s,cover:o,roof:v=>v.layers.enable(w1)}}const _3=`
uniform vec4 snowArea, roofArea;
uniform sampler2D snowCover, roofDepth;
float flakeHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float driftNoise(vec2 p){
  vec2 a=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(flakeHash(a),flakeHash(a+vec2(1,0)),f.x),
             mix(flakeHash(a+vec2(0,1)),flakeHash(a+1.),f.x),f.y);
}
float dryRoof(vec2 uv,float y){
  float fraction=texture2D(roofDepth,uv+.5).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    fraction=1.-fraction;
  #endif
  float above=roofArea.z-2048.*fraction-y;
  return smoothstep(.64,1.23,above);
}
vec3 settledSnow(vec3 p,float up,vec3 paint,float building){
  if(up<.27 || p.y<.25)return paint;
  vec2 local=(p.xz-snowArea.xy)*snowArea.z;
  float amount=texture2D(snowCover,.5+local).r*(1.-smoothstep(.39,.48,max(abs(local.x),abs(local.y))));
  if(amount<.005)return paint;
  vec2 roofUV=(p.xz-roofArea.xy)*vec2(1.,-1.)*roofArea.w;
  float edge=max(abs(roofUV.x),abs(roofUV.y));
  if(edge<.5 && roofArea.w>0.){
    float cover=dryRoof(roofUV,p.y);
    // Wind pushes powder just under the eaves. A wider footprint on flat
    // ground softens the canopy edge without erasing narrow ridge tiles.
    vec2 spread=vec2(mix(1.26,.32,building)*roofArea.w,0.);
    float around=dryRoof(roofUV+spread,p.y)+dryRoof(roofUV-spread,p.y)
      +dryRoof(roofUV+spread.yx,p.y)+dryRoof(roofUV-spread.yx,p.y);
    amount*=1.-(.36*cover+.16*around)*(1.-smoothstep(.42,.5,edge));
  }
  vec2 uv=p.xz+vec2(.21,-.16)*p.y;
  float bank=driftNoise(uv*.35);
  float grain=driftNoise(uv*2.9);
  float frost=driftNoise(uv*12.8);
  float load=amount+.59*(bank-.5)+.24*(grain-.5)+.085*(frost-.5);
  float slope=smoothstep(.30,mix(.87,.74,building),up);
  float sheet=smoothstep(.03,.42,load-.45*(1.-slope))*slope*smoothstep(0.,.16,amount);
  float detail=clamp(dot(paint,vec3(.29,.56,.15)),0.,.55);
  vec3 ice=vec3(.72,.843,.94)*(.71+.15*grain+.16*bank+.075*frost+.26*detail);
  ice*=.86+.23*bank+.19*building;
  return mix(paint,ice,sheet*(.89+.09*building));
}
`,{min:j0,max:ba,floor:Cn,ceil:dc,sqrt:lf,hypot:x0}=Math,Gi=e=>j0(1,ba(0,e)),ff=e=>(e-600)*64,_i=e=>(e-124)*64;function uf(e){const t=e.match(/[A-Z]|-?[\d.]+/g);let o=0,s,a,n,r,c;const i=[];function l(){return[Number(t[o++]),Number(t[o++])]}for(;o<t.length;){if(/[A-Z]/.test(t[o])&&(s=t[o++]),s==="Z"){i.push(i[0]);break}if(s==="M"||s==="L"){const v=l();i.push(v),a=r=v[0],n=c=v[1];continue}const p=s==="C"||s==="S",[d,u]=s==="T"||s==="S"?[2*a-r,2*n-c]:l(),[f,m]=p?l():[d,u],[h,g]=l(),x=dc((x0(a-d,n-u)+x0(d-f,u-m)+x0(h-f,g-m))/2);for(let v=1;v<=x;v++){const y=v/x,k=1-y,w=p?k*k*k:k*k,z=p?3*k*k*y:2*y*k,C=p?3*k*y*y:0,M=p?y*y*y:y*y;i.push([a*w+d*z+f*C+h*M,n*w+u*z+m*C+g*M])}a=h,n=g,r=f,c=m}return i}const bt=464,X0=456,y0=680,w0=100,Wt=new Float32Array(bt*X0),pc=new Float32Array(bt*X0),$r=uf(A3);for(let e=0;e<X0;e++){const t=w0+e*2,o=[];for(let s=1;s<$r.length;s++){const[a,n]=$r[s-1],[r,c]=$r[s];n>t!=c>t&&o.push((a-y0+(r-a)*(t-n)/(c-n))/2)}o.sort((s,a)=>s-a);for(let s=0;s<o.length;s+=2)Wt.fill(1,e*bt+dc(o[s]),e*bt+dc(o[s+1]))}const Fi=Wt.slice();for(let e=0;e<Wt.length;e++){const t=Fi[e];Wt[e]=e>bt&&(t!==Fi[e-1]||t!==Fi[e-bt])?0:1e5}for(const e of[1,-1])for(let t=e>0?bt+1:Wt.length-bt-2;t>bt&&t<Wt.length-bt-1;t+=e)Wt[t]=j0(Wt[t],Wt[t-e]+128,Wt[t-bt*e]+128,Wt[t-(bt+1)*e]+181,Wt[t-(bt-1)*e]+181);for(let e=0;e<Wt.length;e++)Fi[e]||(Wt[e]=-Wt[e]);for(const[,e,t]of af)for(let o=1;o<t.length;o++){const[s,a]=t[o-1],[n,r]=t[o],c=n-s,i=r-a,l=1/(c*c+i*i);for(let p=ba(0,Cn((j0(a,r)-e-w0)/2));p<X0&&p*2+w0<=ba(a,r)+e;p++)for(let d=ba(0,Cn((j0(s,n)-e-y0)/2));d<bt&&d*2+y0<=ba(s,n)+e;d++){const u=d*2+y0-s,f=p*2+w0-a,m=Gi((u*c+f*i)*l),h=Gi(1-lf((u-c*m)**2+(f-i*m)**2)/e);pc[p*bt+d]=ba(pc[p*bt+d],h*h*(3-2*h))}}function df(e,t,o,s){const a=(t-ff(y0))/128,n=(o-_i(w0))/128;if(a<0||n<0||a>=bt-1||n>=X0-1)return s;const r=Cn(a),c=Cn(n),i=r+c*bt,l=a-r,p=n-c;return(e[i]*(1-l)+e[i+1]*l)*(1-p)+(e[i+bt]*(1-l)+e[i+1+bt]*l)*p}const pf=(e,t)=>df(Wt,e,t,-5e3),F3=(e,t)=>df(pc,e,t,0),Ui=new Map,hf=(e,t)=>e*1024+t;function fs(e,t){return Ui.get(hf(Cn(e/512),Cn(t/512)))}function mr(e,t,o,s,a){for(let n=Cn((o-a)/512);n<=Cn((o+a)/512);n++)for(let r=Cn((s-a)/512);r<=Cn((s+a)/512);r++){const c=hf(n,r);Ui.has(c)||Ui.set(c,{rivers:[],islands:[],sites:[],peaks:[]}),Ui.get(c)[e].push(t)}}const b1=[[1500,466],[939,194],[1490,607],[1322,996]],U3=Nt.filter(e=>e.region==="north"||e.region==="grass"||e.region==="south"),ai=Nt.find(e=>e.name==="枕霞谷");for(const[e,[,t]]of C3.entries()){const o=uf(t);if(b1[e]&&o.push(b1[e]),e===0){const a=o.findIndex(([,c])=>_i(c)>ai.z-300),n=o.findIndex(([,c])=>_i(c)>ai.z+280),r=[[-87,-296],[-87,-222],[0,-196],[0,-165]];for(let c=-143;c<=264;c+=22)r.push([14*Math.sin(c/55),c]);o.splice(a,n-a,...r.map(([c,i])=>[ai.u+c/64,ai.v+i/64]))}let s;for(const[a,n]of o){let r=ff(a),c=_i(n);for(const i of U3){const l=r-i.x,p=c-i.z,d=x0(l,p);if(d>650)continue;const u=Gi((650-d)/350),f=u*u*(3-2*u);i.name==="织烟坊"?(r+=f*(p-l)/2,c+=f*(l-p)/2):i.name==="枕霞谷"&&(p<-300||p>280)?r+=f*((p<0?-87:0)-l):i.name==="白栎坳"?r+=f*(202+.35*p-l):i.type==="港口"?c+=f*(114-p):i.name==="丝雨坞"||i.name==="叠瓷市"||i.name==="合汛堰"?r+=f*(164-l):(i.name==="环玺京"||i.name==="白酪滩"||i.name==="宿雁弯")&&(c+=f*((i.tier===1?222:170)-p))}if(s){const i=r-s.x,l=c-s.z,p=x0(i,l);if(p>0){const d={x:s.x,z:s.z,dx:i,dz:l,inv:1/(p*p)};mr("rivers",d,(r+s.x)/2,(c+s.z)/2,480+p/2)}}s={x:r,z:c}}}function z1(e,t,o){let s=230400;for(let a=0;a<e.length;a++){const n=e[a],r=t-n.x,c=o-n.z,i=Gi((r*n.dx+c*n.dz)*n.inv);s=j0(s,(r-n.dx*i)**2+(c-n.dz*i)**2)}return lf(s)}const{abs:Bn,max:Ao,min:Jn,sin:Wa,cos:Wc,hypot:mf,sqrt:gf}=Math,I3=2050;function Fs(e,t,o,s,a,n){const r=1.24*Ao(s,a);mr("peaks",{x:e,z:t,elevation:o,width:s,depth:a,c:Wc(n),s:Wa(n),reach:r},e,t,r+I3)}const Oa=Nt.find(e=>e.name==="候雪院");Fs(Oa.x-885,Oa.z-522,1260,787,1070,-.45);Fs(Oa.x+138,Oa.z-949,1590,1040,840,.28);Fs(Oa.x+922,Oa.z-355,1140,710,946,.52);for(const[e,t,o,s,a,n]of[[-764,-1130,1090,692,777,-.55],[-392,-1355,1390,949,864,.26],[-626,-1268,1280,653,661,-.61],[-80,-1104,880,480,608,.13],[344,-1610,1420,1130,938,-.24],[546,-1622,1340,713,894,-.48],[97,-1548,1230,644,822,.52],[409,-1088,783,555,397,.21],[768,-1181,965,735,680,.61],[1376,-987,1270,938,948,-.46],[1495,382,734,786,935,-.52]])Fs(ft.x+e,ft.z+t,o,s,a,n);function q3(e,t,o,s){const a=e-ft.x,n=t-ft.z;if(Bn(a)>=1120||Bn(n)>=710)return o;const r=s(e*.005,t*.005)-.5,c=gf((a/571)**2+((n-49*Wa(a*.008))/318)**2)+.26*r+.065*(s(e*.023,t*.019)-.5);if(c>=1.72)return o;const i=Ao(0,Jn(1,(c-1.02)/.7)),l=Ao(0,c-1),p=Ao(-18,Jn(0,c-1)*123)+l*(35+37*r+49*l),d=47+62*Ao(0,Jn(1,-n/230)),u=Ao(0,Jn(1,(1.72-c)/.39)),f=o+Ao(0,44+d*(.54+r)+12*Wa(.012*a+.023*n)-o)*u;return p+(f-p)*i*i*(3-2*i)}function Fn(e,t,o,s,a){const n=Wc(a),r=Wa(a),c=Wa(.013*e+.017*t);function i(l,p,d,u,f,m){Fs(e+s*(l*n-p*r),t+s*(p*n+l*r),o*d,s*u,s*f,a+m)}i(0,0,1,1,.77,0),i(-.54,.12*c,.79+.08*c,.73,.59,.68),i(.41,-.18,.84-.08*c,.78,.62,-.44),i(.21*c,.52,.63+.09*c,.65,.47,1.19)}for(const e of[[-3970,-2130,1520,1020,.44],[-4910,-3300,1790,968,.26],[1490,-2370,1370,960,-.43],[2500,-2040,1670,1110,.72],[3060,-3890,1840,1140,-1.12],[2630,-5470,1490,895,.92],[-5100,-5430,1530,1030,1.44],[-1220,-7940,1780,1180,-.29],[340,-7530,1290,902,.53],[2340,2350,1420,1080,.38],[-1630,2990,1660,1090,-.51],[-470,2420,1160,810,-.62]])Fn(...e);Fs(-954,-1460,1410,674,388,-.08);Fs(-1234,-1590,1250,443,351,-.21);Fs(-652,-1370,1130,385,367,.13);Fn(ft.x-1540,ft.z-2120,1810,1100,-.32);Fn(ft.x+2240,ft.z-1710,1580,1140,.54);const _n=Nt.find(e=>e.name==="白栎坳");Fn(_n.x-1490,_n.z-1780,1770,1140,-.48);Fn(_n.x-2150,_n.z+180,1320,1060,.21);Fn(_n.x+1620,_n.z-480,1560,1120,-.63);Fn(_n.x+1170,_n.z-2450,1880,1080,.32);Fn(_n.x-745,_n.z-3820,1530,1230,.15);for(const e of[[-7e3,6100,1650,1010,-.52],[-3530,6270,1310,894,.23],[-15550,12e3,1520,1100,.94],[-16550,10350,1740,1020,.47],[-11130,20300,1610,1090,-.31],[-9390,20620,1320,960,.48],[-23800,19200,1840,1170,-1.26],[-23280,17480,1530,960,-.58],[-6e3,33200,1790,1210,.91],[-6970,31920,1230,1040,.32],[1450,20800,1610,1050,.24],[100,20340,1450,910,.88],[-31800,12550,1640,1110,.71],[-30520,13800,1300,905,.83],[-22300,31700,1690,1190,-.55],[-20950,31170,1390,1070,.19],[-28950,35500,1570,930,1.12],[-3e4,34100,1810,1140,.63],[-19500,42100,1640,1100,-.31],[-17800,41800,1430,1040,.28]])Fn(...e);for(const[,e,t]of af)for(let o=1;o<t.length;o++){const[s,a]=t[o-1],[n,r]=t[o],c=Math.ceil(mf(n-s,r-a)/25),i=Math.atan2(r-a,n-s);for(let l=0;l<c;l++){const p=(l+.5)/c,d=(s+p*(n-s)-600)*64,u=(a+p*(r-a)-124)*64;if(d<18200||u>23200&&u<35900||pf(d,u)<1550||!l3||Nt.some(h=>(h.x-d)**2+(h.z-u)**2<(h.tier===1?3950:2070)**2))continue;const f=925+5*e,m=1500+349*Wa(d*.034+u*.009);Fn(d,u,m,f,i+.32*Wc(d*.017))}}function fp(e,t){var o;return!!((o=fs(e,t))!=null&&o.peaks.length)}function L3(e,t){var a;const o=(a=fs(e,t))==null?void 0:a.peaks;if(!(o!=null&&o.length))return 0;let s=0;for(const n of o){const r=n.x<5e3?520:1250,c=Jn(1,Ao(0,(n.reach+r-mf(e-n.x,t-n.z))/(r-110)));s=Ao(s,c*c*(3-2*c))}return s}function vf(e,t,o,s,a){let n=0;for(let c=0;c<o.length;c++){const i=o[c],l=e-i.x,p=t-i.z;if(Bn(l)>=i.reach||Bn(p)>=i.reach)continue;const d=(l*i.c+p*i.s+149*(s(e*.0031,t*.0037)-.5))/i.width,u=(p*i.c-l*i.s+155*(s(t*.0023,e*.004)-.5))/i.depth,f=gf(d*d+u*u);if(f>=1)continue;const m=Bn(s(d*5.1+51,u*3.2+6)-.5),h=Jn(Bn(u+.23*d),Bn(d+.58*u),Bn(d-.84*u)),g=Jn(.14,Bn(d)*.59)*(1-f),x=Ao(0,1-f*3.6),v=1-f+g-Jn(.15,.32*h)-.29*m+.188*(a-.36)*(1-.74*x)-.086*x*x;n=Ao(n,i.elevation*Ao(0,v)*Jn(1,(1-f)*4))}const r=Ao(0,n-160);return n+.51*r*r/(r+110)}const{lerp:ii,smoothstep:Oc}=rt,hc={id:"storm",name:"雷雨",count:1,interval:8,power:1,rain:1},xf={id:"tempest",name:"大雷阵",count:4,interval:3,power:1.6,rain:1.8},yf={id:"downpour",name:"大暴雨",rain:2},ri=Nt.find(e=>e.name==="瓦雨镇"),N3=[{...yf,id:ri.id,name:ri.name,x:ri.x,z:ri.z,core:255,radius:610},{...xf,id:"summit",name:"惊雷峰",x:414,z:12,core:178,radius:355,base:565}],V3=[["count","每阵落雷",1,6,1," 道"],["interval","间隔",1.5,15,.5," 秒"],["power","雷电强度",.5,2.5,.1," 倍"],["rain","雨量",.3,2.5,.1," 倍"]];function wf(e,t,o=N3){let s=hc,a=0;for(const r of o){const c=Math.hypot(e.x-r.x,e.z-r.z),i=1-Oc(c,r.core,r.radius);i>a&&(s=r,a=i)}const n=(s.base??0)*a;return t==="tempest"?s=xf:t==="downpour"?s=yf:t!=="auto"&&(s=hc),{profile:s,weight:t==="auto"?a:0,lift:n}}function k1(e,t={}){const o={};for(const[s,,a,n,r]of V3){if(e[s]==null)continue;const c=Number.isFinite(t[s])?t[s]:e[s];o[s]=rt.clamp(Number((Math.round(c/r)*r).toFixed(1)),a,n)}return o}function R3(e,t){const o=e.zoneWeight,s=o?Oc(o,.32,.91):1;e.count=Math.round(ii(1,t.count??1,s)),e.interval=ii(hc.interval,t.interval??8,s),e.power=ii(1,t.power??1,s),e.rainScale=ii(1,t.rain,o||1)}function B3(){let e=-1,t=0,o,s;const a=[];function n(){o=s=null,a.length=0,t=0}function r(c,i,l,p,d){if(i.flash=i.arc=0,l||d*i.storm<.065)return n();if(c<e&&n(),e=c,o==null&&(o=c+Math.min(1.65,i.interval*.42)),c>=o){const h=++t,x=h%2===0?.78+.19*Math.cos(h*3.21):.11+.075*Math.sin(h*5.41),v=.24+x*2.4*(i.count>1?.65:1);s={index:h,start:c,distance:x,due:c+v,bearing:0},!p&&i.below>.01&&(i.strike=s),a.push(s),o=c+i.interval*(1+.105*Math.cos(h*2.24))}if(!s)return;const u=c-s.start,f=i.storm*d;if(!p&&u<.92){const h=Math.exp(-u*8)+.46*Math.exp(-((u-.15)**2)*315),g=i.below*f;i.flash=Math.min(1,h*Math.sqrt(i.power))*(1-.42*s.distance)*g,i.arc=g*(1-Oc(u,.19,.73+.065*i.power))}const m=a.findIndex(h=>c>=h.due);if(m>=0){const{distance:h,bearing:g}=a.splice(m,1)[0];i.thunder={distance:h,bearing:g,volume:f*(.25+.75*i.below)*(.63+.37*i.open)*Math.sqrt(i.power)}}}return{reset:n,tick:r}}const{smoothstep:Fe,lerp:Nn}=rt,{sin:Ii,cos:Zi,PI:bf,hypot:l0,max:Gs}=Math,W3=Nt.filter(e=>e.tier===1),M1=Nt.find(e=>e.name==="白栎坳"),zf=810,O3=920,E3={clear:.11,clouds:.69,mist:.44,drizzle:.64,rain:.91,downpour:1,storm:1,tempest:1,snow:.83,blizzard:.96,clearing:.52,sunshower:.34,stardrift:.18};function Tr(e,t,o){return e+=10*o-21248,t-=3*o+16560,.5+.32*Zi(e*.00116+t*38e-5-.34)+.18*Zi(t*.00154-e*43e-5+.4)}const up=[["auto","随风"],["clear","晴空"],["clouds","多云"],["mist","薄雾"],["drizzle","绵雨"],["rain","山雨"],["downpour","大暴雨"],["storm","雷雨"],["tempest","大雷阵"],["snow","飞雪"],["blizzard","风雪"],["sunshower","晴雨有虹"],["clearing","初霁"],["stardrift","流岚星辉"]],kf="子丑寅卯辰巳午未申酉戌亥",dp=[["auto","自动 · 60 分钟一天"],...Array.from(kf,(e,t)=>[String(t*2),e+"时 · "+String(t*2).padStart(2,"0")+":00"])],Mf=3600,S1=Mf/24;function Sf(e){return(8*S1+e)%Mf/S1}function G3(e){const t=Math.floor(e),o=kf[Math.floor((t+1)/2)%12],s=Math.floor(e*60+1e-8)%60;return o+"时 · "+String(t).padStart(2,"0")+":"+String(s).padStart(2,"0")}function Z3(e,t,o="auto",s="auto",a=e,n,r,c){const i=s==="auto"?Sf(a):Number(s),l=Ii((i-6)*bf/12),p=Fe(l,-.2,.18),d=1-Fe(Math.abs(l+.014),.035,.52),u=0,f=1-Fe(l0(t.x-1960,t.z+90),395,1040),m=Fe(l0(t.x,t.z),7100,9800);let h=2700**2;for(const le of W3)h=Math.min(h,(le.x-t.x)**2+(le.z-t.z)**2);const g=1-Fe(Math.sqrt(h),1680,2700),x=1-Fe(l0(t.x,t.z+5200),675,1180),{profile:v,weight:y,lift:k}=wf(t,o),w=Tr(t.x,t.z,e),z=w*(.76+.24*u)+f*.12;let C=.23+.76*Fe(z,.28,.85),M=Fe(z,.623,.83),A=Fe(z,.695,.755)*(1-u)*(1-f),b=(.17+.68*d)*(1-Fe(z,.4,.7));const $=Tr(t.z,-t.x,e),S=Tr(t.z,-t.x,e*.57+65),T=Fe(M,.02,.19)*(1-Fe(M,.23,.65))*(1-f);let j=T*Fe(S,.54,.84),F=T*(1-j),V=f*Fe(M,.58,.92),O=(1-Fe(z,.22,.46))*Fe(S,.45,.77)*(1-f);if(C*=1-.42*j,y>0){const le=Fe(y,0,.55);C=Nn(C,1,le),M=Nn(M,1,le),A=Nn(A,v.count?Fe(y,.24,.82):0,le),b=Nn(b,.23,le),F*=1-le,j*=1-le,O*=1-le}o!=="auto"&&(C=E3[o]??.23,F=+(o==="drizzle"),V=+(o==="blizzard"),j=+(o==="sunshower"),O=+(o==="stardrift"),M=["rain","downpour","storm","tempest","snow","blizzard"].includes(o)?1:.46*F+.24*j,A=o==="storm"||o==="tempest"?1:0,b=o==="mist"?1:o==="clearing"?.32:0),b=Gs(b,.39*F,.38*V,.15*O);const E=+(o==="tempest"||o==="downpour"||o==="blizzard"),D=136*Fe(C,.23,1)+111*M+61*A+62*E+74*b,R=r==null?D:rt.damp(r,D,1.45,c),_=1-Fe(l0(t.x-M1.x,t.z-M1.z),1930,3350),I=Nn(zf,O3,m)+175*g+138*x-R*(1-.84*_),L=Gs(k,Nn(I,1105-120*Fe(R,0,240),u)),P=Gs(2e3,2320+m*277+u*214+120*g-.77*R),q=5250+.85*(P-2e3),U=220-.115*R,B=1-Fe(t.y-L,-68,48),G=L3(t.x,t.z),W=G*Fe(t.y,328,504),Z=o==="auto"?Gs(f,W):+(o==="snow"||o==="blizzard"),H=M*(1-Z)*B,Q=Gs(M*Z,o==="auto"?.28*f:0)*B,K=Math.min(1,.74+.22*u+.26*C)*Fe($,.05,.66),Y=t.y-L,J=.69+.31*Fe(w+.41*C,.32,.87),te=95+52*C+26*(w-.5),ie=Fe(Y,-145,-32)*(1-Fe(Y,te,te+128)),ae=Gs(Nn(J,1,Fe(Y,-32,64))*ie,K*(1-Fe(Math.abs(t.y-P),32,205))),ne={hour:i,day:p,amber:d,sunHeight:l,gorge:u,winter:f,base:L,upper:P,cirrus:q,scud:U,upperWeight:K,drop:R,layer:ae,frost:W,range:G,cover:C,wet:M,below:B,rain:H,storm:A,snow:Q,mist:b,drizzle:F,gale:V,bow:j,drift:O,precinct:g,front:w,zoneWeight:y,zone:y>0?v.name:"",profile:v.id};return R3(ne,(o==="auto"||o==="storm"||o==="tempest"||o==="downpour")&&(n==null?void 0:n[v.id])||v),o==="auto"&&!y&&(ne.rainScale=Nn(1,ne.rainScale,A)),ne.rain*=ne.rainScale,ne}function pp(e=()=>performance.now()){const t=e(),o=()=>(e()-t)/1e3,s=new Te(1,0,0,0),a=new Te(.32,0,0,0),n=new Te(zf,2320,.35,0),r=new ho(220,5522),c=new Te,i=new pe,l=new Te,p=new pe,d=new pe,u=new Te,f=Array.from({length:6},()=>new Te(0,0,0,-1)),m=Object.create(null),h=B3(),g=D3(),x=new pe,v=new pe,y=new pe,k=new Pe;let w,z;const C={mode:"auto",time:"auto",state:null,get clockLabel(){return C.time==="auto"?G3(Sf(o())):"固定时辰"},uniforms:{cycle:s,weather:a,strata:n,wisps:r,rainfall:c,climateMap:i,conditions:l,driftOffset:p,bolt:d,squall:u,strikeFeet:f,disc:x,moon:v},snowPack:g,resetStorm:h.reset,settings(M){const{profile:A}=wf(M,C.mode);return{profile:A,values:m[A.id]??k1(A)}},tune(M,A){A?m[M.id]=k1(M,A):delete m[M.id],h.reset()},update(M,A,b,$=!1,S=!1,T=!1,j=0){var I,L,P;const F=l0(A.x-w,A.z-z)<240,V=Z3(M,A,C.mode,C.time,o(),m,F?(I=C.state)==null?void 0:I.drop:null,b);w=A.x,z=A.z;const O=(V.hour-6)*bf/12;x.set(.56*Zi(O),.79*Ii(O)+.044*V.amber,-.92).normalize(),v.set(-.53*Zi(O),-.7*Ii(O),-.95).normalize(),y.lerpVectors(v,x,Fe(V.sunHeight,-.23,-.015)),y.y=Gs(.12,y.y),y.normalize();const E=1-j;V.day=Nn(1,V.day,E),V.amber*=E;const D=S?.1:1;V.fade=rt.damp(((L=C.state)==null?void 0:L.fade)??D,D,S?10:3,b);const R=E*V.fade;V.open=rt.damp(((P=C.state)==null?void 0:P.open)??+!$,+!$,17,b),V.rain*=R,V.snow*=R,V.snowCover=g.step(M,A,b,V),V.sound=V.rain*(.23+.77*V.open)*(1-.34*V.gorge),h.tick(M,V,S,T,E);const _=Fe(V.rain,1,2.2);p.y+=b*(V.drizzle-1.95*_),u.set(_,V.arc,V.power,0);const N=E*(.35+.65*V.fade);return l.set(V.drizzle,V.gale,V.bow,V.drift).multiplyScalar(N),p.x+=b*V.gale*(10+3*Ii(M*1.72)),p.z+=b*V.gale,s.set(V.day,V.amber,V.flash,V.hour),a.set(V.cover,V.wet*N,V.mist*N,V.storm*N),i.set(+(C.mode==="auto")*N,.76+.24*V.gorge,V.winter*.12),n.set(V.base,V.upper,V.upperWeight,V.gorge),r.set(V.scud,V.cirrus),c.set(V.rain,V.snow,V.open,V.below),C.state=V,V},tintLights(M,A,b,$){const S=C.state;if(!S)return;const{day:T,amber:j,flash:F}=S,V=a.y*S.below;M.intensity*=(.22+.78*T)*(1-.73*V)*(1-.18*j)+.48*F,A.intensity*=.48+.52*T+.33*F,b.intensity*=.58+.42*T;const O=j*Fe(S.hour,11,17);M.color.multiply(k.setRGB(.23+.77*T+.54*j,.51+.49*T-.21*j,1.96-.84*T-.65*j-.39*O)),A.color.multiply(k.setRGB(.29+.71*T+.24*j,.5+.5*T-.12*j,.89+.11*T-.17*O)),$.environmentIntensity*=(.21+.79*T)*(1-.52*V)},sunAndFog(M,A,b){const $=C.state;if(!$)return;const{day:S}=$,T=a.y*$.below;M.lerp(y,1-b).normalize(),A.fog.density*=1+.32*T+a.z*1.4*$.below;const j=$.amber*(1-b);A.fog.density*=1-(.35*$.range+.13*$.frost+.1*(1-$.below))*(1-b),A.fog.color.lerp(k.setRGB(.92,.41-.18*Fe($.hour,12,18),.53),j*.8),A.fog.color.multiplyScalar((.16+.84*S)*(1-.45*u.x))}};return C}const{smoothstep:Xi,clamp:X3}=rt,Ki=10,xn=128,Zs=10;function A1(e,t,o,s){var u;const a=(e-ft.x)/664,n=(t-ft.z)/438,r=1-Xi(a*a+n*n,1,1.38);let c=0,i=0,l=110**2;const p=(u=fs(e,t))==null?void 0:u.rivers;if(p)for(const f of p){const m=e-f.x,h=t-f.z,g=X3((m*f.dx+h*f.dz)*f.inv,0,1),x=(m-f.dx*g)**2+(h-f.dz*g)**2;x>=l||(l=x,c=f.dx*Math.sqrt(f.inv),i=f.dz*Math.sqrt(f.inv))}const d=1-Xi(l,54**2,110**2);o[s]=Math.round(128+127*c*d),o[s+1]=Math.round(128+127*i*d),o[s+2]=Math.round(255*Math.max(d,r)),o[s+3]=Math.round(255*d)}function K3(){const e=new Uint8Array(xn*xn*4),t=new xo(e,xn,xn);t.minFilter=t.magFilter=vo;const o=new ho(1/0,1/0);let s=!1;function a(c,i){var p;if(Math.max(Math.abs(c-o.x),Math.abs(i-o.y))<92)return;o.set(Math.round(c/Zs)*Zs,Math.round(i/Zs)*Zs);const l=Math.abs(c-ft.x)<1460&&Math.abs(i-ft.z)<1280;if(s=l,!l){for(let d=-2;d<=2&&!s;d++)for(let u=-2;u<=2;u++)if((p=fs(o.x+512*d,o.y+512*u))!=null&&p.rivers.length){s=!0;break}}if(s){for(let d=0;d<xn;d++)for(let u=0;u<xn;u++)A1(o.x+(u+.5-xn/2)*Zs,o.y+(d+.5-xn/2)*Zs,e,(u+d*xn)*4);t.needsUpdate=!0}}const n=new Uint8Array(4);function r(c,i){return A1(c,i,n,0),n[2]/255}return{map:t,origin:o,weight:r,follow:a,get active(){return s}}}const Af=`
uniform sampler2D riverMap;
uniform vec2 riverOrigin;
uniform bool inland;
vec4 localFlow(vec2 p){
  if(!inland)return vec4(0.);
  vec2 q=(p-riverOrigin)/${(xn*Zs).toFixed(1)};
  vec4 flow=textureLod(riverMap,q+.5,0.);
  flow.xy=(flow.xy*255.-128.)/127.;
  return flow*(1.-smoothstep(.39,.5,max(abs(q.x),abs(q.y))));
}
`;function hp(){const e=new H2,t=new pe(0,1,0),o=new pe,s=new Y2,a=new Te,n=new Te;let r;return(c,i,l,p)=>{const{waterReflection:d}=i.userData;if(!d)return;const{reflection:u,reflectance:f,inland:m}=d,{x:h,y:g,z:x}=l.position;if(f.value=0,!p||g<.12||g>=185||!m.active)return;const v=Math.hypot(h-ft.x,x-ft.z),y=Math.max(1-Xi(v,735,965),m.weight(h,x));if(!y)return;r??(r=new Ic(576,324)),e.copy(l,!1),O2(c,e),e.layers.set(Ki),e.position.y=-g,l.getWorldDirection(o),o.y*=-1,e.up.setFromMatrixColumn(l.matrixWorld,1).negate(),e.up.y*=-1,e.lookAt(o.add(e.position)),e.updateMatrixWorld(),s.set(t,-.035).applyMatrix4(e.matrixWorldInverse),n.set(s.normal.x,s.normal.y,s.normal.z,s.constant);const k=e.projectionMatrix.elements,w=e.reversedDepth;if(a.set(Math.sign(n.x)/k[0],Math.sign(n.y)/k[5],-1,((w?0:1)+k[10])/k[14]),n.dot(a)<=.001)return;n.multiplyScalar((w?-1:2)/n.dot(a)),k[2]=n.x,k[6]=n.y,k[10]=n.z+(w?-1:1),k[14]=n.w;const z=c.shadowMap.autoUpdate;c.shadowMap.autoUpdate=!1;try{c.setRenderTarget(r),c.render(i,e)}finally{c.shadowMap.autoUpdate=z}u.value=r.texture,f.value=y*(1-Xi(g,64,185))}}function mp(e,t,o){const{y:s}=e.origin,a=e.direction.y;let n=1/0;if(Math.abs(a)>.05&&Math.abs(s-t.x)>90&&Math.abs(s-t.y)>90)for(const r of[t.x,t.y]){const c=(r-s)/a;c>0&&(n=Math.min(n,c))}return e.at(n<1/0?rt.clamp(n,165,960):165,o)}const sa=8,{smoothstep:ci}=rt;function gp(e){const t={value:Array.from({length:sa},()=>new Te(0,0,0,0))},o={value:Array.from({length:sa},()=>new Te(0,0,0,0))},s={value:0},a=[];function n(c,i,l,p){const d=i*1.36+13*Math.sqrt(i);if(c.y+d<e.x-200||c.y-d>e.y+150)return;const u=Math.min(10,3.5+Math.sqrt(i)*.25),f=e.y-c.y,m=p&&f>0&&c.y>p.y+32?Math.min(f/(c.y-p.y),1.25*f/Math.max(1,Math.hypot(c.x-p.x,c.z-p.z))):0,h=new Te(c.x+m*(c.x-((p==null?void 0:p.x)??c.x)),e.y,c.z+m*(c.z-((p==null?void 0:p.z)??c.z)),0),g=Math.hypot(h.x-c.x,f,h.z-c.z);h.w=1.16*d*(1-ci(g/d,2.6,4.4));const x={center:c.clone(),reach:d,time:l,life:u,cap:h,delay:g/2450};for(let v=a.length-1;v>=0;v--){const y=a[v];if(l-y.time>y.life*.55)continue;const k=c.distanceTo(y.center);if(k<.22*y.reach&&d<=y.reach)return;k+y.reach<d*.82&&a.splice(v,1)}if(a.length===sa){const v=k=>k.reach*(1-ci(l-k.time,.9,k.life)),y=a.reduce((k,w)=>v(k)<v(w)?k:w);if(v(y)>d)return;a.splice(a.indexOf(y),1)}a.push(x)}function r(c){let i=0;for(let l=a.length-1;l>=0;l--){const{center:p,reach:d,time:u,life:f,cap:m,delay:h}=a[l],g=c-u;if(g>=f||g<0){a.splice(l,1);continue}const x=1-Math.exp(-g/Math.min(.32,.07+d*24e-5)),v=1-ci(g,.42*f,f);t.value[i].set(p.x,p.y,p.z,d*x*v);const y=m.w*ci(g-h,0,.69)*v;o.value[i++].set(m.x,m.y,m.z,y)}s.value=i}return{strike:n,update:r,uniforms:{blastSpheres:t,blastCaps:o,blastCount:s},clear(){a.length=s.value=0}}}const vp=`
uniform int blastCount;
uniform vec4 blastSpheres[${sa}];
uniform vec4 blastCaps[${sa}];
// Find the intersection of this ray with the expanding upper front.
float canopyOpening(vec3 ray, out vec2 push){
  push=vec2(0.);
  if(blastCount==0 || abs(ray.y)<.02)return 0.;
  float q=1.88;
  vec2 radial=vec2(0.);
  for(int i=0;i<${sa};i++){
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
  for(int i=0;i<${sa};i++){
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
`,{sin:es,cos:Cf,PI:la,min:$f,max:D0}=Math,Co=new pe(0,1,0),K0=e=>$f(1,D0(0,e)),Tf=e=>D0(e.r??108,.8*e.distance),Ge=(e,t,o)=>{const s=K0((o-e)/(t-e));return s*s*(3-2*s)},Bo=new pe,qo=new pe,zn=new pe,C1=new Zo,$1=new Xl;function xp(e,t,o,s,a){const{phase:n,age:r,stage:c,center:i,point:l,distance:p,toward:d}=e;if(e.time=t,e.dim=a?.5:1,c){const u=c===5,f=Ge(.117,.561,n),m=Ge(.142,.604,n),h=Ge(.5,.675,n),g=K0((n-.638)/.362)**2.87;e.size=p*e.scale*(.89+.11*f),e.cloudHeight=p*(1.38+.146*c);const x=(u?.1:.47)*e.size,v=e.cloudHeight+e.size*((u?.205:.473)-(u?.664:.829)*m-.059*h);if(i.copy(l).addScaledVector(Co,x+(v-x)*(1-g)),e.water&&r>0)i.y-=(u?.17:.38)*e.size*(1-Math.exp(-r*19));else if(e.printed){const y=[0,.017,.155,.155,.319,0][c];i.y+=(e.bed-l.y-y*e.size)*Ge(0,.156,r)}return}if(n<=(e.releasePhase??_0)||!e.source){const u=Ge(.07,.365,n);e.source??(e.source=new pe),s[0].localToWorld(e.source.set(0,-.08,0)),s[1].localToWorld(Bo.set(0,-.08,0)),e.source.lerp(Bo,.5).addScaledVector(Co,.145+.083*u).addScaledVector(d,-.225)}e.size=H3(p,n),Y3(e,n,i)}const _0=.56,Pf=e=>e*(.39+.61*e);function H3(e,t){const o=.71+.126*Ge(.07,.365,t)-.35*Ge(.445,.568,t),s=K0((t-_0)/(1-_0));return o+e*(.168*Ge(0,.34,s)+.114*Pf(s))}function Y3(e,t,o){if(t>=1)return o.copy(e.point);const{right:s,distance:a,point:n}=e,r=e.releasePhase??_0,c=K0((t-r)/(1-r)),i=Pf(c),l=es(la*i),p=4*la*i,d=a*l*(e.dim<.8?.024:.064),u=a*l*(.239+.085*Ge(.81,.95,t)),f=d*es(p)*(1-Ge(.84,.94,t));if(o.copy(e.source).lerp(n,i),e.motion){const m=e.life*(1-r);o.add(e.motion(m*c,Bo)).addScaledVector(e.motion(m,Bo),-i)}return o.addScaledVector(Co,(u+f)*(e.motion?.65:1)).addScaledVector(s,d*Cf(p))}function Q3(e,t,o){const{phase:s,point:a,center:n,toward:r,right:c,distance:i}=e,l=Ge(.46,.656,s),p=(1.92-.45*Ge(.18,.5,s)-1.16*l)*o,d=5.15-2.62*o+l*(4.8+.08*i);zn.copy(t).addScaledVector(Co,1.85+.11*o+i*.06*l).addScaledVector(r,Cf(p)*d).addScaledVector(c,es(p)*d+.93*(1-o)),qo.copy(n).lerp(Bo.copy(t).addScaledVector(Co,1.36),.26*(1-l));const u=Ge(_0,.76,s),f=Ge(.64,.94,s),m=Ge(.8,1,s),h=Tf(e);Bo.copy(e.source).lerp(a,.55*f).addScaledVector(c,i*(.32+.231*f)).addScaledVector(r,i*.098).addScaledVector(Co,i*(.15+.48*f)),zn.lerp(Bo,u);const g=$f(h,D0(.68*h,.9*i));return Bo.copy(a).addScaledVector(r,.71*g).addScaledVector(c,.47*g).addScaledVector(Co,.45*g),zn.lerp(Bo,m),qo.lerp(a,.16*es(la*u)),qo.y+=(.14*g+.52*(a.y-n.y))*m,-.068*es(la*l)+.089*es(la*f)*(1-m)}function yp(e,t,o,s){const{phase:a,age:n,stage:r,center:c,point:i,distance:l,toward:p,right:d}=t,u=r===5,f=u&&t.land&&!s,m=t.water&&!s,h=m||f?3.41:r?2.54:2.98,g=(1-Ge(h-1.17,h,n))*(s?.72:1);if(g<.001)return 0;const x=Ge(.005,.225,a),v=x*g;let y=0;if(!r)y=Q3(t,o,x);else{const z=Ge(.11,.52,a),C=Ge(.688,1,a),M=K0((a-.61)/.39)**2.13,A=(r%2===0?-1:1)*es(la*a),b=Ge(.61,.963,a),$=u?.181+.327*(1-z)+.798*b:.48+(.287+r*.047)*z-.646*C,S=u?.775+.34*(1-z)-.159*b:.51+.061*r+.39*(1-z)+.49*C;if(zn.copy(i).addScaledVector(Co,l*$).addScaledVector(d,l*(u?-A*.246-b*1.157:A*.41+.15*C)).addScaledVector(p,l*S),qo.copy(i).lerp(c,(u?.99:.94)-(u?.272:.346)*C),qo.y+=l*(u?.062:0)*(1-M),u&&qo.addScaledVector(p,-.172*t.size*(1-.42*C)),y=-.089*A+(u?0:.071*C),!u&&n>0&&(qo.y=i.y+.47*t.size*(.94-.346)),f&&n>0){const T=Ge(.075,1.57,n),j=Ge(.05,2.69,n),F=i.y+((t.bed??i.y)-i.y)*Ge(.01,.82,n);zn.copy(i).addScaledVector(Co,l*(.979+.394*T+.082*j)).addScaledVector(p,l*(.616-.122*T-.083*j)).addScaledVector(d,-l*(1.157*(1-T)+.056*j)),zn.y+=F-i.y,qo.copy(i).addScaledVector(p,-t.size*(.0998+.102*T)),qo.y=F+l*(.084+.19*es(la*T))}}const k=Math.exp(-n*8.3)*es(n*39),w=Ge(.012,.73,n);if(n>0&&!f){const z=Ge(.26,1.84,n),C=Ge(.01,.54,n),M=r?m?D0(85,(t.r??l)*(u?1.106:1.08),l*.63):D0((t.r??l)*1.12,t.size*.91):Tf(t),A=r?m?1.58:1.42:1.5,b=r?m?.68:.57:.72,$=r?1.23:.96;Bo.copy(i).addScaledVector(p,(A+.18*z)*M).addScaledVector(d,M*(u?-.74:.64-.43*z)).addScaledVector(Co,M*(b+$*z)),zn.lerp(Bo,C);const S=r?m?.37:.27:.38;qo.lerp(Bo.copy(i).addScaledVector(Co,M*(S-(r?.22:.085)*z)),C),y*=1-w}return zn.addScaledVector(Co,l*.039*k),qo.y-=l*.062*k,y+=.048*k,C1.lookAt(zn,qo,Co),$1.setFromRotationMatrix(C1),e.position.lerp(zn,v),e.quaternion.slerp($1,v),e.rotateZ(v*y),v*(10*Ge(.935,1,a)*(1-w)+7*k+4*w)}const mc=176;function wp(e,t){return t.set(e.x+e.dx*mc,e.y+14,e.z+e.dz*mc)}function bp(e,t){const s=new ha(1,1,1,10),a=new O0;a.index=s.index,a.setAttribute("position",s.attributes.position),a.setAttribute("uv",s.attributes.uv),a.instanceCount=192;const n=new Float32Array(768);let r=123;for(let l=0;l<n.length;l++)r=Math.imul(r,1664525)+1013904223>>>0,n[l]=r/4294967296;a.setAttribute("seed",new E0(n,4));const c={age:{value:0},wet:{value:0}},i=new lt(a,new Kt({...t,uniforms:c,transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0,vertexShader:`
      uniform float age,wet;
      attribute vec4 seed;
      varying vec2 st;
      varying vec3 ink;
      void main(){
        float s=uv.y, edge=uv.x*2.-1.;
        st=vec2(edge,s);
        float side=sign(seed.x-.5);
        float a=6.2831853*seed.y;
        vec3 p=vec3(0.,14.,-${mc}.);
        vec3 dir=vec3(sin(a),seed.z*1.18-.12,cos(a));
        float width;
        if(seed.w<.34){
          // The first light splinters out from a single break in the edge.
          // Pull each root away from the steel as the stroke breaks up.
          float t=clamp((age+.028-seed.w*.066)/(.172+seed.z*.091),0.,1.);
          float head=1.-pow(1.-t,4.);
          float u=mix(t*t*.87,head,s);
          float len=92.+213.*seed.x*seed.x;
          float fleck=fract(seed.x*81.+s*13.3);
          dir.x+=.42;
          dir.y*=.83;
          p+=dir*u*len;
          p.x+=side*(fleck-.5)*17.*u;
          p.y+=sin(u*3.14159)*19.;
          width=(3.+22.*seed.y*seed.y)*(.46+fleck)*(1.-s)*sin(.16+2.84*s);
          ink=vec3(7.9,3.14,.26)*(1.-smoothstep(.28,1.,t))*(1.-.4*s);
        }else{
          // Uneven lengths of incandescent steel peel off along the cut.
          // Drag shortens their trails, then gravity curves the last embers.
          float span=seed.z-.48;
          p.z-=span*188.;
          float t=max(0.,age-.10*seed.x*seed.x-.08*span);
          float life=t/(.36+.54*seed.w);
          float travel=max(0.,t-(1.-s)*(.018+.104*seed.z)*(1.-smoothstep(.09,.48,t)));
          float speed=143.+524.*seed.w*seed.w;
          dir.x=side*(.28+.76*abs(sin(a)));
          dir.z=cos(a)*.76-.19;
          dir.y=.048+1.06*pow(fract(3.77*seed.z),3.);
          p+=dir*speed*(1.-exp(-3.7*travel))/3.7;
          p.y-=122.*travel*travel;
          width=(.65+3.44*pow(seed.x,3.))*sin(s*2.76)*smoothstep(0.,.042,t);
          vec3 hot=mix(vec3(3.8,1.48,.21),vec3(.32,1.6,2.54),wet*step(.71,seed.w));
          ink=hot*(.35+s*.86)*(1.-smoothstep(.16,1.,life));
        }
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec3 d=mat3(modelViewMatrix)*dir;
        vec2 tangent=d.xy-d.z*eye.xy/min(-.01,eye.z);
        eye.xy+=vec2(-tangent.y,tangent.x)*inversesqrt(.0001+dot(tangent,tangent))*edge*width;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 ink;
      void main(){
        float edge=1.-abs(st.x);
        gl_FragColor=vec4(ink*(edge*edge+vec3(.04,.28,.64)*pow(edge,8.)),1.);
      }`}));return i.name="开天 · 碎金",i.frustumCulled=!1,i.renderOrder=11,e.add(i),(l,p)=>{const d=l.impactAge??l.age;i.visible=!p&&d>=0&&d<1,i.visible&&(i.position.y=l.y,c.age.value=d,c.wet.value=l.wet&&l.y<80?1:0)}}const jf=`
float cliffSide(vec3 n){
  return dot(n,normalize(vec3(.88,.58,.23)));
}
vec3 cliffInk(float faceLight, float sunlit, float planes, float streak){
  vec3 stone=mix(vec3(.041,.062,.19),vec3(.035,.163,.35),faceLight);
  stone=mix(stone,vec3(.079,.322,.517),sunlit);
  stone+=vec3(.006,.032,.077)*planes;
  stone+=vec3(.068,.116,.139)*streak*faceLight;
  return stone;
}
`,J3=`
vec3 pastureInk(float wash){
  vec3 green=mix(vec3(.028,.139,.102),vec3(.074,.28,.111),smoothstep(.32,.38,wash));
  return mix(green,vec3(.307,.442,.113),smoothstep(.573,.638,wash));
}
`,eu=`
  float inkWeight=0.;
  vec3 snowInk=vec3(0.);
  #if !CEL_SURFACE
  if(inkStyle>.5){
    // The original flower slopes and trail keep their own canopy and banks.
    inkWeight=smoothstep(.88,1.,creekDistance);
    float side=cliffSide(N);
    float fold=.51*massif+.34*fault+.15*stripe;
    float facing=.65*side+.56*(fold-.5)+.17*N.y;
    float aa=min(.115,.58*fwidth(facing));
    float faceLight=smoothstep(.015-aa,.084+aa,facing);
    float sunlit=smoothstep(.31-aa,.377+aa,facing);
    float slab=smoothstep(.456,.534,fold);
    float streak=smoothstep(.56,.645,fault+.12*side);
    vec3 stone=cliffInk(faceLight,sunlit,slab,streak);
    float cleft=1.-smoothstep(.26,.34,fault+.14*(massif-.5));
    float ledge=side+.18*(massif-.6)+.13*(fault-.5);
    float lightEdge=smoothstep(.765-aa,.837+aa,ledge)*smoothstep(.43,.62,fold);
    stone=mix(stone,vec3(.016,.039,.113),.62*cleft);
    stone=mix(stone,vec3(.96,.865,.64),.69*lightEdge);
    vec3 ochre=mix(vec3(.137,.077,.092),vec3(.51,.219,.086),faceLight);
    ochre=mix(ochre,vec3(.862,.481,.211),sunlit);
    stone=mix(stone,ochre*(.78+.24*slab),desert);
    basalt=mix(basalt,stone,inkWeight*.94);

    vec3 green=pastureInk(pastureTone+.12*(side-.39));
    green=mix(green,green*vec3(1.58,1.03,.73),steppe);
    // Keep dune colours and their windward bands from the atlas.
    green=mix(green,grass*(.81+.25*slab),desert);
    grass=mix(grass,green,.92*inkWeight);
    float grassLine=N.y+.26*(fold-.5)+.13*(soil.r-.5);
    veg*=mix(1.,smoothstep(.61,.777,grassLine),inkWeight*(1.-desert));

    snowInk=mix(vec3(.286,.425,.632),vec3(.596,.758,.909),faceLight);
    snowInk=mix(snowInk,vec3(.971,.975,.966),sunlit);
  }
  #endif
`,dt=Object.freeze({cinnabar:12992555,wine:9581603,umber:5318681,jade:1986907,roof:3169904,stone:15525337,bronze:12354365,gold:16762215,paper:15580800}),[ot,go,zp,rs,js,Xt,gr,Df,_f,Ec,Hi,Ds]=Array.from({length:12},(e,t)=>t),xt=256,Ff=2*Math.PI,{abs:so,min:Xs,max:Uf,floor:kn,cos:If,sin:Js,hypot:qf}=Math,li=e=>Xs(1,Uf(0,e)),Is=e=>e-kn(e);function tu(){const e=new Int8Array(xt*xt);function t(n,r,...c){for(let i=2;i<c.length;i+=2){const l=c[i-2],p=c[i-1],d=c[i]-l,u=c[i+1]-p,f=Math.ceil(qf(d,u));for(let m=0;m<=f;m++){const h=l+d*m/f,g=p+u*m/f;for(let x=kn(g-n);x<=g+n;x++)for(let v=kn(h-n);v<=h+n;v++)(v-h)**2+(x-g)**2<=n*n&&v>=0&&x>=0&&v<xt&&x<xt&&(e[x*xt+v]=r)}}}function o(n,r,c,i,l){const p=[];for(let d=0;d<=40;d++){const u=d/40,f=u*Ff*1.42-1.57,m=1-.9*u;p.push(n+l*c*m*If(f),r+i*m*Js(f))}t(2.3,1,...p)}function s(n,r,c){o(n,r,22*c,21*c,1),o(n-29*c,r-6*c,17*c,13*c,-1),t(2,1,n-28*c,r-19*c,n+30*c,r-23*c,n+60*c,r-10*c,n+74*c,r+5*c),t(1.5,1,n+4*c,r-22*c,n+44*c,r-24*c,n+66*c,r-16*c)}function a(){for(const n of[-1,1]){for(let r=0;r<8;r++){const c=124+n*(67+r*4),i=125+r*12+(n===1?3:-14);t(3.3,-1,123,101,124+n*(30+r*1.3),113+r*7,c-10*n,i-9,c,i),t(1.5,1,124+n*(42+r),120+r*8,c-5*n,i)}t(4,-1,124,108,124+n*34,166,124+n*82,199,124+n*100,221)}t(2.3,1,115,98,75,62,40,47),t(2.3,1,119,98,75,69,36,61),t(11,-1,110,94,137,108),t(5,-1,137,104,157,101,172,112,170,131,175,143,188,146),t(2.3,1,184,148,219,141),t(4,-1,103,96,81,83),t(3,2,179,150,186,149),s(60,205,.72),s(175,68,.92)}return{mask:e,line:t,cloud:s,bird:a}}function ou(e){const t=tu();if((e===_f||e===Hi)&&t.bird(),(e===Xt||e===Df)&&(t.cloud(71,87,1.25),t.cloud(161,154,1.13),t.cloud(46,166,.55),t.cloud(193,80,.54)),e===Ec)for(let o=0;o<8;o++){const s=Ff*o/8,a=(n,r)=>[128+n*If(s+r),128+n*Js(s+r)];t.line(3.5,1,...a(23,0),...a(58,-.28),...a(89,0),...a(58,.28),...a(23,0))}return t.mask}function nu(){const e=xt*xt,t=Ds+1,o=new Uint8ClampedArray(e*4*t),s=new Uint8ClampedArray(o.length),a=new Float32Array(e);let n=4731;const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,c=Float32Array.from({length:e},()=>r()-.5);function i(u,f,m){const h=u*m,g=f*m,x=kn(h),v=kn(g),y=h-x,k=g-v,w=(z,C)=>c[z%m+C%m*xt];return(w(x,v)*(1-y)+w(x+1,v)*y)*(1-k)+(w(x,v+1)*(1-y)+w(x+1,v+1)*y)*k}const l=Float32Array.from(c,(u,f)=>{const m=f%xt/xt,h=kn(f/xt)/xt;return i(m,h,4)*.44+i(m,h,16)*.34+i(m,h,48)*.22});for(let u=0;u<t;u++){const f=ou(u);for(let m=0;m<e;m++){const h=(m%xt+.5)/xt,g=(kn(m/xt)+.5)/xt,x=Xs(g,1-g),v=(u*e+m)*4,y=c[m],k=l[m];let w=1+y*.083+k*.21,z=.07*y+.32*k,C=.64,M=.02,A=15586748,b=f[m]===1;if(u===ot){const $=Js(503*h+2*Js(12.56*g)+8*k);A=16773348,w+=$*.042,z+=$*.042,C=.42}else if(u===go)b=!0;else if(u===rs){const $=Is(h*2+kn(g*4)*.5),S=Is(g*4),T=Xs($,1-$,S*.5,(1-S)*.5);A=dt.stone,w+=.07*Js(22*h+6.283*g+6*k)-.33*li(1-T*75),z+=Xs(.38,T*30),C=.83}else if(u===js){const $=so(Is(h*4)-.5),S=Is(g*6+($<.196?.5:0)),T=Math.sqrt(Uf(0,1-($/.194)**2)),j=(.5-$)*(.5-$)*2;A=dt.roof,z+=T*4+j*4+.69*(1-S),w+=.18*T-.36*li(1-so($-.2)*15)+.21*li(1-S*9)-.32*li((S-.89)*10)+.038*Js(7*kn(g*6)+13*kn(h*4)),C=.45-.13*T,M=.12}else if(u===gr){const $=so(Is(h*6)-.5),S=so(Is(g*10)-.5),T=$<.052||S<.065||so($+S-.55)<.052,j=Xs(h,1-h,x)<.055;A=j?8794914:T?6763299:dt.paper,w*=.69+.27*Js(g*Math.PI),b=so(x-.051)<.006||so(Xs(h,1-h)-.047)<.006,z+=j?1.8:T?.6:0}else if(u===Ds){const $=so(Is(h*6)-.5);A=$<.32?11949361:5253925,b=so($-.245)<.025,z+=$<.32?1:0}else if(u===Ec){const $=qf(h-.5,g-.5);A=2050129,b||(b=$>.406||$<.08),z+=$>.405?.5:0}else u===Df?(A=k+.12*y>.01?5079157:9858371,C=.37,M=.62,b||(b=so(x-.089)<.011||so(x-.053)<.005)):u===Hi||u===_f?(A=u===Hi?12333346:11774103,b||(b=so(x-.041)<.007||so(Xs(h,1-h)-.048)<.006)):(A=dt.jade,u===Xt&&(b||(b=x<.053||so(x-.103)<.012),z+=x<.141?.46:0));b?(A=dt.gold,C=.31+y*.11,M=.57,z+=.94,w+=.13*k):f[m]<0?(A=16774875,z+=1.1):f[m]===2&&(A=11087647),o[v]=(A>>16)*w,o[v+1]=(A>>8&255)*w,o[v+2]=(A&255)*w,o[v+3]=255,s[v+2]=C*255,s[v+3]=M*255,a[m]=z}for(let m=0;m<e;m++){const h=(u*e+m)*4,g=m&-256;s[h]=128+(a[g+(m-1&255)]-a[g+(m+1&255)])*61,s[h+1]=128+(a[(m-xt+e)%e]-a[(m+xt)%e])*61}}function p(u){const f=new Q2(new Uint8Array(u.buffer),xt,xt,t);return f.wrapS=f.wrapT=Xa,f.minFilter=Hl,f.magFilter=vo,f.anisotropy=4,f.generateMipmaps=f.needsUpdate=!0,f}const d=p(o);return d.colorSpace=Kl,{paint:d,detail:p(s)}}let fi,su;function Yi(){return su??(su=nu())}function kp(){if(fi)return fi;const{paint:e,detail:t}=Yi(),o=new G0({name:"漆木 · 金错云鹤 · 琉璃",vertexColors:!0,side:Ee});return o.customProgramCacheKey=()=>"zhaoyuan-celestial-halls-1",o.onBeforeCompile=s=>{s.uniforms.hallPaint={value:e},s.uniforms.hallDetail={value:t},s.vertexShader=`attribute vec3 craft; varying vec3 hallUv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 hallUv=craft;`),s.fragmentShader=`
      varying vec3 hallUv;
      uniform highp sampler2DArray hallPaint;
      uniform highp sampler2DArray hallDetail;
    `+s.fragmentShader.replace("#include <map_fragment>",`
      vec4 finishSample = texture(hallDetail,hallUv);
      diffuseColor.rgb *= texture(hallPaint,hallUv).rgb;
      if(abs(hallUv.z-6.) < .1) totalEmissiveRadiance += diffuseColor.rgb * vec3(.26,.17,.09);
    `).replace("#include <roughnessmap_fragment>","float roughnessFactor=finishSample.b;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finishSample.a;").replace("#include <normal_fragment_maps>",`
        vec3 dU=dFdx(-vViewPosition), dV=dFdy(-vViewPosition);
        vec2 du=dFdx(hallUv.xy), dv=dFdy(hallUv.xy);
        vec3 pu=cross(dV,normal), pv=cross(normal,dU);
        vec3 tanU=pu*du.x + pv*dv.x;
        vec3 tanV=pu*du.y + pv*dv.y;
        vec2 slope=finishSample.xy*2.-1.;
        float scale=inversesqrt(max(1e-22,max(dot(tanU,tanU),dot(tanV,tanV))));
        normal=normalize(normal + faceDirection*(tanU*slope.x + tanV*slope.y)*scale);
      `)},fi=Fc(o),fi}const{sin:on,cos:Ia,min:f0,max:Kn,hypot:za,PI:qi}=Math,T1=new pe(0,1,0),ui=(e,t,o)=>new pe(e,t,o),ma=e=>f0(1,Kn(0,e)),gc=2*qi;function au(){const e=[],t=[],o=[],s=new Pe(5716011),a=new Pe(13933148),n=11;for(let c=0;c<n;c++){const i=c*gc/n,l=Ia(i),p=on(i),d=.87+.27*on(c*2.53)+.12*Ia(c*4.28);for(const[m,h,g,x]of[[.88,-.37,s,.54],[.51,d,s,1.14],[.41,d+.02,a,1],[.27,.72,a,.58]])e.push(l*m,h,p*m),t.push(g.r*x,g.g*x,g.b*x);const u=c*4,f=(c+1)%n*4;for(let m=0;m<3;m++)o.push(u+m,u+m+1,f+m,f+m,u+m+1,f+m+1);o.push(u+3,4*n,f+3)}e.push(0,.73,0),t.push(a.r,a.g,a.b);for(let c=0;c<5;c++){const i=c*gc/5+.18*on(c*7),l=Ia(i),p=on(i),d=e.length/3;for(const[u,f,m,h]of[[.36,.63,0,1.14],[.53,-.14,.32,.44],[.53,-.14,-.32,.51],[1.08,.24,.19,.95],[1.68+.31*on(c*4),-.015,.09,.61]])e.push(l*u+p*m,f,p*u-l*m),t.push(s.r*h,s.g*h,s.b*h);o.push(d,d+1,d+3,d,d+3,d+2,d+3,d+1,d+4,d+3,d+4,d+2)}const r=new He;return r.setAttribute("position",new Se(e,3)),r.setAttribute("color",new Se(t,3)),r.setIndex(o),r.computeVertexNormals(),r}function di(e,t,o,s,a){const n=new ds(t,o,s);return n.setColorAt(0,new Pe),n.name=a,n.instanceMatrix.setUsage(oo),n.count=0,n.visible=!1,n.frustumCulled=!1,e.add(n),n}function Pr(e){e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}function iu(e){const t=new Z0({side:Ee,alphaTest:.39,map:e});return t.customProgramCacheKey=()=>"fallen-maple-v1",t.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","diffuseColor*=texture2D(map,vMapUv*vec2(.497,.996)+vec2(.502,.002));")},t}function Ea(e,t,o,s,a,n){const r=e-o.x,c=t-o.z;let i=r,l=c,p=za(r,c)/Kn(.01,s);if(a==="rift"){const u=za((n==null?void 0:n.x)||0,(n==null?void 0:n.z)||0)||1,f=((n==null?void 0:n.x)||0)/u,m=((n==null?void 0:n.z)||0)/u||(f===0?1:0),h=(r*f+c*m)/1.23,g=(r*m-c*f)/.24;p=za(h,g)/Kn(.01,s),i=f*h*.27+m*g,l=m*h*.27-f*g}za(i,l)<.01&&(i=(n==null?void 0:n.x)||0,l=(n==null?void 0:n.z)||0,!i&&!l&&(l=-1));const d=za(i,l);return{s:p,x:i/d,z:l/d}}function ru(e,t,o,s,a){const n=a(438507),r=new Map,c=new Map,i=[],l=100,p=250,d=1650,u=t.map((P,q)=>di(e,P.mesh.geometry,P.mesh.material,l,["碎枫","折松","碎枫 · 远","折松 · 远"][q])),f=di(e,au(),new mo({vertexColors:!0,side:Ee}),620,"断木 · 树根"),m=di(e,new ha(1,1),iu(o),d,"百叶 · 风暴"),h=di(e,new fr(1,0),new mo,p,"碎枝 · 飞木"),g=[],x=[],v=new Dn,y=new Pe,k=new Xl,w=[15160598,16755783,12791570,16417312,9773841].map(P=>new Pe(P)),z=[6588217,4088876,10127915].map(P=>new Pe(P)),C=[11367494,9261358,4597015,14858101].map(P=>new Pe(P));let M=0,A=!1,b=!1,$=!1;const S=ui(),T=new ur(S,0),j=ui(),F=ui();function V(P,q){let U=1/0;for(const{tree:B}of P){if(r.has(B.id))continue;const G=B.size;if(S.set(B.x,B.y+.58*G,B.z),!(q.distanceSqToPoint(S)>G*G*.61))for(let W=0;W<5;W++){if(S.y=B.y+G*(W===4?.75:.1+.15*W),T.radius=G*(W===4?B.red?.34:.26:.086),!q.intersectSphere(T,j))continue;const Z=q.origin.distanceToSquared(j);Z>2.25&&Z<U&&(F.copy(j),U=Z)}}return Number.isFinite(U)?F.clone():null}function O(P,q,U,B,G,W,Z){const H=W?x:g,Q=W?p:d;if(H.length>=Q)return;const K=W?C:P.red?w:z,Y=n()*gc,J=W?.41:P.size*(.08+n()*.28),te=4+n()*9+B*14,ie=P.x+Ia(Y)*J,ae=P.y+P.size*(W?.17:.45+n()*.54),ne=P.z+on(Y)*J;H.push({x:ie,y:ae,z:ne,dx:q*te+Ia(Y)*8,dz:U*te+on(Y)*8,dy:2+n()*(W?8:5)+B*12,floor:Z,angle:Y,w:6+n()*13,side:n()>.5?1:-1,size:W?.1+n()*.24:.12+n()*.31,age:-G-n()*.13,life:W?1.4+n()*.93:2+n()*2.3,color:K[Math.floor(n()*K.length)]})}function E(P,q,U,B,G){b=A=!0;let W=0;const Z=[];for(const Q of P){if(r.has(Q.id))continue;const K=Ea(Q.x,Q.z,q,U,B,G);if(K.s>2.06+.44*(B==="nine"))continue;const Y=Q.x-q.x,J=Q.z-q.z,te=za(Y,J),ie=f0(.54,te/(82+U*1.54));if(K.s>1.085&&(K.s>1.29||Math.abs(s(Q.x,Q.z)-Q.y-.28)<.6)){c.set(Q.id,{time:M+ie,dx:K.x,dz:K.z,amount:.27*ma((2.26-K.s)/1.06)});continue}Z.push({t:Q,dx:K.x,dz:K.z,d:K.s,delay:ie})}Z.sort((Q,K)=>Q.d-K.d);const H=f0(95,Kn(7,Math.floor(d/Kn(1,Z.length))));for(const{t:Q,dx:K,dz:Y,d:J,delay:te}of Z){const ie=ma(1.19-.83*J)*(B==="nine"?.53:B==="nova"?1.44:1),ae=(3+n()*6+U*.32)*ie,ne=Q.x+K*ae,se=Q.z+Y*ae,le={t:Q,axis:ui(Y,0,-K),dx:K,dz:Y,power:ie,delay:M+te,x:ne,z:se,range:ae,ground:s(Q.x,Q.z),angle:1.44+n()*.29,life:.94+n()*.5+ie*.37,rotation:n()*1.1-.55,size:(.067+n()*.078)*Q.size,serrated:.71+n()*.57};r.set(Q.id,le),c.delete(Q.id),W++;for(let X=0;X<H;X++)O(Q,K,Y,ie,te,!1,le.ground);for(let X=0;X<f0(16,4+H*.25);X++)O(Q,K,Y,ie,te,!0,le.ground)}return $=!0,W}function D(){i.length=0,f.count=0,A=!1}function R(P,q){const U=r.get(P.id);if(!U)return!1;if(U.uprooted)return!0;if(q<405**2){U.ground=s(P.x,P.z),U.landing=s(U.x,U.z),q<210**2&&U.ground>.01&&f.count<620&&(v.position.set(P.x,U.ground-.13,P.z),v.rotation.set(.1,P.angle,-.11),v.scale.set(P.size*.095,U.size*U.serrated,P.size*.089),v.updateMatrix(),f.setMatrixAt(f.count++,v.matrix));const B=P.size*.72,G=s(U.x+U.dx*B,U.z+U.dz*B)-U.landing;U.pitch=U.angle-Math.atan2(G,B)*.84,U.distanceSq=q,U.priority=q+(M-U.delay>=U.life?405**2:0),i.push(U)}return!0}function _(P){for(const q of u)q.count=0;$=!1;for(const q of i){const{t:U}=q,B=M-q.delay,G=q.distanceSq>(P?118:70)**2,W=u[(U.red?0:1)+(G?2:0)],Z=ma(B/q.life);if(Z<1&&($=!0),W.count>=(P?l:57))continue;const H=1-(1-Z)**2,Q=q.landing;if(Q<0&&Z===1)continue;const K=ma(Math.sqrt(Kn(0,Z-.019))*1.13),Y=q.pitch*K*K*(3-2*K)+.105*on(K*qi*3)*K,J=on(Z*qi)*(.69+q.power*Kn(5.84,q.range*.81)),te=U.y*(1-Z)+Z*(Q+.38);v.position.set(U.x+q.dx*q.range*H,te+J,U.z+q.dz*q.range*H),v.quaternion.setFromAxisAngle(q.axis,Y).multiply(k.setFromAxisAngle(T1,U.angle+H*q.rotation));const ie=ma((B-.22)*1.23),ae=U.size*(1-.12*ie);v.scale.set(ae*(1-.47*ie),ae,ae*(1-.47*ie)),v.updateMatrix(),W.setMatrixAt(W.count,v.matrix),y.setRGB(U.light*(1-ie*.58),U.light*(1-ie*.71),U.light*(1-ie*.72)),W.setColorAt(W.count++,y)}for(const q of u)Pr(q)}function N(P,q,U,B){if(!q.length){U.count=0,U.visible=!1;return}U.count=0;let G=0;for(const W of q){const Z=W.age+=P;if(Z>W.life||(q[G++]=W,Z<0))continue;const H=Z/W.life,Q=Z/(1+Z*(B?.23:.64)),K=W.w*Z*(.71-H*.3),Y=B?0:Z*2.35,J=W.x+W.dx*Q+Ia(K+W.angle)*Y,te=W.y+W.dy*Q-(B?10.7:2.73)*Z*Z,ie=W.z+W.dz*Q+on(K+W.angle)*W.side*Y,ae=Kn(W.floor,0)+.08,ne=W.size*ma((1-H)*4);v.position.set(J,Kn(ae,te),ie),v.rotation.set(W.w*Q,Z*W.side*4+W.angle,W.w*Q*.54),B?v.scale.set(ne*.41,ne*2.34,ne*.51):v.scale.set(ne,ne*1.13,ne),v.updateMatrix(),U.setColorAt(U.count,W.color),U.setMatrixAt(U.count++,v.matrix)}q.length=G,Pr(U)}function I(P,q,U,B){if(M+=P,U&&(Pr(f),i.sort((G,W)=>G.priority-W.priority)),($||U)&&_(q),c.size){for(const{tree:G,slot:W,mesh:Z}of B){const H=c.get(G.id);if(!H)continue;const Q=M-H.time;if(Q<0)continue;const K=f0(1,Q/1.64),Y=on(K*qi*4.4)*H.amount*(1-K)**2;v.position.set(G.x,G.y,G.z),v.quaternion.setFromAxisAngle(S.set(H.dz,0,-H.dx),Y).multiply(k.setFromAxisAngle(T1,G.angle)),v.scale.setScalar(G.size),v.updateMatrix(),Z.setMatrixAt(W,v.matrix),Z.instanceMatrix.needsUpdate=!0}for(const[G,W]of c)M-W.time>=1.64&&c.delete(G)}N(P,g,m,!1),N(P,x,h,!0)}function L(){r.clear(),c.clear(),M=0,b=$=!1,A=!0,i.length=g.length=x.length=0;for(const P of[...u,f,m,h])P.count=0,P.visible=!1}return{strike:E,uproot(P){return r.has(P.id)?!1:(r.set(P.id,{uprooted:!0}),c.delete(P.id),A=b=!0,!0)},reset:L,begin:D,collect:R,aim:V,update:I,dirty:()=>A,changed:()=>b,state:()=>({treesFelled:r.size,treesSwaying:c.size,leavesTossed:m.count,splinters:h.count,stumps:f.count})}}const ga=.63,P1=2.04,j1=.08,{abs:dn,cos:cu,sin:lu,max:jr,min:Ja}=Math;function zs(e,t,o,s,a,n){return new Dt(new pe(e-o,a,t-s),new pe(e+o,n,t+s))}function Gc(e,t,o){const s=cu(t),a=lu(t),n=new Dt;for(const p of o)n.union(p);const r=jr(dn(n.min.x),dn(n.max.x))+ga,c=jr(dn(n.min.z),dn(n.max.z))+ga,i=dn(s)*r+dn(a)*c,l=dn(a)*r+dn(s)*c;return function(d,u,f,m){const h=e.x+((m==null?void 0:m.x)??0),g=e.z+((m==null?void 0:m.z)??0),x=u.x-h,v=u.z-g;if(dn(x)>i||dn(v)>l)return!1;const y=e.y+((m==null?void 0:m.y)??0);let k=u.y-y;if(k<=n.min.y-P1||k>=n.max.y+j1)return!1;let w=s*x-a*v,z=a*x+s*v;const C=d.x-h,M=d.z-g,A=s*C-a*M,b=d.y-y,$=a*C+s*M;let S=!1;for(const T of o){const j=T.min,F=T.max,V=j.y-P1,O=F.y+j1;if(k<=V||k>=O)continue;const E=j.x-ga,D=F.x+ga,R=j.z-ga,_=F.z+ga;if(w<=E||w>=D||z<=R||z>=_)continue;const N=A<=E?(E-A)/(w-A):A>=D?(D-A)/(w-A):-1,I=b<=V?(V-b)/(k-b):b>=O?(O-b)/(k-b):-1,L=$<=R?(R-$)/(z-$):$>=_?(_-$)/(z-$):-1,P=Ja(w-E,D-w),q=Ja(k-V,O-k),U=Ja(z-R,_-z),B=jr(N,I,L);let G=0,W=0,Z=0;if(B>=0?I===B:q<=Ja(P,U))W=(I>=0?b>=O:k-V>O-k)?1:-1,k=W>0?O+1e-5:V-1e-5;else if(B>=0?N===B:P<=U){const H=(N>=0?A>=D:w-E>D-w)?1:-1;G=s*H,Z=-a*H,w=H>0?D+1e-5:E-1e-5}else{const H=(L>=0?$>=_:z-R>_-z)?1:-1;G=a*H,Z=s*H,z=H>0?_+1e-5:R-1e-5}if(f){const H=Ja(0,G*f.x+W*f.y+Z*f.z);f.x-=H*G,f.y-=H*W,f.z-=H*Z}S=!0}return S&&u.set(h+s*w+a*z,y+k,g-a*w+s*z),S}}const{abs:pi,min:Lf,max:Ks,sin:hs,cos:hi,sqrt:Dr,PI:_r}=Math,qs=(e=0,t=0,o=0)=>new pe(e,t,o),mi=e=>Lf(1,Ks(0,e)),gi=31;function fu(e,t,o,s,a,n,r){const c=t.geometry,{position:i,normal:l}=c.attributes,p=o.position.clone(),d=e.rotation.y,u=hi(d),f=hs(d),m=(I,L)=>e.position.x+u*I+f*L,h=(I,L)=>e.position.z+u*L-f*I,g=qs(),x=new dr,v=new Zo;let y,k,w,z=0,C=0,M=0;const A=[];function b(I,L,P,q,U){A.push(new Dt(qs(I-P,q,L-P),qs(I+P,U,L+P)))}b(0,0,6,-.5,1.2),b(0,0,1.42,2.35,5.4),b(0,0,7.29,7.25,8.7),b(0,0,4.6,8.7,11.3),b(0,0,2.4,11.3,13.9),b(0,0,.5,13.9,16);for(const I of[-4,4])for(const L of[-4,4])b(I,L,.39,1.2,7.25);const $=Gc(e.position,d,A.slice(1)),S=[];for(const{first:I,end:L,kind:P}of s){if(P!=="stair")continue;const q=new Dt;for(let U=I;U<L;U++)q.expandByPoint(g.fromBufferAttribute(i,U));S.push(q),A.push(q)}const T=new Ba,j=qs(0,1,0);function F(I){if(w||I.distanceSqToPoint(e.position)>18**2)return null;T.origin.copy(I.origin).sub(e.position).applyAxisAngle(j,-d),T.direction.copy(I.direction).applyAxisAngle(j,-d);let L=1/0;for(const P of A)T.intersectBox(P,g)&&(L=Lf(L,T.origin.distanceToSquared(g)));return L<1/0?I.at(Dr(L),qs()):null}function V(I,L){const{rx:P,ry:q,rz:U}=I;return v.makeRotationFromEuler(x.set(P*L,q*L,U*L,"YXZ"))}function O(I){const{x:L,z:P}=I.contact,q=a(m(L,P),h(L,P));return(I.kind==="beam"||I.kind==="rail"?Ks(-.12,q):q)-I.contact.y-.04}function E(I,L,P,q,U,B,G,W){const{first:Z,end:H}=I,Q=qs();I.pivot=Q;for(let le=Z;le<H;le++)Q.add(g.fromArray(y,le*3));Q.divideScalar(H-Z);const{x:K,y:Y,z:J}=Q,te=Ea(m(K,J),h(K,J),L,P,q,U),ie=Math.atan2(te.z,te.x)+d+(G()-.5)*1.95,ae=(3+G()**2*18+Ks(0,Y)*.34)*B;I.dx=hi(ie)*ae,I.dz=hs(ie)*ae,I.rx=(G()-.5)*(I.kind==="tile"?1.9:5.8),I.ry=(G()-.5)*6,I.rz=(G()-.5)*4.3,I.kind==="post"&&(I.rz=(G()<.5?-1:1)*_r*.5),I.kind==="beam"&&(I.rx=I.rz=(G()-.5)*.16);const ne=qs(0,1/0,0);I.contact=ne,V(I,1);for(let le=Z;le<H;le++)g.fromArray(y,le*3).sub(Q).applyMatrix4(v),g.y<ne.y&&ne.copy(g);ne.x+=K+I.dx,ne.z+=J+I.dz,I.start=W+Y,I.stop=O(I),I.delay=G()*.09+Ks(0,Y)*.006;const se=(3+10*G())*B;I.life=Ks(.15,(se+Dr(se**2+2*gi*Ks(0,I.start-I.stop)))/gi)}function D(I,L){const P=mi(L/I.life),q=1-(1-P)**1.4,U=hs(_r*mi((L-I.life)/.24)),B=.5*gi*I.life**2*P*(1-P),G=rt.lerp(I.start,I.stop,P)+B+.34*U-e.position.y,{pivot:W,first:Z,end:H}=I,Q=V(I,q+U*.025).elements;for(let K=Z;K<H;K++){g.fromArray(y,K*3).sub(W).applyMatrix4(v),i.setXYZ(K,g.x+W.x+I.dx*q,g.y+G,g.z+W.z+I.dz*q);const Y=K*3,J=k[Y],te=k[Y+1],ie=k[Y+2];l.setXYZ(K,Q[0]*J+Q[4]*te+Q[8]*ie,Q[1]*J+Q[5]*te+Q[9]*ie,Q[2]*J+Q[6]*te+Q[10]*ie)}}function R(I){if(!w){C=(C-8*o.rotation.z*I)*Math.exp(-1.15*I),o.rotation.z+=C*I;return}if(!z)return;M+=I,z=0;for(const B of s){const G=M-B.delay;G<B.life+.24&&z++,G-I<=B.life+.24&&D(B,G)}const L=mi(M/w.life),P=hs(_r*mi((M-w.life)/.29)),q=rt.lerp(w.angle,w.side*1.3,L)-w.side*.15*P;o.rotation.z=q,o.position.x=2.7*(hs(w.angle)-hs(q))+w.side*.9*L;const U=4.14*hi(q)+1.53*pi(hs(q));o.position.y=U+(w.clearance-e.position.y)*(1-L*L)+.21*P,z||c.computeBoundingSphere(),i.needsUpdate=l.needsUpdate=!0}function _(I,L,P,q){if(w!=null&&w.consumed)return!1;const U=e.position.y,B=Ea(e.position.x,e.position.z,I,L+7,P,q);B.s>1&&(g.copy(I).sub(e.position).applyAxisAngle(j,-d),S.some(Y=>Y.distanceToPoint(g)<.1)&&(B.s=0));const G=e.position.distanceTo(I)<L+11;if(n(),w){if(Math.hypot(e.position.x-I.x,e.position.z-I.z)<=L*1.5+60){for(const Y of s)Y.stop=O(Y),D(Y,M-Y.delay);i.needsUpdate=!0,z||c.computeBoundingSphere()}return!1}if(!(P==="great"||P==="nova"||(P==="rift"||P==="rain")&&L>=18)||B.s>1||pi(I.y-U-7)>L+12)return G&&(C=(q==null?void 0:q.x)<0?-1.15:1.15),G;y??(y=i.array.slice()),k??(k=l.array.slice());const Z=r(7041),H=(P==="nova"?1.65:P==="great"?1.2:.92)*(1-B.s*.41);for(const Y of s)E(Y,I,L,P,q,H,Z,U);const Q=o.rotation.z,K=U+p.y-4.14*hi(Q)-1.53*pi(hs(Q));return w={angle:Q,clearance:K,side:(q==null?void 0:q.x)<0?-1:1,life:Dr(2*Ks(2,K-e.position.y)/gi)},z=s.length,c.computeBoundingSphere(),c.boundingSphere.radius+=66+pi(U-e.position.y),R(0),!0}function N(){n(),w!=null&&w.consumed?(e.visible=!0,w=null):w&&(i.array.set(y),l.array.set(k),i.needsUpdate=l.needsUpdate=!0,c.computeBoundingSphere(),w=null),o.position.copy(p),M=z=C=o.rotation.z=0}return{harvest(I,L,P){if(w||e.position.distanceTo(I)>L)return;const q=P("buildings",e.position);e.updateWorldMatrix(!0,!0),e.traverse(U=>{U.isMesh&&q.bind(U,U.matrixWorld)}),e.visible=!1,w={consumed:!0}},aim:F,collide:(I,L,P,q)=>!w&&$(I,L,P,q),strike:_,update:R,reset:N,get down(){return!!w},stats:()=>({bellAngle:o.rotation.z,pavilionDown:!!w,pavilionChunks:z})}}const{sin:D1,cos:uu,abs:yo,hypot:Fr,max:Hs,min:du,sqrt:_1}=Math,e0=(e=0,t=0,o=0)=>new pe(e,t,o),Ur=e=>Hs(0,du(1,e));function pu(e,t,o){const s=e.getObjectByName("枕溪人家").geometry,a=e.getObjectByName("千灯").geometry.index,{position:n,normal:r}=s.attributes;n.setUsage(oo),r.setUsage(oo),s.boundingSphere.radius+=27;const c=n.array,i=r.array,{x:l,y:p,z:d}=e.position,u=(D,R)=>o(l+D,d+R)-p,f=[],m=[];let h,g,x,v=0,y=0;const k=e0(),w=new dr,z=new Zo;for(const D of t)D.box=new Dt(e0(l+D.x-D.width,p,d+D.z-D.depth),e0(l+D.x+D.width,p+D.top,d+D.z+D.depth));function C(D){if(yo(D.origin.x-l)>1100||yo(D.origin.z-d)>1100)return null;let R=null,_=1/0;for(const N of t)if(!N.down&&D.intersectBox(N.box,k)){const I=D.origin.distanceToSquared(k);I<_&&(_=I,R=k.clone())}return R}function M(D,R,_){if(yo(R.x-l)>68||yo(R.z-d)>100||R.y>p+38||R.y<p-3)return!1;let N=!1;for(const I of t)!I.down&&I.collide(D,R,_,e.position)&&(N=!0);return N}function A(D,R){return w.set(D.rx*R,D.ry*R,D.rz*R,"YXZ"),z.makeRotationFromEuler(w).elements}function b(D){const R=A(D,1);let _=1/0;for(let N=D.first;N<D.end;N+=3){const I=h[N]-D.x,L=h[N+1]-D.y,P=h[N+2]-D.z,q=R[1]*I+R[5]*L+R[9]*P;q>=_||(_=q,D.contactX=D.ex+(R[0]*I+R[4]*L+R[8]*P)*(1-D.shrink),D.contactZ=D.ez+(R[2]*I+R[6]*L+R[10]*P)*(1-D.shrink))}D.foot=-_*D.flat-.075,D.stop=u(D.contactX,D.contactZ)+D.foot}function $(D,R){const _=Ur(R/D.life),N=1-(1-_)**2,I=Ur((R-D.life)/.24),L=N+.054*D1(Math.PI*I),P=A(D,L),q=D.x+N*(D.ex-D.x),U=D.z+N*(D.ez-D.z),B=D.y+(D.stop-D.y)*_+D.arc*_*(1-_)+1.35*I*(1-I),G=1-N*D.shrink,W=1-N*(1-D.flat);for(let Z=D.first;Z<D.end;Z+=3){const H=h[Z]-D.x,Q=h[Z+1]-D.y,K=h[Z+2]-D.z;c[Z]=q+(H*P[0]+Q*P[4]+K*P[8])*G,c[Z+1]=B+(H*P[1]+Q*P[5]+K*P[9])*W,c[Z+2]=U+(H*P[2]+Q*P[6]+K*P[10])*G;const Y=g[Z],J=g[Z+1],te=g[Z+2];i[Z]=Y*P[0]+J*P[4]+te*P[8],i[Z+1]=(Y*P[1]+J*P[5]+te*P[9])*(G/W),i[Z+2]=Y*P[2]+J*P[6]+te*P[10]}}function S(D){h||(h=c.slice(),g=i.slice(),x=a.array.slice()),D.down=!0,y++,a.array.fill(0,D.lamps,D.lastLamp),a.needsUpdate=!0}function T(D,R,_,N,I){S(D);let L=D.cuts[0]+173;const P=()=>((L=Math.imul(L,1664525)+1013904223)>>>0)/4294967296;for(let q=1;q<D.cuts.length;q++){const U=D.cuts[q-1]*3,B=D.cuts[q]*3;let G=0,W=0,Z=0;const H=3/(B-U);for(let te=U;te<B;te+=3)G+=h[te]*H,W+=h[te+1]*H,Z+=h[te+2]*H;const Q=Math.atan2(Z-_,G-R)+(P()-.5)*2.1,K=(1+P()**2*13+_1(Hs(0,W)))*N,Y={first:U,end:B,x:G,y:W,z:Z,ex:G+uu(Q)*K,ez:Z+D1(Q)*K,rx:(P()-.5)*5.4,ry:(P()-.5)*4.9,rz:(P()-.5)*6.3,flat:.23+P()*.3,shrink:.16+.34*P(),start:v+I+P()*.087+W*.007};b(Y);const J=(2+P()**2*14)*N;Y.life=Hs(.35,(J+_1(J*J+72*Hs(0,W-Y.stop)))/36),Y.arc=18*Y.life**2,f.push(Y)}}function j(D,R,_,N){const I=D.x-l,L=D.z-d,P=R*1.45+32;if(yo(I)>P+55||yo(L)>P+95)return 0;const q=Fr((N==null?void 0:N.x)||0,(N==null?void 0:N.z)||0),U=q>1e-5?N.x/q:0,B=q>1e-5?N.z/q:-1;for(const W of m){if(yo(W.ex-I)>P||yo(W.ez-L)>P)continue;const Z=u(W.contactX,W.contactZ)+W.foot;if(!(yo(W.stop-Z)<.015)){for(let H=W.first+1;H<W.end;H+=3)c[H]+=Z-W.stop;W.stop=Z,n.needsUpdate=!0}}for(const W of f)yo(W.ex-I)<P&&yo(W.ez-L)<P&&(W.stop=u(W.contactX,W.contactZ)+W.foot);const G=y;for(const W of t){if(W.down)continue;const Z=W.x-I,H=W.z-L,Q=Fr(Hs(0,yo(Z)-W.width),Hs(0,yo(H)-W.depth)),K=_==="rift",Y=K?Fr((Z*U+H*B)/1.23,(Z*B-H*U)/.26):Q,J=K?R+Hs(W.width,W.depth)*2:R*(_==="nine"?.55:.92),te=Q<P&&u(W.x,W.z)<-.38;if(Y>J&&!te)continue;T(W,I,L,(_==="nova"?1.28:_==="great"?1.03:_==="nine"?.46:.79)*(1-.39*Ur(Y/J)),Q/193)}return y-G}function F(D){if(v=D,!!f.length){for(let R=f.length-1;R>=0;R--){const _=f[R],N=D-_.start;N<0||($(_,N),N>=_.life+.24&&(m.push(_),f[R]=f[f.length-1],f.pop()))}n.needsUpdate=r.needsUpdate=!0}}function V(){if(y){c.set(h),i.set(g),a.array.set(x),a.needsUpdate=n.needsUpdate=r.needsUpdate=!0;for(const D of t)D.down=!1;y=f.length=m.length=0}}const O=()=>({winterRuins:y,winterChunks:f.length});function E(D,R,_){const N=e.getObjectByName("枕溪人家");N.updateWorldMatrix(!0,!1);for(const I of t){if(I.down||I.box.distanceToPoint(D)>R)continue;S(I);const L=I.cuts[0],P=I.cuts.at(-1);_("buildings",I.box.getCenter(e0()),I.box.getSize(e0()).length()).cut(N,L,P,I.firstIndex,I.lastIndex);for(let U=L;U<P;U++)c[U*3+1]=-1e4;n.needsUpdate=!0}}return{strike:j,update:F,aim:C,collide:M,reset:V,state:O,harvest:E}}const{sin:Ss,cos:b0,PI:Zc,abs:Bt,sqrt:hu,max:Nf}=Math,mu=2*Zc,zo=(e,t,o)=>new pe(e,t,o),Ys=e=>5.4*Ss(e*.045)+3.1*b0(e*.073);function Li(e){const t=1-((e-18)/143)**8;return hu(Nf(0,t))*(5.15+1.3*Ss(e*.078)+8.4*Math.exp(-((e-134)**2)/164)+6*Math.exp(-((e+99)**2)/149))}function vi(e=!1){const t=[],o=[],s=[],a=[],n=new Map;function r(p,d,u=1,f=0,m=0,h=0){n.has(d)||n.set(d,new Pe(d));const g=n.get(d);return t.push(p.x,p.y,p.z),o.push(u*g.r,u*g.g,u*g.b),e&&s.push(f,m,h),t.length/3-1}function c(p,d,u,f,m,h=1,g=0,x=0,v=0,y=1,k=1){const w=r(p,m,h,x,v,g);r(d,m,h,y,v,g),r(u,m,h,y,k,g),r(f,m,h,x,k,g),a.push(w,w+1,w+2,w,w+2,w+3)}function i(p,d,u,f,m=u){const h=d.clone().sub(p).normalize(),g=zo(0,Bt(h.y)>.84?0:1,Bt(h.y)>.84?1:0).cross(h).normalize(),x=h.clone().cross(g);let v,y;for(let k=0;k<=4;k++){const w=(k+.5)*Zc*.5,z=g.clone().multiplyScalar(b0(w)).addScaledVector(x,Ss(w)),C=p.clone().addScaledVector(z,u),M=d.clone().addScaledVector(z,m);k&&c(v,C,M,y,f),v=C,y=M}}function l(){const p=new He;return p.setAttribute("position",new Se(t,3)),p.setAttribute("color",new Se(o,3)),e&&p.setAttribute("craft",new Se(s,3)),p.setIndex(a),p.computeVertexNormals(),p.computeBoundingSphere(),p}return{panel:c,add:r,index:a,beam:i,bake:l,count:()=>t.length/3}}function gu(e,t,o,s,a,n=t,r){const c=new jo;c.position.set(1960,25,-90),c.name="霜汀 · 长街夜雪",e.add(c);const i=vi(!0),l=vi(!0),p=vi(),d=[];function u(L,P,q,U,B,G,W=0){const Z={x:L,z:P,width:q,depth:U,top:B,cuts:[i.count()],lamps:l.index.length,firstIndex:i.index.length};return d.push(Z),(H=!1)=>{const Q=i.count();Q!==Z.cuts.at(-1)&&Z.cuts.push(Q),H&&(Z.lastIndex=i.index.length,Z.lastLamp=l.index.length,Z.collide=Gc(zo(L,0,P),W,G))}}const f=i.beam,m=dt.wine,h=dt.umber,g=14074278,x=dt.jade,v=dt.gold,y=dt.stone,k=14939647,w=dt.paper,z=new mo({vertexColors:!0,side:Ee}),C=new Z0({vertexColors:!0,color:new Pe(2.41,1.55,1.14),side:Ee});z.customProgramCacheKey=()=>"winter-larch-v3",z.onBeforeCompile=L=>{L.uniforms.grainMap={value:a},L.uniforms.hallPaint={value:Yi().paint},L.vertexShader=`varying vec3 villagePos; varying vec3 inlay;
#ifndef USE_INSTANCING
attribute vec3 craft;
#endif
`+L.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      villagePos=position;
      #ifdef USE_INSTANCING
      inlay=vec3(0.);
      float needle=.5+.5*sin(dot(instanceMatrix[3].xz,vec2(.71,1.37)));
      vColor.rgb*=mix(vec3(.71,.88,.95),vec3(1.,1.016,.94),needle);
      #else
      inlay=craft;
      #endif`),L.fragmentShader=`uniform sampler2D grainMap;varying vec3 villagePos; varying vec3 inlay; uniform highp sampler2DArray hallPaint;
`+L.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      #ifndef USE_INSTANCING
      vec2 st=villagePos.xz+villagePos.y*vec2(-.71,.59);
      vec3 dust=texture2D(grainMap,st*.26).rgb;
      vec3 fibre=texture2D(grainMap,vec2(villagePos.x+villagePos.z,villagePos.y)*vec2(.89,.067)+.02*dust.r).rgb;
      float frost=smoothstep(.25,.67,diffuseColor.b);
      diffuseColor.rgb*=mix(.58+.63*fibre.r+.21*dust.r,.856+.16*dust.r+.074*dust.g,frost);
      if(inlay.z>.5){
        vec3 porcelain=texture(hallPaint,inlay).rgb;
        if(abs(inlay.z-${js}.0)<.1){
          // The wind scours the upturned ends. Keep the glaze fixed to its
          // own tile even when the structure comes apart above the river.
          float cap=smoothstep(.04,.42,inlay.y+.30*(dust.r-.5)+.09*(fibre.g-.5));
          diffuseColor.rgb=mix(porcelain,diffuseColor.rgb,cap);
        }else if(abs(inlay.z-${Xt}.0)<.1){
          diffuseColor.rgb=porcelain;
        }else{
          diffuseColor.rgb*=porcelain+.19;
        }
      }
      #endif
    `)},Fc(z),C.customProgramCacheKey=()=>"winter-paper-v3",C.onBeforeCompile=L=>{L.uniforms.hallPaint={value:Yi().paint},L.vertexShader=`varying vec3 shadeUv; attribute vec3 craft;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 shadeUv=craft;`),L.fragmentShader=`varying vec3 shadeUv; uniform highp sampler2DArray hallPaint;
`+L.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(shadeUv.z>.5) diffuseColor.rgb*=texture(hallPaint,shadeUv).rgb*1.52;
    `)};const M=new G0({vertexColors:!0,metalness:.18,roughness:.31,side:Ee}),A=s.image.getContext("2d");A.setTransform(512/236,0,0,768/400,256,384);const b=(L,P,q,U,B,G)=>{A.save(),A.translate(L,P),A.rotate(-B),A.scale(q,U);const W=A.createRadialGradient(0,0,0,0,0,1);W.addColorStop(0,"#35445e"),W.addColorStop(.58,"#627289be"),W.addColorStop(1,"#98a2af00"),A.globalAlpha=G,A.fillStyle=W,A.fillRect(-1,-1,2,2),A.restore()};M.customProgramCacheKey=()=>"cold-creek-v1",M.onBeforeCompile=L=>{L.uniforms.iceGrain={value:a},L.vertexShader=`varying vec3 bed;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 bed=position;`),L.fragmentShader=`uniform sampler2D iceGrain;varying vec3 bed;
`+L.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 q=bed.xz;
      vec3 m=texture2D(iceGrain,q*vec2(.021,.012)).rgb;
      vec3 cracks=texture2D(iceGrain,q*.056+m.r*.036).rgb;
      float river=5.4*sin(q.y*.045)+3.1*cos(q.y*.073);
      float bank=smoothstep(.35,.94,abs(q.x-river)/(5.15+1.3*sin(q.y*.078))+.24*m.r);
      float fracture=1.-smoothstep(.004,.039,cracks.b);
      diffuseColor.rgb*=.48+.52*m.r;
      diffuseColor.rgb+=vec3(.31,.47,.6)*(.19*fracture+bank*(.1+.59*cracks.r)+.17*pow(m.r,2.));
    `)};function $(L,P,q,U,B,G){const W=b0(q),Z=Ss(q),H=(ae,ne,se)=>zo(L+U*(W*ae+Z*se),U*ne,P+U*(W*se-Z*ae)),Q=4.27+o()*1.91,K=3.32+o()*.78,Y=[],J=u(L,P,U*(Bt(W)*Q+Bt(Z)*K),U*(Bt(W)*K+Bt(Z)*Q),U*(B+(G===2?15.4:G?6.1:2.88)),Y,q);b(L,P,1.92*Q*U,2.3*K*U,q,.92),b(L+2,P+4,1.9*Q*U,2.7*K*U,q,.78);function te(ae,ne,se,le){Y.push(zs(0,0,ae*U,ne*U,se*U,(se+le+.5)*U));for(let X=0;X<4;X++){const ee=X%2===0,oe=X<2?1:-1,re=ee?ae:ne,ce=(de,fe,ge=0)=>ee?H(de,fe,oe*(ne+ge)):H(oe*(ae+ge),fe,de);for(let de=0;de<5;de++){de===2&&J();const fe=re*(de*.5-1);if(f(ce(fe,se),ce(fe,se+le,.02),.162*U,dt.cinnabar),ee&&de%2===0&&(f(ce(fe,se+le-.21),ce(fe,se+le+.04),.23*U,v,.32*U),f(ce(fe,se+le+.04),ce(fe,se+le+.32),.34*U,x,.48*U),f(ce(fe,se),ce(fe,se+.59),.24*U,y,.186*U)),de===4)continue;const ge=fe+re*.5;i.panel(ce(fe,se),ce(ge,se),ce(ge,se+le),ce(fe,se+le),g),i.panel(ce(fe,se,.025),ce(ge,se,.025),ce(ge,se+.52,.025),ce(fe,se+.52,.025),y),i.panel(ce(fe,se+le-.14,.06),ce(ge,se+le-.14,.06),ce(ge,se+le+.28,.06),ce(fe,se+le+.28,.06),x,1,Xt);const me=fe+.14,ue=fe+re*.5-.14,ve=o()>.21?l:i;ve.panel(ce(me,se+.59,.02),ce(ue,se+.59,.02),ce(ue,se+le-.36,.02),ce(me,se+le-.36,.02),ve===l?w:x,.17+.62*o(),gr),f(ce((me+ue)*.5,se+.57,.052),ce((me+ue)*.5,se+le-.34,.052),.043*U,h)}J();for(const de of[.07,.6,le-.75,le-.16])f(ce(-re,se+de,.052),ce(re,se+de,.052),.09*U,m);J()}}function ie(ae,ne,se,le){const X=Nf(.26,ae-ne*.83);Y.push(zs(0,0,ae*U,ne*U,(se-.24)*U,(se+.31*le)*U)),Y.push(zs(0,0,(X+ae)*.5*U,.43*ne*U,se*U,(se+le)*U));for(let ee=0;ee<4;ee++){let oe=function(fe,ge){const me=ee<2?1:-1,ue=ee%2===0,ve=X+(ae-X)*fe,ye=se+(1-fe)**1.9*le+Bt(ge)**3*fe*fe*.91;return H(ue?ge*ve:me*ve,ye,ue?me*ne*fe:ge*ne*fe)};for(let fe=0;fe<8;fe++){const ge=fe*.25-1,me=ge+.25;for(let Ce=0;Ce<3;Ce++){const je=Ce/3,qe=je+1/3,_e=(ee%2?ne:ae)*.69;i.panel(oe(je,ge),oe(je,me),oe(qe,me),oe(qe,ge),k,.79+o()*.19,js,ge*_e,(1-je)*1.54,me*_e,(1-qe)*1.54)}const ue=oe(1,ge),ve=oe(1,me),ye=zo(0,-.42*U,0);i.panel(ue,ve,ve.clone().add(ye),ue.clone().add(ye),x),f(ue.clone().add(ye),ve.clone().add(ye),.105*U,v),(fe===2||fe===5)&&J()}const re=ee===1||ee===2?-1:1;for(let fe=0;fe<3;fe++)f(oe(fe/3,re),oe((fe+1)/3,re),.134*U,v);const ce=oe(1,re),de=ce.clone().sub(oe(.85,re)).multiplyScalar(.45);de.y+=.57*U,f(ce,ce.clone().add(de),.158*U,v,.031*U);for(let fe=0;fe<3;fe++){const ge=oe(.66+fe*.11,re);f(ge,ge.clone().add(zo(0,U*(.19+fe*.072),0)),.096*U,dt.bronze,.046*U)}J()}f(H(-X-.28,se+le,0),H(X+.28,se+le,0),.2*U,v),J()}if(te(Q,K,-.35,B+.35),ie(Q+1.4,K+1.3,B+.51,2.39),G){const ae=G===2?4:1;for(let ne=0;ne<ae;ne++){const se=.82-ne*.117;te(Q*se,K*se,B+1.72+ne*3.06,2),ie(Q*se+1.35,K*se+1.24,B+4.12+ne*3.06,2.09)}if(ae===4){Y.push(zs(0,0,.32*U,.32*U,(B+14)*U,(B+19.4)*U)),f(H(0,B+14,0),H(0,B+19.4,0),.23*U,10517572,.055*U);for(let ne=0;ne<5;ne++)f(H(0,B+15.6+ne*.64,0),H(0,B+15.83+ne*.64,0),(.55-.075*ne)*U,10317108)}}for(const ae of[-1,1]){const ne=H(ae*(Q-.31),B,K+.81);f(ne,ne.clone().add(zo(0,-.63*U,0)),.036*U,m),l.beam(ne.clone().add(zo(0,-.55*U,0)),ne.clone().add(zo(0,-1.29*U,0)),.39*U,16728082)}J(!0)}for(const L of[-1,1])for(let P=0;P<9;P++){const q=-68+P*16+o()*3,U=Ys(q)+L*(18+o()*3.7);$(U,q,-L*Zc*.45+.17*o(),.79+o()*.39,3.35+o()*.91,P%4===0?1:0),P%3!==1&&$(U+L*(13+o()*4),q+5,o()*.31,.74+o()*.5,3+o(),P%4===2?1:0)}$(-39,-23,.32,1.47,4.53,2),$(35,54,-.32,1.26,3.7,2);function S(L,P,q,U){const B=L*2-125;return zo(Ys(B)+(Li(B)+q)*P,U,B)}const T=i.index.length;for(let L=0;L<143;L++){p.panel(S(L,-1,0,.115),S(L,1,0,.115),S(L+1,1,0,.115),S(L+1,-1,0,.115),3438719,.93);for(const P of[-1,1]){const q=S(L,P,0,.12),U=S(L+1,P,0,.12),B=.58+.124*Ss(L),G=.58+.124*Ss(L+1);i.panel(q,U,S(L+1,P,.58,G),S(L,P,.58,B),6453382),i.panel(S(L,P,.58,B),S(L+1,P,.58,G),S(L+1,P,2.6,-.014),S(L,P,2.6,-.014),k)}}const j=i.index.length;for(const L of[-58,-10,46,91]){const P=Li(L)+4,q=[],U=u(Ys(L),L,P,2,2.7,q);b(Ys(L),L+1,P*1.52,5.9,0,.81);const B=(G,W,Z)=>zo(Ys(L)+P*G,W+1.58*(1-G*G),L+Z);for(let G=-1;G<1;G+=.125){const W=G+.0625,Z=1.58*(1-W*W);q.push(zs(W*P,0,P/16,1.9,Z-.08,Z+.2)),i.panel(B(G,.2,-1.9),B(G,.2,1.9),B(G+.125,.2,1.9),B(G+.125,.2,-1.9),y);for(const H of[-1,1]){const Q=H*1.9;q.push(zs(W*P,Q,P/16,.13,Z,Z+1.36)),f(B(G,.16,Q),B(G,1.34,Q),.14,dt.cinnabar),f(B(G,1.34,Q),B(G,1.47,Q),.16,v,.11);for(const K of[0,.77,1.23])f(B(G,K,Q),B(G+.125,K,Q),.12,K===0?x:m);G%.5===0&&l.beam(B(G,1.42,Q),B(G,1.93,Q),.23,w)}G%.25!==0&&U()}U(!0)}r==null||r.coat(z);for(const[L,P,q]of[[i,z,"枕溪人家"],[l,C,"千灯"],[p,M,"霜河"]]){const U=new lt(L.bake(),P);U.name=q,U.castShadow=L===i,L===i&&(r==null||r.roof(U)),U.receiveShadow=L!==l,c.add(U)}const F=vi();F.beam(zo(0,-.13,0),zo(0,.91,0),.044,3482647,.009);for(let L=0;L<64;L++){const P=L/63,q=.147+.814*P,U=L*2.4+o()*.37,B=(.244-.193*P)*(.73+.47*o()),G=.087+o()*.102,W=B*(.24+o()*.29),Z=.59+.38*o(),H=.49+.47*o(),Q=(le,X,ee)=>zo(Ss(U)*B*le+b0(U)*W*X,q+G*(1-le)+ee,b0(U)*B*le-Ss(U)*W*X),K=F.add(Q(0,0,0),3625032,H),Y=F.add(Q(.86,-1,-.052),1587246,H),J=F.add(Q(1.07,0,-.043),3231811,H),te=F.add(Q(.71,1.03,-.034),2377274,H);F.index.push(K,Y,J,K,J,te);const ie=F.add(Q(0,0,.015),10927052,.64+.33*P),ae=F.add(Q(.83,-.87,-.025),10401481,H),ne=F.add(Q(Z,0,.014),k,H+.13),se=F.add(Q(.74,.79,-.015),11783645,H+.08);F.index.push(ie,ae,ne,ie,ne,se)}const V=new ds(F.bake(),z,2300),O=new Dn;let E=0;for(let L=0;L<3900&&E<2300;L++){const P=(o()-.5)*624,q=(o()-.5)*586,U=t(1960+P,q-90)-25;if(U<-8||U>129||Bt(P-Ys(q))<Li(q)+6||Bt(P)<48&&Bt(q)<85||Bt(t(1961+P,q-90)-25-U)+Bt(t(1960+P,q-89)-25-U)>1.35||q>155&&Bt(P)<21||Bt(P)<55&&q>96&&q<236&&o()<.63)continue;const B=5+o()*13;Bt(P)<105&&Bt(q)<189&&b(P+B*.17,q+B*.29,B*.42,B*.73,-.38,.81),O.position.set(P,U-.29,q),O.rotation.y=mu*o(),O.scale.setScalar(B),O.updateMatrix(),V.setMatrixAt(E++,O.matrix)}V.count=E,V.name="霜雪云杉",V.castShadow=V.receiveShadow=!0,c.add(V),s.needsUpdate=!0;const D=pu(c,d,n),R=[];function _(L){if(!R.length){const P=c.getObjectByName("枕溪人家").geometry,q=c.getObjectByName("霜河").geometry;for(const[U,B,G]of[[P,T,j],[q,0,q.index.count]])R.push({geo:U,start:B,original:U.index.array.slice(B,G)})}for(const{geo:P,start:q,original:U}of R){const{index:B}=P,G=P.attributes.position;for(let W=0;W<U.length;W+=6)if(B.array[q+W+1]!==0)for(const Z of[W,W+1,W+2,W+5]){const H=U[Z];if(L(1960+G.getX(H),G.getZ(H)-90,25)){B.array.fill(0,q+W,q+W+6),B.needsUpdate=!0;break}}}}function N(){D.reset();for(const{geo:L,start:P,original:q}of R)L.index.array.set(q,P),L.index.needsUpdate=!0;R.length=0}return Object.assign((L,P)=>{const q=(P.x-1960)**2+(P.z+90)**2;c.visible=q<1400**2,D.update(L)},{collide:D.collide,strike:D.strike,harvest:D.harvest,reset:N,breakIce:_,aim:D.aim,state:D.state})}const{abs:Qs,min:u0,max:Ni,ceil:vu}=Math,ka=68,F1=16;function qa(e,t,o,s,a=0,n=e.front){const r=pa(e,t,o);return r+s>=a&&r-s<=n&&Qs(W0(e,t,o))<=ka+s}function Ir(e,t,o,s,a,n,r){if(!qa(e,s,a,n,t,o))return;const c=pa(e,s,a),i=Ni(0,vu((c-n-16)/52),Math.floor((t-16)/52)+1),l=u0(o,c+n);for(let p=i*52+16;p<=l;p+=52){const d=e.x+e.dx*p,u=e.z+e.dz*p;(d-s)**2+(u-a)**2<=n**2&&r(d,u,18+45*We(0,90,p))}}function xu(e){const t=[];function o(r,c){return!r||!Number.isFinite(r.x+r.z+r.dx+r.dz+r.length+r.front+r.age+c)||r.length<=0||r.age<0||r.front<0||r.front>r.length||Qs(r.dx**2+r.dz**2-1)>.001||t.some(i=>i.cut===r)?!1:(t.push({cut:r,birth:c-r.age,last:0}),!0)}function s(r,c,i=0){if(!t.length)return!1;for(const{cut:l}of t)if(qa(l,r,c,i))return!0;return!1}function a(r){for(const c of t){const{cut:i,last:l}=c;if(i.front<=l)continue;const p=Ni(0,l-F1),d=i.x+i.dx*p,u=i.x+i.dx*i.front,f=i.z+i.dz*p,m=i.z+i.dz*i.front;r(i,l,i.front,{left:u0(d,u)-ka*Qs(i.dz),right:Ni(d,u)+ka*Qs(i.dz),top:u0(f,m)-ka*Qs(i.dx),bottom:Ni(f,m)+ka*Qs(i.dx)},p),c.last=i.front}}function n(r,c,i,l,p){let d=i;for(const{cut:u,birth:f}of t){const m=pa(u,r,c);if(m<=0||m>=u.front)continue;const h=Qs(W0(u,r,c));if(h>=ka)continue;const g=We(0,90,m),x=e(.25*r,.25*c),v=e(.046*r+141,.046*c-81),y=8+(37-12*We(-3,4,i))*g,k=h-y+(v-.5)*6+(x-.5)*2.4;if(k>=16)continue;const w=We(0,F1,u0(m,u.front-m)),z=We(7,-10,k),C=We(1,7,k)*We(16,7,k)*We(0,8,i),M=u0(i,-153+14*x+8*v),A=C*(.85+3.4*x+1.65*v),b=i+w*((M-i)*z+A),$=w*We(16,2,k);b>d&&d<i||b>=i&&b<d||(d=b,l&&$>0&&(l[p]=-$,l[p+1]=$*(f+El(m)),l[p+2]=$*z))}return d}return{add:o,advance:a,near:s,sample:n,scars:t,reset(){t.length=0}}}const kt=1.5,aa=32,{floor:At,min:Ut,max:Xe,abs:Ct,sin:xi,hypot:Qi,sqrt:U1}=Math,Ls=(e,t)=>At(e/aa)*67108864+At(t/aa),Ns=(e,t)=>((t&31)*aa+(e&31))*4,tt=(e,t,o)=>{const s=Ut(1,Xe(0,(o-e)/(t-e)));return s*s*(3-2*s)},I1={nine:[2.9,.13,.11],rain:[4.35,.38,.31],great:[7.65,.73,.61],rift:[6.4,.59,.46],nova:[11.8,1.26,.82]};function q1(e,t,o,s){if(Ct(e)<66){if(!o&&Ct(t+145)<36){const a=Xe(Ct(e)-34,Ct(t+145)-9),n=Xe(Ct(Ct(e)-39)-12,Ct(t+145)-14),r=Xe(Ct(Ct(e)-24)-5,Ct(t+126)-4);return tt(0,11,Ut(a,n,r))}if(!s&&Ct(t+325)<66)return tt(51,65,Qi(e,t+325))}if(Ct(e-1960)<65&&Ct(t+72)<175){const a=t+90,n=Ct(e-1960-Ys(a))-Li(a);return tt(2.7,22,Qi(Xe(n,0),Xe(0,Ct(a-18)-143)))}return 1}function Vf(e,t){const o=xu(t),s=new Map,a=new Set,n=new Set,r=new Map,c=new WeakMap;let i=0;function l(g,x,v,y,k,w,z){var A;if(!r.size||v<-3.25)return v;const C=r.get(At(g/192)+":"+At(x/192));if(!C)return v;const M=y?((A=c.get(y))==null?void 0:A[k/4])??0:0;for(let b=M;b<C.length&&v>-3.25;b++){const{cx:$,cz:S,r:T,time:j,gateDown:F,peakDown:V}=C[b],O=g-$,E=x-S,D=O*O+E*E;if(D>=T*T)continue;const R=U1(D)/T,_=tt(1,.63,R)*q1(g,x,F,V)*tt(-3.25,0,v),N=_*(.94+.12*t(g*.026,x*.026));v=Xe(-35,v-N*(21+Xe(0,v-5)*.9)),w&&_>0&&j*w[z]>=w[z+1]&&(w[z]=Xe(_,w[z]),w[z+1]=w[z]*j,w[z+2]=N)}return v}function p(g,x,v,y,k){const{x:w,z}=g,C=[],M={cx:w,cz:z,r:x,time:v,gateDown:y,peakDown:k};for(let A=At((w-x)/192);A<=At((w+x)/192);A++)for(let b=At((z-x)/192);b<=At((z+x)/192);b++){const $=Xe(0,Ct((A+.5)*192-w)-96),S=Xe(0,Ct((b+.5)*192-z)-96);if($*$+S*S>=x*x)continue;const T=A+":"+b;r.has(T)||r.set(T,[]),r.get(T).push(M),a.add(T),C.push(T)}return i++,{left:w-x,right:w+x,top:z-x,bottom:z+x,keys:C}}function d(g,x){const v=s.get(Ls(g,x)),y=Ns(g,x),k=g*kt,w=x*kt,z=l(k,w,v!=null&&v[y+1]?v[y]:e(k,w),v,y);return o.scars.length?o.sample(k,w,z):z}function u(g,x){const v=o.scars.length&&o.near(g,x,2.2);if(!s.size&&!v)return l(g,x,e(g,x));const y=At(g/kt),k=At(x/kt),w=s.get(Ls(y,k)),z=(y&31)===31?s.get(Ls(y+1,k)):w,C=(k&31)===31?s.get(Ls(y,k+1)):w,M=(k&31)===31?(y&31)===31?s.get(Ls(y+1,k+1)):C:z;if(!(v||w!=null&&w[Ns(y,k)+1]||z!=null&&z[Ns(y+1,k)+1]||C!=null&&C[Ns(y,k+1)+1]||M!=null&&M[Ns(y+1,k+1)+1]))return l(g,x,e(g,x));const A=g/kt-y,b=x/kt-k,$=d(y,k),S=d(y+1,k+1);return A>b?(1-A)*$+(A-b)*d(y+1,k)+b*S:(1-b)*$+(b-A)*d(y,k+1)+A*S}function f(g,x,v,y){const k=Math.round(g/kt),w=Math.round(x/kt),z=s.get(Ls(k,w)),C=Ns(k,w),M=z==null?void 0:z[C+1];v[y]=M||0,v[y+1]=M?z[C+2]:0,v[y+2]=M?z[C+3]:0;const A=l(g,x,M?z[C]:e(g,x),z,C,v,y);return o.scars.length?o.sample(g,x,A,v,y):A}function m(g,x,v,y,k,{gateDown:w,peakDown:z},C){var W;if(v==="nova"&&x>=512&&!C)return p(g,x,k,w,z);const M=v==="rift",A=Qi(y.x,y.z),b=A>1e-5?y.x/A:0,$=A>1e-5?y.z/A:-1,S=C&&C.stage<5,T=C?Xe(kt*1.1,C.size*.018):0,j=C?C.extent+T*5.5:0,F=Xe(j,x*(M?1.45:1.22)),V=Xe(j,x*1.21)**2,O=Math.ceil((g.x-F)/kt),E=At((g.x+F)/kt),D=Math.ceil((g.z-F)/kt),R=At((g.z+F)/kt);let _=1/0,N=-1/0,I=1/0,L=-1/0;const[P,q,U]=I1[v]??I1.nine,B=P*Ut(1.8,x/({nine:7,rain:27,great:52,rift:40,nova:88}[v]??7));for(let Z=D;Z<=R;Z++){let H=-1/0;for(let Q=O;Q<=E;Q++){const K=Q*kt,Y=Z*kt,J=K-g.x,te=Y-g.z;let ie;if(M){const ve=(J*b+te*$)/x,ye=(te*b-J*$)/x,Ce=.039*xi(ve*7)+.023*xi(ve*24)+.011*xi(ve*49);if(ie=Qi(ve/1.23,(ye-Ce)/.21),ie>1.21)continue}else{const ve=J*J+te*te;if(ve>V)continue;ie=U1(ve)/x}const ae=q1(K,Y,w,z);if(ae<=0)continue;const ne=e(K,Y);if(ne<(C?0:-3.25))continue;const se=Xe(0,ne-5);let le=1/0;if(C&&K>=H&&ie*x<=j&&(le=C.distance(K,Y)/T,le>5.5&&(H=K+(le-5.5)*T*.8)),C&&!S&&!se&&le>3.1)continue;const X=t(K*.245,Y*.245),ee=t(K*.069+61,Y*.069-28),oe=ie*(1+.126*(ee-.5)+.078*(X-.5));if(oe>=1.1&&ie*x>j)continue;let re,ce,de;const fe=Ls(Q,Z),ge=Ns(Q,Z);let me=s.get(fe);const ue=l(K,Y,me!=null&&me[ge+1]?me[ge]:ne,me,ge);if(C){const ve=le+.22*(X-.5)+.24*(ee-.5),ye=tt(.68,-1.06,ve),Ce=tt(-.15,.86,ve)*tt(2.8,.86,ve),je=Xe(tt(1.03,.38,oe),tt(5.5,.1,le)),qe=ne-je*se*Ut(.87,U+.12),_e=(S?2.09:1.7)+C.stage*.39+Ut(se*.27,.129*C.size),St=Xe(Ut(1.31,ne*.27),qe-_e*(.96+.08*X)),ln=Ce*Ut(2.6,C.size*.022)*(.43+.71*X+.38*ee),zt=qe+ln-ye*(qe+ln-St);if(de=ue+ae*(Ut(ue+ln,zt)-ue),S&&ve>1.4&&oe<1){const _t=tt(1,.51,oe)*tt(1.4,3.4,ve)*ae,Ft=Math.atan2(te,J)*(6+C.stage)+3*ee+.74*X,mt=Ct(xi(Ft))*(.34+oe),ps=tt(.27,.041,mt),br=tt(.49,.21,mt)*(1-ps),zr=Ut(3.1,x*.034)*(.14+.93*ps-.37*br),Ha=Xe(Ut(ue,.8),Ut(de,ue)-zr*_t);de=Ut(ne+.86,Ha),re=Xe(_t*(.23+.75*ps),ae*tt(2.74,-.33,ve)),ce=_t*ps*1.87}else{if(ve>2.8&&de===ue)continue;re=ae*Xe(.115*je,tt(2.74,-.33,ve)),ce=-ae*tt(1.4,-1.4,ve)}}else{re=tt(1.1,.78,oe)*ae*tt(-3.25,0,ne);const ve=B+Ut(se*.92,se*U+x*q),ye=tt(.9,M?.07:.24,oe),Ce=tt(.61,.84,oe)*tt(1.1,.84,oe),je=Ut(x*.116,8.7)*Ce*(.53+X*.76+ee*.49),qe=ue-ye*ve*(.91+X*.125+ee*.08),_e=Ut(Xe(0,ne+x*.175-qe),je);de=ue+ae*tt(-3.25,0,ne)*(qe+_e-ue),ce=re*(.14+.65*Ce+(M?1.18:1)*ye+.33*ee)}if(!(re<.001)){if(me||s.set(fe,me=new Float32Array(aa*aa*4)),r.size){const ve=(W=r.get(At(K/192)+":"+At(Y/192)))==null?void 0:W.length;ve&&(c.has(me)||c.set(me,new Uint16Array(aa*aa)),c.get(me)[ge/4]=ve)}me[ge]=Xe(-35,de),me[ge+1]=Xe(re,me[ge+1]),me[ge+2]=k*me[ge+1],me[ge+3]=ce,_=Ut(K,_),N=Xe(K,N),I=Ut(Y,I),L=Xe(Y,L)}}}if(_===1/0)return null;i++;const G=[];for(let Z=At((_-kt)/192);Z<=At((N+kt)/192);Z++)for(let H=At((I-kt)/192);H<=At((L+kt)/192);H++){const Q=Z+":"+H;a.add(Q),n.add(Q),G.push(Q)}return{left:_,right:N,top:I,bottom:L,keys:G}}function h(){o.reset(),s.clear(),a.clear(),n.clear(),r.clear(),i=0}return{ground:u,sample:f,strike:m,reset:h,touched:a,refined:n,gorges:o,count:()=>i+o.scars.length}}const Ma=.53,vc=[.455,1.025,1.59],Rf=4e-4,Xo=()=>new pe,Wn=Xo(),vs=Xo(),xs=Xo(),qr=Xo(),va=Xo(),L1=new Yl(Wn,vs,xs),t0=Xo(),Lr=Xo(),xc=Xo(),yc=Xo(),yi=new Dt,ks=new Dt,N1=new WeakMap;function yu(e){let t=N1.get(e);if(t)return t;t=[];for(const{bin:{mesh:o},first:s,end:a}of e.parts)if(o.name!=="crown")for(let n=s;n<a;n++){const r=new Zo;o.getMatrixAt(n,r);const c=o.geometry.boundingBox.clone().applyMatrix4(r);t.push({matrix:r,box:c,geometry:o.geometry})}return N1.set(e,t),t}function wu(e){if(e.points)return e.points;const t=e.geometry.attributes.position,o=new Float32Array(t.count*3);for(let s=0;s<t.count;s++)Wn.fromBufferAttribute(t,s).applyMatrix4(e.matrix).toArray(o,s*3);return e.points=o,o}function bu(e,t,o){var r;const s=wu(e),a=(r=e.geometry.index)==null?void 0:r.array,n=(a==null?void 0:a.length)??s.length/3;for(let c=0;c<n;c+=3)if(Wn.fromArray(s,3*(a?a[c]:c)),vs.fromArray(s,3*(a?a[c+1]:c+1)),xs.fromArray(s,3*(a?a[c+2]:c+2)),!(Math.max(Wn.x,vs.x,xs.x)<ks.min.x||Math.min(Wn.x,vs.x,xs.x)>ks.max.x||Math.max(Wn.z,vs.z,xs.z)<ks.min.z||Math.min(Wn.z,vs.z,xs.z)>ks.max.z||Math.max(Wn.y,vs.y,xs.y)<ks.min.y||Math.min(Wn.y,vs.y,xs.y)>ks.max.y))for(const i of vc){t0.copy(t),t0.y+=i,L1.closestPointToPoint(t0,qr);const l=t0.distanceToSquared(qr);if(l<o){if(l<1e-12){if(L1.getNormal(va),!va.lengthSq())continue;va.dot(xc)>0&&va.negate()}else va.subVectors(t0,qr).normalize();o=l,yc.copy(va)}}return o}function V1(e){return e.expandByScalar(Ma+Rf),e.min.y+=vc[0],e.max.y+=vc[2],e}const wi=Xo(),pn=Xo(),Nr=Xo(),o0=[];function zu(e,t,o,s,a,n,r){if(t.isEmpty()||(wi.copy(a).applyMatrix4(o),pn.copy(n).applyMatrix4(o),yi.makeEmpty().expandByPoint(wi).expandByPoint(pn),!V1(yi).intersectsBox(t)))return!1;o0.length=0;for(const l of e)if(!(l.down||!l.box.intersectsBox(yi)))for(const p of yu(l))p.box.intersectsBox(yi)&&o0.push(p);if(!o0.length)return!1;Lr.subVectors(pn,wi);const c=Math.max(1,Math.ceil(Lr.length()/.31));xc.copy(Lr).multiplyScalar(1/c),pn.copy(wi);let i=!1;for(let l=0;l<c;l++){pn.add(xc);for(let p=0;p<5;p++){V1(ks.set(pn,pn));let d=Ma*Ma;for(const u of o0)u.box.intersectsBox(ks)&&(d=bu(u,pn,d));if(d>=Ma*Ma)break;if(i=!0,pn.addScaledVector(yc,Ma+Rf-Math.sqrt(d)),r){Nr.copy(yc).transformDirection(s);const u=r.dot(Nr);u<0&&r.addScaledVector(Nr,-u)}}}return o0.length=0,i&&n.copy(pn).applyMatrix4(s),i}function ku(e){if(e.length<64)return()=>e;const t=new Map,o=n=>Math.floor(n/128),s=(n,r)=>n*65536+r;for(const n of e){const{min:r,max:c}=n.box;for(let i=o(r.x-24);i<=o(c.x+24);i++)for(let l=o(r.z-24);l<=o(c.z+24);l++){const p=s(i,l);t.has(p)||t.set(p,[]),t.get(p).push(n)}}const a=[];return n=>t.get(s(o(n.x),o(n.z)))??a}const{min:In,max:Vs,sqrt:Mu,hypot:Su,cos:Bf,sin:wc}=Math,Qn=()=>new pe,It=new Zo,Au=new Zo,Rs=new Zo,Lo=new Dt,Qe=Qn(),ys=Qn(),ao=Qn(),R1=new dr,io=new J2,Vr=[],xa=new lt,bi=new Yl,Cu=1800;function $u(e,t,o,s){const{index:a,attributes:{position:n}}=e,r=(a==null?void 0:a.count)??n.count,c=(i,l)=>i.fromBufferAttribute(n,a?a.getX(l):l).applyMatrix4(t);for(let i=0;i<r;i+=3)if(c(bi.a,i),c(bi.b,i+1),c(bi.c,i+2),bi.closestPointToPoint(o,Qe),Qe.distanceToSquared(o)<=s*s)return!0;return!1}function zi(e,t,o){e.setMatrixAt(t,o),e.instanceMatrix.needsUpdate=!0;const s=e.userData.distant;if(!s)return;const a=s.indices?s.indices.get(t):t+s.offset;a!==void 0&&(s.mesh.setMatrixAt(a,o),s.mesh.instanceMatrix.needsUpdate=!0)}function ws(e,t){for(const{bin:{mesh:o},first:s,end:a}of e.parts)for(let n=s;n<a;n++)if(o.getMatrixAt(n,It),t(o,n))return!0;return!1}function B1(e,t,o,s){return e.down||e.box.distanceToPoint(t)>o*(s?1.3:1)?!1:ws(e,a=>{if(Lo.copy(a.geometry.boundingBox).applyMatrix4(It),s){if(Lo.expandByScalar(o*.23),!s.intersectBox(Lo,Qe)&&!Lo.containsPoint(s.origin)||!Lo.containsPoint(s.origin)&&Qe.distanceTo(s.origin)>o*2.4)return!1}else if(Lo.distanceToPoint(t)>o)return!1;if(e.visible&&Lo.getSize(ys).lengthSq()>o*o)return $u(a.geometry,It,t,s?o*1.3:o);if(a.name!=="hoop")return!0;Qe.copy(t).applyMatrix4(Au.copy(It).invert());const n=Math.atan2(Qe.y,Qe.x);return Qe.set(Bf(n),wc(n),0).applyMatrix4(It),Qe.distanceTo(t)<=o+It.getMaxScaleOnAxis()*.055})}function Tu(e,t,o=e){const s=new Map,a=new Map,n=[];function r(h){n.push(h);for(const g of s.values())g.cleave(h)}function c(h,g){a.has(h)||a.set(h,new Map);const x=ju(g,a.get(h),e,t,o);s.set(h,x);for(const v of n)x.cleave(v,!0)}function i(h){for(const g of s.values())g.update(h)}const l=new Ba(Qn(),new pe(0,-1,0));function p(h,g,x){var v;return l.origin.set(h,g+.005,x),((v=u(l,2048,0))==null?void 0:v.y)??-1/0}function d(h,g,x){let v=!1;for(const y of s.values())y.collide(h,g,x)&&(v=!0);return v}function u(h,g=960,x=.05){let v=null;for(const y of s.values()){const k=y.aim(h,g,x);k&&(g=h.origin.distanceTo(k),v=k)}return v}function f(h,g,x,v){if(!Number.isFinite(h.x+h.y+h.z+g)||g<=0)return 0;let y=0;for(const k of s.values())y+=k.strike(h,g,x,v);return y}function m(){const h={structures:0,collapsed:0,falling:0,rubble:0};for(const g of s.values())for(const[x,v]of Object.entries(g.stats()))h[x]+=v;return h}return{attach:c,harvest(h,g,x){for(const v of s.values())v.harvest(h,g,x)},cleave:r,collide:d,floor:p,remove:h=>s.delete(h),reset:()=>{for(const h of s.values())h.restore();s.clear(),a.clear(),n.length=0},aim:u,strike:f,update:i,stats:m}}function Pu(e,t,o=()=>0,s,a=o){const n=Tu(o,s,a),r={root:e,pieces:t,cached:!0};return n.attach(e,r),{...n,reset(){n.reset(),n.attach(e,r)}}}function ju(e,t,o,s,a){e.root.updateMatrix();const n=e.root.matrix.clone(),r=n.clone().invert(),c=[],i=[],l=new Dt,p=[];let d=0,u=0;const f=new Map;for(const _ of e.pieces){_.box=new Dt;const N=f.get(_.kind)??0;f.set(_.kind,N+1),_.key=N+"-"+_.kind,_.count=0,ws(_,I=>{I.geometry.boundingBox||I.geometry.computeBoundingBox(),_.box.union(Lo.copy(I.geometry.boundingBox).applyMatrix4(It)),_.count++}),l.union(_.box)}const m=ku(e.pieces);function h(){var _;if(e.cached){for(const[N,I,L]of p)zi(N,I,L);for(const N of e.pieces){N.down&&((_=N.visible)==null||_.call(N,!0));for(const I of N.attachments??[])I.visible=!0;N.down=!1}}}const g=_=>/^(foundation|bridge|stairs|stair|dock|terrace|crag|bank)$/.test(_.kind),x=e.pieces.some(g),v=new Map;function y(_){if(!x||["crag","bank","ring","stairs","bridge"].includes(_.kind))return null;const N=_.box;N.getCenter(ao);const I=In(18,(N.max.y-N.min.y)*.45);let L=null;for(const P of m(ao)){if(P===_||P.kind!=="foundation"&&P.kind!=="crag"&&P.kind!=="dock")continue;const{min:q,max:U}=P.box;ao.x<q.x||ao.x>U.x||ao.z<q.z||ao.z>U.z||U.y>N.min.y+I||U.y<N.min.y-.85||U.y>=N.max.y||(!L||U.y>L.box.max.y)&&(L=P)}return L}for(const _ of e.pieces){const N=_.support??y(_);N&&(v.has(N)||v.set(N,[]),v.get(N).push(_))}function k(_,N,I){for(const L of m(Qe.set(_,N,I))){if(!L.down||!g(L))continue;const{min:P,max:q}=L.box;if(_>=P.x&&_<=q.x&&I>=P.z&&I<=q.z&&N>=P.y-1&&N<=q.y+2)return!0}return o===a?!1:(Qe.set(_,N,I).applyMatrix4(n),o(Qe.x,Qe.z)<a(Qe.x,Qe.z)-.65)}const w=new Ba(Qn(),new pe(0,-1,0));function z(_){if(o===a)return!1;if(_.anchor){const{x:L,y:P,z:q}=Qe.copy(_.anchor).applyMatrix4(n);return o(L,q)<P-.65}const{box:N}=_;N.getCenter(ao).applyMatrix4(n);const I=a(ao.x,ao.z);return I>0&&N.min.y+n.elements[13]<=I+2&&N.max.y+n.elements[13]>=I-1&&o(ao.x,ao.z)<I-.65}const C=[];for(const _ of e.pieces){let N=t.get(_.key);!N&&z(_)&&(N={point:_.box.getCenter(Qn()),force:.3,delay:0}),N&&C.push({piece:_,record:N})}E(C,!0);function M(_,N,I){const L=_.distanceToSquared(N)<400?m(Qe.copy(N).applyMatrix4(r)):e.pieces;return zu(L,l,r,n,_,N,I)}function A(_,N,I,L=!1){if(l.isEmpty()||(io.ray.copy(_).applyMatrix4(r),!io.ray.intersectsBox(l)||l.distanceToPoint(io.ray.origin)>N))return null;io.near=I,io.far=N;let P=null;const q=N<=24||Math.abs(io.ray.direction.y)===1?m(io.ray.origin):e.pieces;for(const U of q)U.down||L&&!g(U)||!io.ray.intersectsBox(U.box)||U.box.distanceToPoint(io.ray.origin)>io.far||ws(U,B=>{if(!(I===0&&B.name==="crown")&&io.ray.intersectsBox(Lo.copy(B.geometry.boundingBox).applyMatrix4(It))){xa.geometry=B.geometry,xa.material=B.material,xa.matrixWorld.copy(It),xa.raycast(io,Vr);for(const G of Vr)G.distance<=io.far&&(io.far=G.distance,P=G.point);Vr.length=0}});return xa.geometry=xa.material=null,(P==null?void 0:P.applyMatrix4(n))??null}function b(_){var G;const{end:N,mesh:I,base:L,angles:P,scale:q}=_;Rs.makeRotationFromEuler(P).multiply(L).scale(ys.setScalar(q)).setPosition(0,0,0);const U=Lo.copy(I.geometry.boundingBox).applyMatrix4(Rs).min.y;Qe.copy(N).applyMatrix4(n);const B=o(Qe.x,Qe.z);x&&_.deck===void 0&&(w.origin.copy(Qe),w.origin.y=_.start.y+n.elements[13]+.5,_.deck=((G=A(w,2048,0,!0))==null?void 0:G.y)??-1/0),N.y=Vs(B,_.deck??-1/0)-n.elements[13]-U*.72-.05}function $(_,N){const{mesh:I,base:L,angles:P,end:q,start:U,life:B,scale:G,index:W}=_,Z=In(1,Vs(0,N/B)),H=1-(1-Z)**2,Q=In(1,Vs(0,(N-B)/.23));R1.set(P.x*H,P.y*H,P.z*H+.09*wc(Math.PI*Q)),Qe.lerpVectors(U,q,H),Qe.y=U.y+(q.y-U.y)*Z+18*B*B*Z*(1-Z)+1.4*Q*(1-Q),Rs.makeRotationFromEuler(R1).multiply(L).scale(ys.setScalar(1-(1-G)*H)).setPosition(Qe),zi(I,W,Rs)}function S(_,N,I){_.down=!0,d++,e.lostSupport=k;for(const Z of _.attachments??[])Z.visible=!1;if(_.visible){_.visible(!1);return}if(e.cached&&ws(_,(Z,H)=>{p.push([Z,H,It.clone()])}),N.consumed){ws(_,(Z,H)=>{zi(Z,H,Rs.makeScale(1e-4,1e-4,1e-4).setPosition(0,-1e4,0))});return}let L=_.count*151+53;const P=()=>((L=Math.imul(L,1664525)+1013904223)>>>0)/4294967296,{point:q,force:U,delay:B}=N,G=Math.max(1,Math.ceil(_.count/50));let W=0;ws(_,(Z,H)=>{const Q=Lo.copy(Z.geometry.boundingBox).applyMatrix4(It).getSize(ys),K=Vs(Q.x,Q.y,Q.z);if(W++%G||K<.32||K>42||Z.name==="hoop"||Z.name==="crown"){Rs.makeScale(1e-4,1e-4,1e-4).setPosition(It.elements[12],-2,It.elements[14]),zi(Z,H,Rs);return}const Y=Qn().setFromMatrixPosition(It),J=Math.atan2(Y.z-q.z,Y.x-q.x)+(P()-.5)*2.9,te=(2+15*P()**2)*U,ie=Y.clone().add(new pe(Bf(J)*te,0,wc(J)*te)),ae={mesh:Z,index:H,start:Y,end:ie,base:It.clone(),angles:new dr((P()-.5)*4.6,P()*5,(P()-.5)*4.7),scale:In(.76,5/K)*(.54+.46*P()),time:u+B+P()*.17};b(ae);const ne=(2+14*P()**2)*U;ae.life=Vs(.36,(ne+Mu(ne*ne+72*Vs(0,Y.y-ie.y)))/36),!I&&c.length<Cu?c.push(ae):($(ae,1/0),i.push(ae))})}function T(_,N,I){const L=_.clone().applyMatrix4(r);if(l.distanceToPoint(L)>N)return;const P=new Pe,q=[];for(const U of e.pieces){if(!B1(U,L,N))continue;const B=I(U.kind==="tree"?"trees":"buildings",U.box.getCenter(ao).applyMatrix4(n),U.box.getSize(ys).length());ws(U,(G,W)=>{G.instanceColor&&G.getColorAt(W,P),B.bind(G,It.premultiply(n),G.instanceColor?P:null)}),q.push({piece:U,record:{consumed:!0,point:L}})}E(q,!1)}function j(_,N,I,L){const P=_.clone().applyMatrix4(r),q=N*1.5+32;if(P.x<l.min.x-q||P.x>l.max.x+q||P.z<l.min.z-q||P.z>l.max.z+q||o===a&&l.distanceToPoint(P)>q)return 0;const U=N*(I==="nine"?.54:1);let B=null;if(I==="rift"&&L&&Su(L.x,L.z)>0){const Z=new pe(L.x,0,L.z).transformDirection(r);B=new Ba(P.clone().addScaledVector(Z,-1.2*U),Z)}const G=I==="nine"?.5:I==="nova"?1.42:1,W=[];for(const Z of N<=16?m(P):e.pieces){if(Z.down)continue;const H=Z.box;if(H.min.x>P.x+1.5*N||H.max.x<P.x-1.5*N||H.min.z>P.z+1.5*N||H.max.z<P.z-1.5*N)continue;const Q=I==="nine"&&Z.kind==="foundation"?In(U,.32):U;if(!B1(Z,P,Q,B)&&!z(Z))continue;const K={point:P,force:G,delay:In(.55,H.distanceToPoint(P)/225)};if(W.push({piece:Z,record:K}),W.length<=6&&s){Z.box.getCenter(ao).applyMatrix4(n),Z.box.getSize(ys);const Y=Z.kind==="ring"?"disc":/bridge|stairs|terrace/.test(Z.kind)?"bridges":"house";s(ao,In(44,Vs(5,ys.x,ys.z)),.38,0,Y)}}return E(W,!1,P,N),W.length}const F=[],V=[];function O(_,N=!1){const I=Qn().set(_.x,0,_.z).applyMatrix4(r),L=Qn().set(_.dx,0,_.dz).transformDirection(r),P={x:I.x,z:I.z,dx:L.x,dz:L.z,length:_.length};if(!Number.isFinite(Cr(P,l,100)))return;const q=L.x>0?l.max.x:l.min.x,U=L.z>0?l.max.z:l.min.z,B=In(_.length,pa(P,q,U)+60);(_.front<B||!N)&&V.push({path:_,local:P,until:B,previous:N?_.front:0});const G=[];for(const W of e.pieces){if(W.down||!Number.isFinite(Cr(P,W.box)))continue;let Z=1/0;if(ws(W,K=>{const Y=Lo.copy(K.geometry.boundingBox).applyMatrix4(It);Z=In(Z,Cr(P,Y))}),!Number.isFinite(Z))continue;const H=I.clone().addScaledVector(L,Z);H.y=W.box.min.y;const Q={path:_,piece:W,at:Z,record:{point:H,force:1.62,delay:0}};N&&Z<=_.front?G.push(Q):F.push(Q)}E(G,!0)}function E(_,N,I,L){if(!_.length&&!I)return;const P=new Dt;I&&P.set(I,I).expandByScalar(L*1.6+30);for(const{piece:U}of _)U.down=!0;for(const{piece:U,record:B}of _){g(U)&&P.union(U.box);for(const G of v.get(U)??[])G.down||(G.down=!0,_.push({piece:G,record:{point:B.point,force:.4,delay:.14}}))}function q(U,B){const{x:G,z:W}=U.end;G<P.min.x||G>P.max.x||W<P.min.z||W>P.max.z||(U.deck=void 0,b(U),B&&$(U,1/0))}for(const U of c)q(U,!1);for(const U of i)q(U,!0);for(const{piece:U,record:B}of _)t.set(U.key,B),S(U,B,N)}function D(_){u=_,e.cached&&!e.root.matrix.equals(n)&&(n.copy(e.root.matrix),r.copy(n).invert());const N=[];for(let I=F.length-1;I>=0;I--){const L=F[I];!L.piece.down&&L.at>L.path.front||(L.piece.down||(L.piece.down=!0,N.push(L)),F.splice(I,1))}E(N,!1);for(let I=V.length-1;I>=0;I--){const{path:L,local:P,until:q,previous:U}=V[I];if(!(L.front<=U)){for(const B of i)qa(P,B.end.x,B.end.z,0,U-16,L.front)&&(b(B),$(B,1/0));L.front>=q?V.splice(I,1):V[I].previous=L.front}}for(let I=c.length-1;I>=0;I--){const L=c[I],P=_-L.time;P<0||(P>=L.life&&!L.landed&&(b(L),L.landed=!0),$(L,P),P>L.life+.23&&(i.push(L),c[I]=c[c.length-1],c.pop()))}}return{aim:A,strike:j,harvest:T,update:D,stats:()=>({collapsed:d,falling:c.length,rubble:i.length,structures:e.pieces.length}),collide:M,cleave:O,restore:h}}const Pn=(...e)=>new pe(...e),{abs:d0,min:Du,max:Rr,hypot:Br,atan2:Wr,cos:Or,sin:Er,PI:_u}=Math,Qo=Pn(),$a=Pn(),W1=Pn(),Gr=Pn();function H0(e,t={}){return{kind:e,down:!1,wear:0,box:new Dt,ranges:[],...t}}function F0(e,t,o,s,a=null){if(!(!e||o===s)&&(e.ranges.push({attr:t,start:o,end:s,positions:a}),a&&e.kind!=="disc"))for(let n=o;n<s;n++)e.box.expandByPoint(Qo.fromBufferAttribute(a,t.array[n]))}function Y0(e,t){if(e.down!==t){e.down=t;for(const o of e.ranges){const{attr:s,start:a,end:n}=o;t?(o.saved=s.array.slice(a,n),s.itemSize===16?s.array[a+13]=-9e3:s.array.fill(0,a,n)):(s.array.set(o.saved,a),o.saved=null),s.addUpdateRange(a,n-a),s.needsUpdate=!0}}}function Fu(e,t,o){if(t.down||!e.intersectsBox(t.box))return!1;if(t.kind==="trees"||t.kind==="rocks")return!!e.intersectBox(t.box,o);let s=1/0;for(const{attr:a,start:n,end:r,positions:c}of t.ranges){if(!c)continue;const i=a.array;for(let l=n;l<r;l+=3){if(Qo.fromBufferAttribute(c,i[l]),$a.fromBufferAttribute(c,i[l+1]),W1.fromBufferAttribute(c,i[l+2]),!e.intersectTriangle(Qo,$a,W1,!1,Gr))continue;const p=e.origin.distanceToSquared(Gr);p<s&&(s=p,o.copy(Gr))}}return s<1/0}function Wf(e){for(const t of e)Y0(t,!1),t.wear=0}function Mp(e,t,o){const s=t>=48;return e.wear+=s?t>=70||e.r<61?1.2:.71:o==="nine"?.044:.23,e.wear>=1}const Sp=()=>({bridges:0,trees:0,terraces:0,peaks:0,rocks:0,flags:0,ships:0,disc:0,whale:0});function Uu(e,t,o){const s=new Ba,a=Pn(),n=Pn(),r=new Zo,c=2*_u/16;function i(p){e.updateMatrix(),s.copy(p).applyMatrix4(r.copy(e.matrix).invert());let d=1/0;function u(m){if(m<0||m>=d)return;s.at(m,a);const h=Br(a.x,a.y);if(d0(a.z)>6.001||h<60.99||h>136.01)return;const g=(Math.round(Wr(a.y,a.x)/c)+16)%16;t[g].down||(d=m)}if(d0(s.direction.z)>1e-6)for(const m of[-6,6])u((m-s.origin.z)/s.direction.z);const f=s.direction.x**2+s.direction.y**2;if(f>1e-6){const m=s.direction.x*s.origin.x+s.direction.y*s.origin.y;for(const h of[61,136]){const g=m*m-f*(s.origin.x**2+s.origin.y**2-h*h);g>=0&&(u((-m-Math.sqrt(g))/f),u((-m+Math.sqrt(g))/f))}}return d<1/0?s.at(d,Pn()).applyMatrix4(e.matrix):null}function l(p,d,u,f){e.updateMatrix(),a.copy(p).applyMatrix4(r.copy(e.matrix).invert());const m=Rr(0,d0(a.z)-6);if(m>d)return;const h=Wr(a.y,a.x),g=Br(a.x,a.y);for(let x=0;x<t.length;x++){const v=t[x];if(v.down)continue;const y=x*c,k=Rr(0,d0(Wr(Er(h-y),Or(h-y)))-c*.5),w=g*Or(k);if(!(Br(m,g*Er(k),w-Du(136,Rr(61,w)))>d)&&(v.wear+=u==="nine"?.4:1,!(v.wear<1))){Y0(v,!0),f.disc++;for(const z of[75,113])e.localToWorld(n.set(Or(y)*z,Er(y)*z-7,0)),o.burst(n,37,.55,y,"disc")}}}return{aim:i,strike:l,reset(){Wf(t)}}}const Iu=new Dt(Pn(-520,0,-170),Pn(433,190,170));function Ap(e,t){const o=t.origin,s=t.direction;if(d0(o.z)>180&&s.z*o.z>=0)return null;const a=Iu;if(!a.containsPoint(o)&&!t.intersectBox(a,Qo))return null;const n=a.containsPoint(o)?0:o.distanceTo(Qo);let r=n;for(let c=n;c<n+1050&&(t.at(c,Qo),!(!a.containsPoint(Qo)&&c>n));c+=8){if(Qo.y>0&&e.height(Qo.x,Qo.z)>=Qo.y){let i=c,l=r;for(let p=0;p<7;p++){const d=(l+i)/2;t.at(d,$a),e.height($a.x,$a.z)>=$a.y?i=d:l=d}return t.at(i,Pn())}r=c}return null}function qu(e,t,o){return{kind:e,parts:[{bin:{mesh:t},first:o,end:o+1}]}}function Of(e,t,o,s){const a=new ds(t.geometry,t.material,1);return a.setMatrixAt(0,o),{...qu(e,a,0),visible:s}}function Lu(e,t,o,s){const{index:a,attributes:n}=t.geometry,r=H0(e);F0(r,a,o,s);const c=a.array.slice(o,s);let i=1/0,l=0;for(const d of c)i=Math.min(i,d),l=Math.max(l,d);const p=new He;for(const[d,u]of Object.entries(n)){const f=u.itemSize;p.setAttribute(d,new Zt(u.array.subarray(i*f,(l+1)*f),f,u.normalized))}for(let d=0;d<c.length;d++)c[d]-=i;return p.setIndex(new Zt(c,1)),Of(e,{geometry:p,material:t.material},new Zo,d=>Y0(r,!d))}const{sin:Le,cos:Tt,floor:$n,max:qt,min:rn,abs:To,PI:Xc}=Math,U0=2*Xc,Po=-1960,at=(e=0,t=0,o=0)=>new pe(e,t,o),La=(e,t,o)=>e+(t-e)*o;function Q0(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}const Ji=[[-484,679,113,106,49,-.49],[-406,633,81,91,50,-.12],[-308,465,55,73,32,.38],[-277,686,109,112,48,-.22],[-194,680,128,52,52,.54],[-167,575,92,79,44,.37],[-112,674,86,74,46,-.24],[-121,481,57,68,38,-.37],[96,682,194,49,58,-.35],[146,643,157,58,52,.41],[82,511,92,41,39,.26],[122,532,74,47,38,-.41],[175,551,130,37,54,-.53],[224,529,61,51,40,.45],[247,672,88,95,46,-.46],[347,482,38,83,37,-.28],[452,652,92,110,58,.55],[523,587,62,66,41,-.28]],wt=3,ts=Po-612,os=-777,De=409,nn=129;let Ef;function Gf(){const e=Q0(314159),t=new Float32Array(De*nn).fill(-8);function o(a,n,r,c,i,l,p){const d=(a+Po-ts)/wt,u=(-n-os)/wt,f=2*c/wt,m=2*i/wt,h=e()*U0;for(let g=qt(0,$n(u-m));g<=rn(nn-1,u+m);g++){const x=g*wt+os;for(let v=qt(0,$n(d-f));v<=rn(De-1,d+f);v++){const y=v*wt+ts-Po;if(To(y)<35)continue;const k=(x+n)/i,w=(y-a)/c-l*k,z=w*w+k*k;if(z>3.4)continue;const C=Math.atan2(w,k),M=.089*Le(7*C+h)+.054*Le(13*C+3*h)+.045*Tt(.42*y+.23*x),A=.067*Le(.1*y+.052*x+h)+.057*Tt(.087*x-.061*y+h),b=Math.sqrt(z)*(1+M+A),$=1.84+2.56*rn(1,r/143)+.73*Le(h),S=1-.143*b-.86*b**$-.12*w*Le(h),T=(1-b*.65)*.55,j=qt(S,T),F=.031*Le(y*.31+h)*Tt(.25*x)+.044*Le(.15*y-.097*x+h)-.054*To(Le(.195*y+.13*x+h)),V=r*(j+F*(p?1:.7)),O=rn(To(y)-35,-x-400,774+x,609-To(y)),E=g*De+v;t[E]=qt(t[E],rn(V,O*(4.1+8*F+2.7*M)-6))}}}for(const[a,n,r,c,i,l]of Ji){o(a,n,r,c,i,l,!0);for(let p=0;p<11;p++){const d=(p+e()*.58)*U0/11,u=.65+e()*.63,f=.2+e()*.36;o(a+c*Tt(d)*u,n+i*Le(d)*u,r*(1.09-.51*u+e()*.24),c*f,i*f,l+.39*e(),!1)}}const s=t.slice();for(let a=1;a<nn-1;a++)for(let n=1;n<De-1;n++){const r=a*De+n,c=(t[r+1]+t[r-1]+t[r+De]+t[r-De])*.25,i=(t[r+De+1]+t[r+De-1]+t[r-De+1]+t[r-De-1])*.25;s[r]=t[r]*.38+c*.45+i*.17}return s}function Sn(e,t,o){const s=(e-ts)/wt,a=(t-os)/wt;if(s<0||a<0||s>=De-1||a>=nn-1)return-8;const n=$n(s),r=$n(a),c=r*De+n,i=s-n,l=a-r,p=o??Ef??(Ef=Gf());return i+l<1?p[c]*(1-i-l)+p[c+1]*i+p[c+De]*l:p[c+1+De]*(i+l-1)+p[c+De]*(1-i)+p[c+1]*(1-l)}function Nu(){const t=new Uint8Array(65536),o=new Float32Array(t.length),s=Q0(541);for(let n=8;n<=256;n*=2){const r=Float32Array.from({length:n*n},()=>s()-.5),c=.92*(8/n)**.56;for(let i=0;i<o.length;i++){const l=i%256*n/256,p=$n(i/256)*n/256,d=$n(l),u=(d+1)%n,f=$n(p)*n,m=(f+n)%r.length,h=l-d,g=p-$n(p);o[i]+=c*La(La(r[d+f],r[u+f],h),La(r[d+m],r[u+m],h),g)}}for(let n=0;n<o.length;n++)t[n]=qt(0,rn(255,128+o[n]*238));const a=new xo(t,256,256,lr);return a.magFilter=vo,a.minFilter=qc,a.wrapS=a.wrapT=Xa,a.generateMipmaps=a.needsUpdate=!0,a}function Ga(e,t,o){Go(e);const s=e.onBeforeCompile;e.customProgramCacheKey=()=>"huaxi-paint-"+t,e.onBeforeCompile=function(a,n){s.call(this,a,n),a.fragmentShader=`const float inkStyle = INK_SURFACE;
`+a.fragmentShader.replace("#include <opaque_fragment>",`if(inkStyle>.5){
`+o+`
}
#include <opaque_fragment>`)}}const Vu=`
  vec3 n=normalize(mix(upRock,facet,.17));
  float seam=texture2D(grain,fold*vec2(.009,.0014)+broad*.038).r;
  float side=cliffSide(n);
  float plane=side*.51+shade.x*.36+shade.y*.17+seam*.12-.22;
  float faceLight=smoothstep(.17,.24,plane);
  float sunlit=smoothstep(.48,.53,plane+.16*shade.y);
  float cleft=1.-smoothstep(.25,.34,seam+.11*shade.x);
  float turf=smoothstep(.48,.59,n.y+.27*(broad-.52)+.21*(seam-.5));
  float streak=smoothstep(.62,.70,seam+.21*side);
  float planes=smoothstep(.48,.57,seam+.17*broad);
  vec3 rock=cliffInk(faceLight,sunlit,planes,streak);
  vec3 grove=mix(vec3(.012,.094,.143),vec3(.015,.245,.213),faceLight);
  grove=mix(grove,vec3(.127,.401,.195),sunlit);
  vec3 paint=mix(rock,grove,turf);
  float gilding=smoothstep(.765,.824,side+.18*(broad-.6)+.08*(seam-.5))*smoothstep(.32,.61,shade.y);
  paint=mix(paint,mix(vec3(.96,.865,.64),vec3(.79,.83,.194),turf),gilding*.69);
  float facing=abs(dot(n,normalize(cameraPosition-crag)));
  float edge=1.-smoothstep(.02,.16,facing);
  paint=mix(paint,vec3(.017,.041,.127),max(.47*cleft,.63*edge));
  paint+=vec3(1.02,.81,.41)*edge*gilding;
  float veil=smoothstep(132.,910.,depth);
  #if CEL_SURFACE
  // Keep the engraved planes. Trade the bright blue glaze for slate and a
  // little warm light on the ledges, with just two layers of valley mist.
  vec3 slate=mix(vec3(.027,.044,.052),vec3(.081,.133,.143),faceLight);
  slate=mix(slate,vec3(.197,.23,.214),sunlit);
  slate+=vec3(.062,.05,.033)*streak*faceLight;
  slate=mix(slate,grove*vec3(.87,.58,.57),turf);
  slate*=1.-max(.55*cleft,.62*edge);
  slate+=vec3(.39,.283,.16)*gilding*(.4+.6*planes);
  paint=mix(slate,paint,.12);
  paint=mix(paint,vec3(.216,.34,.345),veil*(.41+.18*valley));
  outgoingLight=mix(paint,vec3(.54,.57,.47),smoothstep(55.,524.,depth)*valley*valley*.44);
  #else
  paint=mix(paint,vec3(.088,.313,.683),veil*(.4+.19*valley));
  float seaAir=smoothstep(55.,524.,depth)*valley*valley;
  outgoingLight=mix(paint,vec3(.43,.685,1.02),seaAir*.44);
  #endif
`,Zf=`
  vec3 n=inverseTransformDirection(normal,viewMatrix);
  float side=dot(n,normalize(vec3(.88,.61,.12)));
  float facing=abs(dot(normal,normalize(vViewPosition)));
  float contour=1.-smoothstep(.035,.19,facing);
  float lit=smoothstep(-.04,.088,side);
  float hot=smoothstep(.64,.76,side);
  vec3 pigment=diffuseColor.rgb;
`,O1=Zf+`
  float crown=smoothstep(.02,.36,pigment.g);
  float wood=step(1.15*pigment.g+.003,pigment.r);
  float light=smoothstep(.34,.44,crown*.62+lit*.49+n.y*.17);
  vec3 needle=mix(vec3(.009,.037,.094),vec3(.012,.158,.134),light);
  needle=mix(needle,vec3(.082,.36,.164),smoothstep(.28,.44,crown)*lit);
  float tips=smoothstep(.74,.87,crown*.7+hot*.42);
  needle=mix(needle,vec3(.78,.81,.183),tips);
  vec3 twig=mix(vec3(.049,.021,.049),vec3(.302,.121,.061),lit);
  vec3 sprite=mix(needle,twig,wood);
  outgoingLight=mix(sprite,vec3(.009,.018,.06),contour*.61);
`,E1=Zf+`
  float gold=step(pigment.b*1.9,pigment.g)*step(.30,pigment.g);
  float stone=step(.24,pigment.b)*step(.34,pigment.g);
  float cinnabar=step(pigment.g*2.04,pigment.r);
  float timber=1.-smoothstep(.12,.35,pigment.r);
  float value=dot(pigment,vec3(.21,.68,.11));
  float shadeBand=smoothstep(.036,.067,value);
  vec3 tile=mix(vec3(.007,.032,.093),vec3(.009,.158,.205),shadeBand);
  tile=mix(tile,vec3(.024,.393,.448),lit*shadeBand);
  tile+=vec3(.145,.218,.202)*hot;
  vec3 red=mix(vec3(.318,.021,.042),vec3(.926,.089,.046),lit);
  red=mix(red,red*vec3(.43,.57,.83),timber);
  vec3 gilded=mix(vec3(.59,.232,.066),vec3(1.24,.67,.149),lit);
  gilded+=vec3(.785,.567,.351)*hot;
  vec3 marble=mix(vec3(.314,.306,.396),vec3(1.12,.997,.793),lit);
  vec3 paint=mix(mix(tile,red,cinnabar),gilded,gold);
  paint=mix(paint,marble,stone);
  paint+=vec3(.46,.297,.119)*hot*contour;
  outgoingLight=mix(paint,vec3(.022,.013,.05),contour*.62*(1.-hot));
`;function G1(e,t){const o=[],s=[],a=[],c=t?1850:1240,i=t?713:211,l=(h,g)=>{let x=0;for(let v=0,y=.009,k=.48;v<6;v++,y*=2.03,k*=.57){const w=Le(h*y+i+Le(g*y*.57))+Tt(g*y+h*y*.47+i*.3);x+=k*(1-To(w)*.73)}return x},p=(h,g)=>Math.exp(-(h*h)/(g*g));for(let h=0;h<=18;h++)for(let g=0;g<=360;g++){const x=2*g/360-1,v=h/18,y=c*x,k=-(t?1390:973)+(v-.5)*(t?480:292)+45*Le(y*.008)+37*Tt(y*.013),w=t?142+62*p(y+309,270)+84*p(y-335,222)+66*p(y+917,351):77+54*p(y+387,135)+22*p(y+43,116)+89*p(y-409,184),z=Le(v*Xc)**.82,C=(w+l(y*1.42,k)*(t?122:103))*z-16;if(o.push(y+Po,C,k),g&&h){const M=g+h*361;s.push(M-360-2,M-1,M-360-1,M-360-1,M-1,M)}}const d=new He;d.setAttribute("position",new Se(o,3)),d.setIndex(s),d.computeVertexNormals();const u=d.attributes.normal;for(let h=0;h<u.count;h++){const g=o[h*3+1],x=qt(0,.8*u.getX(h)+.45*u.getY(h)-.32*u.getZ(h))**3,v=qt(0,1-g/(t?280:170))**2,y=t?.068:0;a.push(.072+y+v*.28+x*.082,.194+y*1.36+v*.32+x*.094,.392+y*1.72+v*.27+x*.079)}d.setAttribute("color",new Se(a,3));const f=new Z0({vertexColors:!0,transparent:!0,depthWrite:!0,fog:!1});Ga(f,t?"distant":"middle",`
    float slope=diffuseColor.r-${t?".14":".072"};
    float facetLight=smoothstep(.018,.04,slope);
    float baseMist=smoothstep(.056,.24,slope);
    vec3 tonal=mix(vec3(.064,.158,.439),vec3(.089,.281,.573),facetLight);
    tonal=mix(tonal,vec3(.367,.637,.986),baseMist);
    outgoingLight=mix(tonal,vec3(.341,.566,.952),${t?".48":".12"});
  `);const m=new lt(d,f);return m.renderOrder=t?-4:-3,m.name=t?"天际远岫":"云间青嶂",e.add(m),h=>{const g=rn(1,qt(0,(h.z+724)/346),qt(0,(951-To(h.x-Po))/360));m.visible=g>0,f.opacity=g*(t?.79:.91)}}function Ru(e,t,o,s){const a=(Ef??(Ef=Gf())).slice(),n=new Float32Array(a.length*3),r=[];for(let f=0;f<nn;f++)for(let m=0;m<De;m++){const h=f*De+m;n[3*h]=ts+m*wt,n[3*h+1]=a[h],n[3*h+2]=os+f*wt,m<De-1&&f<nn-1&&qt(a[h],a[h+1],a[h+De],a[h+De+1])>-6&&r.push(h,h+De,h+1,h+De,h+De+1,h+1)}const c=new He;c.setAttribute("position",new Zt(n,3)),c.setIndex(r),c.computeVertexNormals();const i=new Float32Array(a.length*2);for(let f=0;f<nn;f++)for(let m=0;m<De;m++){const h=m+f*De;if(a[h]<-6)continue;let g=0,x=0;for(let v=-1;v<=1;v++)for(let y=-1;y<=1;y++){if(!y&&!v)continue;let k=0;for(let w=2;w<=16;w*=2){const z=m+w*y,C=f+w*v;if(z<0||z>=De||C<0||C>=nn)break;k=qt(k,(a[C*De+z]-a[h])/(w*wt))}g+=k/(1+k)}for(let v=1;v<60&&m+v<De&&f>=v;v+=v<10?1:3){const y=a[h+v*(1-De)]-a[h]-v*wt*.67;x=qt(x,y/(4+v*.37))}i[2*h]=qt(.17,1-g*.163),i[2*h+1]=1-rn(1,x)}c.setAttribute("exposure",new Zt(i,2));const l=new mo({fog:!1});l.onBeforeCompile=f=>{f.uniforms.grain={value:t};const m=`varying vec2 shade; varying vec3 crag, upRock;
`;f.vertexShader=m+`attribute vec2 exposure;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
crag=position;upRock=normal;shade=exposure;`),f.fragmentShader=m+jf+`uniform sampler2D grain;
`+f.fragmentShader.replace("#include <color_fragment>",`
      vec3 facet=normalize(cross(dFdx(crag),dFdy(crag)));
      vec3 pn=normalize(mix(upRock,facet,.31));
      vec2 fold=vec2(crag.x+crag.z*.73-crag.y*.11,crag.y);
      float broad=texture2D(grain,crag.xz*.005+crag.yy*.002).r;
      float stria=texture2D(grain,fold*vec2(.037,.003)+broad*.091).r;
      float grit=texture2D(grain,fold*vec2(.16,.065)+crag.z*.03).r;
      float flake=texture2D(grain,crag.xz*.065+crag.yy*.039).r;
      float fissure=smoothstep(.27,.46,stria+grit*.19);
      float foliage=smoothstep(.56,.75,pn.y*.82+broad*.29+flake*.27+stria*.15);
      vec3 granite=mix(vec3(.016,.062,.128),vec3(.46,.61,.65),smoothstep(.24,.94,stria*.54+broad*.33+grit*.28));
      vec3 sunny=mix(vec3(.082,.236,.176),vec3(.299,.305,.128),smoothstep(.34,.86,broad*.63+flake*.42));
      vec3 moss=mix(vec3(.014,.073,.071),sunny,smoothstep(.34,.88,flake*.72+grit*.27+broad*.22));
      diffuseColor.rgb=mix(granite,moss,foliage)*(.42+.48*fissure+.15*grit);
    `).replace("#include <opaque_fragment>",`
      float depth=length(cameraPosition-crag);
      float valley=1.-smoothstep(5.,127.,crag.y);
      float direct=max(dot(pn,normalize(vec3(.88,.61,-.93))),0.);
      float scratched=smoothstep(.35,.75,.62*grit+.71*stria-.13*flake);
      float rim=pow(max(0.,dot(pn,normalize(vec3(.86,.41,-.29)))),5.);
      vec3 bounce=mix(vec3(.007,.034,.068),vec3(.007,.025,.023),foliage);
      outgoingLight=(outgoingLight*(.40+.50*shade.y)+bounce)*(.36+.65*shade.x);
      outgoingLight+=vec3(1.23,.89,.52)*rim*(.32+.67*scratched)*shade.y*fissure;
      outgoingLight+=vec3(.42,.38,.24)*direct*shade.y*scratched;
      float air=smoothstep(75.,835.,depth);
      outgoingLight=mix(outgoingLight,vec3(.074,.226,.471),air*(.47+.1*valley));
      outgoingLight=mix(outgoingLight,vec3(.29,.49,.73),valley*valley*smoothstep(95.,590.,depth)*.38);
      outgoingLight=mix(vec3(.032,.123,.135)+.23*outgoingLight,outgoingLight,smoothstep(0.,18.,crag.y));
      #include <opaque_fragment>
    `)},Ga(l,"granite",Vu),rr(l);const p=new lt(c,l);p.name="海上叠翠",e.add(p);const d=(f,m)=>Sn(f,m,a);function u(f){const m=f?qt(0,$n((f.left-ts)/wt)):0,h=f?rn(De-1,Math.ceil((f.right-ts)/wt)):De-1,g=f?qt(0,$n((f.top-os)/wt)):0,x=f?rn(nn-1,Math.ceil((f.bottom-os)/wt)):nn-1;let v=!1;for(let y=g;y<=x;y++)for(let k=m;k<=h;k++){const w=y*De+k,z=ts+k*wt,C=os+y*wt,M=o.ground(z,C),A=Math.fround(s?s.sample(z,C,M):M);A!==a[w]&&(a[w]=n[w*3+1]=A,v=!0)}v&&(c.attributes.position.needsUpdate=!0,c.computeVertexNormals(),c.computeBoundingSphere())}return{height:d,refresh:u}}function er(){const e=[],t=[],o=[],s=new Map;function a(l,p,d=1){s.has(p)||s.set(p,new Pe(p));const u=s.get(p);return t.push(u.r*d,u.g*d,u.b*d),e.push(l.x,l.y,l.z),e.length/3-1}function n(l,p,d,u){o.push(l,p,u,p,d,u)}function r(l,p,d,u,f=d,m=6){const h=p.clone().sub(l).normalize(),g=at(0,1,To(h.y)>.92?1:0).cross(h).normalize(),x=h.clone().cross(g),v=e.length/3;for(let y=0;y<m;y++){const k=y*U0/m,w=g.clone().multiplyScalar(Tt(k)).addScaledVector(x,Le(k)),z=a(l.clone().addScaledVector(w,d),u);a(p.clone().addScaledVector(w,f),u);const C=v+2*((y+1)%m);n(z,C,C+1,z+1),y>0&&y<m-1&&o.push(v,C,z,v+1,z+1,C+1)}}function c(l,p,d,u,f,m,h){const g=e.length/3;for(const x of[-1,1])for(const v of[-1,1])for(const y of[-1,1])a(at(l+y*u*.5,p+v*f*.5,d+x*m*.5),h);for(const[x,v,y,k]of[[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])n(g+x,g+v,g+y,g+k)}function i(l,p,d=new mo({vertexColors:!0,side:Ee})){const u=new He;u.setAttribute("position",new Se(e,3)),u.setAttribute("color",new Se(t,3)),u.setIndex(o),u.computeVertexNormals();const f=new lt(u,d);return f.name=p,l.add(f),f}return{vert:a,quad:n,ids:o,beam:r,box:c,finish:i,count:()=>e.length/3}}function Bu(e,t){const o=Q0(901);let{vert:s,beam:a,ids:n,finish:r}=er();const c=[];let i=0;function l(h,g,x){const v=x?10:6,y=s(h.clone().add(at(0,.38*g,0)),11713389,1+o()),k=s(h.clone().add(at(0,-.16*g,0)),1257255);for(let w=0;w<v;w++){const z=w*U0/v,C=g*(.67+.59*o()),M=s(h.clone().add(at(Tt(z)*C,g*(o()-.4)*(x?.42:.23),Le(z)*C*.81)),3760699,.57+o()),A=k+1+(w+1)%v;n.push(y,A,M,k,M,A)}}function p(h,g,x,v,y=!1){const k=(y?t:Sn)(h,g);if(!y&&k<22)return;y||c.push({start:n.length,anchor:at(h,k,g)}),i++;const w=M=>at(h+x*(v*M+.073*Le(M*8)),k+x*M,g+x*.093*Le(M*6)),z=y?9:3;for(let M=0;M<z;M++)a(w((M-.04)/z),w((M+1)/z),x*(.059-M/z*.046),5456953,x*(.059-(M+1)/z*.046),y?8:4);const C=y?12:4;for(let M=0;M<C;M++){const A=M/C,b=2.4*M+.31,$=w(.31+A*.63),S=x*(.32+o()*.29)*(1-.5*A),T=$.clone().add(at(Tt(b)*S*.68,.092*x,Le(b)*S*.7)),j=T.clone().add(at(Tt(b)*S*.43,.115*x,Le(b)*S*.42));if(y&&a($,T,x*.036,5519666,x*.022),a(y?T:$,j,x*.022,6638388,x*.009,4),l(j,.26*x,y),y)for(let F=0;F<16;F++){const V=F*2.4,O=x*(.09+.23*o()),E=j.clone().add(at(Tt(V)*O,x*(o()-.37)*.17,Le(V)*O*.77));F%3===0&&a(T,E,.11,6834736,.04,4),l(E,x*(.063+.104*o()),!0)}}}for(const[h,g,,x,v]of Ji)for(let y=0;y<15;y++)p(Po+h+(o()-.5)*x*2,-g+(o()-.5)*v*2,4+8*o(),o()*.65-.27);for(const[h,g,,x,v]of Ji)for(let y=0;y<28;y++){const k=Po+h+(o()-.5)*2.48*x,w=-g+(o()-.5)*2.4*v,z=Sn(k,w);if(!(z<14||To(Sn(k+2,w)-z)+To(Sn(k,w+2)-z)>6))for(let C=0;C<11;C++){const M=k+15*(o()-.5),A=w+14*(o()-.5),b=Sn(M,A);if(To(b-z)>8)continue;const $=2.4+3.15*o();c.push({start:n.length,anchor:at(M,b,A)}),l(at(M,b+$*.19,A),$,!1)}}const d=r(e,"崖松"),u=c.map(({start:h,anchor:g},x)=>{var y;const v=Lu("tree",d,h,((y=c[x+1])==null?void 0:y.start)??n.length);return v.anchor=g,v});d.material.emissive.setRGB(.008,.022,.015),d.material.fog=!1,d.material.onBeforeCompile=h=>{const g=`varying vec3 shorePoint;
`;h.vertexShader=g+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shorePoint=position;`),h.fragmentShader=g+h.fragmentShader.replace("#include <opaque_fragment>",`
      float depth=length(cameraPosition-shorePoint);
      float valley=1.-smoothstep(5.,127.,shorePoint.y);
      float air=smoothstep(75.,835.,depth);
      outgoingLight=mix(outgoingLight,vec3(.074,.226,.471),air*(.47+.1*valley));
      outgoingLight=mix(outgoingLight,vec3(.29,.49,.73),valley*valley*smoothstep(95.,590.,depth)*.38);
      #include <opaque_fragment>
    `)},Ga(d.material,"cliff-pines",O1+`
    outgoingLight=mix(outgoingLight,vec3(.088,.313,.683),air*(.4+.19*valley));
    outgoingLight=mix(outgoingLight,vec3(.43,.685,1.02),valley*valley*smoothstep(55.,524.,depth)*.44);
  `);const f=[];function m(h,g,x,v){({vert:s,beam:a,ids:n,finish:r}=er());const y=t(h,g);p(h,g,x,v,!0);const k=r(e,"迎客松");u.push(Of("tree",k,k.matrix,w=>{k.visible=w})),Ga(k.material,"near-pine",O1),k.castShadow=!0,f.push(()=>{k.position.y=t(h,g)-y})}return m(-1876,-212,15,.47),m(-1903,-218,10,-.45),m(-1880,-220,9,.13),{pieces:u,reseatPines(){for(const h of f)h()},count:i}}function Wu(e,t){const a=new jo;a.name="听瀑钟亭";const n=-.44;function r(){let A=t(-1890,-210);for(const b of[-5,5])for(const $ of[-5,5])A=qt(A,t(-1890+b*Tt(n)+$*Le(n),-210+$*Tt(n)-b*Le(n)));a.position.set(-1890,A+1.1,-210)}r(),a.rotation.y=n,e.add(a);const{vert:c,beam:i,quad:l,box:p,finish:d,count:u}=er(),f=[];function m(A){var b;f.push({first:((b=f.at(-1))==null?void 0:b.end)??0,end:u(),kind:A})}const h=dt.cinnabar,g=dt.gold,x=dt.roof,v=dt.stone,y=dt.jade,k=dt.umber;for(let A=-1;A<=1;A++)for(let b=-1;b<=1;b++){for(let $=0;$<3;$++)p(A*3.8,-.4-($+.5)*10/3,b*3.8,3.8,10/3,3.8,11381144),m("stone");p(A*4,-.25,b*4,4,.5,4,v),m("stone")}for(let A=0;A<18;A++){const b=6.31+A*.61,$=t(-1890+b*Le(n),-210+b*Tt(n))-a.position.y,S=La(-.11*(A+1),$+.12,rn(1,(A+1)/17));p(0,S-2.1,b,4.6,4.2,.622,A%2?v:13750718),m("stair")}for(let A=0;A<4;A++){let S=function(T,j,F,V,O,E,D=O,R=10){i($(T,F,j),$(T,V,j),O,E,D,R)};const b=A*Xc/2,$=(T,j,F)=>at(T*Tt(b)+F*Le(b),j,F*Tt(b)-T*Le(b));S(4,4,0,7.3,.34,h,.29,12),S(4,4,0,.49,.53,v);for(const T of[.5,.77,5.89,6.36,7])S(4,4,T,T+.13,.39,g);S(4,4,6.45,7.28,.43,h,.79,8),m("post");for(const T of[6.3,6.55,7.1,9.4,9.62]){const j=T>8?2.58:4;i($(-j-.77,T,j),$(j+.77,T,j),T===6.55||T===9.62?.105:.205,T===6.55||T===9.62?g:k),m("beam")}S(2.58,2.58,7.8,10.5,.27,h),m("post");for(let T=-2;T<=2;T++)if(!(A===0&&T===0)){if(S(T*2.64,5.33,0,1.23,.11,h),S(T*2.64,5.33,1.23,1.45,.19,g,.09),T<2&&(A!==0||T!==-1))for(const j of[.38,1.07])i($(T*2.64,j,5.33),$((T+1)*2.64,j,5.33),.075,h);m("rail")}for(const T of[!1,!0]){const j=(E,D)=>{const R=T?La(.035,5.55,D):La(2.37,7.29,D),_=(T?10.18:7.35)+(T?3.74:2.25)*(1-D)**2.15+(T?1.48:1.68)*E**4*D**2.1+.29*D**5;return $(E*R,_,R)};for(let E=0;E<36;E+=6){for(let D=E;D<=E+6;D++)for(let R=0;R<=9;R++){const _=R/9,N=c(j(2*D/36-1,_),R===9?y:x,.67+.27*(D%2)+.32*_);D>E&&R&&l(N-9-2,N-1,N,N-9-1)}for(let D=E===0?0:E+2;D<=E+6;D+=2){const R=2*D/36-1;for(let _=1;_<=9;_++)i(j(R,(_-1)/9),j(R,_/9),D===36?.124:.048,D===36?g:3639699,void 0,4)}m("tile");for(let D=E+1;D<=E+6;D++){const R=2*D/36-1,_=j(R-2/36,1),N=j(R,1);i(_,N,.164,h),_.y+=.14,N.y+=.14,i(_,N,.072,g)}m("eave")}const O=j(1,1);i(O,O.clone().add($(.55,.97,.55)),.197,g,.018),i(O,O.clone().add(at(0,-1,0)),.038,g),i(O.clone().add(at(0,-1,0)),O.clone().add(at(0,-1.61,0)),.14,h,.039),m("eave")}}for(const[A,b,$,S,T]of[[13.7,.53,.19,.64,g],[14.31,.24,.46,.32,x],[14.63,.46,.22,.51,g],[15.12,.22,.013,.91,g]])i(at(0,A,0),at(0,A+S,0),b,T,$,12);m("finial"),p(0,6.66,0,8.15,.41,.54,k),m("beam");const w=d(a,"飞檐与回廊");w.castShadow=!0,Ga(w.material,"pavilion",E1);const z=er(),C=[[0,.09,g],[-1.07,.09,g],[-1.16,.79,g],[-1.4,1.02,4415559],[-1.53,1.07,g],[-1.68,1.06,3365453],[-3.4,1.23,4810828],[-3.56,1.27,g],[-3.78,1.31,3365453],[-3.99,1.52,g],[-4.14,1.53,13930561]];for(let A=1;A<C.length;A++){const[b,$,S]=C[A-1],[T,j]=C[A];z.beam(at(0,b,0),at(0,T,0),$,S,j,24)}for(let A=0;A<16;A++){const b=U0*A/16;for(let $=0;$<3;$++){const S=1.08+.045*$,T=-2-$*.48;z.beam(at(Tt(b)*S,T,Le(b)*S),at(Tt(b)*(S+.12),T,Le(b)*(S+.12)),.098,g,.058)}}const M=z.finish(a,"潮音钟",new G0({vertexColors:!0,metalness:.44,roughness:.38}));return Ga(M.material,"bell",E1+`
    float patina=step(pigment.r,pigment.g);
    vec3 bronze=mix(vec3(.015,.078,.126),vec3(.078,.305,.226),lit);
    bronze+=vec3(.582,.527,.164)*hot;
    outgoingLight=mix(outgoingLight,bronze*(1.-.48*contour),patina);
  `),M.position.y=6.49,fu(a,w,M,f,t,r,Q0)}function Ou(e,t,o,s){const a=[],n=[],r=[],c=[],i=[[74,-498,77,4.1,44,38,-3.8],[81,-495,76,7.1,47,39,1.2],[86,-494,76,2.1,39,37,4.5],[73,-460,49,5.5,-2,29,-6.4],[81,-459,49,9,-2,31,5.4],[89,-458,40,2.3,-2,32,4.2],[169,-497,94,5.7,-3,36,-9],[175,-499,95,3.6,-3,38,4],[178,-500,94,1.7,-3,39,8.8],[-166,-529,55,4.1,10,24,2.4]];for(const[m,h,g,x,v,y,k]of i){const C=a.length/3;for(let A=0;A<=12;A++){const b=A/12,$=Le(b*13+m)*.14+Le(b*32+h)*.06;for(let S=0;S<=28;S++){const T=S/28,j=T*T,F=Po+m+k*T+(b-.5)*x*(.91+.65*j)+$*T*x,V=g-(g-v)*j+Le(b*11+h)*.41,O=h-4+T*(y+4)+$*1.5+Le(b*17+h)*T*1.6;a.push(F,V,O),n.push(b,T),c.push(m*.031);const E=C+A*29+S;A&&S&&r.push(E-28-2,E-1,E,E-28-2,E,E-28-1)}}const M=Po+m+k;s.push([M,v+4,h+y,11+x,6+x*.64],[M+4,v+10,h+y+2,15,8])}const l=new He;l.setAttribute("position",new Se(a,3)),l.setAttribute("phase",new Se(c,1)),l.setAttribute("uv",new Se(n,2)),l.setIndex(r);const p=new Kt({uniforms:{grain:{value:t},clock:o},side:Ee,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float phase;
      uniform float clock;
      varying vec3 flow;
      void main(){
        flow=vec3(uv,phase);
        vec3 p=position;
        p.x+=sin(uv.y*16.-clock*5.+phase+uv.x*3.)*.37*uv.y;
        p.z+=sin(uv.y*24.-clock*6.+phase)*.48*uv.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      const float inkStyle = INK_SURFACE;
      varying vec3 flow;
      uniform sampler2D grain;
      uniform float clock;
      void main(){
        float current=flow.y-clock*(.22+.038*cos(flow.z));
        float ripple=texture2D(grain,vec2(flow.x*.46+flow.z,current*.79)).r;
        float veil=texture2D(grain,vec2(flow.x*1.57+ripple*.083,current*1.19+flow.z)).r;
        float strands=texture2D(grain,vec2(flow.x*.91+flow.z,flow.y*.13)).r;
        float foam=smoothstep(.28,.86,ripple*.39+veil*.36+strands*.49);
        float a=smoothstep(.0,.21,min(flow.x,1.-flow.x)+.21*(ripple-.5));
        a*=smoothstep(.0,.09,flow.y)*(1.-smoothstep(.68,1.,flow.y));
        vec3 tint=mix(vec3(.072,.35,.66),vec3(1.55,1.89,2.22),foam);
        tint+=vec3(.21,.17,.12)*pow(max(0.,flow.x),3.);
        gl_FragColor=vec4(tint,a*(.34+.67*foam));
        if(inkStyle>.5){
          // Narrow white streamers travel with the flow; leave the lee side
          // turquoise even where multiple sheets overlap.
          float u=flow.x+.061*(ripple-.5);
          float border=min(u,1.-u);
          float stripe=sin(15.*u+flow.z+1.8*ripple);
          float wisp=smoothstep(.32,.57,stripe+.57*(ripple-.49));
          float crest=smoothstep(.53,.63,ripple+.24*(veil-.5)+.09*stripe);
          float trim=1.-smoothstep(.026,.116,border);
          vec3 ribbon=mix(vec3(.047,.449,.92),vec3(.36,1.02,1.45),wisp);
          ribbon=mix(ribbon,vec3(1.58,2.09,2.22),max(crest,trim));
          float life=smoothstep(.008,.094,flow.y)*(1.-smoothstep(.76,1.,flow.y));
          gl_FragColor=vec4(ribbon,life*smoothstep(-.016,.061,border)*(.85+.15*crest));
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});p.forceSinglePass=!0;const d=new lt(l,Go(p));d.name="白练悬空",e.add(d);const u=r.length/i.length,f=i.map(([m,h],g)=>{const x=H0("waterfall");F0(x,l.index,g*u,(g+1)*u);const v=Po+m,y=Sn(v,h-4);return k=>Y0(x,k(v,h-4)<y-1)});return{count:i.length,refresh:m=>f.forEach(h=>h(m))}}function Eu(e,t,o,s,a){const n=Q0(385),r=[[-450,-608,38,181,9],[-255,-592,42,120,-11],[-110,-566,28,98,-7],[96,-588,105,99,-17],[173,-581,81,126,12],[293,-574,62,123,-11],[410,-495,44,121,13],[68,-424,26,61,-9],[-168,-421,25,87,6],[-128,-742,99,228,11],[214,-712,118,126,-6]];for(const[f,m,h,g,x]of r)for(let v=0;v<10;v++){const y=(v+n())/5-1,k=n()**2;s.push([Po+f+y*g,h+y*x+5*Le(6*y+f)+n()*7,m+n()*53,26+k*30+g*.083,8+k*14+n()*6])}const c=new He,i=[],l=[],p=[];for(const[f,m,h,g,x]of s){const v=i.length/3;for(const y of[-1,1])for(const k of[-1,1])i.push(f,m,h),l.push(k,y,g,x);p.push(v,v+1,v+3,v,v+3,v+2)}c.setIndex(p),c.setAttribute("position",new Se(i,3)),c.setAttribute("billow",new Se(l,4));const d=new Kt({uniforms:{grain:{value:t},clock:o,impulse:a},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 billow;
      uniform float clock;
      uniform vec4 impulse;
      varying vec4 mist;
      varying vec2 seed;
      void main(){
        seed=position.xz*.036;
        vec3 center=position+vec3(11.*sin(seed.y+.091*clock),2.*sin(clock*.26+seed.x),0.);
        float scatter=max(0.,impulse.w-distance(center,impulse.xyz));
        center.y+=scatter*.37;
        vec4 p=modelViewMatrix*vec4(center,1.);
        p.xy+=billow.xy*billow.zw;
        mist=vec4(billow.xy,smoothstep(3.,84.,-p.z)/(1.+.09*scatter),billow.z);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      const float inkStyle = INK_SURFACE;
      varying vec4 mist;
      varying vec2 seed;
      uniform float clock;
      uniform sampler2D grain;
      void main(){
        vec2 st=mist.xy*vec2(.31,.138)+seed;
        float field=texture2D(grain,st-vec2(.009,.006)*clock).r;
        float fine=texture2D(grain,st*2.64+vec2(.01,-.017)*clock).r;
        float d=1.-dot(mist.xy,mist.xy)+(field-.57)*.86+(fine-.5)*.32;
        float a=smoothstep(.19,1.08,d)*smoothstep(0.,.31,1.-max(abs(mist.x),abs(mist.y)));
        float light=smoothstep(-.33,.82,mist.y+.38*mist.x+field*.34+fine*.21-.23);
        vec3 color=mix(vec3(.211,.376,.645),vec3(1.29,1.38,1.53),light);
        gl_FragColor=vec4(color,a*mist.z*(mist.w<30. ? .38 : .43));
        if(inkStyle>.5){
          float body=1.-dot(mist.xy,mist.xy)+(field-.54)*.62+(fine-.5)*.1;
          float sunward=mist.y+.33*mist.x+.49*(field-.52);
          vec3 vapor=mix(vec3(.259,.421,.871),vec3(.663,.897,1.33),smoothstep(-.29,-.07,sunward));
          vapor=mix(vapor,vec3(1.49,1.54,1.61),smoothstep(.19,.32,sunward));
          float weight=smoothstep(.18,.71,body)*smoothstep(.0,.28,1.-max(abs(mist.x),abs(mist.y)));
          gl_FragColor=vec4(vapor,weight*mist.z*(mist.w<30. ? .195 : .323));
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new lt(c,Go(d));u.name="半山行云",u.renderOrder=1,e.add(u)}function Gu(e,t,o=()=>.5,s){const a=new jo;a.name="听瀑群峰",e.add(a);const n=Nu(),r={value:0},c={value:new Te(0,0,0,0)},i=[],l=G1(a,!0),p=G1(a,!1),d=Vf(Sn,o),u=Ru(a,n,d,s),{count:f,reseatPines:m,pieces:h}=Bu(a,t),g=Pu(a,h,u.height,void 0,Sn),x=Wu(a,t),v=Ou(a,n,r,i);Eu(a,n,r,i,c);const y=new Set;function k(w){u.refresh(w),v.refresh(u.height)}return{height:u.height,carve(w,z){z&&(z.right<ts||z.left>ts+De*wt||z.bottom<os||z.top>os+nn*wt)||(k(z),y.has(w)||(y.add(w),g.cleave(w)))},aim(w){const z=x.aim(w);return g.aim(w,z?z.distanceTo(w.origin):void 0)??z},collide:x.collide,harvest(w,z,C){g.harvest(w,z,C),x.harvest(w,z,C)},get pavilionDown(){return x.down},update(w,z,C,M,A,b){a.visible=Math.abs(C.x-Po)<1950&&To(C.z+510)<1720,l(C),p(C),r.value=z,c.value.w=qt(0,c.value.w-w*38),x.update(w),g.update(z)},strike(w,z,C,M){if(To(w.x-Po)>650+z||To(w.z+500)>320+z)return!1;if(c.value.set(w.x,w.y,w.z,z*1.75),w.z<-390+z*1.5){const A=d.strike(w,z,C,M,r.value,{});A&&k(A)}return g.strike(w,z,C,M),m(),x.strike(w,z,C,M)},reset(){d.reset(),y.clear(),k(),g.reset(),m(),x.reset(),c.value.w=r.value=0},stats(){return{peaks:Ji.length,waterfalls:v.count,pines:f,pinesDown:g.stats().collapsed,...x.stats()}}}}const{sin:Ae,cos:et,PI:cn,abs:Sa,min:vr,max:xr,floor:Oo}=Math,pt=(e,t,o)=>new pe(e,t,o),yr=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,ea=(e,t)=>Lt+e*(5.09+xr(0,e*(tn(t)-Lt)));function Zu(){if(typeof document>"u")return new Lc;const e=document.createElement("canvas");e.width=e.height=1024;const t=e.getContext("2d"),o=yr(9052);for(let a=0;a<4;a++){let c=function(l,p,d,u){t.save(),t.translate(l,p),t.rotate(d),t.scale(u,u*(.7+o()*.5));const f=Oo(146+109*o());t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(.16,-.22,.48,-.23,1,.05),t.bezierCurveTo(.57,.05,.43,.36,0,0),t.fillStyle=a===3?"#233711":"rgb("+f+","+f+","+f*.83+")",t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(.45,-.06,1,.05),t.bezierCurveTo(.57,.05,.43,.36,0,0),t.fillStyle="rgba(31,48,30,.24)",t.fill(),t.lineWidth=.014,t.strokeStyle="rgba(255,241,183,.55)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(.45,-.06,.86,.039),t.stroke(),t.restore()};t.save(),t.translate(512*(a%2),a<2?512:0),t.beginPath(),t.rect(2,2,508,508),t.clip();const n=a<2,r=(l,p,d,u,f)=>{t.strokeStyle="#675539",t.lineWidth=f,t.beginPath(),t.moveTo(l,p),t.lineTo(d,u),t.stroke()};if(a===1){t.strokeStyle="#cdd081",t.lineWidth=8,t.beginPath(),t.moveTo(256,509),t.quadraticCurveTo(280,254,256,23),t.stroke();for(let l=0;l<19;l++){const p=l/19,d=(.56+.53*Ae(p*4.12))*(1-p*.62)*226;for(const u of[-1,1]){t.save(),t.translate(256+12*Ae(p*cn),446-387*p+u*4),t.scale(u*d/196,.95-p*.5),t.rotate(-.12-.68*p),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(38,-15,121,-23,195,-11);for(let f=10;f>=0;f--){const m=f*17;t.lineTo(m+9,-6+16*Ae(m*.017)),t.lineTo(m+11,-2+16*Ae(m*.017))}t.closePath(),t.fillStyle=l%3===0?"#d3d2a3":"#fbf4d2",t.fill(),r(0,0,174,-11,1.9),t.restore()}}t.restore();continue}r(256,509,252,75,n?5:8);const i=n?22:6;for(let l=0;l<i;l++){const p=l%2?1:-1,d=l/i,u=256+p*(112+o()*83)*(1-d*d*.93),f=390-d*319+(o()-.5)*58;r(254,470-d*365,u,f,3);for(let m=0;m<(n?13:4);m++){const h=o(),g=p*(.65+o()*1.77)-cn/2,x=254+(u-254)*h,v=(470-d*365)*(1-h)+f*h;if(c(x,v,g,(n?27:75)*(.87+o()*.69)),a===3&&m%2===0){t.fillStyle="#fffeea";for(let y=0;y<5;y++){const k=y*cn*.4;t.beginPath(),t.ellipse(x+et(k)*21,v+Ae(k)*21,20,8,k,0,2*cn),t.fill()}t.fillStyle="#ffb627",t.beginPath(),t.arc(x,v,6,0,cn*2),t.fill()}}}t.restore()}const s=new pr(e);return s.anisotropy=2,s}function Xu(){const t=new Uint8Array(262144),o=yr(3364),s=Float32Array.from({length:256*256},o);function a(r,c,i){const l=Oo(r),p=Oo(c),d=i-1,u=r-l,f=c-p,m=h=>s[(h&d)*256+(l&d)]*(1-u)+s[(h&d)*256+(l+1&d)]*u;return m(p)*(1-f)+m(p+1)*f}for(let r=0;r<256;r++)for(let c=0;c<256;c++){let i=0;for(let p=4;p<=256;p*=2)i+=a(c*p/256,r*p/256,p)*(4/p)**.3;const l=4*(c+256*r);t[l]=vr(255,i*92),t[l+1]=o()*255,t[l+2]=a(c*.25,r*.25,64)*255,t[l+3]=255}const n=new xo(t,256,256);return n.wrapS=n.wrapT=Xa,n.minFilter=qc,n.magFilter=vo,n.generateMipmaps=n.needsUpdate=!0,n}function Ku(e){const t=new mo({vertexColors:!0,side:Ee,alphaTest:.34,map:Zu()});t.customProgramCacheKey=()=>"grove-leaves";const o={value:new pe};t.onBeforeRender=(n,r,c)=>{const i=c.userData.dragonSeat;i?o.value.copy(i).applyMatrix4(c.matrixWorldInverse).negate():o.value.setScalar(0)},t.onBeforeCompile=n=>{n.uniforms.groveTime=e,n.uniforms.groveSeat=o,n.vertexShader=`uniform float groveTime;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float sway = sin(position.z*.62+groveTime*1.7)+.33*sin(position.x*1.9+groveTime*3.8);
      transformed.xz += vec2(.068,.03)*sway*fract(uv.y*2.);
    `),n.fragmentShader=`const float inkStyle = INK_SURFACE; uniform vec3 groveSeat;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
      float length2=dot(groveSeat,groveSeat);
      if(length2>.01){
        float q=clamp(dot(vViewPosition,groveSeat)/length2,0.,1.);
        float radius=mix(2.6,5.7,q);
        float dist=length(vViewPosition-q*groveSeat);
        float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        if(dist<radius*(.84+.25*noise))discard;
      }
      #if NUM_DIR_LIGHTS > 0
        vec3 sunDir=directionalLights[0].direction;
        float scatter=pow(max(.0,dot(-normalize(vViewPosition),sunDir)),5.);
        float transmission=max(.0,-dot(normal,sunDir));
        outgoingLight+=diffuseColor.rgb*vec3(1.,.85,.38)*(.18+.33*transmission+scatter*.9);
      #endif
      if (inkStyle>.5) {
        // Keep the leaf stencil and its shadows. Group hundreds of little
        // changes of value into a few overlapping washes of foliage.
        vec3 tint=diffuseColor.rgb;
        vec3 weights=vec3(.23,.69,.08);
        float dye=dot(tint,weights);
        float sun=dot(reflectedLight.directDiffuse,weights)/max(dye,.015);
        float light=.46*min(sun,1.45)+dye*.76;
        #if NUM_DIR_LIGHTS > 0
          light+=.17*transmission+.27*scatter;
        #endif
        float shade=smoothstep(.19,.29,light);
        float bright=smoothstep(.48,.62,light);
        float edge=smoothstep(.77,.92,light);
        vec3 wash=mix(vec3(.009,.068,.076),vec3(.041,.211,.093),shade);
        wash=mix(wash,vec3(.238,.424,.068),bright);
        wash=mix(wash,vec3(.62,.64,.138),edge);
        wash*=.79+.45*clamp(tint.g,0.,1.);
        // Warm new leaves, flower centres and the ivory petals retain
        // their local colour even where the canopy is in deep shade.
        float warm=smoothstep(.04,.17,tint.r-tint.g);
        float petals=smoothstep(.19,.5,tint.b);
        vec3 accent=tint*(.57+.19*shade+.19*bright);
        outgoingLight=mix(wash,min(accent,vec3(1.12,1.01,.77)),max(warm,petals));
      }
      #include <opaque_fragment>
    `)};const s=new mo({vertexColors:!0}),a=Xu();return s.customProgramCacheKey=()=>"grove-wood",s.onBeforeCompile=n=>{n.uniforms.groveNoise={value:a},n.vertexShader=`varying vec3 groveP; varying vec2 groveUV;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      groveP = position;
      groveUV = uv;
    `),n.fragmentShader=`const float inkStyle = INK_SURFACE; uniform sampler2D groveNoise; varying vec3 groveP; varying vec2 groveUV;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      if (inkStyle<.5) {
      vec2 posUV = groveP.xz + vec2(.53,.86)*groveP.y;
      vec3 fleck=texture2D(groveNoise,posUV*.29).rgb;
      vec3 patchwork=texture2D(groveNoise,posUV*.087+.039*fleck.rb).rgb;
      bool rock = groveUV.y<0.;
      vec2 grainUV = rock ? posUV*.55 : groveUV*vec2(.81,.11) + vec2(.136*fleck.x,.05*patchwork.x);
      vec3 detail=texture2D(groveNoise,grainUV).rgb;
      float furrow=smoothstep(.32,.76,detail.r+.15*(detail.b-.5));
      float up=dot(normal,viewMatrix[1].xyz);
      float lichen=smoothstep(.67,.85,up*.37+fleck.r*.56+patchwork.r*.46+detail.b*.24);
      float sunflecks=smoothstep(.58,.78,patchwork.r*.53+fleck.r*.32+detail.b*.15);
      vec3 moss=mix(vec3(.031,.072,.019),vec3(.26,.31,.052),clamp(fleck.b*.54+.24*up+.55*sunflecks,0.,1.));
      vec3 timber=diffuseColor.rgb*(.32+furrow*1.47);
      diffuseColor.rgb=mix(timber,moss,lichen)*(.56+.69*detail.g+.68*sunflecks);
      float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      totalEmissiveRadiance+=vec3(1.,.63,.23)*(.027+.28*rim*rim)*sunflecks*(.28+furrow);
      vec3 dx=dFdx(-vViewPosition), dz=dFdy(-vViewPosition);
      vec3 s=cross(dz,normal), t=cross(normal,dx);
      float det=dot(dx,s);
      float bump = (furrow+detail.g*.17)*(rock ? .054 : .031);
      normal=normalize(max(abs(det),.0000001)*normal-sign(det)*(dFdx(bump)*s+dFdy(bump)*t));
      }
    `).replace("#include <opaque_fragment>",`
      if (inkStyle>.5) {
        // Sample broad brush shapes from the existing grain mip chain. The
        // real light's irradiance includes moving cast shadows from the leaves.
        vec3 weights=vec3(.23,.69,.08);
        float sun=dot(reflectedLight.directDiffuse,weights)/max(.015,dot(diffuseColor.rgb,weights));
        bool rock=groveUV.y<0.;
        vec2 plane=groveP.xz+groveP.y*vec2(.39,.68);
        float wash=texture2D(groveNoise,plane*.066,2.3).r;
        vec2 stroke=rock?plane*vec2(.14,.27):groveUV*vec2(.43,.048);
        float grain=texture2D(groveNoise,stroke+vec2(.065*wash,.0),1.4).r;
        float up=dot(normal,viewMatrix[1].xyz);
        float face=dot(normal,mat3(viewMatrix)*vec3(.68,.53,.51));
        float value=.56*min(1.65,sun)+.24*face+.24*up+.49*wash+.25*grain;
        float tone=smoothstep(.45,.52,value);
        float sunlit=smoothstep(.83,.93,value);
        float gold=smoothstep(1.27,1.37,value);
        float moss=smoothstep(.69,.775,.35*up+.78*wash+.24*grain);
        vec3 base=rock?vec3(.018,.059,.085):vec3(.022,.039,.061);
        vec3 mid=rock?vec3(.093,.161,.181):vec3(.102,.082,.076);
        vec3 top=rock?vec3(.323,.392,.33):vec3(.312,.188,.104);
        vec3 pigment=mix(mix(base,mid,tone),top,sunlit);
        vec3 velvet=mix(vec3(.015,.108,.076),vec3(.099,.226,.076),tone);
        velvet=mix(velvet,vec3(.312,.424,.085),sunlit);
        pigment=mix(pigment,velvet,moss);
        float glint=smoothstep(.79,.89,1.-max(0.,dot(normal,normalize(vViewPosition))));
        float broken=smoothstep(.51,.62,wash+.22*(grain-.5));
        float ridge=smoothstep(.59,.66,grain)-smoothstep(.67,.74,grain);
        pigment*=.84+.18*tone+.13*ridge;
        pigment=mix(pigment,vec3(.659,.577,.211),.49*gold);
        outgoingLight=pigment+vec3(.342,.278,.082)*glint*broken*(.27+.73*tone);
      }
      #include <opaque_fragment>
    `)},{wood:Go(s),leaves:Go(t)}}function Z1(e,t,o,s){const a=[],n=[],r=[],c=[];let i;return{vert(l,p,d,u,f){return a.push(l.x,l.y,l.z),r.push(p.r*d,p.g*d,p.b*d),n.push(u,f),a.length/3-1},indices:c,begin(){return[a.length,c.length]},end([l,p],d){const u=a.length,f=c.length;if(f===p)return;let m;d.parts.push((h,g)=>{const x=i.geometry,v=x.index,y=x.attributes.position;if(h&&!m)m=v.array.slice(p,f),v.array.fill(l/3,p,f);else if(!h&&m)v.array.set(m,p),m=null;else if(!g)return;if(v.needsUpdate=!0,g){for(let k=l+1;k<u;k+=3)y.array[k]+=g;y.needsUpdate=!0,x.boundingSphere=null}})},finish(){if(!a.length)return;const l=new He;l.setAttribute("position",new Se(a,3)),l.setAttribute("uv",new Se(n,2)),l.setAttribute("color",new Se(r,3)),l.setIndex(c),l.computeVertexNormals(),l.computeBoundingSphere(),i=new lt(l,t),i.name=o,i.castShadow=s,i.receiveShadow=!0,e.add(i),a.length=n.length=r.length=c.length=0}}}const Xf=new Pe(6771267),Kf=new Pe(5263910),ia=[5669692,6526518,7378990,4227656,2714951,7379268].map(e=>new Pe(e)),Hf=new Pe(16775633),X1=[11453776,7577655,12371287,6197829].map(e=>new Pe(e)),Hu=[16755500,15824938,14977052,11255095].map(e=>new Pe(e));function I0(e,t,o,s,a,n,r,c=Xf,i){const l=new e3(o),p=t()*6.28,d=l.getTangent(0),u=pt(0,0,1);Sa(d.z)>.95&&u.set(1,0,0);const f=pt(),m=xr(1,Math.round(s[0]*4));let h=o[0],g=0;for(let x=0;x<=a;x++){const v=x/a,y=l.getPoint(v);g+=y.distanceTo(h),h=y,l.getTangent(v,d),f.crossVectors(d,u).normalize(),u.crossVectors(f,d);const k=v*(s.length-1),w=vr(Oo(k),s.length-2),z=rt.lerp(s[w],s[w+1],k-w);i&&i.push([]);for(let C=0;C<=n;C++){const M=C*2*cn/n+.18*Ae(v*7+p)+v*.43,A=Ae(M*5+p+.26*g)*.084+et(M*8-p+v*5)*.057,b=z*(1+A),$=y.clone().addScaledVector(u,b*et(M)).addScaledVector(f,b*Ae(M));r&&r($),i&&C<n&&i[x].push($);const S=e.vert($,c,.94+A*2.6+.1*Ae(M*3+p),m*C/n,g*.62);if(x>0&&C>0){const T=S-n-1;e.indices.push(T-1,T,S-1,S-1,T,S)}}}return l}function Kc(e,t,o,s,a,n,r,c,i,l){const p=pt(-Ae(o),0,et(o)).multiplyScalar(s*.5),d=pt(et(o)*et(n),Ae(n),Ae(o)*et(n)).multiplyScalar(a),u=r%2*.5+.001,f=Oo(r/2)*.5+.001;let m;for(let h=0;h<=1;h++)for(let g=0;g<=1;g++){const x=t.clone().addScaledVector(p,g*2-1).addScaledVector(d,h);l&&l(x,t),m=e.vert(x,c,i*(.65+.52*h),u+.498*g,f+.498*h)}e.indices.push(m-3,m-2,m-1,m-1,m-2,m)}function Yu(e,t,o,s,a,n,r){const c=pt(-Ae(o),0,et(o)).multiplyScalar(a*.21),i=pt(et(o),0,Ae(o));for(let l=0;l<=3;l++){const p=l/3,d=t.clone().addScaledVector(i,a*p);d.y+=a*p*(s-.99*p);for(const u of[-1,1]){const f=d.clone().addScaledVector(c,u);r(f,t);const m=e.vert(f,n,.48+1.22*p,.75+.247*u,.001+.497*p);l&&u===1&&e.indices.push(m-3,m-2,m-1,m-1,m-2,m)}}}function Qu(e,t,o,s,a,n){const r=yr(30119*a),c=(p,d)=>{const u=pt(-s*(.44+Ae(d)),.42*et(d*1.43)-.21,.83);return o[p].reduce((f,m)=>f.dot(u)>m.dot(u)?f:m)},i=(p,d,u,f,m,h)=>Kc(t,p,d,u*.84,u,h,m,f,1.84,n),l=r()*6.28;for(let p=0;p<4;p++){const d=5+7*p+Oo(r()*2),u=[];for(let f=0;f<7;f++){const m=l+p+f*.29,h=c(d+f,m);u.push(h);const g=cn*.5+s*(.2+r()*.68);if(f===2||f===4){const x=(.76+.82*r())*(p===3?.78:1);for(let v=0;v<6;v++)Yu(t,h,g+v*.69-1.78,.42+r()*.98,x*(.55+.69*r()),X1[Oo(r()*4)],n)}f>0&&f<6&&(i(h,g,.73+r()*.52,ia[f%6],2,.41+r()),r()>.29&&i(h,g,1.02+r()*.53,Hf,3,(f%2?1:-1)*(.58+r()*.63)))}I0(e,r,u,[.025,.068,.076,.048,.058,.042,.013],12,5,n,Kf)}for(let p=0;p<2;p++){const d=c((p?24:10)+Oo(r()*4),.32),u=[d],f=1.88+r()*1.28;for(let m=1;m<=6;m++){const h=m/6,g=d.clone().add(pt(-s*h*f,.67*Ae(h*4.5)+.14*Ae(m*2),h*1.3+.23*et(m)));n(g,d),u.push(g);for(let x=0;x<3;x++){const v=m<3||p===0&&s<0?X1[x]:Hu[Oo(r()*4)];i(g,cn*.5+s*(x*.92-.33),.79+r()*.79,v,2,(x%2?-.72:.23)+r()*.81)}}I0(e,r,u,[.099,.08,.06,.05,.044,.034,.007],12,5,n)}}function bc(e,t,o,s,a,n){const r=ia[Oo(t()*ia.length)],c=a?17:9,i=t()*6.28;for(let l=0;l<c;l++){const p=i+l*2.39996,d=r.clone().lerp(ia[Oo(t()*ia.length)],.46),u=t()*1.48-.6,f=.8+.61*t()+.35*Ae(u)-.24*et(p),m=s*(.64+.42*t());Kc(e,o,p,m*1.14,m,u,0,d,f,n)}}const Ju=[[209,1,5.5,1.46,12,5,.8],[202,-1,3.2,1.35,11,-5,1.7],[192,1,2.8,1.72,11.4,-6,.4],[185,-1,2.65,1.64,15.8,-5,0],[177,1,4.4,1.18,8,7,2.3],[169,-1,4.9,1.13,9.5,-5,1.9],[163,1,2.8,1.48,14,4,.76],[154,-1,3.4,1.2,10,-4,2.1],[147,1,3.1,1.73,17,-4,.13],[139,-1,2.7,1.53,12,5,.93],[130,1,5.6,1.13,8.9,6,2.3],[124,-1,3,1.48,14.5,-6,.7],[116,1,3.6,1.38,11.4,5,2.5],[108,-1,4.5,1.17,9,3,1.8],[101,1,3.3,1.45,11.5,-7,.9],[92,-1,2.9,1.67,16.7,-4,.3],[85,1,3.8,1.29,9.6,3,2],[78,-1,5.9,.91,8,-6,1.1]];function e5(e,t,o,s,a,n,r,c,i,l){const{x:p,y:d,z:u}=a,f=s(tn(u),u),m=xr(8.48,f+8.68-d)+l,h=(M,A)=>{if(A&&A.y<f+6.4){const S=ea(n,M.z)+n*.18;n*(M.x-S)<0&&(M.x=S);return}if(M.y>=f+6.32)return;const b=M.x>Lt?1:-1,$=ea(b,M.z)+b*.11;b*(M.x-$)<0&&(M.y>f+4.6?M.y=f+6.4:M.x=$)},g=(M,A,b)=>pt(p-n*M,d+A,u+b),x=(M,A,b,$,S,T)=>I0(e,o,M,A,b,$,h,S,T),v=(M,A,b,$,S)=>{const T=b===3?Hf:ia[Oo(o()*ia.length)];Kc(t,M,A,$*.95,$,S,b,T,1.35,h)},y=g(.06,m*.49,.07*i),k=g(c*.94,m+2.72,i),w=[],z=x([g(0,-3.4,0),g(.06,.37,0),g(-.53,2.35,-.32),y,g(.54,m*.73,.24*i),g(2.25,m-.68,.27*i),g(.38*c,m+.28,i*.42),g(.6*c,m+.03,.68*i),g(.74*c,m+1.55,.7*i),k,g(1.13*c,m+3.1,1.3*i)],[1.58,1.19,.94,.87,.76,.69,.58,.42,.27,.15,.02].map(M=>M*r),40,18,Xf,w);for(let M=0;M<10;M++){const A=M*.628+o()*.42,b=g(et(A)*(3.4+o()*2.58),0,Ae(A)*(3.1+o()*3.55));h(b);const $=[g(et(A)*.48,3.6+o()*1.74,Ae(A)*.69)];for(let S=1;S<=5;S++){const T=S/5,j=pt(p,d,u).lerp(b,T);j.z+=Ae(T*7+A)*.39,j.x+=Ae(T*6-A)*.29,h(j),j.y=s(j.x,j.z)+[0,1.48,.52,.24,.16,-1.03][S]+.19*Ae(A*7+S),$.push(j)}x($,[.26,.49,.365,.213,.13,.034].map(S=>S*r),12,9)}const C=x([y,g(-1.38,7,-1.28),g(-2.18,m+3,-2.04),g(-1.83,m+6,-1.38),g(-2.9,m+9,-2.41)],[.74*r,.61*r,.47*r,.32,.045],20,12);for(let M=0;M<10;M++){const A=M*2.4+n,b=M<6?C.getPoint(.28+M*.12):z.getPoint(.52+(M-6)*.132),$=3.6+o()*3.54,S=b.clone().add(pt(et(A)*$,1.9+o()*2.2,Ae(A)*$)),T=b.clone().lerp(S,.48).add(pt(Ae(A),.44-o()*1.52,-et(A)));x([b,T,S],[.32,.208,.02],8,7);const j=S.clone().add(pt(Ae(A)*3.6,-1.5,-et(A)*3.6));x([T,T.clone().lerp(j,.74).add(pt(0,.42,0)),j],[.16,.078,.012],5,5),bc(t,o,S,3.35+1.17*o(),!0,h),bc(t,o,j,2.28+1.11*o(),!0,h)}for(let M=0;M<3;M++){const A=[],b=[];for(let $=0;$<=12;$++){const S=z.getPoint(.1+$*.061),T=M*2.094+$*.8;S.x+=et(T)*r*(1-$/13)*.88,S.y+=et(T)*r*($/12)*.49,S.z+=Ae(T)*r*(1-$/17)*.93,A.push(S),b.push(.21*(1.06-$/13))}x(A,b,30,7)}Qu(e,t,w,n,u,h);for(let M=0;M<28;M++){const A=.4+o()*.52,b=z.getPoint(A),$=vr(b.y-f-6.42,1.15+o()*3.1);if($>.8){const j=[b];for(let F=1;F<=5;F++)j.push(b.clone().add(pt(.105*Ae(M+F*2),-$*F*.2,.18*Ae(F*.83+M))));x(j,[.055,.046,.031,.022,.014,.007],7,4,Kf);for(let F=2;F<=5;F++)o()>.45&&v(j[F],o()*6.28,2,.29+o()*.32,-1.42+o()*.82)}const S=r*(.96-A*.72),T=b.clone().add(pt(0,.73*S,.36*S));for(let j=0;j<6;j++)v(T,j*1.05,o()<.12?3:2,.62+o()*.75,.39+o()*.8)}}function K1(e,t,o,s,a){const n=(a?10:14)+o()*13,r=n*(.018+.026*o()),c=o()*4-2,i=o()*4-2,l=p=>s.clone().add(pt(p*c+.56*Ae(p*6),n*p,i*p));I0(e,o,[l(-.15),l(.08),l(.4),l(.73),l(1)],[1.56,1,.78,.46,.08].map(p=>p*r),a?12:6,a?9:6);for(let p=0;p<(a?7:4);p++){const d=.34+p*(a?.095:.17),u=p*2.4+c,f=l(d),m=f.clone().add(pt(et(u)*5,1+o()*3,Ae(u)*5));I0(e,o,[f,f.clone().lerp(m,.66).add(pt(0,-.97,.5)),m],[r*.4,r*.21,.026],a?5:2,a?6:4),bc(t,o,m,3.5+1.8*o(),!1)}}function t5(e,t,o,s){const a=s>2?9:6,n=s>2?15:10,r=s*(.55+t()*.91),c=t()*6.28,i=new Pe(4739666).lerp(new Pe(7825497),t()*.53);for(let l=0;l<=a;l++){const p=l/a,d=Ae((p-.5)*cn);for(let u=0;u<n;u++){const f=2*cn*u/n,m=et((p-.5)*cn)**.59*(1+.11*et(3*f+c)+.065*Ae(7*f+d)+.072*(t()-.5)),h=m*et(f),g=m*Ae(f),x=vr(d,.78+.09*h)+.15*g+.12*h+.11*Ae(g*7+c),v=o.clone().add(pt((h+.17*d)*s,x*r,g*s*1.23)),y=e.vert(v,i,.61+.46*(x+t()*.51),0,-1);if(l){const k=u===n-1?y+1-n:y+1;e.indices.push(y-n,y,k-n,k-n,y,k)}}}}function*o5(e,t){const o=new jo;o.name="青岚 · 古木",e.add(o);const s={value:0},a=Ku(s),n=yr(72958),r=[];let c=!1;function i(h,g,x){const v=Z1(o,a.wood,h+" · 枝石",g),y=Z1(o,a.leaves,h+" · 碧叶",g);function k(w,z,C,M,A){const b=t(z,C),$={type:w,x:z,y:b,z:C,r:M,removed:!1,parts:[]};r.push($);const S=v.begin(),T=y.begin();A(v,y,pt(z,b,C)),v.end(S,$),y.end(T,$)}x(k),v.finish(),y.finish()}for(let h=0;h<4;h++)i("青岚 · "+h,!0,g=>{const x=68+h*40;for(const[v,y,k,w,z,C,M]of Ju){if(v<x||v>=x+40)continue;const A=ea(y,v)+y*k;g("elder",A,v,w,(b,$,S)=>e5(b,$,n,t,S,y,w,z,C,M))}for(const v of[-1,1]){for(let y=0;y<10;y++){const k=x+y*4+n()*3,w=ea(v,k)+v*(8+n()*15);g("tree",w,k,.73,(z,C,M)=>K1(z,C,n,M,!0))}for(let y=0;y<7;y++){const k=x+n()*40,w=1.1+n()**1.8*4.7,z=ea(v,k)+v*(2.1+n()*7+w*1.45);for(let C=0;C<4;C++){const M=C?w*(.24+n()*.45):w,A=C*2.4+k,b=k+(C?w*Ae(A)*1.16:0),$=z+(C?et(A)*w:0),S=ea(v,b)+v*xr(M*1.42+.44,v*($-ea(v,b)));g("rock",S,b,M,(T,j,F)=>t5(T,n,F,M))}}}}),yield;for(const h of[-1,1])i("青岚 · 远林",!1,g=>{for(let x=0;x<23;x++)for(let v=0;v<8;v++){const y=61+7.7*(x+n()),k=Lt+h*(28+(v+n())*7.68);nf(k,y)<n()*.72||g("tree",k,y,.69,(w,z,C)=>K1(w,z,n,C,!1))}}),yield;function l(){for(const h of r){if(h.removed)continue;const g=t(h.x,h.z);if(!(Sa(g-h.y)<.001)){for(const x of h.parts)x(!1,g-h.y);h.y=g}}c=!1}function p(h,g,x,v){if(Sa(h.x-Lt)>110+g*1.5||Sa(h.z-140)>115+g*1.5)return 0;let y=0;for(const k of r)if(!k.removed&&!(Ea(k.x,k.z,h,g+k.r,x,v).s>1)){k.removed=!0;for(const w of k.parts)w(!0,0);y++}return c=!0,y}function d(h,g,x,v,y,k){s.value=g,c&&l();const w=k===!1?468:625;o.visible=Sa(x.x-Lt)<w&&Sa(x.z-140)<w}function u(){for(const h of r)if(h.removed){h.removed=!1;for(const g of h.parts)g(!1,0)}l()}function f(){let h=0,g=0,x=0,v=0,y=0;for(const k of r)k.type==="rock"?k.removed?y++:x++:k.removed?v++:(h++,k.type==="elder"&&g++);return{trees:h,elders:g,rocks:x,treesFelled:v,rocksBroken:y}}function m(h,g,x,v){for(const y of r)if(!(y.removed||h.distanceToSquared(y)>g*g)){y.removed=!0,v(y,x);for(const k of y.parts)k(!0,0)}}return{update:d,strike:p,harvest:m,reset:u,stats:f}}const{sin:uo,cos:On,floor:fo,min:Hn,max:Jo,abs:Aa,hypot:zc}=Math,As=e=>Hn(1,Jo(0,e)),H1=Math.PI*2,Vt=256,ro=1.5,wn=-2151,bn=-291,Yo=128,ta=3,Y1=Yo/ta,hn=32;function Q1(e,t){return sf(e,t)*As((zc(e+1890,t+210)-10.7)/4.2)}function Cs(e,t,o){const s=new Float32Array(e*4);for(let a=0;a<s.length;a++)o=Math.imul(o,1664525)+1013904223>>>0,s[a]=o/4294967296*(a%4<2?t:1);return s}function Yf(e){const t=[],o=[],s=[];function a(i,l,p,d,u,f=0,m=0){return t.push(i,l,p),o.push(d,u,f,m),t.length/3-1}function n(i,l){s.push(i,i+1,l,l,i+1,l+1)}function r(i,l){let p;for(let d=0;d<=i;++d){const u=d/i,f=l*(1-.54*u),m=a(-f,0,0,u,0);a(f,0,0,u,0,1),d&&n(p,m),p=m}}if(e==="GRASS"){for(const[i,l]of[[0,1],[.19,.99],[.38,.92],[.56,.77],[.73,.56],[.88,.32]]){const p=a(-l,0,0,i,0,0);a(l,0,0,i,0,1),p&&n(p-2,p)}s.push(10,11,a(0,0,0,1,0,.5))}else if(e==="PLUME"){r(7,.008);for(let i=0;i<20;i++){const l=.69+i*.013,p=i%2?1:-1,d=(.068+.032*uo(i*4.7))*(1-i/31),u=a(0,0,0,l,5,0);a(p*d*.59,.013,0,l+.04,5,.43),a(p*d,.026,0,l+.076,5,1),a(p*d*.21,.005,0,l+.04,5,.6),s.push(u,u+1,u+3,u+1,u+2,u+3)}}else if(e==="FLOWER"){r(6,.014);for(let l=0;l<5;l++){const p=.19+l*.136,d=l*2.4,u=.355-.029*l,f=(h,g,x,v)=>a(u*(On(d)*h-uo(d)*x),u*g,u*(uo(d)*h+On(d)*x),p,1,v,h),m=f(0,0,0,.3);f(.49,.45,-.151,.54),f(.54,.54,0,1),f(.49,.45,.151,.38),f(1,.39,0,.87),s.push(m,m+1,m+2,m,m+2,m+3,m+1,m+4,m+2,m+3,m+2,m+4)}for(let l=0;l<10;l++){const p=l*H1/10+.035*uo(l*52),d=1+.08*On(l*3.72),u=(h,g,x)=>a(On(p)*h*d-uo(p)*g,x+h*.148*uo(2.7*l),uo(p)*h*d+On(p)*g,1,2,g,h),f=u(.1,0,0);for(const[h,g,x]of[[.48,.17,.065],[.82,.257,.196],[.974,.179,.264]])u(h,-g,x+.092),u(h+.032,0,x),u(h,g,x+.064);s.push(f,f+1,f+2,f,f+2,f+3);for(const h of[f+1,f+4])n(h,h+3),n(h+1,h+4);const m=u(1.032,-.093,.34);u(1.024,.092,.322),s.push(f+7,m,f+8,f+8,m+1,f+9)}const i=a(0,.22,0,1,3,0);for(let l=0;l<=12;l++){const p=l*H1/12,d=On(p),u=uo(p),f=a(d*.162,.17,u*.162,1,3,.62);a(d*.245,.047,u*.245,1,3,1),l&&(s.push(i,f-5,f),n(f-5,f));const m=.232+.032*On(l*23);if(l<12){const h=a(d*.18-u*.024,.14,u*.18+d*.024,1,4,0);a(d*.18+u*.024,.14,u*.18-d*.024,1,4,0),a(d*.22,m,u*.22,1,4,1),s.push(h,h+1,h+2)}}}else{e==="MID"&&r(2,.014);const i=a(-1,-1,0,1,2,-1,-1);a(1,-1,0,1,2,1,-1),a(-1,1,0,1,2,-1,1),a(1,1,0,1,2,1,1),n(i,i+2)}const c=new O0;return c.setAttribute("position",new Se(t,3)),c.setAttribute("organ",new Se(o,4)),c.setIndex(s),c}const n5=`
  attribute vec4 seed,organ;
  uniform sampler2D land,air;
  uniform vec2 focus,airOrigin;
  uniform float clockT,period,lod;
  uniform vec4 impact;
  varying vec3 tint;
  varying vec3 detail;
  varying vec4 paint;
  vec4 sampleLand(vec2 p) {
    // Follow the actual terrain diagonal, including on steep crater rims.
    vec2 st=(p-vec2(${wn}.,${bn}.))/1.5;
    vec2 f=fract(st);
    ivec2 base=ivec2(floor(st));
    ivec2 side=f.x>f.y?ivec2(1,0):ivec2(0,1);
    return texelFetch(land,base,0)*(1.-max(f.x,f.y))
          +texelFetch(land,base+side,0)*abs(f.x-f.y)
          +texelFetch(land,base+ivec2(1),0)*min(f.x,f.y);
  }
  void main(){
    detail=vec3(organ.y,organ.zw);
    tint=vec3(0.);
    paint=vec4(0.);
    gl_Position=vec4(2.,2.,2.,1.);
    #ifdef BOT_FAR
      vec2 p=seed.xy+vec2(${wn}.,${bn}.);
    #else
      vec2 p=mod(seed.xy-focus+.5*period,period)+focus-.5*period;
    #endif
    if(p.x<-2150. || p.x>-1770. ||p.y<-290.||p.y>90.)return;
    float d=length(focus-p);
    float q=seed.z, u=seed.w;
    float chance=fract(q*17.147+u*31.03);
    float fine=1.-smoothstep(8.5*lod,15.8*lod,d);
    float middle=1.-smoothstep(26.*lod,47.*lod,d);
    #ifdef BOT_FLOWER
      if(fine<=0.)return;
    #elif defined(BOT_MID)
      if(fine>=1.||middle<=0.)return;
    #elif defined(BOT_FAR)
      if(middle>=1.)return;
    #else
      float edge=1.-smoothstep(.235*period,.498*period,d);
      if(edge<=0.)return;
    #endif
    vec4 landInfo=sampleLand(p);
    float live=landInfo.y;
    if(live<.035||landInfo.x<.38)return;
    vec4 clip=projectionMatrix*viewMatrix*vec4(p.x,landInfo.x,p.y,1.);
    if(abs(clip.x)>clip.w+6.||abs(clip.y)>clip.w+8.)return;
    float path=abs(landInfo.w);
    float phase=p.x*.72+p.y*.19;
    float curl=sin(.45*p.y+.23*p.x);
    float tuft=sin(phase+curl*1.37)+.55*sin(1.32*p.y-.84*p.x)+.33*sin(p.x*2.184+p.y*1.51);
    float border=smoothstep(.42,1.79,path+.19*tuft);
    float hills=smoothstep(4.,19.,path);
    #if defined(BOT_GRASS)
      float grow=live*edge;
    #elif defined(BOT_PLUME)
      float grow=live*edge*(.59+.41*border);
      if(chance>.52+.26*tuft)return;
    #else
      // Serpentine patches straddle the fall line. Keep a few scattered
      // flowers on the green banks between larger drifts of one species.
      float seam=sin(p.y*.39+p.x*.088+1.34*sin(.143*p.x-.071*p.y)+.23*tuft);
      float quilt=seam+.72*sin(.17*p.y+.068*p.x+.74*curl)+.29*tuft;
      float openSlope=max(hills,smoothstep(7.,27.,d));
      float patchCover=.095+.905*smoothstep(-.81,.55,quilt);
      float density=mix(.95,patchCover,openSlope);
      float cover=(.38+.62*border)*clamp(.775+tuft*.232,.29,1.)*live*density;
      if(chance>=cover)return;
      float grow=.61+.39*live;
      float fade=fract(q*53.21+u*5.07);
      float tier=fract(q*23.07+u*17.53);
      #ifdef BOT_FLOWER
        if(fade>=fine)return;
      #elif defined(BOT_MID)
        if(fade<fine||tier>=middle)return;
      #elif defined(BOT_FAR)
        if(tier<middle)return;
      #endif
    #endif
    float wave=sin(.327*p.x+.161*p.y-1.73*clockT+1.16*curl);
    float flick=sin(phase*1.52+.23*tuft-3.14*clockT+1.4*q);
    vec2 axis=vec2(cos(q*6.283),sin(q*6.283));
    float ripple=sin(.86*p.x+.74*p.y-4.72*clockT+1.7*wave);
    vec2 wind=vec2(-.111-.115*wave-.057*flick,.075*wave+.055*curl+.044*ripple);
    vec2 gust=vec2(0.);
    #ifndef BOT_FAR
      vec2 wakeUV=(p-airOrigin)*(${ta}./${Yo}.);
      if(all(greaterThan(wakeUV,vec2(.0)))&&all(lessThan(wakeUV,vec2(1.))))
        gust=(texture2D(air,wakeUV).rg-vec2(128./255.))*2.75;
      if(impact.z>0.){
        vec2 delta=p-impact.xy;
        float r=length(delta);
        float age=clockT-impact.w-r/(61.+impact.z);
        if(age>0.)gust+=delta/max(r,.02)*sin(age*12.)*exp(-age*2.8)*2.4*(1.-smoothstep(.73,2.67,r/impact.z));
      }
    #endif
    float lean=min(1.,length(gust)*(.95+.085*u+.03*ripple));
    gust/=max(1.,length(gust));
    float t=organ.x;
    float part=organ.y;
    float crown=fract(13.14*q+7.93*u);
    float tall=smoothstep(.881,1.,crown);
    float under=1.-smoothstep(.07,.28,crown);
    float h=(1.34+.766*u+.126*tuft+.654*tall-.59*under)*grow;
    // Let the far terraces read as ribbons of colour rather than a vertical wall.
    h*=1.-.43*smoothstep(12.,43.,d);
    vec2 sway=axis*.143+wind*.88;
    vec3 V=vec3(p.x,landInfo.x-.076,p.y);
    vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    float light=(.94+.091*curl+.082*wave+.075*flick)*(.77+.36*u+.16*tall-.16*under);
    // Group neighbouring blades in the same pool of light. A single
    // blade's movement can then reveal its sunward face within that group.
    float wash=.51+.135*curl+.095*wave+.055*tuft-.067*lean;
    #ifdef BOT_GRASS
      h=(1.028+.816*u+.113*tuft+.362*tall-.46*under)*grow;
      sway=axis*(.22+.104*q)+wind*1.57+vec2(.112*ripple,.147*flick);
      vec3 tip=mix(vec3(.036,.204,.033),vec3(.356,.359,.058),.35+.19*tuft+.19*q);
      if(q>.954)tip=vec3(.75,.59,.121);
      tip*=mix(vec3(1.),vec3(.76,1.11,1.22),lean);
      tint=mix(vec3(.016,.038,.013),tip,t*t*.68+t*.32)*light*(.54+.84*organ.z);
    #elif defined(BOT_PLUME)
      h=(1.68+.838*u+.14*tuft+.456*tall)*grow;
      sway=axis*.21+1.61*wind+vec2(-.246,.074)*t*t;
      V+=right*position.x*grow;
      V.y+=position.y*grow;
      tint=part>4.5?mix(vec3(.92,.559,.175),vec3(3.1,2.36,1.54),organ.z):mix(vec3(.049,.092,.017),vec3(1.68,1.22,.56),t*t);
      tint*=light;
      paint=vec4(t,wash,0.,0.);
    #else
      float pink=step(fract(q*8.948+u*4.203),clamp(landInfo.z,.038,.95));
      float copper=smoothstep(1.07,1.61,landInfo.z);
      paint=vec4(pink,copper*pink,wash+.14*(u-.5),t);
      float radius=(.099+.062*u+.049*fract(q*24.31))*(1.+.19*pink)*grow;
      vec3 white=mix(vec3(.94,.856,.69),vec3(2.11,2.03,1.96),q);
      vec3 rose=mix(vec3(1.08,.026,.081),vec3(2.19,.473,.822),u*.61+.39*q);
      rose=mix(rose,vec3(1.27,.142,.039)*(.75+.52*q),copper);
      vec3 petals=mix(white,rose,pink)*light*(1.-.22*openSlope+.14*seam*openSlope);
      radius*=1.-.114*openSlope;
      if(part<.5){
        V+=right*position.x*grow;
        tint=mix(vec3(.036,.072,.012),vec3(.195,.298,.031),t)*(.62+.74*organ.z);
      }else{
        vec2 orientation=vec2(-axis.y,axis.x);
        if(part<1.5){
          V.xz+=(axis*position.x+orientation*position.z)*grow;
          V.y+=position.y*grow;
          tint=vec3(.245,.376,.038)*organ.z*light*(.54+.78*t);
        }else{
          #ifdef BOT_FLOWER
            vec2 tilt=axis*(.25+.55*u)+sway*.77+gust*.48+vec2(.0,.182);
            vec3 normalDir=normalize(vec3(tilt.x,1.,tilt.y));
            vec3 A=normalize(cross(normalDir,vec3(axis.y,0.,-axis.x)));
            vec3 B=cross(A,normalDir);
            vec3 local=A*position.x+B*position.z;
            vec3 daylight=vec3(.622,.351,-.695);
            paint.w=dot(local,daylight)+.34*dot(normalDir,daylight);
            if(part<2.5){
              // White daisies have narrower rays, cosmos open a broad bowl.
              float r=organ.w;
              float spread=mix(.77,1.28,pink);
              float angle=organ.z*(spread-1.)/max(.21,r);
              local+=angle*cross(local,normalDir);
              float lit=.638-.29*local.x-.311*local.z+.198*normalDir.y+.53*organ.z;
              vec3 heart=mix(vec3(.81,.315,.049),vec3(.55,.011,.052),pink);
              float rim=smoothstep(.74,1.012,r);
              float backlight=max(0.,dot(local,vec3(-.69,.41,-.61)));
              tint=mix(heart,petals,smoothstep(.09,.643,r))*lit;
              tint+=vec3(1.64,.91,.452)*rim*(.21+backlight*backlight);
              local.y+=.071*r*r*sin(flick+clockT*4.52+local.x*5.);
            }else if(part<3.5){
              tint=mix(vec3(2.47,1.35,.026),vec3(.56,.135,.008),organ.z*organ.z);
            }else tint=mix(vec3(.86,.248,.01),vec3(3.,1.87,.159),organ.z);
            V+=radius*(local+normalDir*position.y);
          #else
            #ifdef BOT_FAR
              radius*=1.44;
            #endif
            vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
            V+=radius*(right*(position.x+.16*position.y*axis.y)+up*(position.y*(.45+.42*q)+.22*position.x*axis.x));
            tint=petals;
          #endif
        }
      }
    #endif
    // Let the base bend last. The tip trails behind the flow and curls up.
    vec2 bent=(1.-.61*lean)*sway+gust*(.79+.13*u);
    #ifdef BOT_GRASS
      // Integrate a rotating tangent along each blade. Arc length stays
      // constant as the crown bows in the wind and the sword rolls past.
      float strength=length(bent);
      vec2 along=bent/max(.118,strength);
      vec2 across=vec2(-along.y,along.x);
      float base=.041+.109*q+lean*(1.083-.26*under);
      float arc=mix(.83+.49*crown+.38*u+.27*ripple+.21*wave+.48*strength,.417+.104*flick,lean);
      float angle=base+t*arc;
      vec2 tangent=vec2(cos(angle),sin(angle));
      float lift=h*(tangent.y-sin(base))/arc;
      float sweep=h*(cos(base)-tangent.x)/arc;
      float flutter=sin(phase*1.62+3.68*clockT+4.95*q-t*3.83);
      float fold=axis.x*.64+t*t*(.47*flick+.41*flutter);
      float broad=(.009+.014*fract(63.21*u))*grow;
      vec2 ribbon=across+along*fold;
      V.xz+=along*sweep+across*h*t*t*(.061*flutter+.071*wave)+ribbon*position.x*broad;
      V.y-=position.x*broad*fold*tangent.y;
      // A twist swings the narrow, sun-facing lip through the highlight.
      float edgeLight=dot(ribbon,vec2(-.768,-.64))*inversesqrt(1.+fold*fold);
      // A subpixel edge would turn into white pinpricks on the far side.
      float softened=1.-.59*smoothstep(3.,10.,clip.w);
      float sheen=pow(max(.0,.69*tangent.y+.46*tangent.x+.17*edgeLight),7.);
      tint+=vec3(.83,.64,.205)*sheen*(.17+.79*u+.26*lean)*t*softened;
      detail=vec3(edgeLight*softened,organ.z,t);
      paint=vec4(wash,.62*tangent.y-.35*tangent.x,dot(ribbon,vec2(.67,-.74)),lean);
    #else
      V.xz+=bent*h*t*(.31+.69*t);
      float lift=t*h*(1.-lean*(.46+.48*t-.151*t*t));
    #endif
    #if !defined(BOT_FAR) && !defined(BOT_MID)
      // When turning or coming to a stop, keep a narrow sightline clear.
      vec2 eye=cameraPosition.xz-focus;
      float s=clamp(dot(V.xz-focus,eye)/max(.05,dot(eye,eye)),0.,1.);
      float gap=length(V.xz-focus-s*eye);
      float viewPath=(1.-smoothstep(.38,1.22,gap))*smoothstep(.1,.62,s+.39);
      float ceiling=mix(.84,max(.72,cameraPosition.y-landInfo.x-.57),s);
      lift-=viewPath*max(0.,lift-ceiling*t);
    #endif
    V.y+=lift;
    gl_Position=projectionMatrix*viewMatrix*vec4(V,1.);
  }
`,s5=`
  const float inkStyle = INK_SURFACE;
  varying vec4 paint;
  varying vec3 tint,detail;
  // A narrow derivative-aware transition keeps the painted shapes legible
  // as the shot sweeps from large foreground blooms to tiny distant ones.
  float band(float threshold,float v){
    float aa=clamp(.63*fwidth(v),.017,.23);
    return smoothstep(threshold-aa,threshold+aa,v);
  }
  vec3 gardenCel(){
    #ifdef BOT_GRASS
      float t=detail.z;
      float fold=(detail.y-.5)*paint.z;
      float value=.53*paint.x+.49*t+.106*paint.y+.118*fold;
      vec3 shade=vec3(.019,.079,.056);
      vec3 body=mix(vec3(.078,.239,.081),vec3(.049,.198,.09),paint.w);
      vec3 tip=mix(vec3(.32,.486,.114),vec3(.212,.398,.102),paint.w);
      vec3 blade=mix(shade,body,band(.427,value));
      blade=mix(blade,tip,band(.708,value));
      float sheen=band(.84,value+.158*fold)*band(.123,fold)*t;
      return mix(blade,vec3(.816,.85,.304),sheen*.71);
    #elif defined(BOT_PLUME)
      float value=paint.x+.32*(paint.y-.45);
      vec3 culm=mix(vec3(.094,.202,.061),vec3(.765,.569,.183),band(.53,value));
      if(detail.x<4.5)return culm;
      return mix(vec3(.852,.537,.186),vec3(1.82,1.55,.914),band(.58,detail.y+.38*paint.y));
    #else
      if(detail.x<1.5){
        float value=.54*paint.w+.32*paint.z+.28*detail.y;
        return mix(vec3(.031,.107,.066),vec3(.195,.355,.081),band(.587,value));
      }
      vec3 base=mix(vec3(1.45,1.38,1.248),vec3(1.537,.313,.563),paint.x);
      vec3 shadow=mix(vec3(.54,.583,.85),vec3(.703,.097,.252),paint.x);
      base=mix(base,vec3(1.37,.279,.108),paint.y);
      shadow=mix(shadow,vec3(.643,.078,.071),paint.y);
      vec3 lip=mix(vec3(2.06,1.897,1.436),vec3(2.08,.917,.918),paint.x);
      #ifdef BOT_FLOWER
        if(detail.x>2.5){
          float value=.54+.9*paint.w-.268*detail.y;
          vec3 yellow=mix(vec3(.894,.222,.019),vec3(1.87,.989,.063),band(.35,value));
          return mix(yellow,vec3(2.32,1.736,.46),band(.74,value+.43*step(3.5,detail.x)*detail.y));
        }
        float r=detail.z;
        float flute=detail.y;
        // Each colour boundary curls around the centre disc, then follows
        // the folded ray towards the notched outside lip.
        float light=paint.z+.312*paint.w+.72*flute;
        float plane=band(.501,light+.286*(r-.61));
        vec3 petal=mix(shadow,base,plane);
        float root=1.-band(.368,r+.161*light-.24*abs(flute));
        petal=mix(petal,mix(vec3(.917,.453,.10),vec3(.572,.051,.16),paint.x),root);
        float lipEdge=band(.929,r+.031*light+.119*abs(flute));
        float slash=band(.726,light)*band(.172,flute)*band(.64,r);
        return mix(petal,lip,max(lipEdge,slash)*(.66+.34*plane));
      #else
        vec2 uv=detail.yz;
        float r2=dot(uv,uv);
        float plane=band(.37,paint.z+.164*uv.y+.092*uv.x);
        float core=band(.087,r2);
        #ifdef BOT_MID
          float a=atan(uv.y,uv.x);
          if(r2>.78+.21*cos(10.*a))discard;
        #else
          if(r2>.791)discard;
        #endif
        vec3 petals=mix(shadow,base,plane);
        return mix(vec3(1.52,.708,.09),petals,core);
      #endif
    #endif
  }
  vec3 gardenLit(){
    vec3 pigment=tint;
    #ifdef BOT_FLOWER
      if(detail.x>1.5 && detail.x<2.5) {
        float groove=detail.y/(.7+detail.z);
        pigment*=.94+.099*cos(97.*groove)+.044*sin(213.*groove+detail.z);
        pigment+=vec3(.48,.277,.122)*smoothstep(.146,.245,abs(detail.y));
      }else if(detail.x>2.5 && detail.x<3.5){
        pigment*=.87+.3*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
      }
    #elif defined(BOT_GRASS)
      float midrib=1.-smoothstep(.018,.12,abs(detail.y-.51));
      float edge=smoothstep(.302,.484,abs(detail.y-.5));
      float gold=max(.0,(detail.y-.5)*2.*detail.x);
      pigment+=vec3(.157,.136,.035)*detail.z*(.42*midrib+.77*edge);
      pigment+=vec3(.924,.747,.361)*edge*gold*gold*detail.z;
    #elif defined(BOT_MID) || defined(BOT_FAR)
      if(detail.x>1.5){
        vec2 uv=detail.yz;
        float r=dot(uv,uv);
        #ifdef BOT_MID
          float a=atan(uv.y,uv.x);
          if(r>.78+.21*cos(10.*a))discard;
          pigment*=.89+.092*cos(a*10.)+.14*uv.y;
        #else
          if(r>.791)discard;
        #endif
        pigment=mix(vec3(1.9,.64,.06),pigment,smoothstep(.031,.14,r));
      }
    #endif
    return pigment;
  }
  void main(){
    vec3 pigment;
    if(inkStyle>.5) pigment=gardenCel();
    else pigment=gardenLit();
    gl_FragColor=vec4(pigment,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Qf(){const e=new Uint8Array(Yo*Yo*2),t=new xo(e,Yo,Yo,t3);t.minFilter=t.magFilter=vo;const o=new ho,s=new pe,a=128,n=[];let r=!1,c=!1;function i(){e.fill(128),t.needsUpdate=!0,n.length=0,r=c=!1}i();function l(p,d,u,f,m){for(let w=n.length-1;w>=0;w--)(n[w].age+=p)>2.35&&n.splice(w,1);const h=d.x-s.x,g=d.z-s.z,x=zc(h,g),v=Jo(x/Jo(.001,p),zc((u==null?void 0:u.x)||0,(u==null?void 0:u.z)||0)),y=As((5.8-m)/4.15)*As((v-.31)/24)**.68*(f?1.28:1),k=f?cr(p):Hn(42,p*650+4);if(r&&p>0&&x>.006&&x<k&&y>.01){const w=Math.ceil(x/.65);for(let z=Jo(1,w-a+1);z<=w;z++){const C=s.x+h*z/w,M=s.z+g*z/w,A=n[n.length-1];A&&A.age<.07&&(C-A.x)**2+(M-A.z)**2<.33**2||n.push({x:C,z:M,dx:h/x,dz:g/x,age:p*(1-z/w),spread:1.06+Hn(10.2,v*.193),force:y})}}if(s.copy(d),r=!0,!(!n.length&&!c)){n.length>a&&n.splice(0,n.length-a),o.set(fo(d.x)-Y1/2,fo(d.z)-Y1/2),e.fill(128),c=!!n.length;for(const w of n){const z=(w.x-o.x)*ta-.5,C=(w.z-o.y)*ta-.5,M=.396+w.spread*w.age/(1+1.43*w.age),A=Math.ceil(ta*(M+2.7));if(z<-A||C<-A||z>=Yo+A||C>=Yo+A)continue;const b=Jo(0,w.age-.28),$=w.force*Math.exp(-b*2.22)*(.24+.76*On(b*5.63));for(let S=Jo(1,fo(C-A));S<Hn(Yo-1,C+A);S++)for(let T=Jo(1,fo(z-A));T<Hn(Yo-1,z+A);T++){const j=(T-z)/ta,F=(S-C)/ta,V=j*w.dz-F*w.dx,O=j*w.dx+F*w.dz,E=As((Aa(V)-M+.25*O)/1.94),D=$*Jo(0,1-E*E*(3-2*E)-.49*O*O);if(!D)continue;const R=2*(T+S*Yo),_=Hn(123,99*D),N=Jo(-.96,Hn(.96,V/(.39+.34*M))),I=Math.sqrt(1-N*N),L=_*(N*w.dz-I*w.dx),P=_*(-N*w.dx-I*w.dz);L*L+P*P<(e[R]-128)**2+(e[R+1]-128)**2||(e[R]=128+Math.round(L),e[R+1]=128+Math.round(P))}}t.needsUpdate=!0}}return{update:l,reset:i,texture:t,origin:o,lines:n}}function a5(e,t){const o=new jo;o.name="飞花逐浪 · 向海花原",o.visible=!1,e.add(o);const s=new Float32Array(Vt*Vt*4),a=new xo(s,Vt,Vt,Nc,Vc),n=Qf(),r=new ho,c=new Te(0,0,0,0),i={value:0},l={value:1},p=[];let d=!1,u=0;function f(w,z,C,M,A){const b=Yf(w),$=new E0(C,4);b.setAttribute("seed",$),w==="FLOWER"&&$.setUsage(oo);const S=new Kt({uniforms:{land:{value:a},air:{value:n.texture},airOrigin:{value:n.origin},focus:{value:r},impact:{value:c},clockT:i,lod:l,period:{value:M}},defines:{["BOT_"+w]:1},side:Ee,vertexShader:n5,fragmentShader:s5});Go(S),b.instanceCount=C.length/4;const T=new lt(b,S);return T.name=z,T.frustumCulled=!1,o.add(T),p.push({mesh:T,type:w,full:b.instanceCount,low:fo(b.instanceCount*A),source:w==="FLOWER"?C.slice():null}),T}function m(w,z,C){const M=w.geometry,A=M.attributes.seed,b=8.5*l.value,$=15.8*l.value,S=hn*.5;let T=0;for(let j=0;j<C*4;j+=4){const F=z[j]-r.x,V=z[j+1]-r.y,O=F-hn*fo((F+S)/hn),E=V-hn*fo((V+S)/hn),D=Math.sqrt(O*O+E*E);if(D>$+.01)continue;const R=As((D-b)/($-b)),_=z[j+2]*53.21+z[j+3]*5.07;_-fo(_)>1.001-R*R*(3-2*R)||(A.array[T++]=z[j],A.array[T++]=z[j+1],A.array[T++]=z[j+2],A.array[T++]=z[j+3])}M.instanceCount=T/4,A.needsUpdate=!0}function h(){const C=Array.from({length:25},()=>[]),M=Cs(165e3,381,154939);for(let A=0;A<M.length;A+=4){const b=M[A],$=M[A+1];s[4*(Math.round(b/ro)+Vt*Math.round($/ro))+1]&&C[fo(b/76.2)+5*fo($/76.2)].push(b,$,M[A+2],M[A+3])}C.forEach((A,b)=>{if(!A.length)return;const $=f("FAR","花汐 · 远坡",new Float32Array(A),381,.55),S=wn+(b%5+.5)*76.2,T=bn+(fo(b/5)+.5)*76.2;$.geometry.boundingSphere=new ur(new pe(S,17,T),Math.hypot(76.2*.71,24)+2),$.frustumCulled=!0})}function g(){if(d)return;for(let C=0;C<Vt;++C){const M=bn+ro*C,A=tn(M);for(let b=0;b<Vt;++b){const $=wn+ro*b,S=4*(C*Vt+b),T=$-A,j=uo(M*.193+.115*T+1.16*uo(T*.151))+.45*uo(M*.49-.21*T),F=uo(.242*M-.082*T+.94*uo(.156*T+.06*M))+.52*j+.28*On(.11*M+.22*T),V=As(T*.177+.5),O=As((Aa(T)-3.1)/10);s[S]=t($,M),s[S+1]=Q1($,M),s[S+2]=(1-O)*(.054+.89*V+.27*j)+O*(.37+1.03*F),s[S+3]=T}}a.needsUpdate=!0;const w=Cs(6100,hn,136587),z=new Float32Array(w.length*9);for(let C=0;C<w.length;C+=4)for(let M=0;M<9;M++){const A=C*9+M*4;z[A]=w[C]+M%3*hn,z[A+1]=w[C+1]+fo(M/3)*hn,z[A+2]=w[C+2],z[A+3]=w[C+3]}f("FLOWER","野菊与秋英 · 十瓣重蕊",w,hn,.5),f("PLUME","金穗 · 芒尖",Cs(1e3,34,345126),34,.52),f("GRASS","草浪 · 风痕",Cs(11e4,36,2638),36,.46),f("MID","春潮 · 连枝",z,hn*3,.5),h(),d=!0}function x(w,z,C,M){if(!(z>0)||!Number.isFinite(z+w.x+w.z))return;const A=z*2.05+5;if(w.x<wn-A||w.x>wn+Vt*ro+A||w.z<bn-A||w.z>bn+Vt*ro+A)return;d||g();const b=Jo(0,fo((w.x-A-wn)/ro)),$=Hn(Vt-1,Math.ceil((w.x+A-wn)/ro)),S=Jo(0,fo((w.z-A-bn)/ro)),T=Hn(Vt-1,Math.ceil((w.z+A-bn)/ro));for(let j=S;j<=T;++j)for(let F=b;F<=$;++F){const V=wn+ro*F,O=bn+ro*j,E=(j*Vt+F)*4,D=t(V,O),R=Ea(V,O,w,z,C,M).s,_=As((R-.99+.098*uo(V+1.478*O))*3.79);s[E+1]*=Aa(D-s[E])>.39?0:_,s[E]=D}a.needsUpdate=!0,c.set(w.x,w.z,z,i.value),u++}function v(w,z,C,M,A=!1,b=!0){if(!(Aa(C.x+1960)<512&&Aa(C.z+99)<513)){o.visible&&n.reset(),o.visible=!1;return}const S=!d;d||g(),o.visible=!0,r.set(C.x,C.z),i.value=z,z-c.w>4&&(c.z=0),l.value=b?1:.82;const T=C.y-t(C.x,C.z),j=Aa(C.x+1960)<210&&C.z<114&&C.z>-316;for(const{mesh:F,type:V,full:O,low:E,source:D}of p)F.geometry.instanceCount=b?O:E,F.visible=V==="FAR"||(V==="MID"?j:j&&C.z<102&&C.z>-302),D&&F.visible&&m(F,D,F.geometry.instanceCount),S&&!F.visible&&(F.visible=!0,F.geometry.instanceCount=1);j?n.update(w,C,M,A,T):n.lines.length&&n.reset()}function y(){if(u){for(let w=0;w<Vt;++w)for(let z=0;z<Vt;++z){const C=wn+ro*z,M=bn+ro*w,A=(w*Vt+z)*4;s[A]=t(C,M),s[A+1]=Q1(C,M)}a.needsUpdate=!0}u=0,c.set(0,0,0,0),n.reset()}function k(){const w={active:o.visible,wake:n.lines.length,strikes:u};for(const{mesh:z,type:C}of p){const M=C.toLowerCase();w[M]=(w[M]||0)+(o.visible&&z.visible?z.geometry.instanceCount:0)}return w}return{update:v,strike:x,reset:y,stats:k,warm:g}}const{sin:Fo,cos:z0,exp:ki,abs:Jf,PI:kc,min:oa,max:Mc,hypot:Sc,floor:Ac}=Math,J1=e=>Mc(0,oa(e,1)),el=kc*2,Ta=0,Na=1,Mi=2,i5=[[16745644,16765661,16734100,16773107,16776956,16774903,16751791,16777215],[16758317,16286755,14306590,16767569,15831591,12834389,14836509,16432713],[9619266,7055671,11651646,13162077,6857529,8436518,10210352,14079833]],tl=["溪谷·回花","溪谷·飞叶","溪谷·卷草"];function e2(e,t,o){const s=new He;return s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(t,3)),s.setIndex(o),s.computeVertexNormals(),s}function Cc(e){const t=[],o=[],s=[];if(e){const a=[[1,0],[.53,.095],[.6,.158],[.29,.154],[.5,.35],[.43,.36],[.67,.71],[.29,.53],[.31,.61],[.13,.38],[.09,.66],[.026,.62],[-.16,.85],[-.25,.51],[-.32,.55],[-.27,.29],[-.58,.43],[-.47,.21],[-.5,.16],[-.32,.03]],n=a.concat(a.slice(1).reverse().map(([c,i])=>[c,-i]));t.push(-.24,.035,0),o.push(.88,.56,.27);for(let c=0;c<n.length;c++){const[i,l]=n[c],p=Sc(i+.24,l),d=c===0||[6,12,16].includes(oa(c,n.length-c));t.push(i,.18*l*l+.15*i*i+.09*Fo(l*7)+(d?.078:0),l),o.push(1.02+p*.18,.59+p*.48,d?1.16:.81),s.push(0,1+(c+1)%n.length,1+c)}const r=t.length/3;t.push(-.27,.04,-.022,-.27,.04,.022,-.93,-.13,-.03,-.93,-.13,-.005);for(let c=0;c<4;c++)o.push(.56,.37,.19);s.push(r,r+1,r+2,r+2,r+1,r+3)}else for(let a=0;a<=5;a++){const n=a/5,r=[.05,.33,.54,.62,.57,.37][a];for(let c=0;c<5;c++){const i=(c-2)/2;t.push(1.88*n-.87-(a===5?.114*z0(kc*2*i)+.092*i*i:.047*i*i),.32*n*n+.41*r*i*i+.16*n*i-.13*n,r*i+.1*n*n),o.push(.81+.41*n,.38+.78*n,.42+.7*n+.07*z0(c*kc));const l=t.length/3-1;c&&a&&s.push(l-6,l-5,l-1,l-1,l-5,l)}}return e2(t,o,s)}function r5(){const e=[],t=[],o=[];for(let s=0;s<=6;s++){const a=s/6,n=[.059,.106,.128,.12,.092,.051,.001][s];for(let r=-1;r<=1;r++){e.push(a*1.94-.94,.75*a*a-.61*a+.47*Jf(r)*n,.22*Fo(a*4)+r*n);const c=(.45+a*.93)*(r===0?1.28:1);t.push(c*(.78+.4*a),c,c*.62);const i=e.length/3-1;r>-1&&s&&o.push(i-4,i-3,i-1,i-1,i-3,i)}}return e2(e,t,o)}function c5(e,t){const o=e.attributes.position,s=new Float32Array(o.count*2);for(let a=0;a<o.count;a++)if(t===Na)s[2*a]=a>=o.count-4?-1:a===0?0:1,s[2*a+1]=o.getZ(a);else{const n=t===Ta?5:3;s[2*a]=Ac(a/n)/(o.count/n-1),s[2*a+1]=2*(a%n)/(n-1)-1}e.setAttribute("paintUv",new Zt(s,2))}function l5(e){const t=new mo({side:Ee,vertexColors:!0});return t.customProgramCacheKey=()=>"spring-wake-cel-"+e,t.onBeforeCompile=o=>{const s=`varying vec2 wakeUv; varying vec3 wakeSwatch;
`;o.vertexShader=s+`attribute vec2 paintUv;
`+o.vertexShader,o.fragmentShader=s+`
      const float inkStyle = INK_SURFACE;
      #define WAKE_KIND ${e}
      float wakeBand(float threshold,float value){
        float spread=clamp(.61*fwidth(value),.019,.24);
        return smoothstep(threshold-spread,threshold+spread,value);
      }
    `+o.fragmentShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      wakeUv=paintUv;
      wakeSwatch=instanceColor;
      vec3 wakeEye=(modelViewMatrix*instanceMatrix[3]).xyz;
      float depth=max(.001,-wakeEye.z);
      float span=max(.00001,length(instanceMatrix[0].xyz));
      vec2 screen=wakeEye.xy/depth+vec2(.026,.062);
      float clear=smoothstep(.073,.151,length(screen*vec2(1.,.44)));
      float limit=depth*${e===Na?".023":".05"};
      transformed*=min(1.,limit/span)*clear*smoothstep(.7,2.45,depth);
    `),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      float through=.2;
      #if NUM_DIR_LIGHTS > 0
        through+=.44*max(0.,-dot(directionalLights[0].direction,normal));
      #endif
      float crease=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=diffuseColor.rgb*vec3(1.,.87,.69)*(through+.22*crease*crease);
      if(inkStyle>.5) {
        float along=wakeUv.x;
        float across=wakeUv.y;
        float facing=.0;
        #if NUM_DIR_LIGHTS > 0
          facing=dot(directionalLights[0].direction,normal);
        #endif
        // The fold casts a cool patch on the underside. Warm transmitted
        // light picks up the thin lip when it turns towards the sun.
        float wash=.414+.264*facing+.168*along+.128*across+.084*crease;
        float lit=wakeBand(.476,wash);
        #if WAKE_KIND == ${Ta}
          float white=smoothstep(.41,.81,wakeSwatch.g);
          vec3 base=mix(vec3(1.47,.152,.391)+wakeSwatch.g*vec3(.14,.79,.68),
            vec3(1.48,1.387,1.292),white);
          vec3 shadow=mix(vec3(.689,.076,.23),vec3(.593,.607,.836),white);
          vec3 lip=mix(vec3(2.04,.917,.965),vec3(2.06,1.894,1.484),white);
          float root=wakeBand(.249,along+.087*abs(across));
          vec3 body=mix(shadow,base,lit*root);
          float edge=wakeBand(.916,max(along+.055*across,abs(across)));
          float fleck=wakeBand(.674,wash)*wakeBand(.66,along)*wakeBand(.31,across);
          outgoingLight=mix(body,lip,max(edge*(.58+.37*lit),fleck));
        #elif WAKE_KIND == ${Na}
          vec3 autumn=mix(wakeSwatch,vec3(.942,.446,.059),.22);
          vec3 shadow=autumn*vec3(.563,.438,.65)+vec3(.067,.024,.048);
          vec3 sunlit=autumn*vec3(1.26,1.12,.99)+vec3(.038,.045,.015);
          float rim=wakeBand(.915,along);
          outgoingLight=mix(shadow,sunlit,lit);
          outgoingLight=mix(outgoingLight,vec3(1.52,.933,.265),rim*.72);
          if(along<0.)outgoingLight=vec3(.313,.103,.033);
        #else
          vec3 leaf=mix(wakeSwatch,vec3(.19,.442,.084),.39);
          vec3 body=mix(leaf*vec3(.36,.48,.73)+vec3(.015,.052,.042),leaf,lit);
          float edge=wakeBand(.68,across)*wakeBand(.3,along);
          outgoingLight=mix(body,vec3(.799,.857,.276),edge*.77);
        #endif
      }
      #include <opaque_fragment>
    `)},Go(t)}function t2(e,t,o){const s=(o==null?void 0:o.meadow)??sf,a=(o==null?void 0:o.forest)??nf,n=512,r=[Cc(!1),Cc(!0),r5()].map((w,z)=>{c5(w,z);const C=new ds(w,l5(z),n);return C.name=o?tl[z].replace("溪谷","七境"):tl[z],C.instanceMatrix.setUsage(oo),C.setColorAt(0,new Pe),C.instanceColor.setUsage(oo),C.frustumCulled=!1,C.visible=!1,C.count=0,e.add(C),{mesh:C,cursor:0,pool:Array.from({length:n},()=>({life:0,color:new Pe}))}}),c=new pe,i=new Dn;let l=!1,p=0,d=0,u=0,f=1243;const m=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296;function h(w,z,C,M,A,b,$,S,T,j,F=!1,V=0){const O=r[w],E=O.pool[O.cursor++%n],D=w===Mi,R=w===Na,_=m()<.24;return E.age=j,E.life=(D?.84:1.16)+m()*.54,E.color.set(w===Ta&&(o!=null&&o.petal)?o.petal(z,M,m()):i5[w][Ac(m()*8)]),E.x=z,E.z=M,E.y=C,E.height=F?.28+m()*.62:R?.16+m()*.53:D?.54+m()*.66:1.02+m()*.86,E.fx=A,E.fz=b,E.side=$,E.span=(D?.097:R?.057:.042)*(1+m()**2*1.05),E.phase=m()*el,E.spin=$*(D?6+m()*9:8+m()*16),E.width=.59+m()*.81,E.orbit=F?0:(_?.24+.52*m():.76+.36*m())*T,E.omega=(_?8+m()*16:13.7+m()*4.7)*T,E.lift=F?13+m()*16:(_?3.8+m()*10.5:6.1+m()*4.9)*T,E.spread=F?2+m()*8:(_?4+m()*6:2.3+m()*2.8)*T,E.launch=F?S:oa(85,S)*(.54+m()*.36),E.drag=(D?2.3:R?2.86:3.1)+m()*.76,V>0&&m()<V*(.68+.13*Fo(M*1.23+z*.72+$))&&(E.height=D?.78+.46*m():.97+.49*m(),E.orbit*=.63,E.omega*=1.38,E.lift*=.27+.17*m(),E.spread*=.76,D||(E.span*=1.28+.77*m()**2,m()<.24&&E.color.setRGB(1.53,1.63,1.61))),p++,E}function g(){for(const w of r){for(const z of w.pool)z.life=0;w.mesh.count=w.cursor=0,w.mesh.visible=!1}f=1243,l=!1,p=d=u=0}function x(w,z,C,M,A){const b=z.x-c.x,$=z.z-c.z,S=Sc(b,$);if(!l||!S||S>=(M?cr(w):80)||w<=0)return;const T=Sc(C.x,C.z),j=J1((T-3)/21)*J1((4-z.y+t(z.x,z.z))/2.5);if(!j)return;const F=M?1.56:.78+.22*oa(2.6,T/26),V=(A?20:13)*j*(M?1.34:1),O=d+S*V,E=Ac(O+1e-8);for(let D=M?Mc(1,E-n+1):1;D<=E;D++){const R=(D-d)/V,_=R/S,N=c.x+b*_,I=c.z+$*_,L=a(N,I),P=s(N,I),q=.77+.17*Fo((u+R)*1.27)+.12*Fo((u+R)*3.16);if(m()>=q*(P+.77*L))continue;const U=t(N,I);for(const B of[-1,1]){const G=m()<.34?Mi:m()<L?Na:Ta;if(h(G,N,U,I,b/S,$/S,B,T,F,-w*_,!1,P),P>0&&m()<P*(.44+.16*Fo((u+R)*1.56+B))){const W=m()<.31,Z=h(W?Mi:Ta,N,U,I,b/S,$/S,B,T,F,-w*_);Z.height=1.02+.47*m(),Z.width=.36+.59*m(),Z.spread=(.77+m()*1.45)*F,Z.lift=(2.4+1.9*m())*F,Z.orbit=(.31+.24*m())*F,Z.omega=(19+6*m())*F,Z.launch*=.78,Z.span=W?.13+.084*m():.078+.071*m(),!W&&!(o!=null&&o.petal)&&(m()<.48?Z.color.setRGB(1.6,1.69,1.66):Z.color.set(m()<.5?16737180:16750778))}}}d=O-E,u+=S}let v=!0;function y(w,z,C,M,A,b){if(!o&&(Jf(C.x-Lt)>290||C.z>312||C.z<-338)){(l||p)&&g();return}x(w,C,M,A,b),c.copy(C),l=!0;for(const{mesh:$,pool:S}of r){$.count=0;for(const T of S){if(T.life<=0)continue;const j=T.age+=w;if(j>=T.life){T.life=0;continue}const F=(1-ki(-T.drag*j))/T.drag,V=T.omega*(1-ki(-2.16*j))/2.16,O=T.orbit*ki(-1.23*j),E=T.phase+T.spin*(1-ki(-1.34*j))/1.34,D=9.81*(j-F)/T.drag,R=T.launch*F,_=T.side*(T.width+T.spread*F+O*Fo(V)),N=T.lift*F+O*(1-z0(V))-D+.22*j*Fo(E),I=T.x+T.fx*R-T.fz*_+j*(.76+.41*Fo(E*.81)),L=T.z+T.fz*R+T.fx*_+.48*j*z0(E),P=T.y+T.height+N;if(P<T.y||(C.x-I)**2+(C.z-L)**2>73**2){T.life=0;continue}const q=$.count++;i.position.set(I,P,L);const U=oa(1,.18+17*j,(T.life-j)*3.7,(P-T.y)*4);i.scale.setScalar(T.span*U),i.rotation.set(E,.44*Fo(E*.73)-Math.atan2(T.fx,-T.fz),T.side*V+.47*Fo(E),"YXZ"),i.updateMatrix(),$.setMatrixAt(q,i.matrix),$.setColorAt(q,T.color)}$.visible=$.count>0||v,$.visible&&($.instanceMatrix.needsUpdate=$.instanceColor.needsUpdate=!0)}v=!1}function k(w,z){const C=a(w.x,w.z);if(!(Mc(C,s(w.x,w.z))<.15))for(let M=0;M<oa(335,18+z*6);M++){const A=m()*el,b=Fo(A),$=z0(A),S=m()*oa(32,z),T=w.x+b*S,j=w.z+$*S;h(m()<.29?Mi:m()<C?Na:Ta,T,t(T,j),j,b,$,M%2?1:-1,6+m()*19,1,0,!0)}}return{update:y,reset:g,strike:k,stats:()=>({petals:r[0].mesh.count,leaves:r[1].mesh.count,emitted:p})}}const{sin:k0,cos:ol,abs:Bs,PI:Vi}=Math;function f5(e,t){const o=new He,s=[],a=[],n=[],r={value:0};for(let p=0;p<=340;p++){const d=74+p*.48,u=Ua(d);for(let m=-1;m<=1;m+=2)s.push(u+m*2.25,0,d),n.push(m,d);const f=p*2;p&&a.push(f-2,f,f+1,f-2,f+1,f-1)}const c=new Se(s,3);o.setAttribute("position",c),o.setAttribute("uv",new Se(n,2)),o.setIndex(a);function i(){for(let p=0;p<c.count;p++){const d=c.getZ(p),u=Ua(d);c.setY(p,Math.min(of(d)+.13,t(u,d)+1.03))}c.needsUpdate=!0,o.computeBoundingSphere()}i();const l=new lt(o,new Kt({uniforms:{time:r},transparent:!0,depthWrite:!1,side:Ee,vertexShader:`
      varying vec2 v;
      varying vec3 eyeRay;
      void main(){
        v=uv;
        eyeRay=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float time; const float inkStyle = INK_SURFACE;
      varying vec2 v;
      varying vec3 eyeRay;
      void main(){
        float z=v.y+time*.83;
        vec2 p=vec2(v.x*2.2,z);
        if (inkStyle>.5) {
          // Broken streaks of reflected sky bend as the current passes the
          // banks. Fade the thin strokes into the wash at grazing angles.
          float bank=abs(v.x);
          float mask=smoothstep(74.,93.,v.y)*(1.-smoothstep(209.,235.,v.y));
          float bend=sin(p.x*2.7+p.y*1.45)+.6*sin(p.x*6.1-p.y*.81+time);
          float phase=p.y*5.6+.66*bend+.33*sin(p.y*2.3+p.x*7.);
          float streak=.67*cos(phase)+.33*cos(p.x*5.2+z*1.3-time);
          float tint=.42*sin(p.x*2.1+p.y*1.34)+.3*bend+.21*sin(v.y*.77);
          float blur=min(.55,fwidth(phase)*.28);
          vec3 body=mix(vec3(.01,.095,.155),vec3(.019,.227,.254),smoothstep(-.22,.02,tint));
          body=mix(body,vec3(.051,.37,.337),smoothstep(.45,.68,tint));
          body=mix(body,vec3(.198,.46,.427),smoothstep(.32-blur,.47+blur,streak));
          float edge=abs(bank-.67-.055*bend);
          float foam=(1.-smoothstep(.012,.056,edge))*smoothstep(-.22,.37,streak);
          float ripple=smoothstep(.79-blur,.92+blur,streak)*(1.-blur);
          float gold=smoothstep(.39,.82,tint)*smoothstep(.74,.95,streak);
          #if CEL_SURFACE
            // A thread of foam is only a few centimetres wide. Fade it
            // before it falls between samples and keep the slower current.
            float footprint=max(.0027/gl_FragCoord.w,max(length(dFdx(p)),length(dFdy(p))));
            foam*=1.-smoothstep(.035,.18,footprint);
            ripple*=1.-smoothstep(.07,.34,footprint);
            float current=.5+.5*sin(v.y*.77+.7*time+v.x*1.8);
            vec3 broad=mix(vec3(.016,.17,.203),vec3(.085,.32,.311),current);
            body=mix(body,broad,smoothstep(.08,.5,footprint));
          #endif
          vec3 gleam=mix(vec3(.58,.89,.9),vec3(.982,.866,.49),gold);
          vec3 color=mix(body,gleam,max(foam,ripple));
          gl_FragColor=vec4(color,mask*(.83+.16*max(foam,ripple))*(1.-smoothstep(.72,1.,bank)));
          return;
        }
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        float fine=1.-smoothstep(.032,.19,footprint);
        float chop=fine*(.28*sin(p.x*22.+p.y*11.+time)+.22*cos(p.y*23.-p.x*12.));
        z+=.18*sin(p.x*4.2+p.y*1.9)+.25*chop+fine*.04*sin(46.*p.x-26.*p.y);
        float a=sin(z*8.+v.x*4.+sin(3.8*z-v.x*6.));
        float b=sin(z*13.+v.x*5.-time*3.+1.7*sin(v.x*8.+z));
        float c=sin(z*4.5-time*1.6+v.x*13.+b);
        float fade=smoothstep(74.,93.,v.y)*(1.-smoothstep(209.,235.,v.y));
        float resolve=1.-smoothstep(.09,.39,footprint);
        float crest=smoothstep(.68,.97,.36*a+.32*b+.32*c)*resolve;
        float bank=abs(v.x+.056*sin(v.y*2.21)+.057*c*resolve);
        float shoal=smoothstep(.18,.89,bank);
        // Stationary gravel under the shallows, distorted by the moving surface.
        vec2 gravel=vec2(p.x,v.y)*vec2(6.,4.6)+.13*vec2(b,c);
        gravel+=.27*sin(gravel.yx*1.31+sin(gravel));
        float stones=1.-smoothstep(.28,.54,length(fract(gravel)-.5));
        vec3 bed=mix(vec3(.03,.18,.173),vec3(.29,.34,.235),stones*fine);
        vec3 col=mix(vec3(.012,.134,.155),bed,shoal);
        col*=.85+.24*chop+.14*sin(p.x*4.+v.y*1.75)+.23*sin(v.y*.39);
        float reflection=pow(1.-abs(normalize(eyeRay).y),3.);
        vec3 reflected=mix(vec3(.052,.239,.193),vec3(.52,.81,.94),.46+.28*a*resolve+.21*sin(v.y*.56));
        col=mix(col,reflected,.13+.77*reflection);
        float froth=(1.-smoothstep(.008,.067,abs(bank-.65-.035*b)))*smoothstep(.06,.79,a)*resolve;
        col+=vec3(.67,.99,1.04)*(crest+.54*froth+.09*fine*smoothstep(.3,.75,b)*smoothstep(.3,.8,c));
        gl_FragColor=vec4(col,fade*(.75-.22*shoal+.23*max(reflection,crest))*(1.-smoothstep(.72,1.,bank)));
      }`}));return rr(Go(l.material)),l.name="青岚·浅濑",e.add(l),{time:r,settle:i}}function nl(e){const t=[],o=[],s=(r,c,i,l)=>{t.push(...r,...c,...i);for(const p of[l*.57,l,l*1.28])o.push(.79*p,p,.82*p)},a=e?7:14;for(let r=0;r<a;r++){const c=2.4*r,i=.51+.45*(r%4)/3,l=(e?.82:.41)*i,p=(d,u=0,f=0)=>[ol(c)*l*d+k0(c)*u,i*((e?1.61:1.27)*d-(e?1.22:.61)*d*d)+f,k0(c)*l*d-ol(c)*u];if(e)for(let d=0;d<8;d++){const u=.09+.11*d,f=(.027+.115*Math.sin(u*Vi))*(1.14-.45*u);s(p(u,-.009),p(u,.009),p(u+.2),.9);for(let m of[-1,1]){const h=p(u+.12,m*f,.021);s(p(u),p(u+.102),h,.65+.72*u),s(p(u+.073),p(u+.127,m*f*.6,.035),h,.62+.61*u)}}else{const d=(u,f)=>{const m=(.019+.021*i)*f*Math.sin(u*Math.PI);return p(u*(.73+u*.66),m,-(.25+.12*k0(c))*i*u**3+m*.42)};for(let u=0;u<4;u++){const f=u*.25,m=.34+.84*f;u&&s(d(f,1),d(f,-1),d(f+.25,1),m),u<3&&s(d(f,-1),d(f+.25,1),d(f+.25,-1),m+.1)}}}const n=new He;return n.setAttribute("position",new Se(t,3)),n.setAttribute("color",new Se(o,3)),n.computeVertexNormals(),n}function u5(){const t=new Uint8Array(16384);for(let s=0;s<4096;s++){const a=Math.hypot(s%64-32,Math.floor(s/64)-32)/32;t.set([255,190,74,255*Math.pow(Math.max(0,1-a),3.6)],s*4)}const o=new xo(t,64,64);return o.magFilter=vo,o.needsUpdate=!0,new n3({map:o,transparent:!0,blending:s3,depthWrite:!1})}function Zr(e,t=!1){const o=t?`
    float tip=clamp(diffuseColor.g*1.7,0.,1.);
    float value=.45*light+.47*tip+.14*up;
    vec3 jade=mix(vec3(.008,.061,.072),vec3(.021,.186,.106),smoothstep(.14,.235,value));
    jade=mix(jade,vec3(.127,.346,.089),smoothstep(.365,.46,value));
    jade=mix(jade,vec3(.388,.54,.098),smoothstep(.63,.72,value));
    jade=mix(jade,vec3(.768,.734,.248),smoothstep(1.05,1.25,value)*tip);
    outgoingLight=jade*(.78+.27*tip);
  `:`
    float value=.56*light+.37*up+.36*dye;
    vec3 granite=mix(vec3(.018,.05,.069),vec3(.079,.138,.145),smoothstep(.095,.185,value));
    granite=mix(granite,vec3(.265,.313,.241),smoothstep(.51,.625,value));
    granite=mix(granite,vec3(.521,.492,.318),smoothstep(.93,1.02,value));
    float moss=smoothstep(.049,.128,diffuseColor.g-diffuseColor.b);
    granite=mix(granite,granite*vec3(1.03,1.17,.52),moss);
    float maple=smoothstep(.086,.29,diffuseColor.r-diffuseColor.g);
    outgoingLight=mix(granite,diffuseColor.rgb*(.71+.38*smoothstep(.21,.52,value)),maple);
  `;e.fragmentShader=`const float inkStyle = INK_SURFACE;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      if (inkStyle>.5) {
        vec3 weights=vec3(.23,.69,.08);
        float dye=dot(diffuseColor.rgb,weights);
        float light=min(1.56,dot(reflectedLight.directDiffuse,weights)/max(.013,dye));
        float up=dot(normal,viewMatrix[1].xyz);
        ${o}
      }
      #include <opaque_fragment>
    `)}function d5(e,t,o){const s=new Map,a=new Dt,n=new pe(1.2,0,1.2);for(const i of t){const{mesh:l,list:p,g:d,m:u}=i,f=new Dt;d.computeBoundingBox(),l.instanceMatrix.setUsage(oo),l.instanceColor.setUsage(oo);for(const m of p){const h=m.matrix.elements,g=Math.floor(h[12]/3)+":"+Math.floor(h[14]/3);let x=s.get(g);x||(x={box:new Dt,visible:!0,batches:new Set},s.set(g,x)),a.copy(d.boundingBox).applyMatrix4(m.matrix),u.vertexColors&&a.expandByVector(n),f.union(a),x.box.union(a),x.batches.add(i),m.cell=x}l.boundingSphere=f.getBoundingSphere(new ur)}const r=new Zo,c=new a3;return i=>{for(let l=e;l;l=l.parent)if(!l.visible)return;e.updateWorldMatrix(!0,!1),r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(r,i.coordinateSystem,i.reversedDepth);for(const l of s.values()){const p=c.intersectsBox(l.box);if(p!==l.visible){l.visible=p;for(const d of l.batches)d.dirty=!0}}for(const l of t){if(!l.dirty)continue;const{mesh:p,list:d}=l;p.count=0;let u=!1;for(const f of d){const m=f.cell.visible?p.count++:-1;m!==f.index&&(f.index=m,!(m<0)&&(p.setMatrixAt(m,f.base.lost?o:f.matrix),p.setColorAt(m,f.color),u=!0))}u&&(p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0),l.dirty=!1}}}function p5(e,t){const o=new jo,s=f5(o,t);o.name="青岚·涧草",e.add(o);let a=8532;const n=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,r=[],c=[],i=new Dn,l=(b,$)=>{const S={g:b,m:$,list:[]};return c.push(S),S},p=new mo({side:Ee});p.onBeforeCompile=b=>Zr(b);const d=new mo({side:Ee,vertexColors:!0,emissive:528643}),u={value:new Te},f={value:new ho};d.onBeforeCompile=b=>{Zr(b,!0),Object.assign(b.uniforms,{draft:u,wind:f,brookTime:s.time}),b.vertexShader=`
      uniform vec4 draft;
      uniform vec2 wind;
      uniform float brookTime;
    `+b.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 base=instanceMatrix[3].xz;
      vec2 q=base-draft.xy, side=vec2(-wind.y,wind.x);
      float along=dot(q,wind);
      float across=dot(q,side);
      float wake=draft.z*(1.-smoothstep(.5,5.4,abs(across)))*
             smoothstep(-12.,-3.,along)*(1.-smoothstep(0.,3.3,along));
      float rustle=sin(.69*base.x+1.1*base.y-2.51*brookTime)
              +.46*sin(4.57*base.x+3.37*base.y-5.*brookTime);
      float lift=smoothstep(0.,.66,position.y);
      vec2 bend=lift*lift*(wake*(side*sign(across)*.69+wind*.26)+vec2(.062,.027)*rustle);
      transformed.xz+=vec2(dot(instanceMatrix[0].xz,bend),dot(instanceMatrix[2].xz,bend))
                       / max(.03,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));
      transformed.y*=1.-wake*.44*lift;
    `)};const m=l(nl(!0),d),h=l(nl(!1),d),g=l(Cc(!0),p),x=l(new fr(1,0),p);x.m=new mo({side:Ee}),x.m.onBeforeCompile=b=>{Zr(b),b.vertexShader=`varying vec3 localRock;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localRock=position;`),b.fragmentShader=`varying vec3 localRock;
`+b.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if (inkStyle<.5) {
      float n=sin(localRock.x*24.+localRock.z*13.+sin(localRock.y*17.));
      float g=sin(localRock.x*58.-localRock.z*88.+localRock.y*9.+n);
      float vein=sin(localRock.x*8.+localRock.z*4.+.3*g+.78*n);
      diffuseColor.rgb*=.81+.13*n+.095*g+.12*vein+.31*smoothstep(.94,1.,vein);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.47,.89,.24),smoothstep(.66,1.15,abs(localRock.x)+.21*g));
      }
    `)};for(const b of[p,d,x.m])Go(b);const v=l(new p1,p),y=l(new Ql(.86,1,1,8),p),k=l(new p1,new Z0({color:new Pe(5.6,2.41,.49)}));function w(b,$){const S={x:b,z:$,y:t(b,$),lost:!1,parts:[]};return r.push(S),(T,j,F,V,O,E,D=0,R=0,_=0,N=0)=>{i.position.set(b+R,S.y+j,$+_),i.rotation.set(N,D,0),i.scale.set(F,V,O),i.updateMatrix();const I={matrix:i.matrix.clone(),color:new Pe(E),type:T,index:T.list.length,base:S};T.list.push(I),S.parts.push(I)}}const z=[10078261,6725166,4819230,8959809,4623192,6657314];for(let b=0;b<3780;b++){const $=67+n()*159,S=n()>.5?1:-1,T=tn($)+S*(1.04+n()**1.5*10.5);if(Bs(T-Ua($))<1.55)continue;const j=b%4===0,F=(.69+n()*1.19)*(Bs(T-tn($))<1.63?.68:1+.16*k0(T+$*.3));w(T,$)(j?m:h,-.068,F,F*(j?1.48:1.19),F,z[b%6],n()*Vi*2)}for(let b=0;b<1710;b++){const $=74+152*n(),S=b%3!==0,T=S?Ua($)+(n()-.5)*6:tn($)+(n()-.5)*6.3,j=S?.043+.39*n()**2:.034+.13*n();w(T,$)(x,0,j,j*(S?.65:.34),j*.8,[7960163,4740692,8681566,7567703][b%4],n()*Vi)}for(let b=0;b<296;b++){const $=83+n()*143,S=(b%2?-1:1)*(.81+n()*1.33),T=Ua($)+S,j=.12+n()**1.72*.59;w(T,$)(x,Math.max(0,of($)-t(T,$)-j*.16),j,.69*j,j*.81,[5991008,7044165,5333347,6714969][b%4],n()*Vi)}for(let b=0;b<185;b++){const $=81+b*.75,S=tn($)+(n()-.5)*1.26;k0($*.19)+n()>.52||w(S,$)(x,-.075,.5+.53*n(),.168,.55+n()*.43,b%2?8419686:7106910,n()*.73)}for(let b=0;b<1816;b++){const $=71+155*n(),S=tn($)+(n()-.5)*7,T=.041+n()*.083;w(S,$)(g,.052,T,T,T,[11691044,15969066,12666129,14449961,9147699][b%5],n()*6)}const C=u5();for(const[b,$]of[[183,-1],[161,1],[131,-1],[107,1],[82,-1],[81,1]]){const S=tn(b)+$*3.02,T=w(S,b),j=4673346,F=8553556,V=8683108;T(v,.05,1.15,.51,1.15,j),T(v,.32,.96,.13,.96,F),T(y,.73,.26,.82,.26,V),T(y,.54,.34,.14,.34,j),T(y,1.07,.37,.21,.37,j),T(v,1.2,.94,.165,.94,F),T(k,1.6,.47,.58,.47,16776651);for(const E of[-1,1])for(const D of[-1,1])T(v,1.6,.086,.65,.086,j,0,.29*E,.29*D),T(v,1.6,.032,.65,.032,j,0,.13*E,.27*D),T(v,1.6,.032,.65,.032,j,0,.27*E,.13*D);T(v,1.89,.89,.13,.89,j);for(let E=0;E<6;E++)T(v,2+E*.058,1.24-E*.176,.097,1.24-E*.176,E%2?j:F);T(y,2.43,.142,.27,.142,V);const O=new o3(C);O.position.set(S,t(S,b)+1.6,b+.43),O.scale.setScalar(2.95),o.add(O),r.at(-1).flare=O}for(const b of c){b.mesh=new ds(b.g,b.m,b.list.length),b.mesh.receiveShadow=!0;for(const $ of b.list)b.mesh.setMatrixAt($.index,$.matrix),b.mesh.setColorAt($.index,$.color);o.add(b.mesh)}const M=new Zo().makeScale(0,0,0);function A(b,$){s.settle();for(const S of r){if(b&&(S.x-b.x)**2+(S.z-b.z)**2>($*1.65+4)**2)continue;const T=b?Bs(t(S.x,S.z)-S.y)>.12:!1;if(T!==S.lost){S.lost=T,S.flare&&(S.flare.visible=!T);for(const j of S.parts){if(j.index<0)continue;const F=j.type.mesh;F.setMatrixAt(j.index,T?M:j.matrix),F.instanceMatrix.needsUpdate=!0}}}}return{cull:d5(o,[m,h,g,x],M),update(b,$,S,T){const j=Math.hypot(T.x,T.z);j>1&&f.value.set(T.x/j,T.z/j),u.value.set(S.x,S.z,Math.min(1,j/21)*Math.max(0,Math.min(1,(5-(S.y-t(S.x,S.z)))/3)),0),o.visible=Bs(S.x-Lt)<144&&Bs(S.z-149)<184,s.time.value=$},strike(b,$){Bs(b.x-Lt)<$*1.8+26&&Bs(b.z-149)<$*1.8+88&&A(b,$)},reset(){A(null,0)}}}function*h5(e,t,o){const s=new jo;s.name="花溪";const a=Gu(s,e,t,o);yield;const n=yield*o5(s,e),r=a5(s,e),c=t2(s,e),i=p5(s,e);yield;const l=[a,n,r,c,i];return{root:s,warm:r.warm,cull:i.cull,height:a.height,carve:a.carve,aim:a.aim,collide:a.collide,harvest(p,d,u,f){a.harvest(p,d,u),n.harvest(p,d,u,f)},update(p,d,u,f,m,h){const g=Math.abs(u.x-Lt)<1230&&Math.abs(u.z+360)<1290;if(!(!g&&!s.visible)){s.visible=g;for(const x of l)x.update(p,d,u,f,m,h)}},strike(p,d,u,f){if(Math.abs(p.x-Lt)>829+d)return!1;const m=a.pavilionDown;for(const h of l)h.strike(p,d,u,f);return!m&&a.pavilionDown},reset(){for(const p of l)p.reset()},stats(){return{active:s.visible,...a.stats(),...n.stats(),...c.stats(),flowers:r.stats()}}}}const ms=8,{floor:Si,ceil:m5,abs:sl,max:al,hypot:g5}=Math,Xr=(e,t)=>e+":"+t;function v5(e,t,o,s,a){const n=t*ms,r=new Map,c=new Set;let i=1/0,l=1/0,p=0,d=[];function u(y,k,w=!1){const z=r.get(Xr(Si(y/ms),Si(k/ms)));z&&(z.mesh&&c.add(z),w&&(z.stale=!0,p=0))}const f=new Map;function m(y){const{a:k,b:w,mesh:z,n:C}=y,M=z.geometry.index;f.has(C)||f.set(C,M.array.slice()),y.full=f.get(C);const A=C/ms,b=A*6;let $=0;for(let S=0;S<ms;S++)for(let T=0;T<ms;T++)if(!o.has(Xr(k*ms+T,w*ms+S)))for(let j=0;j<A;j++){const F=((S*A+j)*C+T*A)*6;M.array.set(y.full.subarray(F,F+b),$),$+=b}z.visible=$>0,z.geometry.setDrawRange(0,$),M.needsUpdate=!0}function h(y){y.mesh&&(e.remove(y.mesh),y.mesh.geometry.dispose()),c.delete(y),r.delete(y.key)}function g(y,k,w){i=y,l=k,p=w,d=[];const z=m5(w/n)+1,C=Si(y/n),M=Si(k/n);for(let A=C-z;A<=C+z;A++)for(let b=M-z;b<=M+z;b++){const $=Xr(A,b),S=r.get($),T=al(0,sl(y-(A+.5)*n)-.5*n),j=al(0,sl(k-(b+.5)*n)-.5*n),F=g5(T,j);if(F>w)continue;const V=F<3e3+((S==null?void 0:S.n)===32?320:0)?32:F<6100+((S==null?void 0:S.n)===16?480:0)?16:8;S&&(S.keep=!0),((S==null?void 0:S.n)!==V||S.stale)&&d.push({key:$,a:A,b,n:V,d:F,resolution:V})}for(const A of r.values())A.keep?A.keep=!1:h(A);d.sort((A,b)=>b.d-A.d)}function x(y,k,w){(p!==w||(y-i)**2+(k-l)**2>150**2)&&g(y,k,w);const z=performance.now()+1.45;for(let C=0;d.length&&C<12&&(C===0||performance.now()<z);C++){const M=d.pop(),A=r.get(M.key);A&&h(A);const b=s(M.a,M.b,M.n,n);M.mesh=b,r.set(M.key,M),b&&(b.name="远山 "+M.key,b.receiveShadow=!1,e.add(b),a(M,r,n),M.d<3e3&&c.add(M))}for(const C of c)m(C);c.clear()}function v(){for(const y of r.values())h(y);i=1/0}return{update:x,changed:u,reset:v}}function Hc(e,t=e.index.array){const o=e.attributes.position.array;e.attributes.normal||e.setAttribute("normal",new Zt(new Float32Array(o.length),3));const s=e.attributes.normal.array;s.fill(0);for(let a=0;a<t.length;a+=3){const n=t[a]*3,r=t[a+1]*3,c=t[a+2]*3,i=o[n]-o[r],l=o[n+1]-o[r+1],p=o[n+2]-o[r+2],d=o[c]-o[r],u=o[c+1]-o[r+1],f=o[c+2]-o[r+2],m=u*p-f*l,h=f*i-d*p,g=d*l-u*i;s[n]+=m,s[n+1]+=h,s[n+2]+=g,s[r]+=m,s[r+1]+=h,s[r+2]+=g,s[c]+=m,s[c+1]+=h,s[c+2]+=g}for(let a=0;a<s.length;a+=3){const n=s[a],r=s[a+1],c=s[a+2],i=1/(Math.sqrt(n*n+r*r+c*c)||1);s[a]*=i,s[a+1]*=i,s[a+2]*=i}e.attributes.normal.needsUpdate=!0}const{sin:Mn,cos:q0,PI:Za,abs:x5}=Math;function y5(e){const t=[[5.4,-.9],[5,2.56],[5.46,2.58],[5.46,3.16],[2.48,4.32],[1.23,5.46],[.98,5.78]],o=(a,n)=>[Mn(a*Za/6)*t[n][0],t[n][1],q0(a*Za/6)*t[n][0]],s=[0,5.73,0];for(let a=0;a<12;a++){for(let n=0;n<6;n++){const r=[Hi,go,Xt,js,js,go][n],c=a%2?.94:1.12;e(o(a,n),o(a+1,n),o(a+1,n+1),o(a,n+1),r,1,n===0?[.48,.48,1,1]:c)}e(o(a,6),o(a+1,6),s,s,Ds)}}function w5(e){const t=[[1,0],[1.06,.136],[.99,.16],[.99,.46],[.92,.72],[.71,.96],[.36,1.19],[.09,1.44],[.03,1.61]],o=(s,a)=>{const[n,r]=t[a],c=Za*s/16,i=n*(s%2?1:.958);return[Mn(c)*i,r,q0(c)*i]};for(let s=0;s<32;s++)for(let a=0;a<8;a++)e(o(s,a),o(s+1,a),o(s+1,a+1),o(s,a+1),a===0||a>=6?go:a===1?Xt:js,1,s%2?1.18:.76)}function b5(e){for(let t=0;t<4;t++){const o=t*Za/2,s=t%2?4.25:5.97,a=t%2?5.97:4.25,n=(i,l,p)=>[i*q0(o)+(a+p)*Mn(o),l,(a+p)*q0(o)-i*Mn(o)],r=(i,l,p,d,u,f,m,h)=>e(n(i,p,u),n(l,p,u),n(l,d,u),n(i,d,u),f,m,h),c=s+.58;r(-c,c,-.92,.62,.58,rs,4,[.41,.41,1,1]),e(n(-c,.62,.58),n(c,.62,.58),n(s,.62,0),n(-s,.62,0),rs,5),r(-s,s,.62,1.58,0,ot,4,.8),r(-s,s,1.58,3.94,0,gr,t%2?4:6,[1,1,.43,.43]);for(let i=0;i<4;i++){const l=-s+.18+(s-.18)*i*2/3;r(l-.21,l+.21,.62,4.16,.18,ot,1,[.65,.65,1.44,1.44]),(i===0||i===3)&&e(n(l-.21,.62,0),n(l-.21,.62,.18),n(l-.21,4.16,.18),n(l-.21,4.16,0),ot)}r(-c,c,3.94,4.41,.58,Xt,9,.92),r(-c,c,4.41,4.53,.58,go,4),e(n(-s,3.94,0),n(s,3.94,0),n(c,3.94,.58),n(-c,3.94,.58),Ds,4,.53)}e([-6.55,-.92,-4.83],[6.55,-.92,-4.83],[6.55,-.92,4.83],[-6.55,-.92,4.83],rs,3,.54)}function z5(e){for(let t=0;t<4;t++){let s=function(a,n,r=0){const c=8-n*3.94,i=6*(1-n),l=2.27*n*n+1.18*n+1.16*x5(a)**4*(1-n)**2+r;return[[c*a,l,i],[c,l,-i*a],[-c*a,l,-i],[-c,l,i*a]][t]};const o=t%2?2:4;for(let a=0;a<o;a++){const n=a*2/o-1,r=(a+1)*2/o-1,c=s(n,0,-.33),i=s(r,0,-.33),l=[0,-.23,0];e(c,i,s(r,0),s(n,0),Xt,3,.96),e(i,c,l,l,Ds,2,.53);for(let p=0;p<2;p++){const d=p/2,u=(p+1)/2,f=s(r,u);e(s(n,d),s(r,d),f,t%2&&p?f:s(n,u),js,3,[1.23,1.23,.94,.94])}}for(let a=0;a<2;a++){const n=a/2,r=(a+1)/2;e(s(.932,n,.1),s(1,n,.1),s(1,r,.1),s(.932,r,.1),go)}}for(const t of[-1,1]){const o=(s,a,n)=>[s*t,a,n*t];e(o(-4.25,3.4,.22),o(4.25,3.4,.22),o(4.25,3.84,.22),o(-4.25,3.84,.22),Xt,8),e(o(0,3.84,.22),o(4.25,3.84,.22),o(4.25,3.84,-.22),o(0,3.84,-.22),go),e(o(4,3.38,0),o(5.25,4.19,0),o(5.39,4.84,0),o(4,3.88,0),go)}}function k5(e){const t=[[0,1],[.045,1.04],[.14,.98],[.18,.82],[.44,.74],[.52,.59],[.74,.45],[.95,.095],[1,0]],o=24,s=[0,0,0],a=[.09,-1,0];function n(r,c){const[i,l]=t[c];if(!l)return a;const p=r*2*Za/o,d=l*(1+(.06+.09*i)*Mn(7*p)+.07*Mn(11*p+i*3));return[d*Mn(p)+i*.09,-i+.06*Mn(5*p+i*3)*Mn(i*Za),d*q0(p)]}for(let r=0;r<o;r++){e(n(r,0),n(r+1,0),s,s,rs,2,1.21);for(let c=0;c<t.length-1;c++){const i=(1.3-.106*c)*(.84+.23*Mn(17*r+1.3*c));e(n(r,c+1),n(r+1,c+1),n(r+1,c),n(r,c),rs,1,i)}}}const{sin:Ts,cos:cs,PI:_s,abs:M5}=Math,S5=16777215,A5=["茶","药","布","器","鱼","书","粮","宝","殿","阁","宫","堂"],il=["听潮茶舍","百草堂","锦云织坊","青瓷行","鲜鱼市","风雅书局","丰年米行","山海博物馆","凌霄殿","观星阁","承璧宫","静心堂"];function C5(e){return(A5.indexOf(e)+1)*65536}function $5(){if(typeof document>"u")return new Lc;const e=E2()?.5:1,t=document.createElement("canvas");t.width=2048*e,t.height=480*e;const o=t.getContext("2d");e!==1&&o.scale(e,e);for(let a=0;a<il.length;a++){o.save(),o.translate(a%4*512,Math.floor(a/4)*160),o.fillStyle=a===7?"#482727":"#1b3537",o.fillRect(0,0,512,160),o.strokeStyle="#ce9c57",o.lineWidth=8,o.strokeRect(7,7,498,146),o.lineWidth=2,o.strokeRect(17,17,478,126);for(const n of[29,483])for(const r of[29,131])o.beginPath(),o.arc(n,r,12,0,_s*2),o.stroke();o.fillStyle="#ffda8c",o.textAlign="center",o.textBaseline="middle",o.font='bold 93px STKaiti, KaiTi, "Noto Serif SC", serif',o.fillText(il[a],256,85,417),o.restore()}const s=new pr(t);return s.colorSpace=Kl,s.anisotropy=4,s}function T5(){const{paint:e,detail:t}=Yi(),o=$5(),s=new G0({vertexColors:!0,side:Ee,name:"七境 · 金漆彩画"});return s.addEventListener("dispose",()=>o.dispose()),s.customProgramCacheKey=()=>"settlement-craft-1",s.onBeforeCompile=a=>{Object.assign(a.uniforms,{craftPaint:{value:e},craftDetail:{value:t},craftSigns:{value:o}}),a.vertexShader=`attribute vec3 craft; varying vec3 craftUV;
`+a.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
      craftUV=craft;
      #ifdef USE_INSTANCING_COLOR
        // A facade's timber gets its regional hue from the instance. Paper,
        // bronzework, tile trim and stone keep their own mineral pigments.
        if(craft.z==12.) {
          float id=max(0.,floor(instanceColor.r*3294.6+.5)-1.);
          craftUV.xy=(vec2(mod(id,4.),2.-floor(id*.25))+craft.xy)/vec2(4.,3.);
        }
        if(craft.z==3.){
          vec3 spans=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
          vec2 dims=abs(normal.y)>.9?spans.xz:vec2(abs(normal.x)>.9?spans.z:spans.x,spans.y);
          craftUV.xy*=max(vec2(1.),dims/3.2);
        }
        if(craft.z!=0. && craft.z!=3. && craft.z!=4. && craft.z!=10.) vColor.rgb=color.rgb;
      #endif`),a.fragmentShader=`
      varying vec3 craftUV;
      uniform highp sampler2DArray craftPaint;
      uniform highp sampler2DArray craftDetail;
      uniform sampler2D craftSigns;
    `+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 key=vec3(craftUV.xy,min(11.,craftUV.z));
      vec4 glaze=texture(craftDetail,key);
      vec3 dye=texture(craftPaint,key).rgb;
      if(abs(craftUV.z-10.)<.1){
        // The crane and gilt border retain their thread colours on all dyes.
        float motif = smoothstep(.06,.32,dye.g);
        diffuseColor.rgb=mix(diffuseColor.rgb*(.84+.35*dye.r),dye,motif);
        totalEmissiveRadiance+=diffuseColor.rgb*(.08+.21*motif);
        dye=vec3(1.);
      }else if(craftUV.z>11.5){
        dye=texture2D(craftSigns,craftUV.xy).rgb;
        glaze=vec4(.5,.5,.37,.31);
        totalEmissiveRadiance+=dye*.26;
      }else if(abs(craftUV.z-4.)<.1){
        dye=vec3(dot(dye,vec3(1.3,4.85,1.7)));
      }else if(abs(craftUV.z-6.)<.1){
        totalEmissiveRadiance+=dye*diffuseColor.rgb*vec3(.42,.24,.11);
      }
      diffuseColor.rgb*=dye;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=max(.53,glaze.b);").replace("#include <metalnessmap_fragment>","float metalnessFactor=glaze.a;").replace("#include <normal_fragment_maps>",`
        vec3 axisU=cross(dFdy(-vViewPosition),normal), axisV=cross(normal,dFdx(-vViewPosition));
        vec2 du=dFdx(craftUV.xy),dv=dFdy(craftUV.xy);
        vec3 tangent=axisU*du.x+axisV*dv.x, bitangent=axisU*du.y+axisV*dv.y;
        vec2 bump=glaze.xy*2.-1.;
        normal=normalize(normal+faceDirection*(tangent*bump.x+bitangent*bump.y)
          *inversesqrt(max(1e-18,max(dot(tangent,tangent),dot(bitangent,bitangent)))));`)},Fc(s)}function wo(e){const t=[],o=[],s=[],a=[],n=new Pe;function r(i,l,p,d,u,f=1,m=1,h=S5){const g=t.length/3,x=Array.isArray(f)?f:[0,0,f,0,f,1,0,1];n.setHex(h);let v=0;for(const y of[i,l,p,d]){const k=Array.isArray(m)?m[v]:m;t.push(...y),o.push(x[2*v],x[2*v+1],u),s.push(n.r*k,n.g*k,n.b*k),v++}a.push(g,g+1,g+2),p!==d&&a.push(g,g+2,g+3)}e(r);const c=new He;return c.setAttribute("position",new Se(t,3)),c.setAttribute("color",new Se(s,3)),c.setAttribute("craft",new Se(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function P5(e){for(let t=0;t<4;t++){const o=t*_s/2,s=(a,n)=>[a*cs(o)+.5*Ts(o),n,.5*cs(o)-a*Ts(o)];e(s(-.5,-.5),s(.5,-.5),s(.5,.5),s(-.5,.5),rs,1,[.69,.69,1.09,1.09])}for(const t of[-1,1])e([-.5,t*.5,t*.5],[.5,t*.5,t*.5],[.5,t*.5,-t*.5],[-.5,t*.5,-t*.5],rs)}function j5(e){for(let t=0;t<4;t++){const o=t*_s/2,s=(n,r,c=.5)=>[n*cs(o)+c*Ts(o),r,c*cs(o)-n*Ts(o)],a=(n,r,c,i,l,p,d=1)=>e(s(n,c,l),s(r,c,l),s(r,i,l),s(n,i,l),p,1,d);for(let n=0;n<5;n++){const r=n/5-.5;a(r,r+.2,0,1,.5,ot,[.55,.75,1.1,.89])}for(const n of[-.5,.416])a(n,n+.084,0,1,.505,ot,.61);for(const n of[0,.902]){a(-.5,.5,n,n+.098,.51,ot,1.24);for(const r of[-.465,.43])a(r,r+.035,n+.022,n+.069,.519,go)}e(s(-.42,.1,.506),s(-.31,.1,.506),s(.42,.9,.506),s(.31,.9,.506),ot,1,.76),t%2===0&&(a(-.082,.082,.73,1,.517,go,.72),a(-.035,.035,.74,.9,.525,ot,.28))}for(let t=0;t<5;t++){const o=t/5-.5;e([o,1,.5],[o+.2,1,.5],[o+.2,1,-.5],[o,1,-.5],ot,1,[.71,1,1,.71])}for(const t of[-.38,.29])e([t,1.008,.5],[t+.09,1.008,.5],[t+.09,1.008,-.5],[t,1.008,-.5],ot,1,.53);e([-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],ot)}function D5(e){const t=[[0,.62],[.39,1],[.61,.98],[.72,.9],[.87,.52],[.98,.63]],o=(s,a)=>[Ts(s)*t[a][1],t[a][0],cs(s)*t[a][1]];for(let s=0;s<8;s++){const a=s*_s/4,n=a+_s/4;for(let c=0;c<t.length-1;c++){const i=c===2?Xt:c===4?go:ot;e(o(a,c),o(n,c),o(n,c+1),o(a,c+1),i,1,c===0?[.58,.58,1,1]:1.08)}const r=[0,1,0];e(o(a,5),o(n,5),r,r,ot,1,.54)}}function _5(e){for(let t=0;t<4;t++){let a=function(n,r,c=0){const i=.5*(1-.48*r),l=.5*(1-r),p=.27*r+.73*r*r+.34*M5(n)**4*(1-r)**3+c;return t===0?[i*n,p,l]:t===1?[-i*n,p,-l]:t===2?[i,p,-n*l]:[-i,p,n*l]};const o=t>1,s=o?4:6;for(let n=0;n<s;n++){const r=u=>u*(1.34-.34*u*u),c=r(2*n/s-1),i=r(2*(n+1)/s-1),l=a(c,0,-.124),p=a(i,0,-.124);e(l,p,a(i,0),a(c,0),Xt,2,.92);const d=[0,-.12,0];e(p,l,d,d,Ds,2,.56);for(let u=0;u<3;u++){const f=u/3,m=(u+1)/3,h=[a(c,f),a(i,f),a(i,m),a(c,m)];o&&u===2&&(h[3]=h[2]);const g=h.flatMap((x,v)=>[o?x[2]*9:x[0]*12,(v<2?f:m)*2.87]);e(...h,js,g,[1.16,1.16,.93,.93])}}for(let n=0;n<3;n++){const r=n/3,c=(n+1)/3;e(a(.94,r,.026),a(1,r,.026),a(1,c,.026),a(.94,c,.026),go)}}}function rl(e,t){for(let o=0;o<4;o++){const s=_s/2*o,a=o%2===0,n=a?3.36:5.38,r=a?5.38:3.36,c=(d,u,f=0)=>[d*cs(s)+(n+f)*Ts(s),u,(n+f)*cs(s)-d*Ts(s)],i=(d,u,f,m,h,...g)=>e(c(d,f,h),c(u,f,h),c(u,m,h),c(d,m,h),...g),l=a?3:2;for(let d=0;d<l;d++){const u=-r+2*r*d/l,f=u+2*r/l;if(o===0&&d===1){if(!t){i(u,f,0,3.22,-.05,ot,3,.7);for(const m of[-1,1])i(m*.11,m*1.52,.36,2.98,.01,ot,2,1.21),i(m*.22,m*1.4,.84,2.41,.02,Xt,1,.8),i(m*.06,m*.43,1.19,1.58,.04,Ec,1,1)}continue}i(u,f,0,1.02,0,ot,2,.78),i(u+.1,f-.1,.32,.99,.022,Xt,3,.64),i(u,f,1.02,3.23,0,gr,2,[1,1,.55,.55]),i(u-.08,u+.08,.15,3.23,.048,ot),o===0&&i((u+f)/2-.053,(u+f)/2+.053,.93,3.26,.044,ot)}i(-r,r,3.22,3.57,0,ot,3,.6);const p=r+.81;if(i(-p,p,3.54,3.96,1,Xt,a?12:8,.98),i(-p,p,3.95,4.03,1,go,2,.86),e(c(-p,3.54,0),c(p,3.54,0),c(p,3.54,1),c(-p,3.54,1),Ds,6,.5),a)for(let d=0;d<4;d++){const u=(r+.22)*(2*d/3-1),f=o===0?6:4,m=2*_s/f;for(let h=0;h<f;h++){const g=h*m,x=(v,y,k)=>c(u+k*Ts(v),y,.65+k*cs(v));e(x(g,0,.215),x(g+m,0,.215),x(g+m,3.14,.18),x(g,3.14,.18),ot,1,[.9,.9,1.22,1.22])}for(const h of[-1,1]){if(o===2&&h<0)continue;const g=.17*h;h>0&&e(c(u-.26,.01,.65+g),c(u+.26,.01,.65+g),c(u+.24,.32,.65+g),c(u-.24,.32,.65+g),rs),e(c(u-.22,3.11,.65+g),c(u+.22,3.11,.65+g),c(u+.73,3.58,.65+g),c(u-.73,3.58,.65+g),Xt,2)}i(u-.226,u+.226,2.94,3.12,.87,go)}}e([-6,0,4.3],[6,0,4.3],[6,0,-4.3],[-6,0,-4.3],ot,6,.56),e([-6,3.95,-4.3],[6,3.95,-4.3],[6,3.95,4.3],[-6,3.95,4.3],Ds,7,.41)}function F5(e){const t=(o,s)=>[o,s*s*-.59-s*.55+.08*cs(12*_s*o),s*4.67];for(let o=0;o<12;o++){const s=o/12-.5,a=s+1/12;for(let c=0;c<2;c++){const i=c/2;e(t(s,i),t(a,i),t(a,i+.5),t(s,i+.5),ot,1,o%2?.84:1.34)}const n=t(s,1),r=t(a,1);e([s,n[1]-.41,n[2]],[a,r[1]-.41,r[2]],r,n,Xt)}}function U5(e){e([-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0],12,[.006,.009,.994,.009,.994,.991,.006,.991])}function Cp(){return{shapes:{roof:wo(_5),gallery:wo(b5),eaves:wo(z5),crag:wo(k5),felt:wo(y5),cupola:wo(w5),ashlar:wo(P5),crate:wo(j5),jar:wo(D5),house:wo(e=>rl(e,!1)),shop:wo(e=>rl(e,!0)),awning:wo(F5),plaque:wo(U5)},material:T5()}}const I5=10117175,{sin:Do,cos:qn,PI:Ws}=Math,xe=[-1,1],we=15052117,be=6370856,Ue=12731172,Pt=13023388,M0=2438465,q5={north:[14923125,3489612,7615525,8814969],south:[14256728,4747630,11742752,13286565],inner:[15986133,3491927,8797228,13420990],outer:[11904385,3163203,7619378,4936538],fog:[15262676,3885137,6574142,12043210],grass:[16049087,10244401,5002089,11110239],west:[14986353,12282166,6698535,10708544]};function $p(e,t,o,s){const{part:a,box:n,line:r,at:c}=e,[i,l,p,d]=q5[t.region];let u=0;function f(z,C,M,A=0,b=1,$=1,S=l,T=""){u++;const j=b>2,F=T==="宝",V=!!T,O=F?"museum":T?"shop":j?"hall":$>1?"tower":"house",E=s&&(t.name!=="叠霄城"||$>1||V),D=j||F;e.group(O,()=>c(z,C,M,A,b,()=>{a("ashlar",0,-1.06,0,12.9,3.2,9.6,d),a("ashlar",0,.62,0,13.4,.4,10.1,Pt),a("ashlar",0,.27,5.6,4.8,.48,1.5,d),a("ashlar",0,.57,5.1,4.4,.34,.88,Pt);for(let R=0;R<$;R++)c(0,.8+R*5.35,0,0,1-R*.049,()=>{const _=D?11940901:p;a(V&&!R?"shop":"house",0,0,0,1,1,1,_),a("roof",0,4,0,15,3.16,10.8,S),n(0,7.18,0,8.43,.34,.48,_),E&&n(0,7.4,0,8.83,.127,.55,we);for(const N of xe)if(r(N*3.67,7.22,0,N*4.59,7.76,0,.27,we),E&&(r(N*4.59,7.73,0,N*4.47,8.14,0,.158,we),(!R||D)&&(n(N*4.62,3.31,4.55,.07,.65,.07,be),a("taper",N*4.62,2.84,4.55,.31,.67,.31,Ue),n(N*4.62,2.33,4.55,.074,.42,.074,we))),D){for(const I of xe)r(N*7.35,4.95,I*5.3,N*7.73,5.56,I*5.46,.137,we),a("cone",N*6.92,4.99,I*4.65,.119,.62,.119,I5);a("taper",N*6.03,3.81,4.27,.25,.36,.25,we)}if(!R&&(V||j)){const N=T||(t.region==="south"?"宫":t.name==="叠霄城"?"阁":"殿");n(0,3.42,4.38,4.55,1.09,.19,we),a("plaque",0,3.42,4.49,4.39,.99,1,C5(N))}});if(D)for(const R of xe){n(R*4.59,1.63,4.81,3.82,.13,.14,Ue);for(let _=0;_<6;_++)n(R*(2.85+_*.72),1.19,4.81,.103,.84,.105,be)}if(F){for(let R=0;R<3;R++){const _=R===1?1.65:1.33,N=(R-1)*3.25,I=R===1?-.89:1.66;a("ashlar",N,(.79+_)*.5,I,1.89,_-.79,1.89,Pt),n(N,_,I,2,.14,2,be),R===1?(a("hoop",N,_+1,I,1,1,1,12944193),a("hoop",N,_+1,I,.82,.82,.72,we,1.06,.63),a("stone",N,_+1,I,.25,.25,.25,we)):a("stone",N,_+.78,I,.49,.85,.52,R===0?4231047:we,.74,.34)}for(const R of xe)a("cloth",R*1.89,2.6,-3,1.6,2.69,.52,Ue)}else if(V)for(let R=0;R<3;R++){n(0,1+R*.92,-2.64,9,.16,1.1,be);for(let _=0;_<7;_++)n(_*1.21-3.59,1.36+R*.92,-2.62,1.08,.53,.77,(_+R)%2?i:10838326)}}))}function m(z,C,M,A,b,$){e.group("stall",()=>c(z,C,M,A,1,()=>{a("awning",0,4.19,-2.54,7.93,1,1,$);for(const j of xe)n(3.81*j,1.55,2.02,.17,3.1,.17,be),n(3.81*j,2.08,-2.46,.17,4.16,.17,be),n(2.48*j,.47,.87,.19,.92,.88,be),s&&(n(3.36*j,2.95,1.92,.043,.43,.043,we),a("jar",3.36*j,2.16,1.92,.24,.59,.24,j<0?13186842:16089893),n(3.36*j,2.03,1.92,.051,.34,.051,we));n(0,3,2.03,7.91,.135,.15,be),n(0,4.11,-2.46,7.91,.135,.15,be),n(0,.87,.85,6.63,.21,.91,be),n(0,.83,1.31,6.59,.14,.052,we),n(0,.42,1.25,5.95,.69,.11,$);const S=[12670252,2646147,14986337,9516101,6133907,15319440,5789568,4560762],T={药:[7223850,9794118,5583664,11817781],茶:[3766375,13475403,7629385,5403719],器:[3827870,14538412,6199192,3036511]};if(s){const j=b==="鱼"||b==="茶"?-1:1;a("crate",j*2.98,0,-.4,.85,.57,.83,12220489,-j*.14),a("jar",j*2.98,.57,-.4,.28,.58,.28,S[3])}for(let j=0;j<8;j++){const F=(j-3.5)*.787;if(b==="布")a("post",F,1.22,.84,.237,.79,.237,S[j],0,Ws/2),s&&a("post",F,1.22,.93,.245,.084,.245,we,0,Ws/2);else if(b==="书"){const V=j%3+2;for(let O=0;O<V;O++)n(F,1.03+O*.109,.81,.669,.097,.78,O===V-1?S[j]:Pt);s&&n(F,.985+V*.054,.81,.042,V*.115,.81,7684912)}else if(b==="鱼")a("stone",F,1.07,.87,.147,.135,.36,j%2?7055536:12830376,.44),s&&(a("cone",F-.146,1.07,.56,.115,.18,.089,4821140,.44,Ws/2),n(F+.12,1.14,1.09,.035,.035,.034,M0));else if(b==="粮"||b==="药"&&j%3===0){a("taper",F,1.104,.85,.313,.257,.313,11891769,0,Ws);const V=[13192752,15241766,9672769,15386977][j%4];if(a("stone",F,1.234,.85,.301,.115,.301,V),s)for(let O=0;O<4;O++)a("stone",F+.119*Do(1.9*O),1.325+.032*Do(O),.85+.123*qn(1.9*O),.103,.11,.103,V)}else{const V=.196+.071*(1+Do(1.94*j)),O=.46+.19*qn(j*2.68);a("jar",F,.975,.86,V,O,V,T[b][j%4]),s&&a("post",F,.975+O,.86,.057,.087,.057,be)}}}))}function h(z,C,M,A,b=6525774){e.group("tree",()=>g(z,C,M,A,b))}function g(z,C,M,A,b){const $=o()*6.28,S=qn($)*A*.062,T=Do($)*A*.062;r(z,C-2,M,z+S,C+A*.44,M+T,A*.05,be),r(z+S,C+A*.44,M+T,z,C+A*.8,M,A*.032,be);for(let j=0;j<9;j++){const F=j*2.4+$,V=j*A*.042,O=z+qn(F)*V,E=M+Do(F)*V,D=C+A*(.92-j*.043),R=A*(.48+.12*Do(F*5));r(z+S,C+.44*A,M+T,O,D,E,A*.019,be),a("crown",O,D,E,R,R*.74,1,b,F,.11),a("crown",O,D,E,R,R*.74,1,b,F+Ws/2,-.18),a("crown",O,D,E,R,R,1,b,F+.6,Ws/2-.4),s&&a("crown",O+qn(F)*R*.16,D+.053*A,E+Do(F)*R*.16,R*.9,R*.7,1,b,F-.5,.77)}}function x(z,C,M,A,b,$=i){e.group("tent",()=>{u++,c(z,C,M,A,b,()=>{a("post",0,1.36,0,5.1,3.28,5.1,$),a("cone",0,4.18,0,5.56,2.62,5.56,$);for(const S of[.38,2.85,3.08])a("post",0,S,0,5.2,.19,5.2,l);a("post",0,5.46,0,1.1,.45,1.1,M0),n(0,1.51,5,2.55,3,.61,be),n(0,1.31,5.34,1.9,2.55,.1,Ue);for(let S=0;S<10;S++){const T=(S+.5)*Ws/5;r(Do(T),5.46,qn(T),Do(T)*5.23,3,qn(T)*5.23,.107,l),r(Do(T)*5.23,3,qn(T)*5.23,Do(T)*5.7,0,qn(T)*5.7,.107,be)}})})}function v(z,C,M,A,b,$){e.group("adobe",()=>{u++,c(z,C,M,A,b,()=>{for(let S=0;S<$;S++){const T=12-S*1.7;n(0,S*5+2.1,0,T,5.8,T,i),n(0,S*5+4.6,0,T+.45,.45,T+.45,l),n(0,S*5+5,0,T-.9,.1,T-.9,d);for(const j of xe){n(j*T*.31,S*5+2.81,0,1.36,1.77,T+.13,be),n(0,S*5+2.81,j*T*.31,T+.13,1.77,1.36,be);for(const F of xe)n(j*(T/2-.5),S*5+5,F*(T/2-.5),1.15,1.65,1.15,i)}}n(0,1.55,6,2.9,3.1,.35,M0),n(0,3.39,7.7,6.23,.17,3.5,Ue,0,.08);for(const S of xe)n(S*2.84,1.58,9.25,.19,3.16,.19,be)})})}function y(z,C,M=!0,A=8){e.group("bridge",()=>{const b=2*Math.ceil(z/15),$=z/b;n(0,C-.5,0,z,1,6.7,be);for(const S of xe){n(0,C-.33,S*3.28,z,.66,.44,Ue),n(0,C+1.46,S*3.12,z,.23,.23,Ue);for(let T=0;T<=b;T++){const j=T*$-z/2,F=O=>C-1-A*(2*O/z)**2;T<b&&r(j,F(j),S*2.62,j+$,F(j+$),S*2.62,1.15,Ue);const V=C+(M?4.65:1.93);r(j,F(j),S*2.62,j,V,S*2.62,.4,Ue),n(j,C+.75,S*3.12,.26,1.65,.26,Ue),M&&T<b&&(a("taper",j,3.39+C,S*3.18,.46,1.21,.46,16741169),S>0&&a("roof",j+$/2,C+4.55,0,$*1.85,2.4,8.78,l))}n(S*(z/2-2),C-A-6,0,6,A*2+12,9,d)}})}function k(z,C,M,A,b=Ue){e.group("ship",()=>{c(z,0,C,M,A,()=>{a("stone",0,.67,0,3.6,2,12,be),n(0,2.2,0,4.8,.47,14,d),n(0,10,0,.43,16,.48,be),a("cloth",0,10,.46,10,12,4,b,.42);for(let $=0;$<5;$++)n(0,4+$*2.95,.6+.8*Do($*.785),10.8,.16,.16,be,.42,0,.083)})})}function w(z,C,M,A,b,$){u++,e.group("tent",()=>c(z,C,M,A,b,()=>{a("felt",0,0,0,1,1,1,$),n(0,1.27,5.22,2.56,3.03,.63,be),n(0,1.23,5.56,1.94,2.47,.1,Ue),n(0,2.69,5.57,2.84,.33,.28,we)}))}return{house:f,stall:m,tent:x,felt:w,tree:h,adobe:v,ship:k,bridge:y,count:()=>u}}const{abs:ns,min:L5,max:Yc,sin:sn,cos:an,sqrt:N5,PI:jn,floor:$c}=Math,o2=jn*2,Ye=15327182;function En(e,t,o){const s=Yc(0,L5(1,(o-e)/(t-e)));return s*s*(3-2*s)}const Ca=[[35,-630,439,138],[-474,-411,322,111],[483,-393,301,128],[-753,-789,434,100],[795,-769,375,127],[-1088,-335,319,139],[1052,-144,279,140],[-1102,-1120,411,115],[504,-1261,368,157],[-526,92,227,145],[568,77,182,132],[-287,374,107,100],[236,427,78,100],[-650,531,156,139],[688,511,127,126],[-957,858,106,152],[978,937,97,148],[-382,932,73,111],[493,891,46,95],[-135,1285,68,109],[848,1390,73,122],[1280,319,184,110],[-1303,201,195,136]],tr=[],S0=[],n2=[[-311,-37,412,57],[270,98,349,56],[270,-172,388,54],[-165,-315,335,39],[106,-332,283,44]];for(const e of xe){for(let t=0;t<6;t++)tr.push([e*(208+t*51),142+t*217,91-t*5,93]),S0.push([e*(389+54*an(t*1.43)),-148-t*249,402+t*17+e*25,101]);for(let t=0;t<5;t++){const o=t*262;S0.push([e*(586+t*116),371-o,295+58*an(t+e),120]),S0.push([e*(223+53*t),301+o,224+56*sn(t+e),94]),tr.push([e*(712+t*153),668-o,156+t*45,120])}}const Qc=(e,t)=>$c(e/192)*32+$c(t/192);function Kr(e){const t=new Map;for(const o of e){const[s,a,,n]=o;for(let r=s-n*2;r<s+n*2+192;r+=192)for(let c=a-n*2;c<a+n*2+192;c+=192){const i=Qc(r,c);t.has(i)||t.set(i,[]),t.get(i).push(o)}}return t}const s2={枕霞谷:Kr([...Ca,...n2]),折圭山:Kr(tr),悬烛宫:Kr(S0)};function V5(e){e.p.name==="枕霞谷"&&X5(e),e.p.name==="折圭山"&&R5(e),e.p.name==="悬烛宫"&&W5(e)}function R5(e){const{b:t,hall:o,span:s,peak:a,y:n,ground:r,mark:c}=e,i=3425364,l=5406850;for(const[d,u,f,m]of tr){const h=Math.sign(d),g=m/100,x=-h*jn/2;o(d+29*h*g,f,u,x,3.4*g,m===93?2:3,i,Ye);for(const v of xe){for(let y=0;y<3;y++)o(d+h*(39-y*33)*g,f,u+v*52*g,x,1.98*g,y===2?2:1,l,Ye);o(d-h*67*g,f,u+v*21*g,x,1.4*g,2,i,Ye)}}for(let d=0;d<6;d++){const u=147+d*217,f=r(0,u);t.at(0,f,u,0,1,()=>c.gate(0,0,1.95+.26*d));for(const m of xe){const h=m*(208+d*51-83);s([m*23,f+1,u],[h,92-d*5,u],11,Ye)}}for(let d=0;d<17;d++){const u=109+d*78;s([0,r(0,u)+1,u],[0,r(0,u+78)+1,u+78],19,Ye);for(const f of xe){const m=f*45,h=r(m,u);if(t.group("tablet",()=>{t.part("ashlar",m,h+16,u,5,41,5,Ye),t.part("ashlar",m,h+33,u,7,2,7,we),t.part("stone",m,h+39,u,4,6,4,5340274)}),d%3!==0){const g=r(m,u+31)+3;t.group("foundation",()=>t.part("ashlar",m,g-4,u+31,23,8,31,Ye)),o(m,g,u+31,-f*jn/2,1.96,2,l,Ye)}}}for(const d of xe){for(let u=0;u<5;u++){const f=(191+u*71)*d,m=-157-u*39,h=n+66+u*19;a(f,h,m,43,180,11843760),o(f,h,m,-d*.34,2.8,2+u%3,i,Ye),u&&s([f-51*d,h-18,m+61],[f-d*17,h+1,m+28],8,Ye)}for(let u=0;u<4;u++){const f=d*(66+u*33),m=-259+16*u,h=n+114-19*u;a(f,h,m,28,132,10267052),o(f,h,m,0,2.11,3,i,Ye)}}for(let d=0;d<9;d++)t.group("stairs",()=>{for(let u=0;u<12;u++){const f=d*12+u;t.part("ashlar",0,n-4+f*1.44,-109-f*2.21,44,9,2.29,Ye)}for(const u of xe){const f=-109-d*26.52,m=n+d*17.28;t.line(u*21,m+3,f,u*21,m+20.28,f-26.52,1.69,we),t.part("ashlar",u*21,m,f,2.8,24,2.8,Ye),t.part("cone",u*21,m+14,f,2,6.2,2,we)}});a(0,n+155,-394,68,115,9546155),t.at(0,n+155,-394,0,1,()=>c.gate(0,0,5.1));const p=[[279,-386,275,91],[329,-749,391,118],[216,-1076,492,133],[657,-612,313,109],[913,-937,392,141],[561,-1286,416,87]];for(const d of xe){for(const[u,f,m,h]of p){const g=u*d,x=n+m,v=h/100;a(g,x,f,h,1.45*h,9875128),o(g,x,f-13*v,-d*.18,v*4.15,f===-1076?5:3,i,Ye);for(const y of xe)o(g+52*v*y,x,f+21*v,-y*.32,1.6*v,2,l,Ye),o(g+25*v*y,x,f+52*v,0,1.36*v,1,i,Ye);t.group("tablet",()=>{for(let y=0;y<11;y++){const k=y*o2/11,w=g+h*.73*sn(k),z=f+h*.68*an(k),C=h*(.89+.33*an(3*k));t.part("ashlar",w,x-C*.5-9,z,7*v,C,5*v,Ye,k),t.part("cone",w,x-C-13,z,4.9*v,12*v,4.9*v,we,k,jn)}})}s([d*49,n+156,-394],[d*211,n+276,-385],12,Ye),s([d*293,n+276,-454],[d*322,n+392,-662],15,Ye),s([d*303,n+392,-840],[d*249,n+493,-977],15,Ye),s([d*415,n+392,-714],[d*569,n+314,-653],12,Ye),s([d*722,n+314,-685],[d*846,n+393,-848],12,Ye),s([d*307,n+493,-1139],[d*497,n+417,-1244],12,Ye)}s([-121,n+493,-1076],[121,n+493,-1076],24,Ye),t.at(0,n+493,-1076,0,1,()=>c.gate(0,0,7.6))}const Vn=3744567,Ho=11348035,B5=16726295;function Ri(e,t,o,s,a,n){e.group("lantern",()=>{e.line(t,o,s,t,o-a,s,n*.21,we);for(let r=1;r<=3;r++){const c=n*(1.48-.24*r),i=o-a*r/3;e.part("taper",t,i,s,c,c*1.97,c,B5),e.box(t,i-c,s,1.41*c,.5*c,1.41*c,we)}})}function W5(e){const{b:t,hall:o,peak:s,span:a}=e;for(const[n,r,c,i]of S0){const l=Math.sign(n),p=i===101,d=p?Vn:4728899;o(n,c,r,-l*.26,3.88,p?4:2,d,Ho);for(const u of xe)o(n+u*51,c,r-26,0,1.9,2,d,Ho),o(n+u*47,c,r+27,-u*.49,1.53,1,d,Ho),o(n+u*21,c,r+58,0,1.83,1,d,Ho);if(p)for(let u=0;u<3;u++){const f=c-69*u,m=n-l*(143+23*u);t.group("bridge",()=>{t.part("ashlar",(n-l*73+m)/2,f-5,r,ns(n-m)-17,10,139,Vn);for(const h of xe){const g=r+54*h;t.line(n-85*l,f-76,g,m-l*17,f-4,g,7,be),t.box(m-28*l,f-3,r+h*4,3.2,2,140,we),t.part("cloth",m-32*l,f-25,g,21,46,5,Ho,jn/2)}});for(let h=-1;h<=1;h++)o(m,f,r+h*43,-l*jn/2,2.64,h===0?3:1,d,13914439);for(const h of xe)Ri(t,m-31*l,f-1,r+23*h,49,4.7)}}s(0,359,-1104,296,204,3417915),o(0,359,-1132,0,10.1,5,Vn,13255227);for(const n of xe){o(108*n,359,-1081,-n*.32,4.7,4,Vn,Ho),o(155*n,359,-1164,0,3.24,3,Vn,Ho),o(58*n,359,-989,0,3.71,3,Vn,Ho);for(let r=0;r<6;r++){const c=-795-96*r,i=n*(176+9*sn(r*4));s(i,307,c,82,190,4666183),Ri(t,n*98,268,c,159,9)}}for(const[n,r,c]of[[-173,315,333],[-520,379,310],[-817,410,293]]){a([-c,r,n],[c,r,n],15,Ho);for(let i=-5;i<=5;i++){const l=i*.16*c;Ri(t,l,r-2,n,42+62*ns(i/5),5.7),i%2===0&&o(l,r,n,0,2.11,i===0?3:1,Vn,Ho)}}for(const n of xe){for(let r=0;r<6;r++){const c=126+r*54,i=e.ground(0,c),l=n*82,p=Yc(i,e.ground(l,c),e.ground(l+n*14,c+18),e.ground(l+n*14,c-18))+11;s(l,p,c,31,65,4794432),o(l,p,c,-n*1.41,2.81,r%3+1,Vn,Ho),t.at(0,i,c,0,1,()=>O5(e,n*23,0,26+r*3))}for(let r=0;r<47;r++){const c=e.random()*460+92,i=n*(31+26*e.random());p0(e,i,e.ground(i,c),c,10+17*e.random(),r%2?14845331:11942232)}}}function O5(e,t,o,s){e.b.group("lantern",()=>{e.b.box(t,s/2-4,o,1.62,s+8,1.62,Vn),e.b.box(t,s,o,17,1.5,1.5,we);for(const a of xe)Ri(e.b,t+7*a,s,o,20,2.37)})}function E5(e,t,o){var a;if(e.name==="悬烛宫"&&ns(t)<166&&o<-170&&o>-1600||e.name==="枕霞谷"&&ns(t)<240&&o>0&&o<450||e.name==="折圭山"&&ns(t)<62&&o<1440&&ns(o)>130)return!0;const s=(a=s2[e.name])==null?void 0:a.get(Qc(t,o));return!!(s!=null&&s.some(([n,r,,c])=>(t-n)**2+(o-r)**2<(c+8)**2))}function G5(e,t,o,s,a,n){var l;if(e.name==="悬烛宫"){const p=En(172,711,-o)*En(1710,1360,-o);if(p&&ns(t)<387){const d=En(78,334,ns(t)+(a(t*.012,o*.007)-.5)*61);s+=(19+14*sn(o*.014)+d*320-s)*p*En(387,303,ns(t))}}const r=(l=s2[e.name])==null?void 0:l.get(Qc(t,o));if(!r||n<10)return s;let c=0,i=0;for(let p=0;p<r.length;p++){const d=r[p],u=((t-d[0])**2+(o-d[1])**2)/(d[3]*d[3]);if(u>4)continue;if(u<1)return s+(d[2]-s)*En(10,49,n);const f=a(t*.013,o*.015),m=En(1.41+.56*f,1,N5(u)),h=m/(1.00001-m);c+=h,i+=(d[2]-s)*h}return s+i/(1+c)*En(10,49,n)}const cl=[12268828,14632217,15307810,11741458,15772968,14051861,8726553];function p0({b:e,random:t,fine:o},s,a,n,r,c){const i=t()*o2,l=c??cl[$c(t()*cl.length)];e.group("tree",()=>{e.line(s,a-3,n,s,a+r*.87,n,r*.061,be);for(let p=0;p<(o?5:3);p++){const d=i+p*2.39,u=s+r*.071*p*sn(d),f=n+r*.071*p*an(d),m=a+(.88-p*.061)*r,h=r*(.63-.041*p);e.part("crown",u,m,f,h,h*.78,1,l,d,.17),e.part("crown",u,m,f,h,h*.78,1,l,d+jn/2,-.2),e.part("crown",u,m,f,h,h,1,l,d,1.43)}})}function Z5(e,t,o,s){const{box:a,part:n,group:r}=e.b,c=[8698711,15119698,15367540,9871822];for(const i of xe)for(let l=0;l<6;l++){const p=t+i*(12+l*6);r("garden",()=>{a(p,o+.18,s,5,.48,52,6770998),a(p,o+.53,s,4.33,.56,51,6718014);for(let d=0;d<13;d++){const u=s-24+d*4,f=c[(l+(i>0?1:0))%4];n("crown",p,o+1.42,u,6,4.2,1,f,d,1.32),e.fine&&n("crown",p,o+1.29,u,5.4,3,1,f,-d,.14)}})}}function X5(e){const{b:t,span:o,hall:s,random:a,parts:n,ground:r,mark:c}=e,i=2572618,l=12675645,[p,d,u]=Ca[0];n.house(p,u,d-25,0,9.85,3,i);for(const m of xe){s(p+m*94,u,d-21,-m*.16,3.36,4,i,l);for(let h=0;h<3;h++)s(p+m*74,u,d+53+h*24,-m*jn/2,1.53,1,i,l);for(let h=0;h<5;h++)t.at(p+36*m,u,d+42+h*17,0,1,()=>c.pole(0,0,29,13847573))}t.at(p,u,d+96,0,1,()=>c.gate(0,0,3.1));for(const[m,h,g,x]of n2){const v=x/55;s(m,g,h-7,0,4.6*v,m<0?3:4,i,l);for(const y of xe)s(m+y*x*.56,g,h+x*.51,0,v*1.6,2,i,l)}o([270,350,54],[270,389,-130],10,be),o([-281,413,-66],[-171,336,-282],11,be);for(const m of xe){let h=[m*149,73,-53];for(let g=0;g<3;g++){const x=142+g*70,v=69,y=m*(m<0?306:274),k=m<0?-33:81;for(let w=0;w<10;w++){const z=(w-5)*.313,C=-m*z,M=y-m*(152-g*13)*sn(z),A=k+(197-34*g)*an(z),b=x+(m<0?102-77*En(5.8,9,w):18+31*En(3,1,w)),$=w===(g===1?7:9);if($){const S=[M+19*sn(C),b,A+19*an(C)];o(h,S,7,9383966),h=S}t.at(M,b,A,C,1,()=>{t.group("foundation",()=>{if(t.part("ashlar",0,-3,-12,63,6,v,10125931),t.box(0,-4,v/2-12,62,1,1.8,we),!$){t.box(0,2.53,20,56,.72,.91,10497810);for(let S=-2;S<=2;S++)t.box(S*13.5,1.53,20,1,3.3,1,15185241)}for(const S of xe){const T=S*17;t.line(T,-59,-49,T,-6,13,3.2,9581596);const j=g?70:Yc(21,b-r(M+T*an(C),A-T*sn(C))+6);t.box(T,-j/2,0,3.1,j,3.1,be)}})}),s(M,b,A,C,g===0?2.74:2.13,w%4===2?3:1,i,l);for(const S of xe)p0(e,M+S*22*an(C)+14*sn(C),b,A-S*22*sn(C)+14*an(C),15+a()*17)}}for(let g=0;g<7;g++){const x=8+g*34;s(173*m,72,x,-m*jn/2,1.93,g%3===0?3:1,i,l)}for(let g=0;g<132;g++){const x=116+344*a(),v=m*(24+a()*(x<288?119:86));p0(e,v,r(v,x),x,12+a()*22)}}const f=new Set([11,12,17,18]);for(let m=1;m<Ca.length;m++){const[h,g,x,v]=Ca[m],y=f.has(m),k=m%4===0?3761512:i,w=v/100;s(h,x,g-v*.48,0,w*(y?3.1:4.2),y?1:2+m%3,k,l),y&&Z5(e,h,x,g+6);for(const z of xe){for(let C=0;C<4;C++){const M=1.23+.28*a();s(h+v*.64*z,x,g+v*(C*.272-.389),-z*jn/2,M*w,C===0?3:1,k,l)}if(s(h+z*.33*v,x,g+.68*v,0,1.63*w,2,i,l),!y)for(let C=0;C<3;C++)p0(e,h+.39*v*z,x,g+C*.17*v,17+a()*19)}for(let z=0;z<32;z++){const C=z*2.4+a()*.29,M=v*(.89+a()*.49),A=h+M*sn(C),b=g+M*an(C),$=r(A,b);p0(e,A,$,b,15+a()*27)}}for(const[m,h]of[[0,1],[0,2],[1,3],[2,4],[3,7],[4,8],[1,5],[2,6],[1,9],[2,10],[9,13],[10,14],[13,15],[14,16]]){const[g,x,v,y]=Ca[m],[k,w,z,C]=Ca[h],M=Math.hypot(k-g,w-x);o([g+(k-g)*y*.91/M,v+1,x+(w-x)*y*.91/M],[k+(g-k)*C*.91/M,z+1,w+(x-w)*C*.91/M],9,10374184)}}const Hr=Object.freeze(Object.defineProperty({__proto__:null,expand:V5,reserved:E5,terrain:G5},Symbol.toStringTag,{value:"Module"})),{abs:Eo,sin:Gn,cos:ll,PI:No,sqrt:K5,max:or,min:a2}=Math,st=[-1,1],gs=4544100,ss=14275001,Et=15842656,Ke=11220005,yn=2111813,ya=2314343,Ai=2717032,mn=15047212;function H5(e){e.p.name==="九栅关"?t4(e):o4(e)}function eo(e,t,o){const s=a2(1,or(0,(o-e)/(t-e)));return s*s*(3-2*s)}function Y5(e,t,o,s){const a=Eo(t),n=e+122*eo(755,1500,-o)-60*eo(260,1470,o),r=66*eo(341,399,a)+88*eo(565,640,a);if(a<790)return n+r;const c=s(t*.006+72,o*.004),i=s(t*.021,o*.017),l=a+(c-.5)*212+84*Gn(.008*o+t*.001),p=eo(790,995,l)*eo(1550,1090,l);return n+r+eo(790,902,a)*(p*(150+356*c+103*i)+48*(i-.5))}function Q5(e,t,o,s){const a=Eo(t),n=Eo(or(a-520,Eo(o+340)-568)),r=a2(n,s),c=e+5*eo(842,1300,a)+7*eo(955,1330,-o),i=41*eo(446,328,a)*eo(130,233,-o)*eo(842,732,-o);return-8+(c+i+8)*eo(26,62,r)}function J5(e,t,o,s,a,n){const r=K5(t*t+o*o);if(r>2280||r<130)return s;const c=e.name==="九栅关"?Y5(e.level,t,o,a):Q5(e.level,t,o,n);return s+(c-s)*eo(130,163,r)*eo(2280,1820,r)}function e4(e,t,o){const s=Eo(t);return e.name==="九栅关"?s<795&&Eo(o)<1660:t<-200&&t>-390&&o>-84&&o<110?!1:s<1417&&o>-1472&&o<1365||s<325&&Eo(o)<1700}function i2({b:e}){const{part:t,box:o}=e;function s(n,r,c,i,l,p,d){t("ashlar",n,r-l/2,c,i,l,p,d)}function a(n,r,c,i,l){e.group("flag",()=>{o(n,r+4*i,c,.24*i,8*i,.24*i,yn),t("cone",n,r+8.36*i,c,.31*i,1.16*i,.31*i,Et),t("cloth",n+1.19*i,r+5.03*i,c,2.25*i,5.54*i,i,l)})}return{block:s,pennant:a}}function Pa(e,t,o,s,a,n,r){const{part:c,box:i}=e,l=a/70;e.group("hall",()=>{c("ashlar",t,o,s,a,2*l,23*l,ss);for(let p=-2;p<=2;p++){const d=t+p*a*.2;i(d,o+n/2,s+7*l,2.3*l,n,2.3*l,Ke),i(d,o+n-l*2,s+7*l,5.6*l,2*l,4*l,Et)}c("roof",t,o+n,s,1.11*a,7.2*l,29*l,r),i(t,o+n+7.6*l,s,a*.61,l,l,Et)})}const Yr=[1510,1160,840,537,220,-167,-913,-1235,-1550];function t4(e){const{b:t,y:o,hall:s,peak:a,span:n,ground:r,random:c,fine:i}=e,{box:l,line:p}=t,{block:d,pennant:u}=i2(e),f=[2259574,13603125,3298974,10964535,12921118,6047868,4679479,9453873,2324364];for(const[h,g]of Yr.entries()){const x=h===4,v=x?0:51*Gn(h*2.21),y=x?1.68:.76+.045*h,k=r(0,g),w=k+58*y,z=33*y,C=f[h];t.group("gate",()=>{d(v,w,g,2*z,17*y,40*y,gs),d(v,w+3*y,g,2*z+6,3*y,44*y,ss);for(const M of st)l(v+M*(z-4*y),w-20*y,g,y*20,9*y,39*y,gs,0,0,-M*No/4),p(v+M*(z-13*y),w-17*y,g+20*y,v+M*z,w-30*y,g+20*y,1.6*y,Et);l(v,w-8*y,g+20*y,31*y,12*y,1.2*y,yn);for(let M=-1;M<=1;M++)l(v+M*9*y,w-8*y,g+21*y,5*y,5*y,1.3*y,Et,0,0,No/4)}),s(v,w+3*y,g,0,4.76*y,x?3:2,ya,Ke);for(const M of st){const A=v+M*(z+25*y),b=w+26*y;t.group("tower",()=>{d(A,b,g,50*y,96*y,58*y,gs),d(A,b+3*y,g,55*y,4*y,61*y,ss),l(A,b-9*y,g,51*y,2.5*y,59*y,Et);for(const T of st){const j=A+T*18*y;d(j,b-2*y,g+29*y,6*y,87*y,8*y,7899019),i&&l(j,b-6*y,g+33*y,8*y,3*y,4*y,Et)}}),s(A,b+3*y,g,0,3.72*y,x?4:2,yn,Ke),u(A-M*10*y,b-11*y,g+34*y,8.6*y,C),(x||h===3||h===5)&&(Pa(t,A,k+1.5,g+34*y,y*46,y*14,yn),Pa(t,A,b-38*y,g+33*y,y*52,y*14,ya),t.group("wall",()=>{const T=g+30*y;for(const j of st){const F=A+j*7*y;l(F,b-52*y,T,8*y,8*y,4*y,Et,0,0,No/4),l(F,b-52*y,T+y,5*y,5*y,4*y,yn,0,0,No/4)}for(let j=-3;j<=3;j++)l(A+j*4*y,b-15*y,T,y*2.7,y*8,y*3.4,yn)}));const $=M*A+25*y,S=(788-$)/8;for(let T=0;T<8;T++){const j=M*($+S*(T+.5)),V=or(r(j-S/2,g),r(j+S/2,g))+(x?75:39)+8*Gn(T+h);t.group("wall",()=>{d(j,V,g,S+.5,V-k+31,27,gs),d(j,V+2,g,S+1,4,31,ss);for(let O=-2;O<=2;O++)d(j+O*S/5,V+7,g+12,S/9,5,7,gs);i&&d(j,V-7,g+14,S,2,2,11767387)}),(T===2||T===6)&&(s(j,V+2,g,0,2.62,T===6?1:2,ya,gs),u(j-24,V+2,g+11,4,C)),(x||h===3||h===5)&&(Pa(t,j,V-29,g+22,S*.9,17,ya),T%2&&u(j,V-2,g+13,6,C))}}}for(let h=0;h<4;h++){const g=v=>v===4?0:51*Gn(2.21*v),x=v=>{const y=g(h)*(1-v)+g(h+1)*v,k=Yr[h]*(1-v)+Yr[h+1]*v;return[y,r(y,k)+1.5,k]};for(let v=0;v<5;v++)n(x(v/5),x((v+1)/5),33,ss)}n([0,o+1.5,220],[0,o+.3,109],28,Et);for(const h of st)for(let g=0;g<15;g++){const x=278+g*31,v=51*Gn(6.63)*(x-220)/317+h*53;if(Eo(x-537)<40)continue;const y=r(v,x);g%3?e.parts.tree(v,y,x,22+Gn(g)*8,g%2?6189882:12482104):u(v,y,x,5.6,Ke)}for(const h of st){for(let g=0;g<10;g++){const x=[1620,1330,1e3,682,385,0,-352,-690,-1066,-1388][g];for(const[v,y]of[100,167,233,300,442,519,679,751].entries())if(!(g===5&&v<2||(g===6||g===7)&&v<4))for(const k of st){const w=h*y,z=x+k*(32+9*c()),C=or(r(w,z-22),r(w,z+22))+1.5,M=2.2+1.37*c();t.group("foundation",()=>d(w,C,z,13*M,19,16*M,8029575)),s(w,C,z,-h*No/2,M,(g*5+v+k)%5===0?2:1,[yn,gs,ya,3759444][(v+g)%4],v%2?11702380:11842721)}}for(const g of[-523,-198,150,418]){const x=h*(537+68*Gn(g)),v=o+308+76*ll(g+h*.1);a(x,v,g,83,101,5268331),s(x,v,g,0,6.8,4,yn,Ke);for(const y of st)u(x+y*55,v,g+32,8.7,Ke)}}const m=o+407;a(0,m,-330,164,141,4676712),s(0,m,-370,0,11,3,2442074,11354154),Pa(t,0,m+3,-312,115,26,yn);for(const h of st){s(105*h,m,-299,-h*.15,5.72,3,yn,Ke),s(61*h,m,-224,0,3.2,2,ya,Ke),u(79*h,m,-221,8,Et);const g=h*(537+68*Gn(-198));n([h*141,m,-297],[g-61*h,o+308+76*ll(-198+h*.1),-198],17,gs)}}const fl=[[434,140,-811,122,142],[650,370,-998,-42,35],[811,570,-1090,-72,43],[954,760,-1185,-83,57],[1110,950,-1270,-106,65],[1260,1140,-1355,-128,80],[1392,1330,-1440,-152,97]];function o4(e){const{hall:t,ground:o,span:s,parts:a,b:n,y:r,fine:c,random:i}=e,{block:l,pennant:p}=i2(e),{box:d,at:u,line:f}=n,m=15722966;for(const[v,[y,k,w,z,C]]of fl.entries()){let S=function(j,F){const V=Math.ceil((F-j)/182);for(let O=0;O<V;O++){const E=(F-j)/V,D=j+(O+.5)*E;n.group("wall",()=>{l(D,b,0,E+.1,b+12,12,$),l(D,b+1.8,0,E+.5,3,14,m),l(D,b+3.2,0,E,1.4,15,v<3?mn:Ai),c&&l(D,b-4,0,5.5,b+1,16,v<2?8927270:$)})}},T=function(j,F,V,O,E,D){u(j,0,F,V,1,()=>{const R=5.4*M,_=!v&&F===k;if(S(_?O+102:O,-R),D===void 0)S(R,_?E-102:E);else{const N=v?D-51:E-100;S(R,N),v&&S(D+51,E),n.group("gate",()=>l(N+51,b,0,102,11,16,$))}n.group("gate",()=>{l(0,b+4,0,2*R,3.5*M,6*M,$);for(const N of st)_&&l(N*(y-51),b,0,102,11,16,$),l(N*(R+2*M),b+4,0,M*4,b+14,M*6,ss),d(N*(R+2*M),b,0,M*4.2,2,6.4*M,Et)})}),t(j,b+4,F,V,M,v<2?2:1,mn,Ke)};const M=4.3-.37*v,A=78-7.8*v,b=r+A,$=v<2?Ke:v<4?10903104:7825503;for(const j of st){const F=j<0?w:k;T(0,F,j>0?0:No,-y,y);const V=j<0?z:C;T(j*y,-518,-No/2,w+518,k+518,V+518),v||n.group("bridge",()=>{for(const O of st)f(j*320,r+16,k+O*5,j*y,b-17,k+O*5,7,Ke),f(j*y+O*5,r+16,k-116,j*y+O*5,b-17,k,7,Ke)});for(const O of st){const E=O*y;n.group("tower",()=>{l(E,b+5,F,12*M,!v&&j>0?27:b+16,12*M,$),l(E,b+5,F,13*M,4,13*M,ss)}),t(E,b+5,F,No/4,M,v?2:3,mn,Ke)}}if(v<2)for(const j of st)for(let F=0;F<4+v*3;F++){const V=(78+70*F)*j;Pa(n,V,b-24,k+12,64,13,v?Ai:mn),p(V-5,b+2,k+6,5,Ke),n.group("wall",()=>{l(V,b-40,k+4,70.1,3,8,ss),l(V,b-47,k+4,70.1,1,8,Et);for(const O of st)l(V+O*30,b-25,k+8,3,b-35,4,Ke)}),F%2===0&&t(V,b+4,k,0,2.44,1,mn,Ke)}}for(const v of st){s([v*448,r,-518],[v*599,r,-518],26,m);for(let y=0;y<6;y++)a.ship(v*520,-770+144*y,0,1.5,y%2?Ke:Ai)}s([0,r,-839],[0,r,-973],27,m);for(let v=-1;v<=1;v++)s([55*v,r,153],[55*v,r,312],v?17:30,m);for(const v of[-246,-157,134,209])a.ship(v,225,No/2,2.15,Ke);const h=r+41;for(let v=0;v<6;v++){const y=-107-22*v;s([0,o(0,y)+1.3,y],[0,o(0,y-22)+1.3,y-22],47,Et);for(const k of st){const w=k*(60+8*Gn(v));a.tree(w,o(w,y),y,29+v*3,v%3?2646102:14589243)}}for(let v=0;v<4;v++)n.group("terrace",()=>{const y=h+15*(v+1);l(0,y,-517,388-31*v,16,318-32*v,v%2?ss:m),l(0,y,-517,393-31*v,2,322-32*v,Et);for(const k of st)for(let w=0;w<14;w++){const z=(w-6.5)*(27-2.2*v);(Eo(z)>90||Eo(z)<24)&&l(z,y+7,-517+k*(154-16*v),3,8,4,m)}});t(0,h+60,-521,0,15,3,mn,Ke),Pa(n,0,h+61,-436,176,45,mn);for(let v=-3;v<=3;v++){const y=v*24;n.group("foundation",()=>l(y,h+.4,-298,23.8,1.7,115,m))}for(const v of st){e.stairs([v*53,h,-302],[v*53,h+60,-421],39);for(const y of st)t(v*256,h,-521+149*y,0,7.7,3,mn,Ke),t(v*233,r+42,-521+75*y,-v*No/2,4.18,1,Et,Ke);for(let y=0;y<4;y++){const k=(121+y*55)*v;t(k,h,-266,0,3.1,1,mn,Ke),p(k,h,-244,6,Ke),a.tree(k,r,-31,35,y%2?15641927:3367236)}for(let y=0;y<5;y++){const k=v*(163+51*y),w=-91-y%2*9;t(k,r,w,0,2.92,y%2?2:1,mn,Ke),y%2&&a.tree(k,r,w-32,31,14912049)}}s([0,r,310],[0,r+.5,1360],29,Et);const g=[Ai,4353651,7299926,13667390,3428185];function x(v,y,k,w,z){const C=2.65+1.21*i(),M=o(v,y)+1.8;n.group("foundation",()=>l(v,M,y,14*C,11,14*C,10391419)),t(v,M,y,k,C,(w+3*z)%7?1:2,g[(z+2*w)%5],w%3?12809293:Ke)}for(const v of st){for(const[y,k]of[456,668,854,1048,1239].entries())for(let w=0;w<13;w++){const z=(80+62*w)*v;if(Eo(z)>fl[y+1][0]-40)break;for(const C of st)x(z,k+C*36,C<0?0:No,w,y)}for(const[y,k]of[611,721,881,1031,1186,1322].entries())for(let w=0;w<12;w++){const z=-815+75*w;Eo(z+518)<50||v<0&&z>-271||z>-59||x(v*k,z,-v*No/2,y,w)}for(const[y,k]of[1495,1576,1645,-1543,-1628].entries())for(let w=0;w<4;w++)x(v*(75+69*w),k,0,y,w)}}const ul=Object.freeze(Object.defineProperty({__proto__:null,expand:H5,reserved:e4,terrain:J5},Symbol.toStringTag,{value:"Module"})),{sin:Ie,cos:Oe,PI:$e,abs:Mt,max:Ps,min:r2,sqrt:Qr}=Math,Va=2*$e,ut=15459273,n0=2647396,Ze=2442853,us=11168054,Rt=3224381,gn=12113115,vt=(e,t,o)=>e+(t-e)*o;function ze(e,t,o){const s=Ps(0,r2(1,(o-e)/(t-e)));return s*s*(3-2*s)}const Jc=[[-711,-733,489,275],[98,-997,692,348],[684,-691,376,243]],ja=e=>207+.142*Ps(0,e)+55*Oe(e/136),Bi=(e,t)=>Mt(e-.49*t-164-46*Ie(t/126));function n4(e,t,o,s,a){const n=Qr(t*t+o*o);if(n>2250||n<153)return s;const r=Mt(t),c=38*(a(t*.008,o*.01)-.5)+14*(a(t*.029,o*.023)-.5),i=ze(1950,2250,n);let l;if(e.name==="叠霄城"){if(n<344)return s;const p=27-16*ze(512,544,n),d=vt(p,-17,ze(595,686,n+c));l=vt(d,r2(70,s),ze(771,1050,n+c)),t>0&&(l=vt(l,-17,ze(288,215,Mt(o)-.19*(t-440))*ze(397,455,t))),l=vt(s,l,ze(344,393,n)*Ps(ze(145,179,Mt(o)),ze(432,473,t),ze(95,0,t)))}else if(e.name==="望曙港"){const p=Qr(t*t+(o-432)**2),d=p+c*.53,u=10+47*ze(594,638,d)+59*ze(777,829,d)+120*ze(969,1075,d);l=vt(-17,u,ze(423,492,d)),l=vt(l,-17,ze(1145,1345,p+c)),o>405&&(l=vt(l,-17,ze(405,626,o)*ze(594,489,r-.5*Ps(0,o-580))))}else if(e.name==="霜鳍港"){const p=r-ja(o),d=11+75*ze(189,277,p+c)+100*ze(387,505,p+c);l=vt(-15,d,ze(-29,29,p+c)),l=vt(l,-18,ze(625,889,p+c*3)),l=vt(l,-18,ze(1330,1510,Mt(o)+c)),l=vt(l,s,ze(292,168,n)*ze(-220,-110,o)*ze(224,136,r))}else if(e.name==="沉钟岛"){l=28+55*ze(354,419,r)+62*ze(573,640,r)+73*ze(808,867,r)+31*ze(-338,-663,o),l=vt(l,-18,ze(1002,1327,r+c*3)),l=vt(l,-18,ze(632,958,o+c*3)),l=vt(l,-18,ze(-1177,-1477,o+c*3)),l=vt(l,-18,ze(121,396,o)*ze(325,161,r+c));for(const[d,u,f,m]of Jc){if(Mt(t-d)>m*1.5||Mt(o-u)>m*1.5)continue;const h=Qr((t-d)**2+(o-u)**2),g=1-ze(92,m*1.25,h+c*1.24);l=vt(l,f,g*(.76+.24*ze(m,110,h+c*4)))}}else if(e.name==="玄垣墟"){const p=Ps(r,Mt(o+214)),d=83+48*ze(448,532,p+c)+43*ze(744,813,p+c),u=ze(-530,185,o)*ze(204,39,Bi(t,o)+c);l=vt(d,-19,u),l=vt(l,-17,ze(961,1349,p+c*4))}else return s;return vt(vt(s,l,ze(153,e.name==="望曙港"?201:251,n)),s,i)}function s4(e,t,o){const s=Mt(t),a=t*t+o*o;switch(e.name){case"叠霄城":return a>447**2&&a<615**2||t>29&&Mt(o)>145&&a<447**2;case"望曙港":return t*t+(o-432)**2<1110**2&&a>164**2;case"霜鳍港":return s-ja(o)<388&&Mt(o)<1320;case"沉钟岛":return o>-395&&o<637&&s<959||Jc.some(([n,r])=>(t-n)**2+(o-r)**2<100**2);case"玄垣墟":return Ps(s,Mt(o+214))<931;default:return!1}}function it(e,t,o,s,a,n,r,c=Pt,i=-9){const{part:l,box:p,at:d}=e.b;e.foundation(()=>d(t,o,s,r,1,()=>{const u=Ps(3,o-i);if(l("ashlar",0,-u*.5-1,0,a,u,n,c),l("ashlar",0,-.65,0,a+1.2,1.3,n+1.2,c===Rt?5656922:ut),u>16)for(const f of xe)p(f*a*.39,-u*.53,n/2,a*.052,u,2.3,c)}))}function nr(e,t,o,s,a,n,r,c){const{at:i,group:l,box:p,line:d,part:u}=e.b;i(t,o,s,a,1,()=>{l("dock",()=>{for(const f of xe){const m=f*n*.47;p(m,.18,0,1.21,1,r,be);for(let h=-5;h<=5;h++)p(m,-3,r*h*.096,1.75,10,1.75,be)}}),l("crane",()=>i(n*.25,0,r*.27,0,1,()=>{for(const f of xe)d(-6,0,f*5,0,23,0,1.2,be),d(0,0,f*5,0,23,0,1.2,be);d(-8,18,0,23,25,0,1.8,be),d(-8,18,0,0,1,0,.57,us),p(22,18,0,.37,14,.37,be),u("crate",22,7,0,4,4,4,c),u("cloth",-8,12,0,6,11,3,c)}))})}function c2(e,t,o,s,a,n,r){const{at:c,part:i,box:l,line:p,group:d}=e.b;d("tower",()=>c(t,o,s,a,n,()=>{for(const u of xe){i("taper",u*11,12,0,2.2,25,2.2,r);for(const f of[2,20,23])i("post",u*11,f,0,f===2?2.9:2,.95,f===2?2.9:2,we);p(u*5,23,0,u*11,16,0,1.3,r),i("cloth",u*14,13,0,3,17,2,Ue)}l(0,23,0,34,2.1,5,r),i("roof",0,24,0,37,5.2,10,Ze),l(0,29.3,0,20,.47,.68,we)}))}function l2(e,t,o,s,a,n,r){const{at:c,group:i,box:l,part:p}=e.b;c(t,o,s,a,1,()=>i("rail",()=>{p("ashlar",0,-.52,0,n,1.43,11,r),l(0,1.81,5.4,n,.53,.6,be);for(let d=0;d<5;d++)l((d-2)*n*.2,.9,5.4,.8,2.7,.8,us)}))}function a4(e){const{hall:t,span:o,peak:s,parts:{ship:a},b:{part:n,box:r,group:c}}=e;for(let i=0;i<61;i++){const l=.54+i*(Va-1.08)/60,p=Oe(l),d=Ie(l),u=$e/2-l,f=i%10===0;it(e,560*p,13,560*d,49.4,51,u,ut,1),t(562*p,13,562*d,u,f?2.85:1.84,f?3:1,f?n0:Ze,ut),(i===0||i===60)&&it(e,489*p,27,489*d,36,31,u,Pt,-3),i%3!==1&&t(489*p,27,489*d,u,1.95,i%6?1:2,Ze),c("walls",()=>{n("ashlar",588*p,14,588*d,52,14,9,ut,u),r(588*p,21,588*d,52,1.4,10,us,u)})}for(const i of xe){for(let p=0;p<8;p++){const d=564+94*p,u=i*(245+p*18);it(e,d,9,u,97,53,-.19*i,ut,-21);for(const f of[-22,22])t(d+f,9,u+f*.19*i,i>0?$e-.19:-.19,2,p%3===1?2:1,n0,ut);p%2===0&&(it(e,d,7,u-i*87,16,143,0,Pt,-16),a(d+36,u-i*119,-i*.18,2.4,p%4?Ue:ut))}const l=[[136,687,226,104],[-463,505,389,135],[-985,316,282,102],[-240,1502,154,126],[1474,538,132,89]];for(const[p,[d,u,f,m]]of l.entries()){const h=f+i*(p===1?42:17);s(d,h,u*i,m,h*.64),t(d,h,u*i,$e/2,m/19,p===1?5:3,n0,ut);for(let g=0;g<6;g++){const x=(g+.5)*Va/6;t(d+m*.68*Oe(x),h,i*u+m*.68*Ie(x),$e/2-x,m/53,g%3===1?2:1,Ze)}if(p<2){const[g,x,v]=l[p+1];o([d-m*.82,h,i*u],[g+88,v+i*(p?17:42),i*x],16)}}it(e,1770,12,293*i,86,86,0,Pt,-30),t(1770,12,293*i,$e/2,5.1,5,Ze,ut),o([417,6,137*i],[542,9,227*i],15);for(let p=0;p<6;p++){const d=.47+p*.146,u=409*Oe(d),f=i*409*Ie(d);it(e,u,32,f,59,48,$e/2-i*d,Pt,9),t(u,32,f,$e/2-i*d,2.9,p%3?2:4,n0,ut),l2(e,437*Oe(d),32,437*Ie(d)*i,$e/2-i*d,65,Pt),p%2===0&&e.b.at(u,32,f,$e/2-i*d,1,()=>e.mark.pole(21,20,30,Ue))}for(let p=0;p<10;p++){const d=.51+p*.099,u=359*Oe(d),f=i*359*Ie(d),m=$e/2-i*d;t(u,28,f,m,1.75,p%3===0?3:1,Ze),it(e,u,28,f,34,26,m,Pt,5)}o([366,7,i*132],[377,32,i*166],11),c2(e,368,32,i*161,0,1.57,Ue)}s(-671,489,0,199,264),t(-671,489,0,$e/2,10.4,4,n0,ut);for(const i of xe){for(let l=-1;l<=1;l++)t(-671+l*67,489,i*122,$e/2,4,l?2:4,Ze,ut);o([-638,489,i*156],[-447,389+42*i,i*416],22)}c("ring",()=>{n("hoop",-671,660,0,212,212,212,us,$e/2),n("hoop",-671,660,0,192,192,109,we,$e/2);for(let i=0;i<24;i++){const l=i*Va/24;n("stone",-671,660+212*Oe(l),212*Ie(l),9,i%3?9:24,9,we,0,l)}})}function i4(e){const{b:{group:t,part:o,box:s,at:a},hall:n,parts:{ship:r},span:c}=e;for(const[i,l,p]of[[534,10,43],[708,57,51],[898,116,63],[1105,236,69]])for(let d=0;d<p;d++){const u=3.17*(d/(p-1)-.5),f=i*Ie(u),m=432-i*Oe(u);if(i===534&&Mt(f)<208||i===1105&&Mt(u)>1.37)continue;const h=d%8===0;if(i>534&&a(f,l,m,-u,1,()=>{t("walls",()=>{const g=i*3.19/(p-1);o("ashlar",0,-2,32,g,5,13,Pt),s(0,2,38,g,1,1,Ue);for(const x of xe)s(x*g*.42,-11,38,2.3,29,2.3,be)})}),n(f,l,m,-u,h?2.41:1.71+.4*Ie(d*9),h?4:d%3?1:2,d%3?3160393:11090980,ut),d%4===0&&a(f,l,m,-u,1,()=>e.mark.pole(-17,15,32,Ue)),d%4===2&&e.parts.tree(f+22*Oe(u),l,m+22*Ie(u),21+7*Ie(d),d%3?4223579:13856045),i>534&&d%8===4){const[g,x]=i===708?[553,10]:i===898?[719,57]:[925,116];c([(i-21)*Ie(u),l,432-(i-21)*Oe(u)],[g*Ie(u-.049),x,432-g*Oe(u-.049)],13)}}for(const i of xe){const l=i<0?Ue:ut;for(let u=0;u<6;u++){const f=i*(.52+u*.183),m=371*Ie(f),h=432-371*Oe(f);it(e,m,9,h,24,282,-f),nr(e,m,9,h,-f,24,282,l),n(m,9,h,-f,1.32,u%2?3:2,Ze,l),u&&r(m+34*Oe(f),h+34*Ie(f),-f,2.76,u%2?l:Ze),r(m*.736+22*Oe(f),432-273*Oe(f)+22*Ie(f),-f,.96+u*.18,l)}for(let u=0;u<6;u++){const f=i*(414+71*u),m=672+u*144;it(e,f,11,m,139,122,-.46*i,Pt,-25),n(f,11,m,-.46*i,4,2+u%3,u%2?Ze:10962987),u&&c([f-71*i,11,m-84],[f,11,m-59],13),r(f-143*i,m,-.3*i,2+u*.22,u%2?Ue:ut)}for(let u=0;u<8;u++){const f=1512*i,m=82*u-120;it(e,f,14,m,139,81,0,Pt,-24),n(f,14,m,i*$e/2,4.4,u%4?2:4,Ze,l),r(f-i*108,m,.1*i,2.41,u%2?l:ut)}const p=286*i,d=585;it(e,p,16,d,144,144,0,ut,-23),c([p+i*62,16,d],[i*410,11,632],18),t("tower",()=>a(p,16,d,0,1,()=>{o("taper",0,93,0,61,186,61,l);for(let u=0;u<5;u++){const f=u*42+15,m=64-u*4.4;o("post",0,f,0,m,5,m,u%2?Ze:we);for(let h=0;h<12;h++)s((m-3)*Ie(h*$e/6),f-8,(m-3)*Oe(h*$e/6),6,9,2,M0,h*$e/6)}o("post",0,188,0,49,11,49,Ze),o("stone",0,226,0,32,38,32,16764521);for(let u=0;u<8;u++)o("post",37*Ie(u*$e/4),222,37*Oe(u*$e/4),2.4,66,2.4,we);o("cone",0,278,0,52,49,52,Ze),o("stone",0,305,0,5,10,5,we)}))}c2(e,0,116,-412,0,5.4,Ue),e.b.group("ring",()=>{for(const i of[128,112])e.b.part("hoop",0,428,-657,i,i,85,we);for(let i=0;i<24;i++){const l=i*Va/24;s(Ie(l)*147,428+Oe(l)*147,-657,5,i%3?23:51,6,we,0,0,-l)}})}function r4(e){const{b:{group:t,part:o,at:s,box:a,line:n},hall:r,span:c,parts:{ship:i}}=e;for(const[p,[d,u,f]]of Jc.entries()){r(d,f,u,0,5.6,3+p,4216911,ut);for(const m of xe)r(d+m*52,f,u+25,0,2,2,M0)}c([-649,489,-720],[32,692,-958],17),c([155,692,-972],[632,376,-691],17);for(const p of xe){for(const[d,u]of[[472,83],[546,83],[691,145],[774,145],[918,218]]){const f=p>0;for(let m=0;m<23;m++){const h=-307+m*41,g=p*(d+Ie(m*.75)*5);if(f&&d===546&&m%3===1){s(g,u,h,0,1,()=>e.mark.wheel(0,0,2.68));continue}r(g,u,h,-p*$e/2,m%6===0?2.33:1.55+.33*Ie(m*7),m%6===0?4:m%2?1:2,f?9257777:3561811),d===472&&m%2===0&&s(g,u,h,0,1,()=>e.mark.pole(-p*21,0,27,f?Ue:Ze))}}for(const d of[-246,82,410])c([p*574,83,d],[p*659,145,d],14),c([p*808,145,d],[p*876,218,d],16);for(let d=0;d<8;d++){const u=p*(163+d*2),f=355+106*d;it(e,u,10,f,57,108,0,Pt,-24),r(u,10,f,0,2.6,1+d%3,3955559),d%3===0&&nr(e,u,10,f,p>0?$e:0,57,106,Ue),i(u-p*52,f,.13*p,2.2,Ue)}for(let d=0;d<19;d++){const u=-307+50*d,f=p*326;r(f,28,u,-p*$e/2,2.35,d%4===0?4:1,8864554),d%3===1&&c([f+20*p,28,u],[431*p,83,u],9)}for(let d=0;d<7;d++){const u=212*p,f=d*45,m=52-d*4;it(e,u,m,f,54,45,0,Pt,1),r(u,m,f,-p*$e/2,1.7,d%3?1:3,3164993),l2(e,192*p,m,f,-p*$e/2,45,Pt),e.parts.tree(p*231,m,f+13,21+7*Oe(d),d%3?2577731:13395511)}c([p*190,28,287],[p*163,10,322],15),c([p*191,52,51],[p*89,e.y,51],11),c([p*170,10,400],[p*326,28,412],11),it(e,1528*p,18,-136,158,140,0,Pt,-35),r(p*1528,18,-136,0,6,5,Ze),c([p*954,218,-139],[p*1467,18,-139],21)}const l=-240;t("bell",()=>s(0,125,l,0,1,()=>{for(const p of xe)o("taper",p*142,43,0,24,310,24,be),o("post",p*142,193,0,29,14,29,us),n(p*142,81,0,p*61,208,0,15,Ue),o("cloth",p*166,106,0,24,178,9,Ue);a(0,204,0,381,18,46,be),o("roof",0,212,0,432,59,119,2639694),o("post",0,156,0,9,94,9,we),o("taper",0,52,0,83,133,83,us);for(const p of[-12,-4,79,109])o("post",0,p,0,86-p*.21,6,86-p*.21,we);for(let p=0;p<16;p++){const d=Va*p/16;n(83*Ie(d),-1,83*Oe(d),64*Ie(d),80,64*Oe(d),3,we)}}))}function c4(e){const{hall:t,b:{part:o,box:s,group:a,line:n,at:r},span:c,parts:{ship:i}}=e;for(const l of xe){const p=l*195;it(e,p,12,218,53,332,0,gn,-17),nr(e,p,12,218,l<0?0:$e,53,332,Ze);for(let d=0;d<6;d++){const u=154+d*38;t(p,12,u,-l*$e/2,1.96,d%3===0?4:1,1532789,gn),i(l*142,u,.14*l,1.48,d%2?Ze:ut)}c([l*213,12,303],[l*252,11,303],13),c([l*208,12,208],[l*321,11,208],9);for(let d=0;d<36;d++){const u=(d-17)*68+21*l,f=ja(u),m=Math.atan((ja(u+8)-ja(u-8))/16)-l*$e/2;d%3!==0&&e.parts.tree(l*(f+54),11,u,19+12*Ie(d),3567978);for(const[h,g]of[[91,11],[160,11],[334,86]]){const x=d%6===0?3.49:2+.48*Oe(d*5.3+h);t((f+h)*l,g,u,m,x,d%6===0?4:1+(d%3===2),h===91?Ze:2520713,gn)}if(d%4===0&&Mt(u)>286){const h=(f-41)*l;it(e,h,10,u,209,19,0,gn,-19),nr(e,h,10,u,-l*$e/2,19,209,Ze),i(h-75*l,u+31,.48*l,2+d%3*.37,d%3?ut:Ze),r(h,10,u,0,1,()=>e.mark.pole(0,0,18,Ze))}d%6===3&&c([l*(f+161),11,u+27],[l*(f+325),86,u+24],12)}for(let d=0;d<9;d++){const u=(d-4)*328-60*l,f=l*(ja(u)+533),m=132+139*(1+Oe(d*2.31+l))+(4-Mt(d))*18,h=.18*l*Ie(d);a("pillar",()=>r(f,150,u,h,1,()=>{for(let g=0;g<6;g++){const x=m*(1-g*.137)*(.84+.22*Ie(47*g+d*7.1)),v=52-4*g,y=l*(g*16-54)+Ie(g)*9,k=g*35-73+Ie(d*g)*13;o("cone",y,x*.47,k,v,x*1.14,v*1.4,g%2?gn:8233907,0,.148,-l*.14),o("stone",y-16*l,x*.35,k,v*.82,x*.52,v*1.45,g%2?8498607:14149598,.42*Oe(d+g),.165,-l*.16)}})),d%2===0&&r(f-l*120,86,u,0,1,()=>e.mark.pole(0,0,42,Ze))}for(let d=0;d<7;d++){const u=1420+d*74,f=(439-d*36)*l;it(e,f,8,u,89,74,.35*l,gn,-24),t(f,8,u,.35*l,3.55,d%2?2:4,Ze,gn),i(f-96*l,u,.5*l,2.73,d%3?ut:Ze)}c([l*358,11,-909],[l*112,147,-1174],16)}it(e,0,147,-1252,269,181,0,5663606,-22),t(0,147,-1252,0,9,6,Ze,gn);for(const l of xe)t(l*96,147,-1252,0,3,4,Ze,gn),a("tower",()=>{o("post",l*97,66,-1155,12,191,12,gn),o("cone",l*97,188,-1155,12,76,12,2520713)});a("tower",()=>{o("post",0,483,-1252,3,78,3,us);for(let l=0;l<8;l++){const p=l*$e/4;n(0,516,-1252,86*Ie(p),491,-1252+86*Oe(p),4,we),s(86*Ie(p),481,-1252+86*Oe(p),4,21,4,we)}o("hoop",0,491,-1252,86,86,82,we,0,$e/2),o("stone",0,535,-1252,17,26,17,6810090)})}function l4(e){const{hall:t,span:o,b:{part:s,box:a,at:n,group:r,line:c},parts:{ship:i}}=e;for(let u=0;u<4;u++){const f=u*$e/2,m=Ie(f),h=Oe(f);for(let v=-11;v<=11;v++){const y=66*v*h+849*m,k=849*h-66*v*m-214;if(k>10&&Bi(y,k)<151||v===0)continue;const C=(v+2*u)%7!==0?54+16*Oe(v*3+u):13;r("walls",()=>n(y,174,k,f,1,()=>{s("ashlar",0,C*.5-12,0,67,C+24,38,Rt),a(0,C,0,67,2.5,42,6313818);for(let M=-2;M<=2;M++)s("ashlar",M*13,C+3,18,7.4,7,6,Rt),a(M*13,C/2,19.1,2.7,C,2.3,6709610)})),(v%4===1||v%4===-1)&&t(y,174+C,k,f,2.79,2,Rt,12543036)}n(849*m,174,849*h-214,f,1,()=>e.mark.gate(0,0,6,!0));const g=824*(m+h),x=824*(h-m)-214;it(e,g,234,x,163,163,0,Rt,125),t(g,234,x,f,8,u+3,Rt,10309687);for(let v=0;v<5;v++){const y=1494*m+v*48*h,k=1494*h-v*48*m-214;it(e,y,14,k,49,109,f,Rt,-27),t(y,14,k,f,2.88,v===0?4:1,Rt,10379329),v%2===0&&i(y+94*m,k+94*h,f,1.9,10893350)}for(let v=-6;v<=6;v++){const y=77*v*h+711*m,k=711*h-77*v*m-214;k>0&&Bi(y,k)<207||Mt(y)<40||t(y,131,k,f,2.81,v%3?1:3,Rt,12875602)}}const l=-402,p=61;for(let u=-9;u<=9;u++)for(let f=-8;f<=8;f++){const m=u*73,h=f*73-209,g=Ps(Mt(m),Mt(h+214));if(g>686||!u||!f||g>389&&g<562||h>-455&&Bi(m,h)<212||m*m+h*h<255**2||(m-l)**2+(h-p)**2<201**2||m*m+(h+493)**2<204**2)continue;const x=g>450?131:83;t(m,x,h,(u>0?-1:1)*$e/2,3.1+Ie(u*17+f)*.52,(u+f)%4===0?3:2,Rt,(u+f)%3?9006171:11555637),(u+f)%3===1&&n(m,x,h,0,1,()=>e.mark.pole(0,31,38,Ue))}const d=-509;for(let u=0;u<5;u++){const f=346-u*54;it(e,0,147+u*32,d,f,f,0,Rt,u===0?65:115+32*u);for(let m=0;m<4;m++){const h=m*$e/2;n(0,147+u*32,d,h,1,()=>r("stairs",()=>{for(let g=0;g<12;g++)a(0,-g*2.7-2,f/2+g*2.25,45,4,2.5,7431013);for(const g of xe)c(g*24,4,f/2,g*24,-28,f/2+27,3,us)}))}}t(0,275,d,0,6,3,Rt,13128239);for(const u of xe)for(let f=-1;f<=1;f++){const m=125*u,h=d+f*122;r("pillar",()=>{s("taper",m,292,h,18,231,18,Rt),s("cone",m,439,h,11,62,11,us),s("cloth",m,357,h+16,18,84,13,Ue)})}for(let u=0;u<32;u++){const f=Va*u/32;n(l,123,p,f,1,()=>r("walls",()=>{for(let m=0;m<5;m++){const h=87+m*16;s("ashlar",0,5*m-20,h,.2*h,42+m*11,17,m%2?Rt:7689303)}u%4===0&&s("cloth",0,64,154,12,32,14,Ue)}))}e.foundation(()=>s("post",l,94,p,164,62,164,Rt));for(const u of[322,515]){const f=.49*u+164+46*Ie(u/126);for(const m of xe)it(e,f+233*m,137,u,33,42,0,Rt,62);o([f-233,137,u],[f+233,137,u],17)}}function f4(e){switch(e.p.name){case"叠霄城":return a4(e);case"望曙港":return i4(e);case"沉钟岛":return r4(e);case"霜鳍港":return c4(e);case"玄垣墟":return l4(e)}}const s0=Object.freeze(Object.defineProperty({__proto__:null,expand:f4,reserved:s4,terrain:n4},Symbol.toStringTag,{value:"Module"})),{PI:$o,abs:Qt,min:u4,max:d4,sin:po,cos:Vo,sqrt:L0}=Math,Ra=2*$o,Uo=2193538,A0=15060639,C0=15306783,a0=[Uo,Ue,A0,2578842,C0];function Ln(e,t,o){const s=d4(0,u4(1,(o-e)/(t-e)));return s*s*(3-2*s)}function f2(e,t){return L0(e*e+t*t*.72)}const Ka=[];for(let e=0;e<15;e++){const t=Ra*e/15,o=1180+175*Vo(7*t);Ka.push([po(t)*o,Vo(t)*o*1.12,55+41*(1-Vo(t))+42*po(3*t),165])}for(const e of xe)for(const[t,o,s]of[[310,266,73],[664,538,118],[753,29,163],[516,-406,197],[1470,-312,181]])Ka.push([e*t,o,s+e*12,161]);Ka.push([0,-570,213,288]);function p4(e,t,o,s,a){const n=t*t+o*o;if(n>2250**2||n<148**2)return s;if(e.name==="驮日城"){const i=f2(t,o),l=a(.006*t,.006*o)-.5,p=i+14*po(o*.013)+22*l,d=Qt(p-483),u=36+47*Ln(660,712,i)+71*Ln(955,1036,i),f=227*Ln(-822,-1231,o)*Ln(596,327,Qt(t)),m=-13+(u+f+13)*Ln(55,101,d),h=Ln(1300,1610,i+l*128),g=96+127*a(t*.003+21,o*.004)+128*l,x=m+(g-m)*h;return s+(x-s)*Ln(158,204,i)*Ln(2200,1830,L0(n))}const r=a(.004*t,.004*o);let c=s;for(const[i,l,p,d]of Ka){if(Qt(i-t)>d*1.75||Qt(l-o)>d*1.75)continue;const u=L0((i-t)**2+(l-o)**2)/d;c+=(p-c)*Ln(1.44+r*.29,.93,u)}return c}function h4(e,t,o){return e.name==="驮日城"?f2(t,o)<1250:Qt(t)<138&&o>181?!1:Ka.some(([s,a,,n])=>(s-t)**2+(a-o)**2<n*n)}function m4(e){const{b:t,parts:o,ground:s,span:a,random:n,lane:r,foundation:c}=e,{part:i,box:l,group:p,at:d,line:u}=t,f=(h,g,x,v)=>{p("tree",()=>{l(h,g+v*.46,x,v*.064,v,v*.064,be);for(let y=0;y<6;y++){const k=y*Ra/6;i("crown",h+.19*v*po(k),g+v,x+.19*v*Vo(k),v*.49,v*.28,1,y%2?4551232:7575881,k,1.13)}})};function m(h,g,x,v,y,k){e.building("tower",()=>d(h,g,x,v,y,()=>{i("ashlar",0,5,0,8.5,13,8.5,13273931),i("ashlar",0,12.5,0,10.4,2.5,10.4,16765319);for(const w of xe)for(const z of xe)l(w*3.37,17,z*3.37,1.32,7.5,1.32,15315575),l(w*4,7,z*4,1.12,15,1.12,10706734);for(const w of[13,20])l(0,w,0,10.96,.38,10.96,k),l(0,w+.38,0,10.7,.34,10.7,we);i("cupola",0,20.6,0,5,5.6,5,k),i("cloth",0,10,4.58,2.8,5.6,1,Uo)}))}for(const[h,g]of[[275,22],[370,26],[619,38],[791,44],[904,50],[1132,58],[1231,60]])for(let x=0;x<g;x++){const v=Ra*(x+.22)/g,y=h*po(v),k=h*Vo(v)/L0(.72);if(Qt(y)<96||Qt(k)<48||k<-722&&Qt(y)<610)continue;const w=s(y,k);if(w<8)continue;const z=(h<400?1.6:2.36)+n()*.89;x%6===1?m(y,w,k,v,z*1.26,x%4===1?Uo:2642307):o.adobe(y,w,k,v+$o,z,x%3?1:2),x%3===0&&f(y+21,s(y+21,k),k,23+n()*14)}for(const h of xe){a([h*384,37,0],[h*581,37,0],20,Uo);for(let g=0;g<17;g++){const x=(g+1)*$o/18,v=h*po(x),y=Vo(x)/L0(.72),k=h*x+$o;for(const w of[201,328]){const z=v*w,C=y*w;if(Qt(z)<65||Qt(C)<30)continue;const M=s(z,C),A=g%4===1?2.91:1.86;o.adobe(z,M,C,k,A,2),g%4===1&&p("dome",()=>i("cupola",z,M+10*A,C,4.5*A,5*A,4.5*A,Uo));for(const b of xe){const $=z+b*24*Vo(k),S=C-b*24*po(k);f($,s($,S),S,22+n()*19)}}}for(const g of xe){const x=h*$o/2;for(let v=0;v<5;v++){const y=h*49,k=g*(195+v*49),w=s(y,k);o.adobe(y,w,k,-x,3.1,2),p("banner",()=>{for(const z of xe)l(y+h*21,w+20,k+14*z,.9,42,.9,be);i("cloth",y,w+40,k,29,48,15,v%2?Uo:C0,x,$o/2)})}}for(const g of xe){const x=g*571;m(h*48,36,x+122*g,0,3.5,Uo)}a([0,37,435*h],[0,37,713*h],24,C0),r(0,37,574*h,0,251,"market");for(let g=0;g<86;g++){const x=(g+.5)/86*$o,v=h*po(x)*397,y=Vo(x)*468;if(Qt(v)<32||Qt(y)<28)continue;const k=s(v,y);k>3&&f(v,k,y,24+n()*16)}}for(let h=0;h<3;h++){const g=-815-210*h,x=144+h*121;c(()=>{i("ashlar",0,x-139,g,782-98*h,278,177,12877894),l(0,x,g,789-98*h,6,181,A0)});for(let v=-6+h;v<=6-h;v++){const y=v*58;p("wall",()=>{i("ashlar",y,x-59,g+89,11,118,10,15180378),l(y,x-14,g+95,13,2,3,we),Qt(v)>1&&i("cloth",y,x-49,g+96,11,66,6,v%2?Uo:Ue)})}for(const v of xe){for(let y=1;y<=5-h;y++)o.adobe(v*(y*59+19),x+3,g-.5*y,0,4.22,2+y%2);m(v*(371-49*h),x+3,g+45,0,5.32,Uo),h<2&&a([v*43,x+4,g-67],[v*43,x+125,g-136],17,Uo)}h===2&&(o.adobe(0,x+3,g,0,10,2),p("dome",()=>i("cupola",0,x+101,g,57,72,57,Uo)))}p("ring",()=>{for(const h of[118,134])i("hoop",0,647,-1348,h,h,166,we);for(let h=0;h<36;h++){const g=Ra*h/36;u(po(g)*118,647+Vo(g)*118,-1348,po(g)*164,647+Vo(g)*164,-1348,h%3?3:9,C0)}for(const h of xe)u(h*87,383,-1348,h*62,539,-1348,10,we)})}function g4({b:e,parts:t,ground:o,span:s,random:a,lane:n,fine:r}){const{part:c,line:i,box:l,group:p,at:d}=e;function u(f,m,h,g,x){p("pavilion",()=>d(f,m,h,0,g,()=>{c("post",0,3,0,.56,9,.56,we);for(let v=0;v<12;v++){const y=Ra*v/12,k=po(y),w=Vo(y);i(0,6.76,0,6*k,2.2,6*w,.062,we),i(6*k,2.2,6*w,10*k,0,10*w,.043,be),c("cloth",6*k,1.78,6*w,1.77,2.19,.16,v%2?x:C0,y),c("cloth",2.71*k,4.08,2.71*w,1.82,5.85,.3,v%3?A0:x,y,-.91)}c("cone",0,8,0,.47,2.4,.47,we)}))}for(const[f,[m,h,g,x]]of Ka.entries()){const v=x>200,y=a0[f%5],k=v?24:7.3+f%3*1.22,w=o(m,h);u(m,w,h,k,y),t.felt(m,w,h,$o,k*.46,A0);for(let z=0;z<(v?36:16);z++){const C=(z+.55)*Ra/(v?36:16),M=m+po(C)*x*.77,A=h+Vo(C)*x*.77,b=o(M,A);if(b<5||Qt(M)<133&&A>0)continue;const $=1.84+a()*.92;t.felt(M,b,A,C+$o,$,z%4===1?y:A0),z%4===0&&p("flag",()=>{l(M+13,b+18,A,1,38,1,be),c("cloth",M+18,b+31,A,10,8,3,a0[(f+z)%5],.03)})}if(Qt(m)<710&&h<550&&n(m,w+.05,h+x*.57,$o/2,x*.65),v)for(const z of xe){s([z*159,214,-526],[z*378,198+z*12,-421],9,Ue);const C=z*165,M=o(C,-124)+121;p("banner",()=>{for(const[b,$,S]of[[-434,213,170],[-124,M-121,121]]){c("post",C,$+S*.5,b,3.6,S+8,3.6,be),c("cone",C,$+S+12,b,6,24,6,we);for(const T of[6,15,31,60])c("post",C,$+S-T,b,6,2.8,6,we);l(C,$+S-13,b,56,2.6,2.6,we);for(const T of xe)c("cloth",C+19*T,$+S-51,b,15,77,8,T===1?Uo:Ue)}const A=b=>376+(M-383)*b-51*po(b*$o);for(let b=0;b<22;b++){const $=b/22,S=(b+1)/22;i(C,A($),-434+310*$,C,A(S),-434+310*S,1.2,be),c("cloth",C,A($)-10,-434+310*$,12,21,4,a0[b%5],$o/2)}});for(let A=0;A<7;A++)t.tent(z*(296+A*38),o(z*(296+A*38),-176),-176,.18,2.4,a0[A%5])}}for(const f of xe)for(let m=0;m<5;m++){const h=175+m*192,g=f*(146+m*17),x=o(g,h),v=(x+o(-g,h))/2;p("banner",()=>{l(g,x+41,h,1.73,84,1.73,be),c("cone",g,x+86,h,2,9,2,we);for(let y=0;y<12;y++){const k=y/12,w=k+1/12,z=C=>x+79+(v-x)*C-29*po($o*.5*C);i(g*(1-k),z(k),h,g*(1-w),z(w),h,.43,we),(r||y%2===0)&&c("cloth",g*(1-k),z(k)-4,h,6,9,1,a0[(y+m)%5])}})}}function v4(e){e.p.name==="驮日城"?m4(e):g4(e)}const dl=Object.freeze(Object.defineProperty({__proto__:null,expand:v4,reserved:h4,terrain:p4},Symbol.toStringTag,{value:"Module"})),x4={枕霞谷:Hr,折圭山:Hr,悬烛宫:Hr,九栅关:ul,环玺京:ul,叠霄城:s0,望曙港:s0,沉钟岛:s0,霜鳍港:s0,玄垣墟:s0,驮日城:dl,千绳庭:dl},y4=e=>x4[e.name],w4=9216,b4=45952;function pl(e,t,o){const s=Math.max((Math.abs(e-w4)-20)/24,(Math.abs(o-b4-3550)-76)/32,(t-5)/7),a=Math.min(1,Math.max(0,s));return 1-a*a*(3-2*a)}const Tp=null,{abs:Ve,min:J0,max:no,sin:sr,cos:u2,sqrt:N0}=Math,ls=-21,z4=[0,3320,1960,1320],ct=(e,t,o)=>e+(t-e)*o;function he(e,t,o){const s=J0(1,no(0,(o-e)/(t-e)));return s*s*(3-2*s)}let hl=18729;const So=()=>(hl=Math.imul(hl,1664525)+1013904223>>>0)/4294967296;function Tc(e,t,o,s,a){const n=So()*Math.PI,r={x:e,z:t,c:u2(n),s:sr(n),r:o,aspect:s,high:a};mr("islands",r,e,t,o*1.6)}for(const e of Nt){const t=e.region==="inner"||e.region==="outer"||e.region==="fog",o=e.name==="吞潮眼"||e.name==="醒海涡",s=e.type==="港口",a=e.name==="叠霄城",n=o?760:[0,1510,910,600][e.tier];if(t){const c=e.region==="fog"?96:e.region==="outer"?270:204;o||Tc(e.x,e.z,n,.66+.33*So(),a?114:c*(.75+So()*.44));const i=o?14:7;for(let l=0;l<i;l++){const p=(l+.45*So())*Math.PI*2/i,d=n*(1+So()*.52),u=n*(.1+.21*So());Tc(e.x+u2(p)*d,e.z+sr(p)*d,u,.5+.45*So(),24+So()*J0(u*.6,100))}}const r={...e,sea:t,ring:o,port:s,peak:a,domain:y4(e)};mr("sites",r,e.x,e.z,a?2600:s&&t?n*2.3:r.domain?2300:780)}for(let e=0,t=0;e<500&&t<160;e++){const o=(25+So()*655-600)*64,s=(68+So()*885-124)*64;if(Ve(o)<6600&&s<6500||Nt.some(n=>(o-n.x)**2+(s-n.z)**2<(n.tier===1?3400:2130)**2))continue;const a=64+So()*288;Tc(o,s,a,.45+So()*.38,22+a*.37*So()),t++}function d2(e,t){var s;const o=(s=fs(e,t))==null?void 0:s.sites;if(!o)return!1;for(const a of o){const n=e-a.x,r=t-a.z,c=Ve(n),i=Ve(r);if(a.domain&&n*n+r*r<2300**2&&a.domain.reserved(a,n,r))return!0;if(a.peak){if(n*n+r*r<328*328||n>310&&n<580&&i<162)return!0}else if(a.name==="织烟坊"){if(Ve(n-r)<150&&Ve(n+r)<320)return!0}else if(a.name==="枕霞谷"){if(Ve(c-59)<27&&Ve(r+22)<22||Ve(c-78)<17&&Ve(r-66)<16||Ve(c-162)<28&&Ve(r+80)<25||Ve(n+57)<12&&Ve(r-17)<27||c<16&&r<180&&r>-232)return!0}else if(a.port){if(c<122&&r>-79&&r<167)return!0}else if(a.ring){if(c<100&&i<100)return!0}else{const l=a.tier===1?134:a.tier===2?95:66;if(c<l&&i<l||c<24&&i<l+52)return!0}}return!1}const ml=[["白栎坳",0,325,104,228],["千绳庭",-54,378,213,280],["鸣鬃集",152,-125,110,184],["环玺京",-305,45,95,175],["衣雪峰",18,125,95,60],["烟橘岛",-121,47,64,85],["丝雨坞",-161,139,83,134],["雨蜕寨",-317,172,103,61],["量松门",280,205,75,135],["续篙渡",-246,196,145,76],["杳春涧",96,318,116,182],["白酪滩",105,-215,189,99]].map(([e,t,o,s,a])=>{const n=Nt.find(r=>r.name===e);return{x:n.x+t,z:n.z+o,w:s,h:a}});function Tn(e,t){return Ve(e)>=5500||t>=4700||t<=-9500}function p2(e,t,o){const s=o(.012*e,.009*t+4)-.5,a=o(.0055*e+.002*t+.46*s,.0036*t)*.72+(s+.5)*.28,n=he(36200,39700,t)*he(10200,17500,e);let r=he(.48+.1*n,.77+.08*n,a);const c=e-ft.x,i=t-ft.z;if(Ve(c)<910&&Ve(i)<950){const l=((c-354)/378)**2+((i-402+.2*c+61*s)/166)**2,p=he(950,615,no(Ve(c),Ve(i)));r=no(r*(1-.83*p),he(1.78,.57,l))}for(let l=0;l<ml.length;l++){const p=ml[l],d=e-p.x,u=t-p.z;if(Ve(d)>p.w*1.5||Ve(u)>p.h*1.5)continue;const f=((d+p.w*.36*s)/p.w)**2+(u/p.h)**2;r=no(r,he(1.55,.46,f+.46*(a-.5)))}return r}function k4(e,t,o){if(Ve(e)<4200&&t>-8200&&t<3400)return!0;if(Tn(e,t)&&p2(e,t,o)>.68)return!1;const s=600+e/64,a=124+t/64;if(a<150)return o(.013*e,.013*t)>.81;if(s<700)return!0;const n=o(.0029*e+114,.0031*t)*.73+o(.018*e,.018*t)*.27,r=he(940,883,s)*he(210,264,a)*he(554,503,a),c=he(474,529,a)*he(707,664,a);return n>no(.86*r,.74*c)}function e1(e,t,o){const s=e+125*(o(e*.0021,t*.0019)-.5)+23*(o(e*.009,t*.011)-.5),a=t+96*(o(e*.0014+31,t*.0026)-.5),n=.54*Ve(o(s*.0027,a*.0031)-.5)+.29*Ve(o(s*.006,a*.0067)-.5)+.12*Ve(o(e*.014,t*.014)-.5)+.05*Ve(o(e*.041,t*.041)-.5),r=no(0,1-n*2.2);return r*r}function M4(e,t,o,s){let a=ls;for(let n=0;n<o.length;n++){const r=o[n],c=e-r.x,i=t-r.z,l=c*r.c+i*r.s,p=(i*r.c-c*r.s)/r.aspect,d=N0(l*l+p*p)/r.r;if(d>1.45)continue;const u=.54*(s(e*.003,t*.003)-.5)+.24*(s(e*.011,t*.009)-.5)+.12*(s(e*.027,t*.033)-.5),f=d+u;if(f>=1)continue;const m=ct(ls,8,he(1,.84,f)),h=r.high*(.21+.79*e1(e,t,s))*he(.94,.24,f);a=no(a,m+h)}return a}function S4(e,t,o,s,a){const n=t*.86+e*.51,r=e*.86-t*.51,c=82*sr(.0058*r+6*o)+115*s,i=(n+c)*.0037,l=i-Math.floor(i),p=J0(l/.74,(1-l)/.26),d=a(e*.0019+24,t*.0017),u=sr(n*.064+r*.019+.038*c);return(21+27*d)*p*(.37+.63*p)+3.5*u*(1-p)}function A4(e,t,o,s){const a=pf(e,t);if(a<-420)return ls;const n=o(e*72e-5,t*88e-5)-.5,r=o(e*.0029,t*.0031)-.5,c=420*n+190*r,i=415*(o(t*91e-5,e*86e-5)-.5)+156*(o(t*.0032,e*.0023)-.5),l=a+c+69*(o(e*.009,t*.007)-.5)+33*(o(e*.025,t*.022)-.5);if(l<=-60)return ls;const p=F3(e+c,t+i),d=he(21300,26100,t+c)*he(37200,33300,t+i),u=he(22e3,18200,e+i)*he(6400,9500,t)*he(28900,24400,t),f=e1(e,t,o),m=37+38*n+16*r+f*24,h=p*(.78+.44*n)*(.22+.78*f),g=he(.22,.49,h)*72+he(.4,.7,h)*90,x=ct(m+463*h,25+16*n+5*r+10*f+75*h,d),v=u?ct(x,32+20*n+6*r+S4(e,t,n,r,o)+g+5*f,u):x,y=s!=null&&s.length?vf(e,t,s,o,f):0,k=ct(ls,6,he(-60,20,l))+he(0,405,l)*no(y,J0(572,v));return q3(e,t,k,o)}function C4(e,t,o,s){const a=N0(e*e+t*t);if(a<448){let i=function(d,u){const f=he(d,u,a);return he(d,u,a+c*4*f*(1-f))};const c=(s(e*.027,t*.026)-.5)*12+(s(e*.079,t*.065)-.5)*4;let l=300-90*i(42,76)-64*i(114,138)-68*i(178,202)-48*i(244,276)-24*i(317,345);const p=he(114,145,e)*he(307,240,e)*he(62,28,Ve(t)+c);l=ct(l,17+1.6*c,p),o=ct(l,o,he(348,448,a))}const n=Ve(t)-.14*no(0,e-445),r=he(316,345,e)*he(253,140,n)*he(2600,2250,e);return ct(o,ct(6,ls,he(419,449,e)),r)}const gl=[[-310,-25,365,108,168],[-248,-199,247,102,118],[-168,-317,325,83,97],[-36,-355,154,68,78],[59,-431,233,106,132],[128,-315,205,68,96],[218,-211,402,95,123],[325,-157,318,105,176],[275,96,306,92,110]];function $4(e,t,o,s,a){const n=Ve(e),r=N0(e*e+t*t);if(r>=680)return o;const c=(s(e*.013,t*.012)-.5)*37,i=no(n-17*he(85,245,t),-t-20);let l=10+62*he(103,140,n+c*he(103,123,n)*he(140,125,n));if(i>188){const u=(s(e*.008+18,t*.013)-.5)*78+c,f=e1(e,t,s);let m=77+f*79+s(e*.009,t*.009)*42;for(let h=0;h<gl.length;h++){const g=gl[h],x=(e-g[0]+c*.68+u*.21)/g[3],v=(t-g[1]+u*.54)/g[4],y=x*x+v*v;y<1.9&&(m=no(m,74+(g[2]-34+f*58)*he(1.9,-.25,y)))}l=ct(l,m,he(188,267,i+u*he(188,278,i)))}const p=he(-196,-224,t);l=ct(l,72,p*he(-296,-252,t)*he(125,42,n));const d=ct(-5,10,he(3,14,a));return l=ct(d,l,he(14,58-36*p*he(75,38,n),a)),ct(l,o,he(365,660,r)*he(360,265,t)+he(265,360,t))}function T4(e,t,o,s,a,n){const r=t-e.x,c=o-e.z,i=N0(r*r+c*c);if(e.peak)return C4(r,c,s,a);if(e.ring){const u=N0((Ve(r)-50)**2+(c-10)**2);return no(s,ct(ls,6,he(31,15,u)))}if(e.name==="枕霞谷")return $4(r,c,s,a,n);if(e.name==="织烟坊"){const u=ct(-5,5,he(13,25,n));return ct(u,s,he(278,412,i))}if(e.port){const u=ct(5,-9,he(65,90,c)),f=e.sea?z4[e.tier]:220,m=Ve(r)-no(0,c-100)*.14,h=he(244,114,m)*he(-248,-115,c)*he(f,f-(e.sea?360:70),c);return ct(s,u,h)}const l=e.tier===1?165:108;if(i>=620)return s;const p=i+(a(t*.009,o*.009)-.5)*85*he(l,l+100,i),d=(1-he(l,e.sea?375:525,p))*he(48,90,n);return ct(s,e.level,d)}function vl(e,t,o,s,a){if(e<4120&&!(s!=null&&s.islands.length))return ls;let n=A4(e,t,o,s==null?void 0:s.peaks);if(s!=null&&s.islands.length&&(n=no(n,M4(e,t,s.islands,o))),n>ls&&a<475){const r=25+14*o(e*.002,t*.002),c=ct(-7,5,he(r-11,r+12,a));n=J0(n,ct(c,n,he(r+12,475,a)))}return n}function P4(e){for(const t of Nt){const o=fs(t.x,t.z),s=o.sites.find(n=>n.id===t.id),a=vl(t.x,t.z,e,o,z1(o.rivers,t.x,t.z));s.level=no(9,a)}return(t,o)=>{const s=fs(t,o),a=s!=null&&s.rivers.length?z1(s.rivers,t,o):480;let n=vl(t,o,e,s,a);const r=s==null?void 0:s.sites;if(r)for(let c=0;c<r.length;c++){const i=r[c],l=t-i.x,p=o-i.z;if(n=T4(i,t,o,n,e,a),i.domain&&l*l+p*p<2300**2){const d=i.domain.terrain(i,l,p,n,e,a);n=a<24?ct(n,d,he(6,24,a)):d}}return n}}const{sin:yt,cos:Mo,abs:Yt,min:h2,floor:ko,PI:t1}=Math,Rn=(e,t,o)=>new pe(e,t,o),ar=t1*2,xl=[10958122,12799010,11951145,9187635,15171894],yl=[1589566,5337411,2444870,4745027,5926986];function wl(e,t,o,s,a){e.save(),e.translate(t,o),e.rotate(a),e.scale(s,s),e.beginPath();for(const[n,r]of[[0,1],[.08,.39],[.71,.51],[.52,.24],[.99,-.14],[.55,-.14],[.63,-.66],[.24,-.39],[0,-1],[-.24,-.39],[-.61,-.68],[-.55,-.14],[-.99,-.14],[-.52,.24],[-.71,.51],[-.08,.39]])e.lineTo(n,r);e.closePath(),e.fill(),e.restore()}function j4(e){if(typeof document>"u")return new Lc;const t=document.createElement("canvas");t.width=1024,t.height=512;const o=t.getContext("2d"),s=e(7727),a=r=>"rgb("+r+","+r+","+r+")";for(let r=0;r<126;r++){const c=r*2.39996,i=(176+27*yt(5*c)+16*yt(9*c))*Math.sqrt(s()),l=256+Mo(c)*i,p=256+yt(c)*i;for(let d=0;d<16;d++){const u=c+s()*ar,f=s()*39;o.fillStyle=a(ko(95+s()*158)),wl(o,l+Mo(u)*f,p+yt(u)*f,3.8+s()*6.3,u+t1*.5)}}o.fillStyle="white",wl(o,768,256,245,-.08),o.strokeStyle="#c0945d",o.lineWidth=4;for(const r of[-1,1])for(let c=0;c<4;c++)o.beginPath(),o.moveTo(769,323),o.lineTo(769+r*189*yt(c*.51),299-220*Mo(c*.53)),o.stroke();const n=new pr(t);return n.anisotropy=2,n}const m2=`
  float habit=sin(dot(instanceMatrix[3].xz,vec2(2.341,5.186)));
  transformed.xz*=1.+habit*.18;
  transformed.x+=habit*position.y*position.y*.086;
`;function D4(e,t,o){const s=new mo({side:Ee,vertexColors:!0});return s.customProgramCacheKey=()=>"autumn-canopy-v5",s.onBeforeCompile=a=>{Object.assign(a.uniforms,{leaves:{value:e},windClock:t},cf(o)),a.vertexShader=rf+`uniform float windClock; varying float powder; varying vec2 canopy; varying float sun; varying vec3 grainPos;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      canopy=uv;
      vec3 world=(instanceMatrix*vec4(position,1.)).xyz;
      grainPos=position;
      powder=0.;
      vec3 axis=world-instanceMatrix[3].xyz;
      sun=.42+.7*smoothstep(.08,1.,position.y)+.23*dot(normalize(axis+vec3(0.,.01,0.)),vec3(-.31,.27,-.87));
      ${m2}
      if(uv.x>=0.){
        float crest=smoothstep(.34,1.,position.y+.17*habit);
        powder=powderAt(world.xz)*(.37+.63*crest);
        vColor.rgb*=mix(vec3(.78,.91,1.13),vec3(1.21,1.073,.92),crest);
        float breath=sin(windClock*1.45+world.z*.9+world.x*.52)+.54*sin(windClock*3.5-world.z*.29);
        transformed.x+=.007*breath;transformed.y+=.004*breath;
      }
    `),a.fragmentShader=`uniform sampler2D leaves; varying float powder; varying vec2 canopy; varying float sun; varying vec3 grainPos;
`+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(canopy.x>=0.){
        vec4 t=texture2D(leaves,canopy);
        if(t.a<.283)discard;
        diffuseColor.rgb*=t.rgb*sun*1.71;
        float cap=smoothstep(.15,.69,powder+.31*(canopy.y-.5)+.14*(t.g-.5))*smoothstep(.0,.1,powder);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.722,.835)*sun*(.72+.32*t.g),cap);
      }else{
        float ring=grainPos.x*562.+grainPos.z*274.+grainPos.y*31.;
        float furrow=.5+.5*sin(ring+2.6*sin(grainPos.z*187.+grainPos.y*55.));
        diffuseColor.rgb*=mix(.58,1.44,furrow);
      }
    `).replace("#include <opaque_fragment>",`
      if(canopy.x>=0.){
        float through=pow(max(0.,dot(normalize(vViewPosition),mat3(viewMatrix)*vec3(.32,-.27,.91))),3.);
        outgoingLight=outgoingLight*.4+diffuseColor.rgb*(.216+.24*sun+vec3(.64,.39,.17)*through);
      }
      #include <opaque_fragment>
    `)},s}function bl(e,t,o,s=!1){const a=[],n=[],r=[],c=[];function i(g,x,v,y=-1,k=-1){return a.push(g.x,g.y,g.z),r.push(y,k),n.push(x.r*v,x.g*v,x.b*v),a.length/3-1}function l(g,x,v,y,k=4){const w=x.clone().sub(g).normalize(),z=Rn(0,0,1).cross(w).normalize(),C=w.clone().cross(z),M=a.length/3,A=new Pe(5256748);for(let b=0;b<k;b++){const $=ar*b/k,S=z.clone().multiplyScalar(Mo($)).addScaledVector(C,yt($)),T=i(g.clone().addScaledVector(S,v),A,.55+e()*.42);i(x.clone().addScaledVector(S,y),A,.85+e()*.38);const j=M+(b+1)%k*2;c.push(T,j,T+1,j,j+1,T+1)}}function p(g,x,v,y,k,w,z){const C=Rn(Mo(y),.14*yt(y*2.3),yt(y)).multiplyScalar(x),M=Rn(-yt(y)*Mo(k),yt(k),Mo(y)*Mo(k)).multiplyScalar(v),A=($,S)=>g.clone().addScaledVector(C,$).addScaledVector(M,S),b=i(A(-1,-1),w,.65*z,.002,.002);i(A(1,-1),w,.74*z,.498,.002),i(A(-1,1),w,z,.002,.998),i(A(1,1),w,z,.498,.998),c.push(b,b+1,b+2,b+2,b+1,b+3)}const d=e()*.35-.21,u=g=>Rn(g*d+yt(g*7)*.036,g,yt(g*5)*.065),f=o?7:s?1:3;for(let g=0;g<f;g++){const x=g/f;l(u(x-.012),u((g+1)/f),(.037-.027*x)*(g?1:1.47),.036-.032*(g+1)/f,o?8:3)}const m=o?15:s?3:7;for(let g=0;g<m;g++){const x=.285+.7*g/(m-1),v=g*2.4,y=(1.16-x)*(t?.38:.57)*(.55+.77*e()),k=u(x),w=k.clone().add(Rn(Mo(v)*y*.52,e()*.065-.05,yt(v)*y*.51)),z=k.clone().add(Rn(Mo(v)*y,.05+e()*.08,yt(v)*y));if(o){l(k,w,.018,.012),l(w,z,.012,.004,3);const M=w.clone().add(Rn(Mo(v+1.1)*.143,.13,yt(v+1.1)*.143));l(w,M,.009,.003,3)}const C=new Pe((t?yl:xl)[ko(e()*5)]);for(let M=0;M<(o?12:s?3:4);M++){const A=M*2.4+g*.1,b=(t?.15:.174)*(.65+e()*.58)*(o?.96:s?2.25:1.69)*(1.33-x*.46),$=(o?.179:.081)*e(),S=z.clone().add(Rn(Mo(A)*$,.124*e()-.025,yt(A)*$)),T=new Pe((t?yl:xl)[ko(e()*5)]).lerp(C,.57),j=M%3===2?.32+e()*.72:1.55+.55*(e()-.5);p(S,b,b*(t?.39:.71),A,j,T,.61+.53*e()+x*.19)}}const h=new He;return h.setAttribute("position",new Se(a,3)),h.setAttribute("color",new Se(n,3)),h.setAttribute("uv",new Se(r,2)),h.setIndex(c),h.computeVertexNormals(),h.computeBoundingSphere(),h}function Ci(e,t,o,s,a){const n=new ds(t,o,s);n.count=0,n.name=a,e.add(n),n.instanceMatrix.setUsage(oo);const r=new Dn;return{mesh:n,clear(){n.count=0},put(c,i,l,p,d,u,f,m,h=0,g=0){n.count>=s||(r.position.set(c,i,l),r.scale.set(p,d,u),r.rotation.set(h,f,g,"YXZ"),r.updateMatrix(),m&&n.setColorAt(n.count,m),n.setMatrixAt(n.count++,r.matrix))},commit(){n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.boundingSphere=null,n.visible=n.count>0}}}function _4(e){const t=new fr(1,1),o=t.attributes.position,s=e(1504),a=s()*2;for(let n=0;n<o.count;n++){const r=o.getX(n),c=o.getY(n),i=o.getZ(n),l=1+.16*yt(8*r+9*i+4*c+a)+.086*Mo(17*c+r*4),p=.64+.16*yt(i*4.1+r*2.1)-.16*i;o.setXYZ(n,r*l+c*.21,h2(p,c*l)+.22*r,i*l-.17*c)}return t.computeVertexNormals(),t}function zl(e,t){return Rc(e,t)||(e-1960)**2+(t+90)**2<406**2?!0:Yt(e)<63&&Yt(t+145)<29||Yt(e)<31&&t<-89&&t>-147||e*e+(t+325)**2<50**2}function F4(e,t,o,s,a,n,r,c=t,i,l){const p=j4(r),d=D4(p,s,l),u=[];for(let D=0;D<4;D++){const R=D<2,_=bl(r(821+D*385),D%2===1,R);if(u.push(Ci(e,_,d,R?345:2660,"丹枫汀 · "+(D%2?"苍松":"丹枫"))),u[D].mesh.layers.enable(Ki),R){const N=u[D].mesh;N.castShadow=N.receiveShadow=!0;const I=new Zl({depthPacking:i3});I.onBeforeCompile=L=>{L.uniforms.stamp={value:p},L.vertexShader=`varying vec2 leafUV;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 leafUV=uv;`+m2),L.fragmentShader=`uniform sampler2D stamp;varying vec2 leafUV;
`+L.fragmentShader.replace("#include <alphatest_fragment>","if(leafUV.x>0.&&texture2D(stamp,leafUV).a<.28)discard;")},N.customDepthMaterial=I}}const f=ru(e,u,p,c,r),m=[!1,!0].map(D=>{const R=bl(r(D?1976:1591),D,!1,!0),_=Ci(e,R,d,6200,D?"远山 · 翠林":"远山 · 霜枫");return _.mesh.layers.enable(Ki),_}),h=Ci(e,_4(r),o,1890,"东溟 · 潮汐礁石");h.mesh.castShadow=h.mesh.receiveShadow=!0;const g=new Z0({color:1839115,transparent:!0,depthWrite:!1,opacity:.56});g.onBeforeCompile=D=>{D.vertexShader=`varying vec2 shadeUv;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 shadeUv=uv;`),D.fragmentShader=`varying vec2 shadeUv;
`+D.fragmentShader.replace("#include <opaque_fragment>",`
      diffuseColor.a*=1.-smoothstep(.03,.52,length(shadeUv-.5));
      #include <opaque_fragment>
    `)};const x=Ci(e,new ha(1,1).rotateX(-t1/2),g,430,"丹枫汀 · 树荫"),v=[...u,...m,h,x];let y=1/0,k=1/0,w=!0;const z=new Set,C=new Map,M=[];function A(D,R){const _=r(n(D+234,R-815)*4294967295|0),N=[],I=[],L=(P,q,U=!1)=>{if(Yt(P)<6.5||zl(P,q))return;const B=t(P,q),G=Tn(P,q)&&P>7200;if(B<2.75||B>(G?370:151))return;const W=Yt(t(P+1,q)-B)+Yt(t(P,q+1)-B),Z=G&&Yt(P-ft.x)<1100&&Yt(q-ft.z)<940,H=G?a(P*.0037,q*.0043+5):0,Q=G?!Z&&B<119&&a(P*.0046+8,q*.006)+.18*(H-.5)>(q>36500?.83:B<34?.5:.68):U||B<42&&a(.005*P+8,q*.007)>.52||Yt(P)<85&&q<0&&q>-375,K=G?h2(1,(270+H*100-B)/82):1,Y=G?(.49+.37*H+(Z?.17:0))*K:Q?.69:.42;if(!U&&(W>(Z?1.42:.92)||_()>Y||a(P*.016+5,q*.014)<.29))return;const J=((Q?7.2:8.1)+_()*(Q?5.9:10.5))*(G?.71+H*.56+.34*K:1);N.push({id:D+":"+R+":"+N.length,x:P,y:B-.28,z:q,size:J,red:Q,green:G&&!Q?(.42+.58*H)*K:0,angle:_()*ar,light:.74+_()*.61,slope:W})};for(let P=0;P<9;P++)for(let q=0;q<9;q++){const U=D*96+(q+.08+.81*_())*96/9,B=R*96+(P+.08+.81*_())*96/9;(Yt(U)>18||B>0||B<-365)&&L(U,B)}for(let P=0;P<10;P++){const q=R*96+9.6*(P+.25+.47*_());(D===0||D===-1)&&q<-38&&q>-285&&L((D===0?1:-1)*(7.4+4.8*_()),q,!0)}for(let P=0;P<56;P++){const q=(D+_())*96,U=(R+_())*96;if(Yt(q)<8||zl(q,U))continue;const B=t(q,U);if(B<-6||B>124)continue;const G=B<3.8;if(!G&&_()>.22)continue;const W=(G?.56:.36)+_()**2*(G?4.5:1.75);I.push({id:D+":"+R+":"+I.length,x:q,y:B,z:U,size:W,angle:ar*_(),stretch:.45+_()*.63})}return{ix:D,iz:R,trees:N,stones:I}}const b=new Pe,$=[];let S=s.value;function T(D,R,_){const N=_??Math.max(0,s.value-S);S=s.value;const I=f.dirty()||(y-D.x)**2+(k-D.z)**2>=19**2||w!==R;I&&j(D,R),f.update(N,R,I,$)}function j(D,R){y=D.x,k=D.z,w=R;for(const q of v)q.clear();M.length=0,$.length=0,f.begin();const _=R?D.x>7200?930:712:516,N=Math.ceil(_/96),I=ko(D.x/96),L=ko(D.z/96),P=[];for(let q=I-N;q<=I+N;q++)for(let U=L-N;U<=L+N;U++){const B=(D.x-(q+.5)*96)**2+(D.z-(U+.5)*96)**2;if(B>(_+62)**2)continue;const G=q+":"+U;C.has(G)||C.set(G,A(q,U)),P.push({cell:C.get(G),d:B})}for(const[q,U]of C)(Yt(U.ix-I)>N+2||Yt(U.iz-L)>N+2)&&C.delete(q);P.sort((q,U)=>q.d-U.d);for(const{cell:q}of P){for(const U of q.trees){const{x:B,y:G,z:W,size:Z,red:H,green:Q,angle:K,light:Y,slope:J}=U,te=(D.x-B)**2+(D.z-W)**2;if(te>_*_||f.collect(U,te)||i!=null&&i(B,W,G))continue;const ie=te<(R?118:70)**2;b.setRGB(Y,Y*(H?.77+.62*Yt(yt(K)):1),Y*(H?.77:1)),Q&&b.setRGB(Y*(.56+Q*.87),Y*(1.13+Q*.87),Y*.78);const ae=B>7200&&te>390**2,ne=ae?m[H?0:1]:u[(H?0:1)+(ie?0:2)],se=ne.mesh.count;ne.put(B,ae?G-2.4*J:G,W,Z,Z,Z,K,b),se!==ne.mesh.count&&(te<390**2&&$.push({tree:U,slot:se,mesh:ne.mesh}),J<.065&&te<144**2&&x.put(B+.12*Z,G+.31,W+.21*Z,Z*1.24,1,Z*1.34,K),H&&te<12100&&M.push({x:B,y:G,z:W,size:Z}))}for(const{id:U,x:B,y:G,z:W,size:Z,angle:H,stretch:Q}of q.stones)z.has(U)||(D.x-B)**2+(D.z-W)**2<(176+Z*88)**2&&!(i!=null&&i(B,W,G))&&h.put(B,(f.changed()?c(B,W):G)-.09,W,Z*1.47,Z*Q,Z,H)}for(const q of v)q.commit()}function F(D,R,_,N){const I=R*2.2+22,L=[];for(let P=ko((D.x-I)/96);P<=ko((D.x+I)/96);P++)for(let q=ko((D.z-I)/96);q<=ko((D.z+I)/96);q++){const U=P+":"+q;C.has(U)||C.set(U,A(P,q)),L.push(...C.get(U).trees)}return f.strike(L,D,R,_,N)}function V(D,R,_){const N=new Dn;for(let I=ko((D.x-R)/96);I<=ko((D.x+R)/96);I++)for(let L=ko((D.z-R)/96);L<=ko((D.z+R)/96);L++){const P=C.get(I+":"+L)??A(I,L);for(const q of P.trees){if(D.distanceToSquared(q)>R*R||i!=null&&i(q.x,q.z,q.y)||!f.uproot(q))continue;const{size:U,angle:B,red:G,light:W}=q;N.position.copy(q),N.scale.setScalar(U),N.rotation.y=B,N.updateMatrix(),b.setRGB(W,W*(G?.77+.62*Yt(yt(B)):1),W*(G?.77:1)),_("trees",N.position).bind(u[G?2:3].mesh,N.matrix,b)}for(const q of P.stones)D.distanceToSquared(q)>R*R||z.has(q.id)||i!=null&&i(q.x,q.z,q.y)||(z.add(q.id),N.position.set(q.x,c(q.x,q.z)-.09,q.z),N.scale.set(q.size*1.47,q.size*q.stretch,q.size),N.rotation.y=q.angle,N.updateMatrix(),_("rocks",N.position).bind(h.mesh,N.matrix))}y=1/0}function O(){z.clear(),f.reset(),Number.isFinite(y)&&j(Rn(y,0,k),w)}function E(D,R){const _=new Dn,N=D.type==="rock";_.position.copy(D),_.scale.setScalar(N?D.r:D.type==="elder"?24:11),_.rotation.y=D.x,_.updateMatrix(),R(N?"rocks":"trees",_.position).bind(N?h.mesh:u[3].mesh,_.matrix,N?null:b.setHex(12511645))}return{update:T,tex:p,nearTrees:M,strike:F,harvest:V,carry:E,reset:O,aim:D=>f.aim($,D),state:f.state}}const{min:Ht,max:co,sin:$i,cos:U4,abs:I4,floor:bo}=Math,Ne=96,Jr=760,Os=e=>Ht(1,co(0,e));function q4(e,t,o){const s=new O0;s.setAttribute("position",new Se([-.5,0,0,.5,0,0,-.36,.59,0,.36,.59,0,0,1,0],3)),s.setIndex([0,1,2,1,3,2,2,3,4]);const a=new Float32Array(64e3*4);for(let c=0;c<a.length;c++)a[c]=o();s.setAttribute("blade",new E0(a,4));const n=new Kt({uniforms:t,side:Ee,vertexShader:`
      uniform sampler2D field;
      uniform sampler2D scorch;
      uniform vec4 waves[4],directions[4];
      uniform vec2 groundOrigin;uniform vec3 rider; uniform float windClock;
      attribute vec4 blade; varying vec3 hue;
      void main(){
        vec2 world=mod(blade.xy*60.-rider.xz+30.,60.)+rider.xz-30.;
        vec2 local=world-groundOrigin;
        vec2 grid=(floor(local)+.5)/96.,f=fract(local),u=vec2(1./96.,0.);
        vec4 state=mix(mix(texture2D(field,grid),texture2D(field,grid+u),f.x),
          mix(texture2D(field,grid+u.yx),texture2D(field,grid+u+u.yx),f.x),f.y);
        vec3 damaged=texture2D(scorch,(local+.5)/96.).rgb;
        float burned=smoothstep(.12,.84,damaged.r+.16*(blade.w-.5));
        float h=state.x;
        float edge=1.-smoothstep(10.,29.8,length(world-rider.xz));
        float grown=edge*smoothstep(1.97,4.31,h)*(1.-smoothstep(100.,155.,h));
        if(grown<.008){gl_Position=vec4(2.,2.,2.,1.);hue=vec3(0.);return;}
        float a=blade.z*6.283, top=position.y;
        vec2 side=vec2(cos(a),sin(a));
        float patchiness=sin(dot(world,vec2(.29,-.44))+1.7*sin(.73*world.y));
        float glade=.5+.25*sin(dot(world,vec2(1.19,.31)))+.17*sin(dot(world,vec2(-.42,2.1)))+.17*patchiness;
        float size=(.128+blade.w*.36+.22*glade)*grown;
        vec2 rush=(damaged.gb*2.-1.)*.89;
        for(int j=0;j<4;j++){
          if(waves[j].z<=0.)continue;
          float age=windClock-waves[j].w;
          vec2 d=world-waves[j].xy;
          vec2 along=directions[j].xy;
          vec2 across=vec2(along.y,-along.x);
          vec2 v=along*dot(d,along)*directions[j].z+across*dot(d,across)*directions[j].w;
          float r=length(v);
          float order=age-r/(75.+waves[j].z*1.7);
          float m=clamp(1.-r/(waves[j].z*2.61+3.),0.,1.);
          if(order>0.)rush+=v/max(.01,r)*sin(min(16.,order*10.))*exp(-order*2.7)*4.5*m;
        }
        float bend=min(.99,length(state.zw+rush)+burned*.69);
        size*=1.-.58*burned;
        float gust=sin(windClock*1.39+.42*world.x+world.y*.21+.19*patchiness);
        float ripple=sin(windClock*3.+world.x*.53+world.y*.26+blade.w)*.135+.15*gust;
        vec2 drift=vec2(.17+ripple,.024+.11*gust)+side*(blade.z-.3)*.68+state.zw+clamp(rush,vec2(-1.43),vec2(1.43));
        vec2 offsetXZ=world+side*position.x*(.027+blade.z*.047)*grown;
        offsetXZ+=drift*size*top*top;
        vec3 p=vec3(offsetXZ.x,h-.037+top*(size*(1.-.84*bend)+burned*.046),offsetXZ.y);
        vec3 light=mix(vec3(.072,.166,.061),vec3(.469,.423,.108),blade.w*.42+.5*glade);
        if(blade.w>.964)light=vec3(.714,.583,.282);
        hue=mix(vec3(.024,.047,.025),light,top*top*.63+top*.29)*state.y;
        float catchLight=abs(dot(side,vec2(.88,-.41)));
        hue*=(.64+catchLight*.48+.13*ripple)*(.42+.58*edge);
        hue+=vec3(.136,.075,.013)*pow(max(top,0.),3.)*catchLight*catchLight*max(0.,gust)*state.y;
        hue=mix(hue,mix(vec3(.14,.055,.009),vec3(.017,.01,.008),burned),clamp(burned*1.95,0.,1.));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 hue;
      void main(){
        gl_FragColor=vec4(hue,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new lt(s,n);return r.name="丹枫汀 · 风过草甸",r.frustumCulled=!1,e.add(r),r}function L4(e,t,o,s,a){const n=a(72243),r=new Float32Array(Ne*Ne*4),c=new xo(r,Ne,Ne,Nc,Vc);c.needsUpdate=!0;const i=new ho(1e6,1e6),l=new pe,p=new Map,d=32,u=new Uint8Array(Ne*Ne*4),f=new xo(u,Ne,Ne);f.minFilter=f.magFilter=vo;const m=Array.from({length:4},()=>new Te(0,0,0,0)),h=Array.from({length:4},()=>new Te(1,0,1,1));let g=0;const x=q4(e,{windClock:s,groundOrigin:{value:i},field:{value:c},rider:{value:l},scorch:{value:f},waves:{value:m},directions:{value:h}},n),v={leaves:{value:o.tex}},y=new Kt({uniforms:v,side:Ee,vertexShader:`
      varying vec2 st; varying vec3 pigment;
      void main(){
        st=uv*vec2(.498,.996)+vec2(.501,.002);
        pigment=instanceColor*(.46+.71*abs((mat3(instanceMatrix)*normal).y*5.));
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st; varying vec3 pigment;uniform sampler2D leaves;
      void main(){
        vec4 t=texture2D(leaves,st);
        if(t.a<.4)discard;gl_FragColor=vec4(t.rgb*pigment,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),k=new ds(new ha(1,1),y,Jr);k.name="丹枫汀 · 双涡卷叶",k.frustumCulled=!1,k.count=0,k.instanceMatrix.setUsage(oo);const w=[12924941,14503445,14971945,11279879,15700263,11018248].map(I=>new Pe(I));for(let I=0;I<Jr;I++)k.setColorAt(I,w[bo(n()*w.length)]);e.add(k);const z=new Dn,C=new pe,M=97,A=[],b=[];let $=!1,S=0;function T(I){for(let L=0;L<I.length;L+=4)I[L]=0,I[L+1]=I[L+2]=128,I[L+3]=255}function j(I,L,P){I.pixels||(I.pixels=new Uint8Array(d*d*4),T(I.pixels));const q=I.pixels;for(const{point:U,radius:B,kind:G,dir:W,span:Z}of I.hits){const H=U.x-L,Q=U.z-P;for(let K=co(0,bo(Q-Z));K<Ht(d,Q+Z);K++)for(let Y=co(0,bo(H-Z));Y<Ht(d,H+Z);Y++){const J=Y+L,te=K+P,ie=Ea(J,te,U,B,G,W);if(ie.s>2)continue;const ae=.08*$i(J*1.78+te*.21)+.048*$i(J*.84-te*2.76),ne=(Y+K*d)*4,se=Os((1.19-ie.s+ae)*3.42),le=Os((1.86-ie.s+ae)*1.78);q[ne]=co(q[ne],Math.round(se*255)),!(le<=0)&&(q[ne+1]=128+Math.round(ie.x*le*126),q[ne+2]=128+Math.round(ie.z*le*126))}}I.hits.length=0}function F(){T(u);for(let I=bo(i.y/d);I*d<i.y+Ne;I++)for(let L=bo(i.x/d);L*d<i.x+Ne;L++){const P=p.get(L+":"+I);if(!P)continue;const q=L*d,U=I*d;P.hits.length&&j(P,q,U);const B=co(i.x,q),G=Ht(i.x+Ne,q+d);for(let W=co(i.y,U);W<Ht(i.y+Ne,U+d);W++){const Z=4*((W-U)*d+B-q),H=4*((W-i.y)*Ne+B-i.x);u.set(P.pixels.subarray(Z,Z+(G-B)*4),H)}}f.needsUpdate=!0}function V(I,L,P,q){const U=new pe((q==null?void 0:q.x)||0,0,(q==null?void 0:q.z)||0);U.lengthSq()<1e-5&&(U.z=-1),U.normalize();const B=(P==="rift"?2.46:2)*L+1,G={point:I.clone(),radius:L,kind:P,dir:U,span:B};for(let W=bo((I.z-B)/d);W*d<=I.z+B;W++)for(let Z=bo((I.x-B)/d);Z*d<=I.x+B;Z++){const H=Z+":"+W;p.has(H)||p.set(H,{hits:[]}),p.get(H).hits.push(G)}m[g].set(I.x,I.z,L,s.value),h[g].set(U.x,U.z,P==="rift"?1/1.23:1,P==="rift"?1/.24:1),g=(g+1)%4,I.x>=i.x-B&&I.x<=i.x+Ne+B&&I.z>=i.y-B&&I.z<=i.y+Ne+B&&i.set(1e6,1e6)}function O(I){i.set(bo(I.x/10)*10-Ne/2,bo(I.z/10)*10-Ne/2);let L=!1;for(let P=0;P<Ne;P++)for(let q=0;q<Ne;q++){const U=(q+P*Ne)*4,B=t(i.x+q,i.y+P);r[U]=B,r[U+1]=1,r[U+2]=r[U+3]=0,B>=1.75&&B<150&&(L=!0)}for(const P of o.nearTrees){const q=P.x-i.x+.14*P.size,U=P.z-i.y+.25*P.size,B=P.size*.7;for(let G=co(0,bo(U-B));G<Ht(Ne,U+B);G++)for(let W=co(0,bo(q-B));W<Ht(Ne,q+B);W++){const Z=((q-W)**2+(U-G)**2)/(B*B);Z<1&&(r[(W+G*Ne)*4+1]*=1-.58*(1-Z))}}F(),c.needsUpdate=!0,x.visible=L}function E(I){for(let L=2;L<r.length;L+=4)r[L]=r[L+1]=0;for(let L=A.length-1;L>=0;L--){const P=A[L];if(P.age+=I,P.age>1.9){A.splice(L,1);continue}const q=P.x-i.x,U=P.z-i.y;if(q<-6||q>Ne+6||U<-6||U>Ne+6)continue;const B=P.power*(1-P.age/1.9)**2*(1+.11*$i(P.age*11));for(let G=co(0,bo(U-5));G<Ht(Ne,U+6);G++)for(let W=co(0,bo(q-5));W<Ht(Ne,q+6);W++){const Z=W-q,H=G-U,Q=P.dz*Z-P.dx*H,K=P.dx*Z+P.dz*H,Y=I4(Q)-1.28-.89*P.age,J=B*Os(1-.15*Y*Y-.39*K*K),te=(W+G*Ne)*4+2;if(J*J<r[te]**2+r[te+1]**2)continue;const ie=Q>0?1:-1;r[te]=J*(ie*P.dz-.33*P.dx),r[te+1]=J*(-ie*P.dx-.33*P.dz)}}c.needsUpdate=!0}function D(I,L,P,q,U,B){const G=n()>.5?1:-1,W=1.03+n()*1.47,Z=n()*1.9-.95,H=Math.min(3.6,W*(.83+n()*.67)),Q=1.14+n()*1.25;b.push({x:I,y:L,z:P,dx:q,dz:U,side:G,radius:W,a:Z,lift:H,life:Q,age:0,forward:Ht(9,B*.23)*(.4+n()*.68),drift:n()*.84+.3,w:4+n()*4,spin:n()*16+3,size:.094+n()*.169})}function R(I,L,P,q,U,B){if(l.copy(P),Rc(P.x,P.z)||(P.x-1960)**2+(P.z+90)**2<412**2){x.visible=k.visible=!1,$&&_();return}(Math.abs(P.x-i.x-Ne/2)>13||Math.abs(P.z-i.y-Ne/2)>13)&&O(P),x.geometry.instanceCount=B?64e3:28e3;const G=P.x-C.x,W=P.z-C.z,Z=Math.hypot(G,W),H=Z/co(.001,I),Q=U?cr(I):Ht(54,650*I+8);if($&&I>0&&Z>.007&&Z<Q){const Y=G/Z,J=W/Z,te=Os((H-1)/13),ie=t(P.x,P.z),ae=P.y-ie;if(ie>1&&ae<6.7&&te>.01){const ne=Math.ceil(Z);for(let se=co(1,ne-M+1);se<=ne;se++){const le=se/ne;A.push({x:C.x+le*G,z:C.z+le*W,dx:Y,dz:J,age:0,power:te*Os((6.7-ae)/4.4)*(U?1.4:1)})}}if(H>2&&ae<16){let ne=0;for(const se of o.nearTrees){const le=Math.hypot(se.x-P.x,se.z-P.z),X=se.size*.66+10.8;le<X&&P.y<se.y+se.size*1.44&&(ne=co(ne,Os((X-le)/6)))}for(S+=Ht(13,I*(B?120:65)*Os(H/17)+Z*.92)*ne;S>=1&&b.length<Jr;){S-=1;const se=n(),le=n();D(P.x-se*G,co(ie+.035,P.y-le*Ht(2.5,ae)),P.z-se*W,Y,J,H)}S=Ht(S,1)}}A.length>M&&A.splice(0,A.length-M),A.length&&E(I),C.copy(P),$=!0;let K=0;for(let Y=b.length-1;Y>=0;Y--){const J=b[Y];if(J.age+=I,J.age>J.life){b.splice(Y,1);continue}const te=J.age,ie=te/J.life,ae=J.a+J.w*te*(1-.42*ie),ne=J.side*(.81+1.72*te+J.radius*(1-ie)*U4(ae)),se=J.forward*te/(1+.87*te),le=J.x+ne*J.dz+se*J.dx-te*J.drift,X=J.z-ne*J.dx+se*J.dz,ee=J.y+J.lift*(1-Math.exp(-te*6))-.86*te*te+.79*J.radius*$i(ae)*(1-ie);z.position.set(le,ee,X),z.rotation.set(te*J.spin+J.a,te*2+J.w,te*J.w),z.scale.setScalar(J.size*Ht(1,(1-ie)*4)),z.updateMatrix(),k.setMatrixAt(K++,z.matrix)}k.count=K,k.visible=K>0,K&&(k.instanceMatrix.needsUpdate=!0)}function _(){$=!1,S=0,A.length=b.length=k.count=0,i.set(1e6,1e6)}function N(){_(),p.clear(),g=0;for(const I of m)I.set(0,0,0,0);k.visible=!1}return{update:R,reset:N,strike:V}}const{abs:N4,min:ec,max:V4,sin:tc,cos:kl,sqrt:Ml}=Math,Ti=690;function R4(e,t,o,s,a){const n=new fr(1),r=n.attributes.position;for(let w=0;w<r.count;w++){const z=r.getX(w),C=r.getY(w),M=r.getZ(w),A=.9+.25*tc(z*13+M*8+C*3);r.setXYZ(w,(z+C*.36)*A,C*A,M*(1-.15*z))}n.computeVertexNormals();const c=new E0(new Float32Array(Ti),1);n.setAttribute("birth",c);const i=new mo({flatShading:!0});i.onBeforeCompile=w=>{w.uniforms.now=a,w.vertexShader=`attribute float birth; varying float ignition; varying vec3 crust;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 ignition=birth; crust=position;`),w.fragmentShader=`uniform float now; varying float ignition; varying vec3 crust;
`+w.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float age=max(.0,now-ignition);
        float vein=sin(8.*crust.x+4.*crust.z+2.1*sin(6.*crust.y-2.*crust.z));
        float edge=1.-smoothstep(.025,.25,abs(vein));
        diffuseColor.rgb*=.75+.23*vein;
        totalEmissiveRadiance+=vec3(1.,.18,.03)*exp(-age*1.77)*(.08+2.9*edge+max(0.,-crust.y-.37));
      `)};const l=new ds(n,i,Ti);l.setColorAt(0,new Pe),l.name="碎岩 · 熔火",l.frustumCulled=!1,l.instanceMatrix.setUsage(oo),l.visible=!1,l.count=0,e.add(l);const p=[],d=new Dn,u=new Pe,f=s(6945329),m=[6377539,8614497,4340793,7492160,4996408,10652015];let h=!1,g=1/0,x=1/0;function v(w,z,C,M,A,b=0){const $=b>0&&b<5,S=$?ec(260,Math.ceil(3.5*z)):ec(175,Math.ceil(19+1.9*z)),T=C==="rift",j=Math.atan2(M.z,M.x);for(const F of p)F.rest&&(F.x-w.x)**2+(F.z-w.z)**2<(z*1.5)**2&&(F.y=o(F.x,F.z)-F.sy*.28);for(let F=0;F<S;F++){const V=F%3===0,O=f(),E=T?j+(f()<.5?-1:1)*(1.15+f()*.82):f()*Math.PI*2,D=kl(E),R=tc(E),_=T?(f()-.5)*2.01*z:0,N=(T?.18:1)*z*(V?.76+.16*f():.06+.61*f()),I=w.x+D*N+kl(j)*_,L=w.z+R*N+tc(j)*_,P=o(I,L),q=t(I,L);if(q<-.5||N4(P-q)<.12)continue;const B=(.17+.83*f()**3)*(.37+z*.057)*(V?1.35:1),G=B*(.37+f()*.95),W=Ml(z*($?72:41))*(.31+.61*f()),Z=Ml(z*($?108:64))*(.28+.76*O);p.push({x:I,z:L,y:V?P-.28*G:V4(P,ec(A+z*.41,q))+G*.25,vx:D*W,vy:Z,vz:R*W,sx:B*(.63+f()*.68),sy:G,sz:B*(.47+.61*f()),spin:(f()-.5)*13,tilt:f()*3.14,heading:f()*6.28,light:.71+f()*.44,tone:m[Math.floor(f()*m.length)],rest:V,bounced:!1,birth:a.value-(V?f()*1.65:f()*.57)})}p.length>Ti&&p.splice(0,p.length-Ti),h=!0}function y(w,z){if(!h&&(g-z.x)**2+(x-z.z)**2<42**2)return;g=z.x,x=z.z,h=!1;let C=0;for(const M of p){if(!M.rest){M.x+=M.vx*w,M.z+=M.vz*w,M.y+=w*(M.vy-23*w),M.vy-=46*w,M.tilt+=M.spin*w,M.heading+=M.spin*.38*w;const A=o(M.x,M.z);M.y<=A&&M.vy<0&&(!M.bounced&&M.vy<-15&&A>0?(M.vy*=-.21,M.vx*=.39,M.vz*=.39,M.y=A+.21*M.sy,M.spin*=.27,M.bounced=!0):(M.y=A-.28*M.sy,M.rest=!0)),h||(h=!M.rest)}M.y<-M.sy||(M.x-z.x)**2+(M.z-z.z)**2>695**2||(d.position.set(M.x,M.y,M.z),d.scale.set(M.sx,M.sy,M.sz),d.rotation.set(M.tilt,M.heading,.32*M.heading),d.updateMatrix(),l.setMatrixAt(C,d.matrix),l.setColorAt(C,u.setHex(M.tone).multiplyScalar(M.light)),c.setX(C++,M.birth))}l.count=C,l.visible=C>0,C>0&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=c.needsUpdate=!0)}function k(){p.length=l.count=0,l.visible=h=!1}return{strike:v,update:y,reset:k,count:()=>p.length}}const{PI:fa,sin:ke,cos:Be,abs:Sl,max:B4,min:h0,sqrt:g2,pow:W4}=Math,lo=2*fa,Al=e=>()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,Ro=(e,t=1)=>new Pe(e).multiplyScalar(t),i0=(e,t,o)=>Ro(e).lerp(Ro(t),o);function v2(e,t){const o=Al(t),s=Al(t+211),a=[],n=[],r=[],c=()=>f.length;function i(b,$){return f.length>b&&n.push({start:b,end:f.length,owner:$}),$}function l(b,$){const S=H0(b,$);return r.push(S),S}function p(b,$){for(const{start:S,end:T,owner:j}of $)F0(j,b.index,S,T,b.attributes.position)}const d=[],u=[],f=[],m=[],h=[],g=(b,$)=>{d.push(...b),$.isColor||($=Ro($)),u.push($.r,$.g,$.b)};function x(b,$,S,T,j){const F=d.length/3;g(b,j),g($,j),g(S,j),g(T,j),f.push(F,F+1,F+2,F,F+2,F+3)}function v(b,$,S,T=!1){const j=d.length/3;for(let F=0;F<=$;F++)for(let V=0;V<=b;V++){const[O,E,D,R]=S(V/b,F/$);if(g([O,E,D],R),V&&F){const _=j+(F-1)*(b+1)+V-1,N=_+b+1;T?f.push(_,N,_+1,N,N+1,_+1):f.push(_,_+1,N,N,_+1,N+1)}}}function y(b,$,S,T,j,F,V,O=0){const E=(R,_,N)=>[b+Be(O)*T*R+ke(O)*F*N,$+j*_,S+Be(O)*F*N-ke(O)*T*R],D=[-.5,.5].flatMap(R=>[[-.5,-.5],[-.5,.5],[.5,.5],[.5,-.5]].map(([_,N])=>E(_,R,N)));x(D[4],D[5],D[6],D[7],V),x(D[3],D[2],D[1],D[0],V);for(let R=0;R<4;R++){const _=(R+1)%4;x(D[_],D[_+4],D[R+4],D[R],V)}}function k(b,$,S,T,j,F=5){const V=$[0]-b[0],O=$[2]-b[2],E=Math.atan2(V,O),D=Math.atan2($[1]-b[1],Math.hypot(V,O));v(F,1,(R,_)=>{const N=j.isColor?j:Ro(j),I=Be(R*lo)*(_?T:S),L=ke(R*lo)*(_?T:S),P=_?$:b;return[P[0]+I*Be(E)-L*ke(E)*ke(D),P[1]+L*Be(D),P[2]-I*ke(E)-L*Be(E)*ke(D),N]})}function w(b,$,S,T,j,F=28){const V=c(),O=(E,D,R)=>[b+D*Be(lo*E),$+R,S+D*ke(lo*E)];for(let E=0;E<F;E++){const D=E/F,R=(E+1)/F;let _=[T*.93,-j];for(const[N,I,L]of[[.94,-2,8092016],[1,-1.8,5528925],[1,-1.38,14797733],[.99,-.63,9868423],[1,-.52,7758150],[1,0,15983563]]){const P=T*N;x(O(R,..._),O(D,..._),O(D,P,I),O(R,P,I),Ro(L,.83+.23*o())),_=[P,I]}x(O(R,T,0),O(D,T,0),O(D,0,0),O(R,0,0),Ro(13024423,.92+.09*o())),E%2===0&&y(...O(D,T*.98,.65),.76,1.45,.76,14931642),k(O(D,T*.98,1.08),O(R,T*.98,1.08),.19,.19,16769970)}return i(V,l("terraces",{x:b,y:$,z:S,r:T,h:j}))}function z(b,$,S,T,j=!1,F=!1,V=null){const O=c(),E=o()*lo,D=T*(o()*.24+.04),R=b+D*Be(E),_=S+D*ke(E);k([b,$-.17*T,S],[R,$+T,_],T*.052,T*.012,5060656,4);const N=j?o()<.55?16761517:16772064:o()<.48?10070610:8366704,I=j?11295331:1062711,L=F?3:6;for(let P=0;P<L;P++){const q=P/(L-1),U=T*(1-q)*(.19+o()*.18),B=E+P*2.37,G=R+U*Be(B),W=_+U*ke(B),Z=$+T*(.56+.44*q),H=T*(.28+.16*o()-.092*q),Q=o()*7;!F&&P<L-1&&k([R,$+T*(.36+.5*q),_],[G,Z,W],T*.021,T*.009,6308150,3);const K=.45+.52*o();if(!F||P===1){const Y=F?4:7;for(let J=0;J<Y;J++){const te=J*lo/Y+Q,ie=H*(.36+.39*s()),ae=G+H*.82*Be(te),ne=W+H*.68*ke(te),se=Z+H*(.23*s()-.05),le=i0(I,N,.29+s()*.59).multiplyScalar(K);for(let X=0;X<4;X++){const ee=te+X*.5*fa,oe=ee+.5*fa,re=[ae+Be(ee)*ie,se,ne+ke(ee)*ie*.68],ce=[ae+Be(oe)*ie,se,ne+ke(oe)*ie*.68];x(re,[ae,se+.5*ie,ne],ce,[ae,se-.18*ie,ne],le)}}}v(F?6:10,F?3:5,(Y,J)=>{const te=Y*lo,ie=ke(fa*W4(J,.7))*H*(1+.21*ke(5*te+Q)+.1*ke(3*te+J*9)),ae=ke(7*te+Q+3*J)*.068;return[G+Be(te)*ie,Z+H*((J-.44)*(j?.99:.73)+ae),W+ke(te)*ie*.84,i0(I,N,J*J).multiplyScalar(K*(.7+o()*.55))]},!0)}return i(O,l("trees",{x:b,y:$,z:S,r:T*.47,h:T,support:V}))}function C(b,$,S,T,j,F={}){const{far:V=!1,trees:O=0,fallsCount:E=0,ground:D=!1,deck:R=!1}=F,_=c(),N=o()*13,I=(B,G)=>ke(4*B+N)*.072+ke(9*B+N+G)*.05+Be(19*B+G*4)*.036+ke(31*B+N+G*2)*.024,L=B=>D?.9+.6*B:1-.16*B-.24*B*B-.44*B**8,P=V?34:R?54:98;v(P,V?10:21,(B,G)=>{const W=B*lo,Z=ke(W*16+N+1.8*G)*Be(W*13-1.8*G),H=ke(22*G+3*ke(W*3+N)+Z),Q=(L(G)+I(W,G)+Z*.076+.028*H+(o()-.5)*.033)*T,K=.76+.24*Z+.12*H+.19*o(),Y=i0(3355717,10918796,.37+Z*.27+.21*H);return Y.multiplyScalar(.76+.13*Be(W*49)+.15*H),G<.05+.09*Z&&Y.lerp(Ro(6784072),.48+.36*o()),[b+Be(W)*Q,$-G*j+h0(G*10,1)*T*(.035*H+.03*o()),S+ke(W)*Q,Y.multiplyScalar(K)]}),v(P,3,(B,G)=>{const W=B*lo,Z=G*T*(1.014+I(W,0)+ke(W*16+N)*Be(W*13)*.076+.028*ke(3*ke(W*3+N)+ke(W*16+N)*Be(W*13)));return[b+Z*Be(W),$+.05,S+Z*ke(W),i0(5596999,9610082,o())]});const q=i(_,l("peaks",{x:b,y:$,z:S,r:T,h:j})),U=V?20:R?19:62;for(let B=0;B<U;B++){const G=lo*B/U+.033*s(),W=s(),Z=T*(.921+I(G,0)+.071*s()),H=j*(.22+.51*s()),Q=T*(.041+.108*s()),K=$+.05*T-j*.21*W**3,Y=b+Z*Be(G),J=S+Z*ke(G);if(F.clear&&Sl(Y-b)<16)continue;const te=Q*(.83+.4*s()),ie=l("rocks",{x:Y,y:K,z:J,r:Q,h:H,support:q});ie.box.min.set(Y-Q,K-H,J-te),ie.box.max.set(Y+Q,K,J+te),a.push([Y,K,J,Q,H,te,G,s(),ie]),!V&&W<.74&&B%2===0&&z(Y,K-.14*te,J,h0(11,te*.97),!1,!0,ie)}for(let B=0;B<O;B++){const G=lo*o(),W=T*(.59+.32*o()+I(G,0)),Z=b+W*Be(G),H=S+W*ke(G);F.clear&&Sl(Z-b)<17||z(Z,$,H,h0(T*.38,V?24:R?9:14)*(.45+.87*o()),o()<.083,V||B%3!==0,q)}for(let B=0;B<E;B++){const G=1.5+(B-(E-1)*.5)*1.1+o()*.42,W=T*(.97+I(G,0));m.push({owner:q,x:b+Be(G)*W,y:$+.43,z:S+ke(G)*W,a:G,w:T*(.05+.115*o()),h:h0($+5,j+50),phase:N+B*1.7})}return q}function M(b,$,S,T,j=1,F=0,V=null){const O=c();k([b,$,S],[b,$+T,S],T*.019,T*.011,8866605),k([b,$+T*.94,S],[b,$+T*1.105,S],T*.036,.012,16761184,7);const E=V||i(O,l("flags",{x:b,y:$,z:S,r:T*.13,h:T}));h.push({owner:E,x:b,y:$+T*.98,z:S,h:T,dx:j,dz:F,phase:o()*7})}function A(){const b=new He;b.setAttribute("position",new Se(d,3)),b.setAttribute("color",new Se(u,3)),b.setIndex(f),b.computeVertexNormals();const $=new G0({vertexColors:!0,roughness:.85,side:Ee});if($.onBeforeCompile=S=>{S.vertexShader=`varying vec3 localPos;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position;
#ifdef USE_INSTANCING
 localPos=(instanceMatrix*vec4(position,1.)).xyz;
#endif`),S.fragmentShader=`varying vec3 localPos;
float grain(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=vec4(0.,7.,71.,78.)+dot(i,vec3(7.,71.,113.));vec4 v=mix(fract(sin(h)*4321.6),fract(sin(h+113.)*4321.6),f.z);return mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);}
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 st=localPos*vec3(.48,.113,.48);float m=grain(st)*.5+grain(st*3.7)*.32+grain(st*16.4)*.18;diffuseColor.rgb*=mix(0.51,1.32,smoothstep(.18,.82,m));`)},f.length>45e4){const S=new Map,T=new pe,j=t===34?310:200;let F=0;for(let V=0;V<f.length;V+=3){for(;F<n.length&&n[F].end<=V;)F++;const O=n[F],E=O&&O.start<=V?O.owner:null,D=3*f[V],R=Math.floor(d[D]/j+.5)*128+Math.floor(d[D+2]/j+.5);let _=S.get(R);if(_||(_={idx:[],bounds:new Dt,runs:[]},S.set(R,_)),E){const N=_.runs.at(-1);(N==null?void 0:N.owner)===E&&N.end===_.idx.length?N.end+=3:_.runs.push({owner:E,start:_.idx.length,end:_.idx.length+3})}for(let N=V;N<V+3;N++){const I=f[N];_.idx.push(I),_.bounds.expandByPoint(T.fromArray(d,3*I))}}for(const V of S.values()){const O=new He;for(const D of["position","normal","color"])O.setAttribute(D,b.attributes[D]);O.setIndex(V.idx),p(O,V.runs),O.boundingSphere=V.bounds.getBoundingSphere(new ur);const E=new lt(O,$);E.receiveShadow=!0,e.add(E)}}else{p(b,n);const S=new lt(b,$);S.receiveShadow=!0,e.add(S)}if(a.length){const S=new Ql(.95,.6,1,7,4,!1),T=S.attributes.position,j=[],F=new Dn;for(let O=0;O<T.count;O++){const E=T.getY(O)-.5,D=T.getX(O),R=T.getZ(O),_=.94+.17*ke(6*D-3*R)+.087*Be(E*15+D)+s()*.065;T.setXYZ(O,D*_,E+.009*Be(R*5)+.022*D-.02*R,R*_-.27*E);const N=i0(4475480,10394003,.58+.31*ke(12*D-9*R+2*E));E>-.13&&N.lerp(Ro(6322233),.28+.65*s()),N.multiplyScalar(.56+s()*.45),j.push(N.r,N.g,N.b)}S.setAttribute("color",new Se(j,3)),S.computeVertexNormals();const V=new ds(S,$,a.length);for(let O=0;O<a.length;O++){const[E,D,R,_,N,I,L,P]=a[O];F.position.set(E,D,R),F.rotation.set(.037*P,1.57-L,.14*P-.07),F.scale.set(_,N,I),F.updateMatrix(),V.setMatrixAt(O,F.matrix),F0(a[O][8],V.instanceMatrix,O*16,O*16+16),V.setColorAt(O,Ro(16777215,.54+P*.53))}V.receiveShadow=!0,e.add(V)}return d.length=u.length=f.length=0,O4(e,m,h)}return{face:x,grid:v,box:y,beam:k,crag:C,pine:z,terrace:w,flag:M,build:A,R:o,register:l,mark:c,claim:i,parts:r}}function O4(e,t,o){const s={value:0};for(const a of[!0,!1]){const n=a?t:o;if(!n.length)continue;const r=[],c=[],i=[],l=[];for(const u of n){const{x:f,y:m,z:h,h:g,phase:x,owner:v}=u,y=i.length,k=r.length/3,w=a?7:2,z=a?15:18;for(let C=0;C<=z;C++)for(let M=0;M<=w;M++){const A=M/w,b=C/z;if(a){const{w:$,a:S}=u,T=(A-.5)*$*(1+b*.63),j=h0(19,g*.15)*g2(b)+b*(3+ke(15*A+x));r.push(f+T*ke(S)+j*Be(S),m-g*b,h-T*Be(S)+j*ke(S))}else r.push(f+u.dx*g*b,m-g*(.27*b+.21*A+.105*ke(b*fa)),h+u.dz*g*b);if(c.push(A,b,x),M&&C){const $=k+(C-1)*(w+1)+M-1,S=$+w+1;i.push($,$+1,S,S,$+1,S+1)}}l.push({owner:v,start:y,end:i.length})}const p=new He;p.setAttribute("position",new Se(r,3)),p.setAttribute("wave",new Se(c,3)),p.setIndex(i);for(const{owner:u,start:f,end:m}of l)F0(u,p.index,f,m,a?null:p.attributes.position);const d=new Kt({uniforms:{t:s,...r3.clone(c3.fog)},fog:!0,transparent:a,depthWrite:!a,side:Ee,vertexShader:`
    #include <fog_pars_vertex>
    uniform float t;
    attribute vec3 wave;
    varying vec3 q;
    void main(){
     q=wave;
     vec3 p=position;
     ${a?"p.x+=.48*sin(9.*wave.y-3.*t+wave.z)*wave.y;":"p.y+=wave.y*(.51*sin(wave.y*8.-4.*t+wave.z)+.19*sin(15.*wave.y-6.*t)); p.z+=wave.y*1.27*sin(wave.y*7.-3.*t+wave.z);"}
     vec4 mvPosition=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
    }`,fragmentShader:`
    #include <fog_pars_fragment>
    varying vec3 q;
    uniform float t;
    void main(){
     float x=q.x,y=q.y;
     ${a?`
     float a=sqrt(y+.005)*19.-t*3.4;
     float b=sin(x*53.+sin(a)*.45+q.z)+.5*sin(x*171.+a)+.64*sin(x*23.-a*.37+q.z);
     float w=smoothstep(.0,.22,min(x,1.-x))*smoothstep(.02,.23,1.-y);
     float f=clamp(.47+b*.27+.13*sin(2.*a+x*8.),0.,1.);
     gl_FragColor=vec4(mix(vec3(.19,.54,.77),vec3(1.38,1.65,1.78),f),w*(.36+.49*f));
     `:`
     if(y>1.-.14*sin(x*3.14159))discard;
     float edge=step(min(x,1.-x),.09);
     gl_FragColor=vec4(mix(vec3(.99,.034,.009),vec3(1.74,.73,.17),edge)*(.74+.35*sin(11.*y-4.*t+q.z)),1.);
     `}
     #include <fog_fragment>
    }`});d.forceSinglePass=!0,e.add(new lt(p,d))}return a=>{s.value=a}}function Pp(e,t,o,s,a=0,n=6){const[r,c,i]=t,l=o[0]-r,p=o[1]-c,d=o[2]-i,u=Math.hypot(l,d),f=(k,w,z)=>{const C=w+a*ke(fa*k);return[r+k*l-C*d/u,c+k*p+z,i+k*d+C*l/u]},m=15062973,h=16772046,g=12164729,x=[],v=u/n,y=v*.48;for(let k=0;k<n;k++){const w=e.mark(),[z,C,M]=f((k+.5)/n,0,0),A=e.register("bridges",{x:z,y:C,z:M,r:v*.5,h:y+38,yaw:Math.atan2(l,d),width:s});x.push(A);const b=14;for(let T=0;T<b;T++){const j=(k+T/b)/n,F=j+1/(n*b),V=R=>-y*(1-g2(B4(0,1-(R*2-1)**2)))-3.6,O=V(T/b),E=V((T+1)/b),D=s*.5;e.face(f(j,D,0),f(j,-D,0),f(F,-D,0),f(F,D,0),Ro(m,.88+.13*e.R())),e.face(f(j,D,O),f(F,D,E),f(F,-D,E),f(j,-D,O),7828597);for(const R of[-1,1]){const _=R*D;e.face(f(j,_,O),f(j,_,0),f(F,_,0),f(F,_,E),Ro(m,.76+e.R()*.21)),e.face(f(j,_*1.012,O),f(j,_*1.012,O+1.23),f(F,_*1.012,E+1.23),f(F,_*1.012,E),T%2?g:h);for(const N of[.16,1.21])e.beam(f(j,_*.944,N),f(F,_*.944,N),.19,.19,h,4);e.beam(f(j,_*1.022,-1),f(F,_*1.022,-1),.32,.32,g,5),e.beam(f(j,_*.59,.025),f(F,_*.59,.025),.11,.11,13343304,4),e.box(...f(j,_*.944,.78),.57,1.66,.57,m),T%7||(e.box(...f(j,_*.944,1.62),1.05,3.36,1.05,h),e.box(...f(j,_*.944,3.4),1.54,.34,1.54,g),e.box(...f(j,_*.944,4),.84,.94,.84,16757573),e.box(...f(j,_*.944,4.59),1.46,.28,1.46,3688528),T||e.flag(...f(j,_*.944,4.6),s*.71,.57,-.77,A))}}const $=k/n,S=y+38;e.box(...f($,0,-S*.5-1),s+.4,S,v*.135,13088149,Math.atan2(l,d)),e.box(...f($,0,-y),s+2,3,v*.23,m,Math.atan2(l,d)),e.claim(w,A)}return{start:t,dx:l,dy:p,dz:d,len:u,width:s,curve:a,arches:x}}function jp(e,t){const o=new jo;e.add(o),o.position.set(44,395,-345),o.rotation.y=-.19;const s=v2(o,814),a=Array.from({length:16},()=>H0("disc")),n=(c,i,l)=>[i*Be(c),i*ke(c),l];for(let c=0;c<144;c++){const i=s.mark(),l=c*lo/144,p=l+lo/144;for(const[d,u,f,m]of[[61,65,6,16765312],[65,73,4,11569748],[73,127,3,4686979],[127,133,4,12163153],[133,136,6,16764539]])s.face(n(l,d,f),n(l,u,f),n(p,u,f),n(p,d,f),Ro(m,.78+s.R()*.39)),s.face(n(l,d,f),n(p,d,f),n(p,d,-f),n(l,d,-f),8545610),s.face(n(l,u,f),n(l,u,-f),n(p,u,-f),n(p,u,f),11698491),s.face(n(l,d,-f),n(p,d,-f),n(p,u,-f),n(l,u,-f),m);for(const d of[69,77,122,130])s.beam(n(l,d,5),n(p,d,5),.84,.84,16764533);s.beam(n(l,128,5),n(l,132,5),.54,.54,16370291),s.claim(i,a[Math.floor((c+4)/9)%16])}for(let c=0;c<16;c++){const i=s.mark(),l=c*lo/16;for(const p of[-1,1]){const d=u=>{const f=fa*2.34*u,m=(1-u)*17;return n(l+p*(.129-m*Be(f)*.0069),101+p*m*ke(f),4.6)};for(let u=0;u<21;u++)s.beam(d(u/21),d((u+1)/21),1.19,1.19,16764010);for(const u of[-1,1])s.beam(n(l,100+19*u,4.8),n(l+p*.062,100,4.8),1.09,1.09,16435564)}s.claim(i,a[c])}return s.build(),Object.assign(c=>{o.rotation.z=c*.013},Uu(o,a,t))}const{abs:Da,cos:_a,sin:$s,floor:ra,max:Pc,min:o1,sqrt:E4,PI:m0}=Math,Cl=m0*2,n1=[{name:"花渡台",x:-1300,y:224,z:230,tiers:3,phase:.5},{name:"霜华台",x:1300,y:250,z:-95,tiers:4,phase:2.7},{name:"鸣潮台",x:-172,y:229,z:-1250,tiers:3,phase:1.3},{name:"观星台",x:215,y:269,z:-1970,tiers:5,phase:3.6},{name:"栖云台",x:-690,y:212,z:-2015,tiers:4,phase:5.7},{name:"照夜台",x:-564,y:251,z:-2700,tiers:5,phase:4.53}],Wi=(e,t,o)=>{const s=o1(1,Pc(0,(o-e)/(t-e)));return s*s*(3-2*s)},x2=new Map,y2=(e,t)=>e*1024+t;for(const{x:e,y:t,z:o,phase:s}of n1){const a=[{x:e,z:o,y:t,r:69,phase:s,top:31}];for(let n=0;n<11;n++){const r=s+n*2.4,c=48+64*(n/10)**1.7,i=(.42+.45*(1-n/10))*t*(.83+.15*$s(s*3+n));a.push({x:e+c*_a(r),z:o+c*$s(r),y:i,r:41-n*2.1,phase:r,top:11-.5*n})}for(let n=ra((e-165)/256);n<=ra((e+165)/256);n++)for(let r=ra((o-165)/256);r<=ra((o+165)/256);r++)x2.set(y2(n,r),a)}function G4(e,t,o,s){const a=x2.get(y2(ra(e/256),ra(t/256)));if(!a)return o;let n=o;for(const r of a){const c=e-r.x,i=t-r.z,l=c*c+i*i;if(l>(r.r*1.55)**2)continue;const p=E4(l);if(p<=r.top){n=Pc(n,r.y);continue}const d=s(e*.068,t*.068)-.5,u=s(e*.036+r.phase,t*.042)-.5,f=(p-r.top)/(r.r-r.top)*(1+.28*u+.23*d),m=$s(f*34+u*4)*.022,h=r.y*(1-Wi(.02,.92,f)*.85-Wi(.81,1.32,f)*.31);n=Pc(n,o1(r.y,h+r.y*m*Wi(.02,.22,f)))}return n}function Z4(e,t){const o=new jo;o.name=e.name+(t?" · 远楼":" · 引路塔"),o.position.set(e.x,e.y,e.z);const s=v2(o,Math.round(e.phase*1e3)),{gold:a,jade:n,roof:r,bronze:c,stone:i,cinnabar:l,wine:p,umber:d}=dt,u=(M,A,b)=>[_a(M*m0/4)*A,b,$s(M*m0/4)*A],f=[],m=[];function h(M,A,b){if(!t)for(let $=-2;$<=2;$++){const S=.4*$,T=o1(1-Da(S)*.4142,(1-Da(S))/.4142);m.push(zs(S*M,0,.2*M,T*M,A,b))}}let g=s.mark();function x(M){const A=H0("beacon",{bottom:M});return s.claim(g,A),f.push(A),g=s.mark(),A}function v(M,A,b,$,S){for(let T=0;T<8;T++)s.face(u(T,M,A),u(T,b,$),u(T+1,b,$),u(T+1,M,A),S)}const y=e.x>1100?7312289:e.x<-1100?5536885:r;v(26,-12,25,3,6909287),v(25,3,26,4.5,a),v(26,4.5,25,5.2,i),v(25,5.2,0,5.2,i),h(25.5,-12,5.2);for(let M=0;M<e.tiers;M++){const A=5+M*16,b=22-1.85*M,$=b*.54;h($,A,A+10),h(b,A+9.7,A+11.4),h(b*.61,A+11.4,A+16),v($+2.5,A,$,A+2,c),v($,A+2,$,A+9,p),v($,A+9,$*1.24,A+10,d);const S=(T,j)=>{const F=ra(T),V=T-F,O=(V*2-1)**4,E=b*(1-.62*j)*(1+O*.089*(1-j)),D=A+10+6*j*j+O*3.2*(1-j),R=u(F,E,D),_=u(F+1,E,D);return[R[0]+V*(_[0]-R[0]),D,R[2]+V*(_[2]-R[2])]};for(let T=0;T<8;T++){const j=t?2:6;for(let F=0;F<j;F++){const V=T+F/j,O=T+(F+1)/j,E=S(V,0),D=S(O,0);t||(s.beam(E,D,.46,.46,a,4),s.beam(E,S(V,.55),.25,.22,F===0?a:n,4),s.beam(S(V,.55),S(V,1),.22,.19,F===0?a:n,4));for(const[R,_]of[[0,.55],[.55,1]])s.face(S(V,R),S(V,_),S(O,_),S(O,R),F%2?y:n);s.face(E,D,u(O,$,A+9),u(V,$,A+9),d)}if(!t){const F=S(T,0),V=[F[0],F[1]-2.25,F[2]];s.beam(F,V,.08,.1,c,4),s.beam(V,[V[0],V[1]-.9,V[2]],.25,.72,a,6);const O=$*1.235,[E,,D]=u(T,O,A);m.push(zs(E,D,.84,.84,A,A+10)),s.beam(u(T,O,A),u(T,O,A+10),.91,.77,l,6);for(const _ of[1.8,8.7])s.beam(u(T,O,A+_),u(T,O,A+_+.42),1,1,a,6);s.beam(u(T,O,A+8.8),u(T,b*.95,A+10.5),.43,.61,c,4);const R=(T+.5)*m0/4;for(const _ of[-2,0,2]){const N=_a(R)*$*.94-_*$s(R),I=$s(R)*$*.94+_*_a(R);s.box(N,A+5.6,I,1.59,4.85,.42,16759905,-R+m0/2)}}}M===e.tiers-1&&v(b*.38,A+16,.45,A+22,c),x(A)}const k=5+16*e.tiers,w=k+30;h(2.25,k,w-6),h(4.5,w-6,w+7),s.beam([0,k+3,0],[0,w-6,0],2.55,.91,c,8),s.beam([0,w-7,0],[0,w,0],.6,5.3,16754233,8),s.beam([0,w,0],[0,w+9,0],5.3,.1,16768386,8);const z=t?18:40;for(const M of[0,1.08]){const A=(b,$)=>new pe(_a(b)*$,$s(b)*$,0).applyAxisAngle(new pe(1,0,0),M).applyAxisAngle(new pe(0,1,0),e.phase).add(new pe(0,w,0)).toArray();for(let b=0;b<z;b++){const $=Cl*b/z,S=Cl*(b+1)/z,T=M?14:18,j=A($,T),F=A(S,T);if(s.beam(j,F,.9,.9,a,4),!t){const V=new Dt().setFromArray([...j,...F]);m.push(V.expandByScalar(.81))}!t&&!(b%2)&&s.beam(A($,T+1),A($,T+(b%5?2:4)),.85,.1,c,4)}}if(x(w),!t)for(let M=0;M<8;M++)M%2?s.flag(...u(M,24,5),23,.89,-.44):s.pine(...u(M,27,0),14+4*s.R(),e.x<-1100,!0);const C=s.build();return{root:o,levels:f,parts:s.parts,animate:C,collide:!t&&Gc(o.position,0,m)}}function X4(e,t){const o=e.root.children[0];return e.levels.map((s,a)=>{const{start:n,end:r}=s.ranges[0],c=new He;for(const[d,u]of Object.entries(o.geometry.attributes))c.setAttribute(d,u);c.setIndex(o.geometry.index),c.setDrawRange(n,r-n);const i=new lt(c,o.material),l=new jo;l.add(i),e.root.add(l),i.position.y=-s.bottom,l.rotation.order="YXZ";const p=t.phase+a*2.4;return{pivot:l,x:_a(p),z:$s(p),y:s.bottom}})}function K4(e,t,o=()=>!0){const s=n1.map(f=>({site:f,base:new pe(f.x,f.y,f.z),down:!1,wear:0})),a=new Ba,n=new pe,r=new pe;function c(f,m){if(!f[m]){const h=Z4(f.site,m==="far");h.root.visible=!1,e.add(h.root),f[m]=h}return f[m]}function i(f,m,h,g=!0){for(const x of s){const v=h.distanceToSquared(x.base),y=v<(g?2220:1830)**2&&o(x.base),k=y&&v<1120**2;if(x.down){if(x.age>=2.65)continue;x.age+=f,x.near.root.visible=x.age<2.65&&y;for(const z of x.chunks){const C=x.age,M=C*(18+C*6);z.pivot.position.set(z.x*M,z.y+C*(7-27*C),z.z*M),z.pivot.rotation.set(z.z*C*1.47,C*.45,-z.x*C*.92),z.pivot.scale.setScalar(Wi(2.65,2,C))}continue}if(x.near&&(x.near.root.visible=k),x.far&&(x.far.root.visible=y&&!k),!y)continue;const w=c(x,k?"near":"far");w.root.visible=!0,k&&w.animate(m)}}function l(f){var g;let m=null,h=1/0;for(const x of s)if(!(x.down||!((g=x.near)!=null&&g.root.visible))&&(a.origin.subVectors(f.origin,x.base),a.direction.copy(f.direction),!(a.distanceSqToPoint(n.set(0,65,0))>90**2)))for(const v of[x.near.levels,x.near.parts])for(const y of v){if(!Fu(a,y,r))continue;const k=a.origin.distanceToSquared(r);k>=h||(h=k,m=r.clone().add(x.base))}return m}function p(f,m,h){let g=0;for(const x of s){if(x.down||Da(x.base.x-f.x)>m*1.6+50||Da(x.base.z-f.z)>m*1.6+50)continue;const v=c(x,"near");n.subVectors(f,x.base);const y=t(x.base.x,x.base.z)<x.base.y-5;for(const k of v.parts)!k.down&&(k.box.distanceToPoint(n)<=m||t(x.base.x+k.x,x.base.z+k.z)<x.base.y-3)&&Y0(k,!0);if(!(!y&&(!v.levels.some(k=>k.box.distanceToPoint(n)<=m)||(x.wear+=h==="nine"?.35:1,x.wear<1)))){g++,x.down=!0,x.age=0,x.chunks??(x.chunks=X4(v,x.site)),x.far&&(x.far.root.visible=!1);for(const k of v.root.children)k.visible=k.isGroup===!0}}return g}function d(){for(const f of s)if(f.wear=0,f.near&&Wf(f.near.parts),!!f.down){f.down=!1;for(const m of f.near.root.children)m.visible=m.isGroup!==!0}}return{update:i,aim:l,collide(f,m,h){var g;if(m.y<195||m.y>411)return!1;for(const x of s)if(!x.down&&((g=x.near)!=null&&g.root.visible)&&x.near.collide(f,m,h))return!0;return!1},strike:p,reset:d,overTower:f=>s.some(({base:m,down:h})=>!h&&f.y>m.y&&Da(m.x-f.x)<52&&Da(m.z-f.z)<52),count:()=>s.reduce((f,m)=>f+Number(m.down),0)}}const H4=`
${rf}
attribute vec4 seed,organ;
uniform sampler2D field,air;
uniform vec2 focus,origin,airOrigin;
uniform vec3 pigments[14];
uniform float period,time,lod;
uniform vec4 impact;
varying vec3 tint;
varying vec3 detail;
void main(){
  tint=vec3(0.);
  detail=organ.yzw;
  gl_Position=vec4(2.,2.,2.,1.);
  vec2 p=mod(seed.xy-focus+period*.5,period)+focus-period*.5;
  float d=length(p-focus);
  if(d>period*.496)return;
  vec2 st=(p-origin)/3.;
  ivec2 ij=ivec2(floor(st));
  vec4 A=texelFetch(field,ij,0);
  if(A.y<.01)return;
  vec2 f=fract(st);
  vec4 B=texelFetch(field,ij+(f.x>f.y?ivec2(1,0):ivec2(0,1)),0);
  vec4 C=texelFetch(field,ij+ivec2(1),0);
  if(min(B.y,C.y)<.01)return;
  float grade=max(abs(A.x-B.x),abs(B.x-C.x));
  if(grade>1.86)return;
  vec4 land=A*(1.-max(f.x,f.y))+B*abs(f.x-f.y)+C*min(f.x,f.y);
  vec3 V=vec3(p.x,land.x-.052,p.y);
  vec4 clip=projectionMatrix*viewMatrix*vec4(V,1.);
  if(abs(clip.x)>clip.w+6.||abs(clip.y)>clip.w+8.)return;
  float range=length(vec2(d,max(0.,cameraPosition.y-land.x-2.)));
  float q=seed.z,u=seed.w;
  float live=(1.-smoothstep(.91,1.86,grade))*land.w;
  float curl=sin(.23*p.x+.29*p.y);
  float tuft=.42*sin(.44*p.y-.15*p.x+1.88*curl)+.26*sin(1.24*p.y+.31*p.x);
  float signal=fract(q*17.147+u*31.03);
  float density=clamp((land.y+.26*tuft)*live,.0,1.);
  float snow=powderAt(p);
  float drift=snow*(.78+.3*tuft+.17*q);
  density*=1.-.72*smoothstep(.29,.93,drift);
  float edge=1.-smoothstep(period*.306,period*.49,d);
  #if defined(BOT_GRASS) || defined(BOT_PLUME)
    if(signal>=live*edge*(1.-smoothstep(8.*lod,13.*lod,max(0.,cameraPosition.y-land.x))))return;
    float grow=(.52+.48*land.y)*(.28+.72*edge);
    #ifdef BOT_PLUME
      if(signal>density*.85)return;
    #endif
  #else
    float nearLod=1.-smoothstep(6.4*lod,11.8*lod,range);
    float nearSeed=fract(5.3*q+73.19*u);
    float middle=1.-smoothstep(21.*lod,35.*lod,range);
    #ifdef BOT_FLOWER
      if(nearSeed>=nearLod||signal>=density)return;
    #elif defined(BOT_MID)
      if(nearSeed<nearLod||signal>=density*middle)return;
    #else
      if(signal>=density*(1.-middle)*edge)return;
    #endif
    float grow=.69+.31*live;
  #endif
  float wave=sin(p.x*.51+p.y*.16-2.13*time+curl);
  float flick=sin(p.y*.47+p.x*1.3-3.72*time+q*3.);
  vec2 gust=vec2(0.);
  #ifndef BOT_FAR
    vec2 flow=(p-airOrigin)*(3./128.);
    if(all(greaterThan(flow,vec2(0.)))&&all(lessThan(flow,vec2(1.))))
      gust=(texture2D(air,flow).rg-vec2(128./255.))*2.75;
    if(impact.z>0.){
      vec2 delta=p-impact.xy;
      float r=length(delta);
      float age=time-impact.w-r/(61.+impact.z);
      if(age>0.)gust+=delta/max(.02,r)*sin(age*12.)*exp(-age*2.8)*2.4*(1.-smoothstep(.73,2.67,r/impact.z));
    }
  #endif
  float lean=min(1.,length(gust));
  gust/=max(1.,length(gust));
  vec2 axis=vec2(cos(q*6.283),sin(q*6.283));
  vec2 wind=vec2(-.17-.132*wave-.064*flick,.065*wave+.068*curl);
  vec2 bend=(axis*.18+wind)*(1.-lean*.78)+gust*(.85+.13*u);
  float t=organ.x,part=organ.y;
  float light=(.86+.34*u+.077*wave+.06*flick)*(.61+.39*land.w);
  float extra=smoothstep(.88,1.,fract(13.14*q+7.93*u));
  float stature=A.z>=10.? .58 : A.z>=6.? .78 : 1.;
  float h=(1.14+.74*u+.25*tuft+.61*extra)*grow*stature;
  h*=1.-.41*smoothstep(10.,43.,range);
  vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
  #ifdef BOT_GRASS
    h=(.88+.92*u+.27*tuft+.4*extra)*grow*stature;
    vec2 tangent=normalize(bend+vec2(.0001));
    vec2 side=vec2(-tangent.y,tangent.x);
    float start=.054+.12*q+lean*1.06;
    float arc=mix(.95+.48*u+.35*q+.18*flick,.445+.083*wave,lean);
    float angle=start+t*arc;
    float lift=h*(sin(angle)-sin(start))/arc;
    float sweep=h*(cos(start)-cos(angle))/arc;
    float width=(.017+.021*q)*position.x*grow;
    float twist=axis.x*.73+.48*flick*t*t;
    V.xz+=tangent*sweep+side*h*t*t*(.052*flick+.074*wave)+(side+tangent*twist)*width;
    float meadow=step(2.,A.z)*(1.-step(4.,A.z));
    vec3 tip=mix(vec3(.028,.17,.036),mix(vec3(.245,.49,.079),vec3(.56,.51,.093),meadow),clamp(.42+.31*tuft+.35*q,0.,1.));
    tint=mix(vec3(.016,.043,.013),tip,t*.3+t*t*.7)*(.52+.78*organ.z);
    tint+=vec3(.42,.31,.092)*pow(max(.0,.74*sin(angle)+.42*cos(angle)),7.)*t*(.45+.52*u);
    detail=vec3(0.,organ.z,t);
  #else
    float lift=h*t*(1.-lean*(.45+.39*t));
    #ifdef BOT_PLUME
      h*=1.29;
      lift*=1.29;
      V+=right*position.x*grow;
      V.y+=position.y*grow;
      tint=part>4.5?mix(vec3(.88,.51,.116),vec3(2.63,2.21,1.16),organ.z):mix(vec3(.045,.104,.021),vec3(.75,.52,.14),t*t);
    #else
      int species=int(A.z);
      if(fract(9.32*q+7.26*u)<.092)species=species^1;
      vec3 color=pigments[species];
      color=mix(color,vec3(dot(color,vec3(.3,.58,.12))),.092*u);
      float broad=mod(float(species),2.);
      float radius=(.126+.045*u+.063*fract(q*22.74))*grow*(.45+.55*stature);
      if(part<.5){
        V+=right*position.x*grow;
        tint=mix(vec3(.023,.069,.009),vec3(.16,.31,.024),t);
      }else if(part<1.5){
        V.xz+=(axis*position.x+vec2(-axis.y,axis.x)*position.z)*grow;
        V.y+=position.y*grow;
        tint=vec3(.212,.358,.047)*organ.z;
      }else{
        tint=color*(.88+.62*u);
        #ifdef BOT_FLOWER
          vec2 tilt=axis*(.31+.58*u)+bend*.83+vec2(.04,.23);
          vec3 normalDir=normalize(vec3(tilt.x,1.,tilt.y));
          vec3 across=normalize(cross(normalDir,vec3(axis.y,0.,-axis.x)));
          vec3 along=cross(across,normalDir);
          vec3 local=across*position.x+along*position.z;
          if(part<2.5){
            float r=organ.w;
            local+=organ.z*(.26-.57*broad)/max(.21,r)*cross(local,normalDir);
            float cup=species>=10?.56:species>=6?.31:species==4?.39:.04;
            local.y+=r*r*(cup+.12*broad+.069*sin(4.52*time+local.x*5.+flick));
            float lit=.68-.29*local.x-.33*local.z+.21*normalDir.y+.47*organ.z;
            tint=mix(vec3(.65,.09,.016),tint,smoothstep(.04,.61,r))*lit;
            tint+=vec3(.58,.32,.24)*smoothstep(.78,1.021,r)*(.46+max(.0,-local.z));
          }else if(part<3.5)tint=mix(vec3(2.47,1.28,.05),vec3(.51,.091,.012),organ.z*organ.z);
          else tint=mix(vec3(.72,.172,.013),vec3(3.,1.97,.16),organ.z);
          V+=radius*(local+normalDir*position.y);
        #else
          #ifdef BOT_FAR
            float distant=smoothstep(32.,103.,range);
            tint=mix(tint,vec3(.094,.214,.059),.38*distant);
            radius*=1.53*(1.-.46*distant);
          #endif
          vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
          V+=radius*(right*position.x+up*(position.y*(.57+.36*q)+.21*position.x*axis.x));
        #endif
      }
    #endif
    V.xz+=bend*h*t*(.31+.69*t);
  #endif
  vec2 eye=cameraPosition.xz-focus;
  float s=clamp(dot(V.xz-focus,eye)/max(.05,dot(eye,eye)),0.,1.);
  float gap=length(V.xz-focus-s*eye);
  float clear=1.-smoothstep(.38,1.25,gap);
  lift-=clear*max(.0,lift-mix(.84,max(.72,cameraPosition.y-land.x-.57),s)*t);
  // Low stems disappear first. Taller flowers keep showing through drifts.
  #if defined(BOT_GRASS) || defined(BOT_PLUME)
    lift*=1.-.81*drift;
    float glaze=smoothstep(.07,.58,drift);
  #else
    lift*=1.-.34*drift;
    float glaze=.61*smoothstep(.29,.97,drift);
  #endif
  V.y+=lift;
  tint=mix(tint,vec3(.59,.74,.89),glaze);
  tint*=light;
  gl_Position=projectionMatrix*viewMatrix*vec4(V,1.);
}
`,Y4=`
varying vec3 tint,detail;
void main(){
  vec3 col=tint;
  #if defined(BOT_MID) || defined(BOT_FAR)
    if(detail.x>1.5){
      float r=dot(detail.yz,detail.yz);
      #ifdef BOT_MID
        if(r>.78+.21*cos(10.*atan(detail.z,detail.y)))discard;
      #else
        if(r>.8)discard;
      #endif
      col=mix(vec3(1.73,.61,.053),col,smoothstep(.035,.14,r));
    }
  #elif defined(BOT_FLOWER)
    if(detail.x>1.5&&detail.x<2.5)col*=.95+.087*cos(detail.y*117./(.7+detail.z));
  #elif defined(BOT_GRASS)
    col+=vec3(.086,.099,.026)*detail.z*(1.-smoothstep(.019,.13,abs(detail.y-.51)));
  #endif
  if(INK_SURFACE>.5){
    float tone=dot(col,vec3(.28,.52,.2));
    col*=.81+.19*smoothstep(.087,.112,tone)+.15*smoothstep(.31,.36,tone);
  }
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,{min:Oi,max:Ei,abs:na,floor:as}=Math,$0=e=>Oi(1,Ei(0,e)),Q4=["north","grass","south","inner","outer","fog","west"],w2=[16729728,16773083,16760599,10257151,16671044,16756941,16380635,8309503,15744565,16747330,14023423,10266102,14898707,16764998],b2=w2.map(e=>new Pe(e)),nt=96,_o=3,Zn=24;function s1(e,t,o){const s=o(.054*e,.06*t),a=e-ft.x,n=t-ft.z;if(na(a)<900&&na(n)<790){const r=o(.013*e,.02*t),c=Math.sin(.047*a+.134*n+3.8*r)+1.46*(s-.5);return s>.84?1:c<-.24?3:0}return 2*Q4.indexOf(Bc(e,t))+ +(.63*o(.016*e+.006*t,.009*t)+.37*s>.55)}function z2(e,t,o,s){if(o<=3||o>=265||!Tn(e,t)||d2(e,t))return 0;const a=p2(e,t,s),n=Bc(e,t),r=n==="grass"?.32:n==="fog"?.18:.085,c=n==="west"?.35*$0((a-.64)*3):n==="fog"?.52:1;return $0((o-3)/3)*$0((265-o)/92)*c*(r+(1-r)*a)}function J4(e,t,o,s,a,n){const r=z2(o,s,a,n);if(!r)return;const c=b2[s1(o,s,n)];e[t]=255*c.r,e[t+1]=255*c.g,e[t+2]=255*c.b,e[t+3]=255*r}function ed(e,t,o,s){const a=new ho(1/0,1/0),n=new Float32Array(nt*nt*4),r=new xo(n,nt,nt,Nc,Vc),c=n.slice();let i=!1,l=!1,p=1/0;function d(f){const m=as(f.x/18)*18-nt*_o/2,h=as(f.z/18)*18-nt*_o/2;if(!i&&m===a.x&&h===a.y)return l;const g=(m-a.x)/_o,x=(h-a.y)/_o;l=!1,p=1/0;for(let v=0;v<nt;v++){const y=h+v*_o;for(let k=0;k<nt;k++){const w=(k+v*nt)*4;if(!i&&k+g>=0&&k+g<nt&&v+x>=0&&v+x<nt){const z=w+4*(g+x*nt);n[w]=c[z],n[w+1]=c[z+1],n[w+2]=c[z+2]}else{const z=m+k*_o,C=e(z,y);n[w]=C,n[w+1]=s&&na(C-s(z,y,C))>.26?0:z2(z,y,C,t),n[w+2]=n[w+1]?s1(z,y,t):0}n[w+3]=1,n[w+1]>.015&&(l=!0,p=Oi(p,(k-nt*.5)**2+(v-nt*.5)**2))}}a.set(m,h),p=Math.sqrt(p)*_o,c.set(n);for(const v of o.nearTrees){const y=(v.x-m)/_o,k=(v.z-h)/_o,w=v.size*.76/_o;for(let z=Ei(0,as(k-w));z<Oi(nt,k+w+1);z++)for(let C=Ei(0,as(y-w));C<Oi(nt,y+w+1);C++){const M=((y-C)**2+(k-z)**2)/(w*w);M<1&&(n[(C+nt*z)*4+3]*=1-.74*(1-M))}}return r.needsUpdate=!0,i=!1,l}function u(f,m){const h=Math.round((f-a.x)/_o),g=Math.round((m-a.y)/_o);if(h<1||h>=nt-1||g<1||g>=nt-1)return 0;const x=4*(h+g*nt),v=n[x],y=Ei(na(v-n[x-4]),na(v-n[x+4]),na(v-n[x-4*nt]),na(v-n[x+4*nt]));return n[x+1]*n[x+3]*$0((1.86-y)/.97)}return{field:r,origin:a,update:d,sample:u,nearby:f=>p<f+31,invalidate(){i=!0}}}function td(e){const t=new Float32Array(e.length*9);for(let o=0;o<e.length;o+=4)for(let s=0;s<9;s++){const a=o*9+s*4;t[a]=e[o]+s%3*Zn,t[a+1]=e[o+1]+as(s/3)*Zn,t[a+2]=e[o+2],t[a+3]=e[o+3]}return t}function od(e,t,o,s,a,n){const r=new jo;r.name="七境 · 风行花野",e.add(r);const c=ed(t,o,s,a),i=Qf(),l=t2(r,t,{meadow:c.sample,forest:()=>0,petal:(b,$,S)=>S<.14?16775903:w2[s1(b,$,o)]}),p=new ho,d={value:0},u={value:1},f=new Te,m={...cf(n),field:{value:c.field},origin:{value:c.origin},focus:{value:p},air:{value:i.texture},airOrigin:{value:i.origin},pigments:{value:b2},time:d,lod:u,impact:{value:f}},h=[];function g(b,$,S,T,j){const F=Yf(b),V=new E0(b==="FLOWER"?S.slice():S,4);b==="FLOWER"&&V.setUsage(oo),F.setAttribute("seed",V);const O=Go(new Kt({side:Ee,vertexShader:H4,fragmentShader:Y4,uniforms:{...m,period:{value:T}},defines:{["BOT_"+b]:1}})),E=new lt(F,O);E.name="七境 · "+$,E.frustumCulled=!1,r.add(E),h.push({mesh:E,key:b.toLowerCase(),count:S.length/4,limit:j})}const x=Cs(3180,Zn,741);function v(b,$){const S=b.attributes.seed;let T=0;for(let j=0;j<$*4;j+=4){const F=x[j]-p.x,V=x[j+1]-p.y,O=F-Zn*as(F/Zn+.5),E=V-Zn*as(V/Zn+.5),D=Math.sqrt(O*O+E*E)/u.value;if(D>11.86)continue;const R=$0((D-6.4)/5.4),_=5.3*x[j+2]+73.19*x[j+3];_-as(_)>1.008-R*R*(3-2*R)||S.setXYZW(T++,x[j],x[j+1],x[j+2],x[j+3])}b.instanceCount=T,S.needsUpdate=!0}g("FLOWER","花冠",x,Zn,17),g("GRASS","风草",Cs(54500,29,815),29,13),g("PLUME","芒穗",Cs(780,29,197),29,19),g("MID","连枝",td(x),Zn*3,52),g("FAR","远坡",Cs(65800,216,1547),216,122);let y=0,k=null;r.visible=!1;function w(){r.visible&&(i.reset(),l.reset()),r.visible=!1,y=0}function z(b,$,S,T,j=!1,F=!0){k=Bc(S.x,S.z);const V=S.y-t(S.x,S.z);if(!Tn(S.x,S.z)||V>=122*(F?1:.79)||!c.update(S))return w();r.visible&&Math.hypot(S.x-p.x,S.z-p.y)>70&&w(),r.visible=!0,p.set(S.x,S.z),u.value=F?1:.79,d.value=$,$-f.w>3.4&&(f.z=0),y=c.sample(S.x,S.z);for(const{mesh:O,count:E,limit:D,key:R}of h)O.visible=V<D*u.value&&c.nearby(D),O.geometry.instanceCount=F?E:as(E*.48),R==="flower"&&O.visible&&v(O.geometry,O.geometry.instanceCount);i.update(b,S,T,j,y>.03?V:10),l.update(b,$,S,T,j,F)}function C(b,$){Tn(b.x,b.z)&&(c.invalidate(),r.visible&&Math.hypot(b.x-p.x,b.z-p.y)<$+70&&(f.set(b.x,b.z,$,d.value),l.strike(b,$)))}function M(){const b={active:r.visible,region:k,cover:y,wake:i.lines.length,...l.stats()};for(const{key:$,mesh:S}of h)b[$]=r.visible&&S.visible?S.geometry.instanceCount:0;return b}function A(){w(),f.z=0,c.invalidate()}return{update:z,strike:C,reset:A,stats:M,sleep:w}}const{abs:ht,sin:Pi,cos:nd,sqrt:sd,floor:Jt,min:Wo,max:jt,imul:g0}=Math,Me=192,Gt=-21,V0=e=>Wo(1,jt(0,e)),to=(e,t,o)=>e+(t-e)*o;function Je(e,t,o){const s=V0((o-e)/(t-e));return s*s*(3-2*s)}function An(e,t){let o=g0(e,521288629)^g0(t,1597334677);return o=g0(o^o>>>16,2146121005),o=g0(o^o>>>15,2221713035),((o^o>>>16)>>>0)/4294967296}function Re(e,t){const o=Jt(e),s=Jt(t),a=e-o,n=t-s,r=a*a*(3-2*a),c=n*n*(3-2*n);return to(to(An(o,s),An(o+1,s),r),to(An(o,s+1),An(o+1,s+1),r),c)}function ji(e){return()=>((e=g0(e,1664525)+1013904223|0)>>>0)/4294967296}function jc(e,t){const o=e*.0063+Re(e*.006,t*.005)*.8,s=t*.0071+Re(e*.007+102,t*.008)*.8;let a=.56*ht(Re(o,s)-.52)+.28*ht(Re(o*2.3-18,s*2.3)-.52);return a+=.14*ht(Re(o*4.5,s*4.5)-.5)+.07*ht(Re(o*9.3,s*9.3)-.5),jt(.11,1-2.19*a)}function ad(e,t){const o=Jt((e+490)/980),s=Jt((t+580)/980);if(o>=-2&&o<=1&&s<=-4&&s>=-6||ht(o)<=1&&s===0)return Gt;if(o===-2&&s===0)return w3(e,t);if(o===2&&s===0){const g=e-1960,x=t+90,v=Math.hypot(g,x);if(v>423)return Gt;const y=Je(393,292,v+(Re(e*.017,t*.017)-.5)*42),k=jt(Je(63,211,ht(g)),Je(-89,-228,x)),w=k2(jc(e,t)),z=(16+14*Re(e*.01,t*.014))*Je(87,148,ht(g)),C=k*(74+w*(x<0?225:158))+z;return to(Gt,25+C,y)}const a=jt(ht(e)-2450,ht(t+90)-490),n=jt(ht(e+490)-1960,ht(t+4990)-1470),r=ht(e+.18*jt(0,-t-500)),c=Wo(a,n);if(c<=0)return Gt;const i=e+.46*t+365*(Re(e*.0016,t*.0024)-.5),l=t-.32*e+237*(Re(e*.0021,t*.0014)-.5),p=Re(i*.0017+17,l*.00116+293),d=.47*p+.29*Re(i*.0037,l*.0027)+.15*Re(e*.009,t*.008)+.09*Re(e*.022,t*.019),u=Wo(Je(0,320,c),t<-640&&t>-3550?Je(225,850,r):1),f=d-.62-(1-u)*.24;if(f<-.045)return Gt;const h=Je(-.018,.22,f)*(74+295*jc(e,t)*(.55+.6*p));return to(Gt,9+h,Je(-.045,.012,f))}const $l=P4(Re);function bs(e,t){var a;const o=id(e,t);if(e>=5e3)return o;const s=(a=fs(e,t))==null?void 0:a.peaks;return s!=null&&s.length?jt(o,Gt+vf(e,t,s,Re,Re(e*.0063,t*.0071))):o}function id(e,t){const o=ht(e);if(o>1120||t>530||t<-770){const p=jt(o-4200,t-3400,-8200-t);if(p>=1300)return $l(e,t);const d=jt(Je(1120,1195,o),Je(530,605,t),Je(-770,-845,t)),u=G4(e,t,to(Gt,ad(e,t),d),Re);return p<=0?u:to(u,$l(e,t),Je(0,1300,p))}const s=t+580,a=e*e+s*s;if(a<29584)return Gt;const n=Wo(-t,t+400),r=n<0?jt(Gt,.29*n):5*Je(-5,33,n);if(o<=55)return n<0?r:5*(1-(1-V0(n/35))**1.5);const c=1-Je(720,1040,o);let i=Gt;if(c>0){const p=73*(Re(e*.005,t*.005)-.5)+34*(Re(e*.02,t*.02)-.5),d=230+128*(.5+.5*nd(e*.011+2.4))+104*Pi(e*.019+4),u=231+205*Je(82,390,o)+119*Pi(e*.016),f=Wo(t+188+d+p,u-190-t+p,1012-o+p);if(f>-85){const m=Je(-70,18,f)*c,h=jc(e,t),g=Je(56,273,o),y=(.45+.55*Re(e*.003+12,t*.0032))*(.1+.9*g)*(90+260*Je(90,474,o))*k2(h)*(.56+.73*Re(e*.0059,t*.0041+41)),k=7+Re(e*.016,t*.018)*19+y,w=2.3*Pi(k*.29+Re(e*.016,t*.014)*3.8);i=to(Gt,8,m)+(k+w)*Je(-25,103,f)*c}}let l=to(r,i,Je(55,177+36*Pi(t*.021),o));return o<80&&(l=to(n<0?r:5*(1-(1-V0(n/35))**1.5),l,Je(55,80,o))),l=to(Gt,l,Je(172,233,sd(a))),l}function k2(e){return e*e*(1.34-.34*e)}function rd(){const t=new Uint8Array(262144);for(let s=0;s<256;s++)for(let a=0;a<256;a++){const n=(a+s*256)*4;let r=0;for(let c=4;c<256;c*=2){const i=a*c/256,l=s*c/256,p=i|0,d=l|0,u=Je(0,1,i-p),f=Je(0,1,l-d),m=(p+1)%c,h=(d+1)%c;r+=(to(to(An(p,d),An(m,d),u),to(An(p,h),An(m,h),u),f)-.5)*Math.pow(4/c,.42)}t[n]=V0(.5+.6*r)*255,t[n+1]=255*An(a-81,s+47),t[n+2]=V0(ht(r)*3.6)*255,t[n+3]=255}const o=new xo(t,256,256);return o.wrapS=o.wrapT=Xa,o.magFilter=vo,o.minFilter=Hl,o.anisotropy=4,o.generateMipmaps=!0,o.needsUpdate=!0,o}function oc(e,t,o,s,a){const n=new mo({side:Ee});return a&&(n.defines={EXCAVATED:1}),n.customProgramCacheKey=()=>a?"world-rock-fissure-v1":"world-rock-v1",n.onBeforeCompile=r=>{a&&(r.uniforms.impactTime=a),r.uniforms.granite={value:e},r.uniforms.townShade={value:t},r.uniforms.scars={value:o},r.uniforms.snowSun={value:(s==null?void 0:s.disc)??new pe},r.uniforms.snowTime={value:(s==null?void 0:s.cycle)??new Te},r.vertexShader=`varying vec3 cliff,cliffN;
      varying vec4 flora;
      #ifndef USE_INSTANCING
        attribute vec4 meadowTint;
      #endif
      #ifdef EXCAVATED
        attribute vec3 impact;
        varying vec3 scorch;
      #endif
      `+r.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    cliff=position;cliffN=normal;
    #ifdef DISTANT_SLOPE
      float nearSlope=1.-smoothstep(1420.,1790.,distance(position.xz,cameraPosition.xz));
      transformed.y-=nearSlope*1260.;
    #endif
    #ifdef USE_INSTANCING
      flora=vec4(0.);
    #else
      flora=meadowTint;
    #endif
    #ifdef EXCAVATED
      scorch=impact;
    #endif
    #ifdef USE_INSTANCING
      cliff=(instanceMatrix*vec4(position,1.)).xyz;
      cliffN=mat3(instanceMatrix)*normal;
    #endif
    `),r.fragmentShader=`varying vec3 cliff,cliffN;uniform sampler2D granite,townShade;uniform vec2 scars;const float inkStyle = INK_SURFACE;
      ${jf}${J3}
      uniform vec3 snowSun;
      uniform vec4 snowTime;
      varying vec4 flora;
      #ifdef EXCAVATED
        uniform float impactTime;
        varying vec3 scorch;
      #endif
      `+r.fragmentShader.replace("#include <fog_fragment>",`#if defined(USE_FOG) && defined(FOG_EXP2) && !defined(DISTANT_SLOPE)
            float highAir=smoothstep(280.,620.,cameraPosition.y)*smoothstep(230.,660.,cliff.y);
            float extinction=mix(fogDensity,min(.000137,fogDensity),highAir);
            float air=extinction*mix(vFogDepth,length(vViewPosition),highAir);
            gl_FragColor.rgb=mix(fogColor,gl_FragColor.rgb,exp(-air*air));
          #else
            #include <fog_fragment>
          #endif`).replace("#include <color_fragment>",`
      #include <color_fragment>
      #ifdef OUTER_TERRAIN
        if(cliff.y<0. && distance(cameraPosition.xz,cliff.xz)>3900.) discard;
      #endif
      vec3 p=cliff;
      vec3 N=normalize(cliffN); vec3 wt=N*N;
      // Warp the three planar projections with a much broader field. Veins
      // and joints share the same bends across the crest and its flanks.
      vec2 ridgeUV=mat2(.0031,.0025,-.0025,.0031)*p.xz+p.y*vec2(.0011,-.0017);
      float massif=texture2D(granite,ridgeUV).r;
      vec3 soil=texture2D(granite,p.xz*.0111+massif*.163+p.y*.002).rgb;
      vec3 wall=p+vec3(soil.r*3.4+p.y*.153,massif*8.3+soil.r*1.83,p.y*.19-soil.r*2.85);
      vec3 rock=texture2D(granite,wall.xz*.034).rgb*wt.y+
        texture2D(granite,wall.xy*vec2(.033,.0101)).rgb*wt.z+
        texture2D(granite,wall.zy*vec2(.039,.012)).rgb*wt.x;
      vec2 tangent=vec2(p.x+.41*p.z-.23*p.y,p.y-.52*p.z+.17*p.x);
      vec3 fine=texture2D(granite,tangent*.156+.13*rock.r).rgb;
      vec3 speck=texture2D(granite,(p.xz+p.yy*vec2(-.44,.72))*.84+.16*fine.r).rgb;
      float stripe=texture2D(granite,vec2(p.x*.005+p.z*.008,wall.y*.021+soil.r*.084)).r;
      float crack=abs(rock.r-.51+.14*(fine.r-.5)+.13*(stripe-.5));
      float seam=1.-smoothstep(.009,.092,crack);
      float fault=texture2D(granite,mat2(.021,.004,-.003,.007)*vec2(p.x+p.z*.71,p.y)+.11*soil.r).r;
      float strata=texture2D(granite,vec2(tangent.x*.009,wall.y*.084+fault*.24)).r;
      vec3 basalt=mix(vec3(.043,.062,.071),vec3(.278,.264,.218),.61*stripe+.39*soil.r);
      basalt*=max(.25,.20+rock.r*.70+massif*.43+fine.r*.53+.23*speck.r-.31*seam);
      basalt*=.59+.5*strata+.41*smoothstep(.32,.67,fault);
      vec3 grass=mix(vec3(.03,.073,.043),vec3(.26,.252,.078),smoothstep(.08,.94,soil.r*.54+rock.r*.27+massif*.19));
      #if CEL_SURFACE
        // Lay in the large masses before the atlas applies regional dyes,
        // snow, paths and impact scars. Long creases survive a terrain LOD change.
        float slabTone=.39*massif+.35*fault+.26*stripe;
        vec3 slab=mix(vec3(.05,.056,.061),vec3(.14,.135,.118),smoothstep(.38,.45,slabTone));
        slab=mix(slab,vec3(.274,.235,.179),smoothstep(.573,.638,slabTone+.13*(rock.r-.5)));
        float splitInk=smoothstep(.54,.67,fault)*(1.-smoothstep(.008,.036,crack));
        basalt=mix(slab,basalt,.17)*(1.-.49*splitInk);
        float tuft=.55*massif+.33*soil.r+.12*rock.r;
        grass=mix(vec3(.031,.076,.057),vec3(.118,.184,.096),smoothstep(.39,.45,tuft));
        grass=mix(grass,vec3(.277,.266,.112),smoothstep(.57,.63,tuft));
        speck=mix(vec3(.5),speck,.16);
      #endif
      float veg=smoothstep(.55,.94,N.y+soil.r*.16+fine.r*.24-.2);
      // Keep the trial islands' original palette. Across the atlas the slope,
      // mineral bands and elevation modulate broad transitions between regions.
      float atlas=smoothstep(0.,1300.,max(max(abs(p.x)-4200.,p.z-3400.),-8200.-p.z));
      float desert=0.,steppe=0.;
      float snowline=181.;
      if(atlas>0.){
        vec2 uv=p.xz/64.+vec2(600.,124.)+7.*(massif-.5);
        float land=smoothstep(687.,725.,uv.x);
        float fogSea=1.-smoothstep(124.,158.,uv.y);
        float tide=smoothstep(279.,323.,length(uv-vec2(400.,490.)))*(1.-land);
        float west=(1.-smoothstep(887.,943.,uv.x))*land*smoothstep(210.,268.,uv.y)*(1.-smoothstep(505.,566.,uv.y));
        float plains=land*smoothstep(486.,554.,uv.y)*(1.-smoothstep(655.,711.,uv.y));
        float south=land*smoothstep(655.,711.,uv.y);
        desert=west*atlas;
        steppe=plains*atlas;
        float moisture=smoothstep(.19,.84,massif*.52+soil.r*.28+rock.r*.2);
        float pasture=smoothstep(.25,.76,massif*.53+soil.r*.28+stripe*.19);
        vec3 turf=mix(vec3(.024,.094,.047),vec3(.214,.378,.069),pasture);
        turf=mix(turf,mix(vec3(.015,.094,.055),vec3(.092,.332,.098),pasture),south);
        turf=mix(turf,mix(vec3(.059,.181,.055),vec3(.478,.436,.106),pasture),plains);
        if(west>.001){
          // The ripples run across the same wind that shapes the dune crests.
          float phase=dot(p.xz,vec2(.51,.86))*13.+soil.r*4.+fine.r*1.8;
          float comb=sin(phase)*(1.-smoothstep(.4,2.8,fwidth(phase)));
          float windward=dot(N.xz,vec2(-.51,-.86));
          vec3 ochre=mix(vec3(.556,.247,.093),vec3(.854,.531,.24),smoothstep(-.48,.27,windward+.19*(massif-.5)));
          turf=mix(turf,ochre*(.83+.35*moisture+.07*comb),west);
          veg=mix(veg,max(veg,smoothstep(.49,.82,N.y)),west);
        }
        turf*=mix(vec3(1.),vec3(.63,.85,.97),tide);
        turf=mix(turf,vec3(.19,.241,.259)*(.62+moisture),fogSea);
        vec3 stone=mix(vec3(.68,.94,1.13),vec3(.86,.97,1.04),land);
        stone=mix(stone,vec3(.49,.64,.85),tide);
        stone=mix(stone,vec3(1.93,1.04,.57),west);
        basalt*=mix(vec3(1.),stone,atlas);
        grass=mix(grass,turf,atlas);
        snowline=mix(snowline,mix(429.+196.*west+76.*south,77.,fogSea),atlas);
        // Discontinuous alpine turf gives way to exposed rock below the snow.
        veg*=1.-atlas*smoothstep(snowline-161.,snowline-35.,p.y+massif*49.);
      }
      float creekDistance=max(abs(p.x+1960.)/390.,abs(p.z+25.)/415.);
      float pastureTone=.47*massif+.35*soil.r+.18*rock.r;
      ${eu}
      vec3 col=mix(basalt,grass*mix(.41+.53*speck.r+.54*fine.r,1.,.93*inkWeight),veg);
      #ifndef USE_INSTANCING
        if(flora.a>.04){
          float distant=smoothstep(12.,54.,length(vViewPosition));
          float bands=smoothstep(.24,.84,.39*massif+.43*soil.r+.18*rock.r);
          float bloom=smoothstep(.83,.96,N.y)*flora.a*flora.a*distant;
          float fleck=smoothstep(.32,.7,speck.r*.39+fine.r*.61);
          col=mix(col,flora.rgb*(.59+.64*fleck),bloom*(.19+.44*bands+.26*fleck));
        }
      #endif
      float beach=1.-smoothstep(1.55,4.84,p.y+soil.r*1.4+fine.r-.89);
      vec3 sand=vec3(.54,.408,.232)*(.59+.53*fine.r+.21*speck.g);
      col=mix(col,sand,beach*smoothstep(.51,.87,N.y))*(.55+.45*smoothstep(.11,1.23,p.y));
      float frost=p.y+soil.r*57.+(N.y-.7)*131.+fine.r*28.+massif*40.;
      float ledge=smoothstep(.015,.52,N.y+rock.r*.26+fine.r*.123+fault*.47+strata*.13-.42);
      float snow=smoothstep(snowline,snowline+54.,frost)*ledge;
      // Broken snow tongues on the shaded face. On high ridges powder
      // settles farther down gullies, leaving wind-scoured ribs exposed.
      float alpine=smoothstep(mix(408.,368.,atlas),702.,p.y);
      float drift=.43*massif+.24*fault+.21*rock.r+.12*fine.r;
      float summitIce=smoothstep(670.,1290.,p.y+214.*(massif-.5));
      float blanket=smoothstep(.34,.7,N.y+.96*(drift-.5)-.088*N.z+.123*alpine+.38*summitIce);
      snow=mix(snow,blanket,alpine);
      col=mix(col,vec3(.053,.078,.119)*(.43+1.45*drift),(.61-.46*inkWeight)*alpine);
      float valley=1.-smoothstep(344.,414.,distance(p.xz,vec2(1960.,-90.)));
      snow=max(snow,valley*smoothstep(.25,.77,N.y+rock.r*.25+fine.r*.23-.18));
      vec3 powder=vec3(.693,.797,.89)*(.67+.27*rock.r+.31*massif+.09*speck.r);
      col=mix(col,mix(powder,snowInk,.89*inkWeight),snow);
      // Low-angle sun on the windward lip, with blue skylight in the shade.
      float rim=smoothstep(-.21,.47,dot(N,snowSun)+.23*N.y);
      vec3 glow=mix(vec3(.092,.127,.203),vec3(1.26,.627,.342),rim);
      totalEmissiveRadiance+=glow*snowTime.y*alpine*snow*(.33+.67*summitIce);
      vec3 tint=mix(vec3(.59,.694,.79),vec3(1.16,1.095,.984),smoothstep(.12,.81,massif+.21*soil.r));
      col*=mix(tint,vec3(1.),.85*inkWeight);
      col=mix(col,col*vec3(.67,.78,.97),.38*valley);
      if(abs(p.x)<103. && p.z> -390. && p.z< -64.){
        vec2 v=p.xz-vec2(0.,-145.);
        float path=(1.-smoothstep(3.6,6.2,abs(p.x)+soil.r*2.))*smoothstep(15.,35.,57.-abs(v.y));
        vec2 slab=vec2(p.x+floor(p.z*.69)*1.48,p.z)*vec2(.33,.69);
        vec2 edge=abs(fract(slab)-.5);
        float stone=.62+.38*(1.-smoothstep(.466,.499,max(edge.x,edge.y)+speck.r*.01));
        col=mix(col,vec3(.164,.178,.154)*stone*(.68+fine.r*.64+rock.r*.2),path);
        float gateShadow=(1.-smoothstep(.78,1.17,max(abs(v.x-4.)/21.,abs(v.y-7.)/15.)));
        float pillarShade=1.-smoothstep(.5,6.,length(vec2(abs(v.x)-11.,v.y*.45)));
        float soot=(1.-smoothstep(7.,19.,length(v)+6.*fine.r-3.))*scars.x;
        float peak=length(p.xz-vec2(7.,-314.))+10.*soil.r;
        float plume=1.-smoothstep(37.,63.,peak);
        col*=1.-.41*max(pillarShade,max(gateShadow*(1.-scars.x),plume*(1.-scars.y)));
        col=mix(col,vec3(.089,.073,.060)*(.48+rock.r+fine.r*.6),max(soot,plume*scars.y));
      }
      if(valley>.1){
        vec2 uv=(p.xz-vec2(1960.,-90.))/vec2(236.,400.)+.5;
        vec3 light=texture2D(townShade,uv).rgb;
        float inside=1.-smoothstep(.45,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
        col*=mix(vec3(1.),light,inside);
      }
      if(creekDistance<1.){
        float run=p.x+1960.-2.45*sin((193.-p.z)*.054)*smoothstep(0.,70.,p.z);
        float canopy=smoothstep(48.,80.,p.z)*(1.-smoothstep(224.,272.,p.z))*(1.-smoothstep(45.,110.,abs(run)));
        float worn=(1.-smoothstep(.46,2.95,abs(run)+1.12*(rock.r-.5)+.56*(fine.r-.5)))*canopy;
        float bank=canopy*(1.-smoothstep(.55,2.75,abs(run+5.5+.6*sin(p.z*.14))+fine.r*.28));
        vec3 moss=mix(vec3(.026,.094,.036),vec3(.24,.343,.064),smoothstep(.28,.69,soil.r*.36+fine.r*.27+rock.r*.37));
        vec3 turf=mix(mix(vec3(.049,.151,.051), vec3(.28,.402,.083),smoothstep(.23,.74,.58*massif+.42*soil.r)),moss,canopy);
        turf=mix(turf,mix(vec3(.082,.068,.042),vec3(.375,.27,.135),smoothstep(.24,.68,.46*rock.r+.54*fine.r)),worn);
        turf=mix(turf,basalt*vec3(.41,1.15,1.12),bank);
        vec3 groundColor=turf*(.18+.58*speck.r+.59*fine.r+.31*rock.r);
        if(inkStyle>.5){
          vec3 green=pastureInk(pastureTone);
          vec3 floorInk=mix(vec3(.021,.074,.102),vec3(.072,.161,.09),smoothstep(.408,.548,pastureTone));
          floorInk=mix(floorInk,vec3(.136,.124,.091),worn);
          groundColor=mix(green,floorInk,canopy);
          groundColor=mix(groundColor,vec3(.018,.126,.157),bank);
        }
        col=mix(col,groundColor,veg*(1.-beach)*(1.-inkWeight));
      }
      #ifdef USE_INSTANCING
        col=basalt*(.53+.49*smoothstep(0.,1.75,p.y));
      #endif
      
      #ifdef EXCAVATED
        if(scorch.x<-.001){
          float cover=-scorch.x;
          float life=max(.0,impactTime-scorch.y/cover);
          float wallDepth=clamp(scorch.z/cover,0.,1.);
          float hot=exp(-life*.088);
          float core=exp(-life*.82);
          // Fresh obsidian with horizontal fracture lines and a thin lifted
          // gold edge. Keep the cooler rock readable below the incandescent rim.
          float crust=smoothstep(.06,.66,cover+.12*(soil.r-.5));
          float cleft=abs(rock.r-.49+.11*(stripe-.5)+.031*(fine.r-.5));
          float gold=(1.-smoothstep(.003,.028,cleft))*smoothstep(.19,.67,fault);
          float rim=abs(cover-.65+.12*(fine.r-.5)+.11*(rock.r-.5));
          float thread=1.-smoothstep(.016,.093,rim);
          float backlight=1.-smoothstep(.056,.32,rim);
          float seam=(1.-smoothstep(.012,.054,abs(strata-.49)))*smoothstep(.13,.86,rock.r);
          vec3 face=mix(vec3(.022,.027,.049),vec3(.205,.124,.073),stripe*.58+.34*rock.r);
          face*=.32+.81*strata+.45*speck.r+.38*fine.r;
          face*=1.-.64*wallDepth;
          col=mix(col,face,crust);
          col+=thread*vec3(.27,.15,.026);
          totalEmissiveRadiance+=vec3(1.,.35,.041)*(core*.87+hot*.74+.13)*backlight;
          totalEmissiveRadiance+=vec3(1.,.76,.27)*thread*(core*3.1+hot*1.84+.11);
          totalEmissiveRadiance+=vec3(.98,.41,.074)*crust*(.15+hot)*(.024*wallDepth+1.14*gold+.58*seam);
        } else if(scorch.x>.001){
          float damage=smoothstep(.035,.43,scorch.x+.17*(fine.r-.43)+.12*(soil.r-.5));
          float soot=smoothstep(.31,.96,scorch.x+.22*(rock.r-.5));
          float life=max(0.,impactTime-scorch.y/scorch.x);
          // Warped granite contours form branching incandescent veins on steep walls too.
          float vein=abs(rock.r-.49+.11*(soil.r-.5)+.045*(fine.r-.5));
          float split=1.-smoothstep(.002,.029,vein);
          float ember=max(split*.96,1.-smoothstep(.004,.056,abs(fine.r-.52)))*smoothstep(.40,.61,rock.r);
          float heat=max(0.,scorch.z)*(.17+.83*exp(-life*.16))*(.8+.2*sin(5.1*impactTime+fine.r*17.));
          vec3 charred=mix(vec3(.22,.102,.05),vec3(.042,.029,.031),soot);
          charred*=.19+.87*stripe+.37*speck.r+fine.r*.51;
          charred*=.44+.56*smoothstep(.003,.046,vein);
          col=mix(col,charred,damage);
          totalEmissiveRadiance+=vec3(1.,.155,.014)*heat*(split*2.33+.74*ember+.055*speck.r);
          // Stone at the contact edge vitrifies first. Fine veins cool away
          // quickly, leaving a bronze seam embedded in the deformed rock.
          if(scorch.z<0.){
            float press=-scorch.z;
            float lip=abs(press-.5+.096*(fine.r-.5)+.071*(soil.r-.5));
            float wire=1.-smoothstep(.022,.104,lip);
            float melt=1.-smoothstep(.034,.43,lip);
            float fire=exp(-life*.186);
            float pulse=.78+.22*cos(3.2*impactTime+19.*soil.r+5.*fine.r);
            float veins=press*(.047+.71*split+.33*ember);
            col*=1.-.47*press;
            col+=vec3(.48,.183,.022)*wire*(.49+speck.r);
            totalEmissiveRadiance+=vec3(1.,.235,.023)*(.19+fire*pulse)*(veins+1.26*melt);
            totalEmissiveRadiance+=vec3(1.,.69,.185)*wire*(.34+3.16*fire)*(.51+fine.r);
          }
        }
      #endif
      diffuseColor.rgb*=col;
    `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #if !CEL_SURFACE
        // Bump from the same mineral seams, stable under a change of terrain LOD.
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec3 rx=cross(py,normal),ry=cross(normal,px);
        float det=dot(px,rx);
        float relief=(.198*rock.r+.043*fine.r-.049*seam+.018*speck.r+.082*strata)*(1.-.76*snow)*(1.-.62*veg);
        vec3 grad=rx*dFdx(relief)+ry*dFdy(relief);
        normal=normalize(normal-(1.-.965*inkWeight)*sign(det)*grad/max(abs(det),.0002));
        #endif
      `)},rr(Go(n))}function Tl(e,t,o,s,a,n=Me,r=bs){const c=e*n,i=t*n,l=n/o,p=(o+1)*(o+1),d=p+o*8,u=new Float32Array(d*3),f=new Uint8Array(d*4),m=a&&new Float32Array(d*3),h=new Uint16Array(6*(o*o+o*4));let g=0;function x(z,C,M,A){h[g++]=z,h[g++]=C,h[g++]=M,h[g++]=z,h[g++]=M,h[g++]=A}let v=Gt;for(let z=0;z<=o;z++)for(let C=0;C<=o;C++){const M=z*(o+1)+C,A=c+C*l,b=i+z*l,$=a?a.sample(A,b,m,3*M):r(A,b);u[M*3]=A,u[M*3+1]=$,u[M*3+2]=b,n===Me&&$>3&&Tn(A,b)&&J4(f,M*4,A,b,$,Re),v=jt(v,$),C&&z&&x(M-o-2,M-1,M,M-o-1)}if(v<-2)return null;const y=new He,k=[];for(let z=0;z<o;z++)k.push(z);for(let z=0;z<o;z++)k.push(o+z*(o+1));for(let z=0;z<o;z++)k.push((o+1)*(o+1)-1-z);for(let z=0;z<o;z++)k.push((o-z)*(o+1));for(let z=0;z<k.length;z++){const C=k[z],M=p+2*z;for(let b=0;b<3;b++)u[3*M+b]=u[3*M+3+b]=u[3*C+b],m&&(m[3*M+b]=m[3*M+3+b]=m[3*C+b]);u[3*M+4]-=l*2.6;const A=M+2===d?p:M+2;x(M,M+1,A+1,A)}y.setAttribute("position",new Zt(u,3)),y.setAttribute("meadowTint",new Zt(f,4,!0)),m&&y.setAttribute("impact",new Zt(m,3)),y.setIndex(new Zt(n===Me?h:h.subarray(0,6*o*o),1)),Hc(y),y.computeBoundingSphere();const w=new lt(y,s);return n===Me&&w.layers.enable(Ki),w.receiveShadow=!0,w.name="东溟 · 岩岸 "+e+" "+t,w}function cd(e,t,o){const s=e.mesh.geometry,a=s.attributes.position,n=s.attributes.impact,r=e.resolution,c=Me/r,i=jt(0,Math.ceil((o.left-e.a*Me)/c)),l=Wo(r,Jt((o.right-e.a*Me)/c)),p=jt(0,Math.ceil((o.top-e.b*Me)/c)),d=Wo(r,Jt((o.bottom-e.b*Me)/c));if(i>l||p>d)return;const u=f=>{const m=a.getX(f),h=a.getZ(f),g=t.sample(m,h,n.array,f*3);return a.setY(f,g),g};for(let f=p;f<=d;f++)for(let m=i;m<=l;m++)u(f*(r+1)+m);if(i===0||l===r||p===0||d===r)for(let f=(r+1)**2;f<a.count;f+=2){const m=a.getX(f),h=a.getZ(f);m<o.left||m>o.right||h<o.top||h>o.bottom||(a.setY(f+1,u(f)-c*2.6),n.copyAt(f+1,n,f))}a.needsUpdate=n.needsUpdate=!0,Hc(s),s.computeBoundingSphere()}function nc(e,t,o){return t===0?o:t===1?e+o*(e+1):t===2?(e+1)**2-1-o:(e-o)*(e+1)}function Pl(e,t,o,s,a){var u;if(!e.mesh)return;const n=e.resolution,r=o.resolution,c=o.mesh&&r<n&&n%r===0,i=e.mesh.geometry,l=i.attributes.position,p=1<<t;if(!c&&!(i.userData.joined&p))return;const d=(u=o.mesh)==null?void 0:u.geometry.attributes.position;for(let f=1;f<n;f++){const m=nc(n,t,f),h=(n+1)**2+2*(n*t+f);let g;if(c){const x=r*(n-f)/n,v=Jt(x),y=d.getY(nc(r,t^2,v)),k=d.getY(nc(r,t^2,v+1));g=to(y,k,x-v)}else g=s(l.getX(m),l.getZ(m));l.setY(m,g),l.setY(h,g),l.setY(h+1,g-a/n*2.6)}i.userData.joined=c?i.userData.joined|p:i.userData.joined&~p,l.needsUpdate=!0,Hc(i,e.full),i.computeBoundingSphere()}function Dp(e){var se,le;const t=new jo;t.name="东溟试剑岛",e.add(t);const o=new pr(document.createElement("canvas"));o.image.width=512,o.image.height=768;const s=o.image.getContext("2d");s.fillStyle="#fff",s.fillRect(0,0,512,768),o.flipY=!1;const a=new ho,n=rd(),r=(se=e.userData.weather)==null?void 0:se.uniforms,c=oc(n,o,a,r),i={value:0},l=oc(n,o,a,r,i),p=Vf(bs,Re),d={value:0},u=(le=e.userData.weather)==null?void 0:le.snowPack;u==null||u.coat(c),u==null||u.coat(l);const f=new lt(new He,l);f.visible=!1,f.receiveShadow=!0,t.add(f);const m=(X,ee)=>d2(X,ee)||!k4(X,ee,Re)?Gt:bs(X,ee),{gorges:h}=p,g=(X,ee,oe)=>p.count()>0&&p.ground(X,ee)<oe-.65,x=F4(t,m,c,d,Re,An,ji,p.ground,g,u);let v,y,k,w;function z(X){if(v||w)return!0;k??(k=h5(p.ground,Re,h));let ee;try{ee=k.next()}catch(oe){throw k=null,oe}return ee.done?(k=null,X&&(ee.value.warm(),X(ee.value.root)),w=ee.value,!0):!1}function C(X,ee){const oe=p.ground(X,ee);if(ht(X+1960)>612||ht(ee+585)>192)return oe;const re=((v==null?void 0:v.height)??Sn)(X,ee);return re<=-8?oe:jt(oe,re)}const M=new jo;t.add(M);const A=L4(M,p.ground,x,d,ji);let b;const $=R4(t,bs,p.ground,ji,i);let S,T,j;const F=new Map,V=K4(t,p.ground,({x:X,z:ee})=>{var oe;return!!((oe=F.get(Jt(X/Me)+":"+Jt(ee/Me)))!=null&&oe.mesh)});let O=[],E=1/0,D=1/0,R=!0;const _=oc(n,o,a,r);_.defines.OUTER_TERRAIN=1,u==null||u.coat(_);const N=v5(t,Me,F,(X,ee,oe,re)=>Tl(X,ee,oe,_,null,re,p.ground),I);function I(X,ee=F,oe=Me){if(!(!X.atlas&&!X.cleft&&oe===Me))for(let re=0;re<4;re++){const ce=X.a+(re===1?1:re===3?-1:0),de=X.b+(re===2?1:re===0?-1:0),fe=ee.get(ce+":"+de);fe&&(Pl(X,re,fe,p.ground,oe),Pl(fe,re^2,X,p.ground,oe))}}function L(X,ee,oe=!1){X.cleft=h.near((X.a+.5)*Me,(X.b+.5)*Me,Me*Math.SQRT1_2);const re=oe||X.cleft||p.touched.has(X.key),de=oe||X.cleft||p.refined.has(X.key)?X.n>=48?128:X.n===32?64:X.n===16?32:16:re?X.n===48?64:X.n===10?16:X.n:X.n;if(ee&&X.mesh&&X.resolution===de&&X.mesh.geometry.hasAttribute("impact")){cd(X,p,ee),I(X);return}X.mesh&&(t.remove(X.mesh),X.mesh.geometry.dispose()),X.resolution=de,X.mesh=Tl(X.a,X.b,de,re?l:c,re?p:null),X.mesh&&t.add(X.mesh),F.has(X.key)||N.changed(X.a,X.b),F.set(X.key,X),I(X)}function P(X,ee){const oe=ee*1.13;for(let re=Jt((X.x-oe)/Me);re<=Jt((X.x+oe)/Me);re++)for(let ce=Jt((X.z-oe)/Me);ce<=Jt((X.z+oe)/Me);ce++){const de=F.get(re+":"+ce);if(!(!(de!=null&&de.mesh)||de.mesh.geometry.hasAttribute("impact"))&&!(Math.hypot(jt(0,ht((re+.5)*Me-X.x)-Me*.5),jt(0,ht((ce+.5)*Me-X.z)-Me*.5))>oe))return L(de,null,!0),!0}return!1}function q(X,ee,oe,re){var me,ue,ve;const ce=oe?2430:1980,de=(X-E)**2+(ee-D)**2>710**2;if((X-E)**2+(ee-D)**2>1764||R!==oe){E=X,D=ee,R=oe,O=[];const ye=Jt(X/Me),Ce=Jt(ee/Me),je=Math.ceil(ce/Me);for(let qe=ye-je;qe<=ye+je;qe++)for(let _e=Ce-je;_e<=Ce+je;_e++){const St=Math.hypot(X-(qe+.5)*Me,ee-(_e+.5)*Me);if(St>ce)continue;const ln=St<330&&Rc((qe+.5)*Me,(_e+.5)*Me),zt=ht(qe+.5)*Me>4900||(_e+.5)*Me>4100||(_e+.5)*Me<-8900||!!((me=fs((qe+.5)*Me,(_e+.5)*Me))!=null&&me.peaks.length),_t=R||zt&&St<195?64:zt?32:48,Ft=ln?128:St<330?_t:St<710?32:St<1220?16:St>ce-370?4:zt?8:10,mt=qe+":"+_e;((ue=F.get(mt))==null?void 0:ue.n)!==Ft&&O.push({key:mt,a:qe,b:_e,n:Ft,d:St,atlas:zt})}O.sort((qe,_e)=>_e.d-qe.d);for(const[qe,_e]of F){const St=_e.resolution===4?225:0;Math.hypot(X-(_e.a+.5)*Me,ee-(_e.b+.5)*Me)>ce+St&&(_e.mesh&&(t.remove(_e.mesh),_e.mesh.geometry.dispose()),F.delete(qe),N.changed(_e.a,_e.b,_e.cleft||p.touched.has(qe)))}}const fe=performance.now()+2.3,ge=de&&((ve=O.at(-1))!=null&&ve.atlas)?ce:170;for(;O.length&&(re||performance.now()<fe||O.at(-1).d<=ge);){const ye=O.pop(),Ce=F.get(ye.key);Ce!=null&&Ce.mesh&&(t.remove(Ce.mesh),Ce.mesh.geometry.dispose()),L(ye)}}function U(){if(!S){S=gu(t,bs,ji(18371),o,n,p.ground,u),T=t.getObjectByName("霜雪云杉"),j=T==null?void 0:T.instanceMatrix.array.slice(),p.count()&&B();for(const{cut:X,last:ee}of h.scars)ee>0&&H(X,0,ee)}}function B(X){if(!T||X&&(X.right<1645||X.left>2275||X.bottom<-390||X.top>210))return;const ee=T.instanceMatrix.array;for(let oe=0;oe<T.count;oe++){if(ee[oe*16+13]<-9e3)continue;const re=oe*16,ce=1960+j[re+12],de=-90+j[re+14];if(X&&(ce<X.left-2||ce>X.right+2||de<X.top-2||de>X.bottom+2))continue;const fe=p.ground(ce,de)-25.29;ee[re+13]=fe<j[re+13]-2?Wo(-100,fe-24):fe}T.instanceMatrix.needsUpdate=!0}const G=new Map;function W(X,ee,oe,re=new pe(0,0,-1),ce,de,fe=!1){var ve,ye,Ce,je,qe,_e,St,ln,zt;if(!Number.isFinite(X.x+X.z+ee)||ee<=0)return!1;const ge=C(X.x,X.z),ue=!(X.y-ge>ee&&V.overTower(X))&&p.strike(X,ee,oe,re,i.value,ce??{gateDown:a.x>.01,peakDown:a.y>.01},de);if(ue){for(const _t of ue.keys){const Ft=F.get(_t);if(Ft!=null&&Ft.mesh)if(!fe)L(Ft,ue);else{const mt=G.get(_t);mt?(mt.left=Wo(mt.left,ue.left),mt.right=jt(mt.right,ue.right),mt.top=Wo(mt.top,ue.top),mt.bottom=jt(mt.bottom,ue.bottom)):G.set(_t,{...ue})}}B(ue),fe||$.strike(X,Wo(360,ee),oe,re,ge,de==null?void 0:de.stage)}return(ve=x.strike)==null||ve.call(x,X,ee,oe,re),V.strike(X,ee,oe)&&((Ce=(ye=e.userData).onDebris)==null||Ce.call(ye,X,"gate")),Tn(X.x,X.z)?b==null||b.strike(X,ee):(je=A.strike)==null||je.call(A,X,ee,oe,re),v!=null&&v.strike(X,ee,oe,re)&&((_e=(qe=e.userData).onDebris)==null||_e.call(qe,X,"wood")),(X.x-1960)**2+(X.z+90)**2<(405+ee*1.5)**2&&(U(),((St=S.strike)==null?void 0:St.call(S,X,ee,oe,re))>0&&((zt=(ln=e.userData).onDebris)==null||zt.call(ln,X,"gate"))),!!ue||ge!==C(X.x,X.z)}function Z(X){return h.add(X,i.value)}function H(X,ee,oe){if(!S||!qa(X,1960,-90,255,ee,oe))return;const re=new pe(X.dx,0,X.dz);Ir(X,ee,oe,1960,-90,214,(ce,de,fe)=>{var me,ue;const ge=new pe(ce,25,de);S.strike(ge,fe,"nova",re)&&((ue=(me=e.userData).onDebris)==null||ue.call(me,ge,"gate"))}),S.breakIce(g)}function Q(X,ee,oe,re){if(!v)return;v.carve(X,re);const ce=new pe(X.dx,0,X.dz);Ir(X,ee,oe,-1960,-80,540,(de,fe,ge)=>{var ve,ye;const me=y&&Math.hypot(y.x-de,y.z-fe)<=ge+7?y.y:bs(de,fe),ue=new pe(de,me,fe);v.strike(ue,ge,"nova",ce)&&((ye=(ve=e.userData).onDebris)==null||ye.call(ve,ue,"wood"))})}function K(X){h.advance((ee,oe,re,ce,de)=>{var fe,ge;if(qa(ee,X.x,X.z,3100,de,re)){for(const ue of F.values()){if(!ue.mesh)continue;const ve=(ue.a+.5)*Me,ye=(ue.b+.5)*Me;qa(ee,ve,ye,Me*Math.SQRT1_2,de,re)&&L(ue,ce)}const me=new pe(ee.dx,0,ee.dz);Ir(ee,oe,re,X.x,X.z,792,(ue,ve,ye)=>{const Ce=bs(ue,ve),je=new pe(ue,Ce,ve);x.strike(je,ye,"nova",me);const qe=(ue-X.x)**2+(ve-X.z)**2;qe<460**2&&Ce>-.5&&$.strike(je,ye,"rift",me,Ce),qe<226**2&&Tn(ue,ve)&&(b==null||b.strike(je,ye)),Tn(ue,ve)||A.strike(je,ye,"nova",me)})}for(const me of n1){const ue=pa(ee,me.x,me.z);if(ue<=oe||ue>re||ht(W0(ee,me.x,me.z))>66)continue;const ve=new pe(ee.x+ue*ee.dx,me.y+12,ee.z+ue*ee.dz);V.strike(ve,53,"nova")&&((ge=(fe=e.userData).onDebris)==null||ge.call(fe,ve,"gate"))}B(ce),H(ee,oe,re),Q(ee,oe,re,ce)})}function Y(){var ee,oe;G.clear();const X=new Set(p.touched);for(const re of F.values())re.cleft&&X.add(re.key);p.count()&&N.reset(),p.reset(),$.reset(),i.value=0;for(const re of X){const ce=F.get(re);ce&&L(ce)}T&&(T.instanceMatrix.array.set(j),T.instanceMatrix.needsUpdate=!0),(ee=x.reset)==null||ee.call(x),V.reset(),(oe=S==null?void 0:S.reset)==null||oe.call(S),A.reset(),b==null||b.reset(),v==null||v.reset(),a.set(0,0)}function J(X,ee,oe,re,ce=!1,de=!0,fe=0){var ve;for(const[ye,Ce]of G){const je=F.get(ye);je!=null&&je.mesh&&L(je,Ce)}G.clear(),d.value=ee,i.value+=X,!S&&(oe.x-1960)**2+(oe.z+90)**2<1490**2&&U(),S==null||S(ee,oe,de);const ge=Math.hypot(re.x,re.z)||1,me=ce?105:Wo(62,.62*ge);q(oe.x+me*re.x/ge,oe.z+me*re.z/ge,de,E===1/0),fe&&N.update(oe.x,oe.z,fe);const ue=e.userData.heaven;if((ue==null?void 0:ue.age)<0&&P({x:ue.x+ue.dx*190,z:ue.z+ue.dz*190},210),h.scars.length&&K(oe),x.update(oe,de,X),V.update(X,ee,oe,de),$.update(X,oe),M.visible=!Tn(oe.x,oe.z),M.visible?(b==null||b.sleep(),A.update(X,ee,oe,re,ce,de)):(b??(b=od(t,p.ground,Re,x,(ye,Ce,je)=>p.count()?bs(ye,Ce):je,u)),b.update(X,ee,oe,re,ce,de)),!v&&(oe.x+1960)**2+(oe.z+80)**2<1050**2){for(;!z(););v=w,w=null,t.add(v.root),y=(ve=t.getObjectByName("听瀑钟亭"))==null?void 0:ve.position;for(const{cut:ye,last:Ce}of h.scars)Ce>0&&Q(ye,0,Ce)}v==null||v.update(X,ee,oe,re,ce,de)}const te=()=>{var X,ee;return{beaconsDown:V.count(),spring:v==null?void 0:v.stats(),wildflowers:b==null?void 0:b.stats(),craters:p.count(),gorges:h.scars.length,terrainDebris:$.count(),...(X=x.state)==null?void 0:X.call(x),...(ee=S==null?void 0:S.state)==null?void 0:ee.call(S)}};function ie(X){var oe,re;let ee=((oe=x.aim)==null?void 0:oe.call(x,X))??null;for(const ce of[(re=S==null?void 0:S.aim)==null?void 0:re.call(S,X),v==null?void 0:v.aim(X),V.aim(X)])ce&&(!ee||X.origin.distanceToSquared(ce)<X.origin.distanceToSquared(ee))&&(ee=ce);return ee}function ae(X,ee,oe){return ht(ee.x)>2050||ee.z>295||ee.z<-2750?!1:ee.x>1850?(S==null?void 0:S.collide(X,ee,oe))??!1:ee.x<-1850?(v==null?void 0:v.collide(X,ee,oe))??!1:V.collide(X,ee,oe)}function ne(X,ee,oe){if(x.harvest(X,ee,oe),v==null||v.harvest(X,ee,oe,x.carry),S&&Math.abs(X.x-1960)<ee+320&&Math.abs(X.z+90)<ee+310){if(S.harvest(X,ee,oe),!T)return;const re=new Zo,ce=new pe;T.updateWorldMatrix(!0,!1);for(let de=0;de<T.count;de++)T.getMatrixAt(de,re),re.premultiply(T.matrixWorld),ce.setFromMatrixPosition(re),!(ce.y<-1||ce.distanceToSquared(X)>ee*ee)&&(oe("trees",ce).bind(T,re),T.instanceMatrix.array[de*16+13]=-1e4,T.instanceMatrix.needsUpdate=!0)}}return{height:C,prepareStrike:P,update:J,scars:a,reset:Y,strike:W,harvest:ne,cleave:Z,aim:ie,collide:ae,state:te,prepareEntry:z,cullCreek(X){v==null||v.cull(X)}}}const{min:sc,max:Di,abs:jl,hypot:ac,random:vn}=Math,{smoothstep:r0,lerp:ic,clamp:ld}=rt,R0=18,Dl=.64,fd=`
uniform int sweepCount;
uniform vec4 sweepLine[${R0}];
uniform vec4 sweepForce[${R0}];
`,ud=`
 if(sweepCount>0 && dist<340. && dep>0.){
   float crest=0., dip=0.;
   vec2 slope=vec2(0.);
   for(int i=0;i<${R0};++i){
     if(i>=sweepCount)break;
     vec4 line=sweepLine[i], force=sweepForce[i];
     float age=force.z, gain=force.w;
     vec2 axis=line.zw-line.xy;
     vec2 delta=p-line.xy-force.xy*(age*4.8);
     delta-=axis*clamp(dot(delta,axis)/max(.01,dot(axis,axis)),0.,1.);
     float d2=dot(delta,delta);
     if(d2>169.)continue;
     float d=sqrt(d2);
     vec2 n=delta/max(.01,d);
     float facing=dot(n,force.xy);
     float width=.93+1.28*age+min(1.,dist*.008);
     float edge=d-(1.3+age*(4.+2.5*gain)+.48*facing);
     float rim=gain*bank(edge/width)*(.66+.56*facing);
     if(rim>crest){
       crest=rim;
       slope=-2.*edge*rim*n/(width*width);
     }
     dip=max(dip,gain*bank(d/1.7)*(1.-smoothstep(.0,.38,age)));
   }
   float wet=smoothstep(0.,.8,dep);
   y+=wet*(1.18*crest-.47*dip);
   swellData.xy+=wet*slope;
   foam+=wet*(.69*crest+.23*dip);
   churn+=wet*(.87*crest+.56*dip);
 }
`;function dd(e,t,o){const s=Array.from({length:R0},()=>new Te),a=s.map(()=>new Te),n={value:0},r=new pe,c=[],i=[],l=Array.from({length:3},()=>({best:null,stroke:null}));let p=!1,d;function u(){i.length=n.value=0;for(const h of l)h.stroke=null;for(const h of c)h.carry=0;p=!1}function f(h,g){const x=h.best;if(!x){h.stroke=null;return}let v=h.stroke;(!v||g-v.start>.11||jl(x.index-v.index)>1||v.nx*x.nx+v.nz*x.nz<-.25)&&(v={start:g,x:x.from.x,z:x.from.z,index:x.index},h.stroke=v,i.push(v),i.length>R0&&i.shift()),v.toX=x.now.x,v.toZ=x.now.z,v.nx=x.nx,v.nz=x.nz,v.gain=Di(v.gain??0,x.gain),v.time=g}function m(h,g,x,v,y,k){if(!v&&!p&&!i.length)return 0;const w=p&&d===y&&h>0&&h<.15&&c.length===(v==null?void 0:v.length);p=!!v,d=y;const z=x.x-r.x,C=x.z-r.z;r.copy(x);for(const $ of l)$.best=null;let M=0;for(let $=0;$<((v==null?void 0:v.length)??0);$++){const S=c[$]??(c[$]={index:$,from:new pe,now:new pe,gain:0,carry:0});S.from.copy(S.now),S.now.copy(v[$]),S.lastWater=S.water;const T=S.gain>0;S.gain=0,w||(S.carry=0);const{x:j,y:F,z:V}=S.now;if(F>50||t(j,V)<=0)continue;S.water=e(j,V,g);const O=1-r0(F-S.water,.4,1.55);if(!O||!w)continue;const E=j-S.from.x,D=V-S.from.z;if(ac(E-z,D-C)>Di(18,h*520))continue;const _=v[Di(0,$-1)],N=v[sc(v.length-1,$+1)],I=Di(.001,ac(N.x-_.x,N.z-_.z)),L=(N.z-_.z)/I,P=(_.x-N.x)/I,q=((E-.65*z)*L+(D-.65*C)*P)/h,U=ac(E,D)/h,B=r0(jl(q),1,30),G=r0(U,1,46),W=r0((S.from.y-F)/h,2,17);if(S.gain=O*sc(1.45,.46*G+(.76+.45*$/v.length)*B+.56*W),S.gain<.025){S.gain=0;continue}T||(S.from.copy(S.now),S.lastWater=S.water);const Z=ld(q/14,-1,1);S.nx=L*Z,S.nz=P*Z,S.side=Z,S.ax=L,S.az=P;const H=l[Math.floor(3*$/v.length)];(!H.best||S.gain>H.best.gain)&&(H.best=S),M+=S.gain}for(const $ of l)f($,g);for(;i.length&&g-i[0].time>=Dl;)i.shift();n.value=i.length;for(let $=0;$<i.length;$++){const S=i[$],T=g-S.time;s[$].set(S.x,S.z,S.toX,S.toZ),a[$].set(S.nx,S.nz,T,S.gain*(1-r0(T,.05,Dl)))}if(!M)return 0;const A=sc(h*(k?360:205),64/M);let b=0;for(const $ of c)if($.gain)for($.carry+=A*$.gain;$.carry>=1;$.carry--){const S=vn(),T=vn()<.5+.42*$.side?1:-1,j=vn()<.44,F=.64+.6*$.gain,V=T*(.76+1.32*vn()),O=T*(7+15*vn())*F;o.add(ic($.from.x,$.now.x,S)+V*$.ax,ic($.lastWater,$.water,S)+.4+.62*vn(),ic($.from.z,$.now.z,S)+V*$.az,$.ax*O,(6+13*vn())*F,$.az*O,g-(1-S)*h,(j?1.9+vn()*2.65:.055+vn()*.105)*F,.33+.29*vn(),j),b++}return b}return{uniforms:{sweepLine:{value:s},sweepForce:{value:a},sweepCount:n},stats:()=>({waves:n.value,power:p?c.map(h=>h.gain):[]}),update:m,reset:u}}const M2=[[-.173,-.165,.019,-1.01,.227,.168,.146,.092],[-.19,.18,.002,-.254,.233,.152,.142,.073],[-.057,.21,-.013,-.023,.269,.181,.153,.076],[.077,.188,-.018,.18,.254,.17,.15,.071],[.197,.135,.009,.414,.188,.125,.126,.061]],pd=.907,{sin:_l,cos:rc,max:Fl,min:Ul,hypot:hd,sqrt:md}=Math;function gd(e,t){const[o,s,a,n,r,c,i]=M2[e],l=e===0,p=n*(1-.44*t),d=(l?.062:.007)+t*.519,u=[[o,s,a]];for(const[f,m]of[r,c,i].entries()){const h=p+(l?f*.088:f*.014),g=d+f*(.013+.78*t),x=u[f];u.push([x[0]+_l(h)*rc(g)*m,x[1]+rc(h)*rc(g)*m,x[2]+_l(g)*m])}return{angle:p,pts:u}}const S2=[null];for(let e=1;e<=4;e++){const t=[0,1.14,1.04,.968,.931][e],o=[];let s=0,a=0;for(let r=0;r<e;r++){const c=t*[.98,1.035,.975,.83][r],i=e===1?1:[.865,1,.928,.704][r];s+=.113*(c+a),o.push({x:s,w:c,h:i,y:.571*(1-i),z:[.002,0,-.009,-.034][r]}),a=c}const n=(o[0].x-.117*o[0].w+s+.117*a)/2;for(const r of o)r.x-=n;S2.push(o)}const A2=e=>S2[e];function _p({point:e,right:t,toward:o,size:s,stage:a}){const n=e.x,r=e.z,c=a===5,i=c?pd*s:s,l=c?-1:1,p=l*t.x/i,d=l*t.z/i,u=l*o.x/i,f=l*o.z/i,m=[];function h(v,y,k,w,z,C){const M=k-v,A=w-y;m.push({x:v,y,a:M,b:A,r:z,dr:C-z,inv:1/Fl(1e-6,M*M+A*A)})}if(c){h(0,-.129,0,.027,.221,.271),h(-.128,.107,.132,.104,.146,.14);for(let v=0;v<5;v++){const{pts:y}=gd(v,0),k=M2[v][7];for(let w=0;w<3;w++){const[z,C]=y[w],[M,A]=y[w+1],$=w===2?k*.741/hd(M-z,A-C):0;h(z,C,M+(z-M)*$,A+(C-A)*$,k*(1-.082*w),k*(1-.086*(w+1)))}}}else for(const v of A2(a))h(v.x,v.z+.018,v.x,v.z+.066,.112*v.w,.102*v.w);function g(v,y){const k=v-n,w=y-r,z=k*p+w*d,C=k*u+w*f;let M=1/0;for(const A of m){const b=z-A.x,$=C-A.y,S=Ul(1,Fl(0,(b*A.a+$*A.b)*A.inv)),T=b-A.a*S,j=$-A.b*S;M=Ul(M,md(T*T+j*j)-A.r-A.dr*S)}return M*i}const x=c?.83*i:(.08+.132*a)*i;return{stage:a,size:s,extent:x,distance:g}}const ua=10,Il={nine:[0,.81,.98,.73],rain:[1,.79,.89,1.13],rift:[2,.46,.84,1.49],great:[3,.79,.86,1.94],seal:[4,.47,.78,1.84],nova:[5,.89,.76,2.03],stars:[6,.64,.81,1.65],meteor:[7,.98,.93,1.23],lotus:[8,.61,1.54,2.38],finger:[9,1.45,1.55,2.06],palm:[10,1,1.36,2.58]};function vd(e,t,o,s,a=0,n=0){const r=t==="palm"&&a>0&&a<5,[c,i,l,p]=Il[r?"finger":t]||Il.nine,d=Math.hypot(s.x,s.z),u=d>1e-6?s.x/d:1,f=d>1e-6?s.z/d:0,m=r?o/(1+.24*(a-1)):o;function h(g,x,v=0,y=1){return{x:g,z:x,kind:t,form:c,ux:u,uz:f,stage:a,r:m*y,height:Math.min(238,m*i*y),spread:m*l*y,strength:r?1/Math.sqrt(a):1,delay:v,life:p*Math.min(1.28,Math.max(.76,Math.sqrt(m/40))),priority:o}}return r?A2(a).map(g=>{const x=g.x*n,v=(g.z+.055)*n;return h(e.x+u*x-f*v,e.z+f*x+u*v,.46*(1-g.h),g.w)}):[h(e.x,e.z)]}const C2=`
uniform int surgeCount;
uniform vec3 surgeFocus;
uniform vec4 source[${ua}]; // centre xz, age, radius
uniform vec4 bearing[${ua}]; // axis xz, form, life
uniform vec4 surgeForce[${ua}]; // rise, spread, random phase, strength
`,xd=`
if(dep>-.25){
 for(int i=0;i<${ua};i++){
   if(i>=surgeCount)break;
   vec4 hit=source[i];
   vec2 q=p-hit.xy;
   float r=hit.w;
   bool ritual=bearing[i].z>=8.;
   if(hit.z<0.||dot(q,q)>r*r*(ritual?25.:16.)+2500.)continue;
   vec2 axis=bearing[i].xy;
   vec2 side=vec2(-axis.y,axis.x);
   float a=dot(axis,q), b=dot(side,q);
   float kind=bearing[i].z, life=bearing[i].w;
   bool cut=kind==2.||kind==3.;
   float endCap=1.;
   float t=hit.z;
   float rho=length(q);
   vec2 grad=q/max(.01,rho);
   if(cut){
     float range=r*(kind==2.?1.32:1.18);
     float u=a/range;
     t-=.14*clamp(.5+.5*u,0.,1.);
     endCap=1.-smoothstep(.78,1.13,abs(u));
     rho=abs(b);
     grad=side*sign(b);
   } else if(kind==4.){
     rho=mix(max(abs(a),abs(b)),rho,.08);
     grad=abs(a)>abs(b)?axis*sign(a):side*sign(b);
   } else if(kind==8.){
     rho*=1.-.13*cos(8.*atan(b,a))*exp(-t*.67);
   }
   if(endCap<.001||t<=0.)continue;
   float phase=t/life;
   float rise=smoothstep(.0,ritual?.052:.115,phase);
   float spread=surgeForce[i].y;
   float speed0=spread*(1.68*phase)/(1.+.77*phase);
   float gap=(cut?.088:kind==10.?.19:kind==9.?.14:kind==8.?.27:.06)*r;
   float front=gap+speed0;
   float w=max(.91+.012*dist, r*(ritual?.146:cut?.078:.057))+.48*t;
   float chop=sin(.77*p.x+.9*p.y+3.89*t)*.11+.12*sin(.58*p.y-.9*p.x-3.1*t);
   if(ritual)chop*=1.-.88*smoothstep(34.,135.,dist);
   float x=(rho-front)/w+chop;
   float lift=ritual?min(26.,surgeForce[i].x*.35)*surgeForce[i].w:min(13.,surgeForce[i].x*(cut?.49:.315));
   float amp=rise*lift*endCap*exp(-(ritual?1.22:1.61)*phase)
             *(1.-smoothstep(1.36,2.14,phase))*smoothstep(-.25,2.6,dep);
   float sprayR=front*(1.58+.28*phase);
   float outer=(rho-sprayR)/max(1.2,w*(ritual?1.04:.7));
   float bow=bank(outer)*.22+.075*sin(2.8*outer)*bank((outer+3.)*.47);
   float crown=bank(x);
   float train=.264*sin(3.63*x)*bank(.37*(x+2.6));
   float width=gap+min((ritual?.68:.38)*r,.87*speed0);
   float hold=1.-smoothstep(cut?.46:ritual?.32:.21,cut?.96:ritual?.82:.68,phase);
   float dip=bank(rho/width)*hold;
   float rebound=bank((phase-.91)*5.)*bank(rho/(width+.1));
   // Keep a camera skimming the sea above the nearest breaker.
   float low=ritual?1.-smoothstep(4.,36.,cameraPosition.y):0.;
   float lens=length(p-cameraPosition.xz);
   amp*=smoothstep(.6+low*min(.21*r,14.),6.+low*min(r,73.),lens);
   float before=y;
   float depth=ritual?min(15.,1.53*amp):1.53*amp;
   y+=amp*(crown*(1.+chop)+train+.81*rebound+bow)-depth*dip;
   swellData.xy-=grad*amp*.63*outer*bank(outer)/w;
   swellData.xy+=grad*(amp*(-2.*x*crown+.96*cos(3.63*x)*bank(.37*(x+2.6)))/w+2.13*depth*rho*dip/(width*width));
   float lines=bank(.85*(x+2.31))+.56*bank(1.16*(x+4.93));
   float broken=.72+.24*sin(.341*p.x+.15*p.y+t)+.12*cos(.39*p.y+.3*p.x);
   foam+=min(1.08,amp)*(.93*crown+.43*lines+.45*rebound+1.99*bow)*broken;
   churn+=min(1.38,amp)*(.53*crown+.15*lines+.23*rebound);
   abyss+=dip*min(1.,amp*.26);
   if(ritual){
     // A low wall travels back towards the cavity after the first crest.
     // Its radius and slope go smoothly to zero at the rebound.
     float back=(rho-width*1.63*(1.-smoothstep(.32,.94,phase)))/(w*1.31);
     float collar=bank(back)*smoothstep(.27,.48,phase)*(1.-smoothstep(.77,.94,phase));
     y+=.61*amp*collar;
     swellData.xy-=grad*.931*amp*back*collar/w;
     foam+=min(1.,amp)*(.67*collar+.29*bank(.53*x))*broken;
     displaced+=y-before;
   }
 }
}
`,$2=C2+`
uniform sampler2D floorTex;
uniform vec2 anchor;
const float tau=6.28318530718;
float hash(float x){return fract(sin(x*1.341+12.87)*4375.229);}
float wet(vec2 p){
  vec2 diff=abs(p-anchor);
  if(max(diff.x,diff.y)>630.)return 1.;
  return 1.-smoothstep(.72,.82,texture2D(floorTex,p/1280.).r);
}
struct Crest { vec2 start; vec2 outDir; float h; float reach; float lag; float edge; };
Crest crest(int i,float u,float sign0,float noise,float noise2,bool jet) {
  vec4 hit=source[i], load=surgeForce[i];
  vec2 axis=bearing[i].xy;
  vec2 normal=vec2(-axis.y,axis.x);
  float kind=bearing[i].z,r=hit.w;
  float phi=u*tau;
  float h=load.x;
  float reach=load.y;
  float lag=0.;
  float fade=1.;
  vec2 dir=cos(phi)*axis+sin(phi)*normal;
  vec2 start=dir*(.068*r);
  if(kind==2.||kind==3.){
    float a=2.*u-1.;
    float halfLen=kind==2.?1.32:1.18;
    lag=.14*u;
    dir=normal*sign0;
    fade=1.-smoothstep(.77,1.,abs(a));
    start=axis*r*(a*halfLen)+dir*(.085*r);
    h*=.64+.36*cos(1.97*a);
    h*=.91+.14*sin(phi*6.+1.7*sign0);
    reach*=.86+.14*cos(3.*a);
  }else if(kind==4.){
    // Square seal corners eject taller plumes.
    float w=1./max(abs(sin(phi)),abs(cos(phi)));
    start*=3.35*w;
    reach*=w*.75;
    h*=.68+.42*smoothstep(1.1,1.42,w);
  }else if(kind==8.){
    float petal=pow(.5+.5*cos(8.*phi),.65);
    h*=.34+.76*petal;
    reach*=.74+.33*petal;
    start*=4.;
    float spin=.22*(1.-petal);
    dir=cos(spin)*dir+sin(spin)*vec2(-dir.y,dir.x);
  }else if(kind==10.){
    // The five-finger palm pushes a fan away from the wrist, in contrast
    // to the narrow, vertical jet at each of the earlier fingertips.
    float fan=smoothstep(.24,.52,-sin(phi));
    float tip=fan*pow(.5+.5*cos(phi*12.),1.43);
    start*=3.+.96*fan;
    h*=.55+.68*tip;
    reach*=1.05+.14*tip;
  }else if(kind==9.){
    start*=2.06;
    h*=.81+.28*pow(.5+.5*cos(phi*9.+load.z),2.);
    reach*=.93+.085*cos(phi*6.);
  }else if(kind==5.){
    start*=.63;
    reach*=jet?.35:.77;
    h*=jet?1.14:.46;
  }else if(kind==1. || kind==0.){
    float col=floor(7.*u);
    start+=axis*r*(col-3.)*.231+normal*r*(hash(19.*col)-.5)*.51;
    lag=hash(13.6*col)*.16;
    reach*=jet?.22:.59;
    h*=.47+.51*hash(9.4*col);
  }else if(kind==6.||kind==7.){
    dir+=axis*.32;
    h*=.8+.31*sin(phi*3.);
  }
  if(kind>=8.){
    // Clear the foreground while the far side silhouettes the contact.
    float nearSide=smoothstep(.18,.9,dot(dir,normal));
    h*=1.-nearSide*(kind==8.?.76:.44);
    if(jet&&kind!=8.)reach*=.68+.24*cos(phi*7.+load.z);
  }
  h*=.91+.19*noise+.09*noise2;
  return Crest(start,dir,h*fade,reach,lag,fade);
}
`,ql=$2+`
varying vec3 tint;
varying vec3 st;
varying vec3 world;
varying vec2 veil;
void main(){
 int i=gl_InstanceID/COUNT;
 int n=gl_InstanceID-COUNT*i;
 float k=float(n);
 vec4 hit=source[i], load=surgeForce[i];
 float kind=bearing[i].z;
 float seed=k+load.z;
 bool split=kind==2.||kind==3.;
 bool ritual=kind>=8.;
 float side=mod(k,2.)<.5?1.:-1.;
 float v=uv.y, u=uv.x;
 float h1=hash(seed+2.), h2=hash(seed+5.), h3=hash(seed+41.);
 #ifdef JETS
   u=(k+.74*h1)/float(COUNT);
   float span=(.001+.006*h2)*(ritual?1.68:1.);
   u+=(uv.x-.5)*span*(split?2.9:1.)*(1.16-.85*v);
 #else
   if(!split&&!ritual&&n>0){gl_Position=vec4(2.,2.,2.,1.);return;}
 #endif
 float phi=u*tau;
 float n1=sin(13.*phi+.53*load.z)+.6*sin(phi*29.+side*18.);
 float n2=sin(phi*37.+12.*n1)+sin(phi*73.+side*7.);
 if(ritual){
   n1=.78*sin(7.*phi+.53*load.z)+.21*sin(15.*phi+side*18.);
   n2=.59*sin(21.*phi+1.7*n1)+.33*sin(32.*phi+side*7.);
 }
 Crest c=crest(i,u,side,n1,n2,
 #ifdef JETS
 true
 #else
 false
 #endif
 );
 float t=hit.z-c.lag;
 float lifetime=bearing[i].w;
 #ifdef JETS
   t-=.093*h3;
   lifetime*=.69+.44*h2;
   c.h*=.51+.57*h1;
   c.reach*=.86+.34*h3;
   if(ritual){
     // Coherent jets accelerate upwards at contact. The lower fan reaches
     // farther than the spikes and breaks up later into spray.
     lifetime*=.76+.26*h3;
     c.h*=1.13+.32*h2;
     c.reach*=.73+.57*h3;
   }
 #else
   if(ritual){
     // Reuse the second sheet of a split wave for a torn inner crown.
     // The pressure front underneath it runs out over the ocean.
     if(n==1){
       lifetime*=.59;
       c.h*=.97;
       c.reach*=kind==8.?.86:kind==10.?.67:.42;
     }else{
       c.h=kind==8.?c.h*.43:mix(c.h,load.x,.62)*(kind==10.?.52:.39);
     }
   }else{
     lifetime*=.81;
     c.h*=.72;
   }
 #endif
 // Fade adjacent vertices in place so a travelling front cannot stretch across the screen.
 float age=clamp(t/lifetime,0.,1.);
 float flight=4.*age*(1.-age);
 float high=c.h*flight;
 float advance=c.reach*(1.61*age)/(1.+.78*age);
 float tilt=h2*.34+.09;
 float chop=sin(phi*6.+2.34*age+side*3.1)+.41*sin(19.*phi+v*2.72+.39*age);
 float trail=.018*hit.w*v*sin(phi*23.+4.*age+v*6.);
 vec2 base=hit.xy+c.start;
 float curl=sin(3.14159*v)*sin(3.14159*age);
 float sweep=v*(.742+.43*age)+.17*curl;
 float height=high*v;
 float width=(.32+.5*v)*advance;
 #ifdef JETS
   width=advance*(.69+.52*sweep+tilt*(v-.5))+.019*chop*hit.w;
   height+=.11*high*curl;
   height*=.73+.21*sin(phi*7.+load.z);
 #else
   width=advance*(.64+.42*v-.14*curl)+.044*chop*hit.w*sin(age*3.14159);
   width+=high*.057*n1*sin(v*4.5);
   height+=.045*high*v*n2;
   if(ritual){
     // The lip turns outwards and falls ahead of the wall.
     float lip=smoothstep(.64,1.,v);
     float turn=smoothstep(.13,.54,age);
     width=c.reach*(1.68*age)/(1.+.77*age)*(.80+.24*v-.19*curl);
     width+=high*(.046*n1*v+.23*lip*turn+.026*chop);
     height=high*(v+.15*curl-.34*turn*lip*lip+.033*v*n2);
   }
 #endif
 vec2 p=base+c.outDir*width+trail*vec2(-c.outDir.y,c.outDir.x);
 float damp=wet(p)*wet(base);
 world=vec3(p.x,(height-(1.-v)*min(4.,.1*hit.w))*damp,p.y);
 st=vec3(phi*1.9+side*2.,v,age);
 tint=kind==8.?vec3(.016,.334,.39):kind==5.?vec3(.051,.198,.39):vec3(.015,.218,.235);
 float close=smoothstep(.06,.39,length(cameraPosition-world)/max(1.,hit.w));
 close*=smoothstep(.0,.1,v);
 veil=vec2(damp*c.edge*smoothstep(.0,ritual?.028:.06,age)*(1.-smoothstep(.55,.975,age))*close,load.z);
 if(ritual)veil.x*=1.-smoothstep(.78,1.,v);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,Ll=`
uniform sampler2D detailMap;
uniform float clockT;
varying vec3 tint;
varying vec3 st;
varying vec3 world;
varying vec2 veil;
void main(){
 float v=st.y,age=st.z;
 vec2 p=vec2(st.x+.003*veil.y,v*.63-.41*age);
 vec4 a=texture2D(detailMap,p*vec2(.13,.74));
 vec4 b=texture2D(detailMap,vec2(p.x*.57,p.y*1.5)+a.rg*.091);
 vec4 c=texture2D(detailMap,world.xy*.31+world.zy*.16+clockT*.08);
 float f=.53*a.b+.32*b.b+.15*c.b;
 float broken=.64+1.09*(f-.5)+.28*c.b-.34*b.a;
 float web=smoothstep(.0,.29,broken-v+.26);
 float comb=smoothstep(.03,.65,.52*(a.b+c.b)+.38*b.b-.43*b.a);
 vec3 N=normalize(cross(dFdx(world),dFdy(world)));
 vec3 V=normalize(cameraPosition-world);
 float grazing=1.-abs(dot(N,V));
 float backlit=.5+.5*dot(N,normalize(vec3(.41,.73,-.45)));
 float froth=smoothstep(.51,1.05,v*.54+f*.78+.08*grazing-.33*a.a+.14*age);
 vec3 white=mix(vec3(.19,.43,.57),vec3(1.12,1.45,1.51),f*.76+.32*backlit);
 vec3 color=mix(tint*(.18+1.63*f)+vec3(.024,.128,.163)*grazing,white,froth);
 color+=vec3(.06,.14,.16)*smoothstep(.42,.71,f);
 float alpha=veil.x*(.77+.23*grazing)*web;
 #ifdef JETS
  alpha*=.68*smoothstep(.17,.48,v)*smoothstep(.28,.62,f-.22*b.a)*comb;
  color=mix(color,white,.36+.38*v);
 #else
  alpha*=.87*smoothstep(.16,.49,f+.17*(1.-v));
  color+=vec3(.11,.14,.17)*comb*pow(max(0.,1.-b.a),5.)*(.53+.47*c.b);
 #endif
 if(alpha<.012)discard;
 gl_FragColor=vec4(color,alpha);
}
`,yd=$2+`
varying vec4 seed;
varying vec2 local;
void main(){
 int i=gl_InstanceID/COUNT;
 float id=float(gl_InstanceID-i*COUNT);
 float s=id+surgeForce[i].z;
 vec4 hit=source[i];
 float kind=bearing[i].z;
 float a=hash(s),b=hash(s+3.1),f=hash(s+.764),d=hash(s+11.);
 float side=mod(id,2.)<.5?1.:-1.;
 bool cloud=mod(id,3.)<.5;
 float theta=(id+f)/float(COUNT);
 float ang=theta*tau;
 Crest c=crest(i,theta,side,sin(13.*ang+.53*surgeForce[i].z),2.*d-1.,mod(id,3.)>.5);
 float time=hit.z-c.lag-.093*f;
 float life=bearing[i].w*(.58+.69*d);
 float age=time/life;
 if(age<=0.||age>=1.||c.edge<.022){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 start=hit.xy+c.start;
 float outward=age*(1.93-.81*age)*c.reach*(.78+.49*b);
 vec2 p=start+c.outDir*outward+vec2(-c.outDir.y,c.outDir.x)*age*c.reach*(a-.5)*.239;
 float fade=wet(start)*wet(p)*c.edge*smoothstep(.0,.09,age)*(1.-smoothstep(.64,1.,age));
 float scale=hit.w*(cloud?.011+.024*f:.00077+.0023*f*f);
 if(kind>=8.)scale*=cloud?1.41:1.53;
 float y=c.h*(.28+.79*a)*4.*age*(1.-age);
 vec4 v=viewMatrix*vec4(p.x,y,p.y,1.);
 local=position.xy*2.;
 // Align spray to the projected tangent of its ballistic arc. Tumble
 // the mist around the same direction, avoiding circular puffs.
 vec2 horiz=c.outDir*(1.93-1.62*age)*c.reach*(.78+.49*b);
 vec2 vel=mat3(viewMatrix)[0].xy*horiz.x+mat3(viewMatrix)[2].xy*horiz.y+
       mat3(viewMatrix)[1].xy*(c.h*(.28+.79*a)*4.*(1.-2.*age));
 float speed=length(vel)/hit.w;
 vec2 unitDir=vel/max(.0001,length(vel));
 vec2 across=vec2(-unitDir.y,unitDir.x);
 float tail=cloud ? 2.39+1.7*f : .67+min(3.3,speed);
 v.xy+=(across*local.x*.76 +unitDir*(local.y*tail-(cloud?.47:0.)))*scale*(cloud?.57+.53*age:1.);
 seed=vec4(age,cloud?1.:0.,f,fade*smoothstep(.03,.31,-v.z/hit.w));
 gl_Position=projectionMatrix*v;
}
`,wd=`
uniform sampler2D detailMap;
varying vec4 seed;
varying vec2 local;
void main(){
 float r=dot(local,local);
 if(r>1.)discard;
 float a=seed.x;
 float opacity=(1.-smoothstep(.0,1.,r))*seed.w;
 vec3 color=vec3(1.28,1.57,1.69);
 if(seed.y>.5){
   vec2 q=local*.19+vec2(3.47*seed.z,seed.z-.25*a);
   vec4 n=texture2D(detailMap,q);
   vec4 m=texture2D(detailMap,2.7*q+n.rg*.11);
   float f=.61*n.b+.39*m.b;
   opacity*=.65*smoothstep(.29,.65,f)*(1.-.89*m.a)*smoothstep(.07,.68,n.b+.33*m.b-.52*n.a);
   opacity*=1.-smoothstep(.27,.88,r-.76*(m.b-.5));
   color=mix(vec3(.32,.59,.65),vec3(1.42,1.57,1.59),f);
 } else opacity*=.87;
 gl_FragColor=vec4(color,opacity);
}
`;function bd(e,t,o){const s=[],a=()=>Array.from({length:ua},()=>new Te),n={surgeCount:{value:0},surgeFocus:{value:new pe},source:{value:a()},bearing:{value:a()},surgeForce:{value:a()}},r={...n,detailMap:{value:t},clockT:{value:0},floorTex:{value:o.tex},anchor:{value:o.origin}},c=[];function i(f,m,h,g,x,v,y=!1){const k=new ha(1,1,m,h),w=new O0;w.setAttribute("position",k.attributes.position),w.setAttribute("uv",k.attributes.uv),w.index=k.index,w.instanceCount=0;const z=new Kt({uniforms:r,vertexShader:x,fragmentShader:v,defines:y?{COUNT:g,JETS:1}:{COUNT:g},transparent:!0,depthWrite:!1,side:Ee,forceSinglePass:!0}),C=new lt(w,z);C.frustumCulled=!1,C.renderOrder=12+c.length,C.name=f,e.add(C),c.push({g:w,count:g})}i("潮 · 水幕",192,12,2,ql,Ll),i("潮 · 浪舌",2,9,72,ql,Ll,!0),i("潮 · 浪沫",1,1,2870,yd,wd);let l=0;function p(f,m,h,g,x,v,y){if(o.depth(f.x,f.z)<-.2)return!1;for(const k of vd(f,m,h,g,x,v))if(!(o.depth(k.x,k.z)<-.2)){if(k.time=y+k.delay,k.seed=++l%127,s.length===ua){const w=C=>C.priority*Math.exp(-1.42*(y-C.time)/C.life);let z=0;for(let C=1;C<ua;C++)w(s[C])<w(s[z])&&(z=C);if(w(s[z])>k.priority*1.21)continue;s.splice(z,1)}s.push(k)}return!0}function d(f){r.clockT.value=f;for(let g=s.length-1;g>=0;g--){const x=s[g];f-x.time>2.14*x.life&&s.splice(g,1)}n.surgeCount.value=s.length;const m=n.surgeFocus.value.set(0,0,0);let h=0;for(let g=0;g<s.length;g++){const x=s[g];if(n.source.value[g].set(x.x,x.z,f-x.time,x.r),n.bearing.value[g].set(x.ux,x.uz,x.form,x.life),n.surgeForce.value[g].set(x.height,x.spread,x.seed,x.strength),x.form>=8){const v=f-x.time+x.delay,y=rt.smoothstep(v,0,.19)*(1-rt.smoothstep(v/x.life,1.43,2.1)),k=y*Math.exp(-2*v);m.x+=k*x.x,m.y+=k*x.z,m.z=Math.max(m.z,y),h+=k}}h&&(m.x/=h,m.y/=h);for(const{g,count:x}of c)g.instanceCount=s.length*x}function u(){s.length=0,d(0)}return{uniforms:n,strike:p,tick:d,clear:u,stats:()=>s.map(f=>({kind:f.kind,height:f.height,form:f.form,r:f.r,axis:[f.ux,f.uz]}))}}const ir=Nt.find(e=>e.name==="吞潮眼"),v0=Nt.find(e=>e.name==="醒海涡");function zd(e,t,o,s,a,n){const r=e<0?ir:v0;if(Math.abs(e-r.x)>=40||Math.abs(t-r.z)>=40)return 0;const c=Math.hypot(e-r.x,t-r.z);if(c>=40)return 0;const i=1-s(c/40);if(r===ir)return-15*i/(1+c*c/185);const l=p=>s((Math.hypot(e-p.x,t-p.z)+1.5*Math.max(0,p.y-1.25))/16);return(6+Math.sin(o*1.46))*i/(1+c*c/95)*l(a)*l(n)}const kd=`
 if(eye.z!=0.){
   float r=length(p-eye.xy);
   if(r<40.){
     float h=1.-smoothstep(0.,40.,r);
     if(eye.z<0.) y-=15.*h/(1.+r*r/185.);
     else{
       float pilot=length(p-rider.xz)+1.5*max(0.,rider.y-1.25);
       float lens=length(offset)+1.5*max(0.,cameraPosition.y-1.25);
       y+=(6.+sin(1.46*clockT))*h/(1.+r*r/95.)*smoothstep(0.,16.,pilot)*smoothstep(0.,16.,lens);
     }
   }
 }
`,Md=`
 if(eye.z!=0.){
   vec2 q=p-eye.xy;
   float r=length(q);
   if(r<59.){
     float phase=eye.z*clockT;
     float spin=.17*phase+1.4*log(1.+.14*r);
     vec2 drift=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q;
     float lod=clamp(log2(max(.1,dist*.028)),0.,6.);
     vec4 eddy=textureLod(ripple,drift*.012+clockT*vec2(.007,-.003),lod);
     vec4 flakes=textureLod(ripple,.038*drift+.06*(eddy.xy-.5),lod+.9);
     float weight=(1.-smoothstep(34.,58.,r+7.*(eddy.b-.5)))*smoothstep(.25,4.,vSea.x);
     float polar=atan(q.y,q.x+.0001);
     float turn=polar+4.35*log(1.+.075*r)-.43*phase;
     float shear=2.4*(eddy.b-.5)+.56*(flakes.b-.5);
     float arm=sin(3.*turn+shear+.66*sin(2.*polar-.36*phase));
     float streak=sin(7.*turn-polar+.38*phase+1.67*shear);
     float ridge=.5+.34*arm+.16*streak;
     float foam=smoothstep(.54,.96,ridge+1.74*(flakes.b-.5)+.87*(eddy.b-.5));
     foam*=.74+.26*(1.-smoothstep(.07,.56,flakes.a));
     float hole=smoothstep(6.,24.,r+3.3*(eddy.b-.5)+1.6*arm);
     vec3 milk=vec3(1.16,1.46,1.5)*(.6+.97*flakes.b);
     vec3 tint=vec3(.001,.25,.295)*(.41+.88*ridge+.5*eddy.b);
     if(eye.z<0.){
       tint=mix(vec3(.0,.006,.023),tint,hole);
       tint+=vec3(.008,.32,.38)*ridge*hole;
       foam*=smoothstep(8.,21.,r);
     }else{
       tint+=vec3(.025,.46,.42)*(.64+.23*sin(1.46*clockT)+ridge)*(1.-smoothstep(5.,42.,r));
       foam+=.82*(1.-smoothstep(2.,16.,r));
     }
     col=mix(col,mix(tint,milk,min(1.,foam)),weight*(.95-.2*rim));
   }
 }
`;function Sd(e,t,o,s){const a=new He,n=1480;let r=596;const c=Float32Array.from({length:n*3},()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296);a.setAttribute("position",new Zt(c,3));const i=new Kt({uniforms:{clockT:o,ripple:t},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
    uniform float clockT;
    varying vec4 plume;
    void main(){
      float mist=step(.68,position.z);
      float age=fract(position.x+clockT*(.19+.09*position.y));
      float seed=position.y;
      float branch=floor(seed*3.);
      float angle=branch*2.094+.86*fract(3.*seed)+.56*clockT+age*4.25;
      float height=mix(24.+13.*seed,33.+14.*seed,mist);
      float y=mix(4.*age*(1.-age),age,mist)*height;
      float radius=mix(2.+age*(10.+21.*position.z),6.+age*(5.+11.*seed),mist);
      vec3 p=vec3(radius*cos(angle),y, radius*sin(angle));
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      float size=mix(.24+.78*position.z,5.+10.*age,mist);
      gl_PointSize=clamp(700.*size/max(.5,-v.z),1.,125.);
      plume=vec4(age,mist,seed,1.-smoothstep(485.,870.,-v.z));
    }`,fragmentShader:`
    uniform sampler2D ripple;
    varying vec4 plume;
    void main(){
      vec2 uv=gl_PointCoord-.5;
      float d=dot(uv,uv);
      float cloud=texture2D(ripple,.36*uv+plume.z+plume.x*.08).b;
      float fade=sin(3.14159*plume.x);
      float alpha=(1.-smoothstep(.0,.245,d))*fade*plume.w;
      alpha*=mix(.93,.095*smoothstep(.31,.65,cloud),plume.y);
      vec3 color=mix(vec3(.036,.92,1.36),vec3(1.35,1.95,2.),cloud);
      gl_FragColor=vec4(color,alpha);
    }`}),l=new hr(a,i);return l.position.set(v0.x,0,v0.z),l.name="醒海涡 · 青雾",l.frustumCulled=!1,l.visible=!1,e.add(l),p=>{const d=p.x<0?ir:v0,u=Math.hypot(p.x-d.x,p.z-d.z)<1100;s.value.set(d.x,d.z,u?d===ir?-1:1:0),l.visible=u&&d===v0}}const da=74,T2=8.6,P2=.178,j2=35,cc=e=>Math.exp(-e*e);function Ad(e,t,o,s,a,n,r,c,i){if(!i||t<=42||t>=496||Math.abs(e)>=178||s<=4||n.y>=155)return 0;const l=Math.hypot(n.x-e,n.z-t),p=i*r((t-42)/74)*r((496-t)/105)*r((178-Math.abs(e))/66)*r((s-4)/8)*r((204-l)/114)*r((155-n.y)/75)*c(e,t,a,7,22)*c(e,t,n,4,18);if(!p)return 0;const d=t*.066+o*1.35,u=e-j2+P2*(t-335)+T2*o+2.2*Math.sin(d)+.46*Math.sin(.195*t+o*2.3),f=u-da*Math.round(u/da),m=.81+.19*Math.sin(d+1.1),h=p*r((m-.55)/.42)*r((85-l)/49)*cc(f/4.1);return p*m*(6.8*cc(f/(f<0?7:12))-1.24*cc((f+9)/8))-1.13*h*h}const D2=`
uniform float bayStorm;
float bayAxis(float z){
  return ${j2}.-${P2}*(z-335.)-${T2}*clockT-2.2*sin(z*.066+clockT*1.35)-.46*sin(.195*z+clockT*2.3);
}
vec3 bayGain(vec2 p,float depth){
  float pilot=length(p-rider.xz)+max(0.,rider.y-1.25)*1.3;
  float range=length(p-cameraPosition.xz);
  float lens=range+max(0.,cameraPosition.y-1.25)*1.3;
  float reach=bayStorm*smoothstep(42.,116.,p.y)*(1.-smoothstep(391.,496.,p.y))*(1.-smoothstep(112.,178.,abs(p.x)))
             *smoothstep(4.,12.,depth)*(1.-smoothstep(90.,204.,range))*(1.-smoothstep(80.,155.,cameraPosition.y))
             *smoothstep(7.,22.,pilot)*smoothstep(4.,18.,lens);
  float swell=.81+.19*sin(p.y*.066+clockT*1.35+1.1);
  float peel=smoothstep(.55,.97,swell)*(1.-smoothstep(36.,85.,range));
  return vec3(reach,swell,reach*peel);
}
`,Cd=`
 bay=vec3(0.);
 if(bayStorm>0. && cameraPosition.y<155. && p.y>42. && p.y<496. && abs(p.x)<178. && dep>4. && length(offset)<204.
     && cutState.x<=0. && cutGust.x<=0.){
   vec3 gain=bayGain(p,dep);
   float phase=p.x-bayAxis(p.y);
   float d=phase-${da}.*floor(.5+phase/${da}.);
   float rise=bank(d/(d<0.?7.:12.));
   float trough=bank((d+9.)/8.);
   // Vary the horizontal push along the crest. Only the steepest sections
   // fold forward. Shorten it before the radial mesh becomes coarse.
   float curl=gain.z*bank(d/4.1);
   offset.x-=7.6*curl;
   y+=gain.x*gain.y*(6.8*rise-1.24*trough);
   y-=1.13*curl*curl;
   bay=vec3(gain.x*rise,gain.x*trough,curl);
 }
`,$d=`
 if(bay.x+bay.y>.001){
   // Project down the face, so foam stretches around the rolling edge
   // instead of swimming horizontally through it.
   vec2 face=vec2(p.y*.056,(wp.y+.38*p.x)*.094+clockT*.17);
   vec4 streak=texture2D(ripple,face+.042*(b.rg-.5));
   float flecks=.62*streak.b+.38*c.b;
   float glass=smoothstep(.48,1.,bay.x+.37*(flecks-.5));
   float backlight=.49+.51*direct*pow(sun,3.);
   vec3 body=mix(vec3(.001,.023,.063),vec3(.002,.26,.269)*(.71+backlight),glass);
   body+=vec3(.015,.23,.26)*glass*(streak.b-.42);
   float tint=clamp(1.84*bay.x+.57*bay.y,0.,1.)*(1.-.72*rim);
   col=mix(col,body,.87*tint);
   float foam=smoothstep(.59,.97,.41*bay.x+.55*bay.z+1.71*(flecks-.5)-.17*streak.a);
   vec3 salt=mix(vec3(.32,.58,.62),vec3(1.45,1.64,1.65),streak.b);
   col=mix(col,salt,foam*tint);
 }
`;function Td(e,t){const o=new He,s=3*480,a=new Float32Array(3*s);for(let c=0;c<s;c++)a[3*c]=c%3-1,a[3*c+1]=c*.754877666%1,a[3*c+2]=c*.618033989%1;o.setAttribute("position",new Zt(a,3));const n=new Kt({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      uniform float clockT;
      uniform vec3 rider;
      uniform sampler2D floorTex;
      uniform vec2 cityPixel;
      varying vec3 plume;
      ${D2}
      void main(){
        float seed=position.z;
        float age=fract(seed+clockT*(1.2+.43*fract(72.6*seed)));
        float z=170.*fract(position.y-cameraPosition.z/170.)-85.+cameraPosition.z;
        float axis=bayAxis(z)+${da}.*position.x;
        float x=cameraPosition.x+${3*da}.*(fract((axis-cameraPosition.x)/${3*da}.+.5)-.5);
        vec2 p=vec2(x,z);
        vec3 gain=bayGain(p,16.-20.*texture2D(floorTex,p/1280.).r);
        float strength=gain.z*smoothstep(.43,.98,gain.x);
        if(strength<.01){gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
        float wind=fract(91.7*seed);
        float y=gain.x*gain.y*6.24-.8*gain.z+age*(2.3+2.6*wind-3.3*age);
        p+=vec2(-6.8*gain.z+age*(1.+4.*wind),age*(wind-1.6));
        vec4 v=modelViewMatrix*vec4(p.x,y,p.y,1.);
        gl_Position=projectionMatrix*v;
        float size=(1.34+age*2.3)*(.77+.51*wind);
        gl_PointSize=clamp(size*.83/max(.0003,cityPixel.y)/max(.8,-v.z),1.,99.);
        plume=vec3(seed,age,strength);
      }`,fragmentShader:`
      uniform sampler2D ripple;
      uniform vec4 cycle;
      varying vec3 plume;
      void main(){
        vec2 q=gl_PointCoord-.5;
        q.x=(q.x+q.y*.45)*1.31;
        vec4 fluff=texture2D(ripple,q*vec2(.29,.086)+plume.x+.031*plume.y);
        float fade=sin(3.14159*plume.y)*(1.-plume.y);
        float alpha=(1.-smoothstep(.0,.25,dot(q,q)))*fade*plume.z*smoothstep(.3,.69,fluff.b);
        vec3 tint=mix(vec3(.35,.57,.71),vec3(1.38,1.47,1.42),cycle.x);
        gl_FragColor=vec4(tint,.32*alpha);
      }`}),r=new hr(o,n);return r.name="裂潮湾 · 浪尖飞沫",r.frustumCulled=r.visible=!1,e.add(r),r}const{sin:T0,cos:Pd,exp:Dc,abs:ei,max:_c,min:jd,round:Nl}=Math;function Vl(e){const t=new ha(2,2,e,e),o=t.attributes.position,s=a=>Math.sign(a)*(20*ei(a)+85*a**2+155*a**4+1170*a**8+3900*a**28);for(let a=0;a<o.count;a++)o.setXYZ(a,s(o.getX(a)),1,s(o.getY(a)));return t.deleteAttribute("normal"),t.deleteAttribute("uv"),t}const Io=256,Ms=57,en=16;function Dd(e){const t=new Uint8Array(Io*Ms),o=new xo(t,Io,Ms,lr);o.magFilter=o.minFilter=vo;const s={value:0};let a=NaN;function n(i,l,p){const d=Nl(l/512)*512-Io/2*en;if(!(d===a&&!p)){a=s.value=d;for(let u=0;u<Io;u++){const f=a+u*en;if(f<-en||f>i.length+en)continue;const m=i.x+f*i.dx,h=i.z+f*i.dz;for(let g=0;g<Ms;g++){const x=(g-(Ms-1)/2)*en,v=(e==null?void 0:e(m-x*i.dz,h+x*i.dx))??-21;t[u+g*Io]=Nl(255*We(0,7,-v))}}o.needsUpdate=!0}}function r(i,l){const p=(i-a)/en,d=l/en+(Ms-1)/2;if(p<0||p>=Io-1||d<0||d>=Ms-1)return 0;const u=Math.floor(p),f=Math.floor(d),m=p-u,h=d-f,g=u+f*Io;return((1-h)*((1-m)*t[g]+m*t[g+1])+h*((1-m)*t[g+Io]+m*t[g+Io+1]))/255}function c(i,l){return r(i,l)*r(i,0)*(1-We(1560,1740,ei(i-a-en*Io/2)))}return{update:n,wind:c,tex:o,offset:s}}const P0=e=>Dc(-e*e),Rl=(e,t,o)=>We(1,20,Math.hypot(o.x-e,o.z-t)+_c(0,o.y-1.25)*.19);function _d(e,t,o,s,a){const n=e.x*We(4,65,t)*(1-We(e.y-94,e.y,t))*We(1,13,s)*a,r=T0(t*.088+Math.sign(o))+.48*T0(t*.23+Math.sign(o)*2),c=e.w+(3+4*e.z)*r,i=P0((ei(o)-c)/(11+6*e.z));return n*((7+e.z*(18+6*r))*i-11*(1-e.z)*P0(o/24))}function Fd(e,t,o,s,a,n,r,c){const i=pa(e,t,o);if(i<=0||i>=e.front&&(!c.x||i>=c.y))return 0;const l=W0(e,t,o),p=ei(l);if(p>480)return 0;const d=Rl(t,o,a)*Rl(t,o,n),u=c.x?_d(c,i,l,s,d*(e.age>0?r(i,l):1)):0,f=e.age-El(i);if(f<=0)return u;const m=We(0,.38,f)*(1-We(45,Uc,e.age))*We(0,24,i)*We(0,48,e.length-i),h=4+41*We(0,90,i)+1.2*T0(i*.066+Math.sign(l)),g=1-We(.6*h,1.08*h,p),x=u-103*m*g,v=r(i,l)*We(0,4,s)*d;if(!v)return x;const y=i*.094+Math.sign(l)*3.2,k=T0(y+f*1.3)+.46*T0(3.21*y-f*2.73),w=h+6+27*f+16*(1-Dc(-f*1.6))+3.3*k,z=(p-w)/(13+2.9*f),C=P0(z*(z>0?1.5:.79)),M=P0((z+1.84)*1.52),A=(58+7*k+4*Pd(y*.37+f))*(1-We(.75,11,f)),b=P0((p-h-4-1.6*k)/8);return x+m*v*We(0,65,i)*((C+.19*M)*A+b*(6+2*k+10*Dc(-.53*f)))}const a1=`
uniform vec4 cutAxis;
uniform vec4 cutState;
uniform vec4 cutGust; // pressure, projected length, release, distance of moving lip
varying vec2 gustFlow;
varying vec4 cutFlow;
`,_2=`
uniform sampler2D cutCoast;
uniform float cutStart;
float cutWet(float u,float v){
 vec2 st=vec2((u-cutStart)/${en}.+.5,v/${en}.+${Ms/2})/vec2(${Io}.,${Ms}.);
 return texture2D(cutCoast,st).r;
}
float cutWave(float x){return exp(-x*x);}
float gustChop(float u,float s){return sin(u*.088+s)+.48*sin(u*.23+s*2.);}
float gustLip(float chop){return cutGust.w+(3.+4.*cutGust.z)*chop;}
float gustLift(float chop){return 7.+cutGust.z*(18.+6.*chop);}
float gustReach(float u){
 return cutGust.x*smoothstep(4.,65.,u)*(1.-smoothstep(cutGust.y-94.,cutGust.y,u));
}
float cutPower(float u,float t){
 return smoothstep(0.,.38,t)*(1.-smoothstep(45.,${Uc}.,cutState.x))
       *smoothstep(0.,24.,u)*smoothstep(0.,48.,cutState.z-u);
}
float cutChop(float phase,float t) {
 return sin(phase+t*1.3)+.46*sin(3.21*phase-t*2.73);
}
float cutFront(float w,float t,float chop){
 return w+6.+27.*t+16.*(1.-exp(-t*1.6))+3.3*chop;
}
float cutBreaker(float phase,float t,float chop){
 return (58.+7.*chop+4.*cos(phase*.37+t))*(1.-smoothstep(.75,11.,t));
}
float cutClear(vec2 p,vec3 viewer) {
 return smoothstep(1.,20.,length(p-viewer.xz)+max(0.,viewer.y-1.25)*.19);
}
float cutWind(float u,float v) {
 return cutWet(u,v)*cutWet(u,0.)*smoothstep(0.,65.,u)
       *(1.-smoothstep(1560.,1740.,abs(u-cutStart-${en*Io/2}.)));
}
`,Ud=`
 cutFlow=vec4(0.);
 gustFlow=vec2(0.);
 if(cutState.x>0. || cutGust.x>0.){
   vec2 q=p-cutAxis.xy;
   vec2 across=vec2(-cutAxis.w,cutAxis.z);
   float u=dot(q,cutAxis.zw), v=dot(q,across), d=abs(v);
   if(cutGust.x>0. && u>4. && u<cutGust.y && d<cutGust.w+62.){
     float power=gustReach(u)*smoothstep(1.,13.,dep)*cutClear(p,cameraPosition)*cutClear(p,rider);
     if(cutState.x>0.)power*=cutWet(u,v)*cutWet(u,0.);
     float chop=gustChop(u,sign(v));
     float ridge=power*cutWave((d-gustLip(chop))/(11.+6.*cutGust.z));
     float shade=power*(1.-cutGust.z);
     y+=gustLift(chop)*ridge-11.*shade*cutWave(v/24.);
     foam+=.74*ridge;
     gustFlow=vec2(shade*(1.-smoothstep(9.,36.,abs(v-26.*(1.-cutGust.x)))),ridge);
   }
   if(u>0. && u<cutState.y && d<480.){
     float t=cutState.x-sqrt(u/1800.);
     // Close the rendered trench into sea mist before the local disc ends.
     // The world-space cut continues as the camera follows the channel.
     float power=cutPower(u,t)*(1.-smoothstep(2650.,3880.,length(offset)));
     float w=4.+41.*smoothstep(0.,90.,u)+1.2*sin(u*.066+sign(v));
     float sink=1.-smoothstep(.60*w,1.08*w,d);
     float wind=cutWind(u,v)*smoothstep(0.,4.,dep)*cutClear(p,cameraPosition)*cutClear(p,rider);
     float phase=u*.094+sign(v)*3.2;
     float chop=cutChop(phase,t);
     float r=(d-cutFront(w,t,chop))/(13.+2.9*t);
     float peak=cutWave(r*(r>0.?1.5:.79));
     float train=cutWave((r+1.84)*1.52);
     float crest=cutBreaker(phase,t,chop);
     float lip=cutWave((d-w-4.-1.6*chop)/8.);
     float lift=(peak+.19*train)*crest+lip*(6.+2.*chop+10.*exp(-.53*t));
     y+=power*(wind*lift-103.*sink);
     float high=wind*(1.-smoothstep(.75,11.,t));
     cutFlow=power*vec4(sink,wind*lip,high*peak,1.);
     abyss+=power*sink;
     foam+=.48*cutFlow.y+.74*cutFlow.z+.50*power*high*train;
   }
 }
`,Id=`
 if(cutGust.x>0.){
   float foam=gustFlow.y*smoothstep(.26,.82,a.b+.23*b.b+.18*gustFlow.y);
   col*=1.-.94*gustFlow.x;
   col+=vec3(.23,.79,.97)*foam*(.97+1.8*cutGust.z);
 }
 if(cutState.x>0. && dot(cutFlow.xyz,vec3(1.))>.001){
   vec2 q=p-cutAxis.xy;
   float u=dot(q,cutAxis.zw), v=dot(q,vec2(-cutAxis.w,cutAxis.z));
   float wet=cutFlow.x/max(.001,cutFlow.w);
   float fall=wp.y+cutState.x*16.;
   // Advect threads of foam down the exposed faces. The large and small
   // layers move at different speeds so that the falls do not read as glass.
   vec2 face=vec2(u,fall);
   vec4 folds=texture2D(ripple,face*vec2(.009,.0028)+.23*sign(v));
   vec4 curtain=texture2D(ripple,face*vec2(.033,.0068)+.032*folds.rg);
   vec4 threads=texture2D(ripple,face*vec2(.119,.017)+.03*curtain.rg);
   float streak=.44*folds.b+.36*curtain.b+.20*threads.b;
   float foot=smoothstep(.68,.99,wet);
   float slope=smoothstep(.006,.19,wet)*(1.-foot);
   float froth=smoothstep(.46,.70,streak+.078*(1.-threads.a));
   vec3 tint=mix(vec3(.005,.16,.22),vec3(.0,.018,.047),wet);
   vec3 pour=mix(tint,vec3(.17,.79,.88),froth*(1.-.57*wet));
   pour+=vec3(.03,.32,.41)*pow(streak,2.)*(1.-.61*wet);
   col=mix(col,pour,.97*slope*cutFlow.w);
   col=mix(col,vec3(.001,.009,.022)+vec3(.0,.029,.056)*streak,foot*cutFlow.w);
   // Refracted green light inside the shoulders and golden highlights
   // along the lip. Keep highlights narrow enough to preserve the abyss.
   float steep=smoothstep(.02,.53,cutFlow.z);
   float gale=clamp(.68*streak+.32*a.b,0.,1.);
   vec3 body=mix(vec3(.001,.026,.08),vec3(.012,.36,.43),gale*steep);
   float white=smoothstep(.66,1.18,cutFlow.z+1.3*(gale-.48)+.17*(1.-curtain.a));
   vec3 caps=mix(vec3(.13,.56,.62),vec3(1.4,1.77,1.8),gale);
   col=mix(col,mix(body,caps,white),.89*smoothstep(.0,.19,cutFlow.z));
   float flash=cutState.w*exp(-abs(v)*.092)*cutFlow.x;
   col+=vec3(.62,.30,.08)*flash*(.16+.7*b.b);
   col+=vec3(.35,.16,.07)*cutState.w*(cutFlow.y+cutFlow.z)*streak;
 }
`;function qd(e,t,o){const s=new He;let a=71;const n=Float32Array.from({length:3*5400},()=>(a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296));s.setAttribute("position",new Zt(n,3));const r=new Kt({uniforms:{...t,detail:{value:o},rider:{value:new pe}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
${a1}
${_2}
uniform vec3 rider;
varying vec4 plume;
void main(){
 gl_PointSize=1.;
 gl_Position=vec4(2.,2.,2.,1.);
 float s=position.x>.5?1.:-1.;
 float pilot=dot(cameraPosition.xz-cutAxis.xy,cutAxis.zw);
 // Snap emission cells in world space so the spray does not drift with the rider.
 float u=max(0.,floor(pilot/32.)*32.-576.)+floor(position.y*36.)*32.+fract(position.z*173.)*32.;
 // Reuse spray ahead of the advancing chasm for the faster, shallower
 // pressure wave. The chasm takes over these cells as it reaches them.
 if(cutGust.z>0. && u<cutGust.y && position.z>.33){
   float chop=gustChop(u,s);
   float age=fract(position.z+cutState.x*(1.75+position.x));
   float v=s*(gustLip(chop)+6.*sin(81.*position.x)+age*16.);
   vec2 q=cutAxis.xy+u*cutAxis.zw+v*vec2(-cutAxis.w,cutAxis.z);
   float damp=gustReach(u)*cutWind(u,v)*cutClear(q,cameraPosition)*cutClear(q,rider);
   float alpha=damp*cutGust.z*4.*age*(1.-age);
   if(alpha>.005){
     float y=damp*gustLift(chop)+alpha*(6.+23.*position.z);
     vec4 view=viewMatrix*vec4(q.x,y,q.y,1.);
     float mist=step(.49,fract(position.z*17.));
     gl_PointSize=clamp((1.+14.*mist)*680./max(1.,-view.z),1.,84.);
     gl_Position=projectionMatrix*view;
     plume=vec4(alpha*smoothstep(6.,32.,-view.z),age,mist,position.x);
     return;
   }
 }
 if(u>=cutState.y)return;
 float t=cutState.x-sqrt(u/1800.);
 float power=cutPower(u,t);
 float w=4.+41.*smoothstep(0.,90.,u)+1.2*sin(u*.066+s);
 float phase=u*.094+s*3.2;
 float chop=cutChop(phase,t);
 float age=fract(position.z+t*(.64+.43*position.x));
 float launch=4.*age*(1.-age);
 float size=fract(position.x*7.31+position.z);
 float mist=step(.41,size);
 float swirl=sin(7.1*phase+2.*position.x);
 float crest=cutBreaker(phase,t,chop);
 bool lip=position.z<.37;
 float radius=lip?w+4.+1.6*chop:cutFront(w,t,chop);
 float v=s*(radius+5.*swirl+age*(lip?-9.:16.));
 float damp=power*cutWind(u,v);
 vec2 q=cutAxis.xy+u*cutAxis.zw+v*vec2(-cutAxis.w,cutAxis.z);
 float strength=damp*cutClear(q,cameraPosition)*cutClear(q,rider);
 if(strength<.015)return;
 float lift=lip?6.+2.*chop+10.*exp(-.53*t):crest;
 float height=strength*(lift*(.92+.11*swirl)+launch*(lip?6.:.33*lift)*(1.+size));
 if(lip)height-=30.*age*age;
 else if(crest<.1)return;
 vec4 view=viewMatrix*vec4(q.x,height,q.y,1.);
 float dist=length(view.xyz);
 float alpha=launch*strength*smoothstep(6.,32.,dist)*(1.-smoothstep(434.,571.,dist));
 if(!lip)alpha*=smoothstep(0.,22.,crest);
 if(alpha<.002)return;
 float width=mix(.18+size*1.32,(5.+12.*size)*(.7+age),mist)*(lip?.49:1.);
 gl_PointSize=clamp(width*680./max(1.,-view.z),1.,104.);
 gl_Position=projectionMatrix*view;
 plume=vec4(alpha,age,mist,position.x);
}`,fragmentShader:`
uniform sampler2D detail;
varying vec4 plume;
void main(){
 vec2 uv=gl_PointCoord-.5;
 float cloud=texture2D(detail,uv*.32+plume.w+plume.y*.13).b;
 float a=(1.-smoothstep(.0,.245,dot(uv,uv)))*plume.x;
 a*=mix(.77,.19*smoothstep(.29,.7,cloud),plume.z);
 gl_FragColor=vec4(mix(vec3(.29,.77,.91),vec3(1.67,1.84,1.86),cloud),a);
}`}),c=new hr(s,r);return c.frustumCulled=!1,c.renderOrder=16,c.name="开天门 · 海啸飞沫",c.visible=!1,e.add(c),c}function Ld(e,t,o,s,a){const n=Dd(a),r=new Te,c=new Te(0,0,0,0),i=new Te,l={cutAxis:{value:r},cutGust:{value:c},cutState:{value:i},cutCoast:{value:n.tex},cutStart:n.offset},p=qd(e,l,o);let d=null,u=0,f=!1,m,h;function g(v,y,k){if(p.visible=!1,i.x=0,c.setScalar(0),!v||v.age<=-.42||v.age>=Uc){d=null;return}if(v.age<.83){const M=We(-.42,-.046,v.age);c.set(M*(1-We(.19,.83,v.age))*(1-We(40,240,v.y)),104+422*We(-.38,-.01,v.age),We(.005,.2,v.age),22+18*M+117*_c(0,v.age))}if(v.age<=0&&!c.x){d=null;return}const w=!d||!u||r.x!==v.x||r.y!==v.z||r.z!==v.dx||r.w!==v.dz||v.front<u;d=v,r.set(v.x,v.z,v.dx,v.dz),i.set(v.age,v.front,v.length,v.light);const z=pa(v,t.position.x,t.position.z),C=ei(W0(v,t.position.x,t.position.z));if(w&&(u=0),v.front>u){const M=jd(v.front,z+1030);if(C<1030)for(let A=_c(u,z-1030);A<M;A+=96)s.refresh(v.x+v.dx*(A+48),v.z+v.dz*(A+48),105,!1);u=v.front,f=!0}return v.age>0&&n.update(v,z,w),p.visible=v.age>0&&C<780&&z>-580&&z<v.front+580,p.visible&&(p.material.uniforms.rider.value.copy(k),p.geometry.setDrawRange(0,y?5400:1900)),y?m??(m=Vl(236)):h??(h=Vl(148))}function x(){d=null,i.x=0,c.setScalar(0),p.visible=!1;const v=f;return f=!1,v}return{uniforms:l,update:g,reset:x,height:(v,y,k,w)=>d?Fd(d,v,y,k,w,t.position,n.wind,c):0}}const B0=Math.PI*2,Yn=[0,1.8,3.65,6.2,9.6,14,19,25,33,44,58,76,99,126,161,205,257,321,390],Fa=6,ca=e=>Math.max(0,Math.min(1,e)),$t=e=>ca(e)**2*(3-2*ca(e)),F2=[[.28,66,.218,2.87],[-.56,37.8,.159,.6],[1.42,21.82,.134,1.87],[.82,12.34,.111,4.76],[-.37,8.71,.079,5.77],[-1.28,5.428,.046,2.61],[.31,3.635,.034,.36],[.7,2.226,.021,2.75],[-.94,1.318,.012,1.47]].map(([e,t,o,s])=>{const a=B0/t;return{kx:Math.sin(e)*a,kz:-Math.cos(e)*a,h:o,p:s,w:Math.sqrt(9.81*a),l:t}}),U2=[[.18,138,2.27,2.62],[-.54,86,1.61,.88],[.46,53,1.05,4.09],[-.23,37,.75,2.17],[1.23,26,.47,5.92],[-.14,18,.29,1.31]].map(([e,t,o,s])=>{const a=B0/t;return{kx:Math.sin(e)*a,kz:-Math.cos(e)*a,h:o,p:s,w:Math.sqrt(9.81*a),l:t}});function Nd(e,t,o){const s=e+685,a=t+4030;if(Math.abs(a)>=1200||Math.abs(s)>=1200)return 0;const n=1-$t((Math.hypot(s,a)-845)/355);if(!n)return 0;let r=0;for(const{kx:c,kz:i,h:l,p,w:d}of U2){const u=Math.sin(s*c+a*i+p-o*d);r+=l*(u+.245*(u*u-.5))}return r*n}function lc(e,t,o,s,a){const n=Math.hypot(e-o.x,t-o.z)+Math.max(0,o.y-1.25)*1.3;return $t((n-s)/(a-s))}function Bl(e,t){const o=[],s=[];for(let n=0;n<=t;n++){const r=n/t,c=13*r+22*r*r+71*r**4+4800*r**17,i=13*r+26*r*r+645*r**4+230*r**8+3992*r**34;for(let l=0;l<e;l++){const p=l/e*B0;if(o.push(c*Math.sin(p),c?i/c:1,c*Math.cos(p)),n===t)continue;const d=n*e+l,u=n*e+(l+1)%e;s.push(d,d+e,u,u,d+e,u+e)}}const a=new He;return a.setAttribute("position",new Se(o,3)),a.setIndex(s),a}function Vd(){let e=810651;const t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,o=512,s=Float32Array.from({length:o*o},t),a=new Float32Array(o*o),n=new Uint8Array(o*o*4);function r(i,l,p){const d=i*p,u=l*p,f=Math.floor(d),m=Math.floor(u),h=$t(d-f),g=$t(u-m),x=f&p-1,v=f+1&p-1,y=(m&p-1)*o,k=(m+1&p-1)*o;return((1-h)*s[x+y]+h*s[v+y])*(1-g)+((1-h)*s[x+k]+h*s[v+k])*g}for(let i=0;i<o;i++)for(let l=0;l<o;l++){const p=l/o,d=i/o,u=l+i*o,f=r(p,d,8),m=r(p,d,16),h=r(p,d,32),g=r(p,d,64),x=r(p,d,128),v=r(p,d,256);a[u]=f+.65*m+.36*h+.19*g+.097*x+.037*v,n[u*4+2]=255*ca(.31*f+.2*m+.19*h+.15*g+.105*x+.045*v);const y=p*23+.75*g+.25*x,k=d*23+.75*h+.32*v;let w=10,z=10;for(let C=-1;C<=1;C++)for(let M=-1;M<=1;M++){const A=Math.floor(y)+C,b=Math.floor(k)+M,$=(A+23)%23+23*((b+23)%23),S=A+s[$]-y,T=b+s[$+701]-k,j=S*S+T*T;j<w?(z=w,w=j):j<z&&(z=j)}n[u*4+3]=255*ca((Math.sqrt(z)-Math.sqrt(w))*2.45)}for(let i=0;i<o;i++)for(let l=0;l<o;l++){const p=l+i*o;n[p*4]=255*ca(.5+2.48*(a[i*o+(l+1)%o]-a[i*o+(l+o-1)%o])),n[p*4+1]=255*ca(.5+2.48*(a[(i+1)%o*o+l]-a[(i+o-1)%o*o+l]))}const c=new xo(n,o,o);return c.wrapS=c.wrapT=Xa,c.magFilter=vo,c.minFilter=qc,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Rd(e){const s=new Uint8Array(262144);let a=0,n=-80;const r=new ho(a*2.5,n*2.5),c=new xo(s,512,512,lr);c.wrapS=c.wrapT=Xa,c.magFilter=c.minFilter=vo,c.needsUpdate=!0;function i(m,h,g,x){for(let v=h;v<h+x;v++)for(let y=m;y<m+g;y++){const k=(y+.5)*2.5,w=(v+.5)*2.5,z=e?e(k,w):-Math.max(w,-400-w)*.16;s[(y&511)+(v&511)*512]=Number.isFinite(z)?Math.round(255*ca((z+16)/20)):0}}i(a-256,n-256,512,512);function l(m,h){const g=Math.round((m/2.5-a)/12)*12,x=Math.round((h/2.5-n)/12)*12;!g&&!x||(Math.abs(g)>=512||Math.abs(x)>=512?i(a+g-256,n+x-256,512,512):(g&&i(g>0?a+256:a+g-256,n+x-256,Math.abs(g),512),x&&i(a+g-256,x>0?n+256:n+x-256,512,Math.abs(x))),a+=g,n+=x,r.set(a*2.5,n*2.5),c.needsUpdate=!0)}function p(m,h){const g=m/2.5-.5,x=h/2.5-.5;if(Math.abs(g-a)>255||Math.abs(x-n)>255)return e?-e(m,h):16;const v=Math.floor(g),y=Math.floor(x),k=g-v,w=x-y,z=v&511,C=v+1&511,M=512*(y&511),A=512*(y+1&511);return 16-20/255*((s[M+z]*(1-k)+s[M+C]*k)*(1-w)+(s[A+z]*(1-k)+s[A+C]*k)*w)}const d=new Set;function u(m,h,g,x=!0){if(x)for(let z=Math.floor((m-g)/112);z<=Math.floor((m+g)/112);z++)for(let C=Math.floor((h-g)/112);C<=Math.floor((h+g)/112);C++)d.add(z+":"+C);const v=Math.max(a-256,Math.floor((m-g)/2.5)-2),y=Math.max(n-256,Math.floor((h-g)/2.5)-2),k=Math.min(a+256,Math.ceil((m+g)/2.5)+2)-v,w=Math.min(n+256,Math.ceil((h+g)/2.5)+2)-y;k>0&&w>0&&(i(v,y,k,w),c.needsUpdate=!0)}function f(m=!1){if(m)i(a-256,n-256,512,512);else for(const h of d){const[g,x]=h.split(":").map(Number);u(g*112+56,x*112+56,56,!1)}d.clear(),m&&(c.needsUpdate=!0)}return{tex:c,depth:p,follow:l,origin:r,refresh:u,restore:f}}const Bd=`
${Af}
uniform float clockT;
uniform bool cityReach;
uniform vec2 cityOrigin;
uniform vec3 eye;
uniform vec2 anchor;
uniform vec3 rider;
uniform vec4 track[${Yn.length}]; // x,z,seconds since passage,excitation
uniform vec2 wakeProfile[${Yn.length}]; // signed turn, dragon size at passage
uniform int countTrail, countImpact;
${fd}
${C2}
${a1}
${_2}
uniform vec4 impacts[${Fa}];
uniform vec4 undertow; // xz，局部时间与尺度
uniform sampler2D floorTex;
varying vec3 seaPoint;
varying vec3 vWake;
varying vec3 vSea;
varying vec3 swellData;
varying float displaced;
varying float abyss;
varying vec2 strait;
varying vec3 bay;
${D2}
vec2 waterSlope=vec2(.0);
const float PI=3.14159265;
float sq(float x){return x*x;}
float bank(float x){return exp(-x*x);}
void swell(inout vec2 wave, vec2 p, vec2 k, float intensity, float offset, float fade){
 float f=dot(k,p)+offset;
 float s=sin(f);
 waterSlope+=intensity*fade*(1.+.49*s)*cos(f)*k;
 wave.x+=intensity*fade*(s+.245*(s*s-.5));
 wave.y+=.163*fade*s;
}
void main(){
 const vec2 port=vec2(-685.,-4030.);
 float gridWeight=1.-smoothstep(845.,1200.,length(cameraPosition.xz-port));
 if(eye.z!=0.)gridWeight=1.-smoothstep(300.,640.,length(cameraPosition.xz-eye.xy));
 vec2 offset=position.xz*mix(1.,position.y,gridWeight);
 if(surgeFocus.z>0. && cutState.x<=0. && cutGust.x<=0.){
   // A high camera can be hundreds of metres from the impact. Centre the
   // same watertight, densely sampled offshore grid on the strike instead.
   vec2 delta=surgeFocus.xy-cameraPosition.xz;
   float shift=surgeFocus.z*smoothstep(14.,68.,cameraPosition.y)*(1.-smoothstep(325.,645.,length(delta)));
   offset=mix(offset,delta+position.xz*position.y,shift);
 }
 if(cutState.x>0. || cutGust.x>0.){
   // As the cinematic camera rises, keep fine rows at the tip of the
   // channel instead of directly below the lens, far behind the strike.
   vec2 crossDir=vec2(-cutAxis.w,cutAxis.z);
   vec2 rel=cameraPosition.xz-cutAxis.xy;
   vec2 shift=vec2(-dot(rel,crossDir),max(0.,-dot(rel,cutAxis.zw)));
   shift*=smoothstep(12.,88.,cameraPosition.y)*(1.-smoothstep(210.,490.,abs(shift)));
   offset=(position.x+shift.x)*crossDir+(position.z+shift.y)*cutAxis.zw;
 }
 vec2 p=offset+cameraPosition.xz;
 float dist=length(offset)+.15*abs(cameraPosition.y);
 vec2 uv=(p-anchor)/1280.+.5;
 float dep=16.;
 if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.))))
   dep=mix(16.,16.-texture2D(floorTex,p/1280.).r*20.,1.-smoothstep(.46,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
 float shallow=1.-smoothstep(0.,4.,dep);
 vec2 field=vec2(0.);
 ${F2.map(({kx:e,kz:t,h:o,w:s,p:a,l:n})=>`swell(field,p,vec2(${e},${t}),${o},${a}-clockT*${s},1.-smoothstep(${(5*n).toFixed(3)},${(11*n).toFixed(3)},dist));`).join(`
 `)}
 vec2 local=p-port;
 float strength=(1.-smoothstep(845.,1200.,length(local)))*smoothstep(1.,8.,dep)*(1.-smoothstep(1350.,2110.,dist));
 strait=vec2(strength,0.);
 if(strength>.0){
   float pilot=length(p-rider.xz)+max(0.,rider.y-1.25)*1.3;
   float lens=length(offset)+max(0.,cameraPosition.y-1.25)*1.3;
   float lift=strength*smoothstep(4.,33.,pilot)*smoothstep(1.2,16.,lens);
   vec2 wavesOffshore=vec2(0.);
   ${U2.map(({kx:e,kz:t,h:o,w:s,p:a,l:n})=>`swell(wavesOffshore,local,vec2(${e},${t}),${o},${a}-clockT*${s},lift*(1.-smoothstep(${(4.4*n).toFixed(2)},${(10.8*n).toFixed(2)},dist)));`).join(`
   `)}
   field.x+=wavesOffshore.x;
   strait.y=wavesOffshore.y;
 }
 float shoreArg=dep*2.67+clockT*1.89+sin(.099*p.x+.17*p.y)*.78;
 float breaker=shallow*(.5+.5*sin(shoreArg));
 float y=field.x*(1.-shallow*.69)+.26*shallow*sin(shoreArg);
 float river=localFlow(p).b;
 y*=1.-.92*river;
 field*=1.-.92*river;
 waterSlope*=1.-.92*river;
 breaker*=1.-.71*river;
 // Sheltered backwater. Retain moving reflections and sword wakes, but
 // attenuate the offshore swell before adding the rider's displacement.
 if(cityReach){
   vec2 d=abs(p-cityOrigin-vec2(0.,3550.));
   float openWater=smoothstep(0.,1.,max((d.x-20.)/24.,(d.y-76.)/32.));
   y*=mix(.02,1.,openWater);
   waterSlope*=mix(.27,1.,openWater);
 }
 ${kd}
 ${Cd}
 swellData=vec3(waterSlope*(1.-shallow*.69),field.x*(1.-shallow*.69));
 float foam=0.,churn=0.,speed=0.;
 displaced=0.;
 abyss=0.;
 if(countTrail>1 && dist<395.){
   float best=940.;
   vec2 profile=vec2(0.);
   vec2 arc=vec2(0.), across=vec2(0.), alongGrad=vec2(0.), leftDir=vec2(0.);
   for(int i=1;i<${Yn.length};++i){
     if(i>=countTrail)break;
     vec4 a=track[i-1], b=track[i];
     vec2 stepXZ=b.xy-a.xy;
     float norm=max(.00001,dot(stepXZ,stepXZ));
     float along=clamp(dot(p-a.xy,stepXZ)/norm,0.,1.);
     vec2 q=p-a.xy-stepXZ*along;
     float d2=dot(q,q);
     if(d2<best){
       best=d2;
       across=q;
       alongGrad=(b.z-a.z)*stepXZ/norm;
       leftDir=vec2(-stepXZ.y,stepXZ.x)*inversesqrt(norm);
       profile=mix(wakeProfile[i-1],wakeProfile[i],along);
       arc=mix(a.zw,b.zw,along);
     }
   }
   if(best<936. && arc.y>.002){
     float age=arc.x;
     float power=arc.y;
     speed=smoothstep(1.,2.1,power);
     float side=sqrt(best);
     float outer=profile.x*clamp(dot(across,leftDir),-1.,1.)*(1.-smoothstep(.08,.69,age));
     float dragon=profile.y;
     float width=.27+sqrt(max(0.,age))*(3.96+4.76*speed)+age*(2.32+1.11*speed)
                +speed*1.5*smoothstep(0.,.063,age)+dragon*(3.65+1.25*speed)*smoothstep(0.,.046,age);
     float rip=.12*sin(dot(p,vec2(1.79,.92))+clockT*3.1)+.062*cos(p.x*4.12+p.y*2.49-clockT*6.);
     float edge=side-width;
     float spread=.34+.25*speed+.61*age+min(1.5,.021*dist)+dragon*(.88+.35*speed);
     float weight=power*(1.-smoothstep(1.1,3.48,age));
     float lobe=bank((edge+rip)/spread);
     float jet=clamp(1.-age*1.47,0.,1.);
     float wakeCos=sin(3.78*edge-1.78*age);
     float crest=lobe*(.87+.16*speed+rip*1.57+.42*outer+.27*dragon)*(.21+.79*smoothstep(.0,.08,age));
     float dip=bank(side/(width*.73+.18))*(.63+.14*speed);
     float train=.21*wakeCos*bank((edge+spread*1.6)/(2.8*spread));
     float force=weight*exp(-1.12*age)*smoothstep(-.001,.018,age)*(1.-.76*river);
     y+=force*(crest+train-dip);
     // Smooth normals even when the blade channel crosses a coarse triangle.
     float dw=(1.98+2.38*speed)/sqrt(max(.001,age))+2.32+1.11*speed;
     float edgeSlope=-2.*(edge+rip)*crest/(spread*spread)
                     +.79*cos(3.78*edge-1.78*age)*bank((edge+1.6*spread)/(2.8*spread));
     float dipSlope=2.*side*dip/sq(width*.73+.18);
     swellData.xy+=force*((edgeSlope+dipSlope)*across/max(.001,side)-dw*edgeSlope*alongGrad);
     float stamp=smoothstep(-.001,.026,age)*min(1.12,weight);
     float wash=bank(side/(.49+1.24*age+2.3*dragon))*(1.-smoothstep(.36,2.6,age));
     float froth=(.48+dragon*(.33-.17*speed))*lobe+.22*bank(edge/(2.95*spread));
     foam+=stamp*(froth*(.64+.36*jet)*(1.+.47*outer)+.42*wash);
     churn=stamp*(.63*lobe+jet*.41*bank(edge/(spread*2.35))+.12*bank(side/width));
   }
 }
 ${ud}
 for(int i=0;i<${Fa};++i){
   if(i>=countImpact)break;
   vec4 hit=impacts[i];
   float t=hit.z, power=hit.w;
   float r=length(p-hit.xy);
   float radius=t*(8.+power*1.03)/(1.+t*.18);
   float w=.48+.14*power+.29*t;
   float chatter=.21*sin(p.x*2.5+p.y*1.79-4.*t)+.23*sin(p.y*1.88-p.x*1.12-5.*t);
   float edge=(r-radius)/w+chatter;
   float amp=exp(-mix(1.19,.63,smoothstep(8.,23.,power))*t)*power;
   float collar=bank(edge);
   y+=amp*((.48+chatter*.51)*collar-.66*bank(r/(.7+power*.43))*exp(-4.4*t)+.172*sin(4.*edge)*bank((edge+2.)*.4));
   swellData.xy+=amp*(p-hit.xy)/max(.01,r)/w*(-1.2*edge*collar+.67*cos(4.*edge)*bank((edge+2.)*.4));
   foam+=min(1.49,amp)*(.82*collar+.33*bank((edge+1.2)*.43));
   churn+=amp*collar*.44;
 }
 ${xd}
 if(undertow.w>0. && cutState.x<=0.){
   vec2 rel=(p-undertow.xy)/undertow.w;
   float d=length(rel);
   float t=undertow.z;
   float gain=smoothstep(1.12,3.4,t)*(1.-smoothstep(6.15,7.08,t))*(1.-smoothstep(370.,580.,d));
   float spiral=atan(rel.y,rel.x+.0001)*7.+.037*d-t*3.1;
   float ridge=pow(.5+.5*cos(spiral),4.);
   float crest=bank((d-119.)/85.);
   float rise=94.*bank(d/94.)-21.*crest+crest*29.*ridge;
   y+=undertow.w*gain*(rise+6.*sin(d*.101+t*6.)+11.*ridge);
   foam+=gain*(.21+.82*ridge+.55*crest);
   churn+=gain*(ridge+.42*crest);
   swellData.xy+=gain*(rel/max(1.,d))*(-1.4*bank(d/125.)+.77*sin(spiral));
 }
 ${Ud}
 // Keep the grid relative to the eye in XZ. Projecting absolute positions
 // tens of kilometres away loses enough depth to expose submerged terrain.
 seaPoint=vec3(offset.x,y,offset.y);
 vWake=vec3(foam,churn,speed);
 vSea=vec3(dep,field.y,breaker);
 vec3 relative=seaPoint-vec3(0.,cameraPosition.y,0.);
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*relative,1.);
}
`,Wd=`
${Af}
uniform sampler2D reflection;
uniform float reflectance;
${a1}
uniform float clockT;
uniform vec3 eye, rider;
uniform vec4 swimmer;
uniform vec3 lightDir, seaMist;
uniform vec4 cycle, weather;
${b3}
uniform sampler2D cityMirror;
uniform sampler2D reedShade;
uniform vec2 cityPixel,cityWeather,cityOrigin;
uniform sampler2D ripple;
uniform sampler2D floorTex;
uniform vec2 anchor;
varying vec3 seaPoint;
varying vec3 vWake;
varying vec3 vSea;
varying vec3 swellData;
varying float displaced;
varying float abyss;
varying vec2 strait;
varying vec3 bay;
void main(){
 vec3 V=vec3(0.,cameraPosition.y,0.)-seaPoint;
 float dist=length(V);
 V/=max(.001,dist);
 vec2 p=cameraPosition.xz+seaPoint.xz;
 vec3 wp=vec3(p.x,seaPoint.y,p.y);
 const float tidal=0.;
 float swellWeight=max(strait.x,tidal);
 vec3 L=lightDir;
 float sun=max(0.,dot(L,-V));
 float depth=vSea.x, breaker=vSea.z;
 // Both illustrated looks need stable shallow water, foam and moon paths.
 // Keep the dry brush colour and highlights specific to the cel look.
 const bool paintedWater=INK_SURFACE>.5;
 float footprint=max(.0027*dist,max(length(dFdx(seaPoint.xz)),length(dFdy(seaPoint.xz))));
 float farWater=smoothstep(.07,.65,footprint);
 if(paintedWater){
   // The outer rings follow the camera and span tens of metres. Sampling
   // this field at their vertices made a narrow bank flash across a whole
   // triangle. Resolve the same editable depth map at the water pixel.
   // At high resolution the mesh spacing and the animation rate still
   // limit how fine a stroke can stay stable across consecutive frames.
   float coarse=smoothstep(28.,105.,length(seaPoint.xz));
   if(coarse>0.){
     vec2 offset=abs(p-anchor);
     float inside=1.-smoothstep(588.8,640.,max(offset.x,offset.y));
     float bed=16.-20.*textureLod(floorTex,p/1280.,0.).r*inside;
     depth=mix(depth,bed,coarse);
     float phase=bed*2.67+clockT*1.89+.78*sin(.099*p.x+.17*p.y);
     breaker=mix(breaker,(1.-smoothstep(0.,4.,bed))*(.5+.5*sin(phase)),coarse);
   }
 }
 float deep=smoothstep(.0,12.,depth);
 vec4 flow=localFlow(p);
 vec4 a=texture2D(ripple,p*.047+clockT*vec2(-.008,.018));
 vec4 b=texture2D(ripple,mat2(.114,.077,-.077,.114)*p+clockT*vec2(.022,.015));
 vec4 c=texture2D(ripple,p*.48+clockT*vec2(-.039,.066)+.024*a.xy);
 float rim=clamp(vWake.x,0.,1.);
 // The large circular surge has an analytic slope. Exclude its linear
 // triangle faces from the derivative normal before adding that slope.
 vec3 wakePoint=seaPoint-vec3(0.,swellData.z+displaced,0.);
 vec3 N=normalize(cross(dFdx(wakePoint),dFdy(wakePoint)));
 if(N.y<0.) N=-N;
 N=mix(vec3(0.,1.,0.),N,1.-smoothstep(.2,3.5,depth));
 N=normalize(N-N.y*vec3(swellData.x,0.,swellData.y));
 vec2 slope=(a.rg-.5)*.31+(b.gr-.5)*.24+(c.rg-.5)*.145;
 // At grazing angles the small ripples average to a flat normal before
 // the horizon. Broader wind streaks stay in world space as the grid moves.
 float offshore=smoothstep(85.,265.,dist)*(1.-smoothstep(1050.,2640.,dist))
               *deep*(1.-flow.b)*(1.-swellWeight)*(1.-clamp(abyss,0.,1.));
 float windLight=0.;
 if(offshore>0.){
   vec2 along=vec2(p.x+.32*p.y,p.y-.32*p.x);
   vec3 drift=texture2D(ripple,along*vec2(.00081,.00231)+clockT*vec2(.001,-.008)).rgb;
   vec3 band=texture2D(ripple,vec2(p.x-.18*p.y,p.y+.18*p.x)*vec2(.0035,.0074)+.094*drift.rg-clockT*vec2(.002,.016)).rgb;
   slope+=offshore*((drift.rg-.5)*.32+(band.rg-.5)*.42);
   windLight=offshore*(.41*drift.b+.59*band.b-.5);
 }
 #if CEL_SURFACE
   // Keep the analytic waves, but let the tiny facets show up as dry
   // strokes on the lit side rather than pinpoints in the reflection.
   slope*=.21;
 #endif
 N=normalize(N+vec3(slope.x,0.,slope.y)*(1.+rim*.59-.61*flow.b));
 // A wider octave survives mip filtering out to the fleet. Break the
 // specular path into moving facets along and across the wind.
 vec3 chop=vec3(.5);
 if(swellWeight>.0){
   vec2 local=p+vec2(685.,4030.);
   vec2 wind=vec2(local.x+.26*local.y,local.y-.26*local.x);
   vec4 drift=texture2D(ripple,wind*vec2(.0027,.0049)+clockT*vec2(.002,.026));
   vec4 gust=texture2D(ripple,wind*vec2(.0059,.016)+.07*drift.rg+clockT*vec2(.005,.055));
   vec4 spindrift=texture2D(ripple,wind*vec2(.018,.052)+clockT*vec2(-.026,.12));
   chop=vec3(.49*drift.b+.36*gust.b+.15*spindrift.b,gust.a,spindrift.b);
   vec2 facets=(drift.rg-.5)*.58+(gust.rg-.5)*.82+(spindrift.rg-.5)*.54;
   float crossSea=(.11*sin(local.x*.132+local.y*.28+clockT*1.76+.95*drift.b)
      +.071*cos(local.x*.304-local.y*.158-clockT*1.88+1.6*drift.b))*(1.-smoothstep(380.,810.,dist));
   N=normalize(N+swellWeight*vec3(facets.x-.41*crossSea,0.,facets.y+crossSea));
 }
 float vd=clamp(dot(V,N),0.,1.);
 vec3 R=reflect(-V,N);
 float re=max(0.,R.y);
 float rs=max(0.,dot(R,L));
 // Rain at the lens stops above the deck. Light reaching the water still
 // passes through it. Widen the narrow specular lobes under overcast and
 // lower their peaks so a moving facet cannot flash like an emissive light.
 float overcast=weather.y*smoothstep(.34,.90,weather.x);
 float direct=1.-.9*overcast;
 vec3 fog=mix(vec3(.346,.539,.612),vec3(1.16,.79,.482),pow(sun,7.));
 vec3 sky=mix(fog,vec3(.035,.142,.205),1.-exp(-re*3.85));
 float cloud=texture2D(ripple,R.xz/(.38+re)*.69+clockT*.001).b;
 sky=mix(sky,vec3(.75,.84,.93),.42*smoothstep(.39,.74,cloud)*smoothstep(.08,.46,re));
 // Land occludes part of the sky along the reflected ray. Reuse the
 // deformable coast field so new channels also open up in the reflection.
 if(re<.39&&dist<720.){
   float bank=0.;
   for(int i=0;i<5;i++){
     float reach=8.+float(i*i)*15.;
     vec2 q=p+R.xz*reach;
     vec2 edge=abs(q-anchor);
     float land=textureLod(floorTex,q/1280.,0.).r;
     float mask=1.-smoothstep(544.,634.,max(edge.x,edge.y));
     bank=max(bank,mask*smoothstep(.78,.995,land)*(1.-reach*.0029));
   }
   sky=mix(sky,vec3(.068,.138,.143),bank*(1.-smoothstep(.01,.39,re))*.83);
 }
 float crest;
 if(paintedWater){
   // vSea.y gives a 1.3 m ripple the same weight as a 66 m swell. Use
   // actual wave height for the large colour shapes and taper the fine dye.
   crest=clamp(.4+.4*wp.y+.14*vSea.y*(1.-farWater),.0,1.);
 }else{
   crest=clamp(.4+vSea.y*.62+.3*wp.y,.0,1.);
 }
 vec3 ink=mix(vec3(.035,.34,.313),vec3(.002,.068,.092),deep);
 vec3 water=ink*(.63+crest*.93)+vec3(.003,.14,.105)*crest*crest*pow(sun,4.);
 float fres=.024+.82*pow(1.-vd,4.3);
 float shadow=clamp(.62+.48*dot(N,L),.22,1.);
 const vec3 paper=vec3(1.26,1.17,.97);
 #if CEL_SURFACE
 // One long, wind-aligned sample. Its broken tips ride on the same wave
 // height as the bow wave and shoreline, even when the camera banks.
 vec2 brushUV=mat2(.011,.009,-.002,.073)*p+clockT*vec2(.001,-.026);
 float brush=texture2D(ripple,brushUV+.025*(a.gb-.5)).b;
 float wash=.47*crest+.53*brush+.12*(a.b-.5);
 float aa=clamp(.55*fwidth(wash),.042+.04*farWater,.13);
 float mid=smoothstep(.38-aa,.38+aa,wash);
 float pale=smoothstep(.57-aa,.57+aa,wash);
 vec3 pool=mix(vec3(.048,.147,.14),vec3(.014,.053,.079),deep);
 pool+=vec3(.032,.054,.056)*mid+vec3(.057,.082,.075)*pale;
 vec3 col=mix(pool,sky*.69+vec3(.043,.035,.024),.67*fres)*shadow;
 float feather=smoothstep(.68-aa,.68+aa,brush+.12*(crest-.5))*(1.-farWater);
 float glint=smoothstep(.963,.99,rs+.046*(brush-.5));
 float tip=feather*(.12+.31*pale)+direct*glint*(.33+.41*mid);
 col=mix(col,paper,clamp(tip,0.,1.)*(1.-smoothstep(78.,282.,dist)));
 #else
 vec3 col=mix(water,sky,fres)*shadow;
 col+=vec3(1.,.68,.35)*direct*(.39*pow(rs,18.)+.95*pow(rs,102.)+8.4*direct*pow(rs,1390.*direct));
 #endif
 if(flow.b>.001){
   // Anchor the ripple phase in world space. Only the advection follows
   // the bends of the channel, so changing direction never tears a stripe.
   vec4 stream=texture2D(ripple,p*.064-flow.xy*(.23*mod(clockT,9.)));
   vec4 next=texture2D(ripple,p*.064-flow.xy*(.23*mod(clockT+4.5,9.)));
   float streak=mix(next.b,stream.b,1.-abs(fract(clockT/9.)*2.-1.));
   vec3 reflected=sky;
   if(reflectance>.0){
     vec2 uv=gl_FragCoord.xy*cityPixel;
     uv.y=1.-uv.y;
     vec2 offset=N.xz*vec2(.077,.19)+vec2(.001,.011)*(a.b+streak-1.);
     vec4 land=texture2D(reflection,clamp(uv+offset,vec2(.002),vec2(.998)));
     reflected=mix(sky,land.rgb,land.a*reflectance);
   }
   vec3 jade=mix(vec3(.061,.361,.253),vec3(.006,.079,.104),deep);
   jade+=vec3(.017,.093,.059)*streak*flow.a;
   vec3 inlandColor=mix(jade,reflected*vec3(.77,.95,1.02),.09+.79*pow(1.-vd,2.6));
   inlandColor+=vec3(.54,.78,.68)*smoothstep(.62,.81,streak)*flow.a*(1.-.87*deep);
   inlandColor+=vec3(1.,.71,.42)*direct*(.22*pow(rs,98.)+1.51*direct*pow(rs,652.*direct));
   col=mix(col,inlandColor,flow.b*(1.-smoothstep(.05,.45,vWake.x)));
 }
 if(swellWeight>.0){
   float sunward=pow(sun,13.);
   float height=smoothstep(-2.7,4.2,swellData.z+strait.y);
   float ridge=smoothstep(.095,.57,-N.z+.22*N.x);
   float skim=pow(1.-vd,3.6);
   vec3 trough=mix(vec3(.0018,.015,.038),vec3(.004,.114,.157),height);
   trough+=vec3(.009,.126,.133)*ridge*height*(.47+sunward);
   vec3 shine=mix(vec3(.033,.073,.146),vec3(.19,.324,.397),skim);
   shine+=vec3(.42,.222,.076)*sunward*(.44+chop.x);
   vec3 sea=mix(trough,shine,(.11+.67*skim)*(.43+.75*chop.x));
   sea+=vec3(1.1,.632,.265)*direct*(.123*pow(rs,18.)+.93*pow(rs,118.)+6.6*direct*pow(rs,634.*direct));
   // Irregular whitecaps sit on the high shoulders of a swell rather
   // than at a fixed waterline. Keep the foam threads in the lee.
   float peak=.101*swellData.z+.36*strait.y+.16*ridge;
   float aerated=peak+2.18*(chop.x-.5)+.63*(chop.z-.5);
   float spray=smoothstep(.42,.78,aerated+.59*(a.b-.5));
   float thread=(1.-smoothstep(.08,.59,chop.y))*smoothstep(.04,.46,aerated);
   vec3 foam=mix(vec3(.237,.426,.578),vec3(1.17,1.44,1.56),chop.z);
   foam+=vec3(.68,.225,.04)*sunward;
   #if CEL_SURFACE
     float fold=smoothstep(.43,.54,height+.24*ridge+.46*(chop.x-.5));
     sea=mix(sea,col*(.57+.63*fold),.66);
     foam=mix(vec3(.24,.39,.42),paper,smoothstep(.42,.51,chop.z));
     spray=smoothstep(.16,.42,spray);
   #endif
   
   col=mix(col,mix(sea,foam,min(.99,spray+.59*thread)),swellWeight);
 }
 ${Md}
 ${$d}
 // Project froth onto the upstanding faces of the trough as well as the surface.
 vec2 breakers=vec2(p.y-.41*p.x,wp.y+.39*p.x+clockT*.83);
 vec4 spray=texture2D(ripple,breakers*.164+.037*(a.xy-.5));
 float turbulence=mix(.54*a.b+.31*b.b+.15*c.b,.46*spray.b+.23*b.b+.31*c.b,rim);
 float shore=(1.-smoothstep(-.29,.82,depth+wp.y))*.87+smoothstep(.55,.94,breaker)*.84;
 // The floor map saturates at sixteen metres. Deep inside the cut this is
 // open water, not a dry shoreline that should be covered with whitecaps.
 shore*=1.-smoothstep(.001,.10,cutFlow.x);
 float caps=smoothstep(.54,1.17,vSea.y+swellData.z*mix(.28,.086,strait.x))*.77;
 // Resolve the narrow bow wave per pixel. The open-water wake mesh
 // samples at sword scale and cannot resolve the space between two arms.
 float swimFoam=0.;
 if(swimmer.z>0. && distance(p,rider.xz)<5.){
   vec2 delta=p-rider.xz;
   float aft=dot(delta,swimmer.xy);
   float side=abs(dot(delta,vec2(swimmer.y,-swimmer.x)));
   float crest=abs(side-(.24+.27*(aft+.36))-.16*(c.x-.5));
   float taper=smoothstep(-.78,-.28,aft)*(1.-smoothstep(.47,2.15+swimmer.w*1.86,aft));
   float fork=taper*(1.-smoothstep(.015,.152+.116*swimmer.w,crest));
   float churn=(1.-smoothstep(.12,.4,side))*(1.-smoothstep(.13,1.14,abs(aft-.81)));
   swimFoam=(fork*.61+churn*(.47+.32*swimmer.w))*swimmer.z*(.63+.45*spray.r);
 }
 float amount=clamp(vWake.x+shore+caps+swimFoam,0.,1.1);
 float froth=smoothstep(.28,.96,amount+3.21*(turbulence-.51)-.4*mix(a.a,spray.a,rim)+.19*(1.-c.a));
 float lace=(1.-smoothstep(.0,.4,mix(a.a,spray.a,rim)))*smoothstep(.13,.64,amount+turbulence-.6);
 amount*=1.-.78*clamp(abyss,0.,1.);
 froth*=1.-.87*clamp(abyss,0.,1.);
 lace*=1.-.65*clamp(abyss,0.,1.);
 vec3 white=mix(vec3(.20,.38,.42),vec3(1.66,1.84,1.92),mix(b.b,spray.b,rim))*(.23+.77*shadow);
 if(paintedWater){
   // Keep the wake and strikes sharp. Without contact, noise must not
   // create a paper-white fleck by itself. Distant foam merges into a wash.
   float wake=smoothstep(.015,.32,vWake.x+swimFoam);
   float contact=max(wake,smoothstep(.03,.38,shore+caps));
   float fine=1.-smoothstep(.055,.45,footprint)*(1.-wake);
   froth=mix(.36*amount,froth*contact,fine);
   lace*=fine*contact;
   float edge=clamp(froth+.34*lace+.27*amount,0.,1.);
   white=mix(vec3(.27,.414,.42),paper,smoothstep(.52,.69,edge)*fine)*(.57+.43*shadow);
   froth=mix(froth,smoothstep(.13,.38,froth),fine);
 }
 col+=vec3(.008,.275,.3)*vWake.y*(.76+vWake.z*.62);
 col=mix(col,white,clamp(froth*.93+lace*.53+amount*.08,.0,1.));
 col+=vec3(.022,.135,.21)*vWake.z*vWake.y;
 col=mix(col,vec3(.001,.045,.071)+.065*turbulence,clamp(abyss*.88,0.,.91));
 ${Id}
 float haze=1.-exp(-dist*mix(.00091,.00039,strait.x));
 haze*=1.-.26*offshore;
 haze*=1.-.73*tidal*(1.-smoothstep(2500.,4330.,dist));
 haze*=1.-.75*cutFlow.x*(1.-smoothstep(320.,820.,dist));
 vec3 horizon=mix(fog,vec3(.283,.42,.522),smoothstep(510.,1800.,dist));
 col=mix(col,horizon,haze);
 col*=1.+1.13*windLight*(1.-haze);
 col*=mix(vec3(.54,.69,.8),vec3(1.),cycle.x);
 vec3 sunset=mix(vec3(1.15,.36,.429),vec3(1.26,.254,.094),smoothstep(12.,17.,cycle.w));
 col+=cycle.y*sunset*(.14*pow(sun,5.)+.56*pow(rs,23.)+flow.b*.12*pow(1.-vd,2.));
 if(cycle.x<1. && L.y>.04){
   float path=dot(normalize(-V.xz+vec2(.0001)),normalize(L.xz+vec2(.0001)));
   float shimmer=pow(max(0.,path),168.)*smoothstep(.09,.43,R.y);
   if(paintedWater){
     // An azimuth-only moon path pinches to a moving, subpixel point
     // directly under the lens. Keep the path for oblique views only.
     shimmer*=smoothstep(.15,.72,length(V.xz));
   }
   vec3 silver=vec3(.54,.97,1.34)*(1.-cycle.x)*(1.-.82*max(overcast,min(1.,rainfall.x)));
   col+=silver*(shimmer*.92+3.25*pow(rs,70.))*(1.-haze);
 }
 col=mix(col,seaMist,smoothstep(2450.,3950.,dist));
 if(rainfall.x>.01 && dist<65.){
   // Horizontal rain rings stretch into vertical streaks on the curling face.
   float flatWater=1.-smoothstep(.04,.27,bay.x+.14*bay.y);
   col+=vec3(.31,.49,.62)*rainRipples(p,clockT)*flatWater*(1.-smoothstep(22.,65.,dist));
 }
 if(cityWeather.x>0.){
   vec2 st=gl_FragCoord.xy*cityPixel;
   st.y=1.-st.y;
   vec2 warp=vec2(N.x,N.z)*vec2(.078,.247);
   vec3 mirror=texture2D(cityMirror,clamp(st+warp,vec2(.002),vec2(.998))).rgb;
   float night=cityWeather.y;
   vec3 body=mix(vec3(.045,.142,.142),vec3(.009,.047,.062),night);
   vec3 lit=mix(body,mirror,.24+.4*pow(1.-vd,3.));
   lit+=vec3(.6,.26,.054)*pow(max(0.,dot(R,normalize(vec3(-.46,.126,-1.)))),185.)*(1.-.86*night);
   lit+=vec3(.07,.12,.14)*(froth+lace*.49);
   vec2 local=wp.xz-cityOrigin;
   vec2 skiff=local-vec2(0.,3500.);
   float atBoat=length(skiff*vec2(.49,.165));
   float atBank=length((local-vec2(13.,3469.))*vec2(.067,.042));
   vec2 reeds=(local-vec2(-32.,3456.))/vec2(64.,192.);
   if(all(greaterThan(reeds,vec2(0.)))&&all(lessThan(reeds,vec2(1.)))){
     float shade=texture2D(reedShade,reeds+N.xz*vec2(.035,.012)).r;
     lit=mix(lit,body*.44+vec3(.043,.033,.005)*(1.-night),shade*.85);
   }
   lit*=1.-.82*(1.-smoothstep(.4,1.32,min(atBoat,atBank)+slope.x*.69));
   vec2 trail=local-vec2(15.23,3473.);
   float glow=exp(-abs(trail.x+N.x*13.-min(0.,eye.x-cityOrigin.x-15.)*trail.y/21.)*.67);
   lit+=vec3(1.6,.51,.062)*glow*night*exp(-abs(trail.y)*.093);
   col=mix(col,lit,cityWeather.x);
 }
 gl_FragColor=vec4(col,1.);
}
`;function Od(e,t){const s=new He,a=new Float32Array(1900*3),n=new Float32Array(1900*3),r=new Float32Array(1900*4);s.setAttribute("position",new Zt(a,3).setUsage(oo)),s.setAttribute("velocity",new Zt(n,3).setUsage(oo)),s.setAttribute("meta",new Zt(r,4).setUsage(oo));const c=new Kt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:0},scale:{value:720},mist:{value:t}},vertexShader:`
    uniform float t,scale;
    attribute vec3 velocity;
    attribute vec4 meta;
    varying vec3 attr;
    varying vec2 flow;
    void main(){
     float age=max(0.,t-meta.x);
     if(age>=meta.y){gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
     float s=age/meta.y;
     vec3 p=position+velocity*age-vec3(.0,9.42*age*age,.0);
     vec4 v=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     float spray=step(1.,meta.w);
     vec3 wind=mat3(modelViewMatrix)*(velocity-vec3(0.,18.84*age,0.));
     vec2 axis=wind.xy-v.xy*wind.z/min(-.1,v.z);
     flow=length(axis)>.001?normalize(vec2(axis.x,-axis.y)):vec2(0.,1.);
     float diameter=meta.z*mix(.82+s,.68+1.85*s,spray);
     gl_PointSize=clamp(scale*diameter/max(.38,-v.z),1.4,75.+spray*53.);
     attr=vec3(s,meta.z,meta.w);
    }`,fragmentShader:`
    uniform sampler2D mist;
    varying vec3 attr;
    varying vec2 flow;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float sheet=step(1.,attr.z);
      float soft=step(.17,attr.y);
      if(sheet>.5){
        p=vec2(dot(p,vec2(-flow.y,flow.x)),dot(p,flow));
        p.x*=2.4-1.1*attr.x;
      }else p.x*=mix(1.74,1.,soft);
      float d=dot(p,p);
      vec4 cloud=texture2D(mist,p*mix(vec2(.34),vec2(.35,.096),sheet)+attr.z+.053*attr.x);
      float noise=cloud.b;
      float alpha=(1.-smoothstep(.013,.246,d))*(1.-attr.x*attr.x);
      alpha*=mix(.74,.39*smoothstep(.36,.63,noise)*(1.-.67*cloud.a),soft);
      if(sheet>.5){
        float haze=(.03+.38*smoothstep(.31,.72,noise))*(1.-.55*cloud.a);
        alpha=haze*(1.-smoothstep(.0,.25,d))*(1.-smoothstep(.0,.77,attr.x));
      }
      vec3 milk=mix(vec3(.42,.81,1.05),vec3(1.57,1.83,1.94),noise);
      gl_FragColor=vec4(mix(milk,vec3(.46,.67,.75)+.83*noise,sheet),alpha);
    }`}),i=new hr(s,c);i.frustumCulled=!1,i.visible=!1,i.name="海沫与飞珠",e.add(i);const l=Object.values(s.attributes);let p=0,d=0,u=0,f=-1/0;s.attributes.meta.onUpload(()=>{u=0});function m(h,g,x,v,y,k,w,z,C,M=!1){const A=p;p=(A+1)%1900,a[A*3]=h,a[A*3+1]=g,a[A*3+2]=x,n[A*3]=v,n[A*3+1]=y,n[A*3+2]=k,r[A*4]=w,r[A*4+1]=C,r[A*4+2]=z,r[A*4+3]=Math.random()+(M?1:0),d=Math.min(1900,d+1),u=Math.min(1900,u+1),f=Math.max(f,r[A*4]+r[A*4+1])}return{add:m,reset(){r.fill(0),p=d=u=0,f=-1/0,i.visible=!1},tick(h){var v,y;if(i.visible=Math.fround(h)<=f+.001,!i.visible){p=d=u=0;return}if(c.uniforms.t.value=h,c.uniforms.scale.value=(y=(v=e.userData.lightTrails)==null?void 0:v.pix)!=null&&y.y?.85/e.userData.lightTrails.pix.y:765,!u)return;s.setDrawRange(0,d);const g=(p-u+1900)%1900,x=Math.min(u,1900-g);for(const k of l)k.clearUpdateRanges(),k.addUpdateRange(g*k.itemSize,x*k.itemSize),u>x&&k.addUpdateRange(0,(u-x)*k.itemSize),k.needsUpdate=!0}}}function Fp(e,t,o,s=o){var B,G,W,Z,H,Q;const a=K3(),n=Rd(o),r=Vd(),c=bd(e,r,n),i=Ld(e,t,r,n,s),l=Bl(256,184),p=Bl(144,122),d=Od(e,r),u=dd(R,n.depth,d),f=e.children.find(K=>K.isDirectionalLight&&K.intensity>2),m=Yn.map(()=>new Te),h=Yn.map(()=>new ho),g=Array.from({length:Fa},()=>new Te),x={...c.uniforms,...u.uniforms,riverMap:{value:a.map},riverOrigin:{value:a.origin},inland:{value:!1},reflection:{value:null},reflectance:{value:0},cityMirror:{value:null},reedShade:{value:null},cityReach:{value:!1},cityPixel:{value:((B=e.userData.lightTrails)==null?void 0:B.pix)??new ho},cityOrigin:{value:new ho},cityWeather:{value:new ho},...i.uniforms,eye:{value:new pe},clockT:{value:0},anchor:{value:n.origin},rider:{value:new pe},swimmer:{value:new Te(0,0,0,0)},track:{value:m},wakeProfile:{value:h},countTrail:{value:0},countImpact:{value:0},impacts:{value:g},undertow:{value:new Te(0,0,0,0)},ripple:{value:r},seaMist:{value:((G=e.userData.weather)==null?void 0:G.seaMist)??new Pe(.283,.42,.522)},floorTex:{value:n.tex},cycle:{value:((W=e.userData.weather)==null?void 0:W.uniforms.cycle)??new Te(1,0,0,8)},weather:{value:((Z=e.userData.weather)==null?void 0:Z.uniforms.weather)??new Te},rainfall:{value:((H=e.userData.weather)==null?void 0:H.uniforms.rainfall)??new Te},bayStorm:{value:0},lightDir:{value:((Q=e.userData.weather)==null?void 0:Q.sun)??((f==null?void 0:f.position.clone())||new pe(-.35,.3,-1)).normalize()}};e.userData.sea={ripple:x.ripple,floorTex:x.floorTex,anchor:x.anchor,cutState:x.cutState,cutAxis:x.cutAxis},e.userData.waterReflection={inland:a,reflection:x.reflection,reflectance:x.reflectance};const v=Sd(e,x.ripple,x.clockT,x.eye),y=Td(e,x),k=new Kt({uniforms:x,vertexShader:Bd,fragmentShader:Wd,side:Ee,toneMapped:!1});rr(Go(k));const w=new lt(l,k);w.frustumCulled=!1,w.renderOrder=4,w.name="照渊海",e.add(w);const z=[],C=[];let M=0,A=0,b=0,$=0,S=0,T=0,j=0,F=0,V=!1,O=0,E=0;const D=Math.random;function R(K,Y,J=M){const te=n.depth(K,Y),ie=1-$t(te/4);let ae=0;for(const{kx:se,kz:le,p:X,h:ee,w:oe}of F2){const re=Math.sin(se*K+le*Y+X-J*oe);ae+=ee*(re+.245*(re*re-.5))}const ne=Nd(K,Y,J);return ne&&(ae+=ne*$t((te-1)/7)*lc(K,Y,x.rider.value,4,33)*lc(K,Y,t.position,1.2,16)),x.cutState.value.x<=0&&x.cutGust.value.x<=0&&(ae+=Ad(K,Y,J,te,x.rider.value,t.position,$t,lc,x.bayStorm.value)),e.userData.tianchui&&(ae*=1-.98*pl(K,0,Y)),i.height(K,Y,te,x.rider.value)+zd(K,Y,J,$t,x.rider.value,t.position)+(1-.92*a.weight(K,Y))*(ae*(1-.69*ie)+.26*ie*Math.sin(te*2.67+J*1.89+Math.sin(.099*K+.17*Y)*.78))}function _(){n.restore(i.reset()),w.geometry=l,d.reset(),u.reset(),y.visible=!1,S=x.bayStorm.value=0,c.clear(),C.length=0,z.length=0,V=!1,T=j=F=0,O=0,x.swimmer.value.z=0,E=0,x.countTrail.value=x.countImpact.value=0}function N(K,Y,J=1){if(n.depth(K,Y)<-.58)return;const te=Math.max(.45,Math.min(23,J));C.length>=Fa&&C.shift(),C.push({x:K,z:Y,t:M,p:te});for(let ie=0;ie<52+53*te;ie++){const ae=D()*B0,ne=D()*te*.54,se=(.4+D())*(2.5+te*.88);d.add(K+Math.cos(ae)*ne,.15,Y+Math.sin(ae)*ne,se*Math.cos(ae),(3+te*1.58)*(.32+D()),se*Math.sin(ae),M,D()<.67?.033+D()*.104:.2+D()*.153*te,.43+D()*(.3+te*.095))}}function I(K,Y,J,te,ie){const ae=Math.cos(Y),ne=Math.sin(Y),se=K.x+ae*J*.107-ne*.392,le=K.z-ne*J*.107-ae*.392;Math.abs(K.y-R(se,le))<.6&&(C.length>=Fa&&C.shift(),C.push({x:se,z:le,t:M,p:.46+.38*te}));const X=86+Math.round(44*te);for(let ee=0;ee<X;ee++){const oe=ee%2?1:-1,re=ee%4<2,ce=D(),de=oe*(2.2+3.7*ce+1.2*te)+J*.55,fe=1.5-Math.min(ie,32)*(.14+.73*D()),ge=(2.5+2.9*(1-ce)+.6*D())*(1+.31*te),me=oe*D()*.085,ue=(D()-.5)*.24;d.add(se+ae*me+ne*ue,K.y+.052,le-ne*me+ae*ue,ae*de+ne*fe,ge,-ne*de+ae*fe,M,(re?.56+D()*.38:.045+D()*.095)*(1+.19*te),Math.min(ge/9.42,.34+.14*D()+.1*te),re)}}function L(K,Y,J,te){const ie=J<.5?-.254:.254,ae=K.x+Math.cos(Y)*ie-Math.sin(Y)*.928,ne=K.z-Math.sin(Y)*ie-Math.cos(Y)*.928,se=R(ae,ne);C.length>=Fa&&C.shift(),C.push({x:ae,z:ne,t:M,p:te?.22:.11});for(let le=0;le<(te?20:10);le++){const X=D()*B0;d.add(ae,se+.08,ne,Math.cos(X)*1.7,1.6+D()*1.1,Math.sin(X)*1.7,M,.015+D()*.045,.24+D()*.13)}}function P(K,Y,J){if((J==null?void 0:J.mode)!=="swim"){x.swimmer.value.z=0,O=0;return}const te=Math.sin(J.facing),ie=Math.cos(J.facing),ae=$t(J.speed/2)*J.glide,ne=$t((J.speed-2)/4);x.swimmer.value.set(te,ie,ae,ne);const se=Math.sin(J.kick*Math.PI*2);if(O+=K*(42+113*ne)*ae*(.41+Math.abs(se)),O<1)return;const le=Y.x+te*.89,X=Y.z+ie*.89,ee=R(le,X)+.049;for(;O>=1;O--){const oe=Math.sign(se)*(.053+.161*D()),re=.47+ne*1.12+D();d.add(le+ie*oe,ee,X-te*oe,te*re+ie*oe*4,.53+D()*(1.12+ne),ie*re-te*oe*4,M,.018+.045*D(),.17+D()*.14)}}function q(K,Y,J,te,ie,ae=!0,ne=!0,se,le){var c1;M=Y;const X=e.userData.tianchui;x.cityReach.value=!!X,x.cityMirror.value=(X==null?void 0:X.mirror.texture)??null,x.reedShade.value=(X==null?void 0:X.reedShade)??null,X&&x.cityOrigin.value.set(X.reach.position.x,X.reach.position.z),x.cityWeather.value.set(X?X.weight*(1-rt.smoothstep(t.position.y,200,540)):0,X?rt.smoothstep(X.time.value,4,15):0),x.clockT.value=Y,x.rider.value.copy(J);const ee=Math.max($t((x.weather.value.w-.42)/.48),$t((x.rainfall.value.x-1)/.8));S=V?rt.damp(S,ee,2.5,K):ee,x.bayStorm.value=rt.smoothstep(S,.02,.98),P(K,J,se),v(t.position),n.follow(t.position.x,t.position.z),a.follow(t.position.x,t.position.z),x.inland.value=a.active,w.geometry=i.update(e.userData.heaven,ae,J)??(ae?l:p);const oe=t.position;y.visible=x.bayStorm.value>0&&Math.abs(oe.x)<264&&oe.z>-44&&oe.z<582&&oe.y<155&&x.cutState.value.x<=0&&x.cutGust.value.x<=0;const re=y.geometry.attributes.position.count;y.geometry.setDrawRange(0,ae?re:re/2),V||(A=J.x,b=J.z,V=!0);const ce=J.x-A,de=J.z-b,fe=Math.hypot(ce,de),ge=fe<=Math.max(50,ie?cr(K):K*580),me=ge?Math.max(fe/Math.max(.005,K),Math.hypot(te.x,te.z)):0,ue=ie?1:$t((me-42)/128),ve=(se==null?void 0:se.mode)==="zhaoye",ye=ve?((c1=se.size)==null?void 0:c1.call(se,"zhaoye"))??1:0,Ce=J.y-(ve?4.5:0),je=R(J.x,J.z,Y),qe=1-$t((Ce-je-1.14)/(3.5+ue*1.86)),_e=X?pl(J.x,J.y,J.z)*(1-$t((me-8)/20)):0,St=$t(me/37),ln=ye*(.33*(1-ue)+.4*(1-St)),zt=qe*(ne?1:.29)*(1-.74*_e)*(.28+.72*St+ue*1.11+ln)*$t(me/7)*$t((n.depth(J.x,J.z)+.12)*1.4);ge||(z.length=0,u.reset(),E=0);const _t=ce/Math.max(1e-5,fe),Ft=de/Math.max(1e-5,fe),mt=ge&&zt>.04&&fe>.002,ps=mt&&ne,br=(T*Ft-j*_t)/Math.max(.001,K);for(F=ps?rt.lerp(F,rt.clamp(br/1.55,-1,1),1-Math.exp(-12*K)):0,T=ps?_t:0,j=ps?Ft:0;z.length&&Y-z[z.length-1].t>3.65;)z.pop();(!z.length||Math.hypot(J.x-z[0].x,J.z-z[0].z)>.48)&&(z.unshift({x:J.x,z:J.z,t:Y,p:zt,turn:F,dragon:ye}),z.length>820&&z.pop());const zr=(3.65+6.95*ue+5.5*ye)*Math.min(1,zt*1.62);E+=((mt?zr:0)-E)*(1-Math.exp(-K*21));const Ha=mt?E:0,r1=Math.min(.121,Ha/Math.max(16,me));let Ya=J.x+_t*Ha,Qa=J.z+Ft*Ha,ti=0,kr=zt,Mr=F,Sr=ye;m[0].set(Ya,Qa,ti,zt),h[0].set(F,ye);let Us=1,Ar=0;for(let Ko=0;Ko<z.length&&Us<Yn.length;Ko++){const gt=z[Ko],Un=Math.hypot(gt.x-Ya,gt.z-Qa);if(Un>1e-4)for(;Us<Yn.length&&Yn[Us]<=Ar+Un;){const fn=(Yn[Us]-Ar)/Un;h[Us].set(Mr+(gt.turn-Mr)*fn,Sr+(gt.dragon-Sr)*fn),m[Us++].set(Ya+(gt.x-Ya)*fn,Qa+(gt.z-Qa)*fn,ti+(Y-gt.t+r1-ti)*fn,kr+(gt.p-kr)*fn)}Ar+=Un,Ya=gt.x,Qa=gt.z,ti=Y-gt.t+r1,kr=gt.p,Mr=gt.turn,Sr=gt.dragon}x.countTrail.value=Us;const q2=ve&&!se.transition&&ye>.99?le:null,L2=u.update(K,Y,J,q2,se==null?void 0:se.epoch,ae);if(ne&&mt){const Ko=Math.min(190-L2,Math.ceil(fe*(ae?22:14)*Math.min(1,zt)*(1+.36*ye)));for(let gt=0;gt<Ko;gt++){const Un=(gt+D())/Ko,fn=D()<.5+.28*F?1:-1,oi=fn*F,ni=ne&&D()<.43+.08*oi,l1=(5.4+7.4*D())*fn*(1+.82*ue+.47*oi+.82*ye),N2=(4.6+D()*(ni?6.6:10))*zt**.81*(1+.65*oi+.4*ye),f1=E*(.03+(.36+.18*ye)*D()),u1=D(),d1=fn*(.91+.44*u1+1.06*ue+(3.5+1.6*u1+1.45*ue)*ye),V2=je+($-je)*Un+(.39+D()*.45+.26*oi+.68*ye)*zt,R2=ni?(.8+D()*.75)*Math.min(1.16,zt):.012+D()*.047;d.add(J.x-ce*Un+Ft*d1+f1*_t,V2,J.z-de*Un-_t*d1+f1*Ft,Ft*l1-3.16*_t,N2,-_t*l1-3.16*Ft,Y-Un*K,R2*(1+(ni?1.3:1.8)*ye),.25+.23*D()+ue*.08+.1*ye,ni)}}for(A=J.x,b=J.z,$=je;C.length&&Y-C[0].t>3.62;)C.shift();x.countImpact.value=C.length,C.forEach((Ko,gt)=>g[gt].set(Ko.x,Ko.z,Y-Ko.t,Ko.p)),c.tick(Y),d.tick(Y)}return{update:q,reset:_,height:R,paddle:L,waterStep:I,impact:N,strike:(K,Y,J,te,ie=0,ae=0)=>c.strike(K,Y,J,te,ie,ae,M),clearSurges:c.clear,gravity(K){K&&!K.aerial&&K.t>1.12&&K.t<7.08?x.undertow.value.set(K.center.x,K.center.z,K.t,K.inflow.scale):x.undertow.value.w=0},waveStats:c.stats,sweepStats:u.stats,refresh:n.refresh}}const Wl=1.15,Ol=1.28,Up={scale:.44,depth:23,height:1.24},i1={silk:{name:"金丝绞杀",hit:.95,effect:"rain",radius:1},unity:{name:"万剑归一",hit:1.25,effect:"great",radius:.72},thunder:{name:"辟邪神雷",hit:1.12,effect:"nova",radius:1.15},press:{name:"剑阵镇压",hit:1.34,effect:"nova",radius:1.09}},Ed=Object.keys(i1);function Ip(e,t){return{phase:"raise",age:0,t:0,lift:0,origin:e.clone(),forward:t.clone(),goal:e.clone(),center:e.clone(),power:1,radius:96,kind:null,hit:0,target:null,weak:!1,landed:!1,queued:null,pulse:0}}function qp(e,t,o,s,a=1){return!e||e.target?!1:(e.power=a,e.weak=s,e.radius=Math.min(178,Math.max(96,66+e.origin.distanceTo(t)*.34)),Gd(e,t,o),!0)}function Gd(e,t,o){e.goal.copy(t),e.target=o,e.center.copy(t),o!=="air"&&o!=="boss"&&(e.center.y+=e.radius*.44)}function Lp(e,t){return!e||!e.target||e.kind||e.queued||!Ed.includes(t)?!1:(e.queued=t,!0)}function Np(e,t,o,s,a,n){return!e||(e.age+=t,e.t+=t,(e.phase==="raise"||e.phase==="hold")&&(e.origin.copy(o),e.target||e.forward.copy(s),e.phase==="raise"&&e.t>=Wl&&(e.phase="hold",e.t-=Wl),e.phase==="hold"&&e.target&&(e.phase="cast",e.t=0)),e.phase==="cast"&&e.t>=Ol&&(e.phase="field",e.t-=Ol),e.phase==="field"&&e.t>=.21&&e.queued&&(e.phase="finish",e.kind=e.queued,e.queued=null,e.hit=i1[e.kind].hit,e.t=0),e.target==="boss"&&!e.landed&&(e.goal.copy(a),e.center.copy(a)),e.phase==="finish"&&(!e.landed&&e.t>=e.hit&&(e.landed=!0,n(e)),e.t>=e.hit+1.25))?null:e}function Vp(e,t,o,s){for(const a of e)t<a.at&&o>=a.at&&s(a)}function Rp(e,t,o){return Array.from({length:e},(s,a)=>{const n=a===e-1,r=0,c=n?t:r+t*(.83+.17*a/8),i=n?0:3.6;return{delay:r,duration:c-r,at:c,main:n,x:i*Math.cos(a*2.4),z:i*Math.sin(a*2.4),r:n?Gl.nine.r:5}})}const Bp=Array.from({length:19},(e,t)=>{const{life:o,r:s}=Gl.stars;if(!t)return{x:0,z:0,at:o,r:s,main:!0};const a=t<=6,n=a?o+.1+(t-1)*.14:1.12+(t-7)*.381%1.61,[r,c]=G2(t-1,a?s:s*.72);return{x:r,z:c,at:n,r:s*(a?.39:.23),large:a}}),Wp=Array.from({length:6},(e,t)=>({at:3.15+t*.4,x:t%2?28:-28,z:28-(t>>1)*28,r:52+t*4})),Op=Array.from({length:9},(e,t)=>{const o=t*2*Math.PI/9;return{at:5.44+t*.092,x:123*Math.cos(o),z:-123*Math.sin(o),r:72}});function wr(e,t,o,s,a,n,r=0){return Array.from({length:e},(c,i)=>{const l=(i*.618034+.435)%1,p=s+l*a;return{x:p*Math.cos(i*2.4),z:r+p*Math.sin(i*2.4),at:t+l*o,r:n}})}const Ep=wr(74,5.75,.35,36,88,13),Gp=wr(34,5.93,.17,65,0,17),Zd=[2.34,4.33,5.63],Xd=wr(17,0,.1,140,128,29,-129),Zp=Zd.flatMap(e=>Xd.map(t=>({...t,at:t.at+e}))),Xp=wr(18,4.62,.27,68,84,28),I2=[{count:12,start:0,omega:4.86,r:13,length:5.4},{count:24,start:12,omega:-3.74,r:21,length:8.4},{count:36,start:36,omega:2.26,r:34.6,length:16.4}],Kd=e=>.28+.34*e,Hd=(e,t,o)=>t*2*Math.PI/I2[e].count+(o-.66)*(e===1?-1:1),Yd=e=>[(.618034*e+.435)%1,(.754878*e+.128)%1,(.389921*e+.697)%1];function Kp(e,t){const{hit:o}=i1[e],s=(a,n,r,c)=>({x:t*a*Math.cos(n),z:t*a*Math.sin(n),at:o*r,r:c*t});return e==="press"?I2.flatMap(({count:a},n)=>Array.from({length:a},(r,c)=>s(Kd(n),Hd(n,c,1),1,.124))):e==="thunder"?Array.from({length:27},(a,n)=>{const[r,c]=Yd(n+3);return s(.1+1.12*c,r*2*Math.PI,.74+.24*c+1/4.4,.2)}):[]}export{Fu as $,Fp as A,bs as B,_f as C,l3 as D,M3 as E,Nt as F,fu as G,kp as H,go as I,rs as J,Ds as K,Ec as L,Df as M,zp as N,Al as O,zs as P,Gc as Q,js as R,gr as S,H0 as T,F0 as U,Lt as V,ot as W,v2 as X,Wf as Y,Mp as Z,Y0 as _,pp as a,pl as a$,Sp as a0,jp as a1,Nd as a2,Pp as a3,Ap as a4,fp as a5,Sn as a6,lp as a7,I3 as a8,w3 as a9,I2 as aA,Ed as aB,dp as aC,up as aD,V3 as aE,Op as aF,Wp as aG,Ep as aH,Gp as aI,Xd as aJ,Zd as aK,Xp as aL,Zp as aM,Vp as aN,Up as aO,Hd as aP,Kd as aQ,Yd as aR,bp as aS,Ir as aT,rp as aU,Ua as aV,of as aW,Tp as aX,xp as aY,sf as aZ,yp as a_,n1 as aa,v1 as ab,ip as ac,sp as ad,af as ae,C3 as af,ap as ag,xe as ah,we as ai,M0 as aj,be as ak,Cp as al,Tu as am,$p as an,Pt as ao,Lu as ap,Yf as aq,Y4 as ar,Ue as as,y4 as at,w4 as au,b4 as av,tp as aw,Wl as ax,Ol as ay,i1 as az,vp as b,op as b0,Rp as b1,tn as b2,_p as b3,cp as b4,Bc as b5,Ip as b6,Rc as b7,mp as b8,Lp as b9,qp as ba,Kp as bb,Np as bc,Gd as bd,hp as c,gp as d,Ge as e,np as f,x3 as g,ep as h,nf as i,wp as j,Yi as k,c0 as l,Xt as m,Hi as n,Tf as o,dt as p,A2 as q,Ki as r,_0 as s,Y3 as t,H3 as u,M2 as v,gd as w,pd as x,Bp as y,Dp as z};
