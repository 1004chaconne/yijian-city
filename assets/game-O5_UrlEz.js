var V6=Object.defineProperty;var D6=(e,t,o)=>t in e?V6(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Sr=(e,t,o)=>D6(e,typeof t!="symbol"?t+"":t,o);import{G as F3,H as I6,I as y5,c as w5,J as b5,j as R6,K as k5,p as o3,L as n3,M as Q6,N as _6,l as Qt,O as r1,P as Jl,Q as Nc,R as Jr,S as s3,T as F6,U as Ui,V as W6,X as E6,Y as wd,Z as bd,_ as B6,$ as O6,a0 as K6,a1 as kd,a2 as H6,o as W3,r as M5,a3 as be,a4 as T0,a5 as Wc,a6 as g1,a7 as m1,a8 as z5,a9 as R0,aa as Xe,ab as je,ac as Rs,ad as Qs,ae as Vs,af as Co,ag as lt,ah as ct,ai as Ds,aj as Vl,ak as Q0,al as G0,am as Ot,an as fa,ao as e2,ap as U6,aq as Ni,h as S5,w as A5,ar as Md,as as N6,at as Z6,au as Y6,av as G6,aw as t2,ax as X6,m as J6,ay as eh,az as th,aA as oh,aB as nh,aC as sh,aD as ah,aE as zd,aF as ih,aG as rh,aH as ch,aI as Sd,aJ as lh,aK as fh,aL as dh,aM as Gn,t as uh,aN as ph,aO as hh,aP as gh,aQ as mh,aR as uf,aS as pf,aT as Ad,aU as vh,n as xh,aV as yh,aW as wh,aX as yl,aY as bh,aZ as kh,a_ as Td,a$ as Mh,b0 as zh,b1 as hf,b2 as Sh,b3 as Ah,b4 as Th,b5 as qh,b6 as Ch,b7 as jh,b8 as wl,b9 as $h,ba as Ph,bb as Lh,bc as Vh,bd as Dh,be as Ih,bf as qd,bg as Rh}from"./index-QZw2uPju.js?v=27";import{D as ta,E as Zi,F as Yo,G as Qh,H as _h,W as ln,m as M0,I as Pt,S as Fh,J as fn,K as Wh,R as Eh,L as gf,n as a3,M as xi,C as mf,N as Bh,O as T5,P as cs,Q as A2,T as Oh,U as Kh,X as T2,Y as E3,Z as q5,_ as c1,$ as B3,a0 as Cd,a1 as Hh,a2 as Uh,a3 as Nh,a4 as Zh,a5 as Yh,B as v1,a6 as C5,a7 as o2,a8 as Gh,V as jd,a9 as $d,aa as Ac,ab as j5,ac as Xh,ad as Jh,ae as e8,af as t8,ag as o8,ah as Se,ai as zt,aj as mo,ak as Ue,al as n8,am as $5,an as P5,ao as yt,ap as s8,aq as a8,ar as i8,as as xo,at as r8,au as c8,av as l8,l as Pd,aw as f8,ax as L5,ay as O3,az as l1,aA as Di,aB as K3,aC as d8,aD as u8,aE as i3,aF as Dl,aG as e1,aH as r3,aI as c3,aJ as Ld,aK as vf,aL as l3,aM as p8,aN as Il,aO as f1,aP as h8,aQ as g8,aR as m8,aS as v8,aT as x8,aU as y8,aV as Vd,aW as w8,aX as Dd,y as Id,s as b8,aY as Rd,aZ as Qd,a_ as k8,i as M8,a$ as _d,b0 as z8,b1 as S8,b2 as Fd,b3 as A8,b4 as T8,b5 as q8,b6 as C8,o as j8,b7 as $8,b8 as Wd,b9 as P8,ba as L8,bb as V8,bc as D8,bd as I8}from"./projectileHits-Bc1U3p-u.js?v=23";import{b as ao,B as _t,a as Oe,g as wt,G as St,aw as R8,ax as f3,n as st,o as ai,V as Ce,t as q0,l as jo,M as De,P as Kt,a2 as gn,h as or,a5 as V5,a0 as D5,$ as I5,af as R5,m as Zc,j as Je,e as _s,O as Yc,al as Ec,am as q2,ai as jn,E as M1,i as H3,ay as Ed,az as Q8,a8 as _8,J as F8,k as ma,aA as Oa,aB as U3,aC as N3,T as W8,ah as Z3,ab as Rl,c as Y3,f as Bn,Q as Qo,A as Gc,au as Q5,as as G3,aj as _5,aD as E8,d as B8,a1 as On,aa as C2,aq as F5,S as O8,ac as X3,C as W5,p as ei,Z as j2,q as $2,r as P2,aE as K8,aF as H8,K as n2,x as U8,y as N8,z as Z8,H as Y8,ak as G8}from"./three-BUBko260.js?v=20";import{createFoley as X8}from"./foley-LL-EZ9Ol.js?v=20";const J8=null,Y1=null,E5="zhaoyuan.mapNames";let ha=ta;var m5,v5;try{const e=(v5=(m5=globalThis.window)==null?void 0:m5.localStorage)==null?void 0:v5.getItem(E5);(e==="original"||e==="local")&&(ha=e==="original")}catch{}const e7=()=>ha;function t7(e){var t;ha=!!e;try{typeof window<"u"&&((t=window.localStorage)==null||t.setItem(E5,ha?"original":"local"))}catch{}}const B5=new Map(Yo.map(e=>[e.name,e])),o7=new RegExp([...B5.keys()].join("|"),"g");function Xc(e){if(!e.reference)return e.name;const t=e.reference.split(" · ");return e.name==="叠霄城"?"天星城":/^\d+$/.test(t.at(-1))||t.at(-1).startsWith("其")?t.join("·"):t.at(-1)}function n7(e){const t=Xc(e),o=/·(?:\d+|其.+)$/.test(t),n=/驿路|宗派|西缘|山道|村镇|属地|边地|屯田|水路|绿洲|驼道|聚落|南缘|会聚地|营地|互市|湿地|祭场|牧场|商路|山乡|内陆|江道/.test(t),i=o?"岛序":n?"区域代称":"对照";if(!ha)return i+"　"+e.reference;const s=o||n?i:e.reference!==t?e.reference:"";return`《${F3}》　`+e.name+(s?"　｜　"+s:"")}function So(e){const t=e.site??e;return ha?Xc(t):t.name}function nr(e){return Zi[e]?ha?Zi[e][1].split(" · ")[0]:Zi[e][0]:""}const O5=()=>ha?"五里沟行迹":"白栎行迹",d3=e=>ha?e.replace(o7,t=>Xc(B5.get(t))):e;function s7(e,t){return[e.name,Xc(e),e.reference,...Zi[e.region].slice(0,2),e.type,e.terrain,e.building,e.life,d3(e.terrain+e.building+e.life)].some(o=>o.includes(t))}const{sin:o0,cos:yo,abs:s2,sqrt:K5,PI:qo,max:a7,min:i7}=Math,ra=2*qo,Ar=(e,t,o)=>new Ce(e,t,o),Vn=16117461,X0=16760392,Ga=1337963,sr=10170402,Bc=5447449,$i=(e,t,o)=>e+(t-e)*o,ar=e=>()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;class ls{constructor(){Sr(this,"xyz",[]);Sr(this,"tint",[]);Sr(this,"indices",[]);Sr(this,"parts",[])}mark(t="beam"){var i;const o=((i=this.parts.at(-1))==null?void 0:i.end)||0,n=this.xyz.length/3;n>o&&this.parts.push({first:o,end:n,kind:t})}patch(t,o,n,i){const s=this.xyz.length/3,r=new ao(i);for(let a=0;a<=o;a++)for(let c=0;c<=t;c++){const[f,l,d,u,m=1]=n(c/t,a/o);if(this.xyz.push(f,l,d),u!==void 0&&r.set(u),this.tint.push(r.r*m,r.g*m,r.b*m),c&&a){const p=s+(a-1)*(t+1)+c-1,g=p+t+1;this.indices.push(p,p+1,g,g,p+1,g+1)}}}beam(t,o,n,i,s=n,r=6){const a=Ar(...o).sub(Ar(...t)).normalize(),c=Ar().crossVectors(a,s2(a.y)>.98?Ar(1,0,0):Ar(0,1,0)).normalize(),f=Ar().crossVectors(a,c);this.patch(r,1,(l,d)=>{const u=yo(ra*l)*$i(n,s,d),m=o0(ra*l)*$i(n,s,d);return[$i(t[0],o[0],d)+c.x*u+f.x*m,$i(t[1],o[1],d)+c.y*u+f.y*m,$i(t[2],o[2],d)+c.z*u+f.z*m]},i)}box(t,o,n,i,s,r,a){const c=[i*.5,s*.5,r*.5],f=[t,o,n];for(let l=0;l<3;l++)for(let d of[-1,1])this.patch(1,1,(u,m)=>{const p=f.slice();return p[l]+=d*c[l],p[(l+1)%3]+=(u*2-1)*c[(l+1)%3],p[(l+2)%3]+=(m*2-1)*c[(l+2)%3],p.push(a,l===1&&d<0?.52:1),p},a)}orb(t,o,n,i,s,r,a,c=7,f=5){this.patch(c,f,(l,d)=>[t+i*yo(l*ra)*o0(qo*d),o-s*yo(qo*d),n+r*o0(l*ra)*o0(qo*d),a,.68+.44*d],a)}finish(t,o,n,i=!0){const s=new _t;s.setAttribute("position",new Oe(this.xyz,3)),s.setAttribute("color",new Oe(this.tint,3)),s.setIndex(this.indices),s.computeVertexNormals();const r=new wt(s,n);return r.castShadow=i,r.receiveShadow=!0,r.name=o,t.add(r),r}}function u3(e,t,o,n){e.beam([t,o+1.15,n],[t,o+.39,n],.028,X0),e.orb(t,o,n,.37,.56,.37,16765566,8);for(const i of[-1,1])e.beam([t,o+i*.38,n],[t,o+i*.51,n],.3,Bc,.19,8);for(let i=0;i<8;i++)e.beam([t+.26*yo(i*qo/4),o+.4,n+.26*o0(i*qo/4)],[t+.26*yo(i*qo/4),o-.4,n+.26*o0(i*qo/4)],.025,X0,.024,4);e.beam([t,o-.49,n],[t,o-1.18,n],.035,sr,.085)}function p3(e,t,o,n,i){const s=(r,a,c,f,l=c)=>e.beam([t,n+r,o],[t,n+a,o],c,f,l,14);s(0,i,.33,sr,.28),s(0,.43,.62,Vn,.5),s(.43,.93,.45,Ga,.37);for(let r of[.42,.55,.86,i-1,i-.73])s(r,r+.092,.46,X0);for(let r=0;r<3;r++){const a=.94+r*.59;e.box(t,n+i-.68+r*.25,o,a,.25,a,r===1?sr:Ga),e.box(t,n+i-.6+r*.25,o,a+.04,.057,a+.04,X0)}}function h3(e,t,o,n,i,s,r){for(let a=0;a<=r;a++){const c=a/r,f=a%3===0?.12:.055;e.box(t+i*c,o+.55,n+s*c,2*f,1.14,2*f,sr),a%3===0&&e.orb(t+i*c,o+1.22,n+s*c,.14,.21,.14,X0,6,4)}for(const a of[.2,1.06])e.box(t+i/2,o+a,n+s/2,s2(i)+.12,.13,s2(s)+.12,Bc)}function r7(e,t){const o=(a,c,f=0)=>{const l=2*a-1,d=.34+c*7.48,u=l*d,m=d,p=8.36+4.52*(1-c)**2+.64*(1-c)+1.42*l**6*c**3+f;return[[u,p,m],[m,p,-u],[-u,p,-m],[-m,p,u]][t]};e.patch(32,12,o,1198429),e.patch(22,8,(a,c)=>o(a,c,-.27),Bc);for(let a=0;a<32;a++){const c=a/32,f=o(c,1),l=o((a+1)/32,1);for(let d=0;d<6;d++)e.beam(o(c,d/6,.07),o(c,(d+1)/6,.07),.027+d*.015,a%3?2653059:3437706,.04+d*.015,4);e.beam(f,l,.18,Ga),e.beam(o(c,1,-.24),o((a+1)/32,1,-.24),.085,X0),e.beam(o(c,.77,-.38),o(c,1,-.37),.09,sr),e.orb(f[0],f[1]-.1,f[2],.148,.165,.148,X0,6,3)}for(let a=0;a<12;a++)e.beam(o(0,a/12,.18),o(0,(a+1)/12,.18),.195,Ga),e.beam(o(0,a/12,.39),o(0,(a+1)/12,.39),.068,X0);const[i,s,r]=o(0,1,.18);e.beam([i,s,r],[i*1.09,s+1.62,r*1.09],.25,X0,.018,9),e.orb(i,s+.45,r,.3,.39,.3,X0),e.mark("tile")}function c7(e,t){const o=new St;o.name="听瀑水榭",o.position.set(18,1.85,32),o.rotation.y=-.24,e.add(o);const n=new ls;n.box(0,.06,0,12,.56,12,12107707),n.box(0,.37,0,12.4,.17,12.4,Vn),n.box(0,.66,0,12.12,.47,12.12,Bc),n.box(0,1,0,12.8,.31,12.8,Vn);for(let c of[-4,4])for(let f of[-4,4])n.beam([c,-5,f],[c,.3,f],.52,sr,.47,10);n.mark("base");for(const c of[-4,4])for(const f of[-4,4])p3(n,c,f,1.15,6.34),n.mark("post"),u3(n,c*1.48,6.35,f*1.48),n.mark("rail");for(let c of[-1,1]){h3(n,-5.94,1.17,5.84*c,3.5,0,6),h3(n,2.44,1.17,5.84*c,3.5,0,6),n.mark("rail");for(let f=0;f<2;f++){const l=(d,u,m,p,g,v,k)=>f?n.box(m,u,d,v,g,p,k):n.box(d,u,m,p,g,v,k);l(0,7.55,4*c,11,.65,.53,Bc),l(0,7.51,4.01*c,9.3,.41,.57,Ga);for(let d of[7.2,7.81])l(0,d,4*c,10,.093,.59,X0);for(let d=-9;d<=9;d++)l(d*.46,7.51,4*c,.12,.236,.61,X0);for(let d of[-1,1])for(let u=0;u<4;u++)l(d*(3.62-.26*u),6.48+u*.215,c*4,.54,.23,.41,u%2?Ga:X0);n.mark()}for(let f of[-1,1])n.patch(14,18,(l,d)=>{const u=2.55-2.28*Math.exp(-((d-.74)**2)/.026)-.81*d;return[c*(3.78-l*u-.41*o0(qo*d)),7.22-6*d+.17*l*o0(qo*d),f*(4.24+.16*o0(19*l)+.6*d**2+.14*yo(6*d+l)),l<.1||l>.94?X0:10283483,1+.23*yo(19*l)]},13299690),n.mark("rail")}for(let c=0;c<4;c++)r7(n,c);n.orb(0,13.37,0,.69,.33,.69,Ga),n.orb(0,13.83,0,.37,.43,.37,X0),n.beam([0,14.11,0],[0,15.65,0],.24,X0,.009),n.mark();const i=n.finish(o,"琉璃攒尖顶与斗拱",t),s=new ls;s.beam([0,0,0],[0,-1.44,0],.041,X0),s.orb(0,-1.65,0,.59,.53,.59,12220212,12),s.beam([0,-1.65,0],[0,-2.67,0],.59,3962478,.78,16);for(let c of[1.7,2.36,2.64])s.beam([0,-c,0],[0,-c-.1,0],.87-.21*(2.64-c),X0,.88-.21*(2.64-c),16);const r=s.finish(o,"悬钟",t);return r.position.y=7.5,{damage:Qh(o,i,r,n.parts,()=>0,()=>{},ar),frame:i}}const H5=e=>3+10.6*(1-((e-12)/25)**2)**2;function l7(e,t,o){const n=(s,r,a)=>[-13+s*50,H5(-13+s*50)+a,-14+r],i=s=>-1.67-4.5*(2*s-1)**8;for(let s=0;s<10;s++){const r=a=>(s+a)/10;for(const a of[-1,1]){e.patch(8,1,(f,l)=>n(r(f),a*2.5,l*i(r(f))),13818834);for(let f=s*2;f<(s+1)*2;f++){const l=f/20,d=(f+1)/20;for(let u=0;u<2;u++){const m=l+.025*u;for(const p of[-1.5,-.27,.07,1.2])e.beam(n(m,a*2.55,p),n(m+.025,a*2.55,p),p===1.2?.11:.158,Vn)}e.patch(2,1,(u,m)=>n($i(l,d,u),a*2.44,.14+m*.69),f%2?13030604:12438468),e.orb(...n(l+.025,a*2.46,.52),.47,.28,.135,Vn)}for(let f=s*2;f<(s+1)*2+(s===9?1:0);f++){const[l,d,u]=n(f/20,a*2.47,0);e.box(l,d+.68,u,.29,1.37,.29,Vn),e.box(l,d+1.35,u,.39,.17,.39,Vn),e.orb(l,d+1.62,u,.18,.285,.18,Vn)}const c=r(a===1?1:0);e.patch(1,1,(f,l)=>n(c,5*f-2.5,l*i(c)),10793898)}e.patch(8,1,(a,c)=>n(r(a),5*c-2.5,i(r(a))),9543324),e.patch(8,1,(a,c)=>n(r(a),5*c-2.5,0),Vn);for(let a=s*4;a<(s+1)*4+(s===9?1:0);a++)e.beam(n(a/40,-2.5,.002),n(a/40,2.5,.002),.022,10594709);(s===0||s===9)&&e.box(s===0?-14:38,0,-14,4,6.1,6.3,Vn),o(t[s])}}function f7(e,t,o){for(let n=0;n<6;n++){const i=-12+n*8,s=n===0?-13.25:i,r=n===5?37.25:i+8,a=(s+r)*.5;e.box(27,-.41,a,7.5,5.95,r-s,10596010),e.box(27,2.78,a,8,.52,r-s,Vn),n===0&&e.box(32,2.7,-13,11,.68,7,Vn),o(t[n]);const c=n===0?-14:i,f=n===5?38:i+8;for(const l of[-1,1]){const d=27+l*2.65;p3(e,d,i,3,5.71),l<0&&u3(e,d-1.25,7.71,i),(n<5||l>0)&&h3(e,d,3,i,0,8,12),n===5&&(p3(e,d,i+8,3,5.71),l<0&&u3(e,d-1.25,7.71,i+8)),o(t[n]),e.box(d,8.79,(c+f)*.5,.52,.69,f-c,sr),e.box(d,8.83,(c+f)*.5,.57,.33,f-c,Ga);const u=(m,p,g=0)=>{const v=$i(c,f,p);return[27+4.8*m*l,9+2.79*(1-m)**2+1.18*((v-12)/26)**12*m**3+g,v]};e.patch(10,7,(m,p)=>u(m,p),1791847);for(let m=0;m<(n===5?14:13);m++)for(let p=0;p<5;p++)e.beam(u(p/5,m/13,.05),u((p+1)/5,m/13,.05),.092,3309444,.092,4);for(let m=0;m<7;m++)e.beam(u(1,m/7),u(1,(m+1)/7),.117,X0);o(t[n])}e.beam([27,11.8,c],[27,11.8,f],.19,X0),o(t[n])}}function d7(e,t,o){const n=new ls,i=Array.from({length:10},()=>o.section("bridge")),s=Array.from({length:6},()=>o.section("gallery")),r=o.batch(n);l7(n,i,r),f7(n,s,r);const a=n.finish(e,"玉带桥与连廊",t);r.bindMesh(a);const c=(f,l)=>f[a7(0,i7(f.length-1,Math.floor(l)))];return{...c7(e,t),walks:a,bridgeUp:f=>!c(i,(f+13)/5).down,galleryUp:f=>!c(s,(f+12)/8).down}}function U5(e,t){const o=new ls,n=new ls,i=1581622,s=16775661;o.orb(0,0,0,.31,.33,.85,s,14,9);const r=[[0,.05,-.43],[0,.19,-.73],[0,.39,-.88],[0,.67,-1.26],[0,.77,-1.53]];for(let l=0;l<4;l++)o.beam(r[l],r[l+1],.175-.024*l,l===0?s:i,.151-.024*l,10);o.beam([0,.4,-.82],[0,.817,-1.48],.08,s,.071),o.orb(0,.78,-1.55,.125,.119,.21,s,10,6),o.orb(0,.858,-1.54,.105,.076,.165,15539236,10,5),o.beam([0,.78,-1.67],[0,.746,-2.21],.074,15186280,.009);for(let l of[-1,1]){o.orb(l*.095,.78,-1.604,.043,.056,.1,i),o.beam([.134*l,-.076,.32],[.151*l,-.231,1.84],.031,i,.021);for(let d=-1;d<=1;d++)o.beam([.151*l,-.231,1.84],[.151*l+.062*d,-.294,2.061],.018,i,.008,4);o.beam([.13*l,.12,.45],[.18*l,-.01,1.26],.165,i,.013,7)}n.patch(9,4,(l,d)=>[1.74*l,.24*o0(l*qo)+.03*d,-.46-.18*o0(l*qo)+.22*l+d*(.94-.44*l)],s);for(let l=0;l<20;l++){const d=l/19;n.patch(2,5,(u,m)=>[.04+d*1.55+(.11+.69*d**3)*m+.104*(u*2-1)*o0(m*qo)**.65,.248*o0(d*qo)-.18*m*m+.084*u,-.27+.07*d+(1.23-.58*d)*m-.32*m*d**5,l>11?i:s,.64+.36*u])}const a=o.finish(e,"丹顶仙鹤",t),c=n.finish(a,"飞羽·右",t),f=c.clone();return f.name="飞羽·左",f.scale.x=-1,a.add(f),(l,d)=>{const u=l*.33-.49,m=-3+17*o0(u),p=34+17*yo(u),g=3.4*Math.exp(-((d.x-m)**2+(d.z-p)**2)/51);a.position.set(m,3.6+1.86*o0(u*2+.63)+g,p),a.rotation.set(.08*o0(2*u),u-qo/2,-.19),a.scale.setScalar(1.46),c.rotation.z=.16+.91*yo(l*4.4)*(.7+.3*yo(l*1.51)),f.rotation.z=-c.rotation.z}}function g3(e,t,o,n,i,s,r){const a=s?13:7,c=r()*ra;for(let f=0;f<a;f++){const l=c+2.399*f,d=1-f/a;e.patch(2,s?4:3,(u,m)=>{const p=(2*u-1)*i*.275*o0(qo*m)**.7,g=i*m*(.31+d*(s?.93:.53)),v=i*m*(1.06-.7*d+.29*m**2)+.24*s2(p);return[t+g*yo(l)-p*o0(l),o+v,n+g*o0(l)+p*yo(l),m<.16?15299986:m<.37?16761033:16775923,.91+.31*m]})}s&&e.orb(t,o+.29*i,n,.24*i,.19*i,.24*i,16433473,8)}function u7(e,t,o,n,i,s,r){const a=ar(400+t),c=(m,p,g)=>{for(let v=0;v<g;v++){const k=a()*ra,C=K5(a())*p*i,q=a();r.push(m[0]+C*yo(k),m[1]+(.83*q-.19)*i,m[2]+C*o0(k),(.35+.64*a())*i,q*.6+a()*.4)}},f=(m,p,g)=>[t+i*m,o+i*p,n+i*g],l=8611408,d=[f(0,-1,0),f(-1.5,3,.68),f(-.3,6,.44),f(-1.4,8,.75),f(-3.2,10.07,.06)];for(let m=1;m<4;m++){const p=(.93-.17*m)*i;e.orb(...d[m],p,p*1.08,p,l,12,7)}for(let m=0;m<4;m++)e.beam(d[m],d[m+1],(.88-.17*m)*i,l,(.71-.17*m)*i,11);for(let m=0;m<7;m++)e.beam(f(0,.5,0),f(3*yo(m*2.39),-1,3*o0(m*2.39)),.56*i,l,.16*i);const u=(m,p,g,v,k,C)=>{const q=[m[0]+yo(p)*g,m[1]+v,m[2]+o0(p)*g];if(e.beam(m,q,k,l,k*.63,C?7:4),C)for(let z of[-1,1])u(q,p+z*(.23+s()*.8),(.57+.24*s())*g,(s()-.23)*g*.6+.15,k*.57,C-1);else c(q,1.37,29),c(m,.83,18),g3(e,...q,(.35+.28*s())*i,!1,s),e.beam(q,[q[0]-.24*i,q[1]+.16*i,q[2]+.18*i],.082*i,9550914,.02*i,4),s()<.57&&g3(e,...m,(.16+.21*s())*i,!1,s)};for(let m=0;m<9;m++)u(d[2+m%3],m===0?qo:m*2.399,(3.1+1.37*s())*i,(.84+s()*1.67)*i,.355*i,3)}function p7(e,t,o,n,i,s){const r=new ls,a=new ls,c=[],f=i.batch(r),l=i.batch(c,5),d=i.batch(a);for(const[k,[C,q,z,T]]of[[20,2.2,43,1.12],[-17,2.8,-14,.81]].entries()){const b=i.section("trees",s[k]);u7(r,C,q,z,T,o,c),f(b),l(b)}const u=N5(e,c,!0);l.bindMesh(u);for(const[k,C,q]of[[6,55,3.2],[-6,51,2.3],[13,42,2.76],[10,22,2.2],[-19,29,6],[-12,-6,3.37],[26,-4,4],[15,62,4],[-7,60,2.55],[-26,2,4.27]]){for(let z=0;z<16;z++){const T=o()*ra,b=K5(o())*q,x=k+b*yo(T),P=C+b*o0(T),w=.23+o()*.44,h=.057+o()*.087;a.patch(13,2,(y,A)=>{const S=y*(ra-.27)+T;return[x+w*A*yo(S),h+.061*A*A+.029*o0(S*6)*A,P+w*A*o0(S),z%3?4556614:7841601,.81+A*.29+.115*yo(y*ra*8)]}),z%5===0&&(a.beam([x,-1,P],[x,h+.175,P],.021,4159299),g3(a,x,h+.175,P,w*.77,!0,o))}d(i.section("lotus"))}const m=t.clone();m.onBeforeCompile=k=>{k.uniforms.springMap=n.springMap,k.vertexShader=`varying vec3 wood;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 wood=position;`),k.fragmentShader=`uniform sampler2D springMap; varying vec3 wood;
`+k.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 q=wood.xz+wood.y*vec2(.07,.23);
      vec3 knot=texture2D(springMap,q*.106).rgb;
      float grain=texture2D(springMap,q*vec2(.31,.28)+.176*knot.rg).r;
      float pores=texture2D(springMap,q*1.32).r;
      float moss=smoothstep(.52,.68,.54*knot.b+.23*grain+.26*pores);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.132,.221,.025),moss*.74);
      diffuseColor.rgb*=clamp(.17+1.56*grain+.79*(pores-.5),.39,1.73);
    `)},m.customProgramCacheKey=()=>"magnolia-bark";const p=r.finish(e,"玉兰照水",m),g=a.finish(e,"青莲",t,!1);f.bindMesh(p),d.bindMesh(g);const v=U5(e,t);return{trees:p,petals:u,lotus:g,update(k,C){u.material.uniforms.wind.value=k,g.position.y=.044*o0(k*1.74),v(k,C)}}}function N5(e,t,o){const n=new _t,i=new R8(new Float32Array(t),5);n.setAttribute("position",new f3(i,3,0)),n.setAttribute("sprig",new f3(i,2,3));const s=new st({uniforms:{wind:{value:0}},vertexShader:`
      attribute vec2 sprig;
      uniform float wind;
      varying vec2 seed;
      void main(){
        vec3 v=position;
        seed=vec2(dot(v,vec3(2.7,3.4,7.2)),sprig.y);
        v.x+=.066*sin(wind*1.38+position.z+.46*position.x);
        v.y+=.035*sin(wind*1.56+position.y);
        vec4 p=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(sprig.x*830./max(.17,-p.z),1.,132.);
      }`,fragmentShader:`
      varying vec2 seed;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float a=atan(v.y,v.x)+seed.x;
        float r=length(v);
        ${o?`
          float wave=.3+.105*cos(a*5.)+.037*sin(a*3.);
          if(r>wave)discard;
          vec3 rose=mix(vec3(.91,.15,.29),vec3(1.62,1.37,1.23),smoothstep(.07,.41,r+.19*seed.y));
          if(r<.067)rose=vec3(1.53,.81,.13);
          gl_FragColor=vec4(rose*(.43+.75*seed.y+.22*cos(a*5.)),1.);
        `:`
          float rim=.263+.083*sin(a*12.)+.071*cos(a*23.)+.049*sin(a*6.);
          if(r>rim)discard;
          float top=clamp(seed.y+.21*(.5-gl_PointCoord.y)+.08*sin(a*8.),0.,1.);
          vec3 shade=mix(vec3(.009,.057,.027),vec3(.114,.295,.034),top);
          shade=mix(shade,vec3(.52,.64,.108),smoothstep(.71,.995,top));
          gl_FragColor=vec4(shade*(.84+.23*sin(a*12.)),1.);
        `}
      }`}),r=new ai(n,s);return r.name=o?"繁花绣枝":"虬松叠翠",e.add(r),r}const Be=16777215,xf=12992555,Tr=9581603,bl=5318681,qa=[-1,1],Ca=2*Math.PI,{sin:G1,cos:X1,abs:yf,max:Bd,round:wf}=Math,bf=new Map,kf=new Map,kt=(e,t,o)=>new Ce(e,t,o),Od=kt(0,1,0),J1=(e,t)=>t===0?e:t===1?kt(e.z,e.y,-e.x):t===2?kt(-e.x,e.y,-e.z):kt(-e.z,e.y,e.x);function h7(e,t){const o=e+t;if(bf.has(o))return bf.get(o);const n=[],i=[],s=[],r=[];function a(w,h,y,A,S,M){kf.has(S)||kf.set(S,new ao(S));const j=kf.get(S);return n.push(w.x*.001,w.y*.001,w.z*.001),i.push(j.r*M,j.g*M,j.b*M),s.push(y,A,h),n.length/3-1}function c(w,h,y,A,S,M=Be,j=1,$=1,V=.78,D=1){const Q=a(w,S,0,0,M,V);a(h,S,j,0,M,V),a(y,S,j,$,M,D),a(A,S,0,$,M,D),r.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}function f(w,h,y,A,S,M,j,$=Be,V=1,D=1){const[Q,_,F,B,O,K,Z,te]=[kt(w-A/2,h-S/2,y+M/2),kt(w+A/2,h-S/2,y+M/2),kt(w+A/2,h+S/2,y+M/2),kt(w-A/2,h+S/2,y+M/2),kt(w-A/2,h-S/2,y-M/2),kt(w+A/2,h-S/2,y-M/2),kt(w+A/2,h+S/2,y-M/2),kt(w-A/2,h+S/2,y-M/2)],ye=Bd(1,wf(V*M/A));c(Q,_,F,B,j,$,V,1,.76*D,D),c(K,O,te,Z,j,$,V,1,.76*D,D),c(_,K,Z,F,j,$,ye,1,.67*D,.9*D),c(O,Q,B,te,j,$,ye,1,.67*D,.9*D),c(B,F,Z,te,j,$,V,ye,.96*D,D),c(O,K,_,Q,j,$,V,ye,.44*D,.47*D)}function l(w,h,y,A=t?12:7){for(let S=1;S<y.length;S++){const[M,j,$=ln,V=Be,D=.8,Q=1]=y[S-1],[_,F,,,B=1]=y[S],O=n.length/3;for(let K=0;K<=A;K++){const Z=Ca*K/A,te=G1(Z),ye=X1(Z);if(a(kt(w+te*j,M,h+ye*j),$,K/A*Q,0,V,D),a(kt(w+te*F,_,h+ye*F),$,K/A*Q,1,V,B),K>0){const le=O+K*2;j&&r.push(le-2,le,le-1),F&&r.push(le-1,le,le+1)}}}}function d(w,h,y,A,S=Pt,M=Be,j=5){const $=h.clone().sub(w).normalize(),V=$.clone().cross(yf($.y)>.99?kt(1,0,0):Od).normalize(),D=$.clone().cross(V);let Q,_;for(let F=0;F<=j;F++){const B=V.clone().multiplyScalar(X1(Ca*F/j)).addScaledVector(D,G1(Ca*F/j)),O=w.clone().addScaledVector(B,y),K=h.clone().addScaledVector(B,A);F>0&&c(Q,O,K,_,S,M,1,1,.87,1.13),Q=O,_=K}}function u(w,h,y=Pt,A=Be){for(let S=1;S<w.length;S++)d(w[S-1],w[S],h,S===w.length-1?h*.23:h,y,A)}function m(w,h,y,A,S){l(w,y,[[h,S,Pt],[h+.12*A,S*.82,xi],[h+.18*A,S*.49,Pt],[h+.31*A,S*.93,Pt],[h+.48*A,S*.64,Pt],[h+.57*A,S*.31,Pt],[h+A,0]],t?10:6)}function p(w,h,y,A){l(w,y,[[h-47*A,0,a3],[h-31*A,2*A,Pt],[h-29*A,6*A,Pt],[h-25*A,7*A,xi],[h-14*A,4*A,Pt],[h-12*A,1.3*A,Pt],[h,1.3*A]],7)}function g(w,h,y,A,S,M,j,$=1){const V=w/2,D=h/2,Q=S/2,_=12*w/1e3+4,F=(O,K,Z,te=0)=>{const ye=O%2,le=ye?D*(1-Z)*K:(V+(Q-V)*Z)*K,se=ye?V+(Q-V)*Z:D*(1-Z),ze=M*yf(K)**5*(1-Z)**3;return J1(kt(le,y+A*(.24*Z+.76*Z*Z)+ze+te,se),O)};for(let O=0;O<4;O++){const K=O%2?h:w,Z=t?24:8,te=t?8:3,ye=wf(K/16);for(const we of[!1,!0]){n.length/3;for(let fe=0;fe<=te;fe++){const N=fe/te;for(let ne=0;ne<=Z;ne++){const ie=2*ne/Z-1,ue=F(O,ie,N,we?-_:0),I=O%2?ue.z:ue.x,G=we?.47:.96+.19*(1-N)-(.3*(1-$)+.09)*N-.2*yf(ie)**12,re=a(ue,we?Wh:Eh,I/(we?89:64),N*D/(we?124:84),Be,G*$);if(ne&&fe){const oe=re-Z-1;we?r.push(oe-1,re,oe,oe-1,re-1,re):r.push(oe-1,oe,re,oe-1,re,re-1)}}}}const le=t?ye:Z;for(let we=0;we<le;we++){const fe=we*2/le-1,N=(we+1)*2/le-1;if(c(F(O,fe,0,-_),F(O,N,0,-_),F(O,N,0,-4),F(O,fe,0,-4),M0,Be,1,1,.62,.83),c(F(O,fe,0,-4),F(O,N,0,-4),F(O,N,0,1),F(O,fe,0,1),Pt,Be,1,1,1.06,1.45),t){const ne=F(O,(fe+N)/2,0,-2),ie=J1(kt(0,0,1.1),O),ue=J1(kt(1,0,0),O),I=a(ne.clone().add(ie),gf,.5,.5,Be,1.16);for(let G=0;G<=8;G++){const re=X1(G*Ca/8),oe=G1(G*Ca/8),pe=a(ne.clone().add(ie).addScaledVector(ue,re*5.7).addScaledVector(Od,oe*5.7),gf,.5+re*.49,.5+oe*.49,Be,1.16);G&&r.push(I,pe-1,pe)}}}const se=[];for(let we=te;we>=0;we--)se.push(F(O,1,we/te,3));const ze=F(O,1,0);if(se.push(kt(ze.x,ze.y+23,ze.z)),u(se,5.2),t){for(const fe of[.085,.145,.205]){const N=F(O,1,fe,5);m(N.x,N.y,N.z,13-fe*18,3.6)}const we=F(O,.925,0,-_);p(we.x,we.y,we.z,.87)}}if(!j)return;const B=y+A;f(0,B+5,0,S+12,19,16,M0,Be,Bd(2,wf(S/38))),f(0,B+16,0,S+16,6,19,Pt);for(const O of qa){const K=j-B;u([[Q-30,13],[Q-10,17],[Q+4,K*.53],[Q+12,K*.77],[Q+8,K*.93],[Q-3,K*.945],[Q-6,K*.75]].map(([Z,te])=>kt(O*Z,B+te,0)),6.3),t&&(m(O*(Q-27),B+18,0,21,4),u([[Q-12,15],[Q+11,K*.47],[Q+23,K*.84]].map(([Z,te])=>kt(O*Z,B+te,0)),4.4))}m(0,B+18,0,j-B-18,10)}function v(w,h,y,A,S){const M=A-2.92*S,j=y+1.81*S;if(t){f(w,y+.22*S,h,3.38*S,.44*S,3.38*S,fn),l(w,h,[[y+.4*S,1.62*S,mf,Be,.67,4],[j-.42*S,1.29*S,fn],[j-.31*S,1.4*S,Pt],[j,1.31*S,M0,Be,.9,6],[j+.58*S,1.18*S,Pt],[j+.69*S,1.11*S,ln,xf,.92],[(j+M)/2,S,ln,xf,1.12],[M-.65*S,.94*S,M0,Be,.59,6],[M-.1*S,1.17*S,Pt],[M,1.22*S]],16),f(w,M+.31*S,h,2.27*S,.65*S,2.27*S,ln,Tr);for(let $=0;$<3;$++){const V=2.9+$*1.46,D=M+(.68+$*.82)*S;f(w,D,h,V*S,.59*S,1.36*S,M0,Be,3,.73+$*.08),f(w,D+.25*S,h,S*1.1,.69*S,(V+.8)*S,M0,Be,1,.79+$*.06);for(const Q of qa)f(w+Q*(V-.67)*S*.5,D+.39*S,h,.72*S,.5*S,1.48*S,Pt,Be,1,.81),f(w,D+.69*S,h+Q*(V+.07)*S*.5,1.29*S,.49*S,.79*S,ln,Tr)}}else l(w,h,[[y,S*1.58,fn],[j,S*1.25,Pt],[j+S*.45,S,ln,xf,1.1],[M,S*.95,Pt,Be,.64],[M+S*.42,S*1.43]],7),f(w,A-S*1.33,h,S*4.27,S*2.7,S*3.18,M0,Be,2)}function k(w,h,y,A,S,M,j,$=!1){if(!$){const V=w-5*j,D=h-5*j,Q=A-y-2*j;f(0,y+Q/2,0,V,Q,D,ln,Tr,4,.65);for(let _=0;_<4;_++){const F=_%2?D:V,B=_%2?M:S,O=(_%2?V:D)/2+1,K=(Z,te)=>J1(kt(Z,te,O),_);for(let Z=0;Z<B;Z++){const te=F*(Z/B-.5)+j*.38,ye=F*((Z+1)/B-.5)-j*.38,le=y+j*1.76,se=y+Q-j*1.31;c(K(te,le),K(ye,le),K(ye,se),K(te,se),Fh,Be,2,1,.79,.35),t&&c(K(te,y),K(ye,y),K(ye,le),K(te,le),M0,Be,3,1,.6,.68)}}f(0,A-2.34*j,0,V+j,.91*j,D+j,M0,Be,S*2,.7)}for(const V of qa){for(let D=0;D<=S;D++)v(w*(D/S-.5),V*h*.5,y,A,j);for(let D=1;D<M;D++)v(V*w*.5,h*(D/M-.5),y,A,j);f(0,A+j*.24,h*.5*V,w+j*4,1.1*j,2.35*j,ln,bl,4),f(w*.5*V,A+j*.24,0,2.35*j,1.1*j,h+4*j,ln,bl),f(0,A-j*.72,h*.5*V,w+j*5,1.43*j,2.03*j,M0,Be,S*2),f(w*.5*V,A-j*.72,0,1.99*j,1.42*j,h+4*j,M0,Be,2),t&&(f(0,A-1.61*j,h*.5*V,w+j*3,.6*j,1.53*j,ln,Tr),f(0,A-.12*j,h*.5*V,w+j*4,.21*j,2.13*j,Pt))}}function C(w,h,y,A,S){if(f(0,y*.45,0,w-17,y*.89,h-17,fn,Be,6,.79),f(0,y*.92,0,w,y*.16,h,fn,Be,6),t&&(f(0,y*.09,0,w+4,.18*y,h+3,fn,Be,9,.73),f(0,y*.8,0,w-6,.077*y,h-7,M0,Be,14,.82)),A){const M=t?9:4;for(let j=0;j<M;j++){const $=y*(1-j/M);f(0,$*.5,h/2+A*(j+.5)/M-2,272,$,A/M+1,fn,Be,4)}for(const j of qa)d(kt(138*j,y+6,h/2-5),kt(138*j,6,h/2+A-8),7,7,fn,Be,6)}if(S)for(let M=0;M<4;M++){const j=M%2?6:12,$=(V,D)=>J1(kt(((M%2?h:w)-32)*(V/j-.5),y+D,(M%2?w:h)/2-16),M);if(!t){for(const[V,D]of M===0?[[0,4],[8,j]]:[[0,j]])c($(V,0),$(D,0),$(D,29),$(V,29),fn,Be,2);continue}for(let V=0;V<j;V++){if(M===0&&V>3&&V<8)continue;const D=$(V,16),Q=$(V+1,16);c($(V,4),$(V+1,4),$(V+1,24),$(V,24),mf),d($(V,29),$(V+1,29),3.7,3.7,fn,Be,6);for(const _ of V===3&&M===0?[D,Q]:[D])f(_.x,_.y,_.z,12,35,12,fn),m(_.x,y+33,_.z,10,6.8)}}}function q(w,h,y,A){for(const S of qa){f(0,h,S*y,w,A,10,Pt),f(0,h,S*(y+3),w-7,A-6,9,Bh);const M=(j,$)=>kt(S*j,h+$,S*(y+9));for(let j=-1;j<=1;j++){const $=w*j*.285;c(M($-.4*A,-.4*A),M($+.4*A,-.4*A),M($+.4*A,.4*A),M($-.4*A,.4*A),gf)}}}function z(){C(850,464,48,60,!1),k(724,380,48,483,1,2,29,!0);for(const h of[-211,211])for(const y of[-190,190])v(h,y,48,483,26);f(0,469,0,768,41,51,M0,Be,8),l(0,0,[[187,0,ln,bl,.24],[187,115,ln,bl,.35],[160,129,Pt,Be,.73],[160,139,Pt,Be,1.22],[168,140,M0,Be,1,14],[190,133,Pt],[194,130,xi,Be,1.08,5],[252,115,xi,Be,.96,4],[314,108,Pt],[320,108,xi,Be,1,4],[347,103,Pt],[353,100,M0,Be,.93,11],[363,91,xi,Be,.76,6],[373,75,Pt],[380,43,Pt],[380,0]],t?56:22);const w=[];for(let h=0;h<=14;h++)w.push(kt(29*X1(h*Ca/14),402+30*G1(h*Ca/14),0));if(u(w,8),l(0,0,[[411,8,Pt],[432,11,xi],[452,14]]),t)for(let h=0;h<8;h++){const y=Ca*h/8,A=(S,M)=>kt(M*G1(y),S,M*X1(y));d(A(194,130),A(252,115),2.7,2.1),d(A(252,115),A(314,108),2.1,2.7)}g(1e3,620,489,109,494,54,0,.86),f(0,546,0,622,79,301,M0,Be,8,.77),g(838,484,568,105,451,49,720),q(136,467,243,46)}if(e==="gate"){for(const w of qa){const h=294*w;f(h,163,0,178,326,273,fn,Be,2),f(h,17,0,207,34,299,fn,Be,3,.87),f(h,314,0,208,28,307,M0,Be,4);for(const y of[-1,1])v(217*w,y*145,0,362,20),v(367*w,y*145,0,362,19),f(h,174,y*140,88,213,10,Pt),f(h,174,y*147,79,202,8,a3)}for(const w of qa){const h=w*203.6;c(kt(h,50,-110),kt(h,50,110),kt(h,281,110),kt(h,281,-110),mf),f(0,334,w*149,385,32,6,M0,Be,5),f(0,347,w*150,384,4,9,Pt)}f(0,333,0,829,47,298,fn,Be,9),f(0,366,0,847,29,313,M0,Be,12);for(const w of qa)f(0,312,w*149,400,9,15,Pt);k(754,261,376,467,5,1,11,!0),q(198,369,163,56),g(1e3,440,470,78,565,41,0,.87),f(0,512,0,628,72,219,M0,Be,10,.78),g(813,356,539,92,488,40,680)}else if(e==="palace")C(947,382,57,78,!0),k(812,312,57,234,9,3,11.7),q(125,199,183,37),g(1e3,540,239,90,608,38,0,.89),f(0,289,0,711,93,294,ln,Tr),f(0,267,0,771,22,356,M0,Be,15,.75),k(734,320,274,338,9,3,8.3,!0),g(878,441,333,99,510,46,480);else if(e==="hall")C(888,441,59,87,!1),k(779,381,59,273,5,3,16),q(148,226,222,48),g(1e3,620,286,198,498,72,540);else if(e==="tower"){C(842,680,71,96,!0);for(let w=0;w<4;w++){const h=1e3-89*w,y=h*.88,A=[316,592,839,1084][w],S=[71,386,661,901][w];w&&(f(0,S-40,0,h*.733,82,y*.713,ln,Tr),f(0,S,0,h*.848,19,y*.82,M0,Be,9,.86)),k(h*.707,y*.693,S,A-6,3,3,17-w*1.6),g(h,y,A,w===3?166:142,w===3?68:211,70-w*6,w===3?1311:0)}m(0,1294,0,66,15)}else if(e==="bell")z();else throw new RangeError("Unknown celestial hall type "+e);const T=new _t;T.name="天阙 · "+e+(t?" · 精雕":" · 远景"),T.setAttribute("position",new Oe(n,3)),T.setAttribute("color",new Oe(i,3)),T.setAttribute("craft",new Oe(s,3)),T.setIndex(r),T.computeVertexNormals(),T.computeBoundingBox();const b=T.boundingBox.getSize(kt()),[x,P]={palace:[.48,.54],hall:[.54,.62],gate:[.68,.44],tower:[1.36,.88],bell:[.72,.62]}[e];return T.scale(1/b.x,x/b.y,P/b.z),T.computeBoundingSphere(),bf.set(o,T),T}function g7(e,t){const o=new Map,n=kt(),i=t.map(({kind:r,x:a=0,y:c=0,z:f=0,width:l,yaw:d=0})=>{const m={matrix:new q0().makeRotationY(d).scale(kt(l,l,l)).setPosition(a,c,f),center:kt(a,c+l*(r==="tower"?.62:.27),f),width:l,visible:!0,fine:!0};o.has(r)||o.set(r,{entries:[]});const p=o.get(r);return p.entries.push(m),m.batch=p,m});function s(r){const{detailed:a,distant:c}=r;c.count=a.count=0;for(const f of r.entries){if(!f.visible)continue;const l=f.fine?a:c;l.setMatrixAt(l.count++,f.matrix)}for(const f of[a,c])f.visible=!!f.count,f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere();r.dirty=!1}for(const[r,a]of o){const c=f=>{const l=h7(r,f),d=new jo(l,_h(),a.entries.length);return d.name=l.name,d.receiveShadow=!0,d.castShadow=f,e.add(d),d};a.detailed=c(!0),a.distant=c(!1),s(a)}return{setVisible(r,a){const c=i[r];c&&c.visible!==a&&(c.visible=a,s(c.batch))},update(r,a,c){if(c){e.worldToLocal(n.copy(c));for(const f of i){const l=f.width*(f.fine?5.6:4.8),d=f.center.distanceToSquared(n)<l*l;d!==f.fine&&(f.fine=d,f.batch.dirty=!0)}for(const f of o.values())f.dirty&&s(f)}}}}const{PI:m7,sin:ec}=Math,{smoothstep:Kd}=De,Z5=15;function v7(e,t,o){const n=Z5,i=e/n-Math.floor(e/n),s=i*2*m7,r=s-.52*ec(s)+.16*ec(2*s),a=2*s+.55*ec(s-.5)-.32*ec(2*s),c=ec(s-.62),f=Kd(i,0,.14)*(1-Kd(i,.14,.25));return o.set(r+.37,a+.44,c,f),o}const Y5=`
uniform float clockT;
uniform vec4 swimming;
vec3 stroke(vec3 p,float fin){
  if(fin>.5 && fin<1.5){
    float s=clamp((abs(p.z)-151.)/175.,0.,1.);
    float side=sign(p.z);
    float a=swimming.x-1.16*s+side*(.18+.3*swimming.z);
    float beat=sin(a);
    p.y+=s*(38.*beat+.092*(p.x+101.-s*229.)*cos(a));
    p.x+=s*(17.*cos(a)+4.*swimming.z*side);
    p.z-=side*s*(14.*beat*beat+2.*(1.-cos(a)));
  }else if(p.x>217.){
    float s=smoothstep(217.,510.,p.x);
    float a=swimming.y-(p.x-255.)*.009;
    p.y+=s*(58.*sin(a)+.14*p.z*swimming.z);
    p.z+=26.*s*swimming.z;
  }else if(p.x<-170. && p.y<106.){
    float s=smoothstep(-520.,-439.,p.x)*(1.-smoothstep(-295.,-170.,p.x))
      *(1.-smoothstep(49.,106.,p.y))*smoothstep(.5,42.,abs(p.z));
    p.y-=4.5*s*swimming.w;
    p.z+=sign(p.z)*7.5*s*swimming.w;
  }
  return p;
}
`;function x7(e,t,o,n,i){const s=T5(9473),r=490,a=new Kt(2,2),c=[],f=[],l=[],d=new Ce,u=new Ce;for(let g=0;g<r;g++){const v=s(),k=t*(.14+.079*v),C=i(k,d,u,g%2?1:-1),q=s()<.34;u.multiplyScalar(1.27*(.55+.47*C)*(.82+.42*s())),u.x+=.34*(s()-.5),u.z+=.33*(s()-.5),u.y+=.29*(s()-.5),c.push(...d.toArray(),k),f.push(...u.toArray(),t*.167*(.72+.48*s())),l.push(s(),s(),C,q?1:0)}for(const[g,v]of[["startAt",c],["travel",f],["seed",l]])a.setAttribute(g,new gn(new Float32Array(v),4));const m=new st({uniforms:{clockT:e,period:{value:t},scale:{value:o}},defines:{SPOUT:1},transparent:!0,depthWrite:!1,vertexShader:`
    uniform float period,clockT,scale;
    attribute vec4 startAt,travel,seed;
    varying vec2 st;varying vec3 tint;varying vec4 info;
    void main(){
      float u=mod(clockT-startAt.w,period)/travel.w;
      if(u>=1. || seed.z<=.001){gl_Position=vec4(2.,2.,2.,1.);return;}
      float t=1.-(1.-u)*(1.-u);
      vec3 displacement=travel.xyz*t;
      float curl=seed.x*6.28+u*6.;
      float size=(.018+.16*u)*(.64+seed.y*.71);
      #ifdef SPOUT
        displacement.x+=.34*u*u;
        displacement.y-=u*u*(.39+seed.w*.84);
        displacement.z+=u*.09*sin(curl);
        size=mix(size,.002+.008*seed.y,seed.w);
        tint=mix(vec3(.16,.54,.69),vec3(1.69,1.82,1.67),.72*seed.x+.28*t);
      #else
        displacement.y+=.39*u*u+.091*t*cos(curl);
        displacement.x+=.06*t*sin(curl);
        tint=mix(vec3(.059,.58,.56),vec3(1.34,1.58,1.01),seed.x);
        size*=1.42;
      #endif
      vec4 p=modelViewMatrix*vec4(startAt.xyz+displacement*scale,1.);
      float density=smoothstep(.0,.075,u)*(1.-smoothstep(.38,1.,u))*seed.z;
      info=vec4(seed.x,u,seed.w,density*smoothstep(.16,.57,-p.z/scale));
      st=position.xy;
      p.xy+=st*size*scale;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec2 st;varying vec3 tint;varying vec4 info;
    float hash(vec2 p){
      vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);
    }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float r=dot(st,st);if(r>=1.)discard;
      vec2 p=st*3.6+68.*info.x+info.y;
      float strands=.65*noise(p)+.35*noise(2.31*p+info.y*1.7);
      float density=(1.-smoothstep(.0,1.,r))*smoothstep(.11,.8,strands);
      float alpha=mix(.139*density,.86*(1.-smoothstep(.14,.99,r)),info.z);
      gl_FragColor=vec4(tint*(.77+.48*strands+info.z),alpha*info.w);
    }`}),p=new jo(a,m,r);return p.frustumCulled=!1,p.renderOrder=4,p.name="鲸息 · 双泉",p}function y7(e,t,o){const n=Z5,i=86;return x7(e,n,i,!0,(s,r,a,c)=>{r.set(-363*1,o-.014*i,c*.035*i),a.set(.086,1,c*.36).normalize();const f=s/n;return De.smoothstep(f,.14,.155)*(1-De.smoothstep(f,.172,.219))})}const{PI:Rn,sin:v0,cos:is,abs:a2,exp:w7,max:ir,min:m3}=Math,i2=e=>m3(1,ir(0,e)),To=e=>i2(e)**2*(3-2*i2(e)),Tn=e=>w7(-e*e);function G5(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}const qr=[[-520,0,111,111,111],[-519,13,119,101,112],[-515,29,128,89,114],[-502,53,141,69,120],[-475,80,151,36,125],[-437,103,158,6,128],[-380,127,164,-30,122],[-300,150,172,-65,100],[-230,161,180,-86,76],[-140,167,186,-100,53],[-70,164,185,-105,34],[0,156,177,-103,25],[100,138,159,-86,18],[180,111,132,-66,8],[240,83,104,-49,-4],[310,54,68,-31,-6],[365,34,56,-14,1],[405,27,61,13,9],[422,14,57,35,28],[433,0,49,49,48]];function z1(e){let t=0;for(;t<qr.length-2&&e>qr[t+1][0];)t++;const o=qr[t],n=qr[t+1],i=qr[t-1]||o,s=qr[t+2]||n,r=n[0]-o[0],a=i2((e-o[0])/r),c=d=>o[d]+(n[d]-o[d])*To(a)+a*(1-a)*r*((1-a)*(n[d]-i[d])/(n[0]-i[0])-a*(s[d]-o[d])/(s[0]-o[0])),f=c(2),l=c(3);return{w:c(1),y:(f+l)*.5,r:(f-l)*.5,mouth:c(4),power:2.02+.81*To((e+500)/280)*To((385-e)/210)}}function v3(e,t){if(e<=-520||e>=433)return 0;const o=z1(e);return a2(t)>o.w?0:ir(0,o.y+o.r*(1-(a2(t)/o.w)**o.power)**(1/o.power))}const J3=-253,e4=123;function t4(e,t,o=z1(e)){const n=(t-o.y)/ir(.001,o.r),i=o.w*(1-i2(a2(n))**o.power)**(1/o.power),s=t-o.mouth,r=To((e+520)/18)*To((-118-e)/105),a=v0((-s+.024*e+2*v0(.031*e))*.5),c=r*To((-s-5)/18),f=(e-J3)/24,l=t-e4+1.6*f,d=Math.hypot(f,l/11),u=(r*(2.9*Tn((s+5)/5.5)-3.7*Tn(s/2.2)+1.7*Tn((s-6)/6))+c*(1.06*a-1.28*(1-a)**2*.25)+4.7*Tn((l-11)/9)*Tn(f*.82)+1.75*Tn((d-1.08)/.32)-3.3*Tn(d*1.39)+.68*is(d*11)*Tn((d-1.4)/.75)+1.32*v0(e*.059+n*4)*v0(t*.152)*To((-e-224)/170))*To(i/35)*To((.97-a2(n))/.18);return{z:i+u,lip:s,jaw:r,throat:c*a}}function rr(e,t,o,n=!1){const i=(e+1)*(t+1),s=new Float32Array(i*3),r=new Float32Array(i*4),a=[];let c=0;for(let l=0;l<=e;l++)for(let d=0;d<=t;d++,c++){const[u,m,p,g=0,v=0,k=0,C=0]=o(l/e,d/t);if(s[c*3]=u,s[c*3+1]=m,s[c*3+2]=p,r[c*4]=g,r[c*4+1]=v,r[c*4+2]=k,r[c*4+3]=C,l===e||d===t)continue;const q=c+t+1;n?a.push(c,c+1,q,q,c+1,q+1):a.push(c,q,c+1,q,q+1,c+1)}const f=new _t;return f.setAttribute("position",new _s(s,3)),f.setAttribute("detail",new _s(r,4)),f.setIndex(a),f.computeVertexNormals(),f}function Hd(e,t){const o=[];for(const n of[-1,1]){const i=rr(e,t,(r,a)=>{const c=r<.61?-520+400*(r/.61)**1.56:-120+553*v0((r-.61)/.39*Rn/2),f=z1(c),l=Rn*(a-.5),d=f.y+f.r*v0(l),u=t4(c,d,f);return[c,d,u.z*n,u.lip,u.jaw,u.throat,0]},n<0),s=i.attributes.normal;for(let r=0;r<=e;r++)for(const a of[0,t]){const c=r*(t+1)+a;s.setZ(c,0),(r===0||r===e)&&s.setXYZ(c,r===0?-1:1,0,0)}o.push(i)}return Zc(o)}function X5(e,t,o){const n=t*Rn*2,i=v0(Rn*(.32+.68*e))**.62,s=(1.5+1.9*v0(e*47))*To((is(n)-.68)*4)*v0(e*Rn),r=-101+265*e**1.46-(55*i*(1+.22*v0(Rn*e))+s)*is(n),a=70+14*v0(Rn*e*1.45)-64*e**1.58+i*(26-10*e)*v0(n)+8*i*is(n),c=132+194*e+22*v0(Rn*e)+25*i*is(n)*e;return[r,a,c*o,v0(n),e,is(n),1]}function b7(){const e=[];for(const t of[-1,1])e.push(rr(68,36,(o,n)=>X5(o,n,t),t<0)),e.push(rr(51,28,(o,n)=>{const i=n*Rn*2,s=1-To(o*6),r=(1-o)**.65*(37+33*v0(Rn*o)-7*s),a=417+103*o**1.73-10*s-r*is(i),c=o*164+22*v0(Rn*o)+8*o*r*is(i)*.027,f=47+42*o**1.49+13*v0(Rn*o)+(1-o)**.66*((19-10*o)*v0(i)-8*is(i));return[a,f,c*t,v0(i),o,is(i),2]},t<0));return Zc(e)}function k7(e,t,o){const n=e-J3,i=t-e4+.062*n,s=Math.hypot(n/21,i/29),r=157+.18*n-.29*i-.031*n**2-.012*i**2;return o-2+(r-o)*(1-To((s-.66)/.34))}function M7(e=!1){const t=[];for(const o of[-1,1])t.push(rr(54,38,(n,i)=>{const s=(n-.5)*52,r=(i-.5)*(e?66:34),a=J3+s,c=e4+r-.062*s,f=Math.hypot(s/20,r/9),l=t4(a,c);return[a,c,o*(e?k7(a,c,l.z):l.z+5.6*Tn(f*1.13)+.9-4.1*To((f-.91)/.47)),l.lip,l.jaw,l.throat,0]},o<0));return Zc(t)}function z7(){const e=G5(18267),t=512,o=Float32Array.from({length:t*t},e),n=new Uint8Array(t*t*4);function i(r,a,c){const f=Math.floor(r/c),l=Math.floor(a/c),d=To(r/c-f),u=To(a/c-l),m=t/c-1,p=f+l*t,g=(f+1&m)+l*t,v=f+(l+1&m)*t,k=(f+1&m)+(l+1&m)*t;return(1-u)*(o[p]*(1-d)+o[g]*d)+u*(o[v]*(1-d)+o[k]*d)}for(let r=0;r<t;r++)for(let a=0;a<t;a++){const c=(a+r*t)*4,f=i(a,r,8),l=i(a,r,4),d=i(a,r,2),u=o[c/4];n[c]=255*(.36*i(a,r,32)+.24*i(a,r,16)+.17*f+.12*l+.07*d+.04*u),n[c+1]=255*(.43*f+.33*l+.16*d+.08*u)}for(let r=0;r<t;r++)for(let a=0;a<t;a++){const c=(a+r*t)*4;n[c+2]=m3(255,ir(0,128+2*(n[((a+1)%t+r*t)*4+1]-n[c+1]))),n[c+3]=m3(255,ir(0,128+2*(n[(a+(r+1)%t*t)*4+1]-n[c+1])))}const s=new V5(n,t,t);return s.wrapS=s.wrapT=D5,s.magFilter=I5,s.minFilter=R5,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}const Ud=Y5+`
attribute vec4 detail;
varying vec4 data;
varying vec3 rest,wp,norm;
void main(){
  rest=position;
  data=detail;
  vec3 p=stroke(position,data.w);
  vec3 n=normal;
  if(position.x>217.||data.w>.5||(position.x< -170.&&position.y<106.)){
    vec3 dt=stroke(position+vec3(1.,0.,0.),data.w)-p;
    vec3 dy=stroke(position+vec3(0.,1.,0.),data.w)-p;
    vec3 ds=stroke(position+vec3(0.,0.,1.),data.w)-p;
    n=normal.x*cross(dy,ds)+normal.y*cross(ds,dt)+normal.z*cross(dt,dy);
  }
  #ifdef ANCESTOR
    norm=transpose(inverse(mat3(modelMatrix)))*n;
  #else
    norm=mat3(modelMatrix)*n;
  #endif
  wp=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Nd=`
varying vec4 data;
varying vec3 rest,wp,norm;
uniform float clockT;
uniform sampler2D cloud;
uniform vec3 sun;
float sq(float f){return f*f;}
float bell(float x){return exp(-x*x);}
float ray(vec2 p,float radius,float width){
  p=abs(p);
  float d=max(p.x,p.y)/radius+min(p.x,p.y)/width;
  float aa=max(.036,.56*fwidth(d));
  return 1.-smoothstep(1.-aa,1.+aa,d);
}
float star(vec2 p){
  vec2 q=mat2(.707,.707,-.707,.707)*p;
  return max(ray(p,19.,2.08),ray(q,13.6,1.34));
}
vec3 gaze(vec2 p,vec3 col,vec3 V,vec4 skin){
  // Sclera and iris are occluded together by the descending upper lid.

  float phase=mod(clockT+4.3,18.4);
  float shut=smoothstep(0.,.41,phase)*(1.-smoothstep(.47,1.19,phase));
  float t=p.x/18.5;
  float dome=bell(t*1.44);
  float lid=dome*(7.9-12.35*shut)+.61*sin(t*6.)-.65;
  float lower=-4.9*dome-.65;
  float edge=max(p.y-lid,lower-p.y);
  float tear=1.-smoothstep(13.,21.,abs(p.x));
  vec3 rim=vec3(.004,.009,.017);
  float fold=bell((p.y-lid-1.6)/1.1)+.8*bell((p.y-lower+1.1)/.86);
  col=mix(col,vec3(.055,.106,.156)*(.49+skin.g),tear*clamp(fold,0.,1.));
  col=mix(col,rim,tear*(1.-smoothstep(.33,1.5,edge)));
  float gap=(1.-smoothstep(-.45,.15,edge))*tear;
  vec2 q=(p-vec2(-1.7+sin(.285*clockT)*.69,1.5))*.144;
  float r=length(q);
  float a=atan(q.y,q.x);
  float weave=.06*sin(a*85.)+.087*cos(a*37.+3.*r)+.08*sin(a*123.+6.*r);
  vec3 iris=mix(vec3(.019,.075,.147),vec3(.057,.267,.385),.53-.41*q.y+weave);
  iris+=vec3(.145,.192,.169)*bell((r-.55)/.12);
  vec3 eye=mix(vec3(.008,.022,.037),iris,1.-smoothstep(.81,.99,r));
  eye=mix(eye,vec3(.0006,.002,.004),1.-smoothstep(.4,.48,r));
  eye*=.38+.62*smoothstep(0.,4.,lid-p.y);
  vec2 glint=q-vec2(-.32,.35)-.19*V.xy;
  eye+=vec3(2.1,2.5,2.9)*bell(length(glint)/.113)+vec3(.65,.83,1.)*bell(length(glint-vec2(.57,-.09))/.084);
  eye+=vec3(.062,.134,.248)*bell((q.y-.41+.16*q.x*q.x)/.167)*bell(q.x/1.1);
  return mix(col,eye,gap);
}
void main(){
  vec3 p=rest;
  vec3 V=cameraPosition-wp;
  float dist=length(V);
  V/=max(dist,.001);
  vec3 N=normalize(norm);
  // Blend projections across the brow and into the top of the flippers.
  vec2 face=vec2(p.x+.15*p.y+.19*abs(p.z),p.y+.17*p.x);
  vec2 back=vec2(p.x-.27*p.z,p.z+.133*p.x);
  float w=smoothstep(.37,.81,abs(N.y));
  vec4 broad=mix(texture2D(cloud,face*.0028),texture2D(cloud,back*.0028),w);
  vec4 fleck=mix(texture2D(cloud,face*.0087+.045*broad.rg),texture2D(cloud,back*.0087+.045*broad.rg),w);
  vec4 pores=mix(texture2D(cloud,face*.041+.012*fleck.r),texture2D(cloud,back*.041+.012*fleck.r),w);
  float value=.48*broad.r+.31*fleck.g+.21*pores.g;
  float stone=smoothstep(.537,.695,value);
  float pearl=smoothstep(.632,.73,.69*fleck.g+.31*pores.g);
  vec3 slate=mix(vec3(.008,.018,.038),vec3(.044,.085,.138),smoothstep(.304,.685,value));
  slate+=vec3(.049,.086,.11)*stone+vec3(.64,.589,.477)*pearl*(.21+stone);
  float throat;
  float shade=1.;
  float gilt=0.;
  if(data.w<.5) {
    float edge=data.x+19.+(value-.51)*96.;
    throat=(1.-smoothstep(-14.,14.,edge))*(1.-smoothstep(-162.,-61.,p.x));
    throat=max(throat,(1.-smoothstep(-.72,-.18,N.y))*.82);
    throat*=mix(.39,1.,data.y);
    float crease=1.-smoothstep(.15,2.42,abs(data.x)+.8*(fleck.g-.5));
    shade*=1.-.92*crease*data.y;
    shade*=1.+.38*data.z-.253*sq(min(0.,data.z));
    float stripe=bell((data.x+3.)/1.45)*data.y;
    slate+=vec3(.214,.176,.148)*stripe;
    vec2 brow=vec2(p.x+253.,p.y-123.+.062*(p.x+253.));
    float orbital=length(brow*vec2(.046,.086));
    float folds=sin(orbital*15.+broad.g*2.)+sin(orbital*7.);
    shade*=1.+bell((orbital-1.26)/.72)*(.137*folds-.18);
    shade*=1.-.73*bell((p.x+104.)/60.)*bell((p.y-74.)/37.);
    // Weathered filaments join a large eight-point mark to the corners of the eye.
    vec2 mark=vec2(p.x+179.,p.y-111.);
    float seal=star(mark);
    float arc=mark.y+19.+6.*sin(mark.x*.066-2.1)+.0013*sq(mark.x);
    float hair=mark.y-5.+.102*mark.x+3.5*sin(mark.x*.039+1.);
    float line=bell(arc/(.65+.38*sin(.039*mark.x)))*smoothstep(-89.,-56.,mark.x)*
      (1.-smoothstep(53.,105.,mark.x));
    line+=bell(hair/.55)*smoothstep(-78.,-39.,mark.x)*(1.-smoothstep(8.,82.,mark.x))*smoothstep(.24,.56,fleck.g);
    line+=bell((hair-3.1)/.98)*smoothstep(.46,.68,pores.g)*(1.-smoothstep(17.,66.,abs(mark.x)));
    gilt=max(seal,line*.81)*smoothstep(90.,114.,abs(p.z))*(.365+.655*fleck.r);
  } else {
    throat=(1.-smoothstep(-.6,-.16,data.x+.83*(value-.5)))*.78;
    float fringe=smoothstep(.76,1.,abs(data.z));
    slate+=vec3(.64,.67,.63)*fringe*smoothstep(.49,.697,value);
    shade*=mix(.62,1.,smoothstep(.014,.32,data.y));
  }
  vec3 belly=vec3(.281,.263,.238)*(.43+1.01*value);
  slate=mix(slate,belly,throat);
  vec2 micro=.182*(broad.ba-.5)+.147*(fleck.ba-.5)+.118*(pores.ba-.5);
  N=normalize(N+vec3(micro.x,micro.y,.092*(pores.r-.5)));
  float ndv=clamp(dot(N,V),0.,1.);
  vec3 R=reflect(-V,N);
  float light=max(0.,dot(N,sun));
  float facing=clamp(dot(N,normalize(vec3(-.63,.56,.52))),0.,1.);
  vec3 col=slate*(vec3(.52,.655,.84)+light*vec3(1.63,1.21,.76)+facing*vec3(.62,.59,.52));
  float grazing=pow(1.-ndv,3.);
  float wet=pow(max(0.,dot(R,sun)),72.)+.41*pow(max(0.,dot(R,normalize(vec3(-.55,.78,.19)))),124.);
  col+=vec3(.124,.184,.278)*smoothstep(.22,.84,R.y)*(.13+grazing*2.01);
  col+=vec3(.9,.586,.3)*(wet*(.47+2.03*fleck.r)+grazing*light*1.7);
  col+=vec3(.07,.13,.17)*(1.-smoothstep(1.,22.,wp.y))*fleck.g;
  col*=shade;
  col=mix(col,vec3(.98,.714,.398)*(.94+.118*sin(clockT*.83)),clamp(gilt,0.,1.));
  #ifdef TITAN_EYE
    vec2 localEye=vec2(p.x+253.,p.y-123.+.062*(p.x+253.));
    if(length(localEye*vec2(.034,.053))>1.) discard;
    col=gaze(localEye,col,V,fleck);
  #endif
  float haze=1.-exp(-.00000016*dist*dist);
  gl_FragColor=vec4(mix(col,vec3(.267,.427,.53),haze),1.);
}`;function S7(){const e=[],t=[[-515,4],[-502,6],[-480,10],[-467,5],[-431,8],[-416,13],[-374,5],[-343,10],[-312,5],[-138,29],[-109,16],[-96,9],[-63,30],[-40,8],[-23,17],[14,42],[65,18],[88,11],[106,28],[151,51],[204,17],[222,9]];for(const o of[-1,1]){for(const[n,i]of t){const s=n<-290;e.push(rr(s?5:9,21,(r,a)=>{const c=n+(r-.5)*i*(1+.36*a)+a*(s?3:9)+1.42*v0(a*7+n),f=z1(c),l=s?f.mouth+1:v3(c,f.w*(.61+.11*is(n*.27))),d=l-(l+10)*a*(.37+.63*a),m=t4(c,ir(d,f.y),f).z+.88+a*(s?5:8)+.11*ir(0,f.y-d);return[c,d,m*o,r,a,i,(s?1:0)+.25*v0(n)]}))}for(const[n,i]of[[.19,.062],[.33,.074],[.43,.068],[.56,.094],[.714,.103],[.85,.057]])e.push(rr(6,10,(s,r)=>{const a=n+(s-.5)*i,[c,f,l]=X5(a,.077*(1-To(r*7)),o);return[c-6*r,f,l+o*4*r,s,r,i*236,2]}))}return Zc(e)}const A7=Y5+`
attribute vec4 detail;
uniform float lift;
varying vec4 data;
varying vec3 wp;
void main(){
  data=detail;
  float v=detail.y;
  bool fin=detail.w>1.5;
  vec3 p=stroke(position,fin?1.:0.);
  if(fin) p.y=mix(p.y,-lift-9.,v*v);
  p.z+=sign(p.z)*(.62+1.3*v)*sin(.47*position.x+17.*v-3.*clockT);
  wp=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,T7=`
varying vec4 data;
varying vec3 wp;
uniform sampler2D cloud;
uniform float clockT;
void main(){
  float u=data.x,v=data.y,x=u*data.z+321.*data.w;
  float speed=clockT*(.011+.003*data.w);
  vec2 st=vec2(x*.009,v*.128-speed);
  vec4 a=texture2D(cloud,st*vec2(.58,.8));
  vec4 b=texture2D(cloud,vec2(x*.0068+.012*a.g,v*.036-speed*.39));
  vec4 c=texture2D(cloud,vec2(x*.051+.034*a.g,v*.38-speed*3.));
  float flow=.46*b.g+.24*a.r+.3*c.g;
  float streak=smoothstep(.45,.71,flow+.16*(a.r-.5));
  float white=smoothstep(.42,.72,.61*flow+.39*c.g);
  float bank=smoothstep(.0,.26,min(u,1.-u)+.19*(a.r-.5));
  float sheen=pow(max(0.,1.-abs(a.r-.5)),4.);
  float alpha=bank*(.056+.69*streak+.46*white+.17*sheen)*smoothstep(.0,.104,v);
  if(data.w>.5) alpha*=smoothstep(.354,.621,b.g+.11)*.95;
  alpha*=smoothstep(.13,7.,wp.y);
  vec3 color=mix(vec3(.13,.33,.424),vec3(1.33,1.55,1.68),clamp(.69*white+.54*streak+.13,0.,1.));
  color+=vec3(.71,.52,.25)*smoothstep(.64,.754,c.g);
  gl_FragColor=vec4(color,min(.95,alpha));
}`;function q7(){const e=[];for(const t of[-1,1])for(let o=0;o<2;o++)e.push(rr(142,15,(n,i)=>{const s=-460+825*n,a=z1(s).w+i*(o?126:43)-(o?0:14),c=1+.52*Tn((s+408)/55)+.8*Tn((s+146)/47)-.42*To((s-204)/138);return[s,0,a*t,n,i,o,c]}));return Zc(e)}const C7=`
attribute vec4 detail;
uniform float clockT;
varying vec3 rest;
varying vec4 data;
void main(){
  float x=position.x, u=detail.x, v=detail.y;
  float edge=smoothstep(.0,.09,u)*(1.-smoothstep(.76,1.,u));
  float swell=clockT*.87+x*.046;
  float wave=sin(.63*swell+v*3.)+.68*sin(.182*x-1.4*clockT+v*7.)+.51*cos(.42*x+clockT);
  vec3 p=position;
  float width=exp(-pow(abs(v-.39)*3.4,2.));
  if(detail.z>.5){
    p.y=.97+.38*wave+1.7*exp(-abs(v-.3)*13.);
    p.z+=sign(p.z)*(5.*sin(x*.081)+wave*3.);
  } else {
    p.y=(2.+(12.+4.*wave)*width*detail.w)*edge;
    p.z+=sign(p.z)*(3.*wave-6.*v);
  }
  data=vec4(edge,v,detail.z,wave);
  rest=p;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,j7=`
uniform sampler2D cloud;
uniform float clockT;
varying vec3 rest;
varying vec4 data;
void main(){
  float v=data.y;
  vec2 flow=vec2(rest.x*.0026-clockT*.004,v*.18-clockT*.026);
  vec4 a=texture2D(cloud,flow);
  vec4 b=texture2D(cloud,flow*3.+.03*a.rg);
  vec4 c=texture2D(cloud,flow*8.+.02*b.rg);
  float head=smoothstep(1.,19.,rest.y);
  float mass=(.49*a.r+.28*b.g+.23*c.r)+.09*head;
  float lacing=smoothstep(.515,.701,mass);
  float rim=1.-smoothstep(.0,.063,abs(mass-.552));
  float coverage=(1.-smoothstep(.43,1.,v))*(.22+.57*lacing+.25*rim);
  if(data.z<.5)coverage=(coverage+.13*head+.18)*(.27+.73*(1.-smoothstep(.0,.264,.27-abs(v-.38)-.37*(mass-.52))));
  else coverage*=.83*smoothstep(.21,.48,mass);
  vec3 spray=mix(vec3(.049,.25,.337),vec3(.97,1.31,1.47),min(1.,.72*lacing+.32*rim+.52*head));
  gl_FragColor=vec4(spray,clamp(coverage*data.x,0.,.96));
}`;function $7(e){const t=G5(14947),o=4400,n=new Float32Array(3*o),i=new Float32Array(4*o);for(let c=0;c<o;c++){const f=t()>.5?1:-1,l=t()<.119,d=l?89+t()*82:-461+t()*752,u=l?1.14:.73+.61*Tn((d+416)/52)+1.21*Tn((d+140)/37),m=l?282+t()*58:z1(d).w;n.set([d,l?1:0,f*(m+t()*27)],3*c),i.set([t(),t(),(t()<.71?.24+t()*1.6:12+t()*42)*u,u],4*c)}const s=new _t;s.setAttribute("position",new _s(n,3)),s.setAttribute("detail",new _s(i,4));const r=new st({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
    uniform float clockT,px;
    uniform vec4 swimming;
    attribute vec4 detail;
    varying vec4 attr;
    void main(){
      float s=fract(detail.x+clockT*(.21+.18*detail.y));
      float retreat=smoothstep(.03,.83,sin(swimming.x-1.16+sign(position.z)*(.18+.3*swimming.z)))*position.y;
      vec3 p=position;
      p.y=4.+(10.+23.*detail.y)*4.*s*(1.-s)*detail.w;
      p.x+=s*(16.+46.*detail.x);
      p.z+=sign(p.z)*s*(9.+52.*detail.y);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(px*detail.z*(.83+.31*s)/max(1.,-view.z),1.,130.);
      attr=vec4(s,detail.y,step(4.,detail.z),smoothstep(6.,68.,-view.z)*(1.-.88*retreat));
    }`,fragmentShader:`
    uniform sampler2D cloud;
    varying vec4 attr;
    void main(){
      vec2 uv=gl_PointCoord-.5;
      float fade=(1.-smoothstep(.012,.235,dot(uv,uv)))*4.*attr.x*(1.-attr.x)*attr.w;
      float field=texture2D(cloud,.219*uv+attr.y+.046*attr.x).r;
      fade*=mix(.84,.46*smoothstep(.28,.75,field),attr.z);
      vec3 tint=mix(vec3(.27,.55,.673),vec3(1.62,1.84,1.94),field);
      gl_FragColor=vec4(tint,fade);
    }`}),a=new ai(s,r);return a.frustumCulled=!1,a}function P7(e){const t=new St;t.name="负潮 · 鲸背",e.add(t);const o={clockT:{value:0},swimming:{value:new or},lift:{value:0},px:{value:825},sun:{value:new Ce(-.35,.3,-1).normalize()},cloud:{value:z7()}},n=new st({uniforms:o,vertexShader:Ud,fragmentShader:Nd});function i(C,q,z,T){const b=new wt(z,T);return b.name=q,C.add(b),b}const s=Hd(182,96),r=Hd(92,56),a=i(t,"负潮 · 鲸身与喉褶",s,n);i(t,"负潮 · 游鳍与尾叶",b7(),n);const c=new st({uniforms:o,vertexShader:Ud,fragmentShader:Nd,defines:{TITAN_EYE:1}}),f=i(t,"负潮 · 浮光眼",M7(),c);function l(C,q){const z=new st({uniforms:o,vertexShader:C,fragmentShader:q,transparent:!0,depthWrite:!1,side:Je});return z.forceSinglePass=!0,z}const d=i(t,"负潮 · 悬瀑",S7(),l(A7,T7)),u=i(e,"负潮 · 破浪",q7(),l(C7,j7)),m=$7(o),p=y7(o.clockT,!1,v3(-363,0));t.add(p),m.name="负潮 · 珠雾",e.add(m),d.renderOrder=5,u.renderOrder=6,m.renderOrder=7;let g=e;for(;g.parent;)g=g.parent;const v=g.children.find(C=>C.isDirectionalLight&&C.intensity>2);function k(C,q,z,T=!0){var w,h;o.clockT.value=q;const b=v7(q,!1,o.swimming.value);o.lift.value=t.position.y=4.2*v0(b.x)+1.2*v0(b.y)+1.4*b.w,v&&o.sun.value.subVectors(v.position,v.target.position).normalize();const x=z?Math.hypot(z.x,z.y,z.z):0,P=T?1280:670;x>P+70?a.geometry=r:x<P&&(a.geometry=s),f.visible=x<1760,d.visible=x<2300,u.visible=x<(T?2300:1200),m.visible=x<1550,m.geometry.setDrawRange(0,T?4400:1650),o.px.value=(h=(w=g.userData.lightTrails)==null?void 0:w.pix)!=null&&h.y?.86/g.userData.lightTrails.pix.y:825}return{deck:t,height:v3,update:k}}const Xn=(e=0,t=0,o=0)=>new Ce(e,t,o),{max:Ks,min:Cr,abs:L7,hypot:V7,sin:Zd,cos:Yd}=Math;function D7(e,t){const o=[],n=[],i={bridgeDown:0,galleryDown:0,treesDown:0,rocksDown:0,riverDown:0,lotusDown:0},s=Xn(),r=Xn(),a=Xn(),c=Xn();function f(S,M){const j={kind:S,down:!1,wear:0,pieces:[],children:[],bounds:new Ec};return M&&M.children.push(j),o.push(j),j}function l(S,M=0){let j=0,$=0;const V=[],D={ranges:V,dirty:!1};n.push(D);function Q(_,F=!1){const B=M?S.length/M:S.xyz.length/3,O=M?B:S.indices.length;if($<B){const K={start:j,end:O,first:$,last:B,part:_,group:D,decorative:F,box:new Ec};_==null||_.pieces.push(K),V.push(K)}j=O,$=B}return Q.bindMesh=_=>{const F=_.geometry;D.mesh=_;const B=F.attributes.position;for(const O of V)if(!(!O.part||O.decorative)){for(let K=O.first;K<O.last;K++)O.box.expandByPoint(s.fromBufferAttribute(B,K));O.part.bounds.union(O.box)}D.points=!!M},Q}function d(){for(const S of n){if(!S.dirty)continue;S.dirty=!1;const M=S.mesh.geometry;S.points&&!M.index&&M.setIndex(Array.from({length:M.attributes.position.count},($,V)=>V)),S.original??(S.original=M.index.array.slice());let j=0;for(const{part:$,start:V,end:D}of S.ranges)$!=null&&$.down||(M.index.array.set(S.original.subarray(V,D),j),j+=D-V);M.index.needsUpdate=!0,M.setDrawRange(0,j)}}function u(S){let M=1/0;for(const j of o)if(!(j.down||!S.intersectsBox(j.bounds)))for(const $ of j.pieces){const{group:V,box:D,start:Q,end:_,decorative:F}=$;if(F||!V.mesh.visible||!S.intersectBox(D,s)||!D.containsPoint(S.origin)&&S.origin.distanceToSquared(s)>M)continue;if(V.points){M=Cr(M,S.origin.distanceToSquared(s));continue}const{index:B,attributes:O}=V.mesh.geometry,K=V.original||B.array,Z=O.position;for(let te=Q;te<_;te+=3)r.fromBufferAttribute(Z,K[te]),a.fromBufferAttribute(Z,K[te+1]),c.fromBufferAttribute(Z,K[te+2]),S.intersectTriangle(r,a,c,!1,s)&&(M=Cr(M,S.origin.distanceToSquared(s)))}return M===1/0?null:S.at(Math.sqrt(M),Xn())}let m;const p=[],g=new q0,v=new M1;function k(S,M,j){const{group:$,box:V}=S;if(!m){const O=$.mesh.geometry.clone();O.setDrawRange(0,0),m=new wt(O,$.mesh.material),m.name="断拱与飞檐",m.frustumCulled=!1,e.add(m)}const D=V.getCenter(Xn()),Q=Math.atan2(D.z-M.z,D.x-M.x)+(t()-.5)*1.8,_=(1+Cr(1.3,j*.014))*(1.8+t()*6),F=3+t()*7,B=(F+Math.sqrt(F*F+64*Ks(0,D.y)))/32;p.push({piece:S,center:D,vx:Yd(Q)*_,vz:Zd(Q)*_,lift:F,land:B,t:0,spin:(t()-.5)*4.8})}function C(S,M){if(!p.length)return;let j=0,$=0;const V=m.geometry,D=V.attributes;for(const Q of p){Q.t+=S;const{piece:_,center:F,vx:B,vz:O,lift:K,spin:Z,t:te,land:ye}=Q;if(te>ye+.46)continue;const{group:le,first:se,last:ze,start:we,end:fe}=_,N=le.mesh.geometry.attributes,ne=Ks(0,1-Ks(0,te-ye)/.46),ie=F.x+B*te,ue=F.z+O*te,I=F.y+K*te-16*te*te;te>=ye&&te-S<ye&&x<=0&&(M(ie,ue,20),x=.064),g.makeRotationFromEuler(v.set(Z*te,Z*.62*te,.33*B*te));for(let G=se;G<ze;G++)s.fromBufferAttribute(N.position,G).sub(F).multiplyScalar(ne).applyMatrix4(g),D.position.setXYZ(G,s.x+ie,s.y+I,s.z+ue),s.fromBufferAttribute(N.normal,G).applyMatrix4(g),D.normal.setXYZ(G,s.x,s.y,s.z);V.index.array.set(le.original.subarray(we,fe),$),$+=fe-we,p[j++]=Q}V.index.needsUpdate=D.position.needsUpdate=D.normal.needsUpdate=!0,V.setDrawRange(0,$),p.length=j,m.visible=j>0}const q=380,z=[],T=new Yc;let b,x=0;const P={bridge:[15526872,13358280,7571079],gallery:[1270117,9910564,16760398,14870748],rocks:[5857897,8229234,5464119],river:[6323081,4811115,7583421],trees:[7620390,8538424,4422711,16767962],lotus:[4748599,16435903,5737041]};function w(S,M,j,$,V,D=!1){const{group:Q,part:_,first:F,last:B}=S;b||(b=new jo(new q2,new jn,q),b.name="断桥碎玉与飞枝",b.frustumCulled=!1,b.count=0,e.add(b));const O=_.kind,K=O==="trees"||O==="lotus",Z=O==="gallery"||K,te=P[O],ye=Cr(1.7,.75+j*.013);for(let le=0;le<V&&z.length<q;le++){const se=Xn().fromBufferAttribute(Q.mesh.geometry.attributes.position,F+Math.floor(t()*(B-F)));se.y=Ks(.22,se.y);const ze=Math.atan2(se.z-M.z+(($==null?void 0:$.z)||0)*.7,se.x-M.x+(($==null?void 0:$.x)||0)*.7)+1.7*(t()-.5),we=ye*(3+t()*10),fe=Xn(we*Yd(ze),(3+t()*11)*ye,we*Zd(ze)),N=(.37+t()*.83)*(D?.23:K?.4:O==="river"||O==="rocks"?1.8:1),ne=Q.points||O==="lotus",ie=ne?Xn(.84,.061,.46):Z?Xn(.32,.35,2.75):Xn(1.15,.73,1.37);ie.multiplyScalar(N);const ue=new ao(ne?O==="trees"&&Q.mesh.name==="繁花绣枝"?16368575:7442482:te[Math.floor(t()*te.length)]);z.push({pos:se,vel:fe,size:ie,color:ue,spin:(t()-.5)*9,t:0,wet:!1,sliver:ne})}}function h(S,M){if(!b)return;x-=S,C(S,M);let j=0;for(const V of z){V.t+=S;const{pos:D,vel:Q,size:_,t:F,spin:B,sliver:O}=V;V.wet?D.addScaledVector(Q,S):(Q.y-=(O?18:32)*S,D.addScaledVector(Q,S),D.y<=0&&(V.wet=!0,V.landed=F,!O&&x<=0&&V7(D.x,D.z)<99&&(M(D.x,D.z,Cr(14,4+L7(Q.y)*.22)),x=.079),Q.multiplyScalar(.12),Q.y=O?0:-1.43,D.y=O?.06:0));const K=V.wet?Ks(0,1-(F-V.landed)/(O?1.34:.72)):1;K===0||F>6||(T.position.copy(D),T.scale.copy(_).multiplyScalar(K),O&&V.wet?T.rotation.set(0,B,0):T.rotation.set(F*B,B*.71+F,F*(B+1.2)),T.updateMatrix(),b.setMatrixAt(j,T.matrix),b.setColorAt(j,V.color),z[j++]=V)}const $=b.count;b.count=z.length=j,b.visible=j>0,(j||$)&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0)}function y(S,M,j,$){const V=j==="nine",D=V?1.85:j==="rift"?Ks(2,M*.31):Ks(2,M*.76),Q=[];for(const O of o){if(O.down||O.bounds.distanceToPoint(S)>D)continue;let K=1/0,Z;for(const te of O.pieces){if(te.decorative)continue;const ye=te.box.distanceToPoint(S);ye<K&&(K=ye,Z=te)}K<=D&&Q.push({part:O,d:K,closest:Z})}Q.sort((O,K)=>O.d-K.d);const _=[];function F(O){if(!O.down){O.down=!0,i[O.kind+"Down"]++,_.push(O);for(const K of O.pieces)K.group.dirty=!0;for(const K of O.children)F(K)}}for(const{part:O,closest:K}of Q)O.down||(O.wear+=V?O.kind==="trees"||O.kind==="lotus"?.55:.36:1,O.wear>=1?F(O):z.length<q&&w(K,S,M,$,4,!0));const B=Ks(1,Cr(28,Math.floor(q/Ks(_.length,1))));if(_.length){z.length>q*.45&&z.splice(0,z.length-Math.floor(q*.32));for(const O of _){const K=O.pieces.filter(Z=>!Z.decorative);if(O.kind==="bridge"||O.kind==="gallery")for(const Z of K)k(Z,S,M);for(let Z=0;Z<B;Z++)w(K[Math.floor(t()*K.length)],S,M,$,1)}d()}return _.length>0}function A(){for(const S of o){if(S.down)for(const M of S.pieces)M.group.dirty=!0;S.down=!1,S.wear=0}for(const S in i)i[S]=0;p.length=z.length=x=0,m&&(m.visible=!1,m.geometry.setDrawRange(0,0)),b&&(b.count=0,b.visible=!1),d()}return{batch:l,section:f,aim:u,update:h,strike:y,reset:A,stats:()=>({...i,gardenFragments:z.length,fallingSpans:p.length})}}const{sin:Nt,cos:Io,PI:da,hypot:Ka,min:Ql,max:dn,abs:go,sqrt:x3}=Math,Xs=2*da,Xa=e=>-48-.54*e+4*Nt(e*.086),x1=99.8,Gd=(e,t,o)=>new Ce(e,t,o);function I7(e){const o=new Uint8Array(262144),n=Float32Array.from({length:256*256},()=>e()),i=(r,a,c)=>{const f=r*c/256,l=a*c/256,d=f%1,u=l%1,m=f|0,p=l|0,g=(m+1)%c,v=(p+1)%c;return(n[m+p*256]*(1-d)+n[g+p*256]*d)*(1-u)+(n[m+v*256]*(1-d)+n[g+v*256]*d)*u};for(let r=0;r<256;r++)for(let a=0;a<256;a++){let c=(r+a*256)*4;o[c++]=255*(.42*i(r,a,16)+.29*i(r,a,32)+.17*i(r,a,64)+.12*i(r,a,128)),o[c++]=255*i(a,r,32),o[c++]=255*i(r,a,8),o[c]=255*e()}const s=new V5(o,256,256);return s.wrapS=s.wrapT=D5,s.magFilter=I5,s.minFilter=R5,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}function R7(e){const t=new jn({vertexColors:!0,side:Je});return t.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.fragmentShader=`uniform sampler2D springMap; uniform float t; varying vec3 vStone;
`+o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=vStone.xz+vStone.y*vec2(.12,.29);
      vec4 stone=texture2D(springMap,p*.059);
      float grain=texture2D(springMap,p*.28).r;
      vec4 stria=texture2D(springMap,p*vec2(.173,.091)+vStone.y*.053+stone.b*.091);
      float fleck=texture2D(springMap,p*.82).r;
      float f=clamp(.9+1.09*(stone.r-.5)+.74*(grain-.5)+.42*(fleck-.5)+.53*(stria.r-.5),.31,1.62);
      float moss=smoothstep(.53,.72,stone.r*.5+stria.b*.4+grain*.23);
      if(vStone.y>-.07){
        float vein=texture2D(springMap,p*vec2(.11,.28)+vStone.y*vec2(.029,.141)).g;
        float g=clamp((grain+fleck+stria.r+vein)*.25,0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.078,.134,.012),.83*moss);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.188,.197,.162),1.-smoothstep(.4,.53,g));
        diffuseColor.rgb*=.64+.57*smoothstep(.22,.67,g);
        diffuseColor.rgb*=mix(vec3(.38,.56,.53),vec3(1.),smoothstep(.0,.82,vStone.y));
      }
      diffuseColor.rgb*=f;
      if(vStone.y<.03){
        vec2 q=p*.045+.018*stone.gb;
        float ripple=texture2D(springMap,q+t*.008).b+.47*texture2D(springMap,q.yx-.011*t).b;
        float rays=1.-smoothstep(.0,.065,abs(ripple-.73));
        diffuseColor.rgb+=vec3(.3,.72,.53)*rays*(.18+.74*stone.r);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.009,.206,.245),.25*clamp(-vStone.y,0.,3.));
      }
    `)},t.customProgramCacheKey=()=>"celestial-rock",t}function Q7(e,t,o,n,i){const s=new ls,r=new ls,a=new ls,c=[],f=n.batch(s),l=n.batch(a),d=(h,y,A,S,M,j,$=!0,V=s,D=8)=>{const Q=t()*Xs,_=[0,.86,1,.89,.655,0],F=[0,.22,.68,.894,.974,1];V.patch(D,5,(B,O)=>{const K=B*Xs,Z=_[Math.round(O*5)]*(1+.11*Io(3*K+Q)+.08*Nt(5*K-O*2+Q)),te=F[Math.round(O*5)]+Nt(O*da)*(.053*Nt(3*K+O*4+Q)+.041*Io(K*5+O*2)),le=$&&te>.71+.14*Io(K*3+Q)?te>.89?7573561:4741422:V===r?7188383:te>.65?9675937:6583414;return[h+S*(Z*Io(K)-.1*O),y+M*(te*2-1),A+j*Nt(K)*Z,le,.39+.65*O+.27*t()]})};function u(h,y,A,S,M,j=-3){const $=n.section("rocks");c.push({x:h,z:y,w:A*.92,d:S*.92,h:M,part:$}),d(h,(j+M)/2,y,A,(M-j)/2,S,!0,s,17),f($);for(let V=0;V<9;V++){const D=Xs*V/9,Q=h+A*.77*Io(D),_=y+S*.77*Nt(D),F=M-(M-j)*t()*.37,B=A*(.17+t()*.23);d(Q,(j+F)*.5,_,B,(F-j)*.5,B),f($),V%4===0&&A>3.6&&(F<7||_>Xa(Q)+13)&&v(Q,F-.33,_,B*.73,$)}}const m=[],p=ar(407),g=n.batch(m,5);function v(h,y,A,S,M){const j=t()*Xs,$=[h+S*.65*Io(j),y+1.45*S,A+.65*S*Nt(j)];a.beam([h,y-S*.44,A],$,.11*S,4864549,.06*S);for(let D=0;D<6;D++){const Q=D===5?0:S*(.62+t()*.54),_=D*2.39+j,F=[$[0]+Io(_)*Q,$[1]-S*(1-D/5)*.86,$[2]+Nt(_)*Q];a.beam([$[0]-.18*S*Io(j),F[1]-.37*S,$[2]-.18*S*Nt(j)],F,.062*S,5518368,.02*S);const B=S*(.69+t()*.54);for(let O=0;O<46;O++){const K=p()*Xs,Z=x3(p()),te=p(),ye=.46*te-.31*Z*Z;m.push(F[0]+Io(K)*B*Z,F[1]+S*ye,F[2]+Nt(K)*S*.78*Z,S*(.37+.59*p()),.04+D*.036+.52*te+.31*p()-.19*Z)}}const V=n.section("trees",M);l(V),g(V)}r.patch(72,18,(h,y)=>{const A=h*Xs,S=y*x1*Io(A),M=y*x1*Nt(A);return[S,-2.65+.43*Io(S*.31)*Nt(M*.27),M,4699307,.7+.62*t()]});for(let h=0;h<218;h++){const y=(t()-.5)*63,A=t()*105-27,S=.28+t()**2*2.21;d(y,-2.34,A,S,.46+S*.47,S*.76,!1,r,7)}for(let h=0;h<103;h++){const y=Xs*h/103;if(go(Nt(y))>.967||h%23>16)continue;const A=2.1+t()*6;d(96*Io(y),-2.8,96*Nt(y),A,3+t()*3,A*.76),f(n.section("rocks"))}const k=(h,y)=>{const A=-92+146*h;return[A,43,Xa(A)-y*(8+33*Nt(da*h)**.5)]};for(const[h,y]of i.entries())s.patch(6,14,(A,S)=>{const[M,j,$]=k((h+A)/i.length,S);return[M,j-.63+.24*Nt(M*.1+$*.32),$,3783354,.82+.21*t()]}),f(y);for(let h=0;h<34;h++){const y=(h+.5)/34,[A,,S]=k(y,0),M=k(y,0)[2]-k(y,1)[2],j=42.6+t()*.5,$=12+23*Math.exp(-((A/18)**2))-t()*3;d(A,(j+$)/2,S-M*.55-3.86,7.2,(j-$)/2,M*.42,!1),d(A,42.5,S-M,5.6,1.8+t()*4.1,5);const V=i[Math.floor(h/2)];f(V),h%3===0&&v(A,45,S-M,2.4+t()*1.9,V)}for(const h of[[-58,-30,22,20,48],[-79,-3,18,21,54],[-54,-5,9,12,28],[-66,22,13,15,19],[-37,-55,13,16,51],[42,-80,21,14,48],[57,-61,10,13,36],[63,-49,16,14,24],[56,-24,12,13,16],[-17,-14,7,7,3],[40,-14,9,8,3],[34,16,8,21,4],[26,43,8,6,3],[20,43,4,4,2.5],[-31,28,8,6,2.3],[-12,53,3.3,2,1.25]])u(...h);for(let h=0;h<78;h++){const y=14+t()*20,A=39+t()*7,S=t()*1.9+.5;d(y,-.71,A,S,1.17+t()*1.51,S*.79),f(n.section("rocks"))}const C=ar(37811),q=(h,y)=>{let A=null,S=1/0;for(const M of c){const j=Ka(h-M.x,y-M.z);j<S&&(S=j,A=M.part)}return A};function z(h,y,A,S){for(let M=0;M<9;M++){const j=M*2.399,$=(.39+.85*C())*S,V=(.61+C())*S,D=(Q,_=0)=>[h+$*Io(j)*Q+_*Nt(j),y+V*(1.7*Q-1.18*Q*Q),A+$*Nt(j)*Q-_*Io(j)];a.beam(D(0),D(.56),.018*S,7313724,.012*S,4),a.beam(D(.56),D(1),.012*S,11386716,.003*S,4);for(let Q=0;Q<6;Q++)for(let _ of[-1,1]){const F=.09+Q*.13,B=S*(.069+.13*Nt(da*F))*_;a.patch(1,1,(O,K)=>[...D(F+O*.1+K*.17,B*K*(1-O*.4)),K?11059013:3761965,.51+.4*K+.24*F])}}}for(const[h,y,A,S]of[[16,1.15,44,.83],[18,1.16,44.6,1.16],[19.5,1.25,45,1.24],[15.6,.63,43.1,.99],[-11.3,1.06,52.4,.86],[-11.9,1.03,53.3,1.01],[-12.2,.63,54.1,1.3],[-27.5,1.86,28,1.2],[-29,1.61,29,1.8],[-13,2.31,-12,1.5]])z(h,y,A,S),l(q(h,A),!0);const T=R7(o),b=s.finish(e,"苔壁与悬河石脊",T),x=r.finish(e,"水下卵石与流光",T,!1),P=a.finish(e,"岩松",new jn({side:Je,vertexColors:!0}));P.castShadow=!1;const w=N5(P,m,!1);return f.bindMesh(b),l.bindMesh(P),g.bindMesh(w),{cliffs:b,bottom:x,pines:w,shelves:c,supports:[q(20,43),q(-17,-14)]}}function _7(e,t,o,n){const i=new ls,s=[],r=o.batch(i),a=(g,v,k,C,q=-1)=>{const z=x=>q<0?x:(q+x)/n.length,T=i.xyz.length/3;i.patch(g,v,(x,P)=>k(z(x),P),16777215);let b=T*3;for(let x=0;x<=v;x++)for(let P=0;P<=g;P++)i.tint[b++]=z(P/g),i.tint[b++]=x/v,i.tint[b++]=C;r(n[q],!0)},c=ar(736);for(let g=0;g<n.length;g++){for(let v=0;v<3;v++)a(11,12,(k,C)=>{const q=-92+146*k,z=Nt(q*1.3)+.37*Nt(q*3.77);return[q-.8*C,43.02-C*C*45,Xa(q)-3.1+C*10.3+2.15*Nt(C*da)+z*(.24+C*1.1)+v*1.13]},v,g);a(5,8,(v,k)=>{const C=-92+146*v;return[C,43+.04*Nt(C*.94),Xa(C)-3-k*(5+33*Nt(v*da)**.5)]},3,g)}const f=o.batch(s,1);for(let g=0;g<86;g++){const v=-80+c()*130;s.push([v,c()**2*6,Xa(v)+8+c()*6,6+c()*12]),f(n[Math.floor((v+92)/146*n.length)],!0)}a(232,8,(g,v)=>[(x1+.65+v*4)*Io(g*Xs),-105*v*v,(x1+.65+v*4)*Nt(g*Xs)],4);const l=new st({uniforms:t,transparent:!0,depthWrite:!0,side:Je,vertexColors:!0,forceSinglePass:!0,vertexShader:`
    varying vec3 p,st;
    uniform float t;
    void main(){
      st=color;
      p=position;
      if(st.z!=3.)p.z+=.35*st.y*sin(t*3.+p.x*1.74-st.y*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
      varying vec3 p,st;
      uniform sampler2D springMap;
      uniform float t;
      void main(){
        vec2 v=vec2(st.x*(st.z==4.?2.8:1.),st.y);
        if(st.z==3.){
          vec3 q=texture2D(springMap,p.xz*.034-vec2(.001,.011)*t).rgb;
          gl_FragColor=vec4(mix(vec3(.008,.31,.4),vec3(.48,.94,1.),smoothstep(.25,.93,q.r)),.86);
          return;
        }
        float phase=v.y-t*(.25+.028*st.z);
        vec4 a=texture2D(springMap,vec2(v.x*4.6,phase*.35)+st.z*.258);
        vec4 b=texture2D(springMap,vec2(v.x*18.+a.r*.085,phase*.67));
        vec4 c=texture2D(springMap,vec2(v.x*1.73+.02*a.r,st.z*.3));
        float spray=smoothstep(.38,.82,.4*b.r+.32*a.b+.28*a.r+.1*v.y);
        float density=clamp((c.r-.3)*2.7+spray*.47,.0,1.);
        float alpha=mix(.58,.23,step(.5,st.z))*density;
        if(st.z==4.)alpha=(.23+.5*density)*(1.-smoothstep(.31,1.,v.y))*(1.-.8*smoothstep(.095,.37,v.y)*step(.65,c.b));
        else {
          float open=1.-smoothstep(3.,19.,abs(p.x-1.6)+2.68*(c.b-.5));
          alpha*=1.-open*.85*smoothstep(.18,.56,v.y+.067*a.r);
          alpha*=1.-smoothstep(.91,1.,v.y);
        }
        vec3 col=mix(vec3(.12,.39,.56),vec3(1.48,1.84,1.98),clamp(spray*.85+.58*b.r+.16*v.y-.14,0.,1.));
        if(alpha<.004)discard;
        gl_FragColor=vec4(col,alpha);
      }`}),d=i.finish(e,"天汉垂帘",l,!1);r.bindMesh(d),d.renderOrder=2;const u=new _t;u.setAttribute("position",new Oe(s.flatMap(g=>g.slice(0,3)),3)),u.setAttribute("diameter",new Oe(s.map(g=>g[3]),1));const m=new ai(u,new st({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float t;
      attribute float diameter;
      varying float fade;
      void main(){
        vec3 p=position;
        float f=fract(t*.09+diameter*.27);
        p.y+=f*10.;
        p.x+=sin(f*4.+diameter)*3.;
        vec4 q=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=min(380.,diameter*(.64+f)*890./max(1.,-q.z));
        fade=sin(f*3.14159)*smoothstep(3.,16.,-q.z)*smoothstep(1.,12.,abs(p.x));
      }`,fragmentShader:`
      varying float fade;
      uniform sampler2D springMap;
      uniform float t;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float r=length(v);
        float cloud=texture2D(springMap,gl_PointCoord*.17-.013*t).r;
        gl_FragColor=vec4(.82,1.14,1.37,.61*fade*(1.-smoothstep(.0,.5,r))*cloud);
      }`}));f.bindMesh(m),m.name="飞沫岚雾",m.renderOrder=3,e.add(m);const p=new wt(new Kt(102,47),new st({transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0,vertexShader:"varying vec2 v; void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 v;
      void main(){
        float r=(length(v+vec2(.0,32.))-44.)/3.35;
        vec3 spectrum=vec3(1.2,.91,1.2)*exp(-pow(abs(r-vec3(.54,.0,-.58))*2.35,vec3(2.)));
        gl_FragColor=vec4(.24+spectrum,.32*(1.-smoothstep(.48,1.,abs(r)))*smoothstep(-23.,-4.,v.y));
      }`}));return p.position.set(-41,23.2,10),p.rotation.y=.38,p.name="霓桥",p.renderOrder=4,e.add(p),{mist:m,falls:d,bow:p}}function F7(e,t,o){const n=Array.from({length:6},()=>new or(0,0,-10,0)),i=new Ed(new Q8(x1+.68,196),{textureWidth:512,textureHeight:320,multisample:0,clipBias:.002,shader:{name:"Tianhe",uniforms:{...Ed.ReflectorShader.uniforms,mirroring:{value:0}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 xz;
        varying vec3 eye;
        void main(){
          xz=vec2(position.x,-position.y);
          eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform sampler2D springMap,tDiffuse;
        uniform vec4 wave[6];
        uniform float t,mirroring;
        varying vec4 projected;
        varying vec2 xz;
        varying vec3 eye;
        void main(){
          vec2 p=xz;
          float dist=length(eye);
          vec2 n1=texture2D(springMap,p*.021+vec2(.014,.013)*t).rg-.5;
          vec2 n2=texture2D(springMap,p.yx*vec2(.078,.037)-vec2(.027,.009)*t).gr-.5;
          vec2 n3=texture2D(springMap,p*.16+.023*n1+vec2(-.011,.057)*t).rg-.5;
          vec2 slope=.234*n1+.124*n2+.09*n3;
          float spray=0.;
          for(int i=0;i<6;i++){
            vec4 w=wave[i];
            float age=t-w.z;
            if(age>2.6 || age<0.)continue;
            vec2 dv=p-w.xy;
            float radius=length(dv);
            float edge=radius-age*(4.+.34*w.w);
            float fade=clamp(1.-age*.384,0.,1.)*(1.-smoothstep(.15,1.83+.07*w.w,abs(edge)));
            slope+=dv/max(.01,radius)*.29*fade*sin(edge*6.1);
            spray+=fade*(.21+.79*smoothstep(.44,.96,cos(edge*6.1+n1.x)));
          }
          vec3 V=normalize(eye);
          vec3 N=normalize(vec3(slope.x,1.,slope.y));
          float facing=clamp(dot(V,N),.0,1.);
          float fres=pow(1.-facing,3.);
          vec3 reflection=vec3(.55,.83,.99);
          if(mirroring>.5){
            vec2 ref=projected.xy/max(.01,projected.w);
            ref+=slope*vec2(.15,.32)*(.7+.84*fres);
            reflection=texture2D(tDiffuse,clamp(ref,.003,.997)).rgb;
          }
          float light=smoothstep(.4,.93,n1.y+n2.x+.43);
          vec3 base=mix(vec3(.006,.246,.292),vec3(.023,.73,.681),light);
          float sheen=pow(max(.0,dot(reflect(-V,N),normalize(vec3(-.35,.32,-1.)))),230.);
          float glint=smoothstep(.32,.51,n2.x+n3.y*.7)*smoothstep(.04,.22,n1.x+n2.y);
          float impact=abs(p.y+40.+.54*p.x-4.*sin(p.x*.086));
          float bank=1.-smoothstep(.4,5.,impact);
          bank+=smoothstep(97.,100.,length(p));
          float foam=clamp(spray+bank*(.43+.81*n3.y+.33*n1.x),0.,1.);
          vec3 color=mix(base,reflection*1.27,clamp(.17+.64*fres+n3.x*.24,0.,.94));
          color+=vec3(1.36,1.21,.86)*(glint+2.19*sheen);
          color=mix(color,vec3(1.41,1.96,1.94),foam*.84);
          #if CEL_SURFACE
            // Round over the edge of each ink band so a moving reflection
            // can cross it without changing a whole shade in one frame.
            vec3 scaled=color*5.;
            vec3 width=clamp(.12+.55*fwidth(scaled),vec3(.12),vec3(.5));
            vec3 band=floor(scaled)+smoothstep(.5-width,.5+width,fract(scaled));
            color=mix(color,band*.2,.62);
          #else
            if(INK_SURFACE>.5)color=mix(color,floor(color*5.+.5)*.2,.62);
          #endif
          gl_FragColor=vec4(color,clamp(.31+.55*fres+glint+sheen+foam,.28,.98));
        }`}});i.name="灵泉·澄澈倒影",i.getRenderTarget().texture.type=_8,i.rotation.x=-da/2,i.renderOrder=1,e.add(i);const s=I6(y5(i.material));Object.assign(s.uniforms,t,{wave:{value:n}}),s.transparent=!0,s.depthWrite=!0;const r=new F8;r.background=new ao(11065073);const a=new ma({vertexColors:!0,side:Je}),c=o.map(k=>{const C=new wt(k.geometry,k.material.isShaderMaterial?k.material:a);return C.matrixAutoUpdate=!1,r.add(C),C}),f=i.onBeforeRender;i.onBeforeRender=function(k,C,q){if(!(!s.uniforms.mirroring.value||q.position.y<=i.matrixWorld.elements[13])){for(let z=0;z<c.length;z++)c[z].matrix.copy(o[z].matrixWorld),c[z].matrixWorldNeedsUpdate=!0,c[z].visible=o[z].visible;f.call(i,k,r,q)}};const l=[],d=[];for(let k=0;k<n.length;k++)for(let C=0;C<46;C++)l.push(0,0,0),d.push(k,C*2.399,C*.293%1);const u=new _t;u.setAttribute("position",new Oe(l,3)),u.setAttribute("param",new Oe(d,3));const m=new ai(u,new st({uniforms:s.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 param;
      uniform float t;
      uniform vec4 wave[6];
      void main(){
        vec4 w=wave[int(param.x)];
        float age=max(0.,t-w.z);
        float k=param.z;
        float height=age*(1.8+sqrt(w.w)*3.*k-8.2*age);
        vec2 p=w.xy+vec2(cos(param.y),sin(param.y))*(.16+age*(1.+k*3.+w.w*.17));
        vec4 q=modelViewMatrix*vec4(p.x,height,p.y,1.);
        gl_Position=projectionMatrix*q;
        if(height<=.0)gl_Position=vec4(2.,2.,2.,1.);
        gl_PointSize=clamp((28.+50.*k)/max(.01,-q.z),1.,6.);
      }`,fragmentShader:"void main(){gl_FragColor=vec4(1.42,1.96,2.14,1.-smoothstep(.12,.5,length(gl_PointCoord-.5)));}"}));m.frustumCulled=!1,m.name="御剑激水",m.renderOrder=4,e.add(m);let p=0,g=-1;const v=(k,C,q)=>{n[p++%n.length].set(k,C,t.t.value,q)};return{update(k,C,q,z,T){if(s.uniforms.mirroring.value=T?1:0,k>g&&C.y>-.6&&C.y<4.8&&Ka(C.x,C.z)<x1){const b=q?Ka(q.x,q.z):0;b>4||z?(v(C.x,C.z,z?9:Ql(5,b*.074)),g=k+.126):C.y<2.25&&(v(C.x,C.z,.07),g=k+1.46)}m.visible=n.some(b=>k-b.z<2.1)},splash:v,reset(){p=0,g=-1,m.visible=!1;for(const k of n)k.set(0,0,-10,0)}}}function W7(e){const t=new St;t.name="天河灵泉",e.add(t);const o=ar(30179),n=new H3({vertexColors:!0,side:Je,roughness:.47,metalness:.095}),i=new jn({vertexColors:!0,side:Je}),s={t:{value:0},springMap:I7(o)},r=D7(t,ar(638)),a=Array.from({length:17},()=>r.section("river")),c=M=>a[dn(0,Ql(a.length-1,Math.floor((M+92)/146*a.length)))],{walks:f,frame:l,damage:d,bridgeUp:u,galleryUp:m}=d7(t,n,r),p=Array.from({length:6},(M,j)=>{const $=-12+j*8,V=[cs(0,4,4.7,4,8.6,9.25)];for(const D of[-2.65,2.65])V.push(cs(D,0,.31,.31,3,8.6)),j===5&&V.push(cs(D,8,.31,.31,3,8.6)),(j<5||D>0)&&V.push(cs(D,4,.14,4,3,4.26));return{z:$,collide:A2(Gd(27,0,$),0,V)}}),{shelves:g,cliffs:v,bottom:k,pines:C,supports:q}=Q7(t,o,s,r,a),{mist:z,falls:T,bow:b}=_7(t,s,r,a),x=p7(t,i,o,s,r,q),P=F7(t,s,[f,l,v,x.trees,T]);function w(M,j,$=0){if(go(M)>105||go(j)>115)return-1/0;let V=Ka(M,j)<=100?0:-1/0;for(const B of g){if(B.part.down)continue;const O=(M-B.x)/B.w,K=(j-B.z)/B.d,Z=O*O+K*K;Z<1&&(V=dn(V,B.h*(1-.38*Z*Z)))}m(j)&&go(M-27)<4&&go(j-12)<25.25&&(V=dn(V,3.04)),m(-13)&&go(M-32)<5.5&&go(j+13)<3.5&&(V=dn(V,3.04));const D=M-18,Q=j-32,_=Io(.24),F=Nt(.24);if(!d.down&&dn(go(D*_+Q*F),go(Q*_-D*F))<6.4&&(V=dn(V,3.01)),u(M)&&go(j+14)<2.61&&go(M-12)<=25){const B=H5(M);(go(M-12)>=16.5||$>=B-1.83)&&(V=dn(V,B))}if($>34&&M>=-92&&M<=54&&!c(M).down){const B=Xa(M)-j;B>=0&&B<8+33*x3(Nt(da*(M+92)/146))&&(V=dn(V,43))}if(!d.down&&$>9.35){const B=dn(go(D*_+Q*F),go(Q*_-D*F));B<7.82&&(V=dn(V,10.21+4.52*(1-B/7.82)**2+.64*(1-B/7.82)))}return m(j)&&go(M-27)<4.8&&go(j-12)<26&&$>=8.56&&(V=dn(V,9+2.79*(1-go(M-27)/4.8)**2)),V}const h=new Ce;let y=0,A=0;function S(M){const j=d.aim(M),$=r.aim(M);let V=j&&(!$||j.distanceToSquared(M.origin)<$.distanceToSquared(M.origin))?j:$;if(M.direction.y<-1e-4){const D=(43-M.origin.y)/M.direction.y;if(D>0&&(!V||V.distanceToSquared(M.origin)>D*D)){const{x:Q,z:_}=M.at(D,h);Q>=-92&&Q<=54&&!c(Q).down&&Xa(Q)>=_&&Xa(Q)-_<=8+33*x3(dn(0,Nt(da*(Q+92)/146)))&&(V=Gd(Q,43,_))}}return V}return{aim:S,height:w,collide(M,j,$,V){const D=j.x-((V==null?void 0:V.x)??0),Q=j.z-((V==null?void 0:V.z)??0);if(D<5||D>35||Q<-17||Q>48)return!1;if(d.collide(M,j,$,V))return!0;for(const _ of p)if(m(_.z)&&_.collide(M,j,$,V))return!0;return!1},update(M,j,$,V,D=!1,Q=!0){d.update(M),s.t.value=j,d.down&&(A+=M,l.parent.position.y=1.85-Ql(27,dn(0,A-1.58)**2*2.8)),r.update(M,P.splash);const _=Ka($.x,$.y,$.z);if(t.visible=_<1020,!t.visible)return;const F=Q&&_<176;k.visible=_<245,l.castShadow=f.castShadow=v.castShadow=x.trees.castShadow=_<260,C.castShadow=!1,l.parent.visible=f.visible=_<615,x.trees.visible=_<385,x.lotus.visible=_<178,C.parent.visible=_<572,C.material.uniforms.wind.value=j,x.petals.visible=x.trees.visible,z.visible=b.visible=_<388,P.update(j,$,V,D,F),x.update(j,$)},strike(M,j,$,V){if(Ka(M.x,M.z)>105+j)return!1;go(M.y)<j+6&&Ka(M.x,M.z)<100&&P.splash(M.x,M.z,Ql(34,dn(.7,j)));const D=d.down,Q=r.strike(M,j,$,V);let _=$;return["lotus","seal","palm","stars"].includes($)&&(_="nova"),$==="nine"&&Ka(M.x-18,M.z-32)<10&&M.y<18&&++y>=3&&(_="great"),d.strike(M,j,_,V),Q||d.down&&!D},stats(){return{...d.stats(),...r.stats(),active:t.visible}},reset(){A=y=0,l.parent.position.y=1.85,d.reset(),r.reset(),P.reset()}}}function E7(e,t){const o=T2(e,946),n=o.crag(0,-4,0,100,156,{fallsCount:3}),i=o.build(),s=n.ranges.find(z=>z.positions),r=e.children.find(z=>{var T;return((T=z.geometry)==null?void 0:T.index)===s.attr}).geometry,{position:a,color:c}=r.attributes;r.computeBoundingSphere();const f=new Ce,l=n.box.clone(),d=Array.from({length:14},()=>({vertices:[],rocks:[],box:new Ec,wear:0,down:!1}));function u({x:z,z:T}){const b=Math.atan2(T,z)/(Math.PI*2);return d[(Math.round(b*d.length)+d.length)%d.length]}for(const z of new Set(s.attr.array.subarray(s.start,s.end))){if(f.fromBufferAttribute(a,z),f.y>=n.y-.2)continue;const T=u(f);T.vertices.push({i:z,p:f.clone(),tint:new ao().fromBufferAttribute(c,z)}),T.box.expandByPoint(f)}const m=e.children.find(z=>z.isInstancedMesh),p=new q0;for(const z of o.parts){if(z.kind==="rocks"){m.getMatrixAt(z.ranges[0].start/16,p);const T=m.geometry.attributes.position.clone().applyMatrix4(p),b=m.geometry.index;z.surface=Oh("column"),Kh(z.surface,b,0,b.count,T),z.box.copy(z.surface.box);const x=u(z);x.rocks.push(z),x.box.union(z.box)}l.union(z.box)}function g(z){if(!z.intersectsBox(l))return null;let T=null,b=1/0;for(const x of o.parts){if(x.down||!B3(z,x.surface||x,f))continue;const P=f.distanceToSquared(z.origin);P>2&&P<b&&(T=f.clone(),b=P)}return T}function v(z,T){z.down=T;for(const{i:b,p:x,tint:P}of z.vertices){const w=T?Math.min(1,(n.y-x.y)/22):0,h=1-w*(.35+.05*Math.sin(x.y*.43+x.z*.29));a.setXYZ(b,x.x*h,x.y,x.z*h),c.setXYZ(b,P.r*(1-w*.28),P.g*(1-w*.39),P.b*(1-w*.37))}}function k(){a.needsUpdate=c.needsUpdate=!0,r.computeVertexNormals()}function C(z,T,b,x){if(n.down||l.distanceToPoint(z)>T)return;if(u(z).down&&n.box.distanceToPoint(z)<=T&&q5(n,T,b)){c1(n,!0),x.peaks++,t.burst(e.localToWorld(f.set(n.x,n.y-n.h/2,n.z)),n.r,1.5,0,"peaks");return}let P=!1;for(const w of d)if(!(w.down||w.box.distanceToPoint(z)>T)&&!(!w.rocks.some(h=>h.box.distanceToPoint(z)<=T)&&!w.vertices.some(({p:h})=>h.distanceToSquared(z)<=(T+5)**2))&&(w.wear+=b==="nine"?.4:1,!(w.wear<1))){P=!0,v(w,!0);for(const h of w.rocks)c1(h,!0),x.rocks++,f.set(h.x,h.y-h.h*.8,h.z),t.burst(e.localToWorld(f),h.r*2,2,0,"rocks")}for(const w of o.parts)w.kind!=="trees"||w.down||!w.support.down&&w.box.distanceToPoint(z)>T||(c1(w,!0),x.trees++,f.set(w.x,w.y,w.z),t.burst(e.localToWorld(f),w.h,1,0,"trees"));P&&k()}function q(){E3(o.parts);let z=!1;for(const T of d)T.wear=0,T.down&&(z=!0,v(T,!1));z&&k()}return{update:i,aim:g,strike:C,reset:q,get down(){return n.down}}}const{cos:d1,sin:Wn,min:ns,max:Ko,abs:aa,hypot:Ro,PI:r2}=Math,Ao=(...e)=>new Ce(...e),Vt=-5200,Mf=[[-40,252,Vt+305,-.025,"九霄天阙　·　穿越天门"],[470,233,Vt-110,.069,"天河灵泉　·　贴水穿瀑"],[-997,31,Vt+1753,.143,"负潮鲸城　·　掠过鲲背"]],tc=-685,kl=1170,c2={gate:[.68,.44],tower:[1.36,.88],palace:[.48,.54],hall:[.54,.62],bell:[.72,.62]},mc=Ao(0,1,0);function B7(e,t,o,n,i){const s=[],r=(a,c,f,l,d,u)=>s.push(cs(a*n,c*n,f*n,l*n,d*n,u*n));if(e==="gate"){for(const a of[-1,1])r(a*.294,0,.105,.163,0,.37);r(0,0,.42,.134,.314,.465),r(0,0,.49,.215,.465,.55),r(0,0,.4,.17,.55,.64)}else if(e==="bell"){r(0,0,.425,.232,0,.048),r(0,0,.13,.13,.16,.46);for(const a of[-1,1]){r(a*.362,0,.029,.029,.048,.483);for(const c of[-1,1])for(const f of[.211,.362])r(a*f,c*.19,.028,.028,.048,.483)}r(0,0,.49,.248,.46,.57),r(0,0,.4,.23,.57,.602),r(0,0,.33,.14,.602,.68)}else if(e==="tower"){let a=0;for(const c of[.316,.592,.839,1.084]){const f=1-a*.31;r(0,0,f*.35,f*.3,a,c),a=c+.09,r(0,0,f*.48,f*.42,c,a)}r(0,0,.105,.105,a,1.32)}else s.push(...i),r(0,0,.44,.2,0,.055),r(0,0,.28,.1,c2[e][0]*.78,c2[e][0]*.92);return A2(t,o,s)}function J5(e,t,o){const n=T2(e,t),i=[],s=[],r=[];let a,c,f,l;const d=new Oa,u=Ao(),m=Ao(),p=Ao();function g(h,y,A,S,M,j={}){s.push(n.crag(h,y,A,S,M,j))}function v(h,y,A,S,M,j=0){const[$,V]=c2[h],D=(B,O,K,Z,te)=>new Ec(Ao(B*M,K*M,-te*M),Ao(O*M,Z*M,te*M)),Q=h==="gate"?[D(-.48,-.17,0,.38,.16),D(.17,.48,0,.38,.16),D(-.5,.5,.3,$,.22)]:[D(-.37,.37,0,$*.84,V*.36),D(-.48,.48,$*.38,$*.63,V*.48)],_=Ao(y,A,S),F=B7(h,_,j,M,Q);i.push({kind:h,x:y,y:A,z:S,width:M,yaw:j,parts:Q,origin:_,collide:F,down:!1,wear:0})}function k(...h){const y=Nh(n,...h),{start:A,dx:S,dy:M,dz:j,len:$,curve:V,width:D,arches:Q}=y,_=$/Q.length,F=_*.48;for(const[B,O]of Q.entries()){const K=B/Q.length,Z=V*Wn(r2*K)/$,te=Ao(A[0]+K*S-Z*j,A[1]+K*M,A[2]+K*j+Z*S);O.collide=A2(te,O.yaw,[cs(0,0,D*.5+.2,_*.0675,-F-39,-1),cs(0,0,D*.5+1,_*.115,-F-1.5,-F+1.5)])}r.push(y)}function C(){c=n.build(),a=g7(e,i),f=n.parts.filter(y=>y.kind==="terraces"),l=n.parts.filter(y=>y.kind==="bridges"&&y.anchors);function h(y,A){let S=null,M=1/0;for(const j of A){if(j===y||j.y>y.y+(y.kind==="flags"?1.2:.16)||j.y<y.y-16)continue;const $=Ro(j.x-y.x,j.z-y.z);if($>j.r*1.035)continue;const V=y.y-j.y+$/j.r;V<M&&(M=V,S=j)}return S}for(const y of f)y.support=h(y,s);for(const y of f){const A=f.find(S=>S.x===y.x&&S.z===y.z&&S.y<y.y&&S.r>y.r);A&&(y.support=A)}for(const y of[...i,...n.parts])y.support||y.kind==="peaks"||y.kind==="terraces"||y.kind==="bridges"||(y.support=h(y,f)||h(y,s))}function q(h,y,A){c(y),a.update(h,y,A)}function z(h){let y=1/0,A=null;for(const S of i)if(!S.down){d.origin.subVectors(h.origin,S.origin).applyAxisAngle(mc,-S.yaw),d.direction.copy(h.direction).applyAxisAngle(mc,-S.yaw);for(const M of S.parts)if(d.intersectBox(M,u)){const j=u.distanceToSquared(d.origin);j<y&&(y=j,A=u.clone().applyAxisAngle(mc,S.yaw).add(S.origin))}}for(const S of n.parts){if(S.down||!B3(h,S,u))continue;const M=u.distanceToSquared(h.origin);M<y&&M>2&&(y=M,A=u.clone())}return A}const T=h=>{for(let y=h.support;y;y=y.support)if(y.down)return!0;return!1};function b(h,y,A,S){var _;let M=0;const j=A==="nine",$=j?.35:A==="rain"?.82:1.05,V=y>=48;function D(F,B=!1){if(F.down||(c1(F,!0),S[F.kind]++,B))return;p.set(F.x,F.y,F.z);const O=F.kind==="bridges"?ns(44,F.r*2):F.kind==="flags"?F.h*.62:F.kind==="trees"?F.h*.81:ns(F.r*1.5,115),K=F.kind==="peaks"?ns(1.9,F.h/O):F.kind==="rocks"?2.2:F.kind==="trees"?1.2:F.kind==="flags"?1.65:.47;F.kind!=="trees"&&F.kind!=="flags"&&(p.y-=O*K*.67),o.burst(e.localToWorld(p),O,K,F.yaw||0,F.kind)}for(const F of n.parts){if(F.down)continue;if(T(F)){D(F,!0);continue}let B=F.box.distanceToPoint(h);if(!(B>y+1.25)){if(F.kind==="peaks"||F.kind==="terraces"){const O=Ko(0,Ro(F.x-h.x,F.z-h.z)-F.r);if(B=Ro(O,Ko(0,h.y-F.y,F.y-F.h-h.y)),B>y)continue;if(F.kind==="peaks"){if(!V&&B>2)continue;q5(F,y,A)}else{if(!V&&B>5)continue;F.wear+=j?.22:V?1.1:.56}}else if(F.kind==="bridges"){if(!V&&B>y*.38)continue;F.wear+=j?.45:1}else F.wear+=j&&F.kind==="rocks"?.38:1;F.wear>=1&&D(F)}}function Q(F){const B=F.findIndex(K=>K.down);if(B===-1)return;const O=F.findLastIndex(K=>K.down);for(let K=B+1;K<O;K++)D(F[K])}for(const F of r){for(const B of F.arches)B.down||s.some(O=>O.down&&Math.abs(O.y-B.y)<25&&Ro(O.x-B.x,O.z-B.z)<O.r+B.r)&&D(B);Q(F.arches)}Q(l);for(const F of n.parts)!F.down&&(T(F)||(_=F.anchors)!=null&&_.some(B=>B.down))&&D(F,!0);for(const[F,B]of i.entries()){if(B.down)continue;if(!T(B)){m.subVectors(h,B.origin).applyAxisAngle(mc,-B.yaw);const K=ns(...B.parts.map(Z=>Z.distanceToPoint(m)));if(K>Ko(2,y)||(B.wear+=$*ns(1,2-K/(y+.01)),B.wear<1))continue}B.down=!0,a.setVisible(F,!1),e.localToWorld(p.copy(B.origin)),o.burst(p,B.width,c2[B.kind][0],B.yaw),M++}return M}function x(){E3(n.parts);for(const[h,y]of i.entries())y.down=!1,y.wear=0,a.setVisible(h,!0)}function P(h,y,A){let S=-1/0;for(const M of s){if(M.down||y<M.y-M.h*.77||aa(A-M.z)>M.r*1.45)continue;const j=Ro(h-M.x,A-M.z);j<M.r*1.45&&(S=Ko(S,M.y+.08-ns(M.h,Ko(0,j-M.r)*2.35)))}for(const M of f)if(!(M.down||y<M.y-M.h-8||Math.abs(M.z-A)>M.r)&&Ro(M.x-h,M.z-A)<M.r){const j=M.anchors?293+ns(11,Ko(0,(-106-A)*.25)):M.y;S=Ko(S,j)}if(l.length){const M=(h*38-(A+40)*66)/5800;if(M>=0&&M<1&&Math.abs((A+40)*38+h*66)<7.5*76){const j=206.15+M*89;M>.4&&M<.72&&y>j-9&&(S=-1/0),y>j-6&&!l[Math.floor(M*l.length)].down&&(S=Ko(S,j))}}for(const{start:M,dx:j,dy:$,dz:V,len:D,width:Q,curve:_,arches:F}of r){const B=h-M[0],O=A-M[2],K=(B*j+O*V)/(D*D);if(K<0||K>1||F[ns(F.length-1,Math.floor(K*F.length))].down)continue;const Z=(O*j-B*V)/D-_*Wn(r2*K),te=M[1]+$*K;y>te-4&&aa(Z)<Q*.5&&(S=Ko(S,te))}return S}function w(h,y,A,S){let M=!1;for(const j of i)!j.down&&j.collide(h,y,A,S)&&(M=!0);for(const j of r)for(const $ of j.arches)!$.down&&$.collide(h,y,A,S)&&(M=!0);return M}return{art:n,build:v,plateau:g,span:k,finish:C,update:q,reset:x,strike:b,aim:z,floor:P,collide:w,sites:i,tops:s}}const ep=[[-110,205,335,64,123,"hall",65,3.05],[-187,177,42,68,134,"tower",35,.2],[-238,248,-158,61,170,"tower",40,.42],[-130,280,-295,46,165,"hall",43,.28],[185,192,31,59,115,"hall",49,-.22],[88,177,157,41,109,"tower",20,-.28],[255,232,-137,63,146,"tower",37,-.45],[-334,133,103,55,146,"hall",49,.4],[315,159,120,64,122,"hall",58,0],[-111,164,168,33,97,"hall",32,.1],[104,233,-62,30,79,"hall",28,-.27]];function O7(e,t){const o=J5(e,34,t),n=new St;e.add(n);const i=new jn({side:Je,vertexColors:!0}),s=Array.from({length:6},(T,b)=>{const x=new St;n.add(x);const P=U5(x,i),w=x.children[0],h=Ao(100,0,100);return y=>{P(y+b*.317,h);const A=y*.127+b*.071-.32,S=105+(b%2?-1:1)*b*4;w.position.set(-35+S*Wn(A),218+b*1.7+4*Wn(A*3+b),129+92*d1(A)),w.rotation.y=A-r2/2,w.scale.setScalar(1.34+b*.12)}}),{plateau:r,art:a,build:c,span:f}=o,l=Hh(e,t),{R:d}=a;r(0,204,0,71,126,{trees:58,clear:!0,fallsCount:2}),a.terrace(0,206,0,52,5),c("gate",0,206,0,93);for(const T of[-1,1])c("hall",T*52,204,-17,23,T*.21),a.flag(T*33,206,24,18);r(38,293,-191,112,192,{trees:115,fallsCount:3}),a.terrace(38,299,-191,85,12,48),a.terrace(38,304,-191,68,8,48),c("palace",38,304,-191,151);const u=a.mark();for(let T=0;T<26;T++)a.box(38,293.3+T*.42-.4,-106-T*1.68,32,1.2,2.03,15126955);a.claim(u,a.register("terraces",{x:38,y:304,z:-127,r:23,h:12,anchors:[o.tops[1]]}));for(let T of[-1,1])c("hall",38+T*62,299,-148,36,-T*.31),c("tower",38+T*87,293,-208,28),a.flag(38+T*23,304,-147,18),a.flag(38+T*31,304,-147,17);f([-94,207,335],[0,206,38],17,-36,7);let m;for(let T=0;T<135;T++){const b=a.mark(),x=T/135;if(a.box(x*38,204.65+x*89,-40-x*66,14,3,1.6,14734779,-.52),T%5===0)for(const w of[-1,1])a.box(x*38+6*w,205+x*89,-40-x*66+3*w,.85,5,.85,13023129,-.52);const P=(Math.floor(T/27)+.5)/5;T%27||(m=a.register("bridges",{x:P*38,y:204.65+P*89,z:-40-P*66,r:10,h:22,anchors:[o.tops[0],o.tops[1]]})),a.claim(b,m)}const p=[],g=ep;for(const[T,b,x,P,w,h,y,A]of g){r(T,b,x,P,w,{trees:35,fallsCount:2}),a.terrace(T,b+3,x,P*.62,6),c(h,T,b+3,x,y,A);for(const S of[-1,1])c("hall",T+P*S*.54,b,x+P*.42,P*.38,A+S*.43),P>45&&c("hall",T+P*S*.72,b,x-P*.27,P*.36,A-S*.22)}f([-148,174,31],[-39,204,6],8,-8,4),f([42,204,8],[162,192,19],8,10,4),f([200,192,1],[240,232,-101],7,-4,4),f([288,232,-137],[403,231,-145],8,8,4);for(let T=0;T<42;T++){const b=(T+.2*d())*2.4,x=487+d()*880,P=Wn(b)*x,w=d1(b)*x;if(w>300&&P<280||Ro(P-470,w+170)<300)continue;const h=38+d()*91,y=131+d()*200;p.push([P,y,w,h,y+47]),r(P,y,w,h,y+47,{trees:16,far:!0,fallsCount:1,ground:!0}),T%4!==0&&c(T%2?"tower":"hall",P,y,w,34+26*d(),-b)}o.finish();const v=T2(e,940);for(const[T,b,x,P,w]of[[0,204,0,71,126],[38,293,-191,112,192],...g,...p])v.crag(T,b,x,P,w,{far:!0});const k=v.parts.filter(T=>T.kind==="peaks"),C=e.children.length;v.build();const q=e.children.slice(C),z=e.children.slice(0,C).filter(T=>T.isMesh&&!T.name);return{...o,aim(T){const b=o.aim(T),x=l.aim(T);return!b||x&&T.origin.distanceToSquared(x)<T.origin.distanceToSquared(b)?x:b},strike(T,b,x,P){var h;const w=o.strike(T,b,x,P);if(l.strike(T,b,x,P),P.peaks){for(const[y,A]of k.entries())o.tops[y].down&&c1(A,!0);for(const y of v.parts)(h=y.support)!=null&&h.down&&c1(y,!0)}return w},reset(){o.reset(),l.reset(),E3(v.parts)},update(T,b,x){const P=Ro(x.x,x.z-Vt),w=P>946;for(const h of z)h.visible=!w;for(const h of q)h.visible=w;if(l(b),o.update(T,b,x),n.visible=Ro(x.x,x.z-Vt)<540,n.visible)for(const h of s)h(b)}}}function K7(e,t){const o=J5(e.deck,175,t),{art:n,build:i,plateau:s,span:r}=o,a=(u,m,p,g,v,k,C=0)=>{const q=e.height(u,m)+p;return s(u,q,m,g,p+61,{trees:18,deck:!0}),n.terrace(u,q+4,m,g*.84,10),i(v,u,q+4,m,k,C),q},c=a(42,-26,70,79,"bell",110,-.16),f=a(-129,-8,20,57,"palace",81,-.23),l=a(-237,3,12,45,"tower",29,.1),d=a(158,-21,29,47,"hall",62,-.26);r([-199,l,4],[-166,f,-10],9,1,2),r([-91,f+1,3],[-5,c,5],13,3,3),r([92,c,-8],[147,d+4,4],11,3,3);for(let u=-2;u<=2;u++){const m=42+u*18;n.flag(m,c+3,18,17+n.R()*14,1.93,.12)}for(let u=0;u<2;u++)n.flag(85,c+4,-21+u*12,44+u*13,1.88,.22);for(let u=0;u<14;u++){const m=-296+34*u,p=69+Wn(u)*9,g=e.height(m,p)+6+.04*Ko(0,128-aa(m));n.terrace(m,g,p,18,32,16),i(u%5===1?"tower":"hall",m,g,p,u%5===1?21:30,.14*d1(u)),n.pine(m+14,g,p+3,12),u%2||n.flag(m-14,g,p+6,13,1.65);const v=e.height(m,-80);i("hall",m,v,-80,29,3.1);for(let k=0;k<10;k++){const C=m+n.R()*27,q=(k%2?-1:1)*(89+n.R()*27),z=e.height(C,q);z>1&&n.pine(C,z-1,q,7+12*n.R(),!1,!0)}}return o.finish(),o}function H7(e,t){const o=[];for(const[u,m,p,g]of[[186,404,1.58,-.72],[-390,314,.88,-.24],[126,324,.68,-.27],[-180,258,.56,1.4],[-428,270,.83,0],[384,338,1.34,-.15]]){const v=new St;e.add(v),v.position.set(u,0,m);const k=T2(v,6404),C=k.mark(),q=(b,x,P)=>[p*(b*d1(g)+P*Wn(g)),p*x,p*(-b*Wn(g)+P*d1(g))];for(const b of[-1,1])k.grid(10,4,(x,P)=>{const w=(x-.5)*2;return[...q(w*(12+P*3),P*(3+3*w**4)-.88,b*(1.5+P*2.5)*(1-.91*w**4)),P<.8?4728608:10775094]}),k.beam(q(-11,3,b*3),q(11,3,b*3),p*.2,p*.2,16760149);k.box(...q(0,2.28,0),20*p,p,6*p,9855029,g),k.box(...q(6,4,0),6*p,p*3,5*p,5780001,g);const z=[cs(0,0,p*10,p*3.4,-p,p*2.8),cs(0,0,p*14,p*1.75,-p,p*3.3),cs(p*6,0,p*3,p*2.5,p*2.5,p*5.5)];for(const[b,x]of[[-7,16],[1,23],[9,12]]){k.beam(q(b,2,0),q(b,x,0),.25*p,.11*p,6766899),z.push(cs(p*b,0,p*.24,p*.24,p*2,p*x));const P=(w,h)=>q(b-1+w*7.3*(1-.24*h),5+(x-6)*h+2*w*h,1.08*Wn(r2*w));k.grid(9,6,(w,h)=>[...P(w,h),11873560]);for(let w=0;w<=6;w++)k.beam(P(0,w/6),P(1,w/6),.11*p,.11*p,7355680,3)}const T=k.claim(C,k.register("ships"));o.push({root:v,advance:k.build(),body:T,k:p,a:g,collide:A2(v.position,g,z)})}function n(u){for(const{root:m,advance:p}of o){const g=m.position.x+e.position.x,v=m.position.z+e.position.z;m.position.y=Uh(g,v,u),m.rotation.z=.058*Wn(u*1.73+g),m.rotation.x=.07*d1(u*1.26-v),p(u)}}const i=new Oa,s=Ao(),r=Ao(),a=new q0;function c(u){let m=1/0,p=null;for(const{body:g,root:v}of o){if(g.down||(v.updateMatrix(),i.copy(u).applyMatrix4(a.copy(v.matrix).invert()),!B3(i,g,s)))continue;const k=i.origin.distanceToSquared(s);k<m&&(m=k,p=s.clone().applyMatrix4(v.matrix))}return p}function f(u,m,p,g){for(const{root:v,body:k,k:C,a:q}of o)k.down||(v.updateMatrix(),r.copy(u).applyMatrix4(a.copy(v.matrix).invert()),!(k.box.distanceToPoint(r)>m+1.1)&&(k.wear+=p==="nine"?.55:1,!(k.wear<1)&&(k.down=!0,v.visible=!1,g.ships++,t.burst(v.getWorldPosition(s),C*23,.64,q,"ships"))))}function l(){for(const u of o)u.body.down=!1,u.body.wear=0,u.root.visible=!0}function d(u,m,p){if(m.y>43||aa(m.z-e.position.z-330)>110)return!1;for(const g of o)if(!g.body.down&&g.collide(u,m,p,e.position))return!0;return!1}return{aim:c,strike:f,update:n,reset:l,collide:d}}function U7(e){const o=T5(31),n=new Yc,i=[];let s;function r(c,f,l,d,u="house"){var g,v;const m=u==="rocks"||u==="peaks"||u==="terraces"||u==="bridges";(v=(g=e.userData).onDebris)==null||v.call(g,c,m?"rock":"wood"),s||(s=new jo(new q2,new H3({roughness:.75}),560),s.frustumCulled=!1,s.count=0,e.add(s));const p=u==="trees"||u==="rocks"?12:u==="flags"?9:ns(165,54+f);for(let k=0;k<p;k++){const C=k/p,q=C>.47,z=(o()-.5)*f*(q?.96:.73),T=(o()-.5)*f*.46,b=Ao(z,f*l*C,T).applyAxisAngle(mc,d).add(c),x=Ao(z*.62+(o()-.5)*18,3+o()*19,T*1.6+(o()-.5)*14),P=f*(.039+.061*o()),w=q?Ao(P*1.67,P*.23,P):Ao(P*.32,P*2.5,P*.32);let h=q?k%4?2119274:14196804:k%2?10501152:14930605;m?(h=u==="bridges"||u==="terraces"?[14864301,9004877,14998732][k%3]:[4936526,8618109,3751237,5530168][k%4],w.set(P*1.31,P*1.24,P*1.72),x.multiplyScalar(1.45)):u==="disc"?(h=k%3===0?16764520:3312775,w.set(P*1.7,P*.65,P*1.3),x.multiplyScalar(1.55)):u==="trees"?h=q?7182408:5717039:u==="flags"||u==="ships"?h=q?10954006:7026722:u==="whale"&&(h=k%2?6548991:15990527,w.set(P*.15,P*.28,P),x.multiplyScalar(1.84)),i.push({position:b,velocity:x,size:w,t:0,tint:new ao(h),spin:1+o()*5})}i.length>560&&i.splice(0,i.length-560)}function a(c){if(!s)return;if(s.visible=!!i.length,!i.length){s.count=0;return}let f=0;for(const l of i)l.t+=c,!(l.t>4.2)&&(l.velocity.y-=24*c,l.position.addScaledVector(l.velocity,c),n.position.copy(l.position),n.rotation.set(l.spin*l.t,l.spin,l.t*(l.spin-3)),n.scale.copy(l.size).multiplyScalar(ns(1,4.2-l.t)),n.updateMatrix(),s.setMatrixAt(f,n.matrix),s.setColorAt(f,l.tint),i[f++]=l);s.count=i.length=f,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}return{burst:r,update:a,reset(){i.length=0,a(0)},count:()=>i.length}}function N7(e){const t=(y,A,S)=>{const M=new St;return e.add(M),M.position.set(y,A,Vt+S),M.visible=!1,M},o=t(0,0,0),n=t(470,230,-170),i=t(tc,0,kl),s=t(tc,0,kl);let r,a,c,f,l,d,u=!1;const m=Cd(),p=Cd(),g=U7(e),v=Ao(),k=new Oa,C=Ao(),q={aim(y){return Zh(c,y)}},z=y=>Ro(y.x-470,y.z-n.position.z)<185?"天河灵泉":Ro(y.x,y.z-Vt)<848?"九霄天阙":Ro(y.x-tc,y.z-Vt-kl)<1060?"负潮鲸城":"";function T(y,A,S,M,j,$){const V=S.z-Vt;o.visible=Ro(S.x,V)<1650,o.visible&&(r||(r=O7(o,g)),r.update(y,A,S)),u=Ro(S.x-470,V+170)<1e3,n.visible=u&&!(l!=null&&l.down),n.visible&&(a||(l=E7(n,g),a=W7(n)),l.update(A),a.update(y,A,v.subVectors(S,n.position),M,j,$)),i.visible=s.visible=Ro(S.x-tc,V-kl)<2010,i.visible&&(c||(c=P7(i),f=K7(c,g),d=H7(s,g)),i.position.x=tc-74*Wn(A*.019),c.update(y,A,v.subVectors(S,i.position),$),C.copy(i.position).add(c.deck.position),f.update(y,A,S),s.position.y=.18*Wn(A*1.43),d.update(A)),g.update(y)}function b(y){if(y.z>Vt+3200)return-1/0;let A=-1/0;if(o.visible&&(A=r.floor(y.x,y.y,y.z-Vt)),n.visible&&y.y>126&&(A=Ko(A,a.height(y.x-470,y.z-n.position.z,y.y-230)+230)),i.visible){v.subVectors(y,C);const S=c.height(v.x,v.z);if(S>0&&(A=Ko(A,S+C.y)),S<142&&aa(v.z)<292){const M=c.height(v.x,Math.sign(v.z)*Ko(0,aa(v.z)-96));M>0&&(A=Ko(A,M*(1-De.smoothstep(aa(v.z),108,264))*.91+C.y))}A=Ko(A,f.floor(v.x,v.y,v.z)+C.y)}return A}function x(y,A,S){return A.z>Vt+1700||A.z<Vt-1500||A.y<0||A.y>510?!1:n.visible&&a.collide(y,A,S,n.position)||s.visible&&d.collide(y,A,S)||i.visible&&aa(A.x-C.x)<335&&aa(A.z-C.z)<115&&f.collide(y,A,S,C)?!0:o.visible&&r.collide(y,A,S,o.position)}function P(y){if(y.origin.z>Vt+3200)return null;let A=null,S=1/0;function M(j,$){k.copy(y),k.origin.sub($);const V=j.aim(k);if(!V)return;const D=V.distanceToSquared(k.origin);D<S&&(S=D,A=V.add($))}if(o.visible&&M(r,o.position),n.visible&&(M(a,n.position),M(l,n.position),y.direction.y<-.001)){const j=(230-y.origin.y)/y.direction.y;j>2&&j*j<S&&(y.at(j,v),Ro(v.x-470,v.z-n.position.z)<99&&(A=v.clone(),S=j*j))}return i.visible&&(M(f,C),M(d,s.position),M(q,C)),A}function w(y,A,S,M){let j=0;for(const $ in m)m[$]=0;if(o.visible&&(j+=r.strike(v.subVectors(y,o.position),A,S,m)),n.visible&&(v.subVectors(y,n.position),l.strike(v,A,S,m),a.strike(v,A,S,M),l.down&&(n.visible=!1)),i.visible){d.strike(v.subVectors(y,s.position),A,S,m),v.subVectors(y,C),j+=f.strike(v,A,S,m);const $=c.height(v.x,v.z);!j&&!m.ships&&$>0&&v.y>1&&v.y<=$+12&&(m.whale++,g.burst(y,ns(56,A*.8+12),.22,0,"whale"))}for(const $ in m)p[$]+=m[$];return j}function h(){r==null||r.reset(),f==null||f.reset(),a==null||a.reset(),l==null||l.reset(),n.visible=u,d==null||d.reset();for(const y in m)m[y]=p[y]=0;g.reset()}return{update:T,floor:b,collide:x,zone:z,reset:h,strike:w,aim:P,tide:C,lastImpact:m,burst:g.burst,chartPeaks:()=>r==null?void 0:r.tops,springStats:()=>n.visible?a.stats():void 0,stats:()=>({collapsed:[...(r==null?void 0:r.sites)||[],...(f==null?void 0:f.sites)||[]].filter(y=>y.down).length,fragments:g.count(),damage:{...p},tide:C.toArray(),spring:a==null?void 0:a.stats(),palace:o.visible,titan:i.visible})}}const Bo=(e,t,o,n,{heading:i=0,guide:s="",key:r="",quick:a=!1}={})=>({stage:e,action:t,name:o,key:r,quick:a,pose:n,heading:i,guide:s}),ss=[{id:"shore",name:"裂潮湾",desc:"沿两山间的水道北行，尽头便是丹枫林。",points:[Bo(1,"start","踏浪入海",[0,1.65,335,-.032],{quick:!0}),Bo(0,"cloud","凌云渡",[0,1170,530,-.11],{quick:!0}),Bo(2,"maple","丹枫汀",[0,6.58,-36,-.02],{quick:!0})]},{id:"main",name:"听涛宗",desc:"斩开听涛门，越过孤峰，便是镇海阁。",points:[Bo(3,"free","听涛门",[0,14,-92,.1],{quick:!0}),Bo(4,"summitHall","镇海阁",[0,38,-200,.093,"孤峰 · 镇海阁"],{quick:!0}),Bo(6,"trial","火莲与囚天指",[24,42,-11,-.47,"丹枫试法场"],{quick:!0})]},{id:"flower",name:"花溪",desc:"贴着花海穿林而过，循钟声寻到溪畔的听瀑钟亭。",points:[Bo(9,"spring","入城 · 新宿",[34988.5,1.17,-0.5,-.029,"入城 · 新宿"],{quick:!0}),Bo(10,"bell","听瀑钟亭",[-1890.38,$d(-1890,-210)+6.4,-182,-.068,"花溪　·　听瀑钟亭"])]},{id:"summit",name:"惊雷峰",desc:"从云端俯瞰雪岭，引九霄天劫劈开峰顶。",points:[Bo(7,"thunder","惊雷峰顶",[414,310,155,-.43],{quick:!0})]},{id:"snow",name:"霁雪镇",desc:"穿过雪松与飞檐，沿结冰的山谷寻找楼桥。",points:[Bo(5,"winter","雪谷入口",[1960,48,115,-.09,"霁雪镇"],{quick:!0}),Bo(8,"roofs","楼台飞檐",[1993.87,73,68,-.33,"霁雪镇 · 飞檐"],{quick:!0})]},{id:"boss",name:"沉钟海",desc:"用风雷翅避开雷潮，待金印显露，以大庚剑阵破印。",points:[Bo(14,"battle","挑战负钟鲲",[0,25,-414,.12,"沉钟海"],{key:"B",heading:-.085})]},{id:"whale",name:"负潮鲸城",desc:"伴着红帆穿过涌浪，沿巨鲲的星纹飞上背脊，近看悬钟台。",points:[Bo(13,"titan","掠过鲲背",Mf[2],{key:"L",heading:-.265,guide:"whale"})]},{id:"temple",name:"九霄天阙",desc:"沿白玉长桥穿过天门，越过重檐，飞向玉璧中央。",points:[Bo(11,"heaven","穿越天门",Mf[0],{key:"J",heading:-.095,guide:"gate"})]},{id:"spring",name:"天河灵泉",desc:"从水榭旁掠过荷塘，穿过拱桥，飞入悬河的水帘。",points:[Bo(12,"springCourt","贴水穿瀑",Mf[1],{key:"K",guide:"water"})]}],L2=ss.flatMap(e=>e.points.map(t=>({...t,region:e.id}))).sort((e,t)=>e.stage-t.stage),oa=new Map(L2.map(e=>[e.action,e])),Xd=new Map(L2.filter(e=>e.key).map(e=>["Key"+e.key,e]));function Z7(e,t=()=>!0){let o=1/0,n=null;for(const i of L2){if(!t(i))continue;const[s,r,a]=i.pose,c=Math.hypot(s-e.x,(r-e.y)*.55,a-e.z);c<o&&(o=c,n=i)}return n}const Ii=e=>e<0?0:e>1?1:e*e*(3-2*e);Yo.find(e=>e.name==="叠霄城");const Y7=[...Yo.filter(e=>e.tier===1)];function y3(e,t){if(Math.abs(e)>=95||t<=-420||t>=-93)return 0;const o=65*Ii((95-Math.abs(e))/40)*Ii((52-Math.abs(t+145))/29),n=164*Ii((95-Math.hypot(e,t+325))/43);return Math.max(o,n)}function G7(e,t){const[o,n,i]=t.pose,s=Math.max(n,y3(o,i));s>n&&(t={...t,pose:[o,s,i,...t.pose.slice(3)]});const r=e.x,a=e.y,c=e.z,f=Math.hypot(o-r,i-c),l=Math.max(s,a),d=!o2(r,c)||!o2(o,i),u=d?640:465,m=Math.min(u,Math.max(22,.4*f)),p=Math.max(l+Math.min(55,f*.12),m),g=p-Math.min(s,a),v=d?1.1*g:Math.max(.14*f,1.4*g),k=Math.min(.48,Math.max(1,v)/Math.max(1,f));function C(z){const T=z/Math.max(.1,f);return p+(a-p)*Ii((T-1+k)/k)+(s-p)*Ii((k-T)/k)}function q(z,T,b,x=-1/0){const P=o-z.x,w=i-z.z,h=Math.hypot(P,w),y=Math.min(h,18+b*15),A=y/Math.max(h,.1),S=y3(z.x+P*A,z.z+w*A);let M=Math.max(C(h-y),S);const j=Yh(z.x,z.z),$=j||d&&Y7.some(F=>(z.x-F.x)**2+(z.z-F.z)**2<3100**2);if(($||M<u)&&h>y){const F=41*Ii((h-y)/65),B=j?Gh:$?720:250;for(let O=$?-y:0;O<B&&y+O<=h;O+=14){const K=(y+O)/h,Z=z.x+P*K,te=z.z+w*K,ye=Math.max(v1(Z,te),C5(Z,te));M=Math.max(M,ye+F-.72*Math.abs(O))}}T.set(P*A,M-z.y,w*A).normalize();const V=Math.hypot(h,s-z.y),D=Math.min(110+b*125,Math.max(14,V*1.6)),Q=Math.atan2(-P,-w),_=Ii(1-h/Math.min(138,f*.4+.5));return{distance:V,speed:D,yaw:Q+Math.atan2(Math.sin(t.heading-Q),Math.cos(t.heading-Q))*_,pitch:(1-_)*Math.max(-.47,Math.min(.32,T.y*.56-.08))+_*t.pose[3],reached:h<.7&&Math.abs(Math.max(s,x)-z.y)<1.5}}return{point:t,length:f,sample:q,height:C}}const o4=["北","东北","东","东南","南","西南","西","西北"],n4=e=>(e*180/Math.PI%360+360)%360,tp=e=>o4[Math.round(n4(e)/45)%8],V2=(e,t)=>Math.atan2(e,-t),X7=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),Oc=e=>e>=1e3?(e/1e3).toFixed(1)+" 公里":Math.round(e)+" 米";function Jd(e){const t=(o,n,i)=>(Math.round(o)<0?n:i)+Math.abs(Math.round(o))+" 米";return t(e.x,"西","东")+" · "+t(e.z,"北","南")}function t1(e,t,o,n,i){return{x:e,z:t,width:o,height:n,scale:i,at:(s,r)=>[o*.5+(s-e)*i,n*.5+(r-t)*i],world:(s,r)=>[e+(s-o*.5)/i,t+(r-n*.5)/i]}}function J7(e,t,o){const n=Math.min(-2530,o.x),i=Math.max(2420,o.x),s=Math.min(-5650,o.z),r=Math.max(590,o.z);return{x:(n+i)/2,z:(s+r)/2,scale:Math.min(e*.74/(i-n),t*.78/(r-s))}}function eg(e,t,o,n){const[i,s]=e.world(t,o);return t1(i-(t-e.width/2)/n,s-(o-e.height/2)/n,e.width,e.height,n)}function u1(e,t){const[o,n,i]=t.pose,s=o-e.x,r=i-e.z;return{distance:Math.hypot(s,n-e.y,r),bearing:V2(s,r),dy:n-e.y}}const{sin:Cs,cos:w3,PI:tg,min:Ml,max:op,floor:eu,ceil:tu}=Math,np=tg*2,Gs=128;function og(e,t,o){const n=Gs+12,i=new Float32Array(n*n),s=new Float32Array(n*n),r=e*Gs,a=t*Gs;for(let m=0;m<n;m++)for(let p=0;p<n;p++){const g=(r+p-5.5)*o,v=(a+m-5.5)*o,k=m*n+p,C=op(v1(g,v),C5(g,v));i[k]=C,s[k]=C>0?0:10}for(let m=n+1;m<n*n-n-1;m++)s[m]&&(s[m]=Ml(s[m],s[m-1]+1,s[m-n]+1,s[m-n-1]+1.4,s[m-n+1]+1.4));for(let m=n*n-n-2;m>=n+1;m--)s[m]&&(s[m]=Ml(s[m],s[m+1]+1,s[m+n]+1,s[m+n+1]+1.4,s[m+n-1]+1.4));const c=document.createElement("canvas");c.width=c.height=Gs;const f=c.getContext("2d"),l=f.createImageData(Gs,Gs),d=l.data;let u=Math.imul(e+8199,3319)^Math.imul(t-4917,33791);for(let m=0,p=0;m<Gs;m++)for(let g=0;g<Gs;g++){const v=(m+6)*n+6+g,k=(r+g+.5)*o,C=(a+m+.5)*o,q=i[v],z=s[v];u=Math.imul(u,1664525)+1013904223>>>0;const T=u/4294967296-.5;let b,x,P;if(q>0){const w=(i[v+1]-i[v-1])/(2*o),h=(i[v+n]-i[v-n])/(2*o),y=(.62*w+.75*h+.48)/Math.sqrt(1+w*w+h*h),A=Ml(1,q/225),S=k>1480&&k<2430&&C>-550&&C<389?Ml(1,q/130):0,M=Math.floor(q/35)!==Math.floor(i[v-n]/35)?13:0,j=59*y+T*21+M;b=41+A*94+j+S*46,x=82+A*68+j+S*30,P=68+A*47+j*.79+S*66,q<9&&(b+=31,x+=14)}else{const w=Cs(k*.0021+Cs(C*.003))*3+w3(C*.002-k*.001)*3+2*Cs(k*.009+C*.008)+T*7,h=Cs(C*.032+Cs(k*.007)*1.9+Cs(k*.003+C*.008)*3),y=Math.max(0,h-.79)*34*(.5+.5*Cs(k*.0029-C*.002)),A=z<=5?(6-z)*5+(z===3?12:0):0;b=10+w+A*.7,x=46+w*1.45+A*1.6+y,P=57+w*1.6+A*1.15+y,z<=1&&(b=202,x=187,P=131)}d[p++]=b,d[p++]=x,d[p++]=P,d[p++]=255}return f.putImageData(l,0,0),c}function Zo(e,t,o,n=1){e.beginPath();for(const[i,s]of t)e.lineTo(i,s);e.lineWidth=n,e.strokeStyle=o,e.stroke()}function hn(e,t,o,n,i,s=1,r=""){e.beginPath(),e.arc(t,o,n,0,np),r&&(e.fillStyle=r,e.fill()),s&&(e.strokeStyle=i,e.lineWidth=s,e.stroke())}const ng=[[0,204,0,71],[38,293,-191,112],...ep].map(([e,t,o,n])=>({x:e,z:o,r:n}));function sg(e,t,o){const{at:n,scale:i}=t,s=o||ng;for(const r of[...s,{x:470,z:-170,r:105}]){if(r.down)continue;const[a,c]=n(r.x,Vt+r.z),f=r.r*i;if(!(a+f<0||a-f>t.width||c+f<0||c-f>t.height)){e.beginPath();for(let l=0;l<36;l++){const d=l*np/36,u=f*(1+.1*Cs(4*d+r.z)+.09*w3(7*d+r.x));e.lineTo(a+w3(d)*u,c+Cs(d)*u)}e.closePath(),e.fillStyle="#518477",e.fill(),e.lineWidth=.95,e.strokeStyle="#f4d99c",e.stroke(),hn(e,a-f*.1,c-f*.1,f*.52,"#b3d0ae",.8,"#80a492")}}for(const[r,a,c,f]of[[-94,335,0,38],[0,-40,38,-106],[-148,31,-39,6],[42,8,162,19],[200,1,240,-101],[288,-137,403,-145]])Zo(e,[n(r,Vt+a),n(c,Vt+f)],"#eac58b",op(.8,i*6))}function ag(e,t,o){const[n,i]=t.at(-685-74*Cs(o*.019),Vt+1170),s=t.scale;e.save(),e.translate(n,i),e.scale(s,s),e.fillStyle="#437784",e.lineWidth=1.25/s,e.strokeStyle="#dfcf99",e.beginPath(),e.moveTo(-520,0);for(const r of[1,-1])e.save(),e.scale(1,r),e.moveTo(-520,0),e.bezierCurveTo(-510,-123,-332,-148,-217,-160),e.quadraticCurveTo(-134,-270,35,-344),e.quadraticCurveTo(0,-256,-23,-159),e.bezierCurveTo(240,-144,277,-33,402,-28),e.quadraticCurveTo(411,-155,545,-220),e.quadraticCurveTo(487,-57,454,0),e.closePath(),e.restore();e.fill(),e.stroke(),e.lineWidth=.85/s;for(const r of[1,-1])for(const a of[50,92,117])e.beginPath(),e.moveTo(-480,0),e.quadraticCurveTo(-220,r*a*1.75,308,r*20),e.strokeStyle="#c8d9b69e",e.stroke();e.restore()}function ig(e){const t=new Map;function o(n,i,s){const{scale:r,width:a,height:c,world:f,at:l}=i,d=2**Math.max(2,Math.ceil(Math.log2(Math.max(a/1480,c/1024,.42)/r))),u=d*Gs,[m,p]=f(0,0),[g,v]=f(a,c);for(let k=eu(p/u);k<tu(v/u);k++)for(let C=eu(m/u);C<tu(g/u);C++){const q=d+"/"+C+"/"+k;let z=t.get(q);z?t.delete(q):z=og(C,k,d),t.set(q,z),t.size>180&&t.delete(t.keys().next().value);const[T,b]=l(C*u,k*u),[x,P]=l((C+1)*u,(k+1)*u),w=n.getTransform().a,h=y=>Math.round(y*w)/w;n.drawImage(z,h(T),h(b),h(x)-h(T),h(P)-h(b))}p<-3650&&v>-4410&&m<0&&g>-1350&&ag(n,i,s),p<Vt+1550&&v>Vt-1550&&sg(n,i,e.chartPeaks())}return{draw:o}}function sp(e,t,o,n,i=1){e.save(),e.translate(t,o),e.scale(i,i),e.rotate(n);const s=e.createRadialGradient(0,0,1,0,0,59);s.addColorStop(0,"#abffea80"),s.addColorStop(1,"#60e9d800"),e.beginPath(),e.moveTo(0,0),e.arc(0,0,59,-2.15,-.99),e.fillStyle=s,e.fill(),hn(e,0,0,12,"#a0ffe8",1.1,"#072938dc"),e.beginPath(),e.moveTo(0,-16),e.lineTo(7.7,8),e.lineTo(0,4),e.lineTo(-7.7,8),e.closePath(),e.fillStyle="#baffe8",e.fill(),e.strokeStyle="#061e23",e.lineWidth=1.2,e.stroke(),e.restore()}function ap(e,t,o){o.length>1&&Zo(e,o.map(n=>t.at(n.x,n.z)),"#97efd29e",1.65)}function l2(e,t,o,n=1){e.save(),e.translate(t,o),e.scale(n,n),e.rotate(Math.PI/4),e.fillStyle="#f7c568",e.strokeStyle="#503716",e.lineWidth=1.3,e.fillRect(-5,-5,10,10),e.strokeRect(-5,-5,10,10),e.strokeStyle="#ffe09a",e.strokeRect(-8,-8,16,16),e.restore()}const rg=[...ss,...Yo],zf={shore:[0,335],main:[0,-145],flower:[-1960,33],snow:[1960,-90],summit:[414,12],boss:[0,-580],whale:[-685,-4030],temple:[0,-5200],spring:[470,-5370]};function ip(e,t){return e==="whale"?[zf.whale[0]-74*Math.sin(t*.019),zf.whale[1]]:zf[e]}const Sf=2*Math.PI;function f2(e){const t=e.clientWidth,o=e.clientHeight,n=Math.min(2,Math.max(1.25,window.devicePixelRatio)),i=Math.round(t*n),s=Math.round(o*n);(e.width!==i||e.height!==s)&&(e.width=i,e.height=s);const r=e.getContext("2d");return r.setTransform(i/t,0,0,s/o,0,0),r.clearRect(0,0,t,o),[r,t,o]}function cg(e,t,o,n){const[i,s,r]=f2(e),a=Math.min(203,125+s*.14),c=s/a,f=s*.5,l=r*.65;i.shadowColor="#051821",i.shadowBlur=4,i.shadowOffsetY=1,Zo(i,[[0,l],[s,l]],"#ffe8b896"),i.textAlign="center",i.textBaseline="middle";const d=n4(t);for(let u=Math.floor((d-a/2)/5);u*5<=d+a/2;u++){const m=f+(u*5-d)*c,p=u%9===0,g=p?"#ffdf97":"#fff2d6c9";if(Zo(i,[[m,l+1],[m,l+(p?10:u%3===0?7:4)]],g,p?1.6:1),p){const v=(u/9+8)%8;i.font=(v%2===0?"bold ":"")+Math.round(Math.min(r*.43,s*.051)*(v%2?.78:1))+"px KaiTi,serif",i.fillStyle=v%2?"#ffefd5":"#ffe4a2",i.fillText(o4[v],m,r*.34)}}if(i.fillStyle="#fff1ba",i.beginPath(),i.moveTo(f-5,l+5),i.lineTo(f,l-3),i.lineTo(f+5,l+5),i.lineTo(f,l+3),i.fill(),o!==void 0){const u=X7(o,t)*180/Math.PI*c,m=f+Math.max(-s*.41,Math.min(s*.41,u));if(n?hn(i,m,l+6,4.6,"#ffe9bc",1.1,"#c74021"):l2(i,m,l+6,.72),Math.abs(u)>s*.41){const p=Math.sign(u);Zo(i,[[m+9*p,l+2],[m+13*p,l+6],[m+9*p,l+10]],"#ffe9a9",1.7)}}}function lg(e,t,o,n,i,s,r,a,c){const[f,l,d]=f2(e),u=l/2,m=u*.828,p=m/(585+Math.min(315,Math.max(0,o.y-60))+c*160),g=t1(o.x,o.z,l,d,p);f.save(),f.beginPath(),f.arc(u,u,m,0,Sf),f.clip(),t.draw(f,g,i),ap(f,g,s),f.save(),f.setLineDash([1.6,3.5]),hn(f,u,u,m*.55,"#ffe5a03a",1),f.restore();for(const v of Ac){const[k,C]=g.at(v.x,v.z);hn(f,k,C,2.5,"#ffebbb",1,"#e69556")}for(const v of rg){const[k,C]=v.u==null?g.at(...ip(v.id,i)):g.at(v.x,v.z);if(Math.hypot(k-u,C-u)>m*.96||(hn(f,k,C,3.1,"#fff2c1",1.25,v.id==="boss"?"#b94428":"#122e2f"),Math.hypot(k-u,C-u)<18))continue;f.save(),f.fillStyle="#fff2cc",f.font=Math.max(10,l*.063)+"px KaiTi,serif",f.textAlign="center",f.lineWidth=3,f.strokeStyle="#102419bf";const q=Math.min(l*.76,Math.max(l*.24,k)),z=C>u*1.6?C-7:C+15,T=So(v);f.strokeText(T,q,z,l*.46),f.fillText(T,q,z,l*.46),f.restore()}if(r){const[v,k,C]=r.pose,q=V2(v-o.x,C-o.z),z=Math.min(m-8,Math.hypot(v-o.x,C-o.z)*p),T=u+Math.sin(q)*z,b=u-Math.cos(q)*z;f.save(),f.setLineDash([4,3]),Zo(f,[[u,u],[T,b]],"#ffe29d",1.5),f.restore(),a?hn(f,T,b,5,"#ffce92",1.5,"#b73923"):l2(f,T,b,.82)}sp(f,u,u,n,Math.max(.59,l/216)),f.restore(),hn(f,u,u,m+1,"#f5d497",1.3),hn(f,u,u,u*.975,"#d9be85",.9),f.save(),f.translate(u,u);for(let v=0;v<72;v++)v%18!==0&&Zo(f,[[0,-m-2],[0,-m-(v%3===0?7:4)]],v%3?"#ffda8175":"#ebcc90",1),f.rotate(Sf/72);f.restore(),f.textAlign="center",f.textBaseline="middle",f.font="bold "+Math.max(11,l*.076)+"px KaiTi,serif";for(let v=0;v<4;v++){const k=v*Sf/4,C=u+Math.sin(k)*u*.908,q=u-Math.cos(k)*u*.908;hn(f,C,q,l*.046,"",0,v?"#0e2529":"#9b3724"),f.fillStyle=v?"#ffe2a4":"#fff8d9",f.fillText(o4[v*2],C,q+.8)}}function fg(e){const t=document.querySelector("#play");t.insertAdjacentHTML("beforeend",`
    <div id="horizonTape" aria-label="方位尺"><canvas id="windScale"></canvas><div id="trackedName"></div></div>
    <aside id="jadeDial" aria-label="随行小地图"><canvas id="miniMap"></canvas><div><kbd>M</kbd> 地图</div></aside>`);const o=document.querySelector("#windScale"),n=document.querySelector("#miniMap"),i=document.querySelector("#trackedName"),s=ig(e),r=[];let a=0,c=0,f=1/0,l=0;function d(){r.length=0,c=0,f=1/0}function u(m,p,g,v,k,C){l=m,a=g;const q=r.at(-1);if((!q||Math.hypot(p.x-q.x,p.z-q.z)>=14)&&(r.push({x:p.x,z:p.z}),r.length>220&&r.shift()),document.body.classList.contains("clean")||t.classList.contains("spectacle"))return;const z=v?u1(p,v):null,T=performance.now();if(T>=c||Math.abs(g-f)>.005){cg(o,g,z==null?void 0:z.bearing,k);const b=z&&!k?So(v)+"  ·  "+Oc(z.distance)+(Math.abs(z.dy)>45?"  "+(z.dy>0?"高":"低")+Math.round(Math.abs(z.dy))+" 米":""):"";i.textContent!==b&&(i.textContent=b),(T>=c||Math.abs(g-f)>.06)&&(lg(n,s,p,g,m,r,v,k,C),c=T+46,f=g)}}return{reset:d,update:u,relief:s,trail:r,get heading(){return a},get time(){return l}}}const dg=["叠霄城","枕霞谷","驮日城","千绳庭","环玺京","玄垣墟","负碑屿"];function ug(e,t,{initialIndex:o=0,initialFade:n=0}={}){const i=dg.map(y=>e.find(A=>A.name===y)),s=document.querySelector("#coverRail"),r=document.querySelector("#coverMist"),a=document.querySelector("#coverName"),c=document.querySelector("#coverRegion"),f=document.querySelector("#visitCover"),l=matchMedia("(prefers-reduced-motion: reduce)"),d=document.querySelector("#coverCycle");d.classList.remove("loading","stageIdle");const u=f.querySelector("i");u&&(u.textContent="入境");let m=(o%i.length+i.length)%i.length,p=m,g=0,v=n,k=0,C=!0,q=!1;s.replaceChildren();const z=i.map((y,A)=>{const S=document.createElement("button");return S.type="button",S.addEventListener("click",()=>x(A)),s.append(S),S});function T(y){const A=i[y];m=p=y,k=0,a.textContent=So(A),c.textContent=nr(A.region),z.forEach((S,M)=>{S.title=So(i[M]),S.setAttribute("aria-label","预览"+S.title),S.setAttribute("aria-pressed",String(M===m))}),f.title="直接前往"+So(A),f.setAttribute("aria-label",f.title)}function b(){T(m),q=!1,g=l.matches?0:v,v=0,r.style.opacity=g?String(g*g*(3-2*g)):"0"}function x(y){p=(y+i.length)%i.length,k=0}function P(y){x(p+y)}document.querySelector("#coverPrev").onclick=()=>P(-1),document.querySelector("#coverNext").onclick=()=>P(1),f.onclick=()=>t(i[m]),d.onmouseenter=()=>{q=!0},d.onmouseleave=()=>{q=!1};function w(y,A,S){a.textContent!==So(i[m])&&T(m);const M=A||l.matches;h.hidden=M,!M&&C&&!q&&!d.contains(document.activeElement)&&(k+=y),k>17&&P(1),p!==m?(g=M?1:Math.min(1,g+y*2.3),g>=1&&T(p)):g=M?0:Math.max(0,g-y*1.65);const j=M?"0":String(g*g*(3-2*g));r.style.opacity!==j&&(r.style.opacity=j);const $=i[m],V=Math.min(1,Math.max(0,(S-.82)/.78)),[D,Q,_,F]=$.pose,B=$.name==="叠霄城"?.204:.28;return{x:D+(m===0?56:0),y:Q,z:_,yaw:$.heading+B*V,pitch:$.name==="叠霄城"?-.05:F,zoom:6.45+1.03*(1-V),offset:1.21*V-.89*(1-V),whale:m===0}}const h=document.querySelector("#coverHold");return h.onclick=()=>{C=!C,h.title=C?"暂停轮播":"自动轮播",h.setAttribute("aria-label",h.title),h.classList.toggle("paused",!C)},b(),{reset:b,update:w,step:P,get point(){return i[m]}}}const pg=""+new URL("skin-CqUXw5C3.jpg",import.meta.url).href,hg=""+new URL("ink-CERaEgtC.jpg",import.meta.url).href,{min:Qn,max:js,PI:jr}=Math,no=1672,zn=941,b3=870,k3=438,vc=e=>.679*e,Tc=Jh.map(e=>Yo.find(t=>t.name===e)),xc=Yo,gg=[...xc].sort((e,t)=>e.tier-t.tier),Ri={name:"九境",u:600,v:124},ou=Yo.find(e=>e.name==="枕霞谷"),mg=j5,zs=new Map(mg.map(e=>[e.action,e])),M3=new Map;for(const e of[]){const t=Yo.find(o=>o.name===e.sect);M3.set(t,e),M3.set(e,t)}function vg(e){return Yo.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<(t.tier===1?1900:700))}const Af=(e,t)=>Object.assign(document.createElement("canvas"),{width:e,height:t});function xg(e,t,o){const n=w5(),i=Qn(n?1:1.6,js(.8,e.clientWidth*devicePixelRatio/no)),s=no/2,r=Af(Math.floor(no*i),Math.floor(zn*i));e.width=r.width,e.height=r.height;const a=r.getContext("2d"),c=e.getContext("2d"),f=Af(r.width,r.height),l=f.getContext("2d"),d="#392513",u="#982b16",m="#143d39",p='KaiTi,STKaiti,"Noto Serif SC",SimSun,serif';let g=1337;const v=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,k=n?1:2,C=Af(1600*k,1e3*k),q=C.getContext("2d");function z(M,j,$,V=1,D=""){const Q=new Path2D(j);M.lineWidth=V,M.strokeStyle=$,D&&(M.fillStyle=D,M.fill(Q)),M.stroke(Q)}function T(M,j,$,V,D,Q=!1){a.font="bold "+V+"px "+p,a.textAlign="center",a.textBaseline="middle",Q&&(a.strokeStyle="#edd09bca",a.lineJoin="round",a.lineWidth=4,a.strokeText(M,j,$)),a.fillStyle=D,a.fillText(M,j,$)}function b(M,j,$,V,D,Q=1.14){Array.from(M).forEach((_,F)=>T(_,j,$+F*V*Q,V,D))}function x(M,j,$,V){q.save(),q.translate(M,j),q.scale($/34,V/44);const D=-44+v()*6,Q=2+Math.round(v()*6);z(q,"M-17 0 Q-10 -9 -9 -19 L-5 -22 -4 -29 -2 -30 1 "+D+" "+Q+" -33 6 -25 Q12 -18 14 -6 L18 0","#20352ad1",1.05,"#e7e6d5"),z(q,"M1 "+D+" L4 -33 6 -25 12 -13 17 0 6 -7 1 -19 -3 -15 2 -29Z","#33492d77",.7,"#627c74bc");for(let _=0;_<6;_++){const F=v()*-17-2;z(q,"M"+(-12+_*3)+" "+F+"l3 -5 1 -5","#33351cc4",.45)}for(let _=0;_<11;_++)q.fillStyle="#15392d9e",q.beginPath(),q.ellipse(v()*23-13,-2-v()*5,.6+v()*.7,.5,0,0,2*jr),q.fill();q.restore()}function P(M,j=!1){q.save(),q.translate(M.u,M.v-(j?41:3));const $=M.tier===1?1:.64;q.scale($,j?-.78:$),j&&z(q,"M-24 0H24Q17 1 12 5Q7 3 4 6Q-3 11 -10 5Q-20 5 -24 0Z","#4c695f",1,"#f8ebc8");for(const[V,D,Q]of[[-13,0,.45],[14,-2,.55],[0,0,.9]]){q.save(),q.translate(V,D),q.scale(Q,Q);const _=M.tier===1&&V===0?3:1;for(let F=0;F<_;F++){const B=12-F*2;q.fillStyle="#f9dda6",q.fillRect(-B,-11,B*2,11);for(let O=-B;O<=B;O+=B/2)z(q,"M"+O+" -10V0","#682d18",1.3);z(q,"M"+(-B-5)+" -13 Q0 -15 0 -21 Q4 -15 "+(B+5)+" -13 L"+(B+2)+" -10 H"+(-B-2)+"Z","#3c2916",1,F===0?"#517471":"#78553b"),q.translate(0,-13)}q.restore()}q.restore()}function w(){q.scale(k,k),q.lineJoin="round",q.lineCap="round",q.drawImage(o,0,0,1600,1e3);for(let M=0;M<460;M++){const j=v()*1570+12,$=v()*977+10;if(j>718&&$>140)continue;q.save(),q.translate(j,$);const V=1.2*v()+.45;q.scale(V,V);for(let D=0;D<3;D++)z(q,"M"+(-8+D*2)+" "+D*3+"q5 2 8 0t8 0","#4d482e61",.75);q.restore()}for(const[,,M]of e8){const j=[];for(let $=1;$<M.length;$++){const[V,D]=M[$-1],[Q,_]=M[$];for(let F=0;F<1;F+=11/Math.hypot(Q-V,_-D))j.push([V+(Q-V)*F+v()*17-8,D+(_-D)*F+v()*28-9,19+v()*22,12+v()*32])}j.sort(($,V)=>$[1]-V[1]).forEach($=>x(...$))}for(const[,M]of t8)z(q,M,"#fef6df",4),z(q,M,"#254c51",2.2);for(const M of Yo){if(M.u<711||M.v<130)if(M.type==="山水"&&["吞潮眼","醒海涡"].includes(M.name))for(const j of[6,11,16])q.beginPath(),q.ellipse(M.u,M.v,j,j*.53,0,0,5),q.lineWidth=1.8,q.strokeStyle="#345755",q.stroke();else M.tier!==1&&x(M.u,M.v,19,10+v()*16);(M.tier===1||M.tier===2&&["城镇","宗门","港口"].includes(M.type))&&P(M)}q.resetTransform()}let h=[];function y({zoom:M,cx:j,cy:$,zone:V,active:D,player:Q,progress:_,matched:F}){const B=vc(M),O=b3-j*B,K=k3-$*B,Z=N=>O+N*B,te=N=>K+N*B;a.setTransform(r.width/no,0,0,r.height/zn,0,0),a.drawImage(t,0,0,no,zn),l.setTransform(f.width/no,0,0,f.height/zn,0,0),l.clearRect(0,0,no,zn),l.save(),l.beginPath(),l.rect(294,91,1150,691),l.clip(),l.drawImage(C,O,K,1600*B,1e3*B),l.globalCompositeOperation="destination-in";for(const N of[0,1]){const ne=N?l.createLinearGradient(294,0,1444,0):l.createLinearGradient(0,91,0,782),ie=N?.033:.05;ne.addColorStop(0,"transparent"),ne.addColorStop(ie,"black"),ne.addColorStop(1-ie,"black"),ne.addColorStop(1,"transparent"),l.fillStyle=ne,l.fillRect(0,0,no,zn)}if(l.restore(),a.save(),a.beginPath(),a.rect(294,91,1150,691),a.clip(),a.globalCompositeOperation="multiply",a.drawImage(f,0,0,no,zn),a.globalCompositeOperation="source-over",V==="trail"){const ne=Tc.flatMap((ie,ue)=>ue===4?[...o8,[ie.u,ie.v]]:[[ie.u,ie.v]]).map(([ie,ue],I)=>(I?"L":"M")+Z(ie)+" "+te(ue)).join("");a.setLineDash([6,5]),z(a,ne,u,2.3),a.setLineDash([])}const ye=[],le=(N,ne,ie,ue)=>N-ie/2>296&&N+ie/2<1440&&ne-ue/2>93&&ne+ue/2<778&&!ye.some(([I,G,re,oe])=>Math.abs(N-I)<(ie+re)/2&&Math.abs(ne-G)<(ue+oe)/2),se=(N,ne,ie,ue)=>ye.push([N,ne,ie,ue]);se(Z(262.5),te(61),375*B,78*B),se(Z(254),te(122),108*B,58*B),h=[];for(const N of gg){const ne=Z(N.u),ie=te(N.v),ue=Tc.indexOf(N);if(ne<313||ne>1427||ie<109||ie>762)continue;const I=N.tier===1||N===D||V==="trail"&&ue>=0,G=I?5.5:N.tier===2?3.4:2;(N===D||F!=null&&F.has(N))&&(a.beginPath(),a.arc(ne,ie,G+7,0,2*jr),a.lineWidth=N===D?3:1.5,a.strokeStyle=N===D?u:m,a.fillStyle="#f8df9fa1",a.fill(),a.stroke()),a.fillStyle=N.sect?m:I?u:d,a.strokeStyle="#fae3ad",a.lineWidth=1.3,a.beginPath(),N.sect?(a.moveTo(ne,ie-G-2),a.lineTo(ne+G+2,ie),a.lineTo(ne,ie+G+2),a.lineTo(ne-G-2,ie),a.closePath()):a.arc(ne,ie,G,0,2*jr),a.fill(),a.stroke(),I&&(a.beginPath(),a.arc(ne,ie,G+2,0,2*jr),a.strokeStyle=N.sect?m:u,a.stroke()),se(ne,ie,G*2+2,G*2+2),N.tier===1&&ta&&se(ne,ie-20*B,44*B,36*B),h.push({x:ne,y:ie,p:N})}const ze=Z(Ri.u),we=te(Ri.v);if(le(ze,we-23,96,27)&&(a.fillStyle=m,a.fillRect(ze-46,we-36,92,26),T("小地图",ze,we-22,19,"#fee3a3"),z(a,"M"+ze+" "+we+"l-9 -11h18Z",m,1,m),h.push({x:ze,y:we,p:Ri},{x:ze,y:we-23,w:92,p:Ri}),se(ze,we-23,96,30)),Q){const N=Z(Q.u),ne=te(Q.v);a.save(),a.translate(N,ne),z(a,"M0 -10L8 9 0 5 -8 9Z","#f9edb6",2,"#0a635c"),a.restore(),se(N,ne,18,20)}if(!V&&M<1.32)for(const[N,ne,ie]of[["inner",400,402],["outer",385,831],["fog",845,130],["north",1192,400],["grass",1188,641],["south",1188,781],["west",822,428]]){const ue=[...nr(N)].join(" "),I=Z(ne),G=te(ie);le(I,G,ue.length*18,25)&&(T(ue,I,G,24,m,!0),se(I,G,ue.length*18,27))}const fe={枕霞谷:[0,-54],悬烛宫:[49,-4],驮日城:[-52,1]};for(const{x:N,y:ne,p:ie}of[...h].sort((ue,I)=>+(I.p===D)-+(ue.p===D))){const ue=V==="trail"?Tc.includes(ie):ie.tier===1;if(ie!==D&&!(F!=null&&F.has(ie))&&!ue&&(V==="trail"||M<(ie.tier===2?1.22:1.83)))continue;const I=ue||ie===D?20:17,G=So(ie),re=G.length*I,oe=[[0,22],[re/2+13,0],[-re/2-13,0],[0,-(ie.tier===1?43*B+12:19)],[0,36],[47,-16],[-47,-16],[47,18],[-47,18]];!V&&M===1&&fe[ie.name]&&oe.unshift(fe[ie.name]);for(const[pe,H]of oe)if(le(N+pe,ne+H,re+3,I+2)){T(G,N+pe,ne+H,I,ie===D||ue?u:d,!0),se(N+pe,ne+H,re+4,I+4),h.push({x:N+pe,y:ne+H,w:re,p:ie});break}}a.restore(),b("山海舆图",238,190,48,d,1.08),a.fillStyle=u,a.fillRect(205,397,66,66),a.strokeStyle="#f1cf98",a.lineWidth=1,a.strokeRect(208,400,60,60),a.fillStyle="#f8db9c",a.font="bold 23px "+p,b5(a,238,430,13),b(V==="trail"?O5():nr(V)||"人界全境",243,513,23,d,1.22),a.save(),a.translate(243,693),a.strokeStyle=d;for(let N=0;N<8;N++)a.rotate(jr/4),z(a,"M-5 0 L0 -"+(N%2?29:17)+" 5 0Z","#52291c",.9,N===7?u:"#7143218c");a.beginPath(),a.arc(0,0,20,0,jr*2),a.stroke(),a.restore(),T("北",243,653,18,d),b("古鲲蜕鳞为卷",1469,227,19,"#542e18",1.24),b("以潮定岸",1469,411,19,"#542e18",1.24),b("以星识途",1469,538,19,"#542e18",1.24),z(a,"M1469 379l5 5 -5 5 -5 -5Z",u,1,u),A(_)}function A(M){if(c.setTransform(e.width/no,0,0,e.height/zn,0,0),c.clearRect(0,0,no,zn),M>=1){c.drawImage(r,0,0,no,zn);return}const j=M*M*(3-2*M),$=Math.floor((s-150)*(1-j)),V=150+$,D=no-V;function Q(F,B,O,K){O>0&&c.drawImage(F,B*F.width/no,0,O*F.width/no,F.height,K,0,O,zn)}c.shadowColor="#030605",c.shadowBlur=25,c.shadowOffsetY=10,Q(r,V,D-V,V),c.shadowOffsetY=0,c.shadowBlur=0,Q(t,0,151,$),Q(t,no-151,151,no-$-151);const _=Qn(1,(1-j)*10);for(const F of[0,1]){const B=F?D:V,O=F?-1:1,K=Qn(112,(D-V)/2),Z=c.createLinearGradient(B,0,B+O*K,0);Z.addColorStop(0,"rgba(43,20,4,"+.46*_+")"),Z.addColorStop(.64,"rgba(50,21,5,"+.07*_+")"),Z.addColorStop(1,"transparent"),c.fillStyle=Z,c.fillRect(B,63,O*K,749);const te=F?no-$:$,ye=c.createLinearGradient(te,0,te+O*40,0);ye.addColorStop(0,"rgba(0,0,0,"+_+")"),ye.addColorStop(1,"transparent"),c.globalCompositeOperation="destination-out",c.fillStyle=ye,c.fillRect(te,0,O*40,zn),c.globalCompositeOperation="source-over"}}function S(M,j){var V;return(V=h.filter(D=>D.w?Math.abs(D.x-M)<D.w/2&&Math.abs(D.y-j)<11:Math.hypot(D.x-M,D.y-j)<13).sort((D,Q)=>Math.hypot(D.x-M,D.y-j)-Math.hypot(Q.x-M,Q.y-j))[0])==null?void 0:V.p}return w(),{paint:y,reveal:A,pick:S}}function nu(e,t){let[o,n,i,s]=Xh[e==="trail"?4:0].box;if(e&&e!=="trail"&&t.length){const r=t.map(c=>c.u),a=t.map(c=>c.v);o=Qn(...r)-78,n=Qn(...a)-75,i=js(...r)-o+78,s=js(...a)-n+65}return{cx:o+i/2,cy:n+s/2,zoom:Qn(5.5,1600/i,1e3/s)}}function su(e){const t=new Image;return t.src=e,typeof t.decode=="function"?t.decode().then(()=>t).catch(()=>new Promise((o,n)=>{if(t.complete&&t.naturalWidth)return o(t);t.onload=()=>o(t),t.onerror=n})):new Promise((o,n)=>{if(t.complete&&t.naturalWidth)return o(t);t.onload=()=>o(t),t.onerror=n})}function yg(e){const t=document.documentElement.classList.contains("mobile"),o=document.createElement("dialog");o.id="kunScroll",o.setAttribute("aria-labelledby","kunTitle"),o.innerHTML=`
    <header><h2 id="kunTitle">地图</h2>
      <nav aria-label="选择一境"><button data-zone="">全境</button>
        ${Object.keys(Zi).map(_=>`<button data-zone="${_}">${Zi[_][0]}</button>`).join("")}
      </nav>
      <button id="kunFold" aria-label="关闭地图">返回 <kbd>M</kbd></button>
    </header>
    <section class="kunMap">
      <div class="kunSilk">
        <canvas aria-label="山海舆图，上北下南。拖动移图，滚轮缩放，点地名或朱砂印选择目的地。"></canvas>
        <div class="kunLoading" role="status" aria-live="polite" hidden>
          <strong>正在打开地图</strong>
          <span>山海图卷展开中，右侧地点列表可先浏览…</span>
        </div>
        <small hidden>地图加载失败，请从列表选择地点。</small>
      </div>
      <nav aria-label="地图工具">
        <button data-zone="trail">白栎行迹</button>
        <button id="kunLocate" aria-label="我的位置">定位</button>
        <button id="kunMinus" aria-label="缩小">−</button>
        <button id="kunPlus" aria-label="放大">＋</button>
        <button id="kunOld">小地图</button>
      </nav>
    </section>
    <aside>
      <div class="kunIndex">
        <label for="kunSearch">地点 <span id="kunCount"></span></label>
        <div class="kunNames" role="group" aria-label="地名版本">
          <button data-names="local">${F3}</button>
          <button data-names="original" title="《凡人修仙传》地名对照，未定名处以地区或岛序标示">原著</button>
        </div>
        <input type="search" id="kunSearch" autocomplete="off" aria-label="搜索七境" placeholder="搜地名、风物或地貌">
      </div>
      <div id="kunSites" role="group" aria-label="选择落点">
        ${xc.map(_=>`<button data-site="${_.id}" title="${Zi[_.region][0]} · ${_.type}">${_.name}</button>`).join("")}
        <small hidden>未找到此处，换个词试试。</small>
      </div>
      <article aria-live="polite">
        <h3 id="kunName"></h3><span id="kunKind"></span>
        <div id="kunAlias"></div>
        <div id="kunDistance"></div>
        
        <button id="kunFly" hidden></button>
        
        
        <p id="kunLand"></p><p id="kunLife"></p>
      </article>
      <div class="kunActions">
        <button id="kunMark"></button>
        <button id="kunGuide" title="${t?"前推摇杆":"按住 W"}沿路飞行，转向可离开航线">御剑引路</button>
        <button id="kunNear" hidden></button>
        <button id="kunJump">直接前往</button>
      </div>
    </aside>`,document.body.appendChild(o);const n=_=>o.querySelector(_),i=n("canvas"),s=n("#kunSearch"),r=n("#kunSites"),a=new Map([...o.querySelectorAll("[data-site]")].map(_=>[_.dataset.site,_])),c=o.querySelectorAll("[data-zone]");function f(){const _=e7();o.classList.toggle("original",_);for(const F of o.querySelectorAll("[data-names]"))F.setAttribute("aria-pressed",String(F.dataset.names==="original"===_));for(const F of c){const B=F.dataset.zone;B&&(F.textContent=B==="trail"?O5():nr(B))}for(const F of xc){const B=a.get(F.id);B.textContent=So(F),B.title=F.sect?"灵境 · "+F.name:F.name+"　/　"+F.reference}}f();const l={progress:0};let d,u,m,p,g,v,k,C,q,z,T,b,x;const P=()=>{o.open&&(d==null||d.paint(l))};function w(_){cancelAnimationFrame(m);const F=l.progress,B=performance.now(),O=k||!d?0:Math.abs(_-F)*(_?880:320);function K(Z){const te=O?Qn(1,js(0,(Z-B)/O)):1;l.progress=F+(_-F)*te,d==null||d.reveal(l.progress),te<1?m=requestAnimationFrame(K):_||T()}K(B)}function h(){v||(v=!0,w(0))}function y(_,F=!1){var O;const B=l.active;if(B){const K=a.get(B.id);K.setAttribute("aria-pressed","false"),K.tabIndex=-1}if(l.active=_,n("article").hidden=n(".kunActions").hidden=!_,_){const K=a.get(_.id);K.setAttribute("aria-pressed","true"),K.tabIndex=0;const Z=zs.get(_.id),te=(q==null?void 0:q.action)===_.id;if(n("#kunNear").hidden=!Z.close,n("#kunNear").textContent=((O=Z.close)==null?void 0:O.label)??"",n("#kunFly").hidden=!Z.flight,Z.flight&&(n("#kunFly").textContent=Z.flight.flightLength?Z.flight.label+"　·　"+Oc(Z.flight.flightLength)+(Z.flight.theme==="alpine"?"　从花坡起飞":Z.flight.theme?"　从山脚飞入":""):Z.flight.label),n("#kunJump").textContent=Z.close||Z.flight?"看全景":"直接前往",n("#kunName").textContent=So(_),n("#kunKind").textContent=nr(_.region)+" · "+_.type,_===J8&&(n("#kunKind").textContent+=" · 街坊 "+e()),n("#kunAlias").hidden=!!_.sect,n("#kunAlias").textContent=_.sect?"":n7(_),n("#kunLand").textContent=d3(_.terrain+_.building),n("#kunLife").textContent=d3(_.life),n("article").scrollTop=0,n("#kunMark").textContent=te?"取消标记":"标记",l.player){const{distance:ye,bearing:le}=u1(C,Z);n("#kunDistance").textContent=(te?"已标记　":"")+(ye<15?"已在此处":tp(le)+"　"+Oc(ye))}F&&(l.cx=_.u,l.cy=_.v,l.zoom=js(l.zoom,2.4)),K.scrollIntoView({block:"nearest"})}P()}function A(_,F){if(!_||!F)return;const B=zs.get(_.id);return[B.wonder,B.extraWonder].find(O=>(O==null?void 0:O.riverside)&&O.keywords.split(" ").includes(F))}function S(_,F){const B=s.value.trim();l.zone=_,x=_==="trail"?Tc:xc.filter(Z=>{var te,ye,le,se,ze,we,fe,N,ne;return _&&Z.region!==_?!1:!B||s7(Z,B)||((ye=(te=zs.get(Z.id))==null?void 0:te.close)==null?void 0:ye.label.includes(B))||((se=(le=zs.get(Z.id))==null?void 0:le.wonder)==null?void 0:se.keywords.includes(B))||((we=(ze=zs.get(Z.id))==null?void 0:ze.extraWonder)==null?void 0:we.keywords.includes(B))||((ne=(N=(fe=zs.get(Z.id))==null?void 0:fe.flight)==null?void 0:N.keywords)==null?void 0:ne.includes(B))||!ta});const O=new Set(x);l.matched=B?O:null;for(const Z of c)Z.setAttribute("aria-pressed",Z.dataset.zone===_);for(const Z of xc){const te=a.get(Z.id);te.hidden=!O.has(Z),te.tabIndex=-1,te.style.order=_==="trail"?Tc.indexOf(Z):0}n("#kunCount").textContent=x.length+" 处",n("#kunSites small").hidden=!!x.length,r.scrollTop=0,Object.assign(l,nu(_,x));const K=B?x.find(Z=>Z.name.includes(B)||Xc(Z).includes(B))||x.find(Z=>A(Z,B))||x.find(Z=>Z.sect):x.find(Z=>Z.tier===1);y(O.has(F)?F:_==="trail"?x[0]:K||x[0])}function M(_,F){s.value="",S(_,F)}function j(_,F,B,O,K,Z,te){var we;C={x:_.x,y:_.y,z:_.z},q=Z,z=B,T=O,b=K,v=!1,k=te||matchMedia("(prefers-reduced-motion:reduce)").matches,l.progress=0,l.player=F?null:{u:Ri.u+_.x/64,v:Ri.v+_.z/64};for(const fe of["#kunGuide","#kunMark","#kunLocate","#kunDistance"])n(fe).hidden=F;const ye=F?ou:((we=zs.get(Z==null?void 0:Z.action))==null?void 0:we.site)||vg(_)||ou;o.showModal?o.showModal():o.setAttribute("open",""),M("",ye),a.get(ye.id).focus({preventScroll:!0});const le=()=>o.open||o.hasAttribute("open"),se=n(".kunLoading"),ze=n(".kunSilk > small");ze.hidden=!0,d?(se.hidden=!0,w(1)):(se.hidden=!1,se.querySelector("span").textContent="山海图卷展开中，右侧地点列表可先浏览…",u??(u=Promise.all([su(pg),su(hg)])),u.then(([fe,N])=>{!le()||v||d||(se.querySelector("span").textContent="正在绘制山海图卷…",requestAnimationFrame(()=>{!le()||v||d||(d=xg(i,fe,N),se.hidden=!0,P(),w(1))}))}).catch(()=>{u=null,se.hidden=!0,ze.hidden=!1}))}function $(){cancelAnimationFrame(m),cancelAnimationFrame(p),g=null,n(".kunLoading").hidden=!0,o.close?o.close():o.removeAttribute("open")}function V(_,F=b3,B=k3){const O=vc(l.zoom);l.zoom=js(1,Qn(5.5,l.zoom*_));const K=1/O-1/vc(l.zoom);l.cx=Qn(1600,js(0,l.cx+(F-b3)*K)),l.cy=Qn(1e3,js(0,l.cy+(B-k3)*K)),l.zoom===1&&Object.assign(l,nu("")),P()}const D=_=>[_.offsetX*no/i.clientWidth,_.offsetY*zn/i.clientHeight];i.addEventListener("wheel",_=>{_.preventDefault(),v||V(Math.exp(-.001*_.deltaY),...D(_))},{passive:!1}),i.onpointerdown=_=>{if(_.button!==0||v||!d||g)return;const[F,B]=D(_);try{i.setPointerCapture(_.pointerId)}catch{}g={id:_.pointerId,x:F,y:B,cx:l.cx,cy:l.cy}},i.onpointermove=_=>{const[F,B]=D(_);if(!g){i.style.cursor=d!=null&&d.pick(F,B)?"pointer":"grab";return}if(_.pointerId!==g.id)return;const O=F-g.x,K=B-g.y;!g.moved&&Math.hypot(O,K)<6||(g.moved=!0,i.style.cursor="grabbing",l.cx=Qn(1600,js(0,g.cx-O/vc(l.zoom))),l.cy=Qn(1e3,js(0,g.cy-K/vc(l.zoom))),cancelAnimationFrame(p),p=requestAnimationFrame(P))},i.onlostpointercapture=i.onpointercancel=_=>{(g==null?void 0:g.id)===_.pointerId&&(g=null)},i.onpointerup=_=>{if(!g||g.id!==_.pointerId)return;const F=!g.moved&&d.pick(...D(_));if(g=null,i.style.cursor=F?"pointer":"grab",!(!F||v)){if(F===Ri)return b();x.includes(F)?y(F):M("",F),a.get(F.id).focus({preventScroll:!0})}},s.oninput=()=>S(""),o.addEventListener("cancel",_=>{_.preventDefault(),h()}),o.addEventListener("click",_=>{var O;_.stopPropagation();const F=_.target.closest("button");if(!F||v)return;if(F.dataset.names)return t7(F.dataset.names==="original"),f(),y(l.active);if(F.dataset.zone!==void 0)return M(F.dataset.zone);if(F.dataset.site)return y(zs.get(F.dataset.site).site,!0);const B=zs.get((O=l.active)==null?void 0:O.id);switch(F.id){case"kunLink":{const K=M3.get(l.active);M("",K),y(K,!0);return}case"kunFold":return h();case"kunOld":return b();case"kunMinus":return V(1/1.45);case"kunPlus":return V(1.45);case"kunLocate":return l.cx=l.player.u,l.cy=l.player.v,l.zoom=2.4,P();case"kunNear":return z(B,"near");case"kunFly":return z(B,"flight");case"kunWeishiLayout":return z(B,"weishiLayout");case"kunWonder":return z(B,"wonder");case"kunExtraWonder":return z(B,"extraWonder");case"kunPalace":return z(B,"palace");case"kunJump":return z(B,"jump");case"kunGuide":return z(B,"guide");case"kunMark":return z(B,(q==null?void 0:q.action)===B.action?"clear":"mark")}});function Q(_){var B,O;const F=_.code;if(!(_.isComposing||_.ctrlKey||_.metaKey||_.altKey||F==="Tab")){if(_.target===s){F==="Escape"?(_.preventDefault(),s.value?M("",l.active):h()):(F==="Enter"||F==="ArrowDown")&&l.active&&(_.preventDefault(),y(l.active,!0),a.get(l.active.id).focus());return}if(!(F==="Space"||F==="Enter"&&((O=(B=_.target).closest)!=null&&O.call(B,"button:not([data-site])")))&&(_.preventDefault(),!(_.repeat||v))){if(F==="KeyM"||F==="Escape")return h();if(F==="Slash"&&s.focus(),F==="Enter"&&l.active){const K=s.value.trim(),Z=zs.get(l.active.id),te=A(l.active,K);te?n(te===Z.wonder?"#kunWonder":"#kunExtraWonder").click():n(l.player?"#kunGuide":"#kunJump").click()}if(F.startsWith("Arrow")&&x.length){const K=F==="ArrowRight"||F==="ArrowDown"?1:-1;y(x[(x.indexOf(l.active)+K+x.length)%x.length],!0),a.get(l.active.id).focus()}}}}return{open:j,close:$,key:Q,get selected(){var _;return(_=l.active)==null?void 0:_.id},get zoom(){return l.zoom}}}function rp(e){return new st({uniforms:{...U3.clone(N3.fog),seconds:e},fog:!0,transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0,vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 flow;
      varying float seed;
      uniform float seconds;
      void main(){
        flow=uv;
        seed=modelMatrix[3].x;
        vec3 p=position;
        p.x+=.25*uv.y*sin(seconds*1.6+uv.y*7.+seed);
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 flow;
      varying float seed;
      uniform float seconds;
      float hash(vec2 u) {
        vec3 p = fract(u.xyx*vec3(.1031,.1099,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float grain(vec2 q){
        vec2 i=floor(q), k=fract(q);
        k=k*k*(3.-2.*k);
        return mix(mix(hash(i),hash(i+vec2(1,0)),k.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1)),k.x),k.y);
      }
      void main(){
        float t=flow.y;
        float u=flow.x+.012*sin(t*8.+seconds*1.3+seed);
        float billow=grain(vec2(u*8.+seed,t*5.-seconds*1.6));
        u+=.064*t*(billow-.5);
        vec2 q=vec2(u*28.+mod(seed,44.), (t-seconds*.32)*6.);
        float footprint=max(fwidth(q.x),fwidth(q.y));
        float fine=1.-smoothstep(.029,.243,footprint);
        float sheet=grain(q);
        float strand=mix(.5,sheet,1.-smoothstep(.39,1.5,footprint));
        strand+=fine*(.24*(grain(q*vec2(3.1,2.2))-.5)+.14*(grain(q*7.)-.5));
        float bank=smoothstep(0.,.123,min(u,1.-u)+.078*(billow-.51));
        float veil=1.-smoothstep(.84,1.03,t+.15*(strand-.33));
        // Long, clear tongues separate as they fall. Aerated water at the
        // foot catches light and dissolves into the spray beyond the lip.
        float split=smoothstep(.23,.51,.56*billow+.44*strand);
        float spray=smoothstep(.59,.96,t+.12*billow);
        float light=smoothstep(.24,.81,strand)+.14*spray+.11*billow;
        vec3 body=mix(vec3(.026,.189,.237),vec3(.226,.558,.612),t);
        vec3 foam=mix(body,vec3(1.16,1.51,1.61),light);
        float opacity=mix(.26,.75,light)*mix(1.,split,.38+.56*t);
        gl_FragColor=vec4(foam,bank*veil*(opacity+.18*spray));
        #include <fog_fragment>
      }`})}function d2(e,t,o,n,i,s,r,a,c,f){for(let l=0;l<5;l++){const d=new Kt(1,1,10,32),{position:u,uv:m}=d.attributes,p=l===0?0:(.43*c()-.22)*a,g=a*(l===0?1:.21+.5*c());for(let k=0;k<u.count;k++){const C=m.getX(k)-.5,q=1-m.getY(k);m.setY(k,q),u.setXYZ(k,C*g*(.82+.51*q)+.55*Math.sin(6*C+l+q*4),-s*(.012*q+.988*q*q)+.32*Math.cos(C*5),r*q*(1+.045*l)+.8*Math.sin(9*C+l)+.19*Math.cos(C*33-q*11))}const v=new wt(d,t);v.position.set(o+p,n,i+l*1.29),e.add(v),f&&(f.attachments??(f.attachments=[])).push(v)}}const{sin:Jn,cos:yi,PI:oc,max:au}=Math,_l={听骨窟:"ribs",鲸息丘:"ribs",螺书院:"ribs",悬烛宫:"lanterns",沉钟岛:"bell",倒钟壑:"bell",行木观:"legs",折圭山:"split",惊弦礁:"chain",缚云礁:"chain",翻云阶:"stairs",浮篆阙:"stairs",冰绡关:"falls",雨檐洞:"falls",玉甑山:"falls",弦月屿:"falls",杳春涧:"falls",叠笏岭:"needles",墨屏谷:"needles",风梳岭:"needles",伏猿崖:"needles",分卷台:"pass",断晷岩:"pass",九栅关:"pass",剪雾驿:"pass",磬峡岛:"pass",候雪院:"trio",三痕屿:"trio",衣雪峰:"trio",百羽宫:"trio",雨蜕寨:"grove",木髓屿:"grove",藏岚屿:"grove",栖铃岫:"grove",绯枝汀:"coral",宿雁弯:"marsh",眠鹤滩:"marsh",合汛堰:"marsh",焰藓潭:"pond",浮铜湖:"pond"},cp=e=>!!_l[e.name];function wg(e,t,o,n,i,s,r,a){const{part:c,line:f,box:l,at:d}=t,{house:u,adobe:m,tree:p}=o,{name:g,tier:v}=e,k=e.region==="fog"?8753826:4673624,C=15194292,q=(z,T,b,x)=>n.spire(z,-22,T,b,-(a+x+22),1.8);switch(_l[g]){case"coral":{let z=function(T,b,x,P,w,h){const y=T+w*Jn(P),A=b+w*yi(P),S=x+(r()-.5)*w,M=h===0?15964021:h===1?15094587:10824503;if(f(T,b,x,y,A,S,w*.17,M),c("stone",y,A,S,w*.14,w*.16,w*.15,M),h>0)for(const j of Se)z(y,A,S,P+j*(.28+.55*r()),w*.72,h-1)};for(const T of Se)for(let b=0;b<21;b++)z(T*(21+r()*51),a-1,20-r()*91,T*.17,5+r()*14,3);break}case"pond":case"marsh":{const z=_l[g]==="marsh",T=g==="焰藓潭"?1140593:z?7192507:3315354,b=g==="浮铜湖"?[[-31,-12,14],[31,-12,14],[-18,-48,20],[18,-48,20]]:[[0,-44,29]];for(const[x,P,w]of b){t.group("foundation",()=>{c("post",x,a-.4,P,1.12*w,2,1.05*w,k),c("post",x,a+.55,P,w,.34,.93*w,T)});for(let h=0;h<52;h++){const y=h*oc/26,A=x+Jn(y)*w,S=P+yi(y)*w*.93;if(z)for(let M=0;M<7;M++){const j=A+r()*4,$=S+r()*4;f(j,a,$,j+1,a+1+r()*3,$,.18,12690008)}else{const M=1+r()*3;c("stone",A,a+.4,S,M,M*1.35,M,3163979,h*.52),g==="焰藓潭"&&c("cone",A,a+4+r(),S,.9,3+4*r(),.9,5898203)}}if(z){for(let h=0;h<33;h+=11)t.group("bridge",()=>{for(let y=h;y<h+11;y++)l(x-21+y*1.3,a+1.2,P+4,1.21,.37,5,Ue)});if(g==="合汛堰")for(let h=-2;h<=2;h++)t.group("weir",()=>l(h*8,a+1,P-6,2.66,1.64,22,C,.32));else for(let h=0;h<10;h++){const y=h*7-28,A=a+16+1.13*h,S=-72-4*Math.abs(h-4);for(const M of Se)f(y,A,S,y+M*3,A+Jn(2*h)*1.9,S-1,.44,C,1.36);c("stone",y,A,S,.66,.6,1.8,C)}}}break}case"ribs":{const z=g==="鲸息丘";for(let T=0;T<8;T++){const b=-96-58*T,x=(z?.57:1)*(1+.48*Jn(T*.48));for(const P of Se)t.group("rib",()=>{let w=[P*80*x,a-62,b];for(let h=0;h<9;h++){const y=h/8,A=y*1.93,S=[P*x*(18+yi(A)*69),a+x*(125*Jn(A)+16*y),b-19*y];f(...w,...S,x*(14-9*y),C),h<8&&c("stone",...S,x*(11-6*y),x*(11-6*y),x*(10-5*y),C),w=S}})}return}case"lanterns":case"pass":{const z=g==="悬烛宫";for(const T of Se)for(let b=0;b<6;b++){const x=-273-b*100,P=191+r()*75+50*yi(b),w=192+132*r(),h=126+r()*56,y=g==="九栅关"&&T>0?au(P,180+1.32*h):T*P;if(q(y,x,h,w),b%2===0&&u(y,a+w-4,x,0,3,2),z){const A=T*(61+b*9),S=100+r()*125;t.group("lantern",()=>{f(A,a+S,x,A,a+12,x,1.4,Ue),f(A,a+S,x,y,a+w*.82,x,2.4,Ue);for(let M=0;M<18;M++){const j=a+S-(S-18)*M/18;c("taper",A,j,x,4.1,7,4.1,16731147),l(A,j-3.5,x,5,1.8,5,zt)}})}}return}case"bell":{const z=g==="沉钟岛",T=z?-428:-260,b=a+(z?156:87);for(const x of Se)q(x*172,T,103,z?299:187);q(0,T-239,128,231),d(0,b,T,0,z?1.3:.94,()=>{t.group("bell",()=>{for(const x of Se)f(0,12,0,x*163,64,0,4,mo);c("hoop",0,12,0,15,15,36,zt),c("taper",0,-32,0,43,65,43,8676162);for(const x of[3,-9,-18,-42,-58,-64]){const P=31-x*.23;c("post",0,x,0,P,2.3,P,13802835)}for(let x=0;x<24;x++){const P=x*oc/12;f(31*Jn(P),-8,31*yi(P),44*Jn(P),-62,44*yi(P),1.4,zt)}c("stone",0,-73,0,7,17,7,mo)})});return}case"legs":{for(const z of Se)t.group("foundation",()=>{for(const T of Se){const b=97*z,x=-305+71*T;f(b,a+104,x,b*1.42,a+41,x-45,13,Ue),f(b*1.42,a+41,x-45,b*1.5,a-90,x-15,9,Ue),c("stone",b*1.42,a+41,x-45,14,14,14,zt)}l(z*97,a+109,-305,17,9,193,Ue)}),m(z*89,a+115,-305,0,4,3);t.group("foundation",()=>l(0,a+112,-305,250,6,156,11235653)),u(0,a+115,-305,0,8,2);return}case"split":{q(0,-621,212,145);const T=n.peak(0,a+329,-621,113,115);u(0,a+329,-621,.3,6,3),t.pieces.at(-1).support=T;for(let b=0;b<17;b++){const x=b*2.4,P=120+r()*41;n.spire(Jn(x)*P,a+146+r()*73,-621+yi(x)*P,9+r()*16,24+r()*30,1)}d2(i,s,14,a+324,-557,340,112,39,r,T);return}case"chain":{const T=a+125;n.peak(0,T,-231,99,74),u(0,T,-231,0,2.7,2);for(const b of Se)for(const x of Se){const P=b*151,w=-231+x*139;q(P,w,36,42),t.group("chain",()=>{for(let h=0;h<16;h++){const y=h/16,A=y+1/16,S=M=>[b*53+(P-b*53)*M,T-13-70*M-43*Jn(M*oc),-231+x*51+(w- -231-x*51)*M];f(...S(y),...S(A),2.3,mo),c("stone",...S(A),2.5,2.5,2.5,zt)}})}return}case"stairs":{for(let z=0;z<6;z++){const T=66*Jn(z*oc/2),b=-88-z*77,x=a+32+27*z;n.peak(T,x,b,26,50);const P=66*Jn((z+1)*oc/2)-T;d(T,x,b,-Math.atan2(P,77),1,()=>{t.group("gate",()=>{for(const w of Se)l(w*12,15,0,4,30,4,C);l(0,30,0,37,4,7,zt)}),z!==5&&t.group("stairs",()=>{for(let w=0;w<38;w++)l(0,w*27/38,-w*Math.hypot(77,P)/38,15,2,3,C)})})}return}case"falls":{const z=g==="冰绡关",T=z?-402:g==="杳春涧"?-336:-235,b=z?193:103;for(let x=-4;x<=4;x++){const P=65*x,w=a+b+48*r()+63*Math.abs(x/4),h=n.peak(P,w,T,78,w*1.9);x%2===0&&(p(P,w,T,28,2184516),t.pieces.at(-1).support=h),(z&&x%2===0||x===0||x===2&&g!=="弦月屿")&&d2(i,s,P,w-4,T+46,b+89,55,z?102:g==="雨檐洞"?12:29,r,h)}return}case"grove":{const z=g==="藏岚屿"?1:7;for(let T=0;T<z;T++){const b=53*(T-(z-1)*.5),x=-182-40*r(),P=85+r()*58;if(p(b,a-3,x,P,z===1?10695715:1987136),z>1){const w=t.pieces.at(-1);u(b,a+P*.44,x+8,.1,1.7,2),t.pieces.at(-1).support=w}}return}case"needles":case"trio":{const z=_l[g]==="trio"?3:14;for(let T=0;T<z;T++){const b=(T-(z-1)*.5)*(z===3?289:62),x=-238-291*r(),P=116+r()*184,w=z===3?130:25+r()*20;q(b,x,w,P),/雪|痕/.test(g)?c("stone",b,a+P-31,x,w*.51,49,w*.56,15135999,.18*T):(T+v)%4===0&&u(b,a+P-6,x,.1,au(1,w/20),2)}}}}const bg=new Ce(0,1,0),{sin:Qi,PI:u2}=Math;function kg(){const e=new Kt(1,1,7,6),{position:t,uv:o}=e.attributes,n=[],i=[];for(let s=0;s<t.count;s++){n.push(o.getX(s),o.getY(s),a3),i.push(1,1,1);const r=t.getX(s),a=.5-t.getY(s);t.setXYZ(s,r+.08*Qi(a*u2),t.getY(s)+.075*r+.035*Qi(r*7+a*4),.19*Qi(a*u2)+.045*Qi(r*15+a*3))}return e.setAttribute("craft",new Oe(n,3)),e.setAttribute("color",new Oe(i,3)),e.computeVertexNormals(),e}function Mg(){const e=new ma({side:Je,alphaTest:.32});if(typeof document>"u")return e;const t=document.createElement("canvas"),o=256;t.width=t.height=o;const n=t.getContext("2d");let i=621;const s=()=>((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;for(let r=0;r<164;r++){const a=r*2.39996,c=Math.sqrt(s())*(89+11*Qi(a*6)+7*Qi(a*9)),f=128+c*Math.cos(a),l=128+c*Qi(a),d=210+(130-l)*.56+s()*33;for(let u=0;u<21;u++){const m=f+(s()-.5)*31,p=l+(s()-.5)*37,g=Math.floor(d+s()*55-36);n.fillStyle="rgb("+g+","+g+","+g+")",n.beginPath(),n.ellipse(m,p,1.75+s()*2.4,3+s()*6,s()*u2,0,2*u2),n.fill()}}return e.map=new Y3(t),e}function lp(e){const t=n8();t.shapes.cloth=kg();const o={box:new q2,post:new Rl(1,1,1,10),taper:new Rl(.66,1,1,10),cone:new Rl(.08,1,1,10),stone:new Z3(1),hoop:new W8(1,.052,7,44),...t.shapes,crown:new Kt(1,1)},n=R6(new jn({side:Je}));e==null||e.coat(n),e==null||e.coat(t.material,!0);const i=Mg(),s=new Map;function r(l,d){if(o[l])return;const{geometry:u,material:m}=d();o[l]=u,s.set(l,m)}let a;function c(l,d=!1){const u=new Map,m=[];let p=!1;function g(S,M){if(a||d)return M();if(S==="foundation"){const $=p;p=!0;try{return M()}finally{p=$}}const j=new Map;a=j;try{return M()}finally{a=null,j.size&&m.push({kind:S,parts:[...j.values()]})}}const v=new q0,k=new Qo,C=new Ce,q=new M1,z=new Ce,T=new ao;let b=new q0;function x(S,M,j,$,V,D){const Q=b;b=new q0().makeRotationY($).scale(C.setScalar(V)).setPosition(S,M,j).premultiply(Q),D(),b=Q}function P(S,M){let j=u.get(S);if(j||(j={matrices:[],colors:[],count:0},u.set(S,j)),v.premultiply(b),!d&&a){let $=a.get(j);$||a.set(j,$={bin:j,first:j.count}),$.end=j.count+1}else if(!d){const $=j.count;m.push({kind:p?"foundation":S,parts:[{bin:j,first:$,end:$+1}]})}j.mesh?j.mesh.setMatrixAt(j.count,v):(v.toArray(j.matrices,j.count*16),T.setHex(M).toArray(j.colors,j.count*3)),j.count++}function w(S,M,j,$,V,D,Q,_,F=0,B=0,O=0){k.setFromEuler(q.set(B,F,O,"YXZ"));const K=Math.min(V,Q)<15?18:60;if(p&&!a&&(S==="ashlar"||S==="box")&&Math.max(V,Q)>K){const Z=Math.max(Math.min(V,Q)<15?16:28,Math.sqrt(V*Q/20)),te=Math.max(1,Math.ceil(V/Z)),ye=Math.max(1,Math.ceil(Q/Z));C.set(V/te,D,Q/ye);for(let le=0;le<te;le++)for(let se=0;se<ye;se++)z.set((le+.5)*C.x-V/2,0,(se+.5)*C.z-Q/2).applyQuaternion(k),z.x+=M,z.y+=j,z.z+=$,v.compose(z,k,C),P(S,_);return}v.compose(z.set(M,j,$),k,C.set(V,D,Q)),P(S,_)}function h(S,M,j,$,V,D,Q,_=0,F=0,B=0){w("box",S,M,j,$,V,D,Q,_,F,B)}function y(S,M,j,$,V,D,Q,_,F=Q){const B=z.set($-S,V-M,D-j).length();B<1e-6||(k.setFromUnitVectors(bg,z.multiplyScalar(1/B)),v.compose(z.set((S+$)/2,(M+V)/2,(j+D)/2),k,C.set(Q,B,F)),P("box",_))}function A(){var M;let S=0;for(const[j,$]of u){const V=o[j];if(!$.mesh){const D=s.get(j)??(t.shapes[j]?t.material:j==="crown"?i:n);$.mesh=new jo(V,D,$.count),$.mesh.name=j,$.mesh.instanceMatrix.array.set($.matrices),$.mesh.instanceColor=new gn(new Float32Array($.colors),3),$.matrices=$.colors=null,$.mesh.castShadow=j!=="cloth"&&j!=="crown",$.mesh.receiveShadow=!0,$.mesh.castShadow&&(e==null||e.roof($.mesh)),d&&($.mesh.instanceMatrix.setUsage(Bn),$.mesh.frustumCulled=!1),l.add($.mesh)}$.mesh.instanceMatrix.needsUpdate=!0,S+=$.count*(((M=V.index)==null?void 0:M.count)??V.attributes.position.count)/3,$.count=0}return S}return{part:w,box:h,line:y,at:x,group:g,pieces:m,flush:A,register:r}}function f(){var l;n.dispose(),t.material.dispose(),(l=i.map)==null||l.dispose(),i.dispose();for(const d of s.values())d.dispose();for(const d of Object.values(o))d.dispose()}return{batch:c,dispose:f}}const{sin:Dn,cos:_i,PI:fp,hypot:zg,max:iu}=Math,o1=2*fp;function Sg(e,t,o,n){const i=[],s=[],r=[],a=[],c=new ao(t),f=new ao(4351058),l=new ao;function d(p,g,v,k,C,q,z){const T=a.length,b=k>42?48:20,x=Array.from({length:b},(y,A)=>1+.15*Dn(A*o1*4/b)+.23*(e()-.5)),P=e()*o1,w=[[0,0],[.05,.76],[.12,1],[.16,.94],[.32,.91],[.35,.82],[.53,.75],[.55,.68],[.71,.56],[.82,.43],[.84,.34],[.96,.15],[1,0]];for(const[y,A]of w){const S=s.length/3;for(let M=0;M<b;M++){const j=o1*M/b,$=k*A*(x[M]+.085*(e()-.5)),V=k*(.15*Dn(y*6)+.12)*y,D=A*(.03*Dn(3*j+y*7)+.05*(e()-.5));if(s.push(p+$*Dn(j)+V*_i(P),g-C*(y+D*q),v+$*.84*_i(j)+V*Dn(P)),l.copy(c).lerp(f,y<.1?.56:0).multiplyScalar((1.58-y)*(.61+e()*.56)),r.push(l.r,l.g,l.b),y===0)continue;const Q=S+M,_=S+(M+1)%b;a.push(Q-b,Q,_-b,_-b,Q,_)}}const h={support:z};return i.push({start:T,end:a.length,part:h}),h}function u(p,g,v,k,C){const q=d(p,g,v,k,C,1);for(let z=0;z<15;z++){const T=z*o1/15,b=k*(.62+.29*e()),x=C*(.14+e()*.38);d(p+b*Dn(T),g-C*(.06+.11*e()),v+b*.81*_i(T),k*(.1+e()*.24),x,1.7,q),z%3===0&&d(p+b*1.31*Dn(T),g-x,v+b*1.2*_i(T),k*(.05+e()*.08),x*.36,2,q)}return q}function m(p){if(!s.length)return;const g=new _t;g.setAttribute("position",new Oe(s,3)),g.setAttribute("color",new Oe(r,3)),g.setIndex(a),g.computeVertexNormals();const v=new wt(g,o);v.receiveShadow=!0,n.add(v);for(const{start:k,end:C,part:q}of i)p.push(Object.assign(q,s8("crag",v,k,C)))}return{peak:u,spire:d,flush:m}}function Ag(e,t,o,n,i){const s=new St;s.name=e.name+"云岭",s.position.set(e.x,0,e.z);let r=e.u*167+e.v;const a=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296,c=e.name==="叠霄城";c&&(s.rotation.y=fp/2);const f=e.region==="west",l=e.region==="fog",d=t.batch(s),{part:u,line:m,at:p,box:g}=d,v=P5(d,e,a,!1),{house:k,bridge:C,adobe:q}=v,z=Sg(a,f?8736820:l?9480114:4019040,o,s);function T(x,P,w,h,y,A,S=!1){const M=z.peak(x,P,w,h,y),j=d.pieces.length,$=h/54,V=a()*.9-.45;if(A&&(d.group("foundation",()=>{u("post",x,P-4*$,w,h*.56,10*$,h*.56,yt),u("post",x,P-1*$,w,h*.575,1.1*$,h*.575,zt)}),d.group("tower",()=>{if(f)q(x,P+$,w,V,$*2.8,A);else{k(x,P+$,w,V,$*2.9,A,e.region==="south"?13666099:mo);const D=P+$*(7+15.5*A);u("cone",x,D+9*$,w,1.5*$,22*$,1.5*$,zt)}})),!f)for(let D=0;D<21;D++){const Q=o1*D/21,_=x+h*(.54+.21*a())*Dn(Q),F=w+h*.61*_i(Q),B=$*(3+a()*6),O=P-$*(6+a()*4),K=l?13031140:a()>.93?11879718:2447688;d.group("tree",()=>{m(_,O-16*$,F,_+B*.32,O+B*1.52,F,B*.19,4271145);for(let Z=0;Z<3;Z++)u("stone",_+B*(Z%2-.37),O+B*(.75+.48*Z),F,B*1.16,B*.45,B,K,Q)})}for(const D of d.pieces.slice(j))D.kind!=="tower"&&(D.support=M);S&&d2(s,n,x-h*.14,P-h*.04,w+h*.59,P*1.19,59*$,16*$,a,M)}function b(x,P,w,h,y){const A=185+h*.7;T(x,w,P,h,h*2.5,4,!0),T(x+A*y,w,P,h*.59,h*1.8,2),p(x+A*.5*y,w-h*.035,P,0,1.42,()=>C((A-h*.81)/1.42,0,!1,26));for(let S=0;S<5;S++)z.spire(x+y*(a()-.5)*h*2.2,w-h*(.81+2.7*a()),P-h*(a()-.2),h*(.035+.115*a()),h*(.24+a()*.4),1)}if(c)b(-493,-134,295,65,1),T(409,233,-49,57,148,3,!0),T(813,409,-445,94,260,2),T(-379,167,112,28,58,0);else if(e.name==="枕霞谷")d2(s,n,0,72,-224,78,36,25,a);else if(cp(e))wg(e,d,v,z,s,n,a,iu(0,i(e.x,e.z)));else if(f)for(const x of[-1,1])for(let P=0;P<7;P++){const w=53+a()*81,h=x*(335+a()*500),y=-304-P*155,A=110+a()*280,S=z.peak(h,A,y,w,A*1.75);P%2===0&&(q(h,A,y,.4,3.3,3),d.pieces.at(-1).support=S)}else if(e.region==="grass")for(let x=0;x<8;x++){const P=x/7,w=328+P*980+83*Dn(x*2.12),h=-675-164*_i(x*1.89)-205*P,y=25+a()*55,A=151+75*Dn(x*1.79)+130*P;z.peak(w,A,h,y,2.58*y)}else if(e.name==="玄垣墟"||l){const x=l?204:296;for(let P=0;P<13;P++){const w=o1*(P+.5)/13,h=491*Dn(w),y=-232+419*_i(w),A=x+Dn(w*3)*72,S=z.peak(h,A,y,41+a()*40,109+a()*85);d.group("tower",()=>p(h,A,y,w,1,()=>{u("taper",0,15,0,15,49,15,mo);for(let M=0;M<5;M++)g(0,44+M*15,0,11,16,11,6315870,.12*M,0,.05*M);g(0,115,0,18,3,18,zt),u("cone",0,130,0,7,27,7,mo)})),d.pieces.at(-1).support=S}}else{const x=e.tier===1,P=a()>.5?1:-1,w=iu(0,i(e.x,e.z)),h=w+177+a()*102;x?b(P*419,-605,h,58+a()*29,-P):T(P*396,h,-714,39+a()*35,170,3,!0);for(let y=0;y<(x?7:3);y++){const A=-470-a()*639,S=-P*(275+a()*512),M=w+88+a()*330,j=30+a()*76,$=y%3===0;T(S,M,A,j,$?M*1.7:j*2.35,$?2:0,y===1)}}return d.flush(),z.flush(d.pieces),{root:s,pieces:d.pieces}}function Tg(e,t,o,n=t){var g,v,k;const i=$5(t,o,n),s=Yo.filter(C=>C.tier===1||C.type==="宗门"||cp(C)),r=new Map,a=lp((g=e.userData.weather)==null?void 0:g.snowPack),c={value:0},f=rp(c),l=new jn({vertexColors:!0,side:Je});(k=(v=e.userData.weather)==null?void 0:v.snowPack)==null||k.coat(l);function d(C,q){r.delete(C),i.remove(C),e.remove(q);for(const z of q.children)z.isInstancedMesh?z.dispose():z.geometry.dispose()}function u(C,q){c.value=C;for(const z of s){const T=zg(q.x-z.x,q.z-z.z),b=r.get(z);if(!b&&T<2980){const x=Ag(z,a,l,f,n);i.attach(z,x),e.add(x.root),r.set(z,x.root)}else b&&T>3180&&d(z,b)}i.update(C)}function m(){for(const[C,q]of r)d(C,q);i.reset()}function p(){m(),a.dispose(),f.dispose(),l.dispose()}return{update:u,dispose:p,reset:m,aim:i.aim,strike:i.strike,harvest:i.harvest,stats:i.stats,cleave:i.cleave,collide:i.collide,floor:i.floor}}const{PI:D2,sin:D0,cos:_n,hypot:zl,max:p2,min:Fl}=Math,ua=16775395,Ua=1581106,z3=15117652,y1=[-1,1];function qg(e){const t=[],o=[],n=[];function i(a,c,f=7,l=!1){const d=new ao(a),u=new Ce,m=new Ce,p=new Ce;for(let g=0;g<c.length;g++){const[v,k,C,q,z=q]=c[g],T=t.length/3;u.fromArray(c[Fl(g+1,c.length-1)]).sub(m.fromArray(c[p2(g-1,0)])).normalize(),l?m.set(0,0,1):m.set(1,0,0),p.crossVectors(u,m).normalize(),m.crossVectors(p,u);for(let b=0;b<f;b++){const x=2*D2*b/f,P=q*_n(x),w=z*D0(x);if(t.push(v+P*m.x+w*p.x,k+P*m.y+w*p.y,C+P*m.z+w*p.z),o.push(d.r,d.g,d.b),g){const h=T+b,y=T+(b+1)%f;n.push(h-f,y-f,h,h,y-f,y)}}}}function s(a,c,f,l,d,u,m,p=6){i(a,[-1,-.65,0,.65,1].map(g=>[c,f,l+m*g,d*Math.sqrt(1-g*g),u*Math.sqrt(1-g*g)]),p)}e(i,s);const r=new _t;return r.setAttribute("position",new Oe(t,3)),r.setAttribute("color",new Oe(o,3)),r.setIndex(n),r.computeVertexNormals(),r}function Cg(e,t){e(ua,[[0,.01,-.77,.01],[0,0,-.38,.135,.105],[0,0,0,.21,.176],[0,.007,.27,.14],[0,.04,.38,.06]],10),e(Ua,[[0,.029,.29,.092],[0,.06,.48,.06],[0,.13,.64,.05],[0,.16,.92,.045],[0,.18,1.04,.055]]),e(ua,[[0,.12,.29,.059,.035],[0,.19,.66,.028,.015],[0,.208,.99,.038,.024]]),t(ua,0,.183,1.034,.078,.081,.119,8),t(14100762,0,.246,1.05,.064,.036,.079),e(z3,[[0,.185,1.11,.044,.035],[0,.178,1.22,.029,.02],[0,.153,1.445,.001]],6);for(const o of y1)t(Ua,o*.074,.19,1.059,.012,.017,.024,4),e(Ua,[[o*.068,-.081,-.238,.028],[o*.062,-.1,-.76,.016],[o*.056,-.104,-1.16,.01],[o*.083,-.12,-1.32,.002]],5),e(Ua,[[o*.087,.025,-.29,.073,.072],[o*.174,.01,-.59,.072,.029],[o*.13,.03,-.87,.003]])}function jg(e){e(ua,[[-.065,0,-.088,.32,.072],[.32,0,-.061,.391,.093],[.62,0,.028,.37,.062],[.79,0,.072,.303,.046]],8,!0);for(let t=0;t<6;t++){const o=.065+t*.114;e(t<3?Ua:3752794,[[o,0,-.16,.074,.028],[o+.11,0,-.435,.078,.018],[o+.148,0,-.58+t*.036,.002]],5)}}function $g(e){for(let t=0;t<9;t++){const o=t*.17;e(t>5?3423569:Ua,[[0,0,.253-.068*t,.091,.03],[.41,0,.16-.069*t,.079,.018],[.99-.25*o*o,0,.089-.112*t,.001]],6,!0)}e(ua,[[-.067,0,.039,.296,.046],[.21,0,.034,.27,.043],[.477,0,.061,.175,.024],[.721,0,.099,.001]],8,!0)}function Pg(e,t){e(13204027,[[0,1,-.81,.03],[0,1.055,-.536,.28,.35],[0,1.07,0,.255,.31],[0,1.06,.46,.289,.377],[0,1.15,.719,.124]],10),t(ua,0,.861,0,.213,.124,.505),e(ua,[[0,1.208,-.686,.103],[0,1.12,-.8,.083],[0,.985,-.879,.012]]);for(const i of y1){for(const s of y1){const r=i*.157,a=s*.483;e(13204027,[[r,1.134,a,.13],[r,.789,a,.112],[r,.47,a-.094,.058],[r,.117,a,.032]]),e(7947826,[[r,.204,a-.019,.043],[r,.068,a+.012,.055],[r,.009,a+.043,.057,.076],[r,0,a+.05,.001]])}for(let s=0;s<8;s++){const r=s*.133-.48,a=1.171+.033*(s%2);t(ua,i*(.238+.021*_n(6*r+D2)),a,r,.022,.032,.041,4)}}}function Lg(e,t){e(13204027,[[0,-.143,-.04,.207],[0,.193,.115,.199],[0,.534,.268,.117],[0,.677,.32,.125]],9),e(ua,[[0,-.157,.142,.104],[0,.221,.264,.114],[0,.548,.404,.059]]),e(13204027,[[0,.69,.194,.046],[0,.682,.36,.168,.185],[0,.647,.541,.121,.114],[0,.57,.722,.075]],10),t(Ua,0,.576,.71,.083,.061,.058);for(const n of y1){t(Ua,n*.129,.701,.489,.027,.037,.027),e(13204027,[[n*.084,.732,.319,.042],[n*.217,.838,.268,.074,.056],[n*.359,.925,.228,.002]]),e(z3,[[n*.068,.772,.318,.044],[n*.173,1.057,.248,.039],[n*.276,1.261,.113,.026],[n*.356,1.496,.254,.002]]);for(let i=0;i<2;i++){const s=.13+i*.13,r=.92+i*.313,a=.28-i*.14;e(z3,[[n*s,r,a,.029],[n*(s+.077),r+.092,a+.138,.017],[n*(s+.062),r+.234,a+.2,.002]],5)}}}function Vg(e,t,o){var C;const n=t.site,[i,s,r,a]=t.pose,c=_n(t.heading),f=D0(t.heading),l=n.region==="inner"||n.region==="outer",d=[{x:i-204*f-(n.name==="望曙港"?68:0),z:r-204*c,y:s+Math.tan(a)*204+27,r:121,d:63,n:7},{x:n.x-678*c+259*f,z:n.z+678*f+259*c,y:l?90:219,r:279,d:185,n:5},{x:n.x+741*c-182*f,z:n.z-741*f-182*c,y:l?147:263,r:245,d:185,n:5}];for(const q of d)for(let z=0;z<24;z++){const T=z*D2/12;q.y=p2(q.y,o(q.x+c*q.r*D0(T)+f*q.d*_n(T),q.z-f*q.r*D0(T)+c*q.d*_n(T))+57)}const u=[],m=n.name==="枕霞谷"?[[23,137],[-27,105],[-26,66]]:n.name==="千绳庭"?[[-42,420],[-71,397]]:[];for(let q=0;q<52;q++){const z=q*2.4,T=162+q*22;m.push([D0(z)*T,_n(z)*T])}for(const[q,z]of m){const T=[];for(let b=0;b<4;b++){const x=n.x+q+b*4,P=n.z+z+D0(b*4)*5;if(Math.abs(x-n.x)<13)continue;const w=o(x,P);w<3||y1.some(h=>Math.abs(o(x+h,P)-w)>.19||Math.abs(o(x,P+h)-w)>.19)||T.push({x,y:w,z:P,k:1.62-.18*b,phase:q+b*2.31})}T.length>1&&u.push(T)}const p=u.flat().sort((q,z)=>q.x-z.x);function g(q){const z=q.min.x+n.x-2,T=q.max.x+n.x+2;let b=0,x=p.length;for(;b<x;){const P=b+x>>>1;p[P].x<z?b=P+1:x=P}for(let P=b;P<p.length&&p[P].x<T;P++){const w=p[P];w.y<q.max.y&&w.y+5>q.min.y&&w.z-n.z>q.min.z-2&&w.z-n.z<q.max.z+2&&(w.blocked=!0)}}const v=new Ec,k=new q0;for(const q of((C=e.getObjectByName(n.name))==null?void 0:C.children)||[])if(q.isInstancedMesh){q.geometry.boundingBox||q.geometry.computeBoundingBox();for(let z=0;z<q.count;z++){q.getMatrixAt(z,k),v.copy(q.geometry.boundingBox).applyMatrix4(k),g(v);for(const T of d){if(v.max.y<T.y-25)continue;const b=T.x-n.x,x=T.z-n.z,P=Math.abs(c*T.r)+Math.abs(f*T.d)+74,w=Math.abs(f*T.r)+Math.abs(c*T.d)+74;v.min.x<b+P&&v.max.x>b-P&&v.min.z<x+w&&v.max.z>x-w&&(T.y=v.max.y+25)}}}return{flocks:d,herds:u.map(q=>q.filter(z=>!z.blocked)),c,s:f}}function Dg(e,t){const o=new St;o.name="云鹤与灵鹿",e.add(o);const n=new jn({vertexColors:!0,side:Je});function i(T,b,x){const P=new jo(qg(b),n,x);return P.name=T,P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Bn),o.add(P),P}const s=i("仙鹤",Cg,17),r=i("翼",jg,34),a=i("飞羽",$g,34),c=i("灵鹿",Pg,16),f=i("鹿角",Lg,16),l=new q0,d=new q0,u=new q0,m=new M1(0,0,0,"YXZ"),p=new Ce,g=new ao,v=j5.filter(T=>T.site.tier===1);let k,C;function q(T,b,x=!0){let P,w=2180;for(const M of v){const j=zl(M.site.x-b.x,M.site.z-b.z);j<w&&(P=M,w=j)}if(o.visible=!!P,!P)return;if(k!==P){k=P,C=Vg(e,k,t),g.setHex({north:16772556,west:16764571,outer:14675455,south:16768940}[k.site.region]||16777215);for(const M of[f,c]){for(let j=0;j<M.instanceMatrix.count;j++)M.setColorAt(j,g);M.instanceColor.needsUpdate=!0}}for(const M of o.children)M.count=0;const{flocks:h,herds:y,c:A,s:S}=C;for(let M=0;M<h.length;M++){const j=h[M],$=T*(M===0?.154:.092)+M*2.16,V=j.r*D0($),D=j.d*_n($),Q=j.x+A*V+S*D,_=j.z-S*V+A*D,F=zl(Q-b.x,j.y-b.y,_-b.z);if(F>(x?1230:820))continue;const B=Fl(j.n,F>650?3:x?7:5);for(let O=0;O<B;O++){const K=Math.ceil(O/2),Z=T*4.38+O*2.13+M,te=K*(O%2?15:-15)+1.8*D0(Z*.23),ye=$-(K*17+2*_n(Z*.18))/j.r,le=j.r+te,se=j.d+.82*te,ze=le*D0(ye),we=se*_n(ye),fe=k.heading+Math.atan2(le*_n(ye),-se*D0(ye)),N=.17+.83*Fl(1,p2(0,1.5*D0(T*.75+O*.58+M)+.55)),ne=.08+.29*D0(ye)**4,ie=(O===0?4.1:3.65+.28*D0(O*34))*(M?1.16:1);l.makeRotationFromEuler(m.set(-.12*_n(ye*2),fe,ne)).scale(p.setScalar(ie)).setPosition(j.x+A*ze+S*we,j.y+9*D0(ye*2)+D0(Z*.22)*1.5+.11*te-.239*D0(Z),j.z-S*ze+A*we),s.setMatrixAt(s.count++,l);for(const ue of y1){const I=.124+N*.571*D0(Z);d.makeRotationZ(ue>0?I:D2-I).setPosition(ue*.105,.043,0).premultiply(l),r.setMatrixAt(r.count++,d),u.makeRotationZ(ue*(-.148+N*.511*D0(Z-1.3))).setPosition(.736,0,0).premultiply(d),a.setMatrixAt(a.count++,u)}}}for(const M of y)for(const j of M){if(c.count>=(x?16:8)||zl(j.x-b.x,j.y-b.y,j.z-b.z)>(x?235:145))continue;const $=Fl(1,p2(0,(23-zl(j.x-b.x,j.z-b.z))/13)),V=T*.85+j.phase,D=(1-$)*(.5+.5*D0(V*.74));l.makeRotationY(j.phase+.81).scale(p.setScalar(j.k)).setPosition(j.x,j.y-.038,j.z),c.setMatrixAt(c.count++,l),d.makeRotationFromEuler(m.set(.02+2.12*D+.041*D0(V*2.5),.41*D0(V*.69),.052*_n(V))).setPosition(0,1.113,.484).premultiply(l),f.setMatrixAt(f.count++,d)}for(const M of o.children)M.visible=M.count>0,M.visible&&(M.instanceMatrix.needsUpdate=!0)}function z(){e.remove(o);for(const T of o.children)T.dispose(),T.geometry.dispose();n.dispose()}return{update:q,dispose:z}}const{sin:qi,cos:Wl,abs:nc,floor:ru,min:Ig,max:Rg}=Math,cu={枕霞谷:[16741456,16760610,16772817],折圭山:[14937343,12366591,16761156],悬烛宫:[16725370,13592063,16756120],九栅关:[16757024,16732730,16771002],环玺京:[16731003,16764888,16759344],驮日城:[16737591,16172338,16614575],千绳庭:[16764211,11835647,16774382],叠霄城:[7526911,16772574,12289535],望曙港:[16756038,16736337,16774628],沉钟岛:[16745301,16758691,15710500],霜鳍港:[12312319,9013503,16775935],玄垣墟:[15680818,15911524,11254261]};function Qg(e){const t=[],o=(i,s,r,a,c=!1)=>t.push({x:i,z:s,w:r,d:a,pot:c,seed:t.length*31337+e.u*179+e.v}),n=e.name;for(const i of[-1,1])if(n==="枕霞谷"){for(let s=-19;s<35;s++){const r=s*7;o(14*qi(r/55)+i*(19+2*Wl(s)),r,4.1,5.8),r>76&&o(i*(39+6*qi(s*.47)),r,6,6.8)}for(const[s,r]of[[-287,374],[236,427],[-382,932],[493,891]])for(let a=-4;a<=4;a++)o(s+i*5,r+7*a,2.2,4);for(let s=0;s<10;s++)o(-57+i*8,10+s*5,2.4,3.4)}else if(n==="叠霄城"){for(let s=0;s<6;s++){const r=i*(10+s*20);for(let a=-1;a<=1;a++)o(405.6,r+a*1.17,.48,.48,!0);o(398.6,r,.48,.48,!0)}for(let s=0;s<10;s++)o(331+s*2.2,i*24,1.87,3.64)}else if(n==="望曙港"||n==="霜鳍港"){for(let s=0;s<12;s++)o(i*(7+s*6),45,4,1.65);for(let s=0;s<11;s++)o(i*16,-22+s*6,2.1,4)}else if(n==="折圭山"||n==="悬烛宫"){for(let s=0;s<24;s++)o(i*(7.4+qi(s)),-48+6*s,2.5,4);for(let s=0;s<11;s++)o(i*22,35+6*s,3.4,4.5);if(n==="悬烛宫")for(let s=0;s<32;s++)o(i*(11+3*qi(s*.43)),-1030+s*7,4.1,5.2)}else if(n==="千绳庭")for(let s=0;s<28;s++){const r=s*.11;o(i*44*Wl(r),44*qi(r),4,3.9),o(i*(10+3*Wl(s)),51+s*5,4,4)}else if(n==="玄垣墟")for(let s=0;s<18;s++)o(i*(24+8*qi(s*.5)),-46+s*6,3.1,5);else{for(let s=-4;s<=4;s++){const r=24*s;for(let a=-1;a<=1;a++)o(i*17.3,r+a*5,1.9,3.3),n!=="环玺京"&&(s!==0||a<0)&&o(i*7.1,r+a*5,1.14,3.2)}if(n==="九栅关")for(let s=0;s<42;s++){const r=256+6*s;o((r-220)*.055+i*22,r,3.4,4.8)}if(n==="环玺京"){for(let s=0;s<28;s++)o(i*20,312+6*s,3.5,4);for(let s=0;s<16;s++)o(i*30,-114-s*7,3.3,4.6)}}return t}const _g=`
attribute vec4 organ, root;
attribute vec3 petal;
uniform float clock;
varying vec3 tint, detail;
void main() {
  float t=organ.x, part=organ.y;
  detail=organ.yzw;
  float a=root.w*6.283185;
  vec2 axis=vec2(cos(a),sin(a));
  float crest=sin(root.x*.44+root.z*.21-clock*2.3);
  float wave=sin(root.z*.81-root.x*.17-clock*3.65+a*.36);
  float h=.46+.41*fract(root.w*19.4)+.17*sin(root.x*1.67+root.z*.86);
  vec2 bend=axis*.27+vec2(-.19-.17*crest-.054*wave,.077*wave);
  vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
  vec3 p=root.xyz;
  #ifdef BOT_GRASS
    h*=.73;
    vec2 dir=normalize(axis+bend);
    p.xz+=dir*.63*h*t*t+vec2(-dir.y,dir.x)*position.x*.031;
    p.y-=h*.23*t*t;
    detail.z=t;
    tint=mix(vec3(.015,.052,.018),mix(vec3(.14,.46,.09),vec3(.65,.63,.127),root.w),t*t);
  #elif defined(BOT_PLUME)
    h*=1.46;
    p+=right*position.x;
    p.y+=position.y;
    tint=part>4.5?mix(vec3(.88,.44,.12),vec3(2.16,1.9,1.23),organ.z):vec3(.29,.36,.066);
  #else
    if(part<.5) {
      p+=right*position.x;
      tint=mix(vec3(.02,.083,.02),vec3(.23,.4,.071),t);
    } else if(part<1.5) {
      p.xz+=.78*(axis*position.x+vec2(-axis.y,axis.x)*position.z);
      p.y+=position.y;
      tint=vec3(.198,.44,.085)*organ.z;
    } else {
      float radius=.1+.067*fract(root.w*11.23);
      tint=petal*(1.05+.52*root.w);
      #ifdef BOT_MID
        vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
        p+=radius*(position.x*right+position.y*up*.74);
      #else
        vec3 n=normalize(vec3(bend.x,1.,bend.y+.49));
        vec3 u=normalize(cross(n,vec3(axis.x,0.,axis.y)));
        vec3 v=cross(u,n);
        p+=radius*(position.x*u+position.z*v+position.y*n);
        if(part<2.5) tint=tint*(.68+.64*organ.w)+vec3(.23,.16,.13)*pow(organ.w,7.);
        else tint=mix(vec3(.78,.24,.03),vec3(2.6,1.58,.23),organ.z);
      #endif
    }
  #endif
  p.y+=h*t;
  p.xz+=bend*h*t*t;
  tint*=.95+.12*crest+.045*wave;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;function Fg(e,t){const o=Yo.filter(C=>cu[C.name]).map(C=>({p:C,beds:Qg(C),palette:cu[C.name].map(q=>new ao(q))})),n=new St;n.name="七境 · 坊间花径",n.visible=!1,e.add(n);const i={value:0};function s(C,q){const z=a8(C),T=new gn(new Float32Array(q*4),4).setUsage(Bn),b=new gn(new Float32Array(q*3),3).setUsage(Bn);z.setAttribute("root",T),z.setAttribute("petal",b),z.instanceCount=0;const x=new wt(z,y5(new st({vertexShader:_g,fragmentShader:i8,side:Je,uniforms:{clock:i},defines:{["BOT_"+C]:1}})));return x.frustumCulled=!1,n.add(x),{g:z,mesh:x,roots:T,petals:b,capacity:q}}const r=s("FLOWER",358),a=s("MID",2900),c=s("GRASS",4800),f=s("PLUME",288),l=[r,a,c,f],d=new jo(new Rl(.615,.39,.44,14),new jn({color:4748404}),48),u=new q0;d.frustumCulled=!1,n.add(d);const m=new Ce;let p,g,v;function k(C,q,z=!0){if(i.value=C,p&&g===z&&nc(C-v)<.72&&m.distanceToSquared(q)<6.25)return;const T=o.find(({p:$})=>nc(q.x-$.x)<570&&nc(q.z-$.z)<1160);if(p=T,n.visible=!1,!T)return;m.copy(q),g=z,v=C;const{p:b,beds:x,palette:P}=T;n.position.set(b.x,0,b.z);const w=q.x-b.x,h=q.z-b.z,y=[];for(const $ of x){const V=($.x-w)**2+($.z-h)**2;if(V>74**2)continue;const D=$.pot?6.6:t(b.x+$.x,b.z+$.z),Q=V+(q.y-D)**2;D>.4&&Q<73**2&&y.push({bed:$,range:Q,y:D})}if(!y.length)return;y.sort(($,V)=>$.range-V.range);for(const $ of l)$.g.instanceCount=0;d.count=0;const A=z?1:.53,S=new Map;function M($,V){const D=$*65536+V;return S.has(D)||S.set(D,t($*3,V*3)),S.get(D)}function j($,V){const D=$/3,Q=V/3,_=ru(D),F=ru(Q),B=D-_,O=Q-F,K=M(_,F),Z=M(_+1,F+1);return nc(K-Z)>2.1?-1:K*(1-Rg(B,O))+Z*Ig(B,O)+nc(B-O)*(B>O?M(_+1,F):M(_,F+1))}for(const{bed:$,range:V,y:D}of y){let Q=$.seed;const _=()=>((Q=Math.imul(1664525,Q)+1013904223)>>>0)/4294967296,F=$.pot?3.3:$.w*$.d*3.14;$.pot&&d.setMatrixAt(d.count++,u.makeTranslation($.x,6.38,$.z));const B=6*F*A,O=b.name==="枕霞谷"&&V>121?B*(121/V)**1.5:B;for(let K=0;K<F*(V<27**2?30:6)*A;K++){const Z=_()*6.283,te=Math.sqrt(_()),ye=_(),le=_();if(K>=O&&K<B)continue;const se=$.x+Wl(Z)*te*$.w,ze=$.z+qi(Z)*te*$.d,we=(se-w)**2+(ze-h)**2+(q.y-D)**2,fe=K<B?we<(z?13:9)**2&&r.g.instanceCount<r.capacity*A?r:a:le<.056?f:c;if(fe.g.instanceCount>=fe.capacity*A)continue;const N=$.pot?6.6:j(b.x+se,b.z+ze);if(N<.4)continue;const ne=fe.g.instanceCount++;fe.roots.setXYZW(ne,se,N-.033,ze,ye);const ie=P[($.seed+(ye<.71?0:ye<.9?1:2))%3];fe.petals.setXYZ(ne,ie.r,ie.g,ie.b)}}d.visible=d.count>0,d.instanceMatrix.needsUpdate=!0,n.visible=d.visible;for(const{mesh:$,g:V,roots:D,petals:Q}of l)$.visible=V.instanceCount>0,$.visible&&(n.visible=!0,D.needsUpdate=Q.needsUpdate=!0)}return{update:k,dispose(){e.remove(n);for(const C of n.children)C.geometry.dispose(),C.material.dispose();d.dispose()}}}function Wg(e,t,o){if(e==="枕霞谷")o(35,439,-506,4,-224,53,72),o(0,72,-222,0,-173,30),o(-160,335,-289,-83,-235,34),o(102,283,-294,44,-257,29),o(-474,322,-306,-453,-201,31);else if(e==="叠霄城"){o(112,210,0,155,0,36);for(const n of[-1,1])o(219,226+n*17,687*n,300,687*n,33),o(-355,389+n*42,505*n,-235,540*n,49),o(1541,132+n*17,538*n,1608,534*n,27),o(-514,489,60*n,-377,63*n,46)}else if(e==="折圭山")for(const n of[-1,1])o(n*279,t+275,-312,n*216,-263,30),o(n*329,t+391,-646,n*324,-554,40),o(n*216,t+492,-967,n*170,-871,45);else if(e==="环玺京")for(const n of[-1,1])o(n*113,t+81,144,n*113,218,22),o(n*318,t+81,144,n*318,218,24),o(438*n,t+81,-392,n*513,-392,29);else if(e==="九栅关")for(const n of[-1,1]){o(89*n,t+407,-213,97*n,-100,36);const i=-198,s=n*(537+68*Math.sin(i));o(s,t+308+76*Math.cos(i+n*.1),i+68,s+47*n,i+126,30)}else if(e==="悬烛宫")for(const n of[-1,1])o(n*118,307,-757,n*77,-685,22);else e==="驮日城"?(o(0,389,-1149,0,-1080,21,268),o(0,268,-1080,0,-939,25,268),o(0,268,-939,0,-880,25,147),o(0,147,-880,0,-729,32,147),o(0,147,-729,0,-638,32)):e==="霜鳍港"&&o(0,147,-1165,0,-1091,54)}function Eg(e){return new st({fog:!0,transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0,uniforms:{...U3.clone(N3.fog),clock:e},vertexShader:`
      #include <fog_pars_vertex>
      uniform float clock;
      attribute vec3 info;
      varying vec2 q;
      varying vec3 state;
      void main(){
        float kind=info.x,seed=info.y,w=info.z;
        q=uv*2.-1.;
        float t=fract(clock*(kind<.5?.32:kind<1.5?.82:.46)+seed);
        state=vec3(kind,t,seed);
        float a=seed*132.75;
        vec2 dir=vec2(cos(a),sin(a));
        vec3 p=position;
        vec2 size=vec2(0.);
        if(kind<.5){
          p.xz+=w*dir*(.19+.62*t);
          p.y+=w*(.12+.54*t);
          size=vec2(.71,.53)*w*(.4+t);
        }else if(kind<1.5){
          p.xz+=w*dir*(.15+t*.83);
          p.y+=w*t*(1.-t)*(1.3+.73*cos(seed*51.));
          size=vec2(.021,.048)*w;
        }else{
          p.xz+=q*w*(.4+1.14*t);
          p.y+=.72+t*.12;
        }
        vec4 mvPosition=modelViewMatrix*vec4(p,1.);
        mvPosition.xy+=q*size;
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 q;
      varying vec3 state;
      void main(){
        float t=state.y;
        float r=length(q);
        float n=sin(q.x*12.+state.z*31.+t*5.)*cos(q.y*14.+t*8.);
        float alpha;
        if(state.x<.5)alpha=.36*(1.-smoothstep(.05,1.,r+n*.08));
        else if(state.x<1.5)alpha=1.-smoothstep(.42,1.,r);
        else alpha=.67*(1.-smoothstep(.0,.14,abs(r-.84+n*.034)));
        gl_FragColor=vec4(.84,1.1,1.17,alpha*4.*t*(1.-t));
        #include <fog_fragment>
      }`})}function lu(){const e=[],t=[],o=[],n=[];function i(r,a,c,f,l,d){const u=e.length/3;e.push(r,a,c),t.push(f,l),f>0&&l>0&&n.push(u-d-1,u-d,u,u-d-1,u,u-1)}function s(r){const a=new _t;return a.setAttribute("position",new Oe(e,3)),a.setAttribute("uv",new Oe(t,2)),o.length&&a.setAttribute("info",new Oe(o,3)),a.setIndex(n),a.computeBoundingSphere(),a.boundingSphere.radius+=120,new wt(a,r)}return{position:e,point:i,info:o,mesh:s}}function Bg(e,t,o,n){const i=lu(),s=lu(),r=(f,l)=>Math.max(0,t(e.x+f,e.z+l));function a(f,l,d,u,m,p,g=r(u,m)){const v=u-f,k=m-d,C=Math.hypot(v,k);if(g>l)return;const q=l===g;for(const z of q?[0]:[0,-1,1])for(let T=0;T<=28;T++){const b=T/28,x=b+Math.abs(z)*.07*Math.sin(b*Math.PI),P=l+.48-(q?0:(l-g+1.4)*b*b);for(let w=0;w<=8;w++){const h=w/8,y=p*((h-.5)*(z?.35:1)+.34*z)*(.87+.34*b),A=Math.sin(9*h+6*b+z)*p*.027;i.point(f+v*x+(k*y+v*A)/C,P,d+k*x+(k*A-v*y)/C,h,b*(.68+z*.045),9)}}if(!q)for(let z=0;z<(g>0?50:53);z++){const T=z<13?0:z<50?1:2,b=T===2?(z-50)/3:z*.618034%1;for(let x=0;x<4;x++)s.point(u,g+.3,m,x%2,Math.floor(x/2),2),s.info.push(T,b,p)}}if(Wg(e.name,r(0,0),a),!i.position.length)return null;const c=new St;return c.name=e.name+"·飞瀑",c.position.set(e.x,0,e.z),c.add(i.mesh(o),s.mesh(n)),c}function Og(e,t){const o={value:0},n=rp(o),i=Eg(o),s=new Map,r=Yo.filter(f=>f.tier===1);function a(f,l){if(l){e.remove(l);for(const d of l.children)d.geometry.dispose()}s.delete(f)}function c(f,l,d){o.value=f;for(const u of r){const m=Math.hypot(l.x-u.x,l.z-u.z);if(m>3100)s.has(u)&&a(u,s.get(u));else if(m<2900&&!s.has(u)){const g=Bg(u,t,n,i);g&&e.add(g),s.set(u,g)}const p=s.get(u);p&&(p.children[1].visible=!!d||m<1800)}}return{update:c,dispose(){for(const[f,l]of s)a(f,l);n.dispose(),i.dispose()}}}const fu={north:[2901586,10173987],south:[11958318,10960422],west:[2584177,13337943],inner:[3626344,9455663],outer:[3298136,7749938],grass:[2454400,12617283]};function Kg(e,t){const{part:o,box:n,at:i}=e;let s=0;const[r,a]=fu[t.region]||fu.outer;function c(u,m){s++,e.group(u,m)}function f(u,m,p,g=0,v=1,k=1,C=r,q=a){c(k>1?"tower":"hall",()=>i(u,m,p,g,v,()=>{const z=1.04+.11*Math.cos(u*.64+p*.23);for(let T=0;T<k;T++){const b=1-.36*T/k;o("gallery",0,T*6,0,b*z,1,b,q),o("eaves",0,T*6+4.6,0,b*z,1,b,C)}if(k>=3&&v>=3){const T=(k-1)*6+8.15;if(t.name==="折圭山"||t.name==="霜鳍港"){o("cone",0,T+2.28,0,.81,5.5,.81,zt);for(let b=0;b<4;b++)n(0,T+.83*b,0,2.7-b*.44,.28,2.7-b*.44,C,Math.PI/4)}else if(t.name==="枕霞谷"||t.name==="悬烛宫")for(const b of Se){const x=b*5.2*z;n(x,T-1.8,3.96,.09,3.65,.09,zt),o("taper",x,T-4.04,3.96,.52,1.27,.52,15678738),n(x,T-5.27,3.96,.16,1.32,.16,zt)}}}))}function l(u,m,p,g,v,k=7370356){e.group("foundation",()=>o("crag",u,m,p,g,v,g,k,u*.021+p*.017))}function d([u,m,p],[g,v,k],C=10,q=xo){const z=Math.hypot(g-u,k-p),T=v-m,b=Math.hypot(z,T),x=Math.max(1,Math.ceil(b/78)),P=-Math.atan2(T,z);i(u,m,p,Math.atan2(g-u,k-p),1,()=>{for(let w=0;w<x;w++)e.group("bridge",()=>{const h=(w+.5)/x,y=T*h,A=z*h,S=b/x;o("ashlar",0,y-C*.115,A,C,C*.23,S+.12,yt,0,P);for(const M of Se){const j=M*(C*.5-.32);n(j,y+1.15,A,.48,.55,S+.14,q,0,P),n(j,y-C*.22,A,.73,.8,S+.14,q,0,P);for(let $=0;$<3;$++){const V=(w+$/3)/x;n(j,T*V+.12,z*V,.95,3.34,.95,yt),$===0&&n(j,T*V+1.9,z*V,1.19,.43,1.19,zt)}}})})}return{hall:f,span:d,peak:l,building:c,count:()=>s}}const{sin:Do,cos:bn,PI:S3,abs:$r,max:du}=Math,Pr=[15762456,16757283,12856336,13454613,15382055,4546357],es=[2446163,2510148,4286527,3760732],Lr=[16423850,16371408,14508652,7640904,4620882,4482632],ja=[4618584,3240802,8430412,4552504,11257941],Hg=[5736072,10336948,3434097,12900059],uu=S3*2;function Ug({p:e,b:t,ground:o,random:n,fine:i}){const s=e.name,r=l=>l[Math.floor(n()*l.length)];function a(l,d,u,m,p=o(l,d),g=!1){if(p<2.2)return;const v=r(m),k=n()*uu;t.group("tree",()=>{const C=.095*u,q=l+C*Do(k),z=d+C*bn(k);t.line(l,p-du(u*.22,1),d,q,p+u*.83,z,.052*u,5320218,.067*u);for(let T=0;T<3;T++){const b=k+T*2.39996,x=g?0:.125*u*T,P=u*(g?.43+.18*T:.97-.092*T),w=u*(g?.57:.68),h=q+Do(b)*x,y=z+bn(b)*x,A=p+u*(.94-.169*T),S=T===2&&!g&&n()<.38?r(m):v;t.part("crown",h,A,y,P,w,1,S,b,.23),i&&t.part("crown",h,A,y,P,w,1,S,b+S3/2,-.38),t.part("crown",h,A,y,P,P,1,S,b,1.42)}})}function c(l,d,u,m){const p=r(m);for(let g=0;g<13;g++){const v=u*Math.sqrt(n()),k=g*2.4,C=l+bn(k)*v,q=d+Do(k)*v*.57,z=o(C,q);z<=3||$r(o(C+5,q)-z)>2.4||t.part("crown",C,z+1.3,q,u*.56,u*.41,1,g%4?p:r(m),k,1.42)}}const f=(l,d,u,m,p,g,v=!1)=>{for(let k=0;k<m;k++){const C=n()*uu,q=u*Math.sqrt(n());a(l+Do(C)*q,d+bn(C)*q,p*(.65+n()*.75),g,void 0,v)}};for(const l of[-1,1])if(s==="枕霞谷"){for(let d=0;d<60;d++){const u=622-23*d+18*n(),m=l*(122+74*Do(.007*u)+38*n());f(m,u,42,7,38,d%6===0?es:Pr,d%6===0),a(l*(382+81*Do(d*.21)),u,53,es,void 0,!0),u>177&&c(m,u,47,[14106897,16757299,16765783,9593263])}for(let d=0;d<120;d++)a(l*(186+n()*478),670+n()*605,22+36*n(),Pr)}else if(s==="九栅关")for(let d=0;d<110;d++){const u=1575-d*29;$r(u)<135||(a(51*l,u,19+18*n(),d%4?es:Pr,void 0,d%4!==0),a(363*l,u,43+n()*21,es,void 0,!0),a(611*l,u,38+n()*27,Pr),d%5===0&&(f(858*l,u,73,12,52,es,!0),c(385*l,u,52,[16757810,13122079])))}else if(s==="叠霄城"){for(let d=0;d<110;d++){const u=.37+d*.025,m=d%2?522:463;a(m*bn(u),l*m*Do(u),13+n()*17,ja),d%3===0&&a(605*bn(u),l*605*Do(u),22+n()*11,ja)}for(const[d,u,m,p]of[[136,687,226+l*17,104],[-463,505,389+l*42,135],[-985,316,282+l*17,102],[-671,0,489,199]])for(let g=0;g<14;g++){const v=g*2.39996;a(d+Do(v)*p*.84,l*u+bn(v)*p*.84,29+17*n(),g%4?ja:Lr,m,!0)}}else if(s==="环玺京")for(let d=0;d<53;d++){const u=-855+d*19;if($r(u+517)>30)for(const m of[395,458,587])a(l*m,u,21+n()*15,m===395?es:Lr);if(d%3===1){const m=l*(85+n()*233);f(m,-87,33,6,25,Lr),f(m,-755,32,6,24,es,!0),c(m,-120,41,[16751264,16214645,16762742])}a(l*83,368+18*d,31+n()*10,d%6?Lr:es)}else if(s==="千绳庭")for(let d=0;d<22;d++){const u=d*61+150,m=l*(277+158*Do(u*.008));c(m,u,72,[16429873,16767827,8283852]),d%4===1&&f(l*(463+130*Do(d)),u,70,13,24,ja)}else if(s==="驮日城")for(let d=0;d<52;d++){const u=(d+1)/53*S3,m=l*Do(u)*594,p=bn(u)*695;$r(m)<89||$r(p)<41||(f(m,p,19,5,23,ja),c(m,p,23,[9283905,15768356]))}else if(s==="折圭山"||s==="悬烛宫"){const d=s==="悬烛宫";for(let u=0;u<76;u++){const m=u*35-1400,p=l*((d?321:504)+71*bn(m*.009));if(f(p,m,49,5,39,d?Lr:es,!d),m>135){const g=l*(d?128:90);f(g,m,24,3,21,d?Lr:ja),c(g,m,35,d?[14828643,13840985]:[14086132,11775988])}}}else if(s==="望曙港")for(const d of[544,682,878,1084])for(let u=0;u<74;u++){const m=(u+.67)/75*1.58,p=l*d*Do(m),g=432-d*bn(m);$r(p)<62||(f(p,g,17,2,27,ja),u%6===1&&c(p,g,37,[16746818,16756055]))}else if(s==="霜鳍港")for(let d=0;d<102;d++){const u=-1290+d*26,m=l*(345+du(0,u)*.142+55*bn(u/136));f(m,u,44,6,30,Hg,!0)}else if(s==="沉钟岛")for(let d=0;d<60;d++){const u=-1230+d*38;f(l*(357+52*bn(d*.28)),u,47,5,32,d%3?ja:Pr),f(l*(791+139*Do(d*.18)),u,71,6,42,es,!0),u>210&&c(l*117,u,45,[16746276,16759924])}else if(s==="玄垣墟")for(let d=0;d<47;d++){const u=d*2.4,m=450+245*Do(d*.43);f(l*m*Do(u),m*bn(u),51,7,38,d%4?es:Pr,!0)}}const{sin:Fi,cos:Wi,PI:Ng}=Math,Sn=[-1,1],qc=2235429,Ho=15907413,Yi=16772824;function Js(e){const t=[],o=[],n=[],i=new ao;function s(c,f=10,l=0,d=0,u=0){for(let m=0;m<c.length;m++){const[p,g,v,k,C=0,q=0]=c[m];i.setHex(k);const z=t.length/3;for(let T=0;T<f;T++){const b=T*2*Ng/f,x=T%2?1:1-u;if(t.push(l+q+g*Fi(b)*x,p,d+C+v*Wi(b)*x),n.push(i.r*x,i.g*x,i.b*x),!m)continue;const P=z+T,w=z+(T+1)%f;o.push(P-f,w-f,P,w-f,w,P)}}}function r(c,f,l,d,u,m,p,g=6){s([[-1,0],[-.44,.89],[.42,.91],[1,0]].map(([v,k])=>[f+v*u,d*k,m*k,p]),g,c,l)}e(s,r);const a=new _t;return a.setAttribute("position",new Oe(t,3)),a.setAttribute("color",new Oe(n,3)),a.setIndex(o),a.computeVertexNormals(),a}function Zg(){return Js((e,t)=>{e([[-.27,.083,.072,14073774],[-.106,.07,.065,16777215]],8),e([[-.156,.031,.046,16777215,.045],[-.115,.093,.107,16777215,.026],[-.04,.128,.135,16777215,.013],[.045,.131,.14,16777215,.008],[.122,.118,.107,16777215],[.164,.035,.05,16777215]],14),t(0,-.038,.145,.01,.018,.014,15980485,5);for(const n of[-1,1])t(n*.119,-.033,0,.031,.044,.029,16310485,5)})}function Yg(){return Js(e=>e([[-1,0,0,12171460],[-.44,.76,.76,15197419],[.12,1,1,16777215],[.57,.91,.91,16775930],[.86,.57,.57,16119039],[1,0,0,14276322]],8))}function Sl(e,t,o,n,i,s,r,a,c,f){const l=r*Wi(f);e("lock",o+r*Fi(f),n-l*Wi(c),i-l*Fi(c),s,r,a,t,0,c,f)}function Gg(e,t,o,n,i){const{hair:s,hairColor:r}=t,a=.032*Fi(n),c=i?.96:0;e("lock",0,.014,-.025,.159,.195,.164,r);const d=o||s==="wolf"||s==="scholar"?.089:s==="long"||s==="twin"||s==="frost"||s==="stream"?.181:.13;for(const u of Sn)e("lock",u*.119,.145-d,.061,.037,d,.049,r,0,-.07,.085*u);if(s==="fringe")for(let u=-2;u<=2;u++)e("lock",u*.038,.105,.123-u*u*.009,.034,.059+.008*Wi(u*3),.035,r,0,-.4,.06*u);else if(s==="stream"){for(let u=-1;u<=1;u++)e("lock",u*.056,.119,.12-u*u*.009,.046,.066,.036,r,0,-.35,u*.1);e("box",0,.086,.132,.15,.059,.035,r,0,-.28)}else if(s==="falcon")for(let u=-1;u<=1;u++)e("lock",u*.045,.119+u*.014,.113,.048,.106,.038,r,0,-.38,.84);else if(s==="wolf")for(let u=-1;u<=1;u++)e("lock",u*.062,.112,.116-u*u*.019,.049,.072,.043,r,0,-.43,.34);else for(const u of Sn){const m=s==="swept"||s==="cloud"?.021:s==="reed"?-.025:0;e("lock",u*.06+m,.114,.101-u*m,.059,.105,.04,r,u*.41,-.38,u*.86)}if(!o)switch(s){case"ponytail":e("lock",0,.19,-.069,.08,.1,.092,r),e("bead",0,.18,-.07,.103,.034,.108,11486005),e("lock",-.021,.093,.135,.021,.078,.021,r,0,-.26,.41),e("lock",a,-.055+c*.19,-.22-c*.17,.077,.336,.095,r,0,.37+c,a*4);break;case"crest":e("lock",0,.205,-.026,.083,.12,.082,r),e("bead",0,.21,-.026,.119,.041,.111,4345960),e("box",0,.23,-.026,.263,.013,.012,Ho);break;case"long":for(const u of Sn)e("lock",u*.057+a,-.217+c*.15,-.219-c*.21,.113,.395,.077,r,0,.19+c*.85,u*.14+a*2);e("bead",0,.085,-.17,.09,.07,.071,r);break;case"fringe":e("lock",a*.5,-.182+c*.1,-.226-c*.08,.065,.207,.067,r,0,.39+c*.93,a*3);break;case"wolf":for(const u of Sn)e("lock",u*.112,.026,-.109,.064,.15,.069,r,0,.86,.27*u);for(let u=-1;u<=1;u++)e("lock",u*.054,.176,-.018,.059,.095,.063,r,0,2.3,.38);break;case"swept":e("bead",0,-.091,-.164,.122,.089,.091,r),e("box",0,-.084,-.181,.284,.013,.015,Yi,0,0,.085);break;case"braid":for(const u of Sn)e("lock",u*.126,.083,-.02,.042,.139,.042,r,0,1.07,.22*u);for(let u=0;u<6;u++){const m=.065-u*.006;e("bead",(u%2?.016:-.016)+a*u*.32,-.06-u*.074*Wi(c+.23),-.163-u*.074*Fi(c+.23),m,.081,m,r,0,c+.23)}break;case"twin":for(const u of Sn){for(const m of Sn)e("lock",u*.168+m*.041,.053,-.098,.031,.104,.042,r,0,.13,.2*u);e("bead",u*.15,.14,-.086,.074,.036,.049,12539975),e("bead",u*.184,-.024,-.109,.073,.038,.046,r)}break;case"stream":case"frost":{const u=s==="stream";for(const m of Sn)u?e("box",m*.113,.002,.084,.044,.203,.047,r,m*.4):e("lock",m*.109,-.039,.084,.024,.212,.023,r,0,-.13,m*.13),Sl(e,r,m*.041,.124,-.11,u?.102:.084,u?.42:.387,.069,.22+c,m*(u?.09:.13)+a*2);u||Sl(e,r,0,.103,-.152,.089,.448,.064,.23+c,a*3),e("bead",0,.085,-.164,.089,.045,.052,u?Ho:7773604);break}case"falcon":e("lock",0,.166,-.105,.076,.109,.068,r,0,-.62),e("bead",0,.205,-.137,.082,.036,.076,9646371);for(const u of Sn)Sl(e,r,0,.243,-.145,.048,.277+.041*u,.066,.42+.92*c+.09*u,.14*u+a*4);break;case"reed":{const u=c+.25;for(let g=0;g<5;g++){const v=.056-g*.004;e("bead",(g%2?-.012:.012)+a*g*.25,-.047-g*.09*Wi(u),-.159-g*.09*Fi(u),v,.084,v,r,0,u)}const m=-.047-.405*Wi(u),p=-.159-.405*Fi(u);e("bead",a,m,p,.043,.032,.043,4630422,0,u),Sl(e,r,a,m,p,.038,.103,.035,u+.12,a*4);break}case"cloud":e("lock",.034,.196,-.059,.093,.122,.087,r,0,-.3,-.49),e("lock",-.032,.191,-.044,.058,.113,.062,r,0,-.25,-.75),e("box",.038,.222,-.073,.319,.011,.014,Ho,0,0,.33),e("bead",.182,.271,-.073,.026,.022,.026,11817805);break;case"lotus":e("lock",0,.213,-.041,.068,.11,.069,r,0,-.29);for(const u of Sn)e("lock",u*.064,.203,-.072,.054,.094,.064,r,0,-.16,-u*.46),e("lock",u*.074,.18,-.014,.045,.086,.055,r,0,-.29,-u*.99),e("bead",u*.071,.172,.018,.052,.022,.026,Yi,0,0,u*.46);break;case"scholar":e("lock",0,.224,-.038,.062,.118,.069,r),e("box",0,.234,-.038,.128,.085,.141,3231843),e("box",0,.254,-.038,.338,.012,.014,Yi),e("bead",0,.235,.037,.027,.029,.012,Ho),e("bead",-.161,.254,-.038,.023,.021,.021,Ho);break;case"swallow":for(const u of Sn){for(const m of Sn)e("lock",u*(.149+m*.031),.162-m*.029,-.074,.025,.119,.036,r,0,-.15,-(.74+m*.21)*u);e("lock",u*.214,.231,-.09,.027,.087,.039,r,0,0,u*.83),e("bead",u*.099,.104,-.061,.059,.027,.051,Ho,0,0,-.74*u)}break}}function Xg(){return{robe:Js(e=>{e([[.24,.347,.26,5854817,-.045],[.269,.35,.264,16777211,-.041],[.287,.347,.265,12699336,-.041],[.323,.34,.26,16774618,-.039],[.36,.338,.25,13287602,-.036],[.72,.244,.172,15920869],[.925,.175,.125,16777215]],20,0,0,.115),e([[.88,.19,.133,13282451],[1.05,.174,.127,15983832],[1.255,.227,.147,16777215],[1.362,.25,.128,16777215],[1.39,.185,.126,15001322],[1.46,.084,.075,16775152]],12)}),portrait:Zg(),lock:Yg(),sash:Js((e,t)=>{e([[.881,.197,.148,Ho],[.903,.195,.145,3481649],[.973,.187,.148,4335924],[.982,.187,.148,Ho]],12),t(0,.929,.148,.051,.059,.017,Ho),t(0,.929,.164,.026,.034,.009,4700589);for(const o of[-1,1])e([[.405,.027,.008,Ho,.234,o*.126],[.45,.026,.006,8794410,.235,o*.119],[.89,.026,.009,10565412,.138,o*.066]],5),e([...o<0?[[1.016,.026,.009,Ho,.099,.146],[1.075,.031,.011,Yi,.116,.121]]:[],[1.25,.04,.014,Yi,.148,0],[1.401,.032,.012,Yi,.106,o*.095],[1.458,.024,.014,Ho,.058,o*.079]],6)}),sleeve:Js(e=>e([[0,.096,.095,13156275],[.17,.12,.127,16777215],[.76,.134,.124,15918291],[.86,.134,.128,5588569],[.935,.13,.123,16775134],[1,.079,.078,7563359]],8)),shoe:Js(e=>{e([[0,.079,.157,qc,.041],[.038,.086,.169,2104610,.044],[.101,.079,.145,4469814,.034],[.138,.075,.082,3417653],[.276,.082,.079,3679282],[.294,.088,.083,Ho],[.52,.097,.095,4274508]],8)}),brim:Js(e=>e([[0,.375,.375,7422243],[.017,.381,.381,14066002],[.045,.345,.345,15320450],[.179,.128,.128,13140790],[.196,.11,.11,8341290],[.215,0,0,13604676]],16)),figure:Js(e=>{e([[.025,.155,.108,2366760],[.23,.152,.125,4604234],[.28,.342,.24,16773835],[.85,.205,.154,15130321],[.98,.201,.149,4404801],[1.1,.299,.147,16777215],[1.37,.288,.162,16777204],[1.48,.13,.119,15130574],[1.61,.153,.14,3481377],[1.78,.073,.086,1840417],[1.83,0,0,qc]],4)}),blade:Js(e=>e([[-1.37,.055,.055,16766601],[-.89,.072,.06,Ho],[-.83,.295,.055,Ho],[-.78,.132,.047,15138815],[1.71,.122,.043,9762303],[2.31,0,0,15859711]],4)),shade:new Kt(1,1).rotateX(-Math.PI/2),trail:new Kt(1,1).rotateY(Math.PI/4),box:new q2,bead:new G3(1,0)}}function pu(e){const t=new ma({transparent:!0,depthWrite:!1,side:Je,blending:e?Gc:Q5,forceSinglePass:!0});return e||k5(t,0,-1),t.customProgramCacheKey=()=>e?"flight":"contact",t.onBeforeCompile=o=>{o.vertexShader=`varying vec2 fadeUV;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fadeUV=uv;`),o.fragmentShader=`varying vec2 fadeUV;
`+o.fragmentShader.replace("#include <opaque_fragment>",(e?"float d=abs(fadeUV.x-.5)*2.;float wake=1.-fadeUV.y; diffuseColor.a *= wake*(.46*exp(-d*d*55.)+.23*exp(-d*d*4.));":"vec2 d=(fadeUV-.5)*2.; diffuseColor.a *= .48*pow(max(0.,1.-dot(d,d)),2.);")+`
#include <opaque_fragment>`)},t}const Tf=new WeakMap;function Jg(e,t,o,n){let i=Tf.get(e);i||(i={geometries:Xg(),lit:new jn({vertexColors:!0,side:Je}),plain:new jn,aura:new ma({vertexColors:!0}),shade:pu(!1),trail:pu(!0),refs:0},Tf.set(e,i)),i.refs++;const s={figure:o,sleeve:4*n,shoe:2*n,lock:11*n,bead:n*23+o+40,box:o*7+128,blade:o,shade:o,trail:o},r={};for(const[x,P]of Object.entries(i.geometries)){const w=i[x]??(x==="blade"?i.aura:P.attributes.color?i.lit:i.plain),h=new jo(P,w,s[x]||n);h.name=x,h.frustumCulled=!1,h.receiveShadow=!w.isMeshBasicMaterial,h.castShadow=h.receiveShadow&&x!=="figure",h.instanceMatrix.setUsage(Bn),h.instanceColor=new gn(new Float32Array(h.count*3),3).setUsage(Bn),r[x]=h,t.add(h)}r.box.addEventListener("dispose",()=>{if(!--i.refs){Tf.delete(e);for(const x of Object.values(i.geometries))x.dispose();i.lit.dispose(),i.plain.dispose(),i.aura.dispose(),i.shade.dispose(),i.trail.dispose()}});const a=new Ce,c=new Qo,f=new M1,l=new Ce,d=new ao,u=new q0,m=new q0,p=new q0,g=new Ce(0,1,0);function v(){for(const x in r)r[x].count=0}function k(x,P,w,h,y=1,A=0,S=0){if(!A&&!S){m.makeRotationY(h).scale(l.setScalar(y)).setPosition(x,P,w);return}m.makeRotationFromEuler(f.set(A,h,S,"YXZ")).scale(l.setScalar(y));const M=m.elements;m.setPosition(x-.91*M[4],P+.91*(y-M[5]),w-.91*M[6])}function C(x,P){const w=r[x],h=w.count++;w.setMatrixAt(h,u.premultiply(m)),w.setColorAt(h,d.setHex(P))}function q(x,P,w,h,y=1,A=1,S=1,M=16777215,j=0,$=0,V=0){c.setFromEuler(f.set($,j,V,"YXZ")),u.compose(a.set(P,w,h),c,l.set(y,A,S)),C(x,M)}function z(x,P,w,h,y,A,S,M,j){const $=a.set(y-P,A-w,S-h).length();c.setFromUnitVectors(g,a.multiplyScalar(1/$));const V=x==="box"?.5:0;u.compose(a.set(P+(y-P)*V,w+(A-w)*V,h+(S-h)*V),c,l.set(M,$,M)),C(x,j)}function T(x,P,w,h,y,A,S,M){p.copy(m);const j=1+.08*x.headSize;c.setFromEuler(f.set(A,y,0,"YXZ")),m.compose(a.set(0,w,h),c,l.set(j*(1+.087*x.faceWidth+.035*x.jaw),j*(1+.054*x.chin),j)).premultiply(p),q("portrait",0,0,0,1,1,1,x.skin);const $=(x.base==="female"?1.12:1)+.23*x.eyeSize;for(const V of Sn){const D=V*(.051+.009*x.eyeSpace),Q=.138-.005*x.eyeSpace,_=V*(.04+.19*x.eyeTilt);q("bead",D,-.003,Q,.04*$,.02*$,.011,Yi,V*.33,0,_),q("bead",D+V*.003,-.003,Q+.008,.017*$,.016*$,.006,x.iris,V*.33),q("bead",D+V*.004,-.002,Q+.014,.009*$,.013*$,.003,qc,V*.33),q("bead",D+V*.004-.005,.002,Q+.018,.004,.004,.003,16777215),q("box",D+V*.002,-.003+.012*$,Q+.006,.069*$,.006,.006,qc,V*.33,0,_),q("bead",D,.032,Q,.04,.006,.008,qc,V*.33,0,V*(.1+.22*x.brow))}q("bead",0,-.087,.134,.034+.008*x.mouth,.006,.009,9976892),Gg(q,x,P,S,M),P&&q("brim",0,.125,-.014,1,1,1,16777215,0,.04),m.copy(p)}function b(){var P;let x=0;for(const w in r){const h=r[w];if(h.visible=h.count>0,!h.visible)continue;const y=h.geometry;x+=h.count*(((P=y.index)==null?void 0:P.count)??y.attributes.position.count)/3;for(const A of[h.instanceColor,h.instanceMatrix])A.clearUpdateRanges(),A.addUpdateRange(0,A.itemSize*h.count),A.needsUpdate=!0}return x}return{begin:v,at:k,part:q,segment:z,head:T,finish:b}}const{atan2:El,sin:_a,cos:yc,hypot:hu,max:wi,min:Vr,PI:A3}=Math,$a=new _5,Dr=new wt,qf=new Ce,Cf=[],e9=new Set(["figure","robe","sash","portrait","brim","sleeve","shoe"]);function t9(e,t,o,n,i){if(!e.visible||i<=0)return null;$a.ray.copy(n),$a.ray.origin.sub(o),$a.far=i;let s=!1;for(const a of t)if(qf.set(a.x,a.y+.91*a.k,a.z),$a.ray.distanceSqToPoint(qf)<1.5*a.k*a.k&&$a.ray.origin.distanceToSquared(qf)<(i+1.5)**2){s=!0;break}if(!s)return null;let r=null;for(const a of e.children)if(!(!a.visible||!e9.has(a.name))){Dr.geometry=a.geometry,Dr.material=a.material;for(let c=0;c<a.count;c++){a.getMatrixAt(c,Dr.matrixWorld),Dr.raycast($a,Cf);for(const f of Cf)f.distance>$a.far||($a.far=f.distance,r=f.point);Cf.length=0}}return Dr.geometry=Dr.material=null,(r==null?void 0:r.add(o))??null}const jf=e=>El(_a(e),yc(e)),gu=(e,t)=>1.53*A3*t*11/e.vy;function o9(e,t,o,n,i,s){const r=new Ce(t.x,0,t.z);let a=0;o.launched=o.airborne=0,o.aim=(p,g=960)=>t9(o.group,n,r,p,g),o.strike=d,o.sweep=(p,g)=>{let v=0;for(const k of n){const C=k.x+t.x,q=k.z+t.z,z=o3(p,C,q);if(k.air||z<0||z<=g||z>p.front)continue;const T=n3(p,C,q);Math.abs(T)>70||(v+=l(k,El(p.dx,p.dz)-(T>0?1:-1)*1.24,1.85-.008*Math.abs(T),!0))}return v};function c(p,g,v){return p+=t.x,v+=t.z,wi(0,i(p,v),s(p,g,v))+.015}function f(p){var g,v,k;return!!((v=(g=p.stall)==null?void 0:g.piece)!=null&&v.down||p.role==="artisan"&&((k=e.table)!=null&&k.down))}function l(p,g,v,k=!1){var q;if(p.air||p.defeated)return 0;k&&(p.defeated=!0,(q=e.defeated)==null||q.add(p.seed));const C=(9+1.8*_a(p.phase))*v;return p.impact={start:a,age:0,x:p.x,y:p.y,z:p.z,vx:_a(g)*C,vz:yc(g)*C,vy:(13.8+1.5*yc(p.phase))*v,angle:g},p.air=!0,o.airborne++,o.launched++,1}function d(p,g,v,k){if(!o.group.visible||g<=0||!Number.isFinite(p.x+p.y+p.z+g))return 0;v==="nine"&&(g*=.54);const C=k?hu(k.x,k.z):0,q=C?k.x/C:0,z=C?k.z/C:0,T=v==="rift"&&C>0;let b=0;for(const x of n){if(x.air)continue;const P=x.x+t.x-p.x,w=x.z+t.z-p.z,h=wi(0,Math.abs(x.y+.91*x.k-p.y)-.66*x.k),y=T?Vr(1.2*g,wi(-1.2*g,P*q+w*z)):0,A=hu(P-y*q,h,w-y*z),S=(T?.23*g:g)+.35*x.k;if(A>S&&!(f(x)&&!x.closed))continue;const M=El(P+q*.44,w+z*.44)+.18*_a(x.phase),j=(v==="nova"?1.35:v==="nine"?.88:1)*(1.09-.3*Vr(1,A/S));b+=l(x,M,j,A<=S&&v!=="nine"&&v!=="rain")}return b}function u(p,g,v){for(;g.age<v;){const C=Vr(v,g.age+.03333333333333333),q=1.4*(1-Math.exp(-C/1.4)),z=g.x+g.vx*q,T=g.z+g.vz*q,b=g.y+C*(g.vy-11*C),x=g.y+g.age*(g.vy-11*g.age);if(g.age=C,b<=x){const P=p.role==="fly"?g.y:c(z,x+.03,T);if(b<=P){g.x=z,g.y=P,g.z=T,g.pitch=jf(gu(g,C)),g.stranded=p.lane&&c(p.x,p.y+.25,p.z)<p.y-.65,p.air=!1,o.airborne--;return}}}const k=1.4*(1-Math.exp(-v/1.4));p.x=g.x+g.vx*k,p.z=g.z+g.vz*k,p.y=g.y+v*(g.vy-11*v),p.angle=g.angle,p.pitch=gu(g,v),p.roll=.48*_a(p.pitch*.73+p.phase)*Vr(1,v*5)}function m(p,g){a=g;const v=f(p);if(v&&!p.closed&&!p.air){const A=p.angle+A3+.48*_a(p.phase);if(p.closed===!1)l(p,A,1);else{const S=p.x+4*_a(A),M=p.z+4*yc(A);p.impact={x:S,y:c(S,p.y+.1,M),z:M,angle:A,start:g-1,age:0,pitch:0}}}if(p.closed=v,!p.air&&p.role!=="fly"&&e.lostSupport&&g>=(p.checkAt??0)){p.checkAt=g+.18;const A=p.impact??p;if(e.lostSupport(A.x,A.y,A.z)){const S=c(A.x,A.y+.25,A.z);S<A.y-.65&&(p.impact={x:A.x,y:S,z:A.z,angle:p.angle,start:g-1,age:0,pitch:0,stranded:!0})}}const k=p.impact;if(!k)return;const C=wi(0,g-k.start);if(p.air&&(u(p,k,C),p.air))return;const q=wi(0,C-k.age),z=p.role==="fly",T=v||k.stranded,b=T?0:Vr(1,wi(0,q-.54)/(z?1.6:4.2)),x=Vr(1,q/.52);if(p.pitch=z?0:k.pitch*(1-x)**2,p.roll=0,b===1){p.impact=null;return}const P=p.x-k.x,w=p.z-k.z,h=T?k.angle+A3+.27*_a(g+p.phase):El(P,w),y=b*b*(3-2*b);if(p.angle=T?k.angle+(h-k.angle)*x:k.angle+jf(h-k.angle)*x+jf(p.angle-h)*y,p.x=k.x+P*y,p.z=k.z+w*y,z)p.y=k.y+(p.y-k.y)*y;else if(!b)p.y=k.y-.63*p.k*(1-Math.abs(yc(p.pitch)));else{const A=k.y+(p.y-k.y)*y;(!k.next||g>=k.next)&&(k.next=g+.08,k.surface=c(p.x,A+.4,p.z)),p.lane&&A-k.surface>.65&&(k.x=p.x,k.z=p.z,k.y=k.surface,k.stranded=!0),p.y=p.lane?k.surface:wi(A,k.surface)}}return m}function s4(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)>>>0}function n9(e,t,o){let n=Math.imul(e.u,3929)+e.v;for(let i=0;i<t.length;i++)n=Math.imul(n^t.charCodeAt(i),16777619);return s4(n+o)}function dp(e){const t=s4(e^739982445),o=((t>>>16)+(t&65535))/65536-1;return Math.max(160,Math.min(190,Math.round((e&1?170:177)+15*o)))}const s9=new Set(["height","hairColor"]),a9=["#1b1b2b","#292332","#423442","#51352f","#242735","#423539"],i9=["reed","reed","bamboo","frost"];function r9(e){let t=e>>>0;const o=()=>(t=t+2654435769>>>0,s4(t)/4294967296),n=r=>r[Math.floor(o()*r.length)],i={base:e&1?"female":"male",height:dp(e),hairColor:n(o()<.85?a9:Q6.hairColor),outfit:n(i9)},s=_6(i,s9,o,{resident:!0});return s.detail="common",s}const{sin:Lt,cos:A0,PI:zo,hypot:$f,max:Na,min:T3,atan2:up}=Math,Ja=2*zo,pp={north:[2579365,10079681,14381895,15327159,7881040],south:[16770495,9449541,4360071,13990210,4670578],inner:[11875626,2974330,13933649,9685690,15852988],outer:[4491899,8998966,11375721,3555676,11553085],west:[14850371,7875624,3631223,10051641,15125910],grass:[11938849,5398663,14993544,12023860,3759180],fog:[15591898,10731973,4473944,6061460,11359047]},mu={茶:6594178,药:8689206,粮:15907941,器:9424847,布:3961508,鱼:10339801,书:14925196};function c9(e,t){const{name:o,type:n,region:i,tier:s}=e,[r,a,c,f]=t.stage,l=[...t.root.userData.lanes||[]],d=(u,m,p,g,v=0,k="street")=>l.push({x:u,y:m,z:p,length:g,yaw:v,kind:k});if(o==="叠霄城"){if(!l.length){d(399.5,6.18,0,250),d(417,6.18,0,250,0,"dock");for(const u of Se)d(478,6.2,u*116,94,zo/2,"dock")}for(const[u,m]of[[112,217],[175,151],[240,85],[313,37]])l.push({radius:u,y:m+.47,length:u*5,kind:"terrace"})}if(e.tier===1&&e.type==="城镇"&&i!=="grass"&&o!=="叠霄城")for(const u of[36,60,84])d(0,a-.05,u,122,zo/2);if(l.length)return l;if(o==="枕霞谷")d(0,72.64,-80,202,zo/2),d(-48,10.06,27,33),d(-62,10.06,27,30);else if(o==="织烟坊")for(const u of Se)d(37*u*.707,5.18,-37*u*.707,382,zo/4);else if(n==="港口")d(0,a-.08,65,135,zo/2,"dock"),d(0,a-.08,50,129,zo/2,"street");else if(o==="玄垣墟")for(const u of Se)d(12*u,void 0,0,85);else if(n==="遗迹"||n==="山水")d(r+Lt(f)*2.26,a,c+A0(f)*2.26,10,f+zo/2);else if(i==="grass"||o==="卧毡谷"){for(const u of Se)d(u*(s===1?20:8),void 0,5,s===1?62:15);s===1&&d(0,void 0,27,70,zo/2)}else if(n==="村落"&&i!=="west")l.push({curve:!0,y:a-.06,length:o==="白栎坳"?46:125,kind:"street"});else if(n==="宗门"&&i!=="west")for(const u of Se)d(2.63*u,a-.06,37,49);else if(n==="城镇"&&s>1)l.push({radius:s===2?21:9,y:a-.05,length:s===2?85:35,kind:"market"});else{for(const u of Se)d(u*3.74,a,49,75);for(const u of[35,60,84])d(0,a-.05,u,122,zo/2)}return l}function l9(e){if(e.name==="叠霄城")return 127;if(e.name==="织烟坊")return 66;const t=e.tier===1;return e.type==="港口"?t?69:36:e.type==="山水"||e.type==="遗迹"?t?18:3:e.region==="grass"?t?42:9:e.type==="城镇"?t?100:26:e.type==="宗门"?t?34:18:e.tier===2?15:8}function f9(e,t,o,n){const i=Math.ceil(n*Ja/45),s=n*Ja/i,r=s+18,a=new Float32Array(i),c=e.stage[1],f=e.pieces||[];for(let l=0;l<i;l++){const d=l*Ja/i,u=A0(d)*n,m=Lt(d)*n;let p=Na(c+90,o(t.x+u,t.z+m)+78);(t.name==="叠霄城"?u<-245:m<-260)&&(p=Na(p,c+(t.name==="叠霄城"||t.name==="折圭山"?550:427)));for(const g of f){const v=g.box;!v||u<v.min.x-r||u>v.max.x+r||m>=v.min.z-r&&m<=v.max.z+r&&(p=Na(p,v.max.y+45))}a[l]=p}for(const l of Se){let d=a[0];for(let u=1;u<=2*i;u++){const m=(2*i+l*u)%i;d=a[m]=Na(a[m],d-s*.58)}}return a}function d9(e,t,o,n){const i=t.name==="叠霄城",s=t.tier===1,r=t.type==="城镇",a=t.type==="港口",c=e.root.userData.stalls||[],f=c9(t,e),l=pp[t.region];let d=t.u*3929+t.v;const u=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,m=[],p={};function g(b,x={}){const P=m.length,w=p[b]??0;p[b]=w+1;const h=n9(t,b,w);u(),m.push({i:P,role:b,seed:h,k:dp(h)/176.5,tint:l[Math.floor(5*u())],phase:u()*Ja,hat:b==="carrier"||b==="porter"||b!=="fly"&&u()<.31,...x})}g("artisan",{k:1}),g("artisan",{k:1});for(const b of c)g("vendor",{stall:b}),o&&u()<.7&&g("customer",{stall:b});let v=l9(t);o||(v=Math.ceil(v*.49));const k=f.map(b=>b.kind==="terrace"?56:b.length),C=k.reduce((b,x)=>b+x,0);let q=0,z=0;for(const[b,x]of f.entries()){z+=k[b];const P=Math.round(z/C*v)-q,w=u();for(let h=0;h<P;h++){const A=x.kind==="dock"&&h%3===0?"porter":x.kind!=="terrace"&&(h+b)%6===1?"carrier":t.name==="九栅关"&&h%8===0?"banner":"walker";g(A,{lane:x,u:(h+w+.23*u())/P,speed:1.14+.28*Lt(b+1)})}q+=P}const T=i?19:s?9:t.type==="宗门"?5:a||r?3:1;for(let b=0;b<(o?T:Math.ceil(T*.56));b++){const x=i?[363,222,135,481,392][b%5]:46+u()*66,P=i?[85,182,283,43,67][b%5]:e.stage[1]+(t.name==="枕霞谷"?121:s?135:71)+u()*28;g("fly",{radius:x,level:P,speed:(b%3?-1:1)*(14+u()*16)/x})}if(s)for(const[b,x,P]of[[578,5,36],[942,6,-51],[1374,9,47]]){const w=f9(e,t,n,b),h=Math.sign(P),y=P/b;for(let A=0;A<x;A++){const S=Ja*(A+t.u%7/7)/x,M=A%2?-1:1,j=o?x===5?3:2:1;for(let $=0;$<j;$++){const V=$===0?0:($===1?M:-M)*13;g("fly",{route:w,speed:y,radius:b+V,level:$*6,phase:S-($?h*19/b:0)})}}}return m}function u9(e,t,o,n,i){const[s,r,a,c]=o.stage,f=n+e.phase;let l,d,u,m;if(e.role==="artisan"){const p=(e.i-.5)*2.04;l=s+p*A0(c)-.72*Lt(c),d=a-p*Lt(c)-.72*A0(c),u=r,m=c}else if(e.stall){const p=e.stall,g=e.role==="customer";l=p.x+(g?2.18*Lt(p.yaw)+.25*A0(p.yaw):0),d=p.z+(g?2.18*A0(p.yaw)-.25*Lt(p.yaw):0),u=p.y,m=p.yaw+(g?zo:0)}else if(e.role==="fly"){const p=e.phase+n*e.speed;if(l=A0(p)*e.radius,d=Lt(p)*e.radius,m=-p+(e.speed<0?zo:0),u=e.level+3.4*Lt(f*.83),e.route){const g=e.route.length,v=(p/Ja-Math.floor(p/Ja))*g+.5,k=Math.floor(v)%g,C=v-Math.floor(v),q=e.route[k]-e.route[(k+g-1)%g],z=e.route[(k+1)%g]-e.route[k],T=q*(1-C)+z*C;u+=e.route[k]+.5*(z*C*C-q*(1-C)**2),e.climb=-up(T*Math.sign(e.speed),e.radius*Ja/g)}u=Na(u,i(t.x+l,t.z+d)+26)}else{const p=e.lane,g=p.length,v=p.kind==="dock"?.71:.86,k=g+zo*v,C=(e.u*2*k+n*e.speed)%(2*k),q=C<k?1:-1,z=C%k,T=Na(0,(z-g)/v),b=(T3(z,g)-g/2+v*Lt(T))*q,x=q*v*A0(T);if(m=(q<0?zo:0)-T,p.radius){const P=zo+b/p.radius;l=(p.radius+x)*A0(P),d=(p.radius+x)*Lt(P),m-=P}else p.curve?(d=b+(t.name==="白栎坳"?42:0),l=12*Lt(d*.043+t.u)+x,m+=Math.atan(.516*A0(d*.043+t.u))):(l=p.x+A0(p.yaw)*x+Lt(p.yaw)*b,d=p.z-Lt(p.yaw)*x+A0(p.yaw)*b,m+=p.yaw);u=p.y}u===void 0?u=i(t.x+l,t.z+d)+.026:e.lane&&e.lane.kind!=="terrace"&&(u=Na(u,i(t.x+l,t.z+d)+.008)),e.x=l,e.y=u,e.z=d,e.angle=m}function hp(e){return/图|抄书|拓碑|临字|画师|纸角/.test(e.life)?"write":/灯|香|钟|铃/.test(e.life)?"lamp":e.name==="沙印门"||e.name==="枕霞谷"?"sweep":/布|伞|染|毡|绣|帆|织|裁|绫|缝|绳幕/.test(e.life)?"weave":"trade"}const gp=e=>e.name==="叠霄城"?xo:pp[e.region][0];function p9(e){const t=r9(e.seed);return{...t,skin:Number.parseInt(t.skin.slice(1),16),hairColor:Number.parseInt(t.hairColor.slice(1),16),iris:Number.parseInt(t.iris.slice(1),16),width:1+.14*t.shoulders+.075*t.waist-(t.base==="female"?.055:0),depth:1+.15*t.build+.05*t.waist,stature:t.height/(176.5*e.k)}}function h9(e,t,o){const n=hp(t);if(n==="sweep")return null;const{box:i,part:s}=e,r=e.pieces.length;return e.group("table",()=>e.at(...o,1,()=>{i(0,.843,0,3.25,.159,1.1,Ue);for(const a of Se)for(const c of Se)i(1.39*a,.419,.4*c,.112,.83,.11,Ue);if(n==="weave")i(0,.983,.54,2.48,.128,.128,gp(t));else if(n==="write"){i(0,.936,0,2.84,.018,.98,16772553);for(let a=0;a<15;a++)i((a-7)*.173,.949,.01,.03,.007,.34+.19*Lt(a*2.4),mo,A0(a)*.27)}else for(let a=0;a<6;a++)s("stone",(a-2.5)*.38,1.055,.29,.18,.154,.149,a%2?zt:5740678)})),e.pieces[r]??null}function g9(e,t,o,n,i=()=>t.stage[1],s=()=>-1/0){const r=new St;r.name=o.life,t.root.add(r);const a=d9(t,o,n,i).filter($=>{var V;return!((V=t.defeated)!=null&&V.has($.seed))}),c=n?21:9,f=n?48:28,l=[];let d=0;const{begin:u,at:m,part:p,segment:g,head:v,finish:k}=Jg(e,r,a.length,c),[C,q,z,T]=t.stage,b=.53*o.u+.47*o.v,x=gp(o),P=hp(o),w={group:r,play:j,count:0,triangles:0,population:a.length,residentSeed:$=>{var V;return(V=a[$])==null?void 0:V.seed},portraitSeed:$=>{var V;return $<d?(V=l[$])==null?void 0:V.seed:void 0},flyers:0,vendors:0,carriers:0},h=(...$)=>p("box",...$),y=(...$)=>p("bead",...$);function A($){if(m(C,q,z,T),P==="sweep"){for(let V=0;V<19;V++)y(1.7*Lt(9*V),.016,.6+.49*Lt(13*V),.067,.018,.123,V%3?xo:zt,V);return}if(P==="weave"){const V=1.17+.16*A0($),D=-.18+.12*Lt($),Q=up(V-.93,.56-D),_=$f(.56-D,V-.93);h(0,V,D,2.87,.064,.068,Ue),h(0,(V+.93)/2,(D+.56)/2,2.52,.027,_,x,0,Q);for(const F of Se)h(F*1.14,(V+.956)/2,(D+.56)/2,.049,.026,_,zt,0,Q)}}function S($,V,D){const{tint:Q,hat:_,air:F}=$,B=$.impact&&($.role!=="fly"||F)?"bystander":$.role,O=$.impact?!F&&!$.closed&&!$.impact.stranded&&!$.pitch&&B!=="fly":!!$.lane,K=B==="fly",Z=B==="artisan",te=B==="vendor",ye=B==="porter",le=V+$.phase,se=le*(O?($.speed??1.56)*5.33:1.67),ze=F?.3*A0($.pitch):O?.292*Lt(se):K?.195:0,we=O?.027*A0(2*se):.009*A0(se),fe=Z&&P==="sweep"?.42*Lt(2.5*le):te?.16*Lt(le):0,N=K?.139:Z?.073:O?.032:0,ne=A0(le*1.47),ie=Z&&P==="weave"?1.17+.16*A0(V*1.33):1.186+.091*ne,ue=Z&&P==="weave"?.54+.12*Lt(V*1.33):.485+.063*Lt(le*1.47);if(m($.x,$.y,$.z,$.angle+fe,$.k,$.impact?$.pitch:$.climb,$.roll),!K&&!F&&!$.pitch&&$.d<100&&p("shade",0,.034,0,1.22,1,1.67,2301483),!D)$.look=null,p("figure",0,we,0,1,1,1,Q,0,N,.041*Lt(se)),_&&$.d<140&&h(0,1.69+we,0,.51,.09,.53,12550463,.48);else{const I=$.look??($.look=p9($)),{width:G,depth:re,stature:oe}=I,pe=.035*Lt(se);p("robe",0,we,0,G,oe,re,Q,pe,N*.69),p("sash",0,we,0,G,oe,re,16777215,pe,N*.69);const H=.27*Lt(le*.73)+(te?.14:0);v(I,_,1.607*oe+we,N+.014,H,Z?.159:.03*ne,se,K);for(const ee of Se){const U=O?Na(0,.123*ee*A0(se)):0;p("shoe",ee*.12,U,ee*ze,1,1,1,16777215,0,-ee*ze*.88);let ae=ee*.3,R=.91+we,ke=.149-ee*ze*.8;F?(ae=ee*.69,R=1.43+.24*Lt($.pitch+ee),ke=.18*A0($.pitch+ee)):Z||te||ye?(ae=ee*(ye?.306:.214),R=ie,ke=ue,Z&&P==="write"&&ee>0&&(ae+=.144*ne),Z&&P==="sweep"&&(ae=.21,R=ee>0?1.29:.942,ke=ee>0?.27:.583)):B==="customer"?(R=1.22+.1*ne,ke=.337):B==="carrier"||B==="banner"?ee>0&&(ae=.32,R=1.38+we,ke=B==="carrier"?-.117:.25):K&&(ae=.39*ee,R=1.15+.06*Lt(se+ee),ke=-.28);const Y=ee*(F?.46:.318),de=F?1.33:1.077+we,me=N+.076-ee*ze*.45;g("sleeve",ee*.166*G,1.316*oe+we,N,Y,de,me,.89,Q),g("sleeve",Y,de,me,ae,R,ke,.79,Q),y(ae,R,ke,.069,.081,.092,I.skin)}}if(K){p("blade",0,-.067,0,1,1,1,16777215,0,zo/2);const I=.53*Lt(le*2.8),G=$.route?T3(5.8,.97+$.d*.01):T3(3,.72+$.d*.006),re=$.route?27+$.d*.016:13.4;p("trail",0,-.12,-1.1-re/2,G,re,G,$.i%3?7005695:16765814,-I*.015,-zo/2),g("box",0,-.061,-1.3,0,-.12,-4.6,.082,11859711),g("box",0,-.12,-4.6,I,-.32,-9,.042,5887210)}else if($.d<134||Z){if(B==="carrier"){h(0,1.38+we,-.116,2.04,.058,.06,Ue,0,0,.035*Lt(se));for(const I of Se){const G=1.38+we+.035*I*Lt(se),re=.098*A0(se)-.12;g("box",I*.88,G,-.116,I*.88,G-.665,re,.028,Ue),y(I*.88,G-.756,re,.242,.239,.227,12684117),y(I*.88,G-.629,re,.2,.129,.181,9149765)}}else if(ye){h(0,ie,ue,.566,.416,.431,12220480);for(const I of Se)h(I*.173,ie,ue,.035,.432,.45,Ue)}else if(B==="banner")h(.32,1.64,.25,.049,3.28,.049,Ue),h(.32,2.68,-.153,.044,1.03,.86,xo,0,.067*Lt(le));else if(te){const I=$.stall.kind;I==="布"||I==="书"?h(0,ie,ue,.38,.077,.32,mu[I]):y(0,ie,ue,.194,.117,.174,mu[I]||zt)}else if(Z)if(P==="sweep"){g("box",.21,1.43,.15,.21,.16,1.18,.052,Ue);for(let I=-3;I<=3;I++)g("box",.21,.24,1.12,.21+I*.039,.027,1.29,.053,12092221)}else if(P==="write")g("box",.239+.144*ne,ie+.14,ue-.03,.16+.144*ne,.944,ue+.052,.022,mo);else if(P==="lamp"){y(0,ie,ue,.22,.2,.197,16746809);for(const I of Se)h(0,ie+.161*I,ue,.25,.057,.22,Ue)}else P==="trade"&&y(0,ie,ue,.209,.141,.161,$.i?zt:6867900,le)}}const M=o9(t,o,w,l,i,s);function j($,V=o){var B,O;const D=V.x-o.x,Q=V.z-o.z,_=V.y??q,F=$+b;l.length=0,w.population=0;for(const K of a)K.defeated&&!K.air||(u9(K,o,t,F,i),M(K,$),!(K.defeated&&!K.air)&&(w.population++,K.d=$f(K.x-D,K.z-Q,K.y-_),K.d<(K.route?1080:K.role==="fly"?850:n?454:387)?l.push(K):K.look=null));for(l.sort((K,Z)=>K.d-Z.d),w.count=l.length,d=0;d<c&&((B=l[d])==null?void 0:B.d)<f;)d++;w.vendors=w.carriers=w.flyers=0,u(),!((O=t.table)!=null&&O.down)&&$f(C-D,z-Q,q-_)<454&&A(F*1.33);for(const[K,Z]of l.entries())Z.role==="fly"&&!Z.air&&w.flyers++,!Z.impact&&Z.role==="vendor"&&w.vendors++,!Z.impact&&(Z.role==="porter"||Z.role==="carrier")&&w.carriers++,S(Z,F,K<d);return w.triangles=k(),w.triangles}return j(0),w}const{sin:sc,cos:ac,PI:Ss}=Math,bi=4673108,kn=9012346;function m9(e,t,o,n,i){const{at:s,box:r,line:a,part:c}=e,{house:f,tree:l}=t,{name:d,region:u,building:m,type:p,tier:g}=o;function v(w,h,y,A=!1){e.group("gate",()=>{s(w,0,h,0,y,()=>{const S=A?yt:xo;for(const M of Se)r(M*6,6,0,1.5,12,1.5,S),r(M*6,1,0,2.42,2,2.42,kn),r(M*6,10,0,2.1,1.02,2.1,zt),a(M*3,11,0,M*6,7,0,.61,S),A||c("cloth",M*8,7,0,2.22,7.4,1.41,xo);r(0,11.6,0,20,.9,2.4,S),r(0,10,0,8,2.75,1.9,mo),r(0,10,1,6,.34,.15,zt),A||c("roof",0,12,0,23,4.1,7.75,mo)})})}function k(w,h,y,A){e.group("flag",()=>{r(w,y/2,h,.27,y,.27,Ue),r(w+1.62,y,h,3.86,.17,.17,Ue),c("cloth",w+1.66,y*.69,h,3.03,y*.61,2,A),c("stone",w,y+.36,h,.49,.83,.48,zt)})}function C(w,h,y){e.group("bell",()=>{s(w,0,h,0,y,()=>{for(const A of Se)r(A*4,5,0,.89,10,.89,Ue);r(0,10,0,10,.91,1.1,Ue),r(0,8,0,.56,3.6,.56,zt),c("taper",0,5,0,2.86,5,2.86,12026678);for(const A of[2.56,3.09,6.6])c("post",0,A,0,3.51-A*.21,.28,3.51-A*.21,zt);c("roof",0,10.4,0,14,3,9,mo)})})}function q(w,h,y){e.group("wheel",()=>{s(w,0,h,.48,y,()=>{for(const A of Se)r(0,3,A*1.57,.47,6,.61,Ue);r(0,5.35,0,.49,.49,4.6,zt);for(const A of Se)c("hoop",0,5.35,A*.86,5,5,4.1,Ue);for(let A=0;A<12;A++){const S=A*Ss/6,M=5*sc(S),j=5*ac(S);a(0,5.35,0,M,5.35+j,0,.28,Ue),r(M,5.35+j,0,.53,1.2,2.3,11103809,0,0,-S)}})})}function z(w,h,y,A,S){for(let M=0;M<y;M++)e.group("walls",()=>{const j=A*(.44+.56*n()),$=(M-(y-1)/2)*h;r($,j/2,w,h+.01,j,5,S),M%3&&r($,j+.32,w,h+.5,.74,5.42,kn),M%2===0&&r($,j*.55,w+2.62,1.24,j*1.11,1.42,kn)})}function T(w,h,y,A,S){const M=w/h;for(let j=0;j<h;j++){const $=(j-(h-1)*.5)*M;e.group("walls",()=>{r($,y/2,0,M,y,A,xo),c("roof",$,y,0,M+3,3.5,A+3,S),r($-M*.5,y/2,0,1.08,y,A+.6,Ue)})}}function b(){if(d==="龟文礁"){for(let w=0;w<17;w++){const h=(w+2)*Ss/10,y=22+n()*9,A=4+21*n();s(y*sc(h),0,y*ac(h),h,1,()=>{e.group("pillar",()=>{c("post",0,A/2,0,3.26,A,3.26,bi);for(let S=0;S<6;S++)s(0,0,0,S*Ss/3,1,()=>{r(0,A/2,3.28,3.97,A,.32,4279123),r(0,A+.03,3.28,3.97,.26,.32,yt)});r(0,A+.02,0,1.56,.09,1.56,1252133)})})}return}if(d==="反照坪"){e.group("foundation",()=>{c("post",0,.24,-14,22,1.1,19,2368299),c("post",0,.81,-14,7,.09,6,6763299)});for(let w=0;w<15;w++)s(0,0,-14,w*Ss/7.5,1,()=>{const h=10+n()*8,y=3+n()*14;e.group("relic",()=>{r(0,.81,11,.24,.08,16,15689009),r(0,y/2,h,1.14,y,1.14,2694173,0,.32);for(let A=0;A<5;A++)r(1.47,1,4+A*2,.95,.31,1.58,12554581,0,.16)})});return}if(d==="砚心潭"){e.group("foundation",()=>{c("post",0,.15,-13,29,.94,19,kn),c("post",0,.63,-13,27,.14,17,1324091);for(let w=-2;w<=2;w++)for(let h=0;h<3;h++)r(w*7,.51,-21+h*8,4.87,.51,2.61,4616305)}),z(-29,4,6,13,yt);for(const w of Se)l(24*w,0,-18,18,4685920);return}if(d==="风字垒"){for(const w of Se)s(19*w,0,0,w*.46,1,()=>z(0,4,7,2.51,kn));z(-19,4,8,3.17,kn),e.group("tower",()=>{r(-21,7,-15,12,14,12,11171142),c("roof",-21,14,-15,16,4,16,mo)});return}if(d==="浮篆阙"){for(let w=0;w<4;w++)s(0,7+w*3,-8*w,0,1,()=>v(0,0,3.5-w*.73,!0));e.group("foundation",()=>c("post",0,.48,-26,6,1,6,mo));return}if(d==="一去台"){v(0,-20,2.67,!0),e.group("foundation",()=>{for(let w=0;w<16;w++)c("stone",w%2?1:-1,.13,5-1.53*w,.63,.24,1,zt)});return}if(d==="玄垣墟"){v(0,-53,3.5,!0);for(const w of Se){s(w*51,0,0,w*Ss/2,1,()=>z(0,8,16,38,bi));for(let h=0;h<5;h++){const y=h*21-39,A=w*(30+5*n());f(A,0,y,-w*Ss/2,.97),s(A-w*8,0,y,-w*Ss/2,1,()=>{e.group("awning",()=>{r(0,4,2,12,.23,7,h%2?12290385:10042926,0,.15);for(const S of Se)r(S*5,1.85,5,.3,3.7,.3,Ue)})})}}return}if(d==="翻云阶"){for(let w=0;w<3;w++){const h=w*10;e.group("stairs",()=>{for(let y=0;y<20;y++)r(0,h/2+y*.25,4-w*18-y*.9,10,h+y*.5+.68,1,yt);s(0,h+10,-13-w*18,0,1,()=>v(0,0,1+w*.52,!0))})}return}if(d==="鲸息丘"){for(let w=0;w<7;w++)for(const h of Se){const y=9-5*w;e.group("rib",()=>{a(h*12,0,y,h*15,13,y,1.48,yt),a(h*15,13,y,h*6,22+sc(w),y,.96,yt)})}return}if(d==="缺轮井"){e.group("well",()=>{c("post",0,.21,-6,11,.8,11,kn),c("post",0,.66,-6,6,.12,6,mo)});for(let w=0;w<9;w++){const h=w*Ss/8,y=5+14*n();e.group("pillar",()=>c("taper",17*ac(h),y/2,-6-17*sc(h),1.67,y,1.67,yt))}return}if(d==="残晷驿"||d==="断晷岩"){if(d==="残晷驿")z(-20,4,9,8,10249013);else for(const w of Se)c("stone",17*w,1,-7,8,17,12,kn,.3*w);e.group("sundial",()=>{c("post",0,.45,-4,12,1.6,12,kn),c("hoop",0,1.55,-4,11,11,6,zt,0,Ss/2),a(0,1,-4,-6,24,-11,1.6,mo)});return}if(d==="惊弦礁"||d==="缚云礁"){if(d==="缚云礁")for(const w of Se)f(w*19,0,9,0,.83);else c("stone",0,0,-24,8,27,8,bi);e.group("chain",()=>{for(const w of Se){r(w*19,10,-5,4.5,20,4.5,bi);for(let h=0;h<10;h++){const y=h*3.8-19,A=S=>6+14*(S/19)**2;a(y,A(y),w*1.7-5,y+3.8,A(y+3.8),w*1.7-5,.3,zt)}}});return}z(-10,3,10,12,u==="fog"?bi:kn),d==="失汐台"?e.group("relic",()=>c("roof",0,2,1,25,7,13,mo,.24,0,.15)):d==="追影台"?e.group("relic",()=>{for(let w=0;w<3;w++)r(0,w*3+1.5,-2,26-6*w,3,16-3*w,11170382)}):v(0,-4,1.23,!0)}function x(){const w=4-g;if(d==="环玺京"){for(const h of Se){s(h*111,0,4,Ss/2,1,()=>T(213,9,16,6,mo)),s(h*66,0,99,0,1,()=>T(94,4,11,7,13207089));for(let y=0;y<6;y++)k(h*13,y*14,18,xo)}v(0,99,2.37)}else if(d==="九栅关")for(let h=0;h<9;h++){const y=(h-4)*27,A=100-h%2*8;v(y,A,1.22),h<8&&e.group("walls",()=>r(y+13.5,6,96,13,12,14,kn)),k(y-8,A+2,21,xo)}else if(d==="量松门"||d==="折圭山")for(let h=0;h<3;h++)v(0,28+h*13,1.55-h*.25);else if(d==="负碑屿")for(const h of Se)for(let y=0;y<10;y++){const A=4+n()*13,S=y*8-23;e.group("tablet",()=>{r(h*12,A*.5,S,4,A,1.72,bi),r(h*12,A,S,4.7,.48,2.2,kn);for(let M=0;M<3;M++)r(h*12+M*.66-.66,A*.65,S+.88,.15,A*.36,.12,zt)})}else if(d==="悬烛宫")for(const h of Se)for(let y=0;y<9;y++){const A=15*h,S=10*y-27,M=19+8*ac(y);e.group("lantern",()=>{r(A,M/2,S,.4,M,.4,Ue);for(let j=0;j<4;j++)c("taper",A,M-j*3,S,1.35,2.3,1.35,15355937)})}else if(d==="白栎坳"){for(let h=0;h<23;h++){const y=.5+h*.24;e.group("walls",()=>r(16*sc(y),.7,-10+16*ac(y),4.2,1.4,.96,kn,y))}e.group("foundation",()=>{for(const h of Se)for(let y=0;y<7;y++)r(81*h,.26,5*y-4,27,.54,4.6,y%2?10854457:13147713)})}else if(/轮|水碓|碾|渠|窑/.test(m))q(-12,18,1.49);else if(/钟|铃|铎/.test(m+d))for(const h of Se)C(12*h,23,1.2);else if(/染|绫|晾|晒|蚕/.test(m))for(let h=0;h<4;h++)k(-14,11*h-2,9,h%2?4350611:14074021);else if(u==="west"){for(const h of Se){for(let y=0;y<5;y++)k(13*h,y*9,11,9843227);s(h*35,0,27*w,0,1,()=>z(0,6,8,6,11961433))}e.group("well",()=>{c("post",0,.78,-3,4,1.62,4,11430199),c("post",0,1.64,-3,3.15,.06,3.15,mo)})}else if(p==="宗门")v(0,21*w,w*.44+.56);else if(p==="城镇")for(const h of Se)for(let y=0;y<3;y++)k(13*h,y*11,12,xo)}function P(){if(d==="倒钟壑")C(0,-14,2);else if(d==="木髓屿"||d==="吞潮眼")q(13,0,2);else if(d==="三痕屿")for(let w=-1;w<=1;w++)e.group("pillar",()=>{for(let h=0;h<6;h++){const y=5-h*.67;c("stone",w*15,h*2,-5,y,2,y,yt,h*w)}});else if(d==="鸣瓮丘")for(let w=0;w<15;w++){const h=26*(n()-.5),y=-5-14*n(),A=1+n()*4;e.group("jar",()=>{c("stone",h,A,y,A,A*1.42,A,11429180),c("post",h,A*2.35,y,A*.49,A*.33,A*.49,Ue)})}else if(d==="墨屏谷"||d==="叠笏岭")z(-8,3,8,23,bi);else if(d==="醒海涡")i(0,13,-4,12,.44);else if(/溪|池|泉|潭/.test(m))for(const w of Se)e.group("well",()=>{c("post",11*w,.37,0,5.6,.87,5.6,yt),c("post",11*w,.84,0,5.28,.08,5.28,3640721)});else l(-8,0,-10,20,7771220)}return{district:x,gate:v,nature:P,ruins:b,pole:k,wheel:q}}const{sin:v9,cos:x9,PI:vu}=Math;function y9(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function a4(){const e=[],t=[],o=[],n=[],i=new ao;function s(c,f,l,d,u=0,m=1){i.setHex(d);for(let p=0;p<=c;p++){const g=p/c,v=e.length/3;e.push(...f(g),...l(g));for(let k=0;k<2;k++)t.push(i.r,i.g,i.b),o.push(g*m,k,u);p&&n.push(v-2,v-1,v,v,v-1,v+1)}}function r(c,f,l,d=12){const u=([m,p])=>g=>[f+m*v9(2*vu*g),p,l+m*x9(2*vu*g)];for(let m=1;m<c.length;m++){const p=c[m];s(d,u(c[m-1]),u(p),p[2],p[3],d)}}function a(){const c=new _t;for(const[f,l]of[["position",e],["color",t],["detail",o]])c.setAttribute(f,new Oe(l,3));return c.setIndex(n),c.computeBoundingSphere(),c}return{strip:s,lathe:r,done:a,mark:()=>n.length}}const{sin:Ir,cos:xu,abs:w9,PI:ic}=Math;function b9(e){const{strip:t,done:o}=a4();for(let i=0;i<4;i++){const s=i*2.4,r=1-.06*i,a=.066+.034*i,c=u=>[xu(s)*(a+.057*u*u)+.078*u*u,r*u,Ir(s)*(a+.09*u*u)],f=(u,m,p)=>[u[0]+m*xu(p),u[1],u[2]+m*Ir(p)],l=u=>m=>f(c(m*.81-.13),u*(.008-.004*m),s+1.4);t(4,l(-1),l(1),12952645);for(let u=0;u<5;u++){const m=s+2.74*u,p=c(.035+u*.107),g=v=>k=>{const C=f(p,k*(.27-.021*u)*(.47+.53*k),m);return C[1]+=(.31+.05*Ir(i+u))*k+.145*Ir(ic*k)-.17*k*k+.023*(1-w9(v))*Ir(ic*k),f(C,v*(.027-.002*u)*(.18+.82*Ir(ic*k))*(1-k**5),m+1.57+.57*k)};t(2,g(-1),g(1),u<2?6648629:9871935)}if(i===3)continue;const d=u=>{const m=c(.68+.32*u);return m[0]+=(.063+.042*i)*u*u,m};for(let u=0;u<2;u++){const m=p=>g=>f(d(g),p*.02*(1-.43*g)*Math.sin(g*ic),s+u*ic/2);t(4,m(-1),m(1),u?14063943:15777641)}}const n=o();return n.deleteAttribute("detail"),n.setAttribute("kind",new E8(new Uint8Array(n.attributes.position.count).fill(1),1)),n}const{PI:Ln,sin:Ha,cos:q3,sqrt:k9}=Math,ko=6895909,Pn=10173989,An=15381086,rc=12367518,Rr=[2246995,3425873,3170147,2504257],cc=16733476,Pf=9699319,lc=16755513,As=2.76,M9={tea:"蒲水茶寮",fish:"苇汊鱼行",silk:"芦花织坊",inn:"候闸客栈",balcony:"望帆楼"};function mp(e){return e.computeVertexNormals(),{geometry:e,material:new jn({vertexColors:!0,side:Je})}}function Lf(e){const t=new Kt,o=new ma;if(typeof document<"u"){const n=document.createElement("canvas");n.width=e.length*144+64,n.height=184;const i=n.getContext("2d");i.fillStyle="#192f32",i.fillRect(0,0,n.width,184),i.strokeStyle="#cf9952";for(const s of[5,14])i.lineWidth=s===5?9:2,i.strokeRect(s,s,n.width-s*2,184-s*2);i.fillStyle="#ffe5a1",i.font="bold 125px KaiTi, STKaiti, serif",i.textAlign="center",i.textBaseline="middle";for(let s=0;s<e.length;s++)i.fillText(e[s],104+s*144,98);o.map=new Y3(n),o.map.colorSpace=B8,o.map.anisotropy=4,o.addEventListener("dispose",()=>o.map.dispose())}return{geometry:t,material:o}}function z9(){const{strip:e,done:t}=a4();for(let o=0;o<12;o++){const n=i=>s=>{const r=.23+.28*Ha(Ln*s)**.61;return[r*q3(i*Ln/6),s-.5,r*Ha(i*Ln/6)]};e(8,n(o),n(o+1),o%2?16774341:16767649)}return{geometry:t(),material:new ma({vertexColors:!0,side:Je})}}function S9(){const{strip:e,done:t}=a4();for(const o of Se){const n=i=>s=>{const r=2*s-1;return[o*(1.36+i*.57)*(1-r**4),-.41+1.7*i+r**4,r*6.8]};for(let i=0;i<5;i++)e(16,n(i/5),n((i+1)/5),[ko,4270885,Pn,3284506,An][i]);e(16,n(1),i=>[0,1.29+(2*i-1)**4,13.6*i-6.8],11300932)}for(let o=0;o<7;o++){const n=(i,s=0)=>r=>[(r-.35)*(7-2.5*i)-i*1.8,3.1+10*i+r*(.45+1.5*i)+s,1.4*Ha(Ln*r)+i*.44+s];e(7,n(o/7),n((o+1)/7),o%2?12792091:14699810),e(7,n(o/7),n(o/7,.09),16758877)}return mp(t())}function A9({b:e,district:t,parts:o,ground:n,lane:i,stall:s,fine:r},a,c){const{part:f,box:l,at:d,group:u,line:m}=e;e.register("marketReeds",()=>mp(b9())),e.register("marketLamp",z9),e.register("redSail",S9),e.register("marketSign",()=>Lf("苇市")),e.register("towerSign",()=>Lf("分水挑灯楼"));const p=y9(5263),g=(h,y,A,S,M,j)=>l(h,y,A,S,M,j,ko),v=(h,y,A,S,M,j)=>f("ashlar",h,y,A,S,M,j,rc);function k(h,y,A,S,M,j=.65){const $=y-j;g(h,y-j*.5,A,.052,j,.052),f("marketLamp",h,$-S*.5,A,S*.85,S,S*.85,M);for(const V of[$,$-S])f("post",h,V,A,S*.29,.115,S*.29,ko);l(h,$-1.22*S,A,.092,S*.44,.092,An)}function C(h,y,A,S){u("reeds",()=>{for(let M=0;M<A;M++){const j=2.4*M,$=p()**.5,V=1.45+1.84*p();(r||M%2===0)&&f("marketReeds",h+q3(j)*$*S,-.22,y+Ha(j)*$*S*1.6,V,V,V,16777215,2*j)}})}function q(h,y,A,S){u("ship",()=>d(h,0,y,A,S,()=>{f("redSail",0,0,0,1,1,1,16777215),g(0,7.8,0,.2,13,.2);for(const M of[-5.7,5.7])m(0,13.6,0,0,2,M,.041,ko);for(const M of Se)g(M*1.19,2.12,-2.6,.14,1.65,.16),f("crate",M*.86,1.74,2.2,.85,.94,.9,12813383);f("roof",0,2.89,-2.6,3.7,1.08,3.4,Rr[1]),k(1,2.91,-1.03,.58,lc,.21)}))}function z(){for(const h of Se){i(h*19.3,As,0,0,209,"dock");for(let y=-6;y<=6;y++){const A=y*17,S=a.find(Q=>Q.side===h&&Q.z===A),M=(S==null?void 0:S.front)==="reeds",j=!S||S.front==="pier"?0:M?2:S.front==="drying"?1.35:.9*S.variant,$=h*(19.8+j/2),V=8.8-j,D=15.8+j;u("dock",()=>{if(l($,As-.25,A,V,.5,17,10118979),r)for(let Q=-8;Q<=8;Q++)l($,As,A+Q,V,.017,.97,Q%3?10449748:12027480);for(let Q=-2;Q<=2;Q++){const _=A+Q*3.4;f("post",h*D,-.38,_,.25,6.9,.25,ko),m(h*(D+.11),.3,_,h*(D+2.66),2.58,_,.26,ko),Q%2===0&&f("post",h*D,As+.38,_,.19,.96,.19,ko)}}),y&&!M&&(y+h)%3!==0&&u("lamp",()=>{const Q=A-6.1;g(h*D,4.75,Q,.17,4.8,.17),m(h*D,6.5,Q,h*(D-2.5),7.05,Q,.15,ko),m(h*D,5.3,Q,h*(D-1.5),6.85,Q,.12,ko),k(h*(D-2.07),6.98,Q,1.04,y<0&&h<0?Pf:cc)})}}}function T(h,y){const A=h==="silk",S=h==="inn"||h==="balcony",M=A?Pn:7549469,j=Rr[Math.floor(y*4)],$="weishi-"+h;e.register($,()=>Lf(M9[h]));const V=A?2512256:h==="fish"?3309948:y>.52?12794915:15907687;t.building("shop",()=>{if(v(0,-.8,0,12.8,1.6,10),f("shop",0,0,0,1,1,1,M),f("roof",0,4,0,15.7,3.1,11.7,j),S){f("gallery",0,5.31,0,.84,1,.84,M),f("eaves",0,9.82,0,.95,.99,.96,j);for(const Q of Se)k(Q*4.5,9.8,4.64,.95,cc);if(h==="balcony"){g(0,5.53,5.6,10.6,.36,2.19),l(0,6.85,6.56,10.6,.14,.15,Pn);for(let Q=-9;Q<=9;Q++)g(Q*.57,6.2,6.56,.12,1.29,.12);for(const Q of Se)m(Q*5.14,6.85,6.56,Q*5.14,6.85,4.55,.16,Pn)}}const D=S?13.31:7.12;g(0,D,0,8.35,.27,.42);for(const Q of Se)m(Q*3.62,D,0,Q*4.49,D+.63,0,.2,An),g(Q*4.7,1.59,7.29,.16,3.18,.16),k(Q*3.83,3.04,7.24,.66,lc,.24);f("awning",0,3.97,4.42,10.2,.89,.64,V),g(0,3.22,7.33,3.88,1.21,.28),f($,0,3.22,7.49,3.72,1.1,1,16777215),g(0,.6,5.93,6.9,1.2,1.19);for(let Q=-3;Q<=3;Q++)A?f("cloth",Q*1.05,1.94,5.55,.92,2.1,.68,[15580015,3233931,13187378,6859684][Q+3&3]):h==="fish"?(f("stone",Q*.87,1.38,6.01,.18,.16,.44,Q%2?7055536:rc,.44),f("cone",Q*.87-.18,1.38,5.62,.15,.21,.1,4821140,.44,Ln/2)):f("jar",Q*.9,1.2,5.98,.35,.6+.18*q3(3*Q),.35,Q%2?rc:6459266)})}function b(h,y){u("dock",()=>{for(let A=0;A<7;A++){const S=As-.23*(A+1);v(h*(15.15-A*.56),S-.32,y,.63,.64,5.8);for(const M of Se)A%3===0&&(f("post",h*(15.2-A*.56),S-2,y+M*2.8,.24,5.45,.24,ko),l(h*(15.2-A*.56),S+.47,y+M*2.8,.5,.15,.5,An))}})}function x({side:h,z:y,front:A,rear:S,variant:M}){const j=-h*Ln/2,$=28+2.1*M,V=n(h*47,y);if(S==="garden")o.tree(h*45,V,y,13+M*7,8951609);else{const D=n(h*52,y)+.26;u("foundation",()=>v(h*47,D-2.54,y,14,5,16)),S==="home"?o.house(h*47,D,y,j,.89,1,Rr[3]):t.hall(h*47,D,y,j,S==="hall"?1:.89,2,Rr[1],ko)}A==="reeds"?(C(13.95*h,y,49,3.23),o.tree(h*25,As,y,10.8+M*5.4,6919512)):A==="pier"?(b(h,y),s(h*25,2.42,y,j,h<0?"鱼":"茶",h<0?12335393:4749705),u("cargo",()=>{for(let D=0;D<3;D++)f("crate",h*16.4,As+.49,y+4+D*1.14,1,1,1,12550723),f("jar",h*16.4,As,y-4-D,.42,.93,.42,D===1?rc:4621700)})):A==="drying"?(s(h*25,2.42,y,j,"布",13996859),u("rack",()=>d(h*24,As,y+5.6,j,1,()=>{for(const D of Se)m(1.4*D,0,1,1.4*D,3.3,-1,.16,ko);for(let D=0;D<21;D++)m(D*.13-1.3,.28,.96,D*.13-1.3,3.15,-.76,.126,D%3?An:13798195)}))):d(h*$,As,y,j,1,()=>T(A,M)),M>.35&&o.tree(h*37,n(h*37,y+6),y+6,9+M*7,M>.85?13329192:5405001)}function P(){const h=y=>3.3+11.5*k9(Math.max(0,1-(y/15.4)**2));u("bridge",()=>{for(let y=0;y<32;y++){const A=15.4*Ha((y/32-.5)*Ln),S=15.4*Ha(((y+1)/32-.5)*Ln),M=h(A),j=h(S),$=Math.max(M,j);m(A,M,0,S,j,0,1.3,y%2?13022101:rc,7.32),v((A+S)/2,(16+$)/2,0,S-A+.02,16-$+.31,6.75);for(const V of Se)m(A,M,V*3.69,S,j,V*3.69,.23,An)}v(0,15.9,0,34,.68,8.24);for(const y of Se){v(15.42*y,1.1,0,3.8,8.2,9.6),v(15.42*y,5.01,0,4.3,.54,9.91),v(15.42*y,9.8,0,2.42,12.1,7.62);for(const A of Se){const S=3.6*A;m(0,17.42,S,17*y,17.42,S,.18,Pn);for(let M=0;M<=8;M++)g(M*2*y,16.8,S,.2,1.45,.2);for(let M=0;M<4;M++){const j=(2.2+4.2*M)*y;g(j,18.36,S,.45,4.5,.45),m(j,19.24,S,j-1.37*y,20.5,S,.24,Pn),k(j,20.4,S+.75*A,1.03,cc)}}}f("roof",0,20.6,0,35.4,4.7,11,Rr[0]),g(0,25.25,0,19,.45,.65);for(const y of Se){f("marketSign",0,18.96,3.95*y,3.8,1.98,1,16777215,y<0?Ln:0),g(0,18.99,3.82*y,3.98,2.14,.21),m(9*y,25.25,0,10.8*y,26.77,0,.39,An),g(0,20.19,3.6*y,31,.5,.39);for(const A of Se)k(10.86*A,13.93,y*3.73,1.42,lc),g(13.9*A,16.02,4.84*y,3.33,.19,.22),f("cloth",13.9*A,12.78,4.84*y,2.39,6.29,1.4,A<0?2320502:10822680)}});for(const y of Se)u("stairs",()=>{const A=n(y*48,0),S=M=>16.24+M*(A-16.24);for(let M=0;M<48;M++){const j=(M+.5)/48;v(y*(17+31*j),S(j)-.4,0,.66,.8,6.7)}for(const M of Se){const j=3.19*M;for(const $ of[-.86,.64,1.41])m(y*17,16.24+$,j,y*48,A+$,j,$<0?.85:.17,$<0?ko:Pn);for(let $=0;$<17;$++){const V=$/16,D=y*(17+31*V);if(g(D,S(V)+.5,j,.23,2.32,.23),$%4===0&&$>0){const Q=n(D,j);g(D,(S(V)+Q)/2,j,.86,S(V)-Q+.12,.86),v(D,Q+.35,j,1.21,1.2,1.21),$<13&&m(D,S(V)-3.2,j,D-3.62*y,S(V)+.39,j,.43,Pn)}}}});i(0,16.24,0,Ln/2,27)}function w(){t.building("tower",()=>d(0,0,-143,0,1,()=>{v(0,1.29,0,20.5,5,19.5),v(0,3.65,0,21,.41,20.2);for(let h=0;h<12;h++)v(0,3.58-h*.226,10.26+h*.49,10.2,.54,.51);f("shop",0,4,0,1.36,1.46,1.6,Pn),g(0,8.96,7.22,9.1,2.33,.38),f("towerSign",0,8.96,7.46,8.76,2.06,1,16777215);for(const h of Se){f("post",7.83*h,2,13.5,.63,9.1,.63,ko);for(const A of[1.6,2.6,3.6])f("post",7.83*h,A,13.5,.65,.2,.65,cc);g(7.83*h,4,11.52,.4,.45,4.5);const y=h<0?21:27;m(4.1*h,y-7,1,14.1*h,y,4,.38,ko),m(4.1*h,y-2,1,13.7*h,y-.26,3.9,.09,An),k(h*13.55,y-.29,3.85,2.68,h<0?Pf:cc,2.2);for(let A=0;A<3;A++)f("crate",h*(6+A*1.24),4.4,7.74,1.18,1.18,1.18,11891772);for(let A=0;A<6;A++){const S=(5.39+.34*A)*h,M=2+.36*Ha(A*4);f("post",S,3.84+M/2,9,.154,M,.154,An);for(const j of[4.42,5.06])f("post",S,j,9,.163,.08,.163,ko)}}for(let h=0;h<3;h++){const y=1.37-h*.194,A=4+h*8.26;if(h){f("gallery",0,A,0,y,1.34,y,Pn);for(let S=0;S<4;S++)d(0,A,0,S*Ln/2,1,()=>{const M=(S%2?5.9:7.54)*y,j=(S%2?7.54:5.9)*y;l(0,.32,j-y*.55,M*2,.65,y*1.24,Pn),l(0,.68,j,M*2,.13,.21,An);for(const $ of[1.08,1.89])g(0,$,j,2*M,.18,.18);for(let $=-9;$<=9;$++)l(M*$/9,1.32,j,.17,1.37,.18,$%3?Pn:An)})}f("eaves",0,A+6,0,y,1.2,y,Rr[0]);for(const S of Se)for(const M of Se)k(S*6.63*y,A+6.21,M*5.18*y,1.26,lc),g(S*5.89*y,A+3.11,M*4.36*y,.52,6.5,.52)}f("cone",0,32.4,0,.6,4.13,.6,An);for(let h=0;h<4;h++)f("post",0,30.86+h*.66,0,.85-h*.16,.2,.85-h*.16,An)}));for(const h of Se){for(let y=0;y<5;y++){const A=h*(7+p()*5),S=-157-10*y;o.tree(A,n(A,S),S,10+p()*10,y%2?9740343:12019228)}for(let y=0;y<9;y++){const A=h*(6.6+y*2.22+.78*Ha(1.43*y+h)),S=-111-y*5.38;f("post",A,.31,S,.65,.17,.65,ko),f("marketLamp",A,.79,S,.77,.86,.77,h<0?Pf:lc)}}}z();for(const h of a)x(h);P(),w(),q(-13.45,118,-.24,1),q(13.35,97,.12,.74),q(-12.48,-81,-.17,.68),q(24,-135,.61,.73);for(const h of Se){for(let y=0;y<4;y++)C(h*(17+y*4),117+y*4.17,45,3);C(h*14.3,-113,45,3)}return[-26,2.84,0,Ln/2]}const n1=["tea","fish","silk","inn","balcony","drying","pier","reeds","home","garden","loft","hall"],Gi=[1,1,1,2,2,1,0,0,1,0,2,2],w1=e=>1<<e,Qr=w1(6)|w1(7),T9=255,q9=3840,vp=[],xp=[],C3=Array.from({length:48},()=>[]),Kc=new Uint16Array(48),Cc=new Uint8Array(1<<n1.length);for(let e=1;e<Cc.length;e++)Cc[e]=1+Cc[e&e-1];function i4(e){const t=new Uint16Array(n1.length),o=new Uint16Array(n1.length);for(let n=0;n<n1.length;n++)for(let i=0;i<n1.length;i++)e(n,i)&&(t[n]|=w1(i),o[i]|=w1(n));return(n,i)=>{C3[n].push([i,t]),C3[i].push([n,o])}}const yu=i4((e,t)=>e!==t&&!(Gi[e]===Gi[t]&&Gi[e]!==1)),C9=i4((e,t)=>e!==t&&(Gi[e]<2||Gi[t]<2)),j9=i4((e,t)=>e===6?t===10||t===11:e===7?t===8||t===10:e===5?t===8||t===9:Gi[e]<2||Gi[t]<2);for(const e of[0,12])for(const t of[e,e+6]){for(let o=t;o<t+6;o++)Kc[o]=T9,Kc[o+24]=q9,j9(o,o+24),e===0&&C9(o,o+12),o>t&&(yu(o-1,o),yu(o+23,o+24));for(const o of[t,t+3])vp.push([o,o+1,o+2]);for(let o=t;o<t+3;o++)xp.push([o,o+1,o+2,o+3])}const $9=[...vp,...xp];Kc[11]=w1(6);Kc[12]=w1(6);function P9(e){let t;do{t=!1;for(let o=0;o<e.length;o++)for(const[n,i]of C3[o]){let s=0;for(let r=e[o];r;r&=r-1)s|=i[31-Math.clz32(r&-r)];if(!(s&e[n]))return!1;(s&e[n])!==e[n]&&(e[n]&=s,t=!0)}for(const o of $9){let n=0,i=0;for(const s of o)e[s]&~Qr||n++,e[s]&Qr&&i++;if(!i||n>1&&o.length===3)return!1;for(const s of o)if(!(!(e[s]&Qr)||!(e[s]&~Qr))){if(n&&o.length===3)e[s]&=~Qr;else if(i===1)e[s]&=Qr;else continue;t=!0}}}while(t);return!0}const L9=235185;function V9(e=L9){return D9(e,Kc.slice())}function D9(e,t,o){let n=e>>>0;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function s(c,f=-1){if(!P9(c))return;let l=-1,d=1/0;for(let u=0;u<c.length;u++){const m=Cc[c[u]];if(m<2)continue;const p=m+i();p<d&&(d=p,l=u)}if(l<0)return c;for(let u=c[l];u;){let m=u;for(let v=Math.floor(i()*Cc[u]);v;v--)m&=m-1;const p=c.slice();p[l]=m&-m,u&=~p[l];const g=s(p,l);if(g)return g}}const r=s(t);if(!r)throw new Error("苇市街坊无法连接");const a=c=>n1[31-Math.clz32(r[c])];return Array.from({length:24},(c,f)=>({side:f<12?-1:1,z:(f%12-(f%12<6?6:5))*17,front:a(f),rear:a(f+24),variant:i()}))}const{PI:xt,sin:L0,cos:z0,hypot:yp,max:I9,abs:ki}=Math,Mi=2*xt,Yr=2451354,Vf=11233076,fc=[xo,Yr,15572523,14144954,3704449];function R9(e,t,o,n){const i=new St;i.position.set(t.x,0,t.z),i.name=t.name;let s=t.u*9109+t.v;const r=()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296,a=e.batch(i),{part:c,box:f,line:l,at:d}=a,u=P5(a,t,r,n),m=Kg(a,t),{house:p,tree:g,tent:v,adobe:k,bridge:C,ship:q,count:z}=u,T=m9(a,u,t,r,V),b=(I,G)=>I9(.5,o(t.x+I,t.z+G)),x=b(0,0),{name:P,type:w,region:h,tier:y}=t;let A=[0,x+.14,10,0];const S=["茶","药","布","器","鱼","书","粮"];i.userData.stalls=[],i.userData.lanes=[];function M(I,G,re,oe,pe,H){u.stall(I,G,re,oe,pe,H),i.userData.stalls.push({x:I,y:G,z:re,yaw:oe,kind:pe,piece:a.pieces.at(-1)})}function j(I,G,re,oe,pe,H="street"){i.userData.lanes.push({x:I,y:G,z:re,yaw:oe,length:pe,kind:H})}const $=I=>a.group("foundation",I);function V(I,G,re,oe,pe=0){a.group("ring",()=>{d(I,G,re,pe,oe,()=>{c("hoop",0,0,0,1,1,1.6,Vf),c("hoop",0,0,0,.909,.909,.64,zt),c("hoop",0,0,0,.55,.55,.64,Vf,.88,.56),c("hoop",0,0,0,.51,.51,.55,zt,.35,1.12),c("stone",0,0,0,.126,.126,.126,zt);for(let H=0;H<32;H++){const ee=Mi*H/32;f(L0(ee),z0(ee),0,.064,H%4?.11:.27,.2,zt,0,0,-ee)}})})}function D([I,G,re],[oe,pe,H],ee){a.group("stairs",()=>{const U=yp(oe-I,H-re),ae=pe-G,R=Math.ceil(U*.93);d(I,G,re,Math.atan2(oe-I,H-re),1,()=>{for(let ke=0;ke<R;ke++){const Y=(ke+.5)/R;if(f(0,ae*Y-1,U*Y,ee,2,U/R+.04,ke%2?13682870:12497824),ke%5===0){for(const de of Se)f(de*ee*.5,ae*Y+.7,U*Y,.52,2.78,.53,yt);f(0,ae*Y-3.8,U*Y,ee-1,5.87,U/R*5.2,9340539)}}for(const ke of Se){const Y=ke*ee*.5;l(Y,1.52,0,Y,ae+1.52,U,.45,Ue),l(Y,-.46,0,Y,ae-.46,U,.86,yt)}})})}function Q(I,G,re,oe){a.group("cargo",()=>{d(I,G,re,.25*L0(I+re),oe,()=>{const pe=Math.floor(ki(83*L0(8.7*I+4.3*re)))%4,H=[11498052,8802866,12355411,8411708];c("crate",0,0,0,1.62,.96,1.29,H[pe]),pe<2?(c("crate",-.09,.96,0,1.16,.73,.94,H[pe+1],.14),c("crate",1.51,0,0,1.17,.86,1.26,H[3])):(c("jar",1.49,0,0,.52,1.13,.52,pe===2?4881281:9323825),c("jar",1.09,0,.81,.32,.67,.32,13546629)),pe%2&&c("crate",0,0,1.42,1.54,.71,1.17,H[0],.09),pe===2&&c("jar",0,.96,.05,.36,.61,.36,9413003)})})}function _(){A=[409,6.48,35,xt/2],a.group("ring",()=>{V(0,374,0,65,xt/2);for(const I of Se)l(0,306,I*35,0,362,I*61,4,Vf)}),$(()=>c("post",0,300,0,48,12,48,yt)),p(0,306,0,xt/2,3.85,2);for(const I of Se){p(0,300,I*34,xt/2,1.6,3);for(let G=0;G<6;G++){const re=I*(57+G*6),oe=54-G*3,pe=b(oe,re);g(oe,pe,re,12+6*L0(G),4153942)}}for(const[I,G,re]of[[98,217,22],[161,151,34],[226,85,54],[299,37,69]])for(let oe=0;oe<re;oe++){const pe=Mi*oe/re;if(I===161&&z0(pe)>.895||I===299&&z0(pe)>.945||I===226&&z0(pe)>.94)continue;const H=oe%7===0?1.52:1.02+r()*.42;d(z0(pe)*I,G,L0(pe)*I,xt/2-pe,1,()=>{const ee=Mi*I/re*1.09;$(()=>{c("ashlar",0,-9.7,2,ee,20,32,10064261),c("ashlar",0,-.22,2,ee,1.37,33,yt)}),a.group("rail",()=>{f(0,1.67,17.7,ee,.42,.52,Ue),f(0,-4,18,ee,.7,.6,14010291);for(const U of Se)f(U*9,-6,18.2,1.65,16,1.5,12301731),f(U*9,2.21,18.2,2,.56,1.8,yt)}),oe%7===0?p(0,.49,2,0,H,4):m.hall(0,.49,2,0,H,oe%3===0?2:1,oe%4?3491927:3367777),oe%2===0&&g(9,.7,6,9+r()*6,4748116)})}d(155,0,0,xt/2,2,()=>C(78,75.5,!1,18));for(const I of Se){a.group("tower",()=>{p(155,151,83*I,xt/2,2.25,3),c("taper",155,110,83*I,19,82,19,11380630)});for(let G=0;G<7;G++){const re=207+G*15,oe=I*(67-7*G),pe=90-G*8.8;a.group("tower",()=>{c("taper",re,pe-20,oe,12,40,12,10392969),p(re,pe,oe,xt/2,1.06,G%3===0?3:1)})}D([307,37,I*10],[232,85,I*43],8),D([232,85,I*43],[167,151,I*63],8),D([167,151,I*63],[110,217,I*32],8),D([110,217,I*32],[49,303,I*4],8);for(const[G,re,oe]of[[308,37,10],[232,85,43],[167,151,63],[110,217,32]])$(()=>{c("taper",G,re-15,oe*I,10.5,30,10.5,12168601),c("post",G,re-.35,oe*I,9,.78,9,yt)})}D([354,6,0],[309,37,0],17),d(318,37,0,xt/2,1,()=>T.gate(0,0,1.8)),d(386,6,0,xt/2,1,()=>{$(()=>c("ashlar",0,-4,0,278,8.32,78,yt));for(let I=-6;I<=6;I++){if(I===0)continue;p(I*20,.18,-24,0,1.16,2,void 0,I===-1?"宝":"");const G=S[(I+6)%7];p(I*20,.18,0,0,1.08,I%4?1:2,void 0,G),I%2&&a.group("flag",()=>{f(I*20,4.15,34,.24,8,.24,Ue),c("cloth",I*20+1.36,6.25,34,2.7,3.9,.62,xo)}),I!==-2&&Q(I*20,.16,26+2*L0(I),1.05);const re=I*20+9;a.group("planter",()=>{c("jar",re,.16,10,.58,.89,.58,I%2?6849137:4419965);for(let oe=0;oe<5;oe++){const pe=oe*2.4;l(re,.99,10,re+.47*L0(pe),1.51+.25*z0(pe),10+.47*z0(pe),.057,5591346),c("crown",re+.51*L0(pe),1.56+.25*z0(pe),10+.51*z0(pe),1.11,.9,1,oe%2?8957764:4617535,pe,.21),n&&c("stone",re+.52*L0(pe),1.65+.25*z0(pe),10+.52*z0(pe),.106,.118,.102,16752172)}});for(let oe=0;oe<3;oe++)a.group("bollard",()=>f(I*20+oe*4-4,-3.54,39.3,.7,8,.71,Ue))}for(const I of Se)$(()=>f(116*I,-4,102,12,8.4,144,yt)),p(116*I,.2,167,0,1,3)});for(let I=-6;I<=6;I++)I!==0&&M(395.9,6.16,-20*I,xt/2,S[(I+6)%7],fc[(I+6)%5]);j(401,6.16,0,0,246,"market"),j(374,6.16,0,0,253);for(const I of Se)j(481,6.2,116*I,xt/2,92,"dock");for(const I of Se){D([440,.65,56*I],[424,6.32,56*I],17);for(let G=0;G<3;G++)Q(416,6.16,(73+G*16)*I,.91)}for(let I=0;I<7;I++)q(449+r()*94,(I-3)*28,xt/2+r(),1+r(),I%3?xo:yt)}function F(){A=[-54,10.2,38,0],d(0,0,-80,0,1.8,()=>C(178,40.35,!0,13));for(const I of Se){p(I*162,72,-80,0,2.5,2),$(()=>c("taper",I*149,41,-80,20,63,21,6449248));for(let G=0;G<5;G++){const re=I*(132+G*8),oe=-82+7*z0(G);c("stone",re,32,oe,13,34+7*L0(G),15,5791839,G)}p(59*I,10,-22,0,I<0?3.35:1.58,I<0?2:1),p(78*I,10,66,-I*.52,1.47),D([I*96,10,15],[I*131,45,-30],5),D([I*131,45,-30],[I*148,72,-75],5),$(()=>c("taper",I*131,26,-30,8,38,8,9341311)),p(I*131,45,-30,0,.75);for(let G=0;G<76;G++){const re=I*(29+r()*82),oe=r()*279-135;ki(re-I*59)<26&&ki(oe+22)<35||ki(re+56)<13&&oe>8&&oe<50||g(re,b(re,oe),oe,6+r()*17,[12859935,9517860,15304485,10235675,4609591][G%5])}}a.group("stairs",()=>{for(let I=0;I<22;I++)f(-58,10.05+I*.102,34-I*1.6,9,.42,1.68,yt)})}function B(){d(0,0,0,xt*.25,1,()=>{C(82,12,!0,5);for(const I of Se){$(()=>c("ashlar",I*57,3.5,0,49,3.3,414,yt)),a.group("stairs",()=>{for(let G=0;G<26;G++)f(I*(41+G*.77),11.8-.264*G,0,.85,.67,6.75,yt)});for(let G=-8;G<=8;G++)a.group("rail",()=>{f(I*32.65,5.36,G*25,1.35,.58,25,yt),f(I*32.65,6.54,G*25,.22,.21,25,Ue);for(let re=0;re<5;re++)f(I*32.65,5.86,G*25+re*5-10,.38,1.79,.41,Ue)}),g(I*93,5,G*25+6,12+r()*9,5667411);for(let G=0;G<16;G++){const re=(G-7.5)*25;G%4!==1&&p(I*71,5.17,re,-I*xt/2,1.39,G%3?2:1,void 0,"布"),!(ki(re)<20)&&a.group("dryer",()=>d(45*I,5.15,re,-I*xt/2,1,()=>{for(const oe of Se)f(oe*10,5,0,.4,10,.4,Ue);f(0,9.69,0,22,.32,.3,Ue);for(let oe=-2;oe<=2;oe++)c("cloth",oe*3.92,5.7,.15,3.27,7.7,2.5,oe%2?Yr:2442361),f(oe*3.92,2.34,.82,3.1,.19,.12,yt)}))}}});for(const I of Se){for(const G of[-112.5,-37.5,87.5]){const re=I*57;M((re+G)*Math.SQRT1_2,5.15,(G-re)*Math.SQRT1_2,xt/4-I*xt/2,"布",Yr)}for(const G of[-104,104]){const re=I*37;j((re+G)*Math.SQRT1_2,5.15,(G-re)*Math.SQRT1_2,xt/4,176)}}A=[52,5.39,-28,xt*.25]}function O(){A=[10,x+.25,61,0];const I=P==="望曙港",G=P==="归帆港",re=P==="百碾埠",oe=P==="续篙渡"||P==="披萝岛",pe=P==="换桅津"||P==="归缆湾",H=I?7:oe?3:re?6:pe?4:5,ee=oe||pe?Ue:yt,U=oe?4:pe?9:6;$(()=>c(ee===yt?"ashlar":"box",0,x-3,59,195,6.3,22,ee));for(const R of[-63,-36,47])M(R,x+.15,50,0,re?"粮":R<0?"鱼":"茶",R<0?xo:Yr);j(-39,x+.15,63,xt/2,61,"dock"),j(47,x+.15,63,xt/2,47,"dock");for(let R=0;R<H;R++){const ke=R/(H-1)*2-1,Y=ke*(I?64:oe?43:77),de=(oe?21:34)+r()*32+R%2*21;if(d(Y,x,69,I?ke*.35:(r()-.5)*.21,1,()=>{a.group("dock",()=>{f(0,-.2,de*.5,U,.7,de,ee);for(let me=3;me<de;me+=8)for(const Ke of Se)f(Ke*(U*.5-.34),-x/2-1,me,.61,x+5,.61,Ue);if(pe){for(const me of Se)f(me*4,9,13,.86,18,.89,Ue);f(0,18,13,26,1,1,Ue),c("post",8,11.5,13,.86,19,.86,11431220,0,xt/2);for(const me of Se)f(8,15,13+me*6,.14,7,.14,Ue)}}),oe&&a.group("ship",()=>{c("stone",6,-x+.39,de-7,2.3,1.32,8,Ue),f(6,-x+1.14,de-7,3.55,.43,12,12949603),c("roof",6,-x+2.8,de-9,4.3,1.16,4.67,11829049);for(const me of Se)f(6+me*1.46,-x+2,de-9,.17,1.69,.17,Ue)})}),!oe){const me=G?15590855:P==="绛帆埠"?xo:R%2?10369318:yt;q(Y+9+(I?ke*15:0),103+de*.46,r()*.4,.84+r()*.59,me)}R%2&&Q(Y,x+.16,54,1+r()*.51)}const ae=oe?5:pe?7:10;for(let R=0;R<ae;R++){const ke=(R%5-2)*32+r()*7-4,Y=(R<5?26:-8)+r()*8;re&&R<5?(a.group("granary",()=>{c("post",ke,x+6,Y,7,12,7,yt),c("cone",ke,x+14,Y,8,4,8,Ue)}),R%2&&d(ke+13,x,Y,0,1,()=>T.wheel(0,0,.94))):p(ke,x,Y,(r()-.5)*.74,1+r()*.63,oe?1:1+Math.floor(r()*3)),(P==="绛帆埠"||P==="雁梢岛")&&d(ke,x,Y+10,0,1,()=>T.pole(-8,0,14+r()*14,P==="绛帆埠"?xo:Yr)),oe&&g(ke-11,x,Y-6,19+7*r())}for(const R of Se){if(!I&&!(P==="凛灯洲"&&R<0||P==="霜鳍港"&&R>0))continue;const ke=I?48:28;a.group("tower",()=>{c("taper",81*R,x+ke*.5,74,12,ke,12,I&&R<0?xo:yt);for(let Y=1;Y<4;Y++)c("post",81*R,x+ke*Y*.25,74,13-Y,.94,13-Y,7497044);p(81*R,x+ke,74,0,1.47,2),c("stone",81*R,x+ke+21.6,74,2.23,3.28,2.23,zt),c("post",81*R,x+ke+23.8,74,2.48,.7,2.48,Ue),c("cone",81*R,x+ke+26.8,74,2.4,5.5,2.4,zt)})}pe?d(0,x,-42,0,1,()=>T.gate(0,0,2.64)):oe||p(I?0:r()*92-46,x,-44,.22,2.3,y===1?5:2),(G||I)&&d(0,x,47,0,1,()=>T.gate(0,0,1.86))}function K(){const I=P==="千绳庭",G=I?62:35,re=I?76:22;if(!I&&P!=="听穹帐"){const oe=P==="白酪滩"||P==="卧毡谷";for(let pe=0;pe<9;pe++){const H=(pe+1)*Mi/10,ee=oe?(pe-4)*15:L0(H)*(29+13*r()),U=oe?-16+17*r():z0(H)*(22+15*r());v(ee,x,U,oe?-.35:H+xt,.96+r()*.46,pe%4?15655625:11634522),(P==="鸣鬃集"||P==="白酪滩")&&d(ee,x,U,0,1,()=>T.pole(8,0,10,xo))}for(let pe=0;pe<17;pe++){const H=pe*4-32;a.group("rail",()=>{f(H,x+1,oe?17:-43,.31,2,.31,Ue);for(const ee of[.62,1.45])f(H,x+ee,oe?17:-43,4.1,.14,.14,Ue)})}return}for(let oe=0;oe<(I?2:1);oe++){const pe=I?20:10;for(let H=1;H<pe;H++){const ee=H*Mi/pe,U=L0(ee)*(G+oe*27),ae=z0(ee)*(G+oe*27);v(U,b(U,ae),ae,ee+xt,1+r()*.57,H%5?15721933:Yr)}}a.group("rigging",()=>{f(0,x+re/2,0,1.2,re,1.2,Ue);const oe=I?20:10;for(let pe=1;pe<oe;pe++){const H=pe*Mi/oe,ee=L0(H)*G,U=z0(H)*G;for(let ae=0;ae<10;ae++){const R=ae/10,ke=R+.1,Y=de=>x+6+(re-9)*(1-de)**1.62;l(ee*R,Y(R),U*R,ee*ke,Y(ke),U*ke,.24,Ue),c("cloth",ee*R,Y(R)-2,U*R,2.36,3.96,1,fc[(pe+ae)%5],H+.73)}}}),P==="听穹帐"&&V(0,x+21,0,13)}function Z(){const I=y===2?15:8,G=H=>12*L0(H*.043+t.u),re=P==="白栎坳"||/田|仓|粮|果/.test(t.building),oe=/桑|竹|树屋/.test(t.building),pe=h==="inner"?4750148:8492610;d(0,x,0,0,1,T.district),$(()=>{for(let H=0;H<24;H++){const ee=H*6-72,U=G(ee);f(U,x-.34,ee,5,.8,6.66,12888441,Math.atan2(G(ee+3)-G(ee-3),6))}});for(let H=0;H<I;H++){const ee=(Math.floor(H/2)-(I-2)*.25)*16+r()*5,U=H%2?1:-1,ae=G(ee)+U*(19+r()*12),R=-U*xt/2+(r()-.5)*1.39,ke=.74+r()*.4,Y=oe?3.69:0;a.group("house",()=>{p(ae,x+Y,ee,R,ke,oe&&H%4===1?2:1),oe&&d(ae,x,ee,R,ke,()=>{for(const de of Se)for(const me of Se)f(5*de,2,3.6*me,.5,4,.5,Ue)})}),oe||$(()=>f((ae+G(ee))/2,x-.28,ee,ki(ae-G(ee)),.65,2.7,11901033)),H%3===0&&Q(ae-U*9,x,ee+5,.68),g(ae+11*U,x,ee+6,11+r()*13,pe)}for(const H of Se){re&&$(()=>{for(let ee=0;ee<15;ee++){const U=5*ee-32;f(60*H,x+.1,U,25,.27,4.75,ee%2?11901505:12692558,.05*H)}});for(let ee=0;ee<(oe?24:9);ee++)g(H*(44+r()*33),x,r()*110-55,12+r()*14,pe)}if(P==="白栎坳")g(0,x,-10,42,10467160);else if(re)for(let H=0;H<4;H++){const ee=-28+18*H;a.group("granary",()=>{c("post",ee,x+5,-75,6,10,6,13938019),c("cone",ee,x+12,-75,7,4,7,Ue)})}}function te(){const I=4-y,G=/双|两壁|两岸|书楼/.test(t.building),re=h==="fog"||P==="沙印门",oe=re?4:11*I,pe=17*I+14;d(0,x,0,0,1,T.district);const ee=P==="折圭山"||P==="量松门"||re||G?0:r()*21-10,U=-pe,ae=1.29+I*.78;$(()=>{c("ashlar",ee,x+oe/2,U,18*ae,oe,14*ae,10263694),c("ashlar",ee,x+oe,U,19*ae,1.17,15*ae,yt)}),p(ee,x+oe+.5,U,0,ae,re?1:1+I),D([0,x,.25],[ee,x+oe+.7,U+6*ae],9),$(()=>f(0,x-.3,32,8,.74,65,yt));for(const R of Se){const ke=G?5:re?1:2+(R===1?1:0),Y=R*(pe+1),de=G?1:r()*18-14,me=G?oe*.64:oe*.34;$(()=>{c("taper",Y,x+me/2,de,19,me,19,7631975),c("post",Y,x+me,de,17,.9,17,yt)}),p(Y,x+me+.41,de,-R*.27,1.72,ke),D([R*12,x,25],[Y-R*9,x+me,de+7],5),G&&R>0&&d(0,0,de,0,1,()=>C(pe*2,x+me+.1,!0,me*.55));for(let Ke=0;Ke<I+1;Ke++){const ut=35+Ke*19,at=R*(31+4*I+r()*6);p(at,x,ut,-R*xt/2+.22*r(),1.03,1+Ke%2),g(at-11*R,x,ut+2,12+7*r(),h==="fog"?5859425:5270863)}for(let Ke=0;Ke<18;Ke++){const ut=R*(pe+22+12*r()),at=-72+135*r();g(ut,b(ut,at),at,7+17*r(),4218441)}}}function ye(){const I=4-y,G=I===1,re=G?8:15,oe=t.u%2===0?.82:-.57,pe=13+12*I;d(0,x,0,0,1,T.district);for(let H=0;H<re;H++){const U=((H+.5)/re-.5)*4.36+oe,ae=(pe+r()*5)*L0(U),R=-(pe+r()*6)*z0(U),ke=G?.74:.89+r()*.29,Y=S[(H+t.v)%7];p(ae,x,R,-U,ke,1+Math.floor(r()*(G?1.76:3)),void 0,Y),H%4===0&&g(ae+12*L0(U),x,R-12*z0(U),12+7*r());const de=6.6*ke+2.44,me=ae-L0(U)*de,Ke=R+z0(U)*de;M(me,x+.09,Ke,-U,Y,fc[(H+t.v)%5]),H%3===1&&j(me-4*L0(U),x+.09,Ke+4*z0(U),xt/2-U,9,"market")}if($(()=>c("post",0,x-.16,0,pe-8,.49,pe-8,12294768)),G||d(-10,x,27,-.31,1,()=>T.gate(0,0,1.32)),P==="叠瓷市"||P==="陶鲤镇")for(let H=0;H<4;H++)a.group("kiln",()=>c("taper",-25+8*H,x+9+H,-59,4,18+2*H,4,9066818))}function le(){const I=4-y,G=h==="west",re=P==="环玺京",oe=G?13735769:yt;d(0,x,0,0,1,T.district),$(()=>c("ashlar",0,x-.31,11,re?18:11,.85,69*I,oe));for(const pe of Se)j(pe*3,x+.165,37,0,31*I-11);if($(()=>{for(let pe=-I;pe<=I;pe++)c("ashlar",0,x-.24,pe*24+12,62*I+17,.66,4.8,oe)}),re){const pe=[14079176,14276296,13815228,14407885];$(()=>{for(let H=0;H<52;H++){const ee=-34+H*3;if(c("ashlar",0,x+.12,ee,13,.09,2.995,pe[H%4]),H%3===0){c("ashlar",0,x+.147,ee,1.88,.047,1.88,7046272,xt/4),f(0,x+.164,ee,1.67,.022,1.67,12555859,xt/4),c("ashlar",0,x+.17,ee,1.57,.023,1.57,5401449,xt/4);for(let U=0;U<8;U++){const ae=U*xt/4;f(.468*L0(ae),x+.184,ee+.468*z0(ae),.176,.012,.42,14072440,ae+.22)}c("post",0,x+.178,ee,.189,.026,.189,15258267)}}for(const H of Se){c("ashlar",H*6.88,x+.12,42.5,.76,.09,156,6387314);for(const ee of[6.56,7.17])f(H*ee,x+.155,42.5,.067,.027,156,13741678);for(let ee=0;ee<52;ee++)f(H*6.88,x+.153,-34+ee*3,.25,.035,.25,14601119,xt/4)}}),A=[0,x+.2,10,0]}if(I===3){const pe=re?[-8,7,21,49,76]:G?[4.5,13.5,22.5,44,53,69]:P==="沉钟岛"?[-7,6,44,53,69,78]:[-7,5,17,27,44,53,69,78];for(const H of Se)for(const[ee,U]of pe.entries()){const ae=S[(ee+t.u+H)%S.length],R=fc[(ee+t.v+H)%fc.length];$(()=>c("ashlar",11.4*H,x-.16,U,5.36,.56,8.41,oe)),M(11.4*H,x+.12,U,-H*xt/2,ae,R)}}for(const pe of Se)for(let H=0;H<I;H++)for(let ee=-I;ee<=I;ee++){const U=pe*(31+30*H+r()*4),ae=ee*24+r()*6,R=b(U,ae),ke=-pe*xt/2+.18*(r()-.5),Y=.9+r()*.51;G?k(U,R,ae,ke,Y,1+Math.floor(r()*2)):p(U,R,ae,ke,Y,w==="宗门"&&ee===0?4:1+Math.floor(r()*2),void 0,H===0&&ee===1&&pe>0?"宝":H===0&&ee>0?S[(ee+t.u)%7]:""),!G&&ee%2===0&&g(U-10*pe,R,ae+9,6+9*r())}if(G)k(0,x,-34,0,P==="驮日城"?3.2:1.28,P==="驮日城"?5:3),P==="驮日城"&&a.group("ring",()=>{V(0,x+100,-34,17),c("post",0,x+100,-34,14,1,14,zt,0,xt/2)});else if(p(0,x,-15*I,0,I*1.16,w==="村落"?1:I,re?13867062:void 0),re||w==="宗门")for(const pe of Se)p(pe*14*I,x,34*I,0,I*.74,4,re?13207089:void 0)}function se(){if(w==="遗迹"){d(0,x,0,0,1,T.ruins);return}const I=P==="吞潮眼"||P==="醒海涡",G=I?50:13*(4-y),re=7;for(let oe=1;oe<re;oe++){const pe=oe*Mi/re,H=G*L0(pe),ee=G*z0(pe),U=b(H,ee),ae=1+r();I||h!=="west"&&h!=="fog"&&g(H+3,U,ee,7*ae)}if(I)A=[50,6.33,10,0],$(()=>f(50,5,10,16,2.5,12,yt)),d(-50,6,10,0,1,T.nature);else{for(let oe=0;oe<27;oe++){const pe=t.u+oe*2.39,H=L0(pe)*(G+20+r()*21),ee=z0(pe)*(G+19+r()*10)-14;if(ee>3&&ki(H)<27)continue;const U=2+r()*8;c("stone",H,x,ee,U,1.66*U,U,h==="west"?12090961:7238501,pe),h!=="west"&&h!=="fog"&&g(H+4,x,ee+8,10+r()*15,4745279)}d(0,x,0,0,1,T.nature),/倒钟壑|三痕屿|鸣瓮丘|墨屏谷|叠笏岭/.test(P)||p(0,x,-6,0,1.26)}}t.lots?A=A9({b:a,district:m,parts:u,ground:b,lane:j,stall:M,fine:n},t.lots):P==="叠霄城"?_():P==="枕霞谷"?F():P==="织烟坊"?B():w==="港口"?O():w==="山水"||w==="遗迹"?se():h==="grass"||P==="卧毡谷"?K():w==="村落"&&h!=="west"?Z():w==="宗门"&&h!=="west"?te():w==="城镇"&&y>1?ye():le();const[ze,we,fe,N]=A;a.group("foundation",()=>d(ze,we,fe,N,1,()=>f(0,-.45,0,14,.87,7,yt)));const ne=h9(a,t,A),ie=r8(t);if(ie){const I={p:t,y:x,b:a,parts:u,ground:b,random:r,fine:n,stall:M,lane:j,stairs:D,mark:T,cargo:Q,ring:V,foundation:$,...m};ie.expand(I),Ug(I)}const ue=a.flush();return{root:i,buildings:z()+m.count(),triangles:ue,stage:A,quality:n,pieces:a.pieces,table:ne}}function Q9(e,t,o,n=t){var q;const i=lp((q=e.userData.weather)==null?void 0:q.snowPack),s=[],r=Yo,a=new Map,c=new Map,f=$5(t,o,n);function l(z,T){e.remove(T.root),T.root.traverse(b=>{b.isInstancedMesh&&b.dispose()}),a.delete(z),f.remove(z)}function d(){if(!s.length)return;const z=s.shift();a.has(z)&&l(z,a.get(z)),s.push(z),r[Yo.length]=s[0]}function u(z,T,b,x=!0){for(const P of r){const w=yp(b.x-P.x,b.z-P.z),h=P.tier===1?2890:x?1650:1250;let y=a.get(P);if(y&&w>h+130){l(P,y);continue}if(y&&y.quality!==x&&(l(P,y),y=null),!y&&w<h&&(P===s[0]&&(P.lots??(P.lots=V9(P.seed))),y=R9(i,P,n,x),c.has(P)||c.set(P,new Set),y.defeated=c.get(P),f.attach(P,y),e.add(y.root),a.set(P,y)),!y)continue;const A=w<(P.tier===1?1850:500);!y.people&&A&&(y.people=g9(i,y,P,x,t,f.floor)),y.people&&(y.people.group.visible=A,A&&(w<(P.name==="叠霄城"?580:160)||!(y.last>=0)||T-y.last>.085)&&(y.people.play(T,b),y.last=T))}f.update(T)}function m(){var T,b;const z={...f.stats(),active:a.size,buildings:0,npcs:0,names:[],triangles:0,flyers:0,vendors:0,carriers:0,population:0,airborne:0,launched:0,tablesDown:0};for(const[x,P]of a)if((T=P.table)!=null&&T.down&&z.tablesDown++,z.names.push(x.name),z.buildings+=P.buildings,z.triangles+=P.triangles,(b=P.people)!=null&&b.group.visible){z.npcs+=P.people.count;for(const w of["flyers","vendors","carriers","population","airborne","launched"])z[w]+=P.people[w]??0;z.triangles+=P.people.triangles}return z}function p(){k=0;for(const[z,T]of a)l(z,T);c.clear(),f.reset()}function g(){p(),i.dispose()}function v(z,T=960){var x;let b=f.aim(z,T);for(const P of a.values()){if(!((x=P.people)!=null&&x.group.visible))continue;b&&(T=b.distanceTo(z.origin));const w=P.people.aim(z,T);w&&(!b||w.distanceTo(z.origin)<T)&&(b=w)}return b}let k=0;function C(z,T,b,x){var w;if(k=0,!Number.isFinite(z.x+z.y+z.z+T)||T<=0)return 0;const P=f.strike(z,T,b,x);for(const h of a.values())(w=h.people)!=null&&w.group.visible&&(k+=h.people.strike(z,T,b,x));return P}return{update:u,stats:m,cycleWeishi:d,get weishiSeed(){var z;return(z=s[0])==null?void 0:z.seed},dispose:g,reset:p,aim:v,strike:C,harvest:f.harvest,cleave:f.cleave,sweep(z,T){var x;let b=0;for(const P of a.values())(x=P.people)!=null&&x.group.visible&&(b+=P.people.sweep(z,T));return b},surface:f.aim,collide:f.collide,floor:f.floor,get launched(){return k}}}function _9({island:e,ruins:t,realm:o,structures:n}){return{strike(i,s,r,a,c={}){const{power:f,blast:l,elevated:d,north:u,terrain:m=r,imprint:p}=c;let g=null;l?g=t.blast(i,s):f!=null&&(g=t.hit(i,f));const v=t.state(),k=u?o.strike(i,s,r,a):0,C=!d&&e.strike(i,s,m,a,v,p,c.dense),q=n.strike(i,s,r,a);return{struck:g,after:v,broken:k,changed:C,collapsed:q}},cleave(i){e.cleave(i),n.cleave(i)},sweep(i,s){return t.cleave(i,s),n.sweep(i,s)},harvest(i,s,r,a){a||(e.harvest(i,s,r),t.harvest(i,s,r)),n.harvest(i,s,r)},reset(){t.reset(),e.reset(),n.reset(),o.reset()}}}function F9(...e){const t=e.filter(Boolean);function o(n,i=960,s=!1){let r=null;for(const a of t){const f=s&&a.surface?a.surface(n,i):a.aim(n,i);if(!f)continue;const l=n.origin.distanceTo(f);l>i||(r=f,i=l)}return r}return{aim:o,floor(n,i,s){let r=-1/0;for(const a of t)r=Math.max(r,a.floor(n,i,s));return r},collide(n,i,s){let r=!1;for(const a of t)a.collide(n,i,s)&&(r=!0);return r},strike(n,i,s,r){let a=0;for(const c of t)a+=c.strike(n,i,s,r);return a},harvest(n,i,s){for(const r of t)r.harvest(n,i,s)},cleave(n){for(const i of t)i.cleave(n)},sweep(n,i){var r;let s=0;for(const a of t)s+=((r=a.sweep)==null?void 0:r.call(a,n,i))??0;return s},reset(){for(const n of t)n.reset()}}}const W9=""+new URL("boss-CF6G9Bj6.jpg",import.meta.url).href,E9=""+new URL("flower-BSUfrvbq.jpg",import.meta.url).href,B9=""+new URL("main-CESKd0nx.jpg",import.meta.url).href,O9=""+new URL("shore-C8RvGTd0.jpg",import.meta.url).href,K9=""+new URL("snow-BDbUhEGD.jpg",import.meta.url).href,H9=""+new URL("spring-0-6gK3gI.jpg",import.meta.url).href,U9=""+new URL("summit-D-4FuPBM.jpg",import.meta.url).href,N9=""+new URL("temple-2Lc0fIHA.jpg",import.meta.url).href,Z9=""+new URL("whale-BztIMJ4C.jpg",import.meta.url).href;var x5;const Pi=new URLSearchParams((x5=globalThis.location)==null?void 0:x5.search).get("test")==="1",ti="E";class Y9{constructor(){Sr(this,"level",1)}reset(t){this.level=t}up(){return this.level=Math.min(3,this.level+1),this.level}down(){return this.level=Math.max(1,this.level-1),this.level}get label(){return"一二三"[this.level-1]+"档"}}const wp=["KeyW","KeyA","KeyS","KeyD"],bp=e=>e==="ShiftLeft"||e==="ShiftRight",kp=e=>e==="ControlLeft"||e==="ControlRight",G9=e=>kp(e)||bp(e)||wp.includes(e)||e==="Space"||e==="KeyC"||e==="KeyX"||e==="Key"+ti;function X9(e,t){let o=!1,n=!1,i=!1,s=0,r=!1;function a(){s++,(i||r)&&navigator.keyboard.unlock(),r=!1,i=!1}return document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||(a(),o&&t())}),{get locked(){return i&&!!document.fullscreenElement},enable(c){o=n=c,c||a()},release:a,async capture(){if(!o||!e()||i||r||!n&&!document.fullscreenElement)return;const c=++s;r=!0;try{if(document.fullscreenElement||(n=!1,await document.documentElement.requestFullscreen()),c!==s||!e()||!document.fullscreenElement)return;await navigator.keyboard.lock([...wp,"Key"+ti]),c===s&&(i=!!document.fullscreenElement&&e(),i||navigator.keyboard.unlock())}catch{}finally{c===s&&(r=!1)}}}}function J9(e,t){let o=!1;const n=s=>{e()&&(s.preventDefault(),s.returnValue=!0)},i=()=>window.removeEventListener("beforeunload",n);return window.addEventListener("keydown",s=>{s.ctrlKey||i(),!(s.key!=="Control"||s.repeat||!e())&&(o||(t("浏览器未锁键　·　先按方向再按 Ctrl，避免 Ctrl + W 关页",3.5),o=!0),window.addEventListener("beforeunload",n))}),window.addEventListener("keyup",s=>{s.ctrlKey||i()}),window.addEventListener("blur",i),i}const em=Object.assign({"./atlas/boss.jpg":W9,"./atlas/flower.jpg":E9,"./atlas/main.jpg":B9,"./atlas/shore.jpg":O9,"./atlas/snow.jpg":K9,"./atlas/spring.jpg":H9,"./atlas/summit.jpg":U9,"./atlas/temple.jpg":N9,"./atlas/whale.jpg":Z9}),h2=e=>em["./atlas/"+e+".jpg"],Df=e=>Pi||e.action!=="trial",tm={temple:"M-19 2 Q-10 5 0-6 Q10 5 19 2 L13 6H-13Z M-12 7V17M-6 7V17M6 7V17M12 7V17M-17 17H17 M-12 -3A13 13 0 0 1 12 -3",main:"M-21 0Q-10 1 0 -11Q10 1 21 0L14 5H-14ZM-13 6V16M-8 6V16M8 6V16M13 6V16 M-17 16H17M-5 -10H5",spring:"M-21 10Q0 -15 21 10M-20 15Q0 -8 20 15M-13 -1L-9 4M0 -8V-3M13 -1L9 4 M-7 13Q-3 10 0 13T8 13 M-12 -6V-12M-6 -9V-16M5 -9V-15",whale:"M-22 0 Q-18 -10 0 -3Q15 2 15-5Q14-12 21-15Q18-9 23-8Q18-7 17-2Q14 7 5 8Q0 16-4 14L-2 9Q-18 10-22 0Z M-19 1Q-14 5-7 4 M-14 -1h1",boss:"M-9 -6Q0 -14 9-6 L10 3 L15 10H-15L-10 3Z M-11 4H11 M-6 14Q0 18 6 14 M0 -10V-16 M-6 -2H6",snow:"M0-17V17 M-15-9L15 9M15-9L-15 9 M-5-14L0-9L5-14 M-5 14L0 9L5 14 M-14-3L-8-5L-9-11 M9-11L8-5L14-3 M-14 3L-8 5L-9 11 M9 11L8 5L14 3",summit:"M-19 13 L-6 -9L-1 -3L7 -14L20 13Z M-10 0L-6 4L-2 0M1 -4L6 0L9 -3L13 0 M0-7L5-17",flower:"M0 11C-11 3 -6-7 0-15C6-7 11 3 0 11Z M0 11Q-14 13 -17-6Q-8-5 -6 -1M0 11Q14 13 17-6Q8-5 6 -1M-13 16Q-5 12 0 15T13 16",shore:"M-17 2Q-4 0 -3-14 L10 2Z M-20 4Q-10 10 3 6T20 4M-16 12Q-6 16 1 12T16 10 M-3-14V2"},om={temple:[-1,0],spring:[1,-.28],whale:[-1,-.35],main:[-1,-.63],boss:[1,-.58],shore:[-1,.64],summit:[1,.77],flower:[-1,-.1],snow:[1,-.4]},Bl=(e,t,o)=>Math.max(t,Math.min(e,o));function nm(e,t){const{width:o,height:n,scale:i,at:s}=t;e.save(),e.font=Math.max(15,Math.min(28,o*.032))+"px KaiTi,serif",e.textAlign="center";for(const[f,l,d]of[[-2550,-3460,"云  海"],[1350,-3810,"北  溟"],[950,-1300,"东  溟"]]){const[u,m]=s(f,l);i<.2&&u>50&&u<o-50&&m>50&&m<n-55&&(e.fillStyle="#b3e2d95c",e.fillText(d,u,m))}const r=2**Math.ceil(Math.log2(140/i)),[a,c]=t.world(0,0);for(let f=Math.floor(a/r)*r;f<a+o/i;f+=r)for(let l=Math.floor(c/r)*r;l<c+n/i;l+=r){const[d,u]=s(f,l);Zo(e,[[d-3.5,u],[d+3.5,u]],"#dfd4a440"),Zo(e,[[d,u-3.5],[d,u+3.5]],"#dfd4a440")}e.restore()}function sm(e,t,o){const n=Math.min(50,t*.058,o*.082);if(e.save(),e.translate(t-n-16,n+14),hn(e,0,0,n,"#d7c387aa",1,"#09232ac7"),hn(e,0,0,n*.9,"#d7c38766",.75),n>26)for(const i of[2,4,1,6,5,0,3,7]){for(let s=0;s<3;s++){const r=-n*(.64+s*.083),a=n*.145;if(i&1<<s)Zo(e,[[-a,r],[a,r]],"#ddcb98",1.25);else for(const c of[-1,1])Zo(e,[[c*a,r],[c*a*.2,r]],"#ddcb98",1.25)}e.rotate(Math.PI/4)}e.font=Math.max(10,n*.29)+"px KaiTi,serif",e.textBaseline="middle",e.textAlign="center";for(let i=0;i<4;i++){e.fillStyle="#fae2a6";const s=i*Math.PI/2,r=n*(n>26?.45:.61);e.fillText("北东南西"[i],Math.sin(s)*r,-Math.cos(s)*r)}for(const i of[1,-1])e.beginPath(),e.moveTo(0,-n*.28*i),e.lineTo(n*.085,0),e.lineTo(-n*.085,0),e.closePath(),e.fillStyle=i>0?"#f57c58":"#f6ddb1",e.fill();e.restore()}function am(e,t){const o=[5,10,20,50,100,200,500,1e3,2e3,5e3,1e4,2e4,5e4].filter(r=>r*t.scale<t.width*.15).at(-1)||5,n=Math.max(16,t.width*.036),i=t.height-21,s=t.scale*o;Zo(e,[[n,i-5],[n,i],[n+s,i],[n+s,i-5]],"#ddc89c",1.2),Zo(e,[[n+s*.5,i-3],[n+s*.5,i]],"#ddc89c",1),e.font="12px KaiTi,serif",e.fillStyle="#ebdfbc",e.fillText(Oc(o),n,i-10)}function im(e,t,o,n,i,s,r){const{width:a,height:c,at:f}=t,d=a<520||c<390?31:Math.max(38,Math.min(c*.068,62)),u=[];for(const m of o){const p=m.dataset.region,[g,v]=f(...ip(p,i)),[k,C]=om[p];if(m.hidden=g<0||g>a||v<0||v>c,m.hidden)continue;const q=m.offsetWidth,z=m.offsetHeight;let T=Bl(g+k*(q*.5+d*.71),q*.5+5,a-q*.5-5),b=Bl(v+d*C,z*.5+4,c-z*.5-5);!s&&Math.abs(T-r[0])<q*.5+14&&Math.abs(b-r[1])<z*.5+17&&(b=Bl(r[1]+(b<r[1]?-1:1)*(z*.5+19),z*.5+5,c-z*.5-5));for(let P=0;P<10;P++){const w=u.find(A=>Math.abs(A.x-T)<(q+A.w)*.5+4&&Math.abs(A.y-b)<(z+A.h)*.5+4);if(!w)break;const h=(z+w.h)*.5+5,y=w.y+h;b=y>c-z*.5?w.y-h:y}a<590&&b>c-54&&T>a-192&&(b=c-58),u.push({x:T,y:b,w:q,h:z}),m.style.left=T+"px",m.style.top=b+"px";const x=n.id===p?"#ffdf93":"#e0d4aebb";Zo(e,[[g,v],[T,b]],x),hn(e,g,v,3,x,1,"#153938")}}function rm(e,t){const o=document.createElement("dialog");o.id="atlas",o.setAttribute("aria-labelledby","atlasTitle"),document.body.appendChild(o);let n,i,s,r,a,c,f,l,d,u;const m=b=>o.querySelector(b);o.innerHTML=`<div class="chartHead"><h2 id="atlasTitle">小地图</h2>
 <div id="fromPlace"></div><button type="button" id="foldChart" aria-label="关闭地图">返回 <kbd>Esc</kbd></button></div>
 <div class="chartBody"><div class="chartMap">
 <canvas id="worldChart" aria-label="上北下南，滚轮缩放，拖动查看四方"></canvas>
 ${ss.map(b=>`<button class="landmark" type="button" data-region="${b.id}" aria-label="${b.name}"><svg viewBox="-28 -28 56 56" focusable="false" aria-hidden="true"><circle r="26"/><path d="${tm[b.id]}"/></svg><span>${b.name}</span></button>`).join("")}
 <div class="chartTools"><button id="toKun">地图 <kbd>M</kbd></button><button id="locate" aria-label="我的位置">定位</button><button id="overview">全境</button><button id="closer" aria-label="放大">＋</button><button id="further" aria-label="缩小">−</button></div>
 <div id="trailLegend"><i></i> 所在　<b></b> 目的地</div>
 </div>
 <section class="port" aria-live="polite"><div class="vista"><img alt=""><canvas hidden id="pinPreview"></canvas><div id="flightLength"></div></div>
 <h3 id="portName"></h3><p id="portDetail"></p>
 <div id="berths" role="group" aria-label="选择落点"></div>
 <button id="dropPin"></button>
 <div class="goRow"><button id="sail" class="primary">御剑引路<kbd>Enter</kbd></button><button id="transfer">直接前往<kbd>Enter</kbd></button></div>
 <div id="pilotHint"></div></section></div>`;const p=m("#worldChart"),g=Array.from(o.querySelectorAll("[data-region]"));function v(){if(!o.open)return;const[b,x,P]=f2(p);if(!x||!P)return;(!l||l.width!==x||l.height!==P)&&(d=J7(x,P,{x:0,z:0}),l=t1(d.x,d.z,x,P,d.scale));const[w,h]=l.at(a.x,a.z);e.relief.draw(b,l,e.time),nm(b,l);const y=b.createRadialGradient(x*.5,P*.5,0,x*.5,P*.5,Math.hypot(x,P)*.5);y.addColorStop(0,"#08202000"),y.addColorStop(.55,"#0820200c"),y.addColorStop(1,"#03121de6"),b.fillStyle=y,b.fillRect(0,0,x,P),b.font="13px KaiTi,serif";for(const $ of Ac){const[V,D]=l.at($.x,$.z);hn(b,V,D,2.8,"#fce0aa",1,"#b2783a"),(l.scale>.14||x>680&&$.z<-800)&&(b.save(),b.textAlign=$.x>0?"left":"right",b.shadowColor="#04191c",b.shadowBlur=4,b.fillStyle="#ffe0a3",b.fillText($.name,V+($.x>0?8:-8),D-4),b.restore())}s||ap(b,l,e.trail);const[A,,S]=r.pose,[M,j]=l.at(A,S);s||(b.save(),b.setLineDash([6,4]),Zo(b,[[w,h],[M,j]],"#ffd177",1.7),b.restore()),im(b,l,g,n,e.time,s,[w,h]),(s||Math.hypot(M-w,j-h)>7)&&l2(b,M,j),s||sp(b,w,h,e.heading),am(b,l),sm(b,x,P)}function k(b,x=l.width/2,P=l.height/2){l=eg(l,x,P,Bl(l.scale*b,d.scale,Math.max(1.2,d.scale*12))),l.scale<=d.scale&&(l=null),v()}function C(b,x){const P=x||oa.get(b.points.find(Df).action),w=b!==n||P.custom;n=b,r=P;for(const D of g)D.setAttribute("aria-pressed",D.dataset.region===b.id);const{distance:h,bearing:y}=u1(a,P),A=!!P.custom,S=!s&&h<15;if(w){const D=m(".vista img"),Q=m("#pinPreview");if(D.hidden=A,Q.hidden=!A,A){if(Q.clientWidth&&Q.clientHeight){const[_,F,B]=f2(Q);e.relief.draw(_,t1(P.pose[0],P.pose[2],F,B,F/1220),e.time),l2(_,F/2,B/2)}}else D.src=h2(b.id),D.alt=b.name+"实景";m("#portName").textContent=b.name,m("#portDetail").textContent=b.desc,m("#berths").innerHTML=b.points.filter(Df).map(_=>`<button data-stop="${_.action}">${_.name}</button>`).join("")}for(const D of o.querySelectorAll("[data-stop]"))D.setAttribute("aria-pressed",D.dataset.stop===P.action);m("#flightLength").textContent=s?"":S?"已在此处":tp(y)+"　"+Oc(h);const M=m("#sail"),j=m("#transfer"),$=m("#dropPin");M.hidden=s||S,j.hidden=A&&!S,j.firstChild.textContent=S?"关闭地图":"直接前往",j.classList.toggle("primary",M.hidden),j.querySelector("kbd").hidden=!M.hidden;const V=f&&f===P;$.hidden=s||S&&!V,$.textContent=V?"取消标记":"标记",m("#pilotHint").textContent=s?"点选地名，再选落点":S?"点地图空白处自定道标":V?"已标记，收图后可跟随指引":document.documentElement.classList.contains("mobile")?"选「御剑引路」后前推摇杆":"选「御剑引路」后按住 W",v()}function q(b,x){const P=Ac.find(y=>Math.hypot(b-y.x,x-y.z)<Math.min(90,10/l.scale));P&&(b=P.x,x=P.z);const w=Math.max(23,y3(b,x),t(b,x)+32,((P==null?void 0:P.y)??-200)+155),h={name:(P==null?void 0:P.name)||"自定道标",action:"mark",custom:!0,pose:[b,w,x,-.13],heading:-V2(b-a.x,x-a.z)};h.regionInfo={name:h.name,desc:Jd({x:b,z:x})+"　·　引路途中转向即可自由飞行。",points:[]},C(h.regionInfo,h)}function z(b,x,P,w,h,y){m("#toKun").onclick=y,a=b.clone(),s=x,i=Z7(b,Df),f=h,c=w,m("#locate").hidden=m("#trailLegend").hidden=x;const A=ss.find($=>$.id===i.region),S=u1(b,i).distance<700,M=Ac.find($=>Math.hypot($.x-b.x,$.z-b.z)<185);m("#fromPlace").textContent=x?"":"此处　"+((M==null?void 0:M.name)||(S?A.name+"附近":"远海"))+"　"+Jd(b),l=null,o.showModal?o.showModal():o.setAttribute("open","");const j=x?oa.get("heaven"):h||i;C(j.regionInfo||ss.find($=>$.id===j.region),j),m("#transfer").onclick=()=>!s&&u1(b,r).distance<15?w():P(r,"jump"),m("#sail").onclick=()=>P(r,"guide"),m("#dropPin").onclick=()=>P(r,f===r?"clear":"mark"),m("#foldChart").onclick=w,m("#pilotHint").parentNode.scrollTop=0,(m("[aria-pressed=true]")||(m("#sail").hidden?m("#foldChart"):m("#sail"))).focus({preventScroll:!0})}m("#overview").onclick=()=>{l=null,v()},m("#locate").onclick=()=>{l=t1(a.x,a.z,l.width,l.height,Math.max(d.scale*2.6,l.height/1950)),v()},m("#closer").onclick=()=>k(1.6),m("#further").onclick=()=>k(1/1.6),p.addEventListener("wheel",b=>{b.preventDefault(),b.deltaY&&k(b.deltaY>0?.77:1.3,b.offsetX,b.offsetY)},{passive:!1}),p.onpointerdown=b=>{if(b.button===0){try{p.setPointerCapture(b.pointerId)}catch{}u={x:b.clientX,y:b.clientY,view:l,moved:!1}}},p.onpointermove=b=>{if(!u)return;const x=b.clientX-u.x,P=b.clientY-u.y;!u.moved&&Math.hypot(x,P)<4||(u.moved=!0,l=t1(u.view.x-x/l.scale,u.view.z-P/l.scale,l.width,l.height,l.scale),v())},p.onpointerup=b=>{if(!u)return;const x=!u.moved;u=null,x&&!s&&(q(...l.world(b.offsetX,b.offsetY)),m("#sail").hidden||m("#sail").focus({preventScroll:!0}))},p.onlostpointercapture=()=>{u=null},o.addEventListener("click",b=>{b.stopPropagation();const x=b.target.closest("button");x&&(x.dataset.region&&C(ss.find(P=>P.id===x.dataset.region)),x.dataset.stop&&C(n,oa.get(x.dataset.stop)))}),o.addEventListener("cancel",b=>{b.preventDefault(),c()}),window.addEventListener("resize",v);function T(b){var P,w;const x=b.code;if(!(b.isComposing||b.ctrlKey||b.metaKey||b.altKey||x==="Tab"||x==="Space")&&!(x==="Enter"&&((w=(P=b.target).closest)!=null&&w.call(P,"button:not([aria-pressed=true])")))&&(b.preventDefault(),!b.repeat)){if(x==="KeyM")return m("#toKun").click();if(x==="Escape")return c();if(x==="Enter"){const h=m("#sail").hidden?m("#transfer"):m("#sail");h.hidden||h.click()}if(x.startsWith("Arrow")){const h=ss.indexOf(n),A=ss[(h+(x==="ArrowRight"||x==="ArrowDown"?1:-1)+ss.length)%ss.length];m('[data-region="'+A.id+'"]').hidden&&(l=null),C(A),m('[data-region="'+A.id+'"]').focus()}}}return{open:z,key:T,close:()=>o.close?o.close():o.removeAttribute("open"),get selected(){return r==null?void 0:r.action},get zoom(){return l==null?void 0:l.scale}}}function cm(e,t,o={},n={}){const i=[],s=a=>(n[a]??0)-(o[a]??0);function r(a,c,f){c>0&&i.push(a+" "+c+" "+f)}return r("浮峰崩落",t.peaks,"座"),r("玉璧碎裂",t.disc,"片"),s("pavilionDown")&&i.push("灵泉水榭崩塌"),r("云楼倾落",e,"座"),r("悬河决口",s("riverDown"),"处"),r("沉舟",t.ships,"艘"),r("断桥",t.bridges+s("bridgeDown"),"跨"),r("连廊坍塌",s("galleryDown"),"段"),r("石台崩裂",t.terraces,"处"),r("碎岩",t.rocks+s("rocksDown"),"处"),r("摧木",t.trees+s("treesDown"),"株"),r("卷荷",s("lotusDown"),"丛"),r("断幡",t.flags,"面"),t.whale&&i.push("鲲身激浪"),i.slice(0,3)}new Ce(c8,0,l8);function lm([e,t,o,n]){return`<svg viewBox="0 0 144 42" preserveAspectRatio="none" aria-hidden="true">
    <path fill="${e}" d="M0 0h144v42H0z"/>
    <circle cx="101" cy="16" r="9" fill="${t}"/>
    <path fill="${t}" opacity=".61" d="M4 19l63-3-15 2 29 1-57 1zM96 22l42-2-9 3-31 .6z"/>
    <path fill="${o}" d="m0 12 21 10 8-5 13 8 22-12 10 8 6-1 19 10 26-12 19 4v20H0Z"/>
    <path fill="${t}" opacity=".62" d="m25 30 73-3-8 2 42-1-4 5H30Z"/>
    <path fill="${n}" d="m0 22 15-7 7 4 3-1 22 11 6-1 22 8L0 42zm50 20 35-9 12 2 31-16 8 2 8-4v25Z"/>
    <path fill="${n}" d="M0 37h76v5H0zm16-19 2-13 1 14 2-8 1 10m101 7 1-13 2 11 1-15 1 13"/>
  </svg>`}const wu=["原景","正面","侧颜","背面"];function fm(e,t,o){const n=document.createElement("section");n.id="palette",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label","画风设置"),n.innerHTML=`<div class="pal-bar"><span>画风</span><div class="pal-views">${wu.map((v,k)=>`<button data-view="${k}">${v}</button>`).join("")}</div><button data-action="palette">完成</button></div>
    <div class="pal-dock">
      <div class="pal-meta" aria-live="polite"><strong></strong><span></span><small></small></div>
      <div class="pal-grid">${Pd.map(v=>`<button data-look="${v.id}">${lm(v.colors)}<span>${v.name}</span></button>`).join("")}</div>
      <div class="pal-keys">← → 换画风　　<span>C 换视角　　</span>按住空格看原貌　　Esc 返回</div>
    </div>`,document.body.append(n);const i=[...n.querySelectorAll("[data-look]")],s=document.querySelectorAll("[data-look-name]"),r=e.lookSetting;let a=!1,c=0;const f=[...n.querySelectorAll("[data-view]")],l=t.clone(),d=t.position.clone(),u=d.clone();function m(){for(const C of f)C.setAttribute("aria-pressed",String(Number(C.dataset.view)===c));if(!c){e.redraw();return}l.position.copy(t.position),l.quaternion.copy(t.quaternion),l.fov=t.fov;const v=o.root.visible;o.head.getWorldPosition(d);try{o.root.visible=!0;const C=c===3,q=c===2;u.set(q?.87:C?-.74:-.57,q?.125:.13,C?2.35:q?-1.11:-2.33),u.applyQuaternion(o.root.quaternion),t.position.copy(d).add(u),d.y+=q?.099:C?-.377:-.342,t.fov=(q?30:C?43:39)*Math.max(1,Math.min(1.32,1/t.aspect)),t.lookAt(d),t.updateProjectionMatrix(),e.redraw(!0)}finally{o.root.visible=v,t.position.copy(l.position),t.quaternion.copy(l.quaternion),t.fov=l.fov,t.updateProjectionMatrix(),t.updateMatrixWorld()}}function p(){const v=a?Pd[0]:r.selected;e.setLook(v.id),n.querySelector("strong").textContent=a?"原貌对照":v.name+" · "+v.kind,n.querySelector(".pal-meta span").textContent=v.note,n.querySelector(".pal-meta small").textContent=a?"松开返回"+r.selected.name:r.persistent?"自动保存":"仅本次有效";for(const k of s)k.textContent=r.selected.name;for(const k of i)k.setAttribute("aria-pressed",String(k.dataset.look===r.selected.id));n.hidden||m()}function g(v){r.choose(v),a=!1,p()}return n.querySelector(".pal-views").onclick=v=>{const k=v.target.closest("[data-view]");k&&(v.stopPropagation(),k.blur(),c=Number(k.dataset.view),m())},p(),{redraw:m,open(){c=0,n.hidden=!1,document.body.classList.add("choosing-look"),p()},close(){(a||c)&&(c=0,a=!1,p()),n.hidden=!0,document.body.classList.remove("choosing-look")},pick:g,next(v=1){g(f8(r.selected.id,v).id)},compare(v){n.hidden||a===v||(a=v,p())},key(v){v==="KeyC"?(c=(c+1)%wu.length,m()):v==="ArrowLeft"?this.next(-1):v==="ArrowRight"?this.next():v==="Space"&&this.compare(!0)}}}function dm({ctx:e,noise:t,air:o,filter:n,gain:i,pan:s}){const r=new Set;function a(f){for(const l of r){l.bus.gain.setTargetAtTime(0,f,.018);for(const d of l.sources)d.stop(f+.09)}r.clear()}function c(f,l,d){const{volume:u,distance:m,bearing:p}=l,g=1-m,v=.82*Math.sin(d+p),k=i(u*(.59+.41*g),o),C=new Set,q={bus:k,sources:C};r.add(q);function z(T,b,x,P,w,h,y){const A=f+.005+T,S=e.createBufferSource();S.buffer=t;const M=i(0,s(y,k)),j=n("bandpass",b,.7,M);j.frequency.setValueAtTime(b,A),j.frequency.exponentialRampToValueAtTime(x,A+h*.63),M.gain.setValueAtTime(0,A),M.gain.linearRampToValueAtTime(P,A+w),M.gain.exponentialRampToValueAtTime(P*.23,A+h*.51),M.gain.exponentialRampToValueAtTime(1e-5,A+h),S.connect(j),S.start(A,Math.random()*(t.duration-h)),S.stop(A+h),C.add(S),S.onended=()=>{C.delete(S),C.size||r.delete(q)}}g>.45&&(z(0,2430,510,.45*g,.003,.19,v),z(.044,1120,274,.4*g,.009,.27,v*.8),z(.23,805,240,.23*g,.012,.41,-v*.76)),z(.01,325+g*232,112,.55+.36*g,.03+.16*m,1.21,v),z(.04,138,56,1.94,.051+.19*m,2.32,v*.35);for(let T=0;T<5;T++){const b=.21+T*.42+Math.random()*.45,x=(1-T*.16)*(.84+Math.random()*.42),P=T%2?v:-v;z(b,151+102*Math.random(),67,x*.85,.097+.18*Math.random(),1.94,P),z(b+.073,104,47,x*1.29,.22,2.47,P*.54)}}return{play:c,stop:a}}const _r=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),bu=()=>.937+.126*Math.random(),um=["seal","stars","great","nova","heaven"],ku={nine:.43,rain:.94,rift:.85,great:1.12,heaven:1.22,seal:1.21,stars:1.03,meteor:.54,nova:1.24,lotus:1.22,palm:1,collapse:.58},pm=["rock","gate","earth","wood","sea","boss","air"];function hm({gain:e,pan:t,filter:o,mode:n,breath:i,sample:s,voices:r,duck:a,hz:c,qin:f}){let l=e(1,r),d,u,m={},p=0,g=-1,v=0;function k(w,h){w.gain.cancelScheduledValues(h),w.gain.setTargetAtTime(0,h,.006),w.gain.setValueAtTime(0,h+.043)}function C(w){k(l,w),d=u=null,l=e(1,r),m={},p=0,g=-1,v=0}function q(w,h,y,A,S){const M=t(y,w);return M.pan.setValueAtTime(y,h),M.pan.linearRampToValueAtTime(A,h+S),M}function z(w,h,y,A,S){const M=[98,65.41,43.65][A],j=.46+A*.24;s("drum",w,y,.36+.21*A,M/59*S,.23+.05*A),n(w,y,M,.47+.12*A,.13+.064*A,.008,3.45,.056);for(const $ of[-1,1]){const V=q(w,h,0,$*j,Jl);i(V,h,430+120*A,5360,.137,.26,.052,.8),i(V,y,4220-640*A,106,.32+.09*A,.32+.072*A,.009,.64)}A===0?(s("resonance",w,y,.62,1.9*S,.38),n(w,y+.014,1760*S,.69,.057,.004,.61,.043)):A===1?(s("bronze",w,y,.55,1.31*S,.31),n(w,y,587.33*S,.88,.103,.006,1.21,.026)):(s("arc",w,y,.96,.81*S,.29),s("roll",w,y+.024,.74,1.08*S,.36))}function T(w,h){const y=um.includes(w);return u&&(y||["lotus","palm","rain"].includes(w))&&(u.gain.setTargetAtTime(.207,h,.079),u=null),y?(d&&k(d.bus,h),d={kind:w,bus:e(1,l),phase:-1,variation:bu()},w==="heaven"&&(d.rise=e(1,d.bus)),a(h,1.78,.25),!0):!1}function b(w,{casting:h,castPhase:y=0},A=!1){if(A&&h&&T(h,w)&&(d.phase=y),!d)return;const{kind:S,phase:M,bus:j,variation:$}=d;if(h!==S||y<M){k(j,w),d=null;return}d.phase=y;const V=D=>M<D&&D<=y&&y-D<.15;if(S==="seal"){V(0)&&s("bronze",j,w,.45,1.17*$,1.54);for(let D=0;D<3;D++)if(V(.14+D*.193)){const Q=t((D-1)*.72,j);D===0&&s("flint",j,w,.48,.84*$),s("stamp",j,w,.49+.06*D,1.08-D*.12,.31),s("woodblock",Q,w,.23,.69-D*.082),s("rock",Q,w+.019,.46,1.21-D*.17,.33),s("boss",Q,w+.067,.39,1.335-D*.134,.79)}V(.65)&&(i(j,w,239,2044,.576,.31,.395,.63),n(j,w,48,.632,.18,.36,5.83,.463))}else if(S==="nova"){V(.14)&&(s("flint",j,w,.51,1.78*$),s("pressure",j,w,.51,1.17*$,.48)),V(0)&&(s("roll",j,w,.36,$,1.48),n(j,w,146.83,1.58,.071,.88,.5,.814));for(const[D,Q]of[.07,.28,.432,.561,.671,.754,.803,.832,.86].entries())if(V(Q)){const _=t((D%2?1:-1)*(.84-D*.07),j);s("arc",_,w,.165+D*.025,1.73*$-D*.047,.097+.008*D),n(_,w,c(26+D*2),.196,.031,.002,2.83,.031)}if(V(.51))for(const D of[-1,1]){const Q=q(j,w,D*.88,0,.674);i(Q,w,177,3810,.76,.191,.583,.91),n(Q,w,221+D*.83,.72,.045,.48,.24,.61)}}else if(S==="heaven"){const{rise:D}=d,{beats:Q}=Qt.heaven.ink;V(0)&&(f(w,-5,1.55,7,D),s("bronze",D,w,.26,.57*$,.84));for(const[_,F]of[146.83,220,293.66,440,587.33,880].entries())if(V(.04+_*.084)){const B=q(D,w,(_%2?1:-1)*.83,0,1.2);n(B,w,F*$,1.43,.076,.219,.82,.21),n(B,w,F*1.995*$,.89,.032,.003)}for(let _=0;_<Q.length-1;_++){if(_<2&&V(Q[_]-.105/Qt.heaven.life)&&D.gain.setTargetAtTime(.2,w,.009),!V(Q[_]))continue;_<2&&D.gain.setTargetAtTime(1,w,.064);const F=[1.5,1.125,1,.75][_];s("jade",j,w,.41+_*.039,F,.24),s("stamp",j,w,.38+_*.08,(1.36-_*.14)*$,.27)}for(const[_,F]of r1.entries()){if(!V(F/Qt.heaven.life))continue;const B=y*Qt.heaven.life-F,O=w+Math.max(0,Jl*.32-B);z(D,w,O,_,$)}if(V(.76)&&(D.gain.setTargetAtTime(0,w,.023),a(w,.58,.076)),V(Q[3]))for(const _ of[-1,1]){const F=q(j,w,.83*_,0,.214);i(F,w,436,5170,.295,.29,.185,.81),n(F,w,876+_*3,.24,.038,.155,.39,.157)}if(V(.917)){const _=q(j,w,-.51,.34,.123);s("steel",_,w,.54,1.47*$,.097),i(_,w,5870,118,.114,.55,.034,.53),n(j,w,101,.122,.132,.047,9.4,.094)}}else if(S==="great"){if(V(0)&&(f(w,0,1.3,-2,j),s("resonance",j,w,.41,$,1.19)),V(.14)){s("jade",j,w,.44,.75),s("drum",j,w,.56,1.12*$,.39);for(const D of[-1,1]){const Q=q(j,w,.84*D,0,.675);i(Q,w,279,3080,.72,.225,.463,.76),n(Q,w,294+D,.71,.054,.523,.249,.592)}}if(V(.605)){const D=q(j,w,-.24,.21,.51);s("steel",D,w,.47,.527*$,.46),n(D,w,68,.553,.203,.416,8.6,.485),i(D,w,3090,198,.537,.694,.337,.48)}}else if(S==="stars"){V(.14)&&(s("jade",j,w,.38,2),s("bronze",j,w,.52,.79*$,.71));const D=[19,26,24,28,31,36,40];for(const[Q,_]of D.entries())if(V(Q*.066)){const F=t(.774*Math.sin(Q*2.399963),j);n(F,w,c(_),1.73,.071,.011,.827,.059),n(F,w,c(_)*2.481,.833,.027,.003)}for(let Q=0;Q<4;Q++)if(V(.46+Q*.125)){const _=Math.sin((Q+.3)*2.4),F=q(j,w,-_*.88,_*.46,.63);n(F,w,99+36*Q,.856,.1,.457,6.17,.663),i(F,w,3440,168,.867,.382,.558,.65)}}}function x(w,h,y,A,S,M,j,$,V){const D=w==="rift"||w==="great"||w==="heaven"||w==="unity",Q=_r(Math.sqrt(A/100),.24,1.16),_=(1.62-Q*.81)*V;if(w==="gengBlade"){s("sea",j,h,.48*y,_,.34,.152),s("bubbles",j,h+.014,.38*y,_*1.15,.43,.107);return}if(s("sea",j,h,.84*y,_,.29+1.16*Q),s("bubbles",j,h+.014,.61*y,_*1.15),w==="nine"||w==="meteor")return;if(w==="lotus")i(j,h+.067,8850,1620,2.14,.49*y,.126,.5),s("embers",$,h+.23,.54*y,1.43*V);else if(w==="nova")for(const K of[-1,1]){const Z=q($,h,0,K*.96,.248);s("arc",Z,h+.29+K*.052,.26*y,1.61*V,.229)}else if(w==="seal")s("bubbles",j,h+.275,.78*y,.57*V,1.74),n(j,h+.25,88,.986,.098*y,.146,.43,.182);else if(w==="palm"&&S<5)for(let K=0;K<S;K++){const Z=t((K-(S-1)*.5)*.44,$);s("bubbles",Z,h+.047+.046*K,.49*y,1.15-.104*K,.651)}else if(w==="rain"||w==="silk"){for(let K=0;K<5;K++)s("bubbles",t(.69*Math.sin(K*2.4),$),h+K*.063,.53*y,1.01+.12*K,.43);return}const F=D?.075:w==="palm"?.093+.038*S:w==="seal"?.214:.169,B=(D?.48:.6)+Q*(w==="nova"?1.09:.71),O=D?.965:.61+.23*Q;for(const K of[-1,1]){const Z=F+(D?.092*K*_r(M,-1,1):.047*K),te=q($,h,.07*K,O*K,.264+.25*Q);s("breaker",te,h+Math.max(.01,Z),y*(D?.97:.84),_*(1+K*.096),1.15+1.71*Q),i(te,h+.043,161,1430,.531+.57*Q,.51*y,.246,.54);const ye=q($,h+B,.8*K,.24*K,.68+Q*.38);s("breaker",ye,h+B+K*.091,y*(.46+.26*Q),(.97+K*.119)*V),s("bubbles",ye,h+B+.09*(1+K),.37*y,(1.08-K*.184)*V)}n(j,h+.064,53,1.8,.149*y,.102,1.61,.219)}function P(w,h,y,A,S,M){Object.hasOwn(ku,w)||(w="nine"),pm.includes(h)||(h="earth");const{stage:j=0,r:$=40,water:V=!1,slope:D=0,geng:Q}=S,_=h==="sea"||V,F=(Q?"geng_":"")+w+"_"+h,B=w==="collapse",O=B||w==="nine"||w==="meteor"||w==="rift";if(M-(m[F]??-10)<(B?.146:w==="meteor"?.032:O?.058:.22)||(M-g>.08&&(g=M,p=0),O&&p>=4))return;m[F]=M,(d==null?void 0:d.kind)===w&&(k(d.bus,M),d=null);const K=_r(y/290),Z=_r(A,-1,1),te=bu(),ye=.24+.76/(1+(Math.max(0,y)/(O?134:223))**1.22),le=w==="palm"?.81+j*.109:1,se=!O||w==="rift",ze=B&&M-(m.major??-10)<1.18?.51:1,we=Q?O?.32:.63:1,fe=te*ye*ku[w]*le*ze*we/(se?1:Math.sqrt(1+p*.58));p++,O||(m.major=M,a(M+.001,w==="palm"&&j<4?.56:1.2,.194));const N=M+.005+Math.min(.084,31e-5*Math.max(0,y)),ne=o("lowpass",14800*2**(-2.15*K),.69,t(Z*.87,l));O||(u=e(1,l),Q&&u.gain.setTargetAtTime(0,N+.48,.56));const ie=o("lowpass",9400*2**(-1.88*K),.61,O?l:u);if(h!=="sea"&&h!=="air"){const ue=te*(O?1.23:1.014-.16*_r($/107));if(s(h,ne,N,(B?1:.684)*fe,ue,O&&!B?.804:1/0),!O||B){const I=t(_r(-Z*.66+.47*(Math.random()-.5),-.91,.91),ie);h==="wood"||h==="gate"?(s("wood",I,N+.143,fe*.48,ue*.83),s(h==="wood"?"earth":"rock",I,N+.601,fe*.423,ue*1.06)):h==="boss"?s("steel",I,N+.12,fe*.54,.738*te):h==="rock"&&s("rock",I,N+.34,fe*.45,.703*te)}}if(B){_&&s("sea",ne,N,.71*fe,1.17*te,.95);return}if(_&&x(Q?O?"gengBlade":Q:w,w==="heaven"?N+.104:N,fe,$,j,D,ne,ie,te),!Q)switch(w){case"nine":s("steel",ne,N,.56*fe,1.61*te,.282),n(ne,N,135,.34,.185*fe,.004,2.34,.055);break;case"rain":for(let ue=0;ue<9;ue++){const I=t(.81*Math.sin(ue*2.43),ie),G=N+.027*ue+.008*Math.random();s("steel",I,G,.346*fe,te*(1.64-.09*ue),.37),ue%3===0&&s("drum",I,G,.55*fe,te*(1.63-ue*.084),.51)}s("resonance",ne,N+.159,.73*fe,te*1.34,1.65);break;case"rift":{const ue=D<0?-1:1,I=q(ie,N,-ue*.86,ue*.86,.196);s("steel",I,N,.62*fe,.71*te,.726),s("resonance",I,N+.054,.77*fe,1.45*te,.779),n(ne,N+.037,92,.54,.32*fe,.006,2.7,.087);break}case"heaven":s("jade",l,M,.55,.5),s("stamp",ne,N,.86*fe,.73*te,.225),s("steel",ne,N,.74*fe,.71*te,.31),s("drum",ne,N+.058,.67*fe,.74*te,.65),s("pressure",ne,N+.03,.9*fe,.65*te),n(ne,N+.05,42,1.87,.34*fe,.012,4,.076);for(const ue of[-1,1]){const I=q(ie,N,0,ue*.94,.68);s("roll",I,N+.15,.46*fe,.72+.07*ue,3.55),i(I,N+.14,3300,118,3.45,.38*fe,.12,.5),n(I,N+.32,293.66+.63*ue,4.95,.091*fe,.21,1.52,.2),n(I,N+.81,440+.51*ue,4,.05*fe,.23)}break;case"great":s("resonance",ne,N,1.04*fe,.679*te),s("pressure",ne,N+.036,.91*fe,.904*te);for(const ue of[-1,1]){const I=q(ie,N,0,ue*.89,.38);s("steel",I,N+.128+ue*.071,.43*fe,.647+ue*.137),i(I,N+.087,4510,172,1.86,.54*fe,.046,.441),n(I,N+.163,146.83+ue*.31,3.06,.092*fe,.116,1.21,.18)}break;case"nova":s("arc",ne,N,1.14*fe,.877*te),s("roll",ne,N+.055,.86*fe,.838*te,2.7),n(ne,N+.018,46,1.28,.396*fe,.007,4.36,.069);for(const[ue,I]of[.11,.29,.72,1.34].entries()){const G=t([-.59,.79,-.74,.46][ue],ie);ue<2&&s("arc",G,N+I,fe*(.78-ue*.21),te*(1.02-ue*.34)),s("roll",G,N+I+.04,fe*(.597-ue*.113),te*(1.31-ue*.196))}break;case"seal":s("bronze",ne,N,1.22*fe,.87*te),s("drum",ne,N+.019,1.02*fe,.713*te);for(const ue of[-1,1]){const I=t(.69*ue,ie);s("boss",I,N+.157+ue*.064,.67*fe,.683+ue*.061),n(I,N+.18,54.94+ue*.41,3.78,.12*fe,.23,1.27,.29)}break;case"stars":v=0,s("resonance",ne,N,.97*fe,1.82*te,1.5),s("pressure",ne,N+.042,.878*fe,1.14*te,1.54);break;case"meteor":{const ue=v++%6;s("drum",ne,N,fe*.637,te*(1.54-ue*.145),.669),n(ne,N,c([40,36,31,28,26,19][ue]),.973,.146*fe,.004,1.047,.032),i(ne,N,2018,103,.536,.42*fe,.003,.518),ue===5&&s("roll",ie,N+.04,fe,.97*te,1.84);break}case"lotus":s("combustion",ne,N,1.09*fe,.926*te),s("pressure",ne,N+.018,.65*fe,.84*te),n(ne,N,46,1.47,.26*fe,.01,3.3,.106);for(const ue of[-1,1]){const I=q(ie,N,0,.83*ue,.524);s("combustion",I,N+.185+ue*.081,.61*fe,te*(1.03+ue*.204)),s("embers",I,N+.37+ue*.18,.72*fe,te*(.98-ue*.19))}break;case"palm":{const ue=j===5;s("drum",ne,N,fe,1.27-j*.111);const I=ue?1:Math.max(1,j);for(let G=0;G<I;G++){const re=t((G-.5*(I-1))*.388,ie),oe=N+.04+.043*G;n(re,oe,63-j*4-G,1.34,.237*fe,.009,2.83,.086),i(re,oe,1260,92,.55,.47*fe,.005,.49)}if(!ue)n(ne,N+.009,49-2*j,.82,.25*fe,.004,4.61,.064),s("roll",ie,N+.133,.42*fe,.91*te,1.73);else{s("pressure",ne,N+.079,.904*fe,.802*te);for(const G of[-1,1]){const re=q(ie,N,.094*G,.826*G,.49);s("roll",re,N+.18+G*.057,.64*fe,.78+G*.119,2.96),s("drum",re,N+.57+G*.14,.36*fe,.76+G*.08)}}}}}return{begin:T,tick:b,contact:P,reset:C,get bus(){return l}}}const j3=.73;function $3(e,t,o){return{word:e,life:t,ink:{beats:o,fall:.17}}}const I2={raise:$3("青竹蜂云剑",L5,[.15,.29,.44,.58,.81]),cast:$3("大庚剑阵",O3,[.14,.34,.57,.86])};for(const[e,t]of Object.entries(l1))I2[e]=$3(t.name,t.hit,[.18,.39,.62,1]);function Mp(e){if(!e)return null;const{phase:t,t:o,kind:n}=e;return t==="hold"?{key:"raise",time:L5+o}:t==="field"?{key:"cast",time:O3+o}:{key:t==="finish"?n:t,time:o}}const Mu=[0,.028,.061,.153,.19,.212,.327,.39,.407,.496,.536,.58,.696,.713,.745,.875,.91,1.038],Fr=[-.88,.62,-.33,.93,-.67,.28],Wr=["cutRush","cutWhizz","cutSnap","cutRasp","cutWhizz","cutRush","cutPierce","cutWhizz","cutSnap"],gm=[.83,1.15,.65,.78,.88,.6,1.27,1.59,.94,.71,1.36,.89,1.65,.64,1.2,.85,1.4,.84],zu=["cutSnap","cutWhizz","cutRush"],If={cutSnap:.075,cutRasp:.073,cutRush:.092,cutWhizz:.123,cutPierce:.117};function mm({gain:e,pan:t,breath:o,sample:n,voices:i,duck:s}){let r,a,c,f;function l(q){a&&(a.gain.setTargetAtTime(0,q,.014),a.gain.setValueAtTime(0,q+.1),r=a=null)}function d(q,z,T,b){const x=t(z,a);return x.pan.setValueAtTime(z,q),x.pan.linearRampToValueAtTime(T,q+b),x}function u(q,z,T,b){const x=e(1,a);return x.gain.setTargetAtTime(0,q+.075,b),n("bladeClash",x,q,z,T,.25,.014),x}function m(q,z){const T=q+.14;if(z(.07)&&(n("unsheathe",d(q,-.32,.22,.21),q,.29,.72,.26,.215),n("cutRush",d(q,.67,-.3,.18),q,.29,.79,.225,.055),n("stamp",a,T,.27,1.46,.18),u(T,.43,.71,.04),n("steelRain",d(T,-.73,.63,.18),T,.23,1.5,.19),n("cutRasp",d(T,-.91,.27,.16),T,.3,1.18,.17,.055)),z(.32)){n("cutRush",d(q,.84,-.18,.22),q,.36,.56,.224,.058),n("stamp",a,T,.29,1.2,.19);const b=u(T,.26,.48,.04);n("steelSustain",b,T+.016,.46,.56,.2)}if(z(.57)){n("unsheathe",d(q,.54,-.42,.26),q,.38,.82,.28,.215),n("cutRush",d(q,-.78,.32,.19),q,.33,.87,.23,.048),n("stamp",a,T,.36,.73,.21),n("drum",a,T,.21,1.06,.22);const b=u(T,.52,.82,.052);n("steelSustain",b,T+.021,.55,.65,.23)}}function p(q,z){z(0)&&(n("bladeClash",a,q,.37,.63),o(a,q,1570,260,.6,.41,.073,.56));for(let T=0;T<Mu.length;T++){const b=Mu[T];if(!z(b))continue;const x=Math.floor(T/Fr.length),P=Di[x].count/Fr.length,w=Fr[T%Fr.length]*(x===1?-1:1),h=q+(c<0?b:b-c),y=d(h,w,-w*.68,.16);T%3===0&&(o(y,h,810,145,.37,.74,.057,.81),n("steelTail",y,h,.19,.68+.32*Math.sin(T*1.31)));for(let A=0;A<P;A++){const S=A===0?Wr[T%Wr.length]:zu[(T+A)%zu.length],M=A?.95+.61*Math.random():gm[T],j=A?.125/Math.sqrt(A):T%3===1?.61:.36;n(S,y,h+A*(.008+.005*Math.random()),j,M,A?.105:.284,If[S])}}}function g(q,z,T){if(r==="silk")for(const[b,x]of[.015,.21,.332,.465,.54,.628,.741].entries()){if(!z(x))continue;const P=b%2?-.83:.83;n(Wr[b],d(q,P,-P,.17),q,.29+.022*b,.82+.08*b,.26,If[Wr[b]])}else if(r==="unity"){if(z(0))for(const b of[-1,1])n("steelRain",d(q,b*.89,0,.77),q,.24,1.47+b*.15,.86);z(T-.41)&&n("cutRush",a,q,.46,.59)}else if(r==="thunder")z(0)&&n("unsheathe",d(q,-.48,.31,.75),q,.36,.82),z(T-.32)&&n("arc",t(.43,a),q,.22,1.7,.16);else if(z(0)&&n("unsheathe",d(q,.45,-.55,.68),q,.33,.58,.81),z(.34)&&n("bladeClash",a,q,.37,.53),z(T-.56)&&n("cutPierce",a,q,.42,.54),z(T-.35))for(let b=0;b<9;b++){const x=Fr[b%Fr.length],P=q+.029*b;n(Wr[b],d(P,x,0,.16),P,.25+.021*b,1.23-b*.081,.26,If[Wr[b]])}}function v(q){switch(r){case"silk":n("cutWhizz",d(q,.77,-.81,.14),q,.48,1.04,.24,.14),n("steel",a,q,.24,1.36,.51);break;case"unity":n("unsheathe",a,q,.46,.7,1.12,.31),n("cutRush",a,q,.49,.64,.38,.098);break;case"thunder":n("arc",a,q,.58,.92),n("roll",t(-.29,a),q+.093,.45,.94);break;case"press":n("steelRain",a,q,.31,.74,.63,.86),n("bladeClash",a,q,.49,.41),n("cutRush",a,q,.46,.61,.57,.127);break}}function k(q){return q.phase==="hold"?Math.floor((q.t+j3)/(2*j3)):q.phase==="field"?Math.floor((q.t+.77)/1.29):0}function C(q,z){const T=Mp(z);if(!T)return l(q);const{time:b}=T;if((r!==T.key||b<c)&&(l(q),r=T.key,a=e(1,i),c=b<.12?-1:b,f=k(z)),b<=c)return;const x=h=>c<h&&b>=h&&b-h<.12,{life:P,ink:w}=I2[r];if(x(0)&&s(q,P+.29,.38),z.phase==="raise"&&m(q,x),z.phase==="cast"&&p(q,x),z.phase==="finish"&&g(q,x,P),w.beats.forEach((h,y)=>{if(!x(h*P))return;const A=y===w.beats.length-1;n("bladeInk",a,q,A&&z.phase==="finish"?.117:.076,[1.22,.86,1.48,1.06,.92][y]),A&&z.phase==="finish"&&v(q)}),z.phase==="hold"||z.phase==="field"){const h=z.phase==="field",y=k(z);if(y!==f&&(h||y>1)){f=y;const A=y%2?-.81:.81,S=[.77,1.1,.89,1.3][y%4],M=d(q,A,-A,.52/S);n(y%2?"cutRush":"cutSnap",M,q,h?.108:.067,S*.62)}}c=b}return{tick:C,reset:l}}const vm={peng:["bronze",73.42,[0,7,12,-5]],brahma:["stamp",65.41,[0,5,7,-5]],dragon:["jade",82.41,[0,3,7,12,-2]],suns:["ignition",87.31,[0,2,5,9,12]],echo:["resonance",73.42,[0,7,12,0]],waste:["woodblock",65.41,[5,3,-2,-5]],devour:["lock",55,[7,3,0,-5]],tempest:["drop",82.41,[0,7,3,-5]],cycle:["lock",73.42,[0,5,7,10,-5]],emperor:["drum",55,[7,5,0,-5]],roar:["gate",61.74,[7,0,3,-5]]},xm={peng:[[.78,"bubbles",.66,.44,-.3],[1.25,"breaker",.69,.92,-.65],[1.82,"sea",1.08,.58,.46],[2.55,"arc",.61,.51,.5],[3.95,"breaker",.69,.79,.67],[3.18,"pressure",.71,.59],[4.26,"roll",.86,.47],[5.12,"arc",.8,.7,-.3]],brahma:[[.96,"bronze",.65,.44],[2.27,"resonance",.8,.5],...Array.from({length:6},(e,t)=>[3.15+t*.4,"pressure",1.42-t*.11,.44+t*.05,(t%2?1:-1)*.61,.51]),[5.89,"roll",.7,.49]],dragon:[[.79,"flint",.94,.44,-.52],[1.43,"arc",.72,.56,.38],[2.4,"boss",.61,.72],[3.34,"steel",.76,.36,.64],[4.7,"arc",.73,.74,-.69]],suns:[[.83,"combustion",.61,.41],...Array.from({length:9},(e,t)=>[1.44+.31*t,"embers",.73+t*.103,.56+.014*t,Math.sin(.698*t)*.85,.58]),[4.76,"ignition",.58,.72],[5.25,"combustion",.87,.69]],echo:[[1.2,"steel",.81,.49,-.69],[2,"combustion",.94,.4],[2.8,"roll",1.14,.6,.74],[4.28,"bronze",.65,.49],[5.49,"arc",.92,.61,-.63],[5.71,"ignition",1,.49],[5.92,"pressure",1.21,.67,.65]],waste:[[.72,"earth",.74,.52],[1.43,"rock",.64,.47,-.47],[2.1,"wood",.63,.56,.61],[2.87,"embers",.72,.42],[3.98,"resonance",.64,.31],[4.43,"arc",.83,.46]],devour:[[.83,"pressure",.61,.39],[1.55,"boss",.57,.69],[2.4,"rock",.72,.42,.68],[3.1,"roll",.69,.52,-.51],[3.94,"earth",.71,.5,.41],[4.88,"lock",.62,.66],[5.33,"rock",.53,.65,-.73],[5.8,"roll",.75,.59,.44],[6.27,"pressure",.79,.56,0,.52],[6.75,"lock",.53,.68,0,.31]],tempest:[[.74,"roll",.71,.42,-.5],[1.62,"boss",.78,.62,.76],[2.31,"breaker",1.04,.48,-.56,.61],[2.95,"lock",1.51,.46],[4.53,"sea",1.59,.64],[4.71,"roll",1.09,.55,.35]],cycle:[[.65,"bronze",.75,.53],[1.54,"roll",.82,.43],[2.06,"steel",.85,.42,-.38,.27],[4.02,"arc",.74,.39,.33,.29]],emperor:[[.85,"boss",.58,.54],[1.73,"bronze",.58,.56],[2.8,"roll",.68,.58],[3.97,"pressure",.74,.78],[4.16,"arc",.57,.72],[5.1,"rock",.58,.87,.32],[5.38,"earth",.68,.69,-.52]],roar:[[.58,"roll",.67,.46],[1.2,"boss",.75,.55],[2.6,"resonance",.59,.63],[3.8,"boss",.53,.81],[4.22,"pressure",.62,.66],[5.23,"pressure",.76,.58],[5.62,"pressure",.58,.47]]};function ym(e,t,o,n,{sample:i,pan:s,mode:r,breath:a,duck:c,sweep:f}){var k,C,q;const{id:l,spec:d}=e,u=e.target||e.water,[m,p,g]=vm[l],v=l==="waste";o(.025)&&(c(t,.68,.48),r(n,t,p,1.12,.096,.084,2.5,.19),a(n,t,910,159,.51,.17,.044));for(let z=0;z<g.length;z++){if(!o(d.ink.beats[z]*d.life))continue;const T=2**(g[z]/12),b=z===g.length-1;i(m,n,t,b?.69:.52+z*.025,.89*T,v?1.93:.91),r(n,t,p*T*(v?2:1),v?1.84:.72,b?.15:.11,.008,v?1.07:2.22,.074),!v&&!b&&i("stamp",n,t+.008,.26,.91+T*.16,.3)}for(const[z,T,b,x,P=0,w]of xm[l]){if(!o(z))continue;const h=s(P,n);i(T,h,t,x,b,w),l==="brahma"&&T==="pressure"&&r(h,t,p*b,.32,.14,.004,3.7,.06)}if(l==="cycle")for(const{at:z,windup:T,side:b,force:x,final:P}of Nc){const w=.42*b;if(o(z-T*.69)){const y=T*.71;a(f(w*1.4,0,y),t,310,2600,y,.27*x,y*.66,.048)}if(!o(z))continue;const h=s(P?0:w,n);i("rock",h,t,.55*x,2.12-.91*x,P?.31:.135),i("steel",h,t+.012,.26*x,1.4+.21*b-.37*x,.11),P||(r(h,t+.008,124-58*x,.214,.21*x,.003,5.1,.052),i("drum",h,t+.026,.36*x,1.7-.63*x,.16))}if(o(.52)){const z=d.page==="avatar"?1:-1;a(f(-.54*z,.61*z,1.23),t,130,v?1220:2650,1.7,.27,1.01,.61),r(n,t,p*.73,2.41,.091,1.19,.49,1.01)}if(o(d.life*.39)){const z=l==="devour";for(const T of[-1,1]){const b=f(T*.88,z?0:-T*.65,1.15);a(b,t,z?2500:330,z?71:1610,1.74,v?.14:.27,.94,.66),r(b,t,p*1.5+T*.64,1.96,.075,.67,z?2:.59,.72)}}if(l==="peng"){if(o(1.23)){for(const z of[1,1.5,2.01])r(n,t,84*z,2.05,.133/z,.38,.38,.71);a(n,t,65,750,1.19,.5,.29,.64)}if(o(2.54)||o(3.94))for(const z of[-1,1]){const T=f(0,z*.94,.53);a(T,t,154,4200,.91,.48,.18,.55),i("pressure",T,t,.47,.68,.71)}if(o(4.44)){const z=f(-.83,.78,.89);r(z,t,153,1.08,.103,.47,4.9,.73),a(z,t,4920,188,1.21,.48,.73,.69)}}if(l==="devour"){o(1.56)&&c(t,5.65,.115);for(let z=0;z<7;z++){if(!o(1.74+z*.646))continue;const T=f(z%2?-.97:.97,0,.83),b=(k=e.harvest)!=null&&k.buildings&&z%3===1?"gate":(C=e.harvest)!=null&&C.trees&&z%3===2?"wood":(((q=e.inflow)==null?void 0:q.water)??+u*12)>5?"breaker":"rock";i(b,T,t,.53+.046*z,.62+.069*z,1.21),a(T,t,126+z*22,2400+z*170,1.05,.28,.65,.89),r(T,t,47+z*8,1.32,.132,.54,.66,.84)}if(o(5.97))for(const z of[-1,1]){const T=f(.87*z,0,.86);r(T,t,337+z*2,1.09,.085,.92,.18,.98),a(T,t,6700,96,1.18,.41,.83,.76)}if(o(7.2)){r(n,t,31,.94,.32,.008,6.8,.15),i("combustion",n,t+.042,.81,.6,.94);for(const z of[-1,1]){const T=f(0,z*.96,.45);i("gate",T,t+.084,.69,.48,.72),a(T,t+.08,121,920,.79,.57,.14,.73)}}o(7.87)&&(c(t,1.1,.016),n.gain.setTargetAtTime(.06,t,.067)),o(8.92)&&(n.gain.setTargetAtTime(.85,t,.12),i("roll",n,t,.6,.57,1.7),i(u?"breaker":"rock",s(-.47,n),t+.24,.44,.67,1.14))}if(l==="tempest"&&o(2.95)&&c(t,1.44,.036),l==="roar"&&o(3.8)||l==="dragon"&&o(2.4)){for(const z of[1,1.52,2.07,3.17,4.43])r(n,t,51*z,1.79,.157/Math.sqrt(z),.21,2.6,.71);a(n,t,1340,156,1.47,.61,.089,3.14)}if(o(d.life-.85)){const z=f(-.57,.14,.79);r(z,t,p*1.51,.83,.12,.65,.43,.69),a(z,t,175,3270,.82,v?.24:.41,.64,.67)}if(o(d.life-.13)&&c(t,.19,.04),o(d.life)){c(t,1.13,.16),r(n,t,35+d.r*.077,1.5,.241,.006,4.21,.101),i("pressure",n,t,.69,65/d.r+.29),i(u?"sea":e.material==="gate"?"gate":"earth",n,t+(l==="cycle"?.098:.021),.79,.78),i("drum",n,t+.036,.55,.68,.68),a(n,t+.026,3380,93,.92,.45,.014,.64);for(const z of[-1,1]){const T=f(.04*z,.91*z,.7);i(u?"breaker":"rock",T,t+.13+z*.055,.61,.8+z*.11,1.74),a(T,t+.13,142,2740,1.8,.27,.49,.6)}}l!=="devour"&&o(d.life+.73)&&(i(u?"bubbles":"roll",s(-.26,n),t,.48,.72,1.93),i(v?"sunBell":"resonance",s(.4,n),t+.16,.26,.68,1.98),r(n,t,p*2,2.26,.064,.029,1.041,.22))}function wm({gain:e,voices:t,duck:o,sample:n,mode:i,breath:s,pan:r}){let a,c,f,l;function d(v){a&&a.gain.setTargetAtTime(0,v,.012),a=null}function u(v,k,C,q){const z=r(k,a);return z.pan.setValueAtTime(k,v),z.pan.linearRampToValueAtTime(C,v+q),z}function m(v,k,C){v==="dawn"?(n("sunBell",a,k,C?.42:.36,C?1.5:1),i(a,k,C?110:146.83,.79,.08,.022,1.53,.073),s(a,k,1720,360,.41,.14,.034)):v==="tide"?(n("drop",a,k,[.57,.67,.71,.8][C],[.86,1.12,1.47,.74][C]),n("drum",a,k,.35+C*.047,.91+C*.075,.55)):(n("lock",a,k,[.48,.54,.66][C],[1.37,1.08,.78][C]),i(a,k,[196,146.83,98][C],.41,.14,.004,1.86,.039))}function p(v,k,C){if(C(.02)&&(n("bronze",a,v,.27,.76,1.63),s(a,v,1520,142,.74,.22,.14)),C(.48)){const z=u(v,-.72,.8,1.42);s(z,v,224,3150,1.62,.37,.79,.62),i(a,v,146.83,1.93,.109,.56,.38,1.22)}if(C(1.28)){n("resonance",r(.29,a),v,.29,.89,1.5);for(const z of[-1,1]){const T=u(v,0,z*.8,.96);i(T,v,220+z,1.82,.047,.91,.67,.93),s(T,v,232,2400,1.39,.24,.83)}}if(C(2.27)){for(const z of[-1,1]){const T=u(v,z*.85,0,.59);s(T,v,2760,118,.75,.26,.48,.73),i(T,v,294+z,1.28,.063,.38,1.51,.51)}i(a,v,73.42,1.12,.122,.57,2,.56)}C(4.04)&&(i(a,v,73.42,.51,.138,.36,3.11,.36),s(a,v,270,3210,.49,.35,.36,.72));const q=z=>k.ground?k.ground[z]<=0:k.water;if(C(k.spec.life)&&(n("arc",a,v,.46,.84,.29),i(a,v,62,.57,.18,.005,4.3,.092),s(u(v,.65,-.65,.29),v,318,5100,.36,.48,.192)),C(s3(550))&&q(11)&&n("sea",a,v,.36,1.17,.4),C(4.95))if(o(v,1.34,.18),n("arc",a,v,.78,.67),n("pressure",a,v,.73,.85),n("drum",a,v+.019,.57,.72),q(7)){n("sea",a,v+.034,.73,.71);for(const z of[-1,1]){const T=u(v,z*.04,z*.96,.56);n("breaker",T,v+.058+z*.035,.86,.88+z*.11,1.78),s(T,v,3050,172,1.12,.44,.09,.59)}}else n("rock",a,v+.026,.64,.73);if(C(s3(150))&&q(3)){n("sea",a,v,.65,.92,1.57);for(const z of[-1,1]){const T=u(v,.91*z,.14*z,1.19);n("bubbles",T,v,.44,.98+z*.16),n("breaker",T,v+.16+z*.09,.46,1.03-z*.16,1.65)}}C(k.spec.release)&&(n("roll",r(-.34,a),v+.08,.38,.79,2.61),i(a,v,293.66,2.68,.072,.041)),C(6.73)&&n("resonance",r(.4,a),v,.29,.59,1.61)}function g(v,k){if(!k)return c=null,d(v);(!a||c!==k)&&(d(v),c!==k&&(l=-1),c=k,a=e(.85,t),f=k.marks.length,k.id==="dawn"&&k.t<k.spec.life&&o(v,k.spec.life-k.t,.28),k.id==="still"&&k.t>=.45&&k.t<5.75&&o(v,5.75-k.t,.03),k.id==="devour"&&(k.t>=1.56&&k.t<7.07?o(v,7.07-k.t,.115):k.t>=7.07&&k.t<7.2?o(v,7.2-k.t,.04):k.t>=7.2&&k.t<7.87?o(v,7.87-k.t,.16):k.t>=7.87&&k.t<8.92&&(o(v,8.92-k.t,.016),a.gain.setValueAtTime(.06,v))));const C=l;l=Math.max(l,k.t);const q=T=>C<T&&Jr(k,T)&&k.t-T<.12;if(k.spec.page)return ym(k,v,q,a,{sample:n,pan:r,mode:i,breath:s,duck:o,sweep:(T,b,x)=>u(v,T,b,x)});const z=(T,b=1)=>{o(v,.91,.22),i(a,v,T,1.47,.24*b,.006,3.75,.11),n("drum",a,v+.015,.66*b,.73),n("resonance",a,v+.048,.48*b,.65),s(a,v+.01,3600,85,.83,.38*b,.015)};for(const[T,b]of k.spec.ink.beats.entries())q(b*k.spec.life)&&m(k.id,v,T);if(k.id==="tide"){q(.024)&&(o(v,.81,.16),i(a,v,45,3.6,.14,.45,1.9,1.4));for(const[T,b]of[.8,1.19,1.3,1.54,1.7].entries()){if(!q(b))continue;const x=r((T%2?-1:1)*(.12+T*.18),a);s(x,v,113,2470,1.82,.32,.38,.48),i(x,v,74-T*6,1.21,.13,.04,1.83,.27)}for(const[T,b]of[1.67,2.08,2.48,2.86,3.22].entries()){if(!q(b))continue;const x=r((T%2?1:-1)*(.81-.18*T),a);s(x,v,155,3200+T*400,.94,.17+.036*T,.32,.68),i(x,v,77+T*22,.98,.064,.32,.52,.4)}if(q(3.45)){n("resonance",a,v,.56,.68),s(a,v,2850,74,.91,.46,.68,.78),i(a,v,54,1.16,.135,.74,3.6,.77);for(const T of[1,2.03,2.74])i(a,v,145*T,2.13,.104/T,.012)}if(q(4.32)&&s(a,v,80,1950,1.07,.58,.7),q(5.45)&&o(v,.23,.035),q(5.6)&&z(37),q(6.12))for(const T of[-1,1])s(r(T*.75,a),v,231,3645,2.68,.31,.49)}else if(k.id==="dawn")p(v,k,q);else{for(q(.45)&&(o(v,5.28,.03),n("resonance",a,v,.34,1.67,.22),i(a,v,49,.63,.21,.003,3.77,.07));f<k.marks.length;){const T=[440,554,659][f++];n("steel",a,v,.37,T/349,.29),i(a,v,T,1.14,.095,.01,1.4,.042);const b=r([-.55,.52,0][f-1],a);i(b,v,T/5,1.05,.12,.016,2.5,.19),s(b,v,3200,190,.7,.26,.027)}if(q(5.75)){n("steel",a,v,.65,1.87),z(57,.83);for(let T=0;T<k.marks.length;T++)n("arc",a,v+T*.059,.48,1.47-T*.2)}}}return{tick:g,reset:d}}const bm={sleeve:[.5,.16],wrist:[.68,.14],finger:[1,.155],handClap:[1,.235],palmWind:[.64,.175]},km={dawn:[1,1.03],tide:[.8,1.15],still:[1.29,.85],nine:[1.42,.65],rift:[1.15,.86],rain:[1.13,1],seal:[.78,1.02],nova:[1.09,.96],stars:[1.28,1],great:[.96,1.12],heaven:[.9,1.1],lotus:[1.08,.95],palm:[.87,.92],peng:[.93,1.1],brahma:[.78,1.14],dragon:[1.1,1.1],suns:[.9,1.03],echo:[.95,1.11],waste:[.84,1.08],devour:[.77,1.12],tempest:[1.15,1.09],cycle:[.91,1.14],emperor:[.8,1.16],roar:[.78,1.09]},Rf=new WeakMap,Su=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]),Mm=new Set(["sword","ring","star","three","pair","trine","four"]),Qf=(e,t)=>Mm.has(t[6])&&(e==null?void 0:e[6])!==t[6];function zm(e,t){if(Rf.has(e))return Rf.get(e);const[o,n]=km[t]??[1,1],i=[];for(let s=1;s<e.length-1;s++){const[r,a,c]=e[s],f=e[s][8],[l,d,u]=e[s-1];if(f==="hold"||!f&&d===a&&u===c)continue;const m=d?Su(d,a):0,p=u?Su(u,c):0,g=t==="palm"&&r>=.15&&r<=.48,v=g||Qf(d,a)||Qf(u,c),k=f??(v?"finger":Math.max(m,p)>.37?"sleeve":"wrist"),C=k==="finger"?!g&&!Qf(u,c):m>p,[q,z]=C?[d,a]:[u,c],[T,b]=bm[k],x=k==="handClap"?0:Math.min(1.22,Math.abs(m-p)*4+.35),P=Math.min(1.12,o*(k==="handClap"?1:.93+z[1]*.29));i.push({at:l+T*(r-l),name:k,hand:C?0:1,pitch:P,gain:n*b*(g?.67:1),from:((q==null?void 0:q[0])??0)*x,to:z[0]*x})}return Rf.set(e,i),i}function Au({dry:e,gain:t,pan:o,sample:n}){let i,s,r=0;function a(f,l=!1){s&&s.gain.setTargetAtTime(0,f,.012),s=null,l||(i=null)}function c(f,l,d=1,u=!1){var C;const m=(l==null?void 0:l.spell)&&F6(l.spell,l.stage);if(!m){i&&a(f);return}const{spell:p,phase:g}=l;(m!==i||g<r)&&(a(f),i=m,r=g>.12?g:0);const v=r;if(r=g,u||l.hideHands||g<=v||g-v>.12)return;const k=zm(m,p);for(let q=k.length-1;q>=0;q--){const z=k[q];if(z.at>g)continue;if(z.at<=v)return;let T=((C=l.handFocus)==null?void 0:C.call(l,z.hand,l.silhouette))??1;if(z.name==="handClap"&&l.handFocus&&(T=Math.min(T,l.handFocus(1-z.hand,l.silhouette))),!T)return;s??(s=t(1,e));const b=o(z.from*d,s);b.pan.setValueAtTime(z.from*d,f),b.pan.linearRampToValueAtTime(z.to*d,f+.081/z.pitch),n(z.name,b,f,z.gain*T,z.pitch);return}}return{tick:c,reset:a}}const P3=[{word:"一指囚天地",cue:"一指",life:1.75,r:42,power:.82,scale:.67},{word:"二指碎山河",cue:"二指",life:2.15,r:57,power:1.12,scale:.76},{word:"三指灭生灵",cue:"三指",life:2.55,r:76,power:1.56,scale:.88},{word:"四指破苍穹",cue:"四指",life:3.25,r:103,power:2.12,scale:1.02},{word:"五指动乾坤",cue:"五指",life:5,r:145,power:3.25,scale:1.2}].map((e,t)=>Object.freeze({...e,stage:t+1,name:t===4?"大荒囚天掌":"大荒囚天指"}));function Sm(){let e=0;return{get next(){return P3[e]},land(t){t.kind==="palm"&&t.stage===e+1&&(e=(e+1)%P3.length)},reset(){e=0}}}const _f=e=>e==="lotus"||e==="palm";function Am({ctx:e,dry:t,gain:o,pan:n,filter:i,mode:s,breath:r,sample:a,qin:c,hz:f}){let l;const d=b=>Math.max(0,Math.min(1,b));function u(b){if(!l)return;const x=l.gate.gain;x.cancelScheduledValues(b),x.setTargetAtTime(0,b,.004),x.setValueAtTime(0,b+.031),l=null}function m(b,x){u(x);const P=o(.92,t),w=o(1,P);for(const[h,y,A]of[[.086,-.65,.214],[.158,.77,.152],[.34,-.35,.077]]){const S=e.createDelay(.5);S.delayTime.value=h,w.connect(S),S.connect(i("lowpass",4300,.4,n(y,o(A,P))))}l={kind:b,bus:w,gate:P,phase:-1,landed:!1,stage:5}}function p(b,x,P,w,h=1.47){const y=f(P);s(b,x,y,h,.082*w,.005,1.035,.042),s(b,x+.003,2.009*y,h*.83,.036*w,.011,1.005,.038),s(b,x+.011,2.014*y,h*.69,.018*w,.015),s(b,x,y*3.71,h*.46,.013*w,.004),r(b,x,4500,1060,.088,.072*w,.002,1.3)}function g(b,x,P,w,h){s(b,x,P,h,.177*w,.009,2.12,.127),s(b,x+.042,P*1.51,h*.91,.067*w,.043,1.64,.308),r(b,x+.02,357,83,h,.53*w,.036,.53)}function v(b,x){const{kind:P,stage:w,bus:h,gate:y}=l,A=P==="lotus",S=x===Qt[P].ink.beats.length-1;if(A){const M=[1.14,.96,1.03,.87][x],j=[.64,.78,.87,.92][x];if(a("flint",y,b,.3,M*1.46,.136),a("ignition",i("lowpass",1500,.55,y),b,j,M,S?.17:.61),S)return;const $=n(-.24,h),V=f([7,4,0][x]);s($,b+.013,V,.94,.15,.029,1.93,.157),r($,b+.018,760,113,.62,.54,.048,.54),x<2&&a("embers",$,b+.041,.38,M,.45,.23)}else{const M=[1.22,1.09,1.15,1,.94][x]-w*.052,j=[.47,.41,.52,.6,.72][x]+.061*w;if(a("flint",y,b,.24+.021*w,M*.78,.19),a("stamp",y,b,j,M,S?.17:.25+w*.063),S)return;const $=n(x<2?-.32:.32,h);a("rock",$,b+.011,.58*j,M,.16+w*.049),s($,b+.025,83*M,.42+w*.09,.16*j,.014,1.67,.085)}}function k(b,x,P){const{kind:w,stage:h,bus:y}=l,{beats:A,fall:S}=Qt[w].ink,M=w==="lotus",j=M?Qt.lotus.life:P3[h-1].life;for(const[$,V]of A.entries())P<V&&x(V-S/j)&&(y.gain.setTargetAtTime(.42,b,.018),y.gain.setTargetAtTime(1,b+S,.072),r(l.gate,b,M?185:640,M?980:136,S,.31,S*.67,.58)),$<A.length-1&&x(V)&&v(b,$)}function C(b,x,P){P(0)&&(g(b,x,61,.7,1.55),c(x,12,.95,-1.89,b,-.27));for(const w of[-1,1])if(P(w<0?.026:.108)){const h=n(.12*w,b);h.pan.setValueAtTime(.12*w,x),h.pan.linearRampToValueAtTime(.83*w,x+.55),h.pan.linearRampToValueAtTime(.05*w,x+1.18),r(h,x,156,2310,1.37,.37,.519,.41),a("embers",h,x,.39,w<0?.81:1.21,1.42),p(h,x+.04,w<0?19:26,.91),s(h,x,w<0?147:220,1.53,.067,.83,.645,.81)}if(P(.257)){for(const w of[-1,1]){const h=n(w*.62,b);s(h,x,293.66+w*1.1,1.05,.063,.672,.49,.621),r(h,x,248,3290,1.09,.18,.815,.9)}g(b,x,55,.62,1.22)}for(const[w,h]of[19,24,28,31,36].entries())P(.296+.038*w)&&p(n(Math.sin(w*2.23)*.54,b),x,h-12,.36,.85);if(P(.47)&&(r(b,x,3020,145,.392,.48,.301,.52),s(b,x,73.42,.406,.102,.293,5.1,.293),s(b,x,1760,.34,.031,.271,.383,.274)),P(Qt.lotus.ink.beats[2])){a("combustion",b,x,.712,1.28,.886),a("embers",b,x+.026,.585,1.37,.78),r(b,x,4910,217,.834,.467,.069,.61);for(const w of[-1,1]){const h=n(w*.1,b);h.pan.setValueAtTime(.1*w,x),h.pan.linearRampToValueAtTime(.84*w,x+.43),s(h,x+.03,148+w,1.04,.073,.081,4.83,.785),r(h,x+.12,263,2270,.9,.25,.67,.43)}}for(let w=0;w<6;w++){const h=.603+w*(.089-.004*w);if(!P(h))continue;const y=w%2?-.74:.74,A=n(y,b);A.pan.setValueAtTime(y,x),A.pan.linearRampToValueAtTime(-y,x+.29-.016*w),r(A,x,820+330*w,4360+410*w,.298,.103+w*.019,.079,1.18)}if(P(.802)){for(const[w,h]of[21,31,36,40,45].entries())p(n(Math.sin(w*1.92)*.68,b),x+.039*w,h,.61,.96);r(b,x,611,109,.761,.39,.19,.56),s(b,x,54,.748,.129,.13,1.95,.59)}}function q(b,x,P,w){const h=.59+w*.093,y=w===5;P(0)&&(c(x,7-(w-1)%2*7,.91*h,-1.4,b,.14),g(b,x,79-5*w,.72*h,1.48),r(b,x,182,1622,y?.83:.436,.26*h,.147,.77));for(let A=0;A<w;A++){if(!P(y?.16+.08*A:.156+.33*A/w))continue;const S=n((A-(w-1)/2)*.273,b);p(S,x,[7,9,12,14,19][A],h*.57,1.66),a("boss",S,x+.012,.47*h,1.13-.087*A,.667),s(S,x+.025,88-10*A,.88,.091*h,.009,2.98,.097)}if(P(.52)){const A=[0,.34,.42,.53,.688,.78][w];for(const S of[-1,1]){const M=n(S*.687,b);s(M,x,59+.41*S,A,.123*h,A*.83,3.14,A*.82),r(M,x,197,1950,A,.29*h,A*.84,.52)}y&&(a("roll",b,x,.62,.736,1.137,.052),a("drum",b,x+.061,.67,.926),a("drum",b,x+.49,.47,.816,.28))}if(P(.754)){const A=[0,.42,.51,.62,.798,1.18][w],S=n(-.33,b);S.pan.setValueAtTime(-.33,x),S.pan.linearRampToValueAtTime(.12,x+A*.68),s(S,x,39,A,.162*h,A*.56,7.8,A*.83),r(S,x,3400,134,A,.574*h,.044,.56),a("drum",b,x+.01,.584*h,1.34-w*.066,A),y&&(c(x+.035,0,.85,-1.34,b,.32),r(b,x+.136,1370,63,.977,.595,.66,.4))}}function z(b,x){if((l==null?void 0:l.kind)!==b||l.landed)return;l.landed=!0;const{bus:P,stage:w}=l,h=b==="lotus",y=h?.98:.48+.109*w;v(x,Qt[b].ink.beats.length-1);for(const[A,S]of(h?[24,19,16,12]:[7,12,19]).entries())p(n(Math.cos(A*2.4)*.548,P),x+.114+.097*A,S,.39*y,2.45);!h&&w===5&&a("bronze",P,x+.122,.38,.746,3.07)}function T(b,x,P=!1){const{ritual:w,phase:h=0,landing:y=0,stage:A=5}=x;if(P&&w&&!y&&h<1&&(m(w,b),l.phase=h),!l)return;if(w!==l.kind||!l.landed&&h<l.phase-.08&&y<=0){u(b);return}if(y>0&&z(w,b),l.landed)return;const S=d(h),M=l.phase;l.phase=Math.max(M,S),l.stage=Math.max(1,Math.min(5,Math.round(A)||5));const j=$=>M<$&&$<=S&&S-$<.145;k(b,j,S),w==="lotus"?C(l.bus,b,j):q(l.bus,b,j,l.stage)}return{begin:m,impact:z,cancel:u,tick:T}}const Tm=73.41619198,Hs=e=>Tm*2**(e/12),ts=e=>Math.max(0,Math.min(1,e)),ht=(e,t)=>e+Math.random()*(t-e),Tu=[[[0,12,1],[3,19,.56],[4.5,21,.51,-1.8],[7,24,.88],[11.5,16,.59],[13,14,.5],[16,12,.64]],[[0,7,.85],[4,14,.65],[6,16,.91,-1.7],[10,12,.67],[14,9,.54],[14.6,7,.61]],[[0,0,.88],[3,12,.52],[6,16,.69],[7.5,19,.63],[9,26,.44,-1.2],[10,24,.75],[15,21,.5]],[[0,19,.84],[3,16,.52],[6.5,14,.62],[8,16,.69,-1.97],[12,12,.72],[17,7,.4]],[[0,9,.78],[2,16,.48],[5,21,.65],[6,19,.57],[10,26,.52],[11,28,.65,-1.9],[14,24,.54]],[[0,21,.82],[4,16,.65],[5,14,.52],[8,7,.8],[12,12,.51],[14,14,.55,-1.32]],[[0,4,.77],[3,12,.43],[4,16,.57],[7,19,.59],[9,21,.58],[12,16,.49],[14,14,.49],[17,9,.48]],[[0,7,.85],[5,14,.48],[7,12,.78],[12,0,.93],[12.3,12,.53]]],qu={step:.14,land:.18,summon:.16,unfurl:.16,fold:.13,rift:.2,select:.055,water:.4,waterStep:.08,break:.25,slash:.2,wingSpin:.28,wingCatch:.28,dragonCall:.55,dragonSeat:.26,dragonLeap:.24,dragonTail:.36,zhaoyeRise:.16,zhaoyeBreak:.16,zhaoyeGlide:.16,zhaoyeSettle:.16,dash:.16,swordRush:.16,swordJet:.16,lunge:.16,clock:1.1,aim:.38,nine:.26,rain:.56,hit:.097,hurt:.36,expose:.97,win:1.9,fail:1.9,thunder:.56};function qm(e){let t,o,n,i,s,r,a,c,f,l,d,u,m,p,g,v,k,C,q,z=!1,T=0;const b=()=>z?Math.max(T,i.currentTime):i.currentTime;let x=!1,P=0,w=0,h=0,y=0,A=0,S=0,M=0;const j=Object.create(null);function $(H,ee){const U=i.createGain();return U.gain.value=H,ee&&U.connect(ee),U}function V(H,ee,U,ae){const R=i.createBiquadFilter();return R.type=H,R.frequency.value=ee,R.Q.value=U,ae&&R.connect(ae),R}function D(H,ee){if(typeof i.createStereoPanner!="function")return $(1,ee);const U=i.createStereoPanner();return U.pan.value=H,U.connect(ee),U}function Q(){const H=i.sampleRate,ee=i.createBuffer(2,Math.ceil(H*3.68),H);for(let U=0;U<2;U++){const ae=ee.getChannelData(U);let R=0,ke=0;for(let Y=Math.floor(.047*H);Y<ae.length;Y++){const de=Y/H;R+=.36/(1+2.42*de)*(ht(-1,1)-R),ke+=.16*(R-ke),ae[Y]=(R*.6+ke*.4)*Math.exp(-1.32*de)*Math.min(1,(de-.047)*17)}[.018,.033,.058,.094,.145,.192].forEach((Y,de)=>{ae[Math.round((Y+ht(.001,.008))*H)]+=(de%2?-1:1)*1.45/(1+.33*de)})}return ee}function _(){s=$(0,i.destination),m=X8(i);const H=i.createWaveShaper();H.curve=Float32Array.from({length:2049},(R,ke)=>{const Y=ke/1024-1,de=Math.abs(Y);return de<.64?Y:Math.sign(Y)*(.64+.29*Math.tanh((de-.64)/.29))}),H.connect(s);const ee=i.createDynamicsCompressor();ee.threshold.value=-12,ee.knee.value=10,ee.ratio.value=6,ee.attack.value=.003,ee.release.value=.235,ee.connect(H),r=V("highpass",29,.68,ee),a=i.createConvolver(),a.buffer=Q(),a.connect(V("lowpass",5100,.47,V("highpass",145,.66,$(.84,r)))),c=$(.94,r),f=$(.56,r),l=$(1,r),c.connect($(.34,a)),f.connect($(1.22,a)),l.connect($(.36,a)),d=i.createBuffer(1,Math.floor(i.sampleRate*5.8),i.sampleRate);const U=d.getChannelData(0);for(let R=0;R<U.length;R++)U[R]=ht(-1,1);v=dm({ctx:i,noise:d,air:l,filter:V,gain:$,pan:D}),u=[-1,1].map((R,ke)=>{const Y=i.createBufferSource();Y.buffer=d,Y.loop=!0;const de=$(0,D(R*.64,l)),me=V("bandpass",240+ke*42,.63,de);Y.connect(me),Y.connect(V("bandpass",1200+ke*195,1.4,$(.105,de)));const Ke=$(0,D(R*.86,l)),ut=$(0,D(R*.6,l));Y.connect(V("bandpass",1130+ke*249,.62,Ke)),Y.connect(V("bandpass",6480+ke*43,.76,$(.27,Ke))),Y.connect(V("bandpass",136+ke*12,.75,ut)),Y.connect(V("bandpass",1460+ke*52,.85,$(.25,ut)));const at=$(0,D(R*.84,l)),_0=V("bandpass",ke?431:620,ke?3.3:7.4,at);Y.connect(_0),Y.connect(V("bandpass",ke?3720:2450,ke?1.4:2.7,$(ke?.237:.172,at)));const Tt=$(0,D(R*.39,l)),it=V("bandpass",74,.91,Tt);Y.connect(it);const Yt=$(0,D(R*.81,l));return Y.connect(V("bandpass",3170+ke*413,.66,Yt)),Y.connect(V("bandpass",871+ke*97,1.1,$(.44,Yt))),Y.start(0,2.33*ke),{bed:de,peak:me,foam:Ke,rush:ut,edge:at,wake:_0,bass:Tt,rumble:it,rain:Yt}});const ae={gain:$,pan:D,filter:V,mode:le,breath:se,sample:N,qin:ze,hz:Hs};t=Am({ctx:i,dry:r,...ae}),o=hm({voices:c,duck:ne,...ae}),g=Au({dry:r,gain:$,pan:D,sample:N}),n=mm({voices:c,duck:ne,...ae}),p=wm({voices:c,duck:ne,...ae}),h=i.currentTime+.16}function F(H){var ae;const ee=globalThis.AudioContext||globalThis.webkitAudioContext,U=H!=null&&H.createGain?H:e;if(!(!ee&&!U))try{if(!i){if(U)i=U;else try{i=new ee({latencyHint:"interactive"})}catch{i=new ee}z=typeof i.startRendering=="function",_(),s.gain.setTargetAtTime(x?0:.86,b(),.019)}if(!z&&i.state==="suspended"){const R=(ae=i.resume)==null?void 0:ae.call(i);R&&typeof R.catch=="function"&&R.catch(()=>{})}}catch(R){console.warn("音频初始化跳过",R),i=null}}function B(){i&&t.cancel(b())}function O(){if(!q)return;const H=b();q.gain.setTargetAtTime(0,H,.027),q=null,ne(H,.05,1)}function K(H,ee,U,ae){for(const R of[-1,1]){const ke=D(R*.54,H);for(const Y of[1,2,3,4,6,8]){const de=U*Y*(1+R*.0028);le(ke,ee,de,ae+2.85,.039/Y**.7,ae,.971,ae)}}}function Z(H=!1){if(H||(k=null),!i)return;const ee=b();v.stop(ee),O(),t.cancel(ee),o.reset(ee),g.reset(ee,H),n==null||n.reset(ee),p==null||p.reset(ee);for(const U of["hit","rain","nine","rift","slash"])delete j[U];ne(ee,.05,1)}function te(H){H?Z(!0):x&&k&&(t.tick(b(),k,!0),o.tick(b(),k,!0)),x=!!H,i&&s.gain.setTargetAtTime(x?0:.86,b(),.019)}function ye(H,ee,U,ae,R){const ke=$(0,H);return ke.gain.setValueAtTime(0,ee),ke.gain.linearRampToValueAtTime(R,ee+ae),ke.gain.exponentialRampToValueAtTime(12e-6,ee+U),ke.gain.linearRampToValueAtTime(0,ee+U+.01),ke}function le(H,ee,U,ae,R,ke=.004,Y=1,de=.075){const me=i.createOscillator();me.frequency.setValueAtTime(U*Y,ee),Y!==1&&me.frequency.exponentialRampToValueAtTime(U,ee+de),me.connect(ye(H,ee,ae,ke,R)),me.start(ee),me.stop(ee+ae+.015)}function se(H,ee,U,ae,R,ke,Y=.008,de=1){const me=i.createBufferSource();me.buffer=d;const Ke=V("bandpass",U,de,ye(H,ee,R,Y,ke));Ke.frequency.setValueAtTime(U,ee),Ke.frequency.exponentialRampToValueAtTime(ae,ee+R*.78),me.connect(Ke),me.start(ee,ht(.05,1.45)),me.stop(ee+R+.016)}function ze(H,ee,U,ae=0,R=f,ke=-.12){const Y=D(ke+ht(-.08,.08),R),de=Hs(ee)*ht(.999,1.001),me=ht(3.9,4.62)*(1-ee*.013),Ke=ht(.138,.227),ut=ae?2**(ae/12):1.012;for(let at=1;at<=7;at++){const _0=.139*U*Math.abs(Math.sin(at*Ke*Math.PI))/at**1.13;le(Y,H,de*at*(1+24e-5*at*at),me/at**.74,_0,.004,ut,ae?.278:.052)}le(Y,H+.003,de*2.009,1.92,.012*U,.016,ut,ae?.278:.055),se(Y,H,3150,1100,.105,.048*U,.002,.89),se(Y,H,405,165,.244,.104*U,.003,1.64)}function we(H,ee,U=0){const ae=Hs(U),R=D(-.075,c),ke=[[1,.153,4.15],[1.006,.043,3.7],[1.492,.057,3.47],[2.012,.09,5.06],[2.018,.059,4.68],[2.437,.038,2.76],[3.049,.032,3.6],[4.27,.022,2.31],[5.344,.017,1.98],[6.89,.009,1.28],[8.71,.008,.96],[11.29,.006,.48]];for(const[Y,de,me]of ke)le(R,H,ae*Y,me,de*ee,.006+.009/Y,1.012,.096);se(R,H,903,160,.48,.31*ee,.005,1.1),le(R,H,59,.57,.126*ee,.009,1.87,.105)}function fe(H,ee,U,ae){le(H,ee,U,.53,.15*ae,.004,3.32,.069),le(H,ee,U*.78,.81,.074*ae,.013,1.53,.094),se(H,ee,1300,116,.38,.263*ae,.002,.69)}function N(H,ee,U,ae,R=1,ke=1/0,Y=0){if(!m[H])return;const de=i.createBufferSource();de.buffer=m[H],de.playbackRate.value=R;const me=$(ae,ee);de.connect(me);const Ke=U+Math.min(ke,(de.buffer.duration-Y)/R);Y&&(me.gain.setValueAtTime(0,U),me.gain.linearRampToValueAtTime(ae,U+.005)),me.gain.setValueAtTime(ae,U+(Ke-U)*.66),me.gain.exponentialRampToValueAtTime(1e-5,Ke),de.start(U,Y),de.stop(Ke+.005)}function ne(H,ee,U=.39){for(const[ae,R]of[[f,.56],[l,1]])ae.gain.cancelScheduledValues(H),ae.gain.setTargetAtTime(R*U,H,.039),ae.gain.setTargetAtTime(R,H+ee,.47)}function ie(H="nine",ee="earth",U=0,ae=0,R={}){!i||x||o.contact(H,ee,Number.isFinite(U)?U:0,Number.isFinite(ae)?ae:0,R,b())}function ue(H,ee){if(!i||x||o.begin(H,b()))return;if(H==="lotus"||H==="palm")return ne(b(),1.54,.25),t.begin(H,b());if(H==="lotusImpact"||H==="palmImpact")return t.impact(H.slice(0,-6),b()+.004);if(!Object.hasOwn(qu,H))return;const U=b()+.005;if(U-(j[H]??-10)<qu[H])return;j[H]=U,["clock","thunder","expose","hurt","win","fail"].includes(H)&&ne(U,.58);const ae=["nine","rain","hit","rift","slash"].includes(H)?o.bus:c;if(H==="waterStep"){const Y=Math.sign((ee==null?void 0:ee.side)||0),de=ts((ee==null?void 0:ee.impact)||0),me=ht(.965,1.035)-.105*de;N(Y<0?"waterStepL":"waterStepR",D(Y*.13,ae),U,.21+.084*de,me);return}const R=D(ht(-.22,.22),ae),ke=(Y,de)=>D((Y/(de-1)-.5)*1.56,ae);switch(H){case"step":case"land":{const Y=H==="land"?1:.46;se(R,U,ht(520,780),115,.108,.19*Y,.004),se(R,U+.021,ht(1500,2200),740,.084,.095*Y,.007),le(R,U,ht(96,116),.099,.06*Y,.004);break}case"summon":se(R,U,310,2800,.25,.135,.024),N("steel",R,U+.03,.22,1.41,.39),le(R,U+.054,1318.51,.45,.043,.009);break;case"unfurl":se(R,U,2900,145,.42,.27,.049),le(R,U+.091,110,.32,.077,.029);break;case"dragonCall":N("dragonWind",R,U,.64,.84),N("dragonWake",R,U+.09,.52,.77);break;case"dragonSeat":N("dragonScale",R,U,.46,.89),le(R,U,83,.42,.052,.016);break;case"zhaoyeRise":case"zhaoyeBreak":{const Y=H==="zhaoyeBreak";N(H,c,U,Y?.98:.88,ht(.97,1.02));for(let de=0;de<2;de++)se(ke(de,2),U+(Y?.12:.08)+de*.021,Y?2450:1510,162,Y?.64:.43,Y?.24:.15,.046);break}case"zhaoyeGlide":N("zhaoyeGlide",R,U,.79,1.06);break;case"zhaoyeSettle":N("zhaoyeGlide",R,U,.52,.81);break;case"dragonLeap":N("dragonBelt",R,U,.63,1.16),se(R,U,420,2600,.34,.16,.032);break;case"dragonTail":N("dragonRoar",R,U,.82,.83);for(let Y=0;Y<2;Y++)se(ke(Y,2),U+Y*.015,1800,120,.88,.27,.042);break;case"wingSpin":se(R,U,330,3550,.24,.27,.045,.81),se(R,U+.052,1580,220,.18,.22,.014);break;case"wingCatch":le(R,U,94,.15,.084,.012,1.74,.046);for(let Y=0;Y<2;Y++)se(ke(Y,2),U+.013*Y,2580,133,.32,.19,.019,.72);break;case"fold":se(R,U,1150,220,.21,.089,.013);break;case"select":le(R,U,1174.66,.148,.046,.003,1.023,.024),le(R,U+.012,1759.97,.166,.017,.004),se(R,U,3130,1170,.062,.064,.003);break;case"lunge":le(R,U,84,.125,.091,.004,2.18,.048),se(R,U,1750,205,.235,.27,.019,.67);break;case"swordJet":le(R,U,79,.19,.112,.004,2.72,.071),se(R,U,480,3260,.136,.32,.008,.68),N("steel",R,U+.016,.19,1.63,.26);for(let Y=0;Y<2;Y++)se(ke(Y,2),U+.032+Y*.012,2050,185,.745,.21,.051,.72);break;case"swordRush":se(R,U,610,2980,.17,.16,.025),se(R,U+.075,2100,315,.32,.14,.045),N("steel",R,U+.044,.13,1.55,.27);break;case"dash":{ne(U,.43,.57);const Y=D(-.75,c);Y.pan.setValueAtTime(-.75,U),Y.pan.linearRampToValueAtTime(.72,U+.23),se(Y,U,240,3100,.39,.47,.052,.68),se(Y,U+.06,2750,190,.58,.205,.023,.76),le(R,U+.04,93,.43,.12,.02,3.2,.14),N("pressure",c,U+.052,.713,1.28,.774);const de=D(.73,c),me=D(-.72,c);se(me,U+.033,2080,320,.79,.239,.19,.88),le(me,U+.044,131,.598,.048,.19,5.33,.499);for(let Ke=0;Ke<6;Ke++){const ut=U+.044+Ke*.076+ht(.002,.019);se(de,ut,ht(2900,6400),314,.139,.12,.001,.67),le(de,ut,ht(120,184),.122,.041,.001,4.52,.035)}N("steel",Y,U+.046,.38,1.28,.51),se(Y,U+.123,1100,204,1.03,.277,.192,.67);break}case"rift":case"slash":N("steel",R,U,.368,ht(1.07,1.42),.38),se(R,U,590,6710,.172,.292,.029,.64),se(R,U+.054,4120,181,.453,.347,.018,.53),le(R,U,1128,.487,.04,.003,1.53,.066);break;case"water":se(R,U,1450,440,1.12,.092,.12,.37),se(R,U+.06,7200,2500,.54,.038,.13,.6);break;case"break":for(let Y=0;Y<12;Y++){const de=U+.08+Y*Y*.007;le(R,de,ht(65,190),.17,.057,.002,ht(1.4,3),.042),se(R,de,ht(320,4600),110,.36,.138,.008,.94)}se(R,U+.08,245,65,1.85,.56,.032,1.22);break;case"clock":we(U,.91);break;case"aim":ze(U,19,.71,-1.1,c),N("steel",R,U+.056,.218,1.64,.58),se(R,U,498,1800,.39,.117,.068),[19,26,31].forEach((Y,de)=>le(R,U+.054*de,Hs(Y),.85,.034,.023,.96,.077));break;case"nine":case"rain":{const Y=H==="rain",de=Y?19:9;N(Y?"drum":"steel",ae,U+.01,Y?.714:.411,Y?.97:1.31,Y?1.16:.55),Y&&N("resonance",ae,U,.53,.916,1.02),Y&&ne(U,.74,.51),se(R,U,720,Y?190:380,Y?1.5:.78,Y?.28:.196,.024,.59);for(let me=0;me<de;me++){const Ke=U+me*(Y?.049:.038)+ht(0,.013),ut=ke(me*5%de,de);N("steel",ut,Ke,Y?.211:.266,ht(1.08,1.68),.265),Y&&me%6===5&&(me===5?N("drum",ae,U+.185,.64,.86,.48):N("drum",ut,Ke,.424,ht(1.23,1.66),.58)),se(ut,Ke,ht(1700,4400),ht(370,850),.32,Y?.104:.133,.009,.92);const at=[31,28,24,26,19][me%5];le(ut,Ke,Hs(at)*ht(.986,1.012),.34,.021,.003,1.78,.113)}break}case"hit":{const Y=ht(654,807);N("steel",R,U,.141,ht(1.62,1.88),.112),le(R,U,Y,.181,.056,.002,1.52,.037),le(R,U,Y*2.35,.32,.018,.002),se(R,U,2850,390,.146,.17,.002,.72),le(R,U,94,.26,.059,.004,1.9,.039);break}case"hurt":fe(R,U,78,1.19),le(R,U+.039,114,.54,.089,.015,1.98,.13),se(R,U,228,87,.82,.36,.017,.54);break;case"expose":we(U,.51,12),[16,19,24,28,31].forEach((Y,de)=>{const me=U+.09*de;le(ke(de,5),me,Hs(Y),2.6,.038,.045,1.017,.17),le(R,me,Hs(Y)*2.006,1.1,.015,.033)});break;case"thunder":fe(R,U,54,1.27),se(R,U,3640,134,.502,.303,.005,.58);for(let Y=0;Y<7;Y++){const de=U+.058+Y*.17+ht(0,.082);se(ke(Y,7),de,ht(147,479),60,1.51,.65/(1+Y*.29),.037,.49),le(R,de,ht(41,70),1.24,.077/(1+Y*.41),.03,1.92,.17)}break;case"win":case"fail":{const Y=H==="win";M=U+(Y?4.6:3.78),we(U,.54,Y?0:-5);const de=Y?[12,19,21,24,31,28,24]:[14,12,7,2,0],me=Y?[.18,.47,.69,.97,1.45,2.18,2.92]:[.18,.54,1.07,1.54,2.33];de.forEach((Ke,ut)=>ze(U+me[ut],Ke,1.05,ut===2?Y?-1.78:2:0,c,ut%2?.24:-.24));break}}}let I=0,G=0,re=!1,oe=0;function pe(H,ee,U=0,ae={}){var ke,Y,de,me,Ke;if(!i||!z&&i.state!=="running")return;z&&Number.isFinite(H)&&(T=Math.max(T,H));const R=b();if(k=ae,g.tick(R+.004,ae.pose,ae.handFacing,x),x||((ke=ae.weather)!=null&&ke.thunder&&v.play(R,ae.weather.thunder,ae.yaw??0),t.tick(R+.004,ae),o.tick(R+.004,ae)),y+=(ts(U)-y)*(1-Math.exp(-Math.max(0,ee)*3)),(Y=ae.weather)!=null&&Y.storm||v.stop(R),R>=I){const{altitude:ut=60,ground:at=0,flight:_0=y*56,dash:Tt=!1,blinkPhase:it=0}=ae,Yt=1-ts((ut-1.15)/7.4),ro=at<=.18?Yt*ts((_0-6)/30):0,x0=ts(ae.blink??(Tt?1:0)),a0=ts(ae.sprint??(_0-56)/108),d0=Math.max(a0,x0),C0=ts(_0/56),J0=ts((_0-155)/460),Ne=ts(Math.sin(Math.PI*ts(it))),co=ts(Math.max(a0,x0*.73)),$o=((me=(de=ae.pose)==null?void 0:de.motion)==null?void 0:me.mode)==="zhaoye";if($o)re=a0>.36;else if(!re&&a0>.36&&x0<.1){if(re=!0,R>G&&!x){const j0=R+.006;se(c,j0,132,1770,.54,.214,.162,.64),N("pressure",c,j0+.041,.258,1.62,.407),N("steel",D(.37,c),j0,.172,1.223,.42),G=R+.85}}else re&&a0<.14&&(re=!1,!x&&x0<.18&&se(l,R+.006,1080,113,.96,.172,.061,.75));if(Yt>.18&&_0>37&&R>oe&&!x){const j0=ht(0,1)<.5?-1:1,eo=D(.74*j0,l),Jt=R+.004,y0=.49-.214*d0;se(eo,Jt,at<.18?2390:870,134,y0,(.078+.111*d0)*Yt,y0*.28,.77),oe=R+ht(.41,1.18)*(1-.52*d0)}const Go=(ae.grove||0)*Yt,Fs=(ae.meadow||0)*Yt;if(!x&&!ae.casting&&Go+Fs>.38){if(R>A){const j0=D(ht(-.86,.86),l),eo=ht(1880,2460),Jt=.016*(Go+Fs*.58);le(j0,R+.013,eo,.193,Jt,.032,.77,.077),le(j0,R+.166,eo*.815,.23,Jt*.83,.036,1.4,.12),ht(0,1)>.43&&le(j0,R+.317,eo*.936,.19,Jt*.62,.041,.84,.071),A=R+ht(2.71,5.34)}if(_0>12&&R>S){const j0=D(ht(-.92,.92),l);se(j0,R+.005,3900,1180,.39,.061*(Fs+.53*Go),.091,1.16),S=R+ht(.21,.54)}}u.forEach(({bed:j0,peak:eo,foam:Jt,rush:y0,edge:ii,wake:J,bass:Po,rumble:Kn,rain:wo},to)=>{const lo=.5+.28*Math.sin(R*.74+to)+.22*Math.sin(R*.457-to*2),Lo=.78+.19*Math.sin(4.34*R+to)+.12*Math.sin(10.7*R-to*.71),F0=.76+.19*Math.sin(6.34*R+to*.94)+.123*Math.sin(19.42*R+to*1.8),W0=ae.weather,ve=((W0==null?void 0:W0.gale)??0)*((W0==null?void 0:W0.snow)??0)*(.5+.5*((W0==null?void 0:W0.open)??1));wo.gain.setTargetAtTime(((W0==null?void 0:W0.sound)??0)*(.062+.019*Lo)+.022*lo*ve,R,.108),j0.gain.setTargetAtTime((.041+.036*C0+.16*ve*lo)*(.63+.47*lo),R,.13),eo.frequency.setTargetAtTime(180+194*C0+119*lo+to*33+341*d0+340*ve*lo,R,.12),Jt.gain.setTargetAtTime(ro*(.041+.042*d0)*Lo+Go*.053*F0*(1+(to?-1:1)*(ae.stream||0)),R,.065),y0.gain.setTargetAtTime((d0*.109+Yt*.036*C0+.062*J0)*(.75+.45*lo),R,.065),J.frequency.setTargetAtTime((to?248:422)+C0*183+co*332+x0*520+Ne*98+104*F0,R,.062),ii.gain.setTargetAtTime($o?0:(.031*C0+.051*a0+.11*x0)*F0,R,.052),Kn.frequency.setTargetAtTime(61+C0*21+Yt*18+44*J0,R,.064),Po.gain.setTargetAtTime((.031*C0+.068*a0+.201*x0)*(.85+.23*F0),R,.089)}),I=R+(x0>.04?.022:.044)}if(R<M){h=M,w=0,P=0;return}for(h<R-.18&&(h=R+.04);h<R+.17;){const ut=Tu[w],[at,_0,Tt,it]=ut[P];x||(ze(h,_0,Tt*(1-.19*y),it),P===0&&(le(f,h,Hs(w%2?7:0),5.94,.037,.58),le(f,h+.08,Hs(w%2?19:12)*1.005,5.65,.016,.84))),P++,h+=((((Ke=ut[P])==null?void 0:Ke[0])??21)-at)*(.455-.041*y),P===ut.length&&(P=0,w=(w+1)%Tu.length)}}return{start:F,stopDragon:O,dragon(H,ee=1){if(!i||x)return;const U=b()+.005,ae=q??(q=$(1,c));if(H==="rise")N("dragonWind",ae,U,.65),K(ae,U,146.83,1.42);else if(H==="claws")N("dragonClaws",ae,U,.73);else if(H==="scale"){const R=D(ee>1?-.27:.24,ae);R.pan.setValueAtTime(R.pan.value,U),R.pan.linearRampToValueAtTime(-R.pan.value,U+.58),N("dragonScale",R,U,.67,ee)}else if(H==="waist")N("dragonBelt",ae,U,.84),K(ae,U,110,1.12);else if(H==="fist")N("sleeve",ae,U,.61,.87);else if(H==="shoulder")N("dragonMantle",ae,U,.88),K(ae,U,146.83,1.86);else if(H==="horn")N("dragonCrown",ae,U,.54),K(ae,U,220,1.42);else if(H==="soul"){ne(U,4.44,.36);const R=D(-.55,ae);R.pan.setValueAtTime(-.55,U),R.pan.linearRampToValueAtTime(.08,U+.79),N("dragonWake",R,U,.82)}else if(H==="brush"||H==="ink"){const R=D([-.46,-.33,.45,.31,.38][ee],ae);H==="brush"?se(R,U,440,2570,.18,.26,.094,.65):N("dragonInk",R,U,ee===4?1.02:.76,[.93,1.13,1.05,.99,.79][ee])}else H==="roar"?N("dragonRoar",ae,U,.91):H==="land"&&N("dragonLand",ae,U,.89)},previewHands(H,ee){if(!H){C&&C.reset(b());return}i||F(),i&&(C??(C=Au({dry:$(.62,i.destination),gain:$,pan:D,sample:N})),C.tick(b(),H,ee))},mute:te,tick:pe,sfx:ue,impact:ie,cancelRitual:B,resetSpells:Z,divine(H){p&&!x&&p.tick(b()+.004,H)},geng(H){n&&!x&&n.tick(b()+.004,H)}}}const Ol=[Qt.rain,Ui.tide,Qt.seal,Ui.dawn,Qt.lotus,Qt.palm,Qt.nova,Qt.heaven,Qt.great,Qt.stars,Ui.still],pn=[{id:"sword",direction:1,name:"御剑",word:"御剑",text:"踏剑凌空，贴水穿林",art:"M14 30 35 6l7-2-2 7-23 22zM28 18l11-11M8 23l3 6 7 6 6 2M14 32l-8 8m-2-2 4 4M4 15h13M3 20h7m16 9h13m-9-5h14"},{id:"wings",direction:3,name:"风雷翅",word:"风雷翅",text:"振翼御风，乘雷破云",art:"M21 20Q10 16 3 6q0 18 14 23M5 16l11 7m-7 5 7 5M29 20Q40 15 45 6q0 15-12 23m10-13-10 7m6 4-9 7M25 9l-8 17h7l-4 16 12-21h-7l5-12z"},{id:"zhaoye",direction:0,name:"御龙",word:"御龙 · 照夜",text:"坐上龙首，跃出云海",art:"M15 18Q8 14 9 3l5 8 4-4-1 6 4 4M31 18q7-4 6-15l-5 8-4-4 1 6-4 4M17 19 4 14l7 10-6 1 11 7m13-13 13-5-7 10 6 1-11 7M23 17l-2 4 2 4 2-4zM13 22l6 3-3 1-3-4m20 0-6 3 3 1 3-4M19 28l-3 7 2 5 5 2 5-2 2-5-3-7M20 34l1 1m5-1-1 1M17 32C9 29 12 42 3 36m26-4c8-3 5 10 14 4"}],r4=e=>e===pn?4:e.length,c4=(e,t)=>(e[t].direction??t)*360/r4(e);function Cm(e,t,o,n){const i=E6(t,o,n,r4(e));return e===pn?e.findIndex(s=>s.direction===i):i}const Kl={base:Ol,myriad:W6,travel:pn},Cu={base:"技能一",myriad:"技能二",travel:"出行"},ju={base:1,myriad:2,travel:6},Ei=Object.keys(Kl);function jm(e,t){const o=Ei.length;return Ei[(Ei.indexOf(e)-Math.sign(t)+o)%o]}function $m(){let e,t,o;function n(){e=-1/0,t=0,o=0}return n(),{reset:n,accept(i,s){if(!i)return!1;const r=s-e;return r>145||Math.sign(i)!==Math.sign(t)?(t=0,o=Math.abs(i)>=90?i:0):i!==o?o=0:r>=35&&(t=0),e=s,!Number.isFinite(t)||(t+=i,Math.abs(t)<30)?!1:(t=Math.sign(i)*(1/0),!0)}}}const Pm=[["移动",[["W A S D","移动"],["空格","跳跃 / 上升"],["Ctrl","下降"],["X","切回徒步"],["Shift","升档"],["C","降档"],["按住 R","切换出行方式"],["按住 Z","回头看"]]],["视角与战斗",[["鼠标","转向"],["滚轮","缩放"],["左键","九剑连发"],["右键","斩空"],["按住 T","选择技能"],[ti,"冲刺 / 闪避"],["Tab","锁定目标"]]],["地图与设置",[["M","地图"],["Esc","设置 / 暂停"],["G","画风"],["~","下一种画风"],["V","显示 / 隐藏界面"],["U","静音"]]]],Lm=[["移动",[["左摇杆","移动"],["推到底","加速"],["跳","跳跃"],["升 / 降","飞行升降"],["御剑 / 展翅","起飞或收起"],["御龙 / 离龙","骑上或离开照夜"]]],["视角与战斗",[["右侧滑动","转向"],["双指开合","缩放"],["按住九剑","连发"],["斩空","朝准星攻击"],["闪避","沿摇杆方向闪避"]]],["地图与技能",[["小地图","打开地图"],["设置","暂停"],["道诀","选择技能"],["滑动松手","施放"],["点圆心","取消"]]]];function Vm(e){const t=e?"前推摇杆":"按住 W",o=`红圈出现时闪避。用${Qt.rain.name}破两道锁印，再用万剑归一。`,n=`<h3>技能</h3>
      <p>技能一含万剑归一、翻天印、佛怒火莲、定身术、水泽国度和残夜等。技能二含化身、天地与武极。</p>
      <p>大荒囚天指需关注天青镜。一剑开天门需三连首发视频，捏脸需三连御龙更新视频。</p>
      <h3>大庚剑阵</h3>
      <p>剑意满时选技能一上方的剑阵。${e?"点「向前布阵」，再选收阵招式。":"左键布阵，再点绞杀。X 或右键撤阵。"}</p>
      ${e?"":'<p class="sealGuide">'+K3.map((i,s)=>`<span><b>${s+1}</b> ${l1[i].name}</span>`).join("")+"</p>"}`;return`<div>
    <h3>移动与地图</h3>
    <p>${e?"轻推摇杆慢走。双指张开放大，拉到最近切换第一人称。点「御剑」「展翅」或「御龙」立即起飞，再点同一按钮收起。":"按住 R，向上选御龙，向左选风雷翅，向右选御剑，松开就起飞。回中或向下取消。按 X 切回徒步。滚轮拉到最近切换第一人称。"}</p>
    <p>向前飞时跟随镜头转向。${e?"左摇杆前推，右侧拖动转向。":"按住 W 前飞，用鼠标或方向键转向。"}</p>
    <p>「自由视角」默认开启，御龙、御剑和风雷翅悬停时都能环视。${e?"持续前推摇杆，拖动镜头就能转弯。向左右推杆，角色会转向对应方向飞行。":"按住 W 随镜头前飞，按 A 或 D 转身向左或向右飞，组合按键可斜飞。"}照夜沿弧线转弯，高速掉头需要更大空间。第一人称、锁定和引路保留原来的转向方式。</p>
    <p>徒步和游泳时，${e?"点「跳」":"按空格"}起跳，空中再按一次前空翻二段跳。奔跑中${e?"保持推杆":"按住 W"}起飞，直接接二档。原地起飞用一档，空中换乘保留档位。</p>
    <p>二段跳后${e?"点「起飞」":"再按空格"}，默认御剑，换乘后沿用上一次的选择。空中切回徒步后，落地前再按一次即可召回。</p>
    <p>开启轻功时，${e?"推满摇杆再收起坐骑或法器":"按住 W 再按 X"}，落地接奔跑，落水接踏水。松开方向可在深水中游泳。</p>
    <p>${e?"点「闪避」沿摇杆方向冲刺":"按 E 沿移动方向冲刺"}，徒步蹬地，御剑提速，风雷翅破空瞬遁。飞行时按住${e?"「升」或「降」":"空格或 Ctrl"}再冲刺，可向上或向下冲，配合${e?"摇杆":"方向"}也能斜冲。</p>
    <p>御龙时坐在照夜双角之间。${e?"轻推摇杆缓行，推远巡航，推到底疾飞。点「闪避」":"按 Shift 升档，C 降档，E"}发动龙跃。自由云游时档位越高，跃得越远。</p>
    <p>地图选点后，点「御剑引路」。${t}跟随，转向离开。</p>
    <h3>战斗</h3>
    ${e?"<p>右手按住「道诀」，左手点「技能一」「技能二」或「出行」。换页后重新滑选，右手松开施放，滑回原处取消。也可以轻点「道诀」再点页签和招式。</p>":""}
    ${e?"":"<p>左键回复剑意，中键也能斩空。按住 T 选招，松开施放，移回圆心取消。滚轮翻页，1、2 选技能页，6 选出行。</p>"}
    <p>${o}</p>
  </div>
  <div>${n}</div>`}function Dm([e,t],o){const n=e.replace(/^按住 /,""),i=n!==e?"<small>"+e.slice(0,2)+"</small>":"";return`<div><dt>${o?e:i+n.split(" ").map(r=>`<kbd>${r}</kbd>`).join("")}</dt><dd>${t}</dd></div>`}function $u(e){return(e?Lm:Pm).map(([t,o])=>`<div class="keyGroup"><h3>${t}</h3><dl>${o.map(n=>Dm(n,e)).join("")}</dl></div>`).join("")+`
    <div class="keyNotes">
      ${e?"":"<span>先按住 W，再按 Ctrl 下降，避免关闭网页。</span>"}
      <details><summary>更多操作</summary><div>${Vm(e)}</div></details>
    </div>`}const gt=e=>document.getElementById(e),Bi=e=>'<svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+e+"</svg>",Im='<path d="M22 4l2.6 6-.8 19h-3.6l-.8-19zM15 27l2 3h10l2-3M22 30v7m-1.8 0h3.6"/>',Rm=[Bi(Im),Bi('<path d="'+Qt.rift.art+'" transform="scale(.92)"/>'),Bi('<path d="M20 32Q7 30 4 10q9 6 16 16m-3 2l-7-5m8 3-7-9m17-8-8 15h6l-4 13 15-20h-8l5-8z"/>'),Bi('<circle cx="22" cy="22" r="7"/><circle cx="22" cy="22" r="15"/>'+Array.from({length:8},(e,t)=>'<path transform="rotate('+t*45+' 22 22)" d="M22 2l3 6-3 4-3-4z"/>').join(""))],Ff=Bi('<path d="M3 33l13-19 4 5 7-11 14 25-15-12-6 7-4-5z"/><circle cx="10" cy="10" r="3"/>'),Qm=[["左键","九剑"],["右键","斩空"],[ti,"闪避"],["按住 T","道诀"]];function _m(){return ss.map(({id:e,name:t,points:o})=>{const n=o.filter(i=>i.quick);return n.length?`<div class="travelRow" role="group" aria-label="${t}">
      <div class="travelRegion"><img alt="" loading="lazy" src="${h2(e)}"><span>${t}</span></div>
      <div class="travelStops">${n.map(i=>`<button data-travel="${i.action}">${i.name}</button>`).join("")}</div>
    </div>`:""}).join("")}function Fm(e,t,{editLook:o}={}){var m;const i=!!gt("intro")?"":`
 <div id="film"></div>
 <div id="slice" hidden></div>
 <div id="coverMist" aria-hidden="true" hidden></div>
 <div id="intro">
  <section class="title">
   <h1>${F3}</h1>
   <p>新宿之上，凡人亦可为神。<button id="versionBadge" type="button" aria-haspopup="dialog" aria-controls="changelogDialog" title="查看更新记录">${wd}</button></p>
   <nav aria-label="启程">
     <button data-action="start" class="primary"><span>开始游戏</span><small>Enter</small></button>
     <button data-action="mirror" aria-haspopup="dialog">${Bi('<circle cx="22" cy="16" r="8"/><path d="M8 36c0-7 6-12 14-12s14 5 14 12M7 36h30"/>')}<span>捏脸</span></button>
     <button data-action="world" aria-haspopup="dialog" aria-controls="kunScroll">${Ff}<span>地图</span><small>M</small></button>
     <button data-action="help" aria-controls="sheet" aria-haspopup="dialog">${Bi('<path d="M7 12h8m7 0h15M7 22h18m7 0h5M7 32h6m7 0h17"/><circle cx="18.5" cy="12" r="3.5"/><circle cx="28.5" cy="22" r="3.5"/><circle cx="16.5" cy="32" r="3.5"/>')}<span>设置</span><small>Esc</small></button>
   </nav>
  </section>
  <output id="lookStatus" aria-live="polite"></output>
  <section id="coverCycle" aria-label="七境实景">
    <div class="coverLandscape"><button id="coverPrev" aria-label="上一景" title="上一景">〈</button>
      <button id="visitCover"><small id="coverRegion"></small><span id="coverName"></span><i>入境</i></button>
      <button id="coverNext" aria-label="下一景" title="下一景">〉</button></div>
    <div class="coverControls"><nav id="coverRail" aria-label="选择一景"></nav><button id="coverHold" aria-label="暂停轮播" title="暂停轮播"></button></div>
  </section>
 </div>`;document.body.insertAdjacentHTML("beforeend",`${i}
 <div id="play" hidden>
  <div id="recite"><strong></strong><span></span></div>
  <header><div>${Ff}<span id="place"></span></div><small id="height"></small><output id="aftermath"></output></header>
  <div id="enemy"><strong id="enemyName">负 钟 鲲</strong><div class="bossbar"><span id="life"></span></div><small id="enemyState"></small></div>
  <div id="target"><i></i><span></span></div>
  <div id="hintStack"><div id="notice" hidden></div><div id="tips"></div></div>
  <div id="focus" hidden></div>
  <div class="lower"><div id="gauges">
   <div><label>真元</label><span class="g"><i id="hp"></i></span></div>
   <div><label>剑意</label><span class="g"><i id="qi"></i></span></div>
  </div><div id="spells">${Qm.map(([p,g],v)=>`<div><div class="icon">${Rm[v]}<b></b></div><span>${g}</span><small>${p}</small></div>`).join("")}</div></div>
 </div>
 <div id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" hidden><section>
  <div class="sheetHead">
    ${Ff}<h2 id="sheetTitle" tabindex="-1">设置</h2>
    <div id="sheetTabs" role="tablist" aria-label="设置">
      <button id="settingsTab" role="tab" data-page="settings" aria-controls="settings">选项</button>
      <button id="tutorialTab" role="tab" data-page="tutorial" aria-controls="tutorial">${t?"触控":"按键"}</button>
      <button id="gaitTab" role="tab" data-page="gaits" aria-controls="gaits">身法</button>
    </div>
    <button id="sheetClose" data-action="resume" aria-label="关闭设置">×</button>
  </div>
  <div id="guide">
    <div id="settings" role="tabpanel" aria-labelledby="settingsTab">
      <div id="displayOptions" class="options" role="group" aria-labelledby="displayTitle">
        <h3 id="displayTitle">画面</h3>
        <button data-action="palette" aria-haspopup="dialog" aria-controls="palette">画风<span data-look-name></span></button>
        <button id="quality" data-action="quality">画质<span>${t?"流畅":"精细"}</span></button>
        <label class="resolution">
          <span>分辨率<small id="resolutionSize" aria-live="polite"></small></span>
          <select id="resolution" aria-label="分辨率" aria-describedby="resolutionSize">
            ${bd(t).map(([p,g])=>`<option value="${p}">${g}</option>`).join("")}
          </select>
        </label>
        <label class="resolution">
          <span>地形视距<small id="terrainSize" aria-live="polite"></small></span>
          <select id="terrainRange" aria-label="地形视距" aria-describedby="terrainSize">
            ${B6.map(([p,g])=>`<option value="${p}">${g}</option>`).join("")}
          </select>
        </label>
        <button id="cinema" data-action="cinema" role="switch" aria-checked="true">施法运镜<span aria-hidden="true">开</span></button>
        <button id="reduced" data-action="reduced" role="switch" aria-checked="false">减弱闪光<span aria-hidden="true">关</span></button>
        <button id="sheetVersionBtn" type="button" aria-haspopup="dialog" aria-controls="changelogDialog">当前版本<span>${wd} · 更新记录</span></button>
      </div>
      <div>
        <div class="options" role="group" aria-labelledby="soundTitle">
          <h3 id="soundTitle">视角与声音</h3>
          <button id="freeLook" role="switch" aria-checked="true">
            <b>自由视角<small>御龙·御剑·风雷翅</small></b><span aria-hidden="true">开</span>
          </button>
          <label class="resolution">
            <span>角色位置<small id="sideNote">场景特写除外</small></span>
            <select id="characterSide" aria-label="角色位置" aria-describedby="sideNote">
              <option value="left">偏左</option>
              <option value="right">偏右</option>
            </select>
          </label>
          <button id="sheetSound" data-action="mute" role="switch" aria-checked="true">游戏声音<span aria-hidden="true">开</span></button>
        </div>
        <div class="options skySettings" role="group" aria-labelledby="skyTitle">
          <div class="stormHeading"><h3 id="skyTitle">时间与天气</h3>
            <button id="tuneStorm" aria-controls="stormPanel" aria-expanded="false">调节雷雨</button>
          </div>
          ${[["daytime","时辰",d8],["weather","天气",u8]].map(([p,g,v])=>`<label class="resolution"><span>${g}<small id="${p==="daytime"?"skyClock":"weatherNote"}"></small></span>
              <select id="${p}" aria-label="${g}">
                ${v.map(([k,C])=>`<option value="${k}">${C}</option>`).join("")}
              </select></label>`).join("")}
        </div>
      </div>
      <div id="stormPanel" role="group" aria-labelledby="stormTitle" hidden>
        <div class="stormHeading"><h3 id="stormTitle">雷雨</h3>
          <button id="resetStorm">恢复默认</button>
        </div>
        ${i3.map(([p,g,v,k,C])=>`<label class="stormSlider">${g}<output for="storm-${p}"></output>
            <input type="range" id="storm-${p}" aria-label="${g}" min="${v}" max="${k}" step="${C}">
          </label>`).join("")}
        <p id="stormHint"></p>
      </div>
      <div class="mobileActions" role="group" aria-label="游历与斗法">
        <button data-mobile-action="battle" style="--scene:url('${h2("boss")}')">挑战负钟鲲</button>
        <button data-mobile-action="reset" style="--scene:url('${h2("flower")}')" aria-haspopup="dialog">重置场景</button>
      </div>
      ${Pi?`<div class="quickTravel">
        <div class="travelHead"><h3>测试落点</h3></div>
        ${_m()}
      </div>`:""}
    </div>
    <div id="tutorial" role="tabpanel" aria-labelledby="tutorialTab" tabindex="0" hidden>${$u(t)}</div>
    <div id="gaits" role="tabpanel" aria-labelledby="gaitTab" hidden>
      <div class="options">
        <h3>身法速度</h3>
        ${Object.entries(O6).map(([p,g])=>`<div class="gaitReadout">${g}<output id="pace-${p}"></output></div>`).join("")}
        <button id="lightness" role="switch" aria-checked="true">奔跑与踏水<span aria-hidden="true">开</span></button>
        <button id="flightLock" role="switch" aria-checked="false" hidden>全屏保护方向键和冲刺键<span aria-hidden="true">关</span></button>
      </div>
      <div class="gaitNotes">
        <button id="openStudio">预览动作</button>
        <h3>奔跑</h3>
        <p>三档可在水面奔跑。关闭后最快只能小跑。</p>
        <h3>飞行</h3>
        <p id="flightGuide">${t?"点「御剑」「展翅」或「御龙」起飞，再点收起。":"按住 R，上选御龙，左选风雷翅，右选御剑，松开确认。按 X 切回徒步。"}</p>
        <h3>游泳</h3>
        <p>开启轻功后，三档向前跳出水面，落下接踏水。减速可恢复游泳。</p>
      </div>
    </div>
  </div>
  <p id="epilogue"></p>
  <nav>
    <button class="primary" data-action="resume" id="resume">继续游戏</button>
    <div id="sheetAtlas">
      <button data-action="world" aria-controls="kunScroll" aria-haspopup="dialog">地图 <kbd>M</kbd></button>
      <button data-action="atlas" aria-controls="atlas" aria-haspopup="dialog">小地图</button>
    </div>
    <button data-action="home">返回首页</button>
  </nav>
 </section></div>
 <dialog id="decision" aria-labelledby="decisionTitle" aria-describedby="decisionText">
   <h2 id="decisionTitle"></h2><p id="decisionText"></p>
   <div><button id="decline" autofocus>取消</button><button id="accept"></button></div>
 </dialog>`);const s=gt("decision"),r=K6(gt("sheet"));kd(gt("versionBadge")),kd(gt("sheetVersionBtn"));let a;const c=()=>s.close?s.close():s.removeAttribute("open");gt("decline").onclick=c,gt("accept").onclick=()=>{c(),a()};const f=document.querySelectorAll("#spells>div"),l=[...gt("sheetTabs").querySelectorAll('[role="tab"]')];function d(p){for(const g of l){const v=p===g.dataset.page;g.setAttribute("aria-selected",String(v)),g.tabIndex=v?0:-1,gt(g.dataset.page).hidden=!v}gt("guide").scrollTop=0,p!=="tutorial"&&(gt("tutorial").querySelector("details").open=!1)}gt("tutorial").addEventListener("toggle",p=>{const g=p.target;g.open?g.scrollIntoView({block:"start"}):gt("guide").scrollTop=0},!0),gt("sheetTabs").addEventListener("keydown",p=>{const{key:g}=p;if(!["ArrowLeft","ArrowRight","Home","End"].includes(g))return;p.preventDefault(),p.stopPropagation();const v=g==="ArrowRight"?1:-1,k=(l.indexOf(p.target)+v+l.length)%l.length,C=g==="Home"?l[0]:g==="End"?l.at(-1):l[k];d(C.dataset.page),C.focus()});let u="";return{$:gt,skills:f,showPage:d,useTouch(){t=!0,gt("tutorialTab").textContent="触控",gt("tutorial").innerHTML=$u(!0),gt("flightGuide").textContent="点「御剑」「展翅」或「御龙」起飞，再点收起。";const p=gt("resolution");if(p){const g=p.value,v=bd(!0);p.innerHTML=v.map(([k,C])=>`<option value="${k}">${C}</option>`).join(""),p.value=v.some(([k])=>k===g)?g:"auto"}},editLook:o?((m=o.rebind)==null||m.call(o,e),o):H6(e),confirm(p,g,v){gt("decisionTitle").textContent=p+"？",gt("decisionText").textContent=g,gt("accept").textContent=p,a=v,s.showModal?s.showModal():s.setAttribute("open","")},setSwitch(p,g){p==="reduced"&&document.documentElement.classList.toggle("reduceMotion",g);const v=gt(p);v.setAttribute("aria-checked",String(g)),v.querySelector("span").textContent=g?"开":"关"},setTips(p,g){const v=gt("tips");if(v.textContent===p&&u===g)return;if(u=g,t||!p){v.textContent=p;return}const k=p.split(/(空格|左键|右键|滚轮|鼠标|\b(?:WASD|Shift|Ctrl|Tab|Alt|Esc|[A-Z])\b)/),C=g?k.indexOf(g):-1;v.replaceChildren(...k.map((q,z)=>{if(z%2===0)return q;const T=document.createElement("kbd");return T.textContent=q,z===C&&(T.className="held"),T}))},setText(p,g){gt(p).textContent!==g&&(gt(p).textContent=g)},setTarget(p,g,v,k){const C=gt("target");C.hidden!==!v&&(C.hidden=!v),v&&(C.style.left=p+"%",C.style.top=g+"%",C.lastChild.textContent!==k&&(C.lastChild.textContent=k))},modal(p,g){if(r(),gt("sheet").hidden=!p,gt("intro").inert=!!p,!p)return;const v=p==="lost";if(gt("guide").hidden=gt("sheetTabs").hidden=v,gt("sheetClose").hidden=v,gt("sheetAtlas").hidden=v,gt("sheet").querySelector('[data-action="home"]').hidden=g==="home",!v){d("settings");const C=document.querySelector('[data-mobile-action="reset"]');C.hidden=g==="home",C.textContent=g==="battle"?"重新挑战":"重置场景",document.querySelector('[data-mobile-action="battle"]').hidden=g==="battle"}gt("epilogue").hidden=!v,gt("epilogue").textContent="真元耗尽。红圈亮起时，及时闪避。",gt("sheetTitle").textContent=v?"挑战失败":"设置";const k=g==="home"?"返回首页":"继续游戏";gt("resume").textContent=v?"重新挑战":k,gt("sheetClose").setAttribute("aria-label","关闭设置，"+k),gt("sheetTitle").focus({preventScroll:!0})}}}const Wm=`
attribute vec3 a, b;
attribute vec4 shape;
uniform float age, power;
varying vec3 glow;
void main(){
  vec3 p=(viewMatrix*vec4(a,1.)).xyz;
  vec3 q=(viewMatrix*vec4(b,1.)).xyz;
  vec3 mid=mix(p,q,uv.y);
  float t=age-shape.z;
  if(shape.w<0.){
    vec2 coord=2.*uv-1.;
    mid.xy+=coord*(8.+power*8.);
    gl_Position=projectionMatrix*vec4(mid,1.);
    glow=vec3(coord,-step(0.,t)*(.26+exp(-max(0.,t)*6.))-.00001);
    return;
  }
  vec2 tangent=normalize(q.xy*max(.1,-p.z)-p.xy*max(.1,-q.z)+vec2(.0001));
  float width=shape.x*(.63+.42*power)*(.22+abs(mid.z)*.0022);
  float x=2.*uv.x-1.;
  mid.xy+=vec2(tangent.y,-tangent.x)*x*width*11.+tangent*(uv.y-.5)*width*1.05;
  gl_Position=projectionMatrix*vec4(mid,1.);
  float pulse=.36+.78*exp(-t*11.)+.74*exp(-340.*(t-.16)*(t-.16));
  glow=vec3(x,pulse*shape.y*step(0.,t)*(.7+power*.3),shape.w);
}`,Em=`
varying vec3 glow;
uniform float fade;
${W3}
uniform sampler2D opaqueDepth;
uniform vec2 invScreen;
void main(){
  float r=abs(glow.x);
  float core=1.-smoothstep(.014,.078+min(.45,fwidth(r))*.52,r);
  vec3 c=vec3(3.1,3.6,4.1)*core+vec3(.46,.45,1.3)*exp(-r*7.2)+vec3(.075,.23,.56)*exp(-r*3.);
  if(behindSurface(texture2D(opaqueDepth,gl_FragCoord.xy*invScreen).r,.0000008))discard;
  if(glow.z<0.){
    float d=dot(glow.xy,glow.xy);
    c=vec3(.48,.72,1.44)*exp(-d*6.)+vec3(3.,3.4,4.)*exp(-d*104.);
    gl_FragColor=vec4(c*fade*(-glow.z),1.);
  }else gl_FragColor=vec4(c*fade*glow.y*glow.z,1.);
}`;function Bm(e,t,o,n,i){const r=new Kt,a=new On().copy(r);r.dispose();const c=(A,S)=>{const M=new gn(new Float32Array(1062*S),S);return a.setAttribute(A,M.setUsage(Bn)),M},f=c("a",3),l=c("b",3),d=c("shape",4),{depth:u,pix:m,fxScene:p}=e.userData.lightTrails,g={age:{value:0},fade:{value:0},power:{value:1},opaqueDepth:{value:u},invScreen:{value:m}},v=new st({uniforms:g,vertexShader:Wm,fragmentShader:Em,transparent:!0,blending:Gc,depthWrite:!1,side:Je,forceSinglePass:!0}),k=new wt(a,v);k.name="雷云 · 落地电弧",k.visible=k.frustumCulled=!1,k.renderOrder=2,p.add(k);const{bolt:C,strikeFeet:q}=o.uniforms,z=new Ce;let T,b,x;function P(){return x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296}function w(A,S,M,j,$,V){f.setXYZ(b,A.x,A.y,A.z),l.setXYZ(b,S.x,S.y,S.z),d.setXYZW(b++,M,j,$,V)}function h(A,S,M,j,$,V){const D=[A,S];let Q=A.distanceTo(S)*.122;for(let _=1;_<M;_*=2){for(let F=_;F>0;F--){const B=D[F-1].clone().lerp(D[F],.5);B.x+=(P()*2-1)*Q,B.z+=(P()*2-1)*Q,B.y+=(P()-.5)*Q*.54,D.splice(F,0,B)}Q*=.56}for(let _=0;_<M;_++){const F=_/M,B=M===64?De.smoothstep(F,0,.19):1-F*.91;w(D[_],D[_+1],j*(M<64?1-.73*F:1),$,V,B)}return D}function y(A){const S=A.strike;x=Math.imul(S.index,173983)+813+Math.floor(t.position.x),b=0,T=S.start,t.getWorldDirection(z);const M=Math.atan2(z.x,-z.z),j=Math.min(1.24,Math.tan(t.fov*Math.PI/360)*t.aspect),$=A.zoneWeight>.45;for(let V=0;V<q.length;V++){const D=q[V];if(V>=A.count){D.set(0,0,0,-1);continue}const Q=(V+Math.floor(A.count/2)+S.index)%A.count,_=A.count===1?.56*Math.sin(2.1*S.index):1.68*((Q+.28+P()*.44)/A.count-.5),F=M+Math.atan(_*j*($?.69:1)),B=$?160+P()*43:(169+521*S.distance)*(.85+P()*.35),O=new Ce(Math.sin(F),0,-Math.cos(F)),K=t.position.clone().addScaledVector(O,B);V||(S.bearing=F);const Z=n(K,A.base);if(K.y=Z,$)for(const fe of[-22,18,37]){const N=K.clone().addScaledVector(O,fe);N.y=n(N,A.base),N.y>K.y&&K.copy(N)}const te=V*.038;D.set(K.x,K.y,K.z,te),K.y<=.35&&i(K.x,K.z,2.1*A.power);const ye=Math.max(145,A.base+29-K.y),le=Math.min(ye,B*1.48),se=K.clone().add(new Ce((P()-.5)*le*.53,ye,(P()-.5)*le*.27));V||C.copy(se).lerp(K,.4).sub(t.position).normalize();const ze=V===0?1:.46+.24*P(),we=h(se,K,64,ze,ze,te);for(let fe=0;fe<7;fe++){const N=we[13+Math.floor(P()*41)],ne=F+(fe%2?1:-1)*(1.1+P()*.94),ie=(.11+P()*.24)*Math.min(le,(N.y-K.y)*2),ue=N.clone().add(new Ce(Math.sin(ne)*ie,-ie*1.17,-Math.cos(ne)*ie));h(N,ue,16,ze*.29,(.28+.32*P())*ze,te)}w(K,K,ze,ze,te,-1)}a.instanceCount=b,f.needsUpdate=l.needsUpdate=d.needsUpdate=!0}return function(S,M){M.strike&&y(M),k.visible=M.arc>.002&&T!=null&&S-T<1,k.visible&&(g.age.value=S-T,g.fade.value=M.arc,g.power.value=M.power,o.uniforms.squall.w=S-T,M.contacts=q.slice(0,M.count))}}const Om=2*Math.PI,Li=(e,t)=>[t*Math.sin(e),-t*Math.cos(e)].map(o=>o.toFixed(2));function zp(e,t,o){const n=e/2-.009;return"M"+Li(-n,t)+"L"+Li(-n,o)+"A"+o+","+o+" 0 0 1 "+Li(n,o)+"L"+Li(n,t)+"A"+t+","+t+" 0 0 0 "+Li(-n,t)+"Z"}const l4=(e,t)=>Array.from({length:e},(o,n)=>t(n)).join(""),Km=l4(120,e=>'<path transform="rotate('+e*3+')" d="M0 -286V-'+(e%5?290:296)+'" opacity="'+(e%5?.38:.94)+'"/>'),Hm=e=>l4(e.length,t=>'<g transform="rotate('+c4(e,t)+')"><path d="M0-305l5 11-5 12-5-12zM-26-300Q-9-301 0-311 9-301 26-300"/><path d="M-6-285l6 10 6-10"/></g>'),Um=(e,t,o,n)=>{const i=c4(n,t);return'<g class="branch" data-spell="'+e.id+'" transform="rotate('+i+')"><path class="sectorTile" d="'+zp(o,128,265)+'"/><path class="rim" d="M'+Li(-o*.42,256)+" A256 256 0 0 1 "+Li(o*.42,256)+'"/><g transform="translate(0,-198)rotate('+-i+')"><g transform="translate(-23,-44)" class="wheelArt"><path d="'+e.art+'"/></g><text y="31" class="wheelName">'+e.name+'</text><text y="51" class="lockText"></text></g></g>'};function Nm({sound:e,why:t,lock:o,cast:n,chain:i,currentTravel:s,inDragonMail:r}){let a=Ol,c=[];const f=$m();let l=0,d=null;const u=document.createElement("div");u.id="ritual",u.hidden=!0,u.innerHTML=`<svg viewBox="-320 -320 640 640" role="img" aria-label="御法轮盘">
 <defs>
 <radialGradient id="metal" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="268"><stop offset=".47" stop-color="#142933"/><stop offset=".78" stop-color="#061722"/><stop offset="1" stop-color="#203640"/></radialGradient>
 <radialGradient id="gilt" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="264"><stop offset=".42" stop-color="#533e29"/><stop offset=".85" stop-color="#956630"/><stop offset="1" stop-color="#f4c979"/></radialGradient>
 </defs>
 <circle r="274" fill="#031117" fill-opacity=".04"/><circle r="120" fill="#06121b" fill-opacity=".76"/>
 <g fill="none" stroke="#f2d89e" stroke-width="1.1">
 <circle r="301" opacity=".46"/><circle r="281"/><circle r="270" opacity=".69"/><circle r="123" opacity=".59"/><circle r="116"/>
 <g class="minuteMarks">${Km}</g>
 </g>
 <g class="branches"></g>
 <g id="heart" text-anchor="middle"><path d="M-62 8H-10L0 3l10 5h52M-10 8L0 13l10-5" stroke="#d4aa69" fill="none"/>
 <text class="tag" y="-65"></text><text class="chosen" y="-16"></text>
 <text class="meaning" y="45"></text><text class="condition" y="79"></text>
 </g>
 <g id="needle" fill="#ffe6a6" stroke="#fff4c8"><path d="M0-145l11 26-11-5-11 5z"/><path d="M-14-282L0-300 14-282 0-288z"/></g>
 <circle id="guideDot" r="4.6" fill="#fffce9" stroke="#ffc36b" stroke-width="2"/>
 </svg><div class="wheelPages">${Ei.map(M=>`<button data-wheel-page="${M}">${Cu[M]}</button>`).join("")}</div>
 <div class="wheelHint">滚轮或 ${Ei.map(M=>ju[M]).join(" / ")} 切盘　·　松开 <kbd>T</kbd> 确认　·　回中取消</div>`,u.classList.add("priming"),document.body.append(u);const m=()=>u.classList.remove("priming");requestAnimationFrame(()=>requestAnimationFrame(m));const p=M=>u.querySelector(M),g=p("#needle"),v=p("#guideDot");let k=-1,C=0,q=0,z=140;function T(M){if(M===k)return;k>=0&&c[k].classList.remove("chosenTile"),k=M;const j=a[k];j&&(e(),c[k].classList.add("chosenTile"),g.setAttribute("transform","rotate("+c4(a,k)+")")),g.style.display=j?"":"none",p(".tag").textContent=a===pn?"出 行":(j==null?void 0:j.id)==="palm"?"第 "+i.next.stage+" 式 ／ 五":j?"心 诀":"凝 神",p(".chosen").textContent=(j==null?void 0:j.id)==="palm"?i.next.word:j?j.word.replace(" · ","·"):a===pn?"飞行方式":a.length===8?"一念八法":Cu[u.dataset.page],p(".chosen").style.fontSize=(j==null?void 0:j.word.length)>5?"26px":"",p(".meaning").textContent=(j==null?void 0:j.id)==="dragon"?r!=null&&r()?"二式 · 苍龙入渊":"一式 · 青龙覆甲":(j==null?void 0:j.id)==="palm"?i.next.name:j?j.text:a===pn?"向上御龙，左右换乘":"选择招式",p(".meaning").style.fontSize=a===pn?"18px":j!=null&&j.page?"16px":"",p(".condition").textContent=j?b(j.id):a===pn?"松开取消":"时间放慢"}function b(M){return a===pn?M===s()?"正在使用":"松开切换":t(M)||(o==null?void 0:o(M))||"松开施法"}function x(M,j){if(u.hidden)return;C=M,q=j;const $=Math.hypot(C,q),V=a===pn&&$?275/$:242/Math.max(z,$);T(Cm(a,C,q,Math.max(13,z*.16))),v.setAttribute("cx",C*V),v.setAttribute("cy",q*V),v.style.opacity=k<0?0:1}function P(){if(!u.hidden){z=Math.min(182,Math.min(innerHeight,innerWidth)*.234);for(const[M,j]of a.entries()){const $=a===pn,V=$?"":t(j.id)?"暂不可用":o==null?void 0:o(j.id);c[M].classList.toggle("blocked",!!V);const D=c[M].querySelector(".lockText"),Q=$&&j.id===s()?b(j.id):V||(j.id==="palm"?i.next.cue+" · "+i.next.stage+"/5":"");D.textContent!==Q&&(D.textContent=Q)}if(k>=0){const M=b(a[k].id);p(".condition").textContent!==M&&(p(".condition").textContent=M)}}}function w(M){a=M;const j=r4(M),$=Om/j;u.dataset.page=Ei.find(V=>Kl[V]===M),u.dataset.count=M.length;for(const V of u.querySelectorAll("[data-wheel-page]"))V.setAttribute("aria-pressed",String(V.dataset.wheelPage===u.dataset.page));p(".branches").innerHTML=`<g fill="none" stroke="#f2d89e" stroke-width="1.1">${Hm(M)}
    ${l4(j,V=>'<path transform="rotate('+(V+.5)*360/j+')" d="M0-262V-131M0-137l4-6-4-7-4 7z" opacity=".58"/>')}</g>
    ${M.map((V,D)=>Um(V,D,$,M)).join("")}
    ${M===pn?`<g class="travelCancel">
      <path d="${zp($,128,265)}" transform="rotate(180)" fill="#06121b" fill-opacity=".52"/>
      <path d="M-12 166l24 24m-24 0 24-24" stroke="#ead7aa" stroke-width="2"/>
      <text y="227">取消</text></g>`:""}`,c=[...u.querySelectorAll(".branch")]}w(Ol);function h(M){a!==M&&w(M);for(const $ of c)$.classList.remove("chosenTile");const j=p('[data-spell="palm"] .wheelName');j&&(j.textContent=i.next.name),k=-1,P(),C=q=0,k=-2,x(0,0)}function y(M=null){d=M;const j=p(".wheelHint kbd");j&&(j.textContent=M==="KeyR"?"R":"T"),m(),u.hidden=!1,document.body.classList.add("choosing"),f.reset(),l=0,h(M==="KeyR"?pn:Ol)}function A(M){u.hidden||Object.hasOwn(Kl,M)&&(h(Kl[M]),e())}function S(M=!1){var $;if(u.hidden)return;const j=($=a[k])==null?void 0:$.id;d=null,u.hidden=!0,document.body.classList.remove("choosing"),k=-1,M&&j&&n(j)}return{move(M,j){x(C+M,q+j)},point(M,j){const $=Math.hypot(M,j),V=$?120/$:0;x(M*V,j*V)},open:y,refresh:P,close:S,switchPage:A,release(M,j){M===d&&S(j)},shortcut(M){const j=Ei.find($=>ju[$]===M);j&&(l=-1,A(j))},scroll(M){f.accept(M,performance.now())&&(l||(l=Math.sign(M)),A(jm(u.dataset.page,-M*l)))},get page(){return u.dataset.page},get active(){return!u.hidden},get selected(){var M;return((M=a[k])==null?void 0:M.id)??null}}}const Pu=[[-.28,1,1.34,.8],[-.87,.98,1.07,1.19],[.89,.94,1.17,1.3],[2.16,1.01,1.13,1.54],[-2.21,1.04,1.01,1.7]];function Er(e,t,o,n){const i=new Kt(1,1,e,t),s=new On;s.setIndex(i.index),s.setAttribute("position",i.attributes.position),s.setAttribute("uv",i.attributes.uv);const r=new Float32Array(o*4);for(let a=0;a<o;a++)r.set(n(a),4*a);return s.setAttribute("key",new gn(r,4)),s.instanceCount=o,s}const Sp=`
  uniform float age, radius, dim, land, bend, snap, sink;
  uniform vec3 caster;
  const float tau = 6.283185307;
  float sat(float v) { return clamp(v,0.,1.); }
  vec2 dir(float a) { return vec2(sin(a),-cos(a)); }
  vec2 rightOf(vec2 d) { return vec2(-d.y,d.x); }
  float hash(vec2 p) {
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noiseAt(vec2 p) {
    vec2 q=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(q),hash(q+vec2(1.,0.)),f.x),
               mix(hash(q+vec2(0.,1.)),hash(q+1.),f.x),f.y);
  }
  float chop(vec2 p) {
    return .57*noiseAt(p)+.28*noiseAt(p*2.13)+.15*noiseAt(p*4.9);
  }
`,Zm=Sp+`
  float strip(float x,float w) {
    float a=max(w,.65*fwidth(x));
    return (1.-smoothstep(.18*a,1.4*a,abs(x)))*w/a;
  }
`,f4=`
  attribute vec4 key;
  float riseAt(float t) { return smoothstep(key.w-.08, key.w+1.3,t); }
  vec3 talon(float a,float u,float lag) {
    float h=key.z, r=key.y;
    float turn=lag==0.?bend:smoothstep(4.3,5.45,age-lag);
    float grab=lag==0.?snap:smoothstep(5.6,5.89,age-lag);
    float v=1.-u;
    vec2 p0=vec2(r,-.14);
    vec2 p1=vec2(r+.075,h*(.45+.24*turn-.15*grab));
    vec2 p2=vec2(r-.025-turn*.17-grab*.41,h*(.896+.213*turn-.11*grab));
    float stagger=step(.72,abs(key.x))*(1.-step(1.2,abs(key.x)))*turn*(1.-grab);
    vec2 p3=vec2(r*(.88-.54*turn-.313*grab-.06*stagger),h*(1.-.406*turn-.54*grab-.177*stagger));
    vec2 axis=v*v*v*p0+3.*u*v*v*p1+3.*u*u*v*p2+u*u*u*p3;
    vec2 slope=normalize(v*v*(p1-p0)+2.*v*u*(p2-p1)+u*u*(p3-p2));
    vec2 outDir=dir(key.x);
    float twist=a+u*.39*sin(key.x*17.);
    float w=.182*(.88+h*.13)*pow(max(0.,v),.76)*(1.+.36*u);
    // Large buttresses break into smaller, uneven flakes towards the tip.
    float ribs=1.+.087*cos(5.*a+key.x)+.054*cos(9.*a+6.*u);
    ribs+=.04*sin(44.*u+2.8*cos(a*3.));
    ribs+=.037*sin(23.*u+key.x+2.*sin(4.*a+u));
    w*=ribs;
    axis+=vec2(slope.y,-slope.x)*cos(twist)*w;
    // The tallest hook curls across the opening before it folds towards
    // the centre, so even a view directly along the axis can read its tip.
    float thumb=step(1.19,h)*.209*turn*u*u*u*(1.-grab);
    vec2 xz=outDir*axis.x+rightOf(outDir)*(sin(twist)*w*.85+.026*sin(3.6*u+key.x)*u+thumb);
    float drop=1.02*(1.-riseAt(age-lag))+sink;
    return vec3(xz.x,axis.y-drop*h,xz.y);
  }
`,Ym=f4+`
  varying vec3 viewP;
  varying vec4 stone;
  void main() {
    vec3 p=talon(tau*uv.x,uv.y,0.);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    viewP=eye.xyz;
    stone=vec4(uv,p.y,key.x);
    gl_Position=projectionMatrix*eye;
  }
`,Gm=`
  varying vec3 viewP;
  varying vec4 stone;
  void main(){
    float angle=stone.x*tau, u=stone.y;
    if(stone.z<-.016)discard;
    vec3 n=normalize(cross(dFdx(viewP),dFdy(viewP)));
    vec3 v=normalize(-viewP);
    float edge=pow(1.-sat(abs(dot(n,v))),2.);
    vec2 p=vec2(stone.x+stone.w,u);
    float flake=chop(p*vec2(46.,5.));
    float t=chop(p*vec2(73.,17.)+flake*1.8);
    float wet=chop(p*vec2(71.,5.)+vec2(0.,age*1.9));
    float facet=sat(dot(n,vec3(.53,.57,.63)));
    float reflected=pow(sat(dot(n,normalize(v+vec3(-.77,.55,-.1)))),14.);
    vec3 ink=vec3(.003,.012,.025);
    vec3 jade=vec3(.014,.114,.145);
    vec3 col=mix(ink,jade,sat(facet*(.29+.71*flake)+.64*(t-.51)));
    col+=vec3(.21,.49,.56)*reflected*(.12+wet*wet);
    col+=vec3(.13,.48,.48)*pow(t,5.)*(.5+wet);
    // Gold seams follow the joins of the plates. A second set of broken
    // veins climbs the stone as the five tips curl into view.
    float plates=10.8*u+.4*abs(sin(angle*2.+stone.w))+.33*(flake-.5);
    float seam=abs(fract(plates)-.5);
    col*=1.-.72*strip(seam,.057);
    float vein=chop(p*vec2(15.,8.)+vec2(t*.16,0.));
    float cracks=strip(vein-.49,.009)*smoothstep(.28,.7,flake);
    cracks+=.64*strip(seam,.019)*smoothstep(.21,.78,t);
    float fire=smoothstep(.0,.31,age*.38-.73*u);
    float chase=exp(-17.*abs(u-1.38*bend+.12))+.9*snap;
    float lip=pow(abs(cos(angle*2.)),27.);
    vec3 gold=vec3(3.75,1.59,.34);
    float energy=(.065+.48*bend+chase)*dim;
    // Light the wet seams along the rising current, then pass the gold
    // into the tip when the third character lands.
    float crest=smoothstep(2.07,3.45,age);
    float crown=smoothstep(3.12,3.45,age)*(1.-smoothstep(4.17,4.61,age));
    float sweep=exp(-10.*abs(crest-u))*smoothstep(2.,2.36,age)*(1.-smoothstep(3.45,4.,age));
    energy+=dim*(.94*sweep+.48*crown*smoothstep(.5,.92,u));
    col+=gold*(cracks+.34*lip)*energy*fire;
    col+=mix(vec3(.33,1.38,1.65),gold,.13+.7*lip)*edge*(.61+energy*.41);
    col+=gold*energy*smoothstep(.91,1.,u)*.67;
    col+=vec3(.04,.36,.39)*exp(-12.*abs(stone.z))*(.32+wet);
    // The foam climbs unevenly into the vertical fissures at the waterline.
    float runup=.021+.025*sin(9.*angle+age*4.)+.093*wet*wet;
    float foam=1.-smoothstep(runup-.036,runup+.012,stone.z);
    col=mix(col,vec3(.24,1.24,1.32)*(.4+wet),foam);
    col=mix(col,vec3(.157,.27,.31),smoothstep(.76,4.1,-viewP.z/radius)*.26);
    gl_FragColor=vec4(col,1.);
  }
`,Xm=f4+`
  varying vec4 flow;
  void main() {
    float id=float(gl_InstanceID);
    float seed=hash(vec2(id,39.));
    float a=mod(floor(id/5.),20.)*2.4+key.x;
    float u=.26+.63*hash(vec2(id,11.));
    float down=1.-uv.y;
    vec3 p=talon(a,u,down*.47);
    float lift=smoothstep(.005,.16,p.y);
    vec2 d=dir(key.x+a);
    float w=(.012+.036*seed)*(.55+down);
    p.xz+=d*(.01+.076*down-.025*down*down)+rightOf(d)*(uv.x-.5)*w;
    p.y*=1.-down;
    flow=vec4(uv.x,down,id,lift*(1.-sink));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,Jm=`
  varying vec4 flow;
  void main() {
    vec2 p=flow.xy;
    float v=sqrt(max(.001,p.y))-age*.85+flow.z;
    float line=chop(vec2(p.x*4.+flow.z,v*3.7));
    float spray=noiseAt(vec2(p.x*19.,v*12.));
    float glass=pow(sat(line*.86+spray*.48),3.);
    float alpha=smoothstep(.0,.22,p.y)*(1.-smoothstep(.21,.5,abs(p.x-.5)));
    alpha*=flow.w*sat(.13+.72*glass);
    vec3 col=mix(vec3(.02,.34,.43),vec3(1.1,2.3,2.32),glass);
    gl_FragColor=vec4(col*(.62+.38*dim),alpha);
  }
`,ev=`
  varying vec2 pool;
  varying vec3 origin;
  void main(){
    pool=position.xy*3.08;
    origin=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix)/(radius*radius);
    vec3 p=vec3(pool.x,.52/radius,pool.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,tv=`
  varying vec2 pool;
  varying vec3 origin;
  uniform vec4 ridges[5];
  // The black water foreshadows five inverted peaks on land. Project the
  // line of sight past the water to each spire; no extra reflection pass.
  vec3 mirror(vec3 col,float ripple,float streak) {
    vec2 ray=pool-origin.xz;
    float inv=1./max(.0001,dot(ray,ray));
    for(int i=0;i<5;i++) {
      vec4 ridge=ridges[i];
      vec2 root=dir(ridge.x)*ridge.y;
      float t=dot(root-origin.xz,ray)*inv;
      float h=max(0.,t-1.)*abs(origin.y)/ridge.z;
      float w=.19*pow(sat(1.-h),.73);
      vec2 offset=root-(origin.xz+t*ray);
      float d=length(offset)+(.65*ripple+.35*streak-.5)*(.05+.14*h);
      float rim=smoothstep(.36,.93,d/max(.003,w));
      float body=(1.-smoothstep(w*.74,w+.014,d))*smoothstep(.9,1.01,t)*(1.-smoothstep(.8,1.,h));
      vec3 jade=vec3(.001,.009,.023)+vec3(.04,.29,.3)*rim;
      jade+=vec3(.28,.83,.91)*smoothstep(.57,.76,streak)*(.31+.69*rim);
      col=mix(col,jade,body);
    }
    return col;
  }
  void main(){
    float r=length(pool);
    float wake=smoothstep(0.,.82,age);
    float fade=1.-smoothstep(6.16,8.73,age);
    float ripple=chop(pool*17.4+age*.75);
    float size=1.45*wake+.24*(chop(pool*3.3)-.5);
    float a=1.-smoothstep(size-.39,size,r);
    a*=fade*smoothstep(0.,.29,age);
    float line=8.7*r+2.17*age+.56*ripple;
    float crest=strip(abs(fract(line)-.5),.038);
    vec3 shade=vec3(.001,.011,.021)+ripple*vec3(.004,.016,.021);
    vec3 col=mix(vec3(.016,.082,.112),shade,smoothstep(.53,1.,r+.0024*line));
    if(land<.5 && age<1.56) {
      vec2 shadow=pool-mix(caster.xz,vec2(0.,-.99),smoothstep(.0,1.5,age));
      shadow.x+=sin(shadow.y*5.+age*4.)*.1;
      float veil=1.-smoothstep(.08,.53,length(shadow*vec2(1.,.55))+.11*ripple);
      veil*=1.-smoothstep(.85,1.56,age);
      col=mix(col,shade*.29,veil);
      a=max(a,veil*smoothstep(.0,.33,age));
    }
    float glow=exp(-9.*abs(r-.74+.31*bend));
    float reeds=chop(pool*vec2(38.,4.)+vec2(.17*age,ripple*.71));
    col+=vec3(.03,.41,.43)*pow(reeds,4.)*land;
    if(land>.5 && bend<1.)col=mix(col,mirror(col,ripple,reeds),1.-bend);
    col+=vec3(.12,.69,.68)*(.22+glow)*crest*(.35+ripple);
    float thread=chop(pool/max(r,.03)*67.+.45*ripple);
    col+=vec3(.37,1.18,1.24)*smoothstep(.65,.83,thread)*bend*(1.-snap)*glow;
    gl_FragColor=vec4(col,a*mix(.73,.93,land));
  }
`,ov=`
  attribute vec4 key;
  varying vec4 sea;
  varying float coil;
  void main() {
    float id=float(gl_InstanceID);
    float front=step(5.,id);
    float delay=key.w;
    float action=sat((age-delay)/2.82);
    float expand=action*(1.64-.64*action);
    float lifting=smoothstep(delay-.08,delay+.54,age)*(1.-smoothstep(delay+.52,delay+1.54,age));
    float power=mix(.13+.51*lifting+.41*snap,.76*(1.-expand),front);
    float alpha=mix(smoothstep(.0,.58,age)*(1.-sink),smoothstep(delay,delay+.22,age)*(1.-action*action),front);
    vec2 d=dir(uv.x*tau);
    float q=hash(vec2(id,179.));
    float spray=.35+.51*noiseAt(11.*d-vec2(age*1.6,id))+.22*sin(17.*uv.x*tau+q*22.+age*4.);
    float local=.247+.029*sin(age*5.+q*27.)+.046*spray;
    local+=.157*(1.-smoothstep(delay-.55,delay+.2,age));
    float edge=mix(local,(2.22-.2*(id-5.))*expand,front);
    float f=uv.y-.5;
    float shoulder=exp(-16.*f*f);
    float reach=mix(.31,.274,front)*(.57+power);
    // Reuse the five outbound wave meshes. Before the claw closes, they
    // spiral inward, lifting into a whirlpool as their radii shrink.
    coil=0.;
    if(front>.5 && age<4.65){
      float t=sat((age-1.65-(id-5.)*.39)/1.22);
      float wind=t*(.78+.22*t);
      float arc=uv.x*tau*5.-age*4.6-3.*wind+q;
      float curl=.5+.5*sin(arc);
      edge=mix(1.44,.024,wind)+.106*curl;
      alpha=smoothstep(0.,.16,t)*(1.-smoothstep(.81,1.,t));
      power=.53+.49*wind;
      spray*=.65+.54*curl;
      reach=.28-.114*wind;
      shoulder*=1.+.45*wind;
      coil=wind;
    }
    float r=max(.001,edge+f*reach+.023*spray);
    vec2 xz=dir(key.x)*key.y+d*r;
    float height=shoulder*power*spray*mix(.224,.143,front);
    float y=.004+height+f*height*.51;
    vec4 eye=modelViewMatrix*vec4(xz.x,y,xz.y,1.);
    sea=vec4(xz,f,alpha*smoothstep(.047,.48,-eye.z/radius));
    gl_Position=projectionMatrix*eye;
  }
`,nv=`
  varying vec4 sea;
  varying float coil;
  void main(){
    vec2 p=sea.xy;
    float f=sea.z;
    float cloud=chop(p*26.+vec2(age*.67,f*3.));
    float grain=chop(p*89.+vec2(f*7.,age*2.3)+cloud*3.);
    float froth=.62*cloud+.38*grain;
    float lace=abs(f+.56*(froth-.51));
    float core=1.-smoothstep(.014,.18,lace);
    float rim=1.-smoothstep(.04,.5,abs(f));
    float opacity=sat(.31+core*.79+1.47*(froth-.5))*rim;
    vec3 col=mix(vec3(.014,.197,.23),vec3(.169,.96,.98),froth);
    col=mix(col,vec3(1.34,2.,2.12),core*smoothstep(.25,.61,grain));
    col+=vec3(.55,.72,.8)*smoothstep(.49,.79,grain);
    if(coil>0.){
      col*=vec3(.39,.77,.84);
      col+=vec3(2.1,.85,.09)*strip(f+.16*(cloud-.51),.043)*coil;
    }
    gl_FragColor=vec4(col*(.64+dim*.36),opacity*sea.w);
  }
`,sv=f4+`
  varying vec4 river;
  vec3 stream(float s,float twin) {
    float climb=sat(s);
    float rush=sat(s-1.);
    float a=climb*9.2-age*1.67+key.x*2.3+twin*.69;
    vec3 p=talon(a,.09+.91*climb,0.);
    vec2 outward=dir(key.x+a+.39*climb*sin(17.*key.x));
    p.xz+=outward*(1.-climb)*(.085+.047*twin+.17*exp(-12.*climb));
    p.y=max(.018,p.y);
    float turn=rush*(.14+.72*rush+twin*.32);
    float bow=sin(3.14159*rush);
    p.xz=(p.xz*cos(turn)+rightOf(p.xz)*sin(turn))*(1.-rush-.064*bow);
    p.y=mix(p.y,.087,rush*rush*(2.-rush))+.12*bow;
    return p;
  }
  void main(){
    float twin=step(5.,float(gl_InstanceID));
    float time=age-.082*twin;
    float lift=sat((time-2.02-.23*(key.w-.8))/(1.43-.23*(key.w-.8)));
    float plunge=sat((time-3.45)/.85);
    float head=lift+plunge*(.58+.42*plunge);
    float tail=max(0.,head-.67-.25*plunge);
    tail=mix(tail,2.,smoothstep(4.17,4.63,time));
    float s=mix(tail,head,uv.y);
    vec4 eye=modelViewMatrix*vec4(stream(s,twin),1.);
    vec3 tangent=mat3(modelViewMatrix)*(stream(s+.004,twin)-stream(s-.004,twin));
    vec3 across=cross(tangent,eye.xyz);
    across/=max(.00001,length(across));
    float taper=smoothstep(.0,.48,uv.y)*(1.-smoothstep(.91,1.,uv.y));
    float width=mix(.127,.047,twin)*(.28+.72*taper)*(1.+.148*sin(38.*s-age*28.));
    eye.xyz+=across*(uv.x-.5)*radius*width;
    float fade=smoothstep(.01,.25,lift)*(1.-smoothstep(4.25,4.63,time));
    float nearFade=smoothstep(.083,.51,-eye.z/radius);
    river=vec4(uv.x,uv.y,s+key.x,fade*nearFade*(1.-.27*twin));
    gl_Position=projectionMatrix*eye;
  }
`,av=`
  varying vec4 river;
  void main(){
    float x=river.x-.5;
    float y=river.z-age*1.13;
    float foam=chop(vec2(x*7.,y*5.));
    float grit=noiseAt(vec2(x*21.,y*22.));
    float edge=abs(x+.36*(foam-.5));
    float lace=strip(edge-.18,.017)*smoothstep(.27,.62,grit)+strip(edge,.054);
    float wake=1.-smoothstep(.04,.47,edge);
    float hot=smoothstep(.62,.94,river.y);
    float alpha=river.w*smoothstep(0.,.32,river.y)*(1.-smoothstep(.96,1.,river.y));
    vec3 jade=vec3(.013,.36,.48)+vec3(.09,.67,.73)*foam;
    vec3 gold=vec3(2.36,.92,.16);
    vec3 line=mix(vec3(.64,2.07,2.24),gold,.94*hot);
    vec3 col=mix(jade,line,sat(lace+.5*grit*hot));
    col+=gold*hot*hot*wake*.39;
    alpha*=sat(.55*lace+wake*(.18+.62*foam+.67*(grit-.5)));
    if(alpha<.098)discard;
    gl_FragColor=vec4(col*(.55+.45*dim),alpha);
  }
`,iv=`
  attribute vec4 key;
  varying vec4 jet;
  void main(){
    float launch=smoothstep(5.6,6.02+key.w*.14,age);
    float spread=smoothstep(5.76,7.62,age);
    float fall=smoothstep(6.32+key.w*.16,7.73+key.w*.14,age);
    float u=uv.y;
    vec2 d=dir(key.x);
    float core=key.y;
    float turbulence=sin(10.*u-14.*age+key.x*23.)*.015;
    float s=1.-core*.8;
    float wave=.16+key.w*.48;
    float r=(.084+1.4*spread+u*u*wave)*s+u*(.036+turbulence);
    float width=(.023+.09*u+.046*key.w)*s+.089*core;
    vec2 p=d*r+rightOf(d)*((uv.x-.5)*width*2.6);
    float h=launch*(1.-fall)*key.z;
    float y=(.002+u*h)*(1.-.55*spread*s);
    vec4 eye=modelViewMatrix*vec4(p.x,y,p.y,1.);
    float distanceFade=smoothstep(.06,1.44,-eye.z/radius);
    jet=vec4(uv,key.x,launch*(1.-fall)*distanceFade);
    gl_Position=projectionMatrix*eye;
  }
`,rv=`
  varying vec4 jet;
  void main(){
    vec2 p=jet.xy;
    vec2 uvw=p*vec2(6.,4.)+vec2(jet.z*15.,-age*4.3);
    float mist=chop(uvw);
    float glint=chop(uvw*vec2(4.,2.)+mist);
    float density=mix(mist,glint,.32);
    float sheet=(1.-smoothstep(.18,.5,abs(p.x-.5)))*(1.-smoothstep(.33,1.04,p.y+.61*(.54-mist)));
    sheet*=smoothstep(.0,.143,p.y)*(1.-smoothstep(.79,1.,p.y));
    float plume=sheet*sat(.4+(density-.5)*2.24);
    vec3 col=mix(vec3(.033,.44,.57),vec3(1.43,2.5,2.57),smoothstep(.31,.79,density));
    float flare=1.-smoothstep(5.82,6.45,age);
    col+=vec3(1.84,.89,.17)*flare*(1.-p.y)*dim;
    gl_FragColor=vec4(col*(.75+.25*dim),plume*jet.w);
  }
`,cv=`
  attribute vec4 key;
  varying vec3 streak;
  void main(){
    float id=float(gl_InstanceID);
    float a=hash(vec2(id,9.)), b=hash(vec2(id,7.)), c=hash(vec2(id,13.));
    // The first beads lift by the caster's left wrist. Their dimensions
    // stay in metres even in the smaller duel arena.
    if(id<40.) {
      float lift=smoothstep(.12*b,.88+.31*c,age);
      vec2 d=dir(tau*a+lift*1.53)*(.12+b*.86);
      vec3 offset=vec3(d.x-.5,.12+.32*b+lift*(1.1+c),d.y-.44);
      vec4 eye=modelViewMatrix*vec4(caster+offset/radius,1.);
      eye.xy+=position.xy*vec2(.83,1.27)*(.014+.063*c);
      float mask=smoothstep(.0,.25,age)*(1.-smoothstep(.82,1.3,age));
      streak=vec3(uv,mask*smoothstep(.27,.83,-eye.z));
      gl_Position=projectionMatrix*eye;
      return;
    }
    float rain=step(5.,key.w);
    float life=fract(age*(1.28+.56*b)+a);
    float pressure=1.-smoothstep(key.w+.73,key.w+1.44,age);
    float up=4.*life*(1.-life)*(.08+.28*pressure)*c;
    float dt=age-5.65-.44*a;
    float flight=sat(dt/(1.28+1.1*c));
    float high=4.*flight*(1.-flight)*(.44+1.41*b);
    float y=mix(up,high,rain);
    float span=mix(.148+.39*life*b,.08+2.2*flight*a,rain);
    vec2 xz=dir(key.x)*key.y+dir(c*31.4)*span;
    vec4 eye=modelViewMatrix*vec4(xz.x,y,xz.y,1.);
    float width=.0019+.006*b;
    float len=.004+.014*a+.063*rain*abs(2.*flight-1.);
    float mask=mix(smoothstep(key.w,key.w+.41,age)*(1.-sink),smoothstep(.0,.18,flight)*(1.-smoothstep(.86,1.,flight)),rain);
    eye.xy+=radius*vec2(position.x*width+.004*position.y,position.y*len);
    streak=vec3(uv,mask*smoothstep(.04,.12,-eye.z/radius));
    gl_Position=projectionMatrix*eye;
  }
`,lv=`
  varying vec3 streak;
  void main(){
    float a=1.-smoothstep(.018,.25,dot(streak.xy-.5,streak.xy-.5));
    gl_FragColor=vec4(vec3(1.45,2.2,2.32)*(.47+.53*dim),a*streak.z);
  }
`;function fv(e){const t=new St;t.name="水泽国度",t.visible=!1,e.add(t);const o={};for(const g of["age","radius","dim","land","bend","snap","sink"])o[g]={value:0};o.ridges={value:new Float32Array(Pu.flat())},o.caster={value:new Ce};function n(g,v,k,C,q){const z=new st({uniforms:o,vertexShader:Sp+k,fragmentShader:Zm+C,side:Je,forceSinglePass:!0,transparent:q>0,depthWrite:q===0}),T=new wt(v,z);return T.name=t.name+" · "+g,T.renderOrder=q,T.frustumCulled=!1,t.add(T),T}const i=g=>Pu[g%5],s=n("五峰",Er(44,40,5,i),Ym,Gm,0),r=n("深影",new Kt,ev,tv,1);k5(r.material,-2);const a=n("垂瀑",Er(2,12,100,i),Xm,Jm,2),c=n("涌潮",Er(120,12,10,g=>g<5?i(g):[0,0,0,5.6+(g-5)*.145]),ov,nv,3),f=n("逆流",Er(1,128,10,i),sv,av,4);f.material.depthWrite=!0;const l=n("冲天水柱",Er(5,18,36,g=>{const v=g<6,k=g*.618034%1;return[i(g)[0]+.63+(k-.5)*.74,v?1:0,v?1.59-.52*k:.62+.71*k,g*.327%1]}),iv,rv,4),d=n("回雨",Er(1,1,2e3,g=>g%2?i(g):[0,0,0,5.6]),cv,lv,5),{smoothstep:u}=De;function m(){t.visible=!1}function p({t:g,dir:v,center:k,origin:C=k,radius:q,water:z,quality:T=!0,reduced:b=!1}){if(!(g>=0&&g<9))return m();t.visible=!0,t.position.copy(k),t.rotation.y=Math.atan2(-v.x,-v.z),t.scale.setScalar(q);const x=C.x-k.x,P=C.z-k.z;o.caster.value.set(-x*v.z+P*v.x,C.y-k.y,-x*v.x-P*v.z).divideScalar(q),o.age.value=g,o.radius.value=q,o.dim.value=b?.38:1,o.land.value=z?0:1,o.bend.value=u(g,4.3,5.45),o.snap.value=u(g,5.6,5.89),o.sink.value=u(g,6.05,6.68),r.visible=g<8.73,s.visible=a.visible=g>=.8&&g<6.68,a.geometry.instanceCount=T?100:50,c.geometry.instanceCount=g>=1.65&&g<4.65||g>=5.6?10:5,f.visible=g>=2.02&&g<4.72,f.geometry.instanceCount=T?10:5,l.visible=g>=5.6&&g<7.9,l.geometry.instanceCount=T?36:21,d.visible=g<8.5,d.geometry.instanceCount=g<.8?40:T?2e3:800}return{update:p,clear:m}}const Y0=(e,t,o)=>De.smoothstep(o,e,t),zi=new Ce,Pa=new Ce,g2=e=>Y0(1.04,2.94,e)*(1-Y0(4.57,5.16,e)),Ap=e=>86*Y0(.45,2.88,e)*(1-Y0(4.63,5.86,e)),Tp=.365,dv=e=>Math.PI*(Y0(.5,2.28,e)+Y0(4.59,5.36,e));function uv(e,t,o,n=o.origin){const{id:i,center:s,dir:r,t:a,origin:c,axis:f,radius:l}=o;if(i==="still")return 0;let d,u;if(i==="tide"){const m=Y0(.36,3.04,a),p=Y0(4.18,5.48,a),g=Y0(5.6,5.9,a)*(1-Y0(5.9,6.54,a)),v=De.clamp((1.4-e.aspect)/.94,0,1),k=Y0(2.68,4.29,a)*(1-Y0(4.3,5.48,a)),C=1.12+(1.04+.9*v)*m-.14*p+.17*g-.13*k*(1-v);zi.copy(s).addScaledVector(r,-C*l).addScaledVector(f,(-.12+.19*m-.16*k)*l),zi.y=Math.max(c.y+2,s.y+l*(.094+.22*m+.38*p)),Pa.copy(s),Pa.y+=l*(.17+.36*m-.21*g),d=Y0(.14,1.66,a)*(1-Y0(6.22,8.28,a)),u=3+v*35+5*Math.sin(m*Math.PI)-5*p*(1-v)+10*g}else{const m=g2(a),p=Y0(4.57,5.16,a),g=De.clamp((1.2-e.aspect)/.76,0,1),v=Y0(1.36,3.07,a)*(1-p),k=Y0(4.58,5.45,a)*(1-Y0(5.83,6.99,a)),C=.065+(Tp-.065)*m-.32*p,q=8.6+(6.5-1.7*v)*g-3.02*v+20*k;Pa.copy(n),Pa.y+=Ap(a),Pa.y+=1.14,zi.copy(Pa).addScaledVector(r,-Math.cos(C)*q),zi.y-=Math.sin(C)*q,zi.y+=6.6*k,Pa.y+=4.4*k,d=Y0(.02,.46,a)*(1-Y0(6.03,7.25,a)),u=4-13*m+10*k+9*g}return d?(t.position.copy(zi),t.lookAt(Pa),e.position.lerp(zi,d),e.quaternion.slerp(t.quaternion,d),u*d):0}const pv=`
  uniform vec3 leftPalm,rightPalm,rider;
  uniform vec2 across;
  uniform float clockT,force;
  varying vec3 tint;
  varying float intensity;
  float beat(float x) {
    return exp(-7.*abs(x-3.07))+.85*exp(-8.*abs(x-3.77))+1.35*exp(-10.*abs(x-4.60));
  }
  float signing(){
    return smoothstep(1.8,2.31,clockT)*(1.-smoothstep(4.5,4.67,clockT));
  }
  vec3 silk(float q,float side,float layer) {
    float t=clockT;
    float gather=smoothstep(2.32,3.08,t)*(1.-smoothstep(3.1,3.75,t));
    float open=smoothstep(4.39,4.75,t);
    float radius=(1.-.38*gather+1.3*open)*(.55+1.48*q+.17*layer);
    float phi=1.8*t-5.76*q+.47*layer+.23*sin(4.*t+layer+5.*q);
    vec2 orbit=across*cos(phi)+vec2(-across.y,across.x)*sin(phi);
    vec3 hand=side<0.?leftPalm:rightPalm;
    float height=1.36-2.76*q-.06*layer+.39*sin(7.*q-2.7*t+.32*layer)+open*(1.+2.*q);
    vec3 curve=rider+vec3(orbit.x*side*radius,height,orbit.y*side*radius);
    // Approach the wrists from below so the fingers stay visible during the seals.
    curve.y-=.41*signing()*(1.-smoothstep(.12,.6,q));
    return mix(hand,curve,smoothstep(0.,.51,q));
  }`,hv=`
  ${W3}
  uniform sampler2D depth;
  uniform vec2 pixel;
  varying float intensity;
  varying vec3 tint;
  void occlude() {
    if(intensity<.002||behindSurface(texture2D(depth,gl_FragCoord.xy*pixel).r,.000001)) discard;
  }`;function gv(e,t){const{fxScene:o,depth:n,pix:i}=e.userData.lightTrails,s=new Ce,r=new Ce,a={leftPalm:{value:s},rightPalm:{value:r},rider:{value:t.root.position},clockT:{value:0},across:{value:new C2},force:{value:1},pixel:{value:i},depth:{value:n}},c=(C,q)=>new st({uniforms:a,vertexShader:pv+C,fragmentShader:hv+q,depthTest:!1,depthWrite:!1,transparent:!0,side:Je,blending:Gc}),f=new St;f.name="残夜 · 引日",f.visible=!1,o.add(f);const l=new _t,d=[],u=[],m=84;for(let C=0;C<8;C++)for(let q=0;q<=m;q++){const z=d.length/3;d.push(q/m,-1,C,q/m,1,C),q&&u.push(z-2,z-1,z,z,z-1,z+1)}l.setAttribute("position",new Oe(d,3)),l.setIndex(u);const p=new wt(l,c(`
    varying float lateral;
    void main() {
      float q=position.x;
      float side=mod(position.z,2.)*2.-1.;
      float layer=floor(position.z*.5);
      float wave=beat(clockT);
      vec3 at=silk(q,side,layer);
      vec3 tangent=silk(q+.004,side,layer)-silk(q-.004,side,layer);
      vec3 edge=normalize(cross(tangent,cameraPosition-at)+vec3(.0000001));
      float wide=layer==0.?.074:.031;
      wide*=(.36+.74*sin(3.14159*q))*(1.+.65*wave);
      gl_Position=projectionMatrix*viewMatrix*vec4(at+position.y*wide*edge,1.);
      lateral=position.y;
      float run=.58+.42*cos(q*16.+clockT*6.+layer*1.4);
      intensity=force*(.18+wave+.87*run)*pow(1.-q,1.1)*smoothstep(.01,.17,q);
      intensity*=mix(1.,smoothstep(.105,.32,q),signing());
      tint=mix(vec3(2.7,.48,.03),vec3(2.1,1.8,.73),run*run)*(.93-.13*layer);
    }`,`
    varying float lateral;
    void main(){
      occlude();
      float x=abs(lateral);
      gl_FragColor=vec4(tint,(.26*exp(-3.4*x*x)+1.4*exp(-15.*x))*intensity);
    }`));p.frustumCulled=!1,f.add(p);const g=new Float32Array(490*3);for(let C=0;C<g.length/3;C++)g[C*3]=C<2?-1:C*.75487767%1,g[C*3+1]=C%2?1:-1,g[C*3+2]=C*.56984029%1;const v=new _t;v.setAttribute("position",new _s(g,3));const k=new ai(v,c(`
    uniform vec2 pixel;
    varying float center;
    void main() {
      float side=position.y,seed=position.z;
      float wave=beat(clockT);
      float q=fract(position.x-clockT*(.31+.18*seed));
      float angle=31.*seed+clockT*4.1;
      vec3 p=silk(q,side,floor(4.*seed));
      p+=vec3(sin(angle),cos(angle*1.7),sin(angle*.74))*(.04+q*.34);
      center=position.x<0.?1.:0.;
      float diameter=.013+.036*seed*seed;
      intensity=sin(q*3.14159)*(.32+.68*seed);
      float close=signing();
      intensity*=mix(1.,smoothstep(.12,.37,q),close);
      if(center>.5) {
        p=side<0.?leftPalm:rightPalm;
        float joined=1.-smoothstep(.14,.36,distance(leftPalm,rightPalm));
        p.y-=.065*close*joined;
        p+=normalize(cameraPosition-p)*.065;
        diameter=mix(.415+.15*wave,.145+.025*wave-.06*joined,close);
        intensity=mix(.86+.3*wave,.41+.1*wave-.35*joined,close);
      }
      vec4 mv=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(.5*diameter*projectionMatrix[1][1]/(pixel.y*max(.1,-mv.z)),1.7,200.);
      intensity*=force*smoothstep(.8,2.4,-mv.z);
      tint=mix(vec3(2.8,.7,.06),vec3(3.4,2.3,.93),seed);
    }`,`
    varying float center;
    void main(){
      occlude();
      vec2 v=gl_PointCoord*2.-1.;
      float r2=dot(v,v);
      float falloff=exp(-4.*r2);
      if(center>.5){
        float ray=exp(-55.*abs(v.y))+exp(-52.*abs(v.x));
        falloff=3.6*exp(-119.*r2)+.9*exp(-26.*r2)+.25*falloff+.65*ray*(1.-smoothstep(.0,1.,r2));
      }
      gl_FragColor=vec4(tint,intensity*falloff);
    }`));return k.frustumCulled=!1,f.add(k),{left:s,right:r,clear(){f.visible=!1},update(C){const{t:q,axis:z}=C;if(f.visible=q>.12&&q<4.96&&t.root.visible,!f.visible){s.copy(t.root.position),r.copy(t.root.position);return}t.palms[0].localToWorld(s.set(0,-.06,-.015)),t.palms[1].localToWorld(r.set(0,-.06,-.015)),a.across.value.set(z.x,z.z),a.clockT.value=q,a.force.value=De.smoothstep(q,.12,.69)*(1-De.smoothstep(q,4.6,4.96))*(C.directed?1:.51),v.setDrawRange(0,C.quality?490:210),l.setDrawRange(0,m*6*(C.quality?8:4))}}}const qp=`
  uniform vec4 path,cutAxis,cutState;
  uniform vec2 anchor;
  uniform sampler2D floorTex,ripple;
  uniform float ground[12],clockT,light;
  vec2 seaPoint(float along,float offset){
    return path.xy+along*path.zw+offset*vec2(-path.w,path.z);
  }
  float seaMask(vec2 p){
    vec2 q=abs(p-anchor);
    float dry=smoothstep(.48,.8,texture2D(floorTex,p/1280.).r);
    float wet=1.-dry*(1.-smoothstep(585.,640.,max(q.x,q.y)));
    if(cutState.x>0.){
      vec2 rel=p-cutAxis.xy;
      float u=dot(rel,cutAxis.zw),v=abs(dot(rel,vec2(-cutAxis.w,cutAxis.z)));
      float w=4.+41.*smoothstep(0.,90.,u);
      float open=smoothstep(0.,24.,u)*(1.-smoothstep(cutState.y-36.,cutState.y,u));
      // 让出两侧下泄的水帘，直到外唇上才接起新浪。
      wet*=1.-open*(1.-smoothstep(1.13*w+2.,1.13*w+18.,v))*(1.-smoothstep(45.,${M5}.,cutState.x));
    }
    return wet*smoothstep(4.,24.,length(cameraPosition.xz-p)+.16*max(0.,cameraPosition.y));
  }
  float coastline(float along){
    float f=clamp(along/50.-.5,0.,11.);
    int i=int(f);
    float a=step(ground[i],0.), b=step(ground[min(i+1,11)],0.);
    float coast=mix(a,b,smoothstep(.2,.8,fract(f)));
    return coast*smoothstep(0.,39.,along)*smoothstep(0.,46.,600.-along);
  }
  struct Wave {float age; float reach; float height; float strength;};
  Wave wave(float along,float side){
    float age=max(0.,clockT-4.60-(1.-along/600.)*.97);
    float phase=along*.047+side*5.1;
    float t=age*2.6;
    float chop=sin(phase+t)+.59*sin(phase*2.37-t*1.55)+.22*sin(phase*5.3+t*3.1);
    float run=1.-exp(-age*4.3);
    float reach=59.+age*49.+16.*run+5.*chop;
    float force=coastline(along)*(1.-smoothstep(7.83,8.49,clockT));
    float heave=(1.-exp(-age*8.1))*exp(-.91*max(0.,age-.32));
    float height=(100.+21.*chop+18.*sin(phase*.48-1.4*t))*heave*force;
    return Wave(age,reach,height,force);
  }
`,mv=qp+`
  varying vec3 world;
  varying vec4 flow;
  void main(){
    float side=gl_InstanceID==0?-1.:1.;
    float along=uv.x*600.;
    Wave w=wave(along,side);
    // 一条横剖面从内侧缓坡出水，冲到外侧反卷，再从浪腹扎回水下。
    float v=uv.y*2.-1.;
    float slope=v<0.?v*1.71:v*2.41;
    float ridge=exp(-slope*slope)*(1.-v*v);
    float curl=smoothstep(.07,.7,w.age);
    float phase=along*.093+side*4.+1.87*w.age;
    float roll=sin(phase+2.7*v)+.33*sin(phase*2.85-5.8*v+w.age*5.);
    float width=w.reach+v*(42.+8.*curl)+w.height*ridge*ridge*(.14+.23*curl)+3.1*roll;
    float range=along+ridge*(3.2*roll-15.*curl);
    float band=(v+.68+.034*roll)*9.3;
    float cap=exp(-band*band);
    ridge+=cap*(.083+.045*roll);
    #ifdef FROTH
      // 薄浪冠沿各自的流线撕开，先直冲，再被向外的水流甩落。
      float seed=textureLod(ripple,vec2(along*.012,side*.31-w.age*.08),3.).b;
      float jet=smoothstep(.29,.71,seed+.12*roll);
      float l=uv.y;
      float rush=smoothstep(.01,.32,w.age);
      range=along+3.2*roll-15.*curl-l*(6.+6.*jet);
      width=w.reach+w.height*(.14+.23*curl)+l*(10.+w.height*(.18+.42*jet)*rush);
      ridge=.78+l*(.29+.62*jet)-l*l*(.06+.49*curl);
      cap=l;
    #endif
    // 让顶点各取约一个网格间距的平均值，细碎的纹理留到片元，避免轮廓锯齿。
    float foam=textureLod(ripple,vec2(along*.012,uv.y*.48-w.age*.23),4.).b;
    width+=10.*(foam-.5);
    vec2 p=seaPoint(range,side*max(23.,width));
    float h=w.height*ridge*(.86+.28*foam+.061*roll)*seaMask(p)-4.2;
    world=vec3(p.x,h,p.y);
    flow=vec4(along*side,uv.y,w.age,cap);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,vv=`
  uniform sampler2D ripple;
  uniform float light;
  varying vec3 world;
  varying vec4 flow;
  void main(){
    vec3 eye=cameraPosition-world;
    vec3 n=normalize(cross(dFdx(world),dFdy(world))+vec3(.0000001));
    float age=flow.z;
    // 上冲的流线拉长，过顶后反向滑落。用海面本身的湍流和泡壁贴图。
    vec2 uv=vec2(flow.x,world.y+flow.y*57.-min(age,.42)*112.+max(0.,age-.42)*33.);
    vec4 curl=texture2D(ripple,uv*vec2(.009,.0034));
    vec4 rake=texture2D(ripple,uv*vec2(.029,.012)+.17*curl.bg);
    vec4 grain=texture2D(ripple,uv*vec2(.094,.056)+.088*rake.gb);
    float streak=.43*curl.b+.35*rake.b+.22*grain.b;
    float peak=1.-smoothstep(.0,.21,abs(flow.y-.5));
    float surge=.39*flow.w+.17*(1.-smoothstep(.0,6.,world.y));
    #ifdef FROTH
      peak=.91+.09*flow.w;
      surge=0.;
      if(streak+.091*(.5-grain.a)<.20+flow.w*.41)discard;
    #endif
    if(world.y<-.5)discard;
    float foam=smoothstep(.69,.98,peak*.42+surge+streak+.26*(.5-grain.a));
    float veins=smoothstep(.53,.69,.42*rake.b+.58*grain.b);
    float fresnel=1.-abs(dot(n,normalize(eye)));
    float glow=light*(1.-smoothstep(.64,2.48,age))*smoothstep(8.,55.,length(eye))*smoothstep(1.,24.,world.y);
    float sun=smoothstep(.42,1.,peak+.46*(streak-.51))*(.27+.73*max(0.,n.y));
    vec3 water=mix(vec3(.003,.021,.064),vec3(.032,.38,.48),
                   smoothstep(.31,.74,streak+.17*peak)*(.51+.49*peak));
    water+=vec3(.12,.31,.33)*(veins+.23*fresnel*fresnel);
    vec3 crest=mix(vec3(.24,.56,.66),vec3(.88,1.14,1.16),streak);
    crest=mix(crest,vec3(1.56,.67,.21),sun*glow);
    vec3 col=mix(water,crest,foam);
    col+=vec3(.98,.27,.05)*glow*veins*(.14+.68*sun);
    col=mix(vec3(.066,.142,.185)*(.67+.53*streak),col,smoothstep(-1.,6.,world.y));
    gl_FragColor=vec4(col,1.);
  }
`,xv=qp+`
  uniform vec2 pixel;
  varying vec4 plume;
  void main(){
    float side=position.z<.5?-1.:1.;
    float along=600.*position.x;
    float size=fract(position.z*51.3);
    float velocity=fract(position.x*71.9+position.y);
    float mist=step(.74,size);
    Wave w=wave(along,side);
    float life=.54+.64*velocity;
    float age=fract(position.y+w.age/life);
    float arc=4.*age*(1.-age);
    float width=w.reach+w.height*(.06+.32*position.y)+age*(13.+57.*velocity);
    float height=w.height*(.72+.36*position.y+arc*(.12+.71*velocity));
    float foot=step(fract(position.z*37.),.38);
    if(foot>.5){
      width=max(22.,w.reach-23.-age*(8.+20.*velocity));
      height=w.height*(.044+.10*position.y+arc*(.085+.12*velocity));
    }
    vec2 p=seaPoint(along-age*(12.+33.*velocity),side*width);
    float power=seaMask(p);
    vec4 eye=viewMatrix*vec4(p.x,height*power-3.,p.y,1.);
    float opacity=arc*power*w.strength*smoothstep(0.,.12,w.age)*smoothstep(3.,17.,height);
    opacity*=smoothstep(9.,45.,-eye.z);
    float radius=mix(.22+size*1.37,7.+18.*age,mist);
    gl_PointSize=clamp(radius*projectionMatrix[1][1]/(pixel.y*max(1.,-eye.z)),1.,74.);
    plume=vec4(opacity,position.z+age*.12,mist,light*(1.-smoothstep(.64,2.48,w.age))*(1.-.69*foot));
    gl_Position=opacity<.003?vec4(2.,2.,2.,1.):projectionMatrix*eye;
  }
`,yv=`
  uniform sampler2D ripple;
  varying vec4 plume;
  void main(){
    vec2 uv=gl_PointCoord-.5;
    float cloud=texture2D(ripple,uv*.26+plume.y).b;
    float a=plume.x*(1.-smoothstep(.02,.25,dot(uv,uv)));
    a*=mix(.83,.136*smoothstep(.29,.67,cloud),plume.z);
    vec3 col=mix(vec3(.32,.67,.81),vec3(1.54,.71,.25),plume.w*smoothstep(.25,.66,cloud));
    gl_FragColor=vec4(col,a);
  }
`;function wv(e){const t={...e.userData.sea,pixel:{value:e.userData.lightTrails.pix},path:{value:new or},ground:{value:new Float32Array(12)},clockT:{value:0},light:{value:1}};function o(p){const g=new st({uniforms:t,defines:p?{FROTH:1}:{},vertexShader:mv,fragmentShader:vv,side:Je,toneMapped:!1}),v=new jo(new Kt(1,1,256,p?9:32),g,2);return v.name=p?"残夜 · 碎浪":"残夜 · 分潮",v.renderOrder=5,v.frustumCulled=v.visible=!1,e.add(v),v}const n=o(!1),i=n.geometry,s=new Kt(1,1,160,22),r=o(!0),a=5400,c=new _t;let f=67289;const l=Float32Array.from({length:a*3},()=>(f=Math.imul(1664525,f)+1013904223>>>0,f/4294967296));c.setAttribute("position",new _s(l,3));const d=new ai(c,new st({uniforms:t,vertexShader:xv,fragmentShader:yv,transparent:!0,depthWrite:!1,toneMapped:!1}));d.name="残夜 · 飞沫",d.renderOrder=16,d.frustumCulled=d.visible=!1,e.add(d);function u(){n.visible=r.visible=d.visible=!1}function m({t:p,dir:g,origin:v,reduced:k,quality:C,ground:q}){if(p<=4.6||p>=8.5||!q.some(bv))return u();t.clockT.value=p,t.path.value.set(v.x,v.z,g.x,g.z),t.ground.value=q,t.light.value=k?.42:1,n.visible=d.visible=!0,n.geometry=C?i:s,r.visible=C,c.setDrawRange(0,C?a:1750)}return{update:m,clear:u}}const bv=e=>e<=0;function kv(e,t,o){const{fxScene:n,depth:i,pix:s}=e.userData.lightTrails,r=1850,a=new _t,c=new Float32Array(r*3);let f=15473;const l=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<c.length;p++)c[p]=l();a.setAttribute("position",new _s(c,3));const d=new C2,u=new st({uniforms:{phase:{value:t},path:{value:o},heights:{value:d},depth:{value:i},pixel:{value:s}},depthTest:!1,depthWrite:!1,transparent:!0,blending:Gc,vertexShader:`
      uniform vec4 phase,path;
      uniform vec2 heights,pixel;
      varying float alpha;
      varying vec3 tint;
      void main(){
        float t=phase.x;
        vec3 seed=position;
        vec2 side=vec2(-path.w,path.z);
        float ridge=fract(seed.z*91.);
        float spread=seed.z<.5?-1.:1.;
        float range=seed.x*600.;
        float time=t-4.60-(1.-seed.x)*.97;
        float age=max(0.,time);
        // Palm-sized sparks are swept off the crest; the other half drift
        // up from the dark foreground and give the sun a tangible scale.
        float u=seed.x*seed.x;
        float lift=0.;
        float width=0.;
        float size=1.;
        if(seed.y>.5){
          float v=2.*seed.y-1.;
          lift=age*(81.*v+27.-52.*age);
          width=spread*(23.+86.*ridge+age*(5.+31.*v));
          range-=age*(28.+45.*ridge);
          alpha=smoothstep(.0,.054,time)*(1.-smoothstep(.49,1.89,time));
          size=.21+.33*ridge;
        }else{
          float cycle=fract(2.*seed.y+.126*t+.17*ridge);
          lift=cycle*(18.+83.*u)-6.;
          width=spread*(2.+111.*ridge)*(u+.064)+sin(seed.x*94.+t*1.5)*1.7;
          range=5.+u*210.;
          alpha=sin(cycle*3.14159)*smoothstep(2.12,4.24,t);
          size=.034+.043*ridge+u*.19;
        }
        float altitude=mix(heights.x,heights.y,clamp(range/242.,.0,1.));
        vec2 xz=path.xy+path.zw*range+side*width;
        vec3 p=vec3(xz.x,altitude+lift,xz.y);
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*projectionMatrix[1][1]/(pixel.y*max(1.,-mv.z)),1.8,25.);
        alpha*=phase.y*phase.w*smoothstep(1.,5.,-mv.z);
        tint=mix(vec3(1.5,.36,.044),vec3(2.42,1.54,.44),ridge);
      }`,fragmentShader:`
      uniform vec2 pixel;
      ${W3}
      uniform sampler2D depth;
      varying float alpha;
      varying vec3 tint;
      void main(){
        if(alpha<.003||behindSurface(texture2D(depth,gl_FragCoord.xy*pixel).r,.0000001)) discard;
        vec2 uv=gl_PointCoord*2.-1.;
        float q=dot(uv,uv);
        float glow=exp(-4.*q)+1.41*exp(-22.*q);
        gl_FragColor=vec4(tint,glow*alpha);
      }`}),m=new ai(a,u);return m.name="残夜 · 金尘",m.frustumCulled=m.visible=!1,n.add(m),{points:m,draw(p){m.visible=p.t>2.12,d.set(p.origin.y,p.water?0:p.center.y),a.setDrawRange(0,p.quality?r:850)}}}function Mv(e,t,o){const n=gv(e,o),i={phase:new or,path:new or,rider:new Ce,lens:new C2,left:n.left,right:n.right},s=kv(e,i.phase,i.path),r=wv(e);function a(){t.divineDawn===i&&(t.divineDawn=null),i.phase.set(0,0,0,0),s.points.visible=!1,n.clear(),r.clear()}function c(f){const{t:l,dir:d,origin:u,camera:m,reduced:p}=f;if(l<=0||l>=8.5)return a();const g=be(0,1.18,l)*(1-be(6.12,8.5,l)),v=f.directed?g2(l):0,k=Math.min(.369,Math.max(.14,m.aspect*.366)),C=De.lerp(k,Math.min(.492,m.aspect*.46),v);i.lens.set(v,Tp),i.phase.set(l,g,C,p?.48:1),i.path.set(u.x,u.z,d.x,d.z),i.rider.copy(f.hero??u),t.divineDawn=i,s.draw(f),n.update(f),r.update(f)}return{update:c,clear:a}}const Lu=`
  uniform float drift,land,narrow;
  vec3 wall(float u,float v,float back){
    float fall=max(drift,0.);
    float sweep=sin(10.*v+3.*u)+.45*sin(24.*v-7.*u)+.23*cos(51.*v+10.*u);
    float th=mix(-1.42,2.87,u)+.08*sweep+drift*.58;
    float r=.286+.017*sweep+.036*back;
    float x=.312+r*cos(th)+v*(.36+.34*v)-.9*pow(1.-u,5.);
    float y=.035+r*sin(th)-.176*v*v+.095*back;
    x+=.24*back-drift*.39;
    y+=.13*min(drift,0.)-fall*fall*1.27;
    float z=-.97-.26*back+v*.48+.084*sin(3.6*u-1.7*v)+drift*.30;
    return vec3(x*narrow,y,z);
  }
`,Vu={transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0};function zv(e,t){const o=new Kt(1,1,64,96),n=new jo(o,new st({...Vu,uniforms:t,vertexShader:Lu+`
      varying vec2 st;
      varying vec3 eye;
      varying float back;
      void main(){
        st=uv;
        back=1.-float(gl_InstanceID);
        vec3 p=wall(uv.x,uv.y*2.-1.,back);
        eye=(modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 eye;
      varying float back;
      uniform float drift,land,alpha;
      float rand(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
        return mix(mix(rand(i),rand(i+vec2(1,0)),u.x),mix(rand(i+vec2(0,1)),rand(i+1.),u.x),u.y);
      }
      void main(){
        vec2 u=st+vec2(-drift*.15,3.*back);
        u.y+=.019*sin(7.*u.x+u.y*14.)+.005*cos(17.*u.x-26.*u.y);
        float fold=noise(u*vec2(5.,54.));
        float ridge=noise(u*vec2(13.,182.));
        float vein=noise(u*vec2(31.,372.));
        float mask=.43*fold+.32*ridge+.25*vein;
        float foam=smoothstep(.87,1.28,st.x+.52*mask);
        float threads=smoothstep(.72,.84,ridge*.52+vein*.48);
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        float glint=pow(1.-abs(dot(n,normalize(eye))),2.);
        vec3 base=mix(vec3(.006,.035,.048),vec3(.075,.32,.35),mask*mask*1.7);
        base*=.45+1.61*pow(max(0.,st.x),2.);
        vec3 light=vec3(.68,.94,1.);
        vec3 col=mix(base,light,foam)+light*(threads*.40+glint*.34);
        float edge=smoothstep(.053,.43,st.x)*smoothstep(.0,.19,min(st.y,1.-st.y));
        edge*=smoothstep(.0,.055,1.-st.x+.12*(mask-.55));
        // 山上留一股裹着碎石的风，掏空水墙内层。
        float strength=mix(.80+.16*foam,.42*(threads+foam)+.06,land);
        float visible=smoothstep(2.,20.,-eye.z);
        gl_FragColor=vec4(col,edge*visible*strength*alpha*(1.-.46*back));
      }`}),2);n.name="定身术 · 双叠浪",n.renderOrder=5,n.frustumCulled=!1,e.add(n);const i=new jo(new G3(1),new st({...Vu,side:F5,uniforms:t,vertexShader:Lu+`
      varying float light,facing;
      float hash(float p){return fract(sin(p)*3243.519);}
      void main(){
        float i=float(gl_InstanceID);
        float v=hash(11.*i+8.)*1.92-.96;
        float u=.68+.32*hash(8.*i+21.);
        float seed=hash(4.54*i+75.);
        vec3 p=wall(u,v,step(.72,hash(i*2.81)));
        float h=hash(i+5.)*hash(i+4.);
        p+=vec3(-.14,.1,.06)*h;
        p.y+=drift*.21*h;
        p+=vec3(.88*position.x+.5*position.y,position.y,.65*position.z)*(.0007+.0058*seed*seed);
        facing=max(0.,normalize(normalMatrix*normal).z);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        light=(.3+.72*seed)*smoothstep(1.,14.,-eye.z);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying float light,facing;
      uniform float land,alpha;
      void main(){
        gl_FragColor=vec4(mix(vec3(.92,1.22,1.35),vec3(.49,.41,.25),land),alpha*light*(1.-land*.64)*(.24+.76*facing));
      }`}),1950);return i.name="定身术 · 碎玉",i.frustumCulled=!1,i.renderOrder=6,e.add(i),s=>{i.count=s?1950:540}}function Sv(){const e=w5()?.5:1,t=document.createElement("canvas");t.width=t.height=1024*e;const o=t.getContext("2d");e!==1&&o.scale(e,e),o.fillStyle="#000",o.fillRect(0,0,1024,1024),o.translate(512,512),o.scale(2,2),o.save(),o.rotate(-.054),o.translate(-7,4);const n=new Path2D(["M-40 -121Q-9 -125 3 -104L-2 -89Q-20 -92 -40 -121Z","M-96 -95Q-91 -34 -130 -33Q-141 -49 -119 -65L-100 -98Z","M-102 -76Q-1 -87 77 -105Q98 -108 128 -75L117 -72Q91 -71 59 -49L79 -87Q-7 -75 -78 -60L-102 -68Z","M-77 -30Q-36 -30 41 -54Q55 -58 69 -45L63 -37Q-17 -26 -61 -14Z","M-13 -30L13 -34L5 -13L3 51L-10 53L-13 32L-10 -12L-18 -26Z","M-3 5Q32 -2 47 -13Q64 -18 75 -4Q50 1 1 16Z","M-58 4Q-30 8 -36 22Q-56 89 -126 123Q-70 78 -56 26L-63 9Z","M-58 35Q-30 19 3 42Q76 79 166 70L123 87L158 81Q96 111 58 95Q32 87 -15 52Q-35 36 -58 40Z"].join(" "));o.fillStyle=o.strokeStyle="#f00",o.shadowColor="#b00",o.shadowBlur=22,o.fill(n),o.shadowBlur=0,o.lineWidth=1.6,o.stroke(new Path2D("M-128 -37Q-109 -50 -99 -80 M-77 -80L73 -109 M-41 -33L34 -55 M2 17L52 4 M-109 100L-64 50 M-33 32Q65 84 111 77L151 74 M6 60Q72 116 105 98")),o.clip(n),o.fillStyle="#580000";for(let i=0;i<255;i++)o.beginPath(),o.ellipse(Math.sin(i*7.08)*132,Math.cos(i*5.16)*121,8+6*Math.sin(i),.74,i%3?-.19:.43,0,7),o.fill();o.restore(),o.fillStyle=o.strokeStyle="#0f0",o.font="bold 20px KaiTi,SimSun,serif",o.textAlign="center",o.textBaseline="middle",o.lineWidth=1.4;for(const i of"子丑寅卯辰巳午未申酉戌亥")o.fillText(i,0,-177),o.stroke(new Path2D("M-35 -173L-17 -176M35 -173L17 -176M-11 -224L0 -247L11 -224L0 -206ZM-15 -235Q0 -258 15 -235")),o.fill(new Path2D("M0 -210L4 -226L0 -241L-4 -226Z")),o.rotate(Math.PI/6);return new Y3(t)}function Av(e){const t={ink:{value:Sv()},age:{value:0},dim:{value:1}},o=new wt(new Kt(2,2),new st({transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:Je,forceSinglePass:!0,uniforms:t,vertexShader:`
      varying vec2 p;
      varying float visible;
      void main(){
        p=position.xy;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        visible=smoothstep(3.,19.,-eye.z);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 p;
      varying float visible;
      uniform float age,dim;
      uniform sampler2D ink;
      float line(float x,float a,float width){
        float w=max(width,a);
        return (1.-smoothstep(0.,1.7*w,abs(x)))*width/w;
      }
      void main(){
        float r=length(p);
        if(r>1.)discard;
        float pulse=smoothstep(.45,.57,age)*(1.-smoothstep(.57,.95,age));
        float close=smoothstep(5.5,5.75,age);
        float gain=smoothstep(.43,.61,age)*(1.-smoothstep(5.60,5.77,age))*visible;
        float q=age*.084*dim+close*.42+(1.-smoothstep(.45,.8,age))*.32;
        vec2 u=mat2(cos(q),-sin(q),sin(q),cos(q))*p;
        float arc=atan(u.y,u.x);
        float px=fwidth(r)*.65;
        float face=texture2D(ink,p*.5+.5).r;
        float marks=texture2D(ink,u*.5+.5).g;
        float hair=line(r-.598,px,.002)+line(r-.616,px,.003)+line(r-.758,px,.0025)
                  +line(r-.79,px,.005)+line(r-.81,px,.002)+line(r-.881,px,.002);
        float time=arc*19.09859;
        float ticks=abs(fract(time+.5)-.5);
        hair+=line(ticks,fwidth(arc)*12.,.07)*step(.8,r)*step(r,.86);
        float flare=exp(-abs(r-.79)*23.)*(.1+.07*sin(arc*12.));
        float shine=exp(-100.*abs(p.y-.23))*(1.-r);
        float cover=(1.-smoothstep(.53,1.,r))*.86;
        vec3 gold=vec3(2.3,.85,.095);
        vec3 c=vec3(.014,.008,.004)*cover+gold*(flare+.22*shine+.06*exp(-2.*r));
        c+=gold*(.80*hair+1.36*marks+.85*face);
        c+=vec3(1.57,1.24,.52)*face*face*(1.+.19*sin(13.*p.y+2.*age));
        gl_FragColor=vec4((c*(1.+pulse*.7+close*.6))*dim,cover)*gain;
      }`}));return o.name="定身术 · 十二辰金篆",o.renderOrder=8,e.add(o),function(i,s,r){if(o.visible=i>.43&&i<5.77,!o.visible)return;t.age.value=i,t.dim.value=r;const a=be(.43,.73,i);o.scale.setScalar(s*(.53+.47*a+.08*be(5.48,5.63,i)-.81*be(5.63,5.78,i))),o.position.set(-1.13*s,.184+.13*(1-a),-1)}}function Tv(){const e=[[-.45,.016],[-.425,.032],[-.4,.014],[-.22,.014],[-.205,.033],[-.195,.093],[-.181,.093],[-.171,.039],[.38,.025],[.55,1e-4]],t=[];for(const n of[-1,1])for(const i of[-1,1]){const s=([a,c])=>[n*c,0,a],r=([a,c])=>[0,i*Math.min(.012,c),a];for(let a=1;a<e.length;a++){const c=e[a-1],f=e[a];t.push(...r(c),...s(c),...s(f),...r(c),...s(f),...r(f))}}const o=new _t;return o.setAttribute("position",new Oe(t,3)),o.computeVertexNormals(),o}function qv(e,t){const o=new Yc,n=new Ce;let i=658;const s=()=>(i=i*16807%2147483647)/2147483647;function r(u,m,p,g){const v=new jo(u,new st({uniforms:t,defines:{[p]:1},transparent:!0,depthWrite:!1,side:p==="SWORD"?Je:F5,forceSinglePass:!0,vertexShader:`
        uniform float drift;
        varying vec3 axis, eye;
        varying float weight;
        void main(){
          vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
          float i=float(gl_InstanceID);
          float t=drift*(1.+.18*sin(9.*i));
          float depth=-instanceMatrix[3].z;
          #ifdef SWORD
            p+=normalize(instanceMatrix[2].xyz)*t*(depth+.14)*1.26;
            weight=position.z;
          #else
            #ifdef RAIN
              p+=vec3(-.29,-1.1,.14)*t*depth;
              weight=.21;
            #else
              p+=vec3(-.23,-.35,.21)*t*depth;
              p.y-=.38*t*max(t,0.);
              weight=.62+.33*cos(34.*i);
            #endif
          #endif
          axis=normalMatrix*(mat3(instanceMatrix)*normal);
          eye=(modelViewMatrix*vec4(p,1.)).xyz;
          gl_Position=projectionMatrix*vec4(eye,1.);
        }`,fragmentShader:`
        uniform float alpha,land;
        varying vec3 axis, eye;
        varying float weight;
        void main(){
          vec3 n=normalize(axis),v=normalize(-eye);
          float fresnel=1.-abs(dot(n,v));
          float a=alpha*smoothstep(.9,3.,-eye.z);
          vec3 c;
          #ifdef DROP
            float gleam=max(0.,dot(n,normalize(v+vec3(-.67,.86,.04))));
            float spec=pow(gleam,51.);
            float rim=pow(fresnel,2.);
            float arc=pow(max(0.,dot(n,vec3(.27,-.87,.39))),19.);
            c=vec3(.014,.045,.072)+rim*vec3(1.,1.43,1.56);
            c+=spec*vec3(4.,4.7,5.)+vec3(2.,1.33,.43)*arc;
            a*=min(1.,.44+.66*rim+.35*weight+spec)*(1.-.56*land);
          #elif defined(ROCK)
            float lit=dot(n,normalize(vec3(-.6,.8,.09)));
            c=vec3(.01,.017,.023)+max(0.,lit)*weight*mix(vec3(.27,.35,.43),vec3(.47,.34,.19),land);
            c+=pow(fresnel,6.)*.37;
            a*=.65+.35*land;
          #elif defined(SWORD)
            float lit=.5+.5*dot(n,normalize(vec3(-.4,.88,.3)));
            float edge=smoothstep(.035,.055,fresnel);
            c=mix(vec3(.01,.021,.029),vec3(1.42,1.78,1.92),smoothstep(.35,.76,lit));
            if(weight<-.17)c*=.1+step(-.216,weight)*.65;
            c+=vec3(.87,.93,1.)*(pow(fresnel,4.)*.6+.05*edge);
          #else
            c=vec3(.87,1.1,1.18);
            a*=weight*(1.-.83*land);
          #endif
          gl_FragColor=vec4(c,a);
        }`}),m);return v.name="定身术 · "+g,v.frustumCulled=!1,v.renderOrder=p==="DROP"?10:7,e.add(v),v}const a=r(new O8(1,10,8),168,"DROP","悬珠"),c=r(new Z3(1),108,"ROCK","悬石"),f=r(new Kt(1,1),790,"RAIN","雨丝");for(const u of[a,c,f])for(let m=0;m<u.count;m++){const p=.12+s()**1.4*1.42,g=(.052+.96*s())*(m%2?1:-1),v=s()*1.11-.47;if(o.position.set(p*g,p*v,-p),o.rotation.set(0,0,-.32+s()*.1),u===f&&o.scale.set(.0012*p,(.009+.041*s())*p,1),u===a){const k=(.0015+s()**4*.013)*p;o.scale.set(k,k*1.23,k),m||(o.position.set(.051,.034,-.15),o.scale.set(.0055,.0065,.0055))}u===c&&(o.rotation.set(m,s()*6,s()*6),o.scale.set(.9,.67,1.15).multiplyScalar((.004+s()**3*.019)*p)),o.updateMatrix(),u.setMatrixAt(m,o.matrix)}const l=r(Tv(),9,"SWORD","凝剑");return[[.53,-.22,.32,.35,-.21],[-.61,-.14,.62,.27,.36],[.48,.21,.94,.23,.41],[-.63,.05,.3,.35,.45],[.17,.29,.58,.24,.75],[.24,-.07,.73,.16,.32],[.72,.043,.8,.3,.11],[-.27,-.27,.48,.15,-.35],[.1,.42,1,.39,.6]].forEach(([u,m,p,g,v],k)=>{o.position.set(u*p,m*p,-p),o.lookAt(n.set(-Math.sign(u),-v,.74).add(o.position)),o.rotateZ(k*2.3+.4),o.scale.setScalar(p*g),o.updateMatrix(),l.setMatrixAt(k,o.matrix)}),(u,m)=>{c.count=m?u?32:15:u?108:58,f.count=u?790:318,a.count=u?168:52}}const Hl=()=>new Ce,m2={transparent:!0,premultipliedAlpha:!0,side:Je,forceSinglePass:!0,depthWrite:!1},Du=`
  uniform vec3 profile;
  uniform float pull,hit,age,after,dim;
  // 每一刀都是向前与两侧展开的弧面。先抬起两翼再劈回交点，避免一半埋在水下。
  vec3 blade(float x,float y){
    float span=1.-pull*.58+hit*.91;
    float h=mix(profile.x,.065,pull)+profile.y*x+profile.z*x*x;
    float air=.012+.5*(h+sqrt(h*h+.002));
    float z=.13+.18*x*x+.04*profile.y+.045*hit;
    return vec3(x*span,air*span+.135*y*(1.-.65*pull+1.04*hit),z);
  }
`;function Cv(e,t){const o=[[.064,.34,.35],[.185,-.062,-.148],[.118,-.38,.32]],n=new Kt(2,2,96,1),i=new X3(1),s=o.map(([l,d,u],m)=>{const p={dim:t,profile:{value:new Ce(l,d,u)},age:{value:0},after:{value:0},hit:{value:0},pull:{value:0},power:{value:0}},g=new wt(n,new st({...m2,uniforms:p,vertexShader:Du+`
        varying vec2 coord;
        varying float nearEye;
        void main(){
          coord=position.xy;
          vec4 p=modelViewMatrix*vec4(blade(coord.x,coord.y),1.);
          nearEye=smoothstep(.3,1.85,-p.z);
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        varying vec2 coord;
        varying float nearEye;
        uniform float age,after,dim,power,hit,pull;
        uniform vec3 profile;
        float edge(float y,float width){
          float px=max(.001,fwidth(y)*.55);
          return 1.-smoothstep(width-px,width+px,abs(y));
        }
        void main(){
          float x=coord.x, y=coord.y;
          float a=x*(profile.y<0.?-1.:1.);
          float sweep=smoothstep(0.,.215,age);
          float head=sweep*2.18-1.-a;
          float tail=1.-x*x;
          float flare=exp(-abs(head)*20.);
          float chop=.57*sin(37.*x+profile.z*20.)+.27*sin(118.*x)+.16*cos(281.*x);
          float rip=hit*smoothstep(.05,.28,after);
          float split=rip*(.19+.09*sin(4.*x)+.022*chop);
          float gap=abs(y)-split*tail;
          float width=(.126+.042*sin(6.*x+profile.y*8.)+.042*flare)*tail;
          width*=1.+.58*hit-.79*rip;
          float heart=edge(gap,width*.19);
          float steel=edge(gap,width);
          float bevel=edge(gap-width*.81,width*.13);
          float filigree=edge(gap-(.225+.092*sin(a*5.+age)+.014*chop)*tail,.007);
          float hiss=edge(gap-(.36+.18*cos(x*6.-age*1.4))*tail,.006);
          float sawing=sin(63.*x-13.*age+profile.x*20.)*.5+.5;
          float glow=exp(-8.*abs(gap))*tail;
          vec3 ember=mix(vec3(.78,.16,.008),vec3(1.11,.49,.026),step(0.,profile.y));
          vec3 c=ember*(steel*(.8+.4*sawing)+glow*.73);
          c+=vec3(2.56,1.52,.43)*(heart+bevel*.61+filigree*.63+hiss*.37);
          c+=vec3(3.45,2.34,.72)*flare*exp(-3.8*abs(y));
          // 解定时在金边之间劈出暗缝，三刀交叠处也能看出各自的走势。
          float shadow=edge(y,split*tail)*rip*(1.-steel)*(.72+.19*chop);
          float wave=exp(-19.*abs(abs(x)-max(0.,after-.42)*.96))*smoothstep(.38,.56,after);
          c+=vec3(1.75,.64,.08)*wave*glow;
          float gain=dim*power*nearEye*smoothstep(0.,.08,head)*smoothstep(.0,.27,tail);
          float cover=max(shadow*.92,steel*.86+.37*glow);
          gl_FragColor=vec4(c*gain,clamp(cover*gain,0.,.96));
        }`}));g.name="定身术 · 剑痕 "+(m+1),g.renderOrder=11,g.frustumCulled=!1;const v=new jo(i,new st({...m2,uniforms:p,vertexShader:Du+`
        varying float amount;
        float pick(float x){return fract(sin(x*18.05)*7811.93);}
        void main(){
          float id=float(gl_InstanceID)+profile.x*3.;
          float x=pick(id)*2.-1., speed=pick(2.*id);
          float side=pick(3.*id)<.5?-1.:1.;
          float dt=max(0.,after);
          float r=fract(speed+.43*age);
          float d=.02+.25*r*r+dt*(.64+speed);
          float scale=.0012+.003*speed;
          vec3 p=blade(x,d*side);
          p.y+=-.14*dt*dt;
          p.z+=pick(id+8.)*(.035+dt*.31);
          p+=position*scale+vec3(1.,profile.y+2.*profile.z*x,.35*x)*position.x*scale*(2.+5.*hit);
          vec4 q=modelViewMatrix*vec4(p,1.);
          float along=x*(profile.y<0.?-1.:1.);
          amount=smoothstep(0.,.06,age-.089*(along+1.))*(1.-r)*smoothstep(.4,3.,-q.z);
          gl_Position=projectionMatrix*q;
        }`,fragmentShader:`
        varying float amount;
        uniform float power,dim;
        void main(){gl_FragColor=vec4(2.6,1.53,.21,.87)*power*dim*amount;}`}),165);return v.frustumCulled=!1,v.renderOrder=12,g.add(v),e.add(g),g}),r=Hl(),a=Hl(),c=Hl(),f=new q0;return function(d,u){const{marks:m,t:p}=d,g=be(5.5,5.74,p);for(let v=0;v<s.length;v++){const k=s[v],C=m[v],q=C&&p-C.at,z=p-5.75-.038*v;if(k.visible=!!C&&q>=0&&z<1.78,!k.visible)continue;const T=be(0,.12,z),b=De.clamp(C.from.distanceTo(C.to),3,360);c.subVectors(C.from,C.to).normalize(),c.lengthSq()||c.copy(d.dir).negate(),r.set(c.z,0,-c.x),r.lengthSq()<1e-4&&r.set(-d.dir.z,0,d.dir.x),r.normalize(),a.crossVectors(c,r),k.quaternion.setFromRotationMatrix(f.makeBasis(r,a,c)),k.position.copy(C.to).lerp(u,g),k.scale.set(b+3.5,b+2.9,b);const x=k.material.uniforms;x.age.value=q,x.after.value=z,x.hit.value=T,x.pull.value=g,x.power.value=be(0,.035,q)*(1-be(.32,1.78,z))*(.88+.44*(1-be(.15,.39,q))+.29*T*(1-be(.16,.55,z)))}}}function jv(e,t){const o={value:0},n={dim:t,power:o,age:{value:0}},i=new wt(new Kt(2,2),new st({...m2,uniforms:n,vertexShader:`
      varying vec2 xy;
      void main(){
        xy=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float power,dim,age;
      varying vec2 xy;
      void main(){
        float r=length(xy);
        float sparks=pow(abs(sin(atan(xy.y,xy.x)*43.)),18.);
        float flare=exp(-6.*r)+exp(-64.*abs(xy.y))*.61+exp(-130.*abs(xy.x)-9.*r);
        float edge=exp(-85.*abs(r-.9));
        float strength=flare+edge*.87+sparks*.48*exp(-r*3.);
        strength*=power*dim*(1.-smoothstep(.92,1.,r));
        vec3 c=mix(vec3(1.8,.56,.083),vec3(3.,2.1,.75),min(1.,flare));
        gl_FragColor=vec4(c*strength,min(1.,strength*.38));
      }`}));i.name="定身术 · 震时",i.renderOrder=12,e.add(i);const s=new jo(new X3(1),new st({...m2,uniforms:n,vertexShader:`
      uniform float age;
      varying float level;
      void main(){
        float i=float(gl_InstanceID);
        vec3 offset=normalize(vec3(cos(i*1.27),sin(i*14.54),sin(i*7.53)));
        float v=.25+.64*fract(35.711*i);
        float d=v*pow(age,.59);
        vec3 p=position*.0031+offset*(d+position.z*.025*v);
        p.y-=age*age*.24;
        vec4 q=modelViewMatrix*vec4(p,1.);
        level=smoothstep(2.,14.,-q.z)*v*(1.-smoothstep(.25,1.73,age));
        gl_Position=projectionMatrix*q;
      }`,fragmentShader:`
      uniform float dim;
      varying float level;
      void main(){
        gl_FragColor=vec4(vec3(3.8,1.85,.28)*dim,.93)*level;
      }`}),420);return s.frustumCulled=!1,s.name="定身术 · 碎金",s.renderOrder=13,e.add(s),function(a,c,f){const{t:l,camera:d}=a,u=l>=5.5,m=l-(u?5.75:.45),p=c.distanceTo(a.origin),g=De.clamp(p,14,a.radius);if(i.visible=m>(u?-.235:0)&&m<.78,s.visible=u&&m>=0&&m<1.73,i.visible){i.position.copy(c),i.position.y+=g*.04,i.quaternion.copy(d.quaternion);const v=Math.sqrt(be(0,.65,m));i.scale.setScalar(g*(.044+.92*v)),o.value=(u?f*.6:.38)*be(-.235,0,m)*(1-be(.04,.7,m))}s.visible&&(n.age.value=m,s.position.copy(c),s.scale.setScalar(g),s.count=a.quality?420:164)}}function $v(e){const t=new St,o=new St;t.name="定身术",t.visible=!1,t.add(o),e.add(t);const n={drift:{value:0},alpha:{value:0},land:{value:0},narrow:{value:1},dim:{value:1}},i=Av(o),s=zv(o,n),r=qv(o,n),a=Cv(t,n.dim),c=jv(t,n.dim),f=Hl();let l;function d(){t.visible=!1}function u(m){if(!m||m.t>=8)return d();const{origin:p,center:g,dir:v,camera:k,water:C,quality:q,t:z,marks:T}=m;if(!t.visible){const x=p.distanceTo(g),P=Math.asin(De.clamp(k.getWorldDirection(f).y,-.98,.98));o.position.copy(p),o.position.y+=1.54,o.rotation.set(P,Math.atan2(-v.x,-v.z),0,"YXZ"),o.scale.setScalar(De.clamp(x*.78,21,92)),l=Math.min(.301,k.aspect*.207),n.narrow.value=Math.min(1,k.aspect*.83)}t.visible=!0,n.drift.value=Math.min(z-.45,0)+Math.max(z-5.75,0),n.dim.value=m.reduced?.64:1;const b=C||m.material==="air"||m.target;if(n.land.value=b?0:1,n.alpha.value=be(.005,.31,z)*(1-be(5.87,6.84,z)),o.visible=z<6.84,o.visible&&(i(z,l,n.dim.value),s(q),r(q,b)),f.copy(g),T.length){f.set(0,0,0);for(const x of T)f.add(x.to);f.multiplyScalar(1/T.length)}a(m,f),c(m,f,.44+T.length*.23)}return{update:u,clear:d}}function Pv(e){const t=new On().copy(new Kt(1,1,3,59));t.instanceCount=96;const o={time:{value:0},wet:{value:1},strength:{value:0}},n=new st({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Je,uniforms:o,vertexShader:`
 uniform float time;
 varying vec3 flow;
 void main(){
 float id=float(gl_InstanceID),side=mod(id,2.)*2.-1.;
 float a=fract(id*.617),b=fract(id*.3362);
 float v=uv.y,f=smoothstep(1.,3.7,time);
 float w=uv.x*2.-1.;
 float x=8.*v-3.61*time+id*.8;
 float r=7.+33.*b+v*v*64.+12.*sin(5.*v-time);
 float start=1.+.91*a;
 float h=smoothstep(start,start+1.75,time);
 float y=v*(45.+h*(150.+108.*a+37.*sin(x*.4)));
 float sweep=smoothstep(3.69,4.64,time);
 float l=r*cos(x)+w*(2.+6.*a+6.*v);
 vec3 p=vec3(side*(38.+42.*f+(74.+105.*sweep)*v*v+l), y*(1.-.45*sweep),-32.+sin(x)*r);
 p.x+=side*(8.*a*sin(v*25.+id-time*3.));
 vec4 mv=modelViewMatrix*vec4(p,1.);
 flow=vec3(w,v+2.71*a,h*smoothstep(44.,134.,-mv.z)*smoothstep(.0,.08,v)*(1.-smoothstep(.31+.25*b,1.,v)));
 gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 varying vec3 flow;
 uniform float time,wet,strength;
 void main(){
 float u=flow.x,v=flow.y;
 float a=sin(v*34.-9.*time+u*2.);
 float q=sin(v*60.-13.*time+3.*u+a)+.58*cos(127.*v-15.*time+u*4.);
 float w=1.-smoothstep(.13,1.,abs(u));
 vec3 tint=mix(vec3(.86,.42,.18),vec3(.25,.77,.91),wet);
 vec3 c=mix(tint*.36,vec3(1.,1.3,1.45),.55+.31*q);
 gl_FragColor=vec4(c,w*strength*flow.z*(.06+.34*smoothstep(-.41,.98,q)));
 }`}),i=new wt(t,n);return i.name="北冥 · 双海柱",i.frustumCulled=!1,i.renderOrder=3,e.add(i),(s,r,a,c,f)=>{i.visible=s>1&&s<5.51,o.time.value=s,o.strength.value=T0(1.08,2.31,3.97,5.51,s)*(c?.45:1),o.wet.value=f?1:0,i.scale.setScalar(r),i.position.set(0,a,-16)}}const Al=1193046,Tl=9436655,Wf=756382,Lv=9847081;function Vv(e){const t=Qs(),o=[[-51,0,0,-4],[-47,11,8,-2],[-37,18,14,0],[-17,20,18,0],[6,18,17,0],[24,13,12,0],[43,6,6,-4],[56,4,3,-1],[61,0,0,3]];t.surface(36,48,(n,i,s,r)=>{const a=je(Co*n);return a<-.35?a<-.56&&s%2?3708581:5949898:a<-.26?ct:a>.65?Al:r%10===0?2460836:1201014},(n,i)=>{const s=Math.min(i*8,7.99999),r=Math.floor(s),a=o[r],c=o[r+1],f=s-r;return R0(lt(Co*n)*Vs(a[1],c[1],f),je(Co*n)*Vs(a[2],c[2],f)+Vs(a[3],c[3],f),Vs(a[0],c[0],f))});for(const n of g1){t.stroke(Ds,1.05,[[0,-7,-50],[11*n,-6,-47],[18*n,-3,-36],[20*n,-2,-25]]),t.stroke(Tl,.46,[[0,-8,-50],[11*n,-7,-47],[18*n,-4,-36],[20*n,-3,-25]]),t.oval(Ds,[19*n,2,-29],2.1,3.6,4.7),t.oval(Vl,[20.2*n,2,-29.4],1.4,1.9,3),t.stroke(ct,i=>.24+1.3*je(i*Q0),[[17*n,4,-38],[20*n,5,-28],[19*n,7,-18],[16*n,9,-2]]),t.leaf(Wf,[0,0,50],[15*n,0,58],[33*n,11,70],6,[0,0,1],ct);for(let i=0;i<7;i++)t.leaf(i%2?Al:Wf,[10*n,0,-16+i*3],[31*n,-4,2+i*4],[(55-2*i)*n,-10,20+i*4],6,[0,1,1],i%2?Tl:ct),t.stroke(i%2?Vl:ct,s=>.13+.33*je(s*Q0),[[n*(7+i),14-i*2,-29],[n*(12+i),15-i*2.12,-10],[n*(10+i),13-i*2,9],[n*(5+i),10-i*1.75,23],[5*n,3-i,40]])}for(const n of g1){for(let i=0;i<8;i++){const s=.15*i;t.stroke(i%3===0?ct:Tl,r=>.16+.36*je(Q0*r),o.slice(1,8).map(([r,a,c,f])=>[n*(a+.5)*je(s),f-(c+.6)*lt(s),r]))}t.stroke(Tl,i=>2.4*(1-i),[[n*16,1,-35],[n*32,7,-21],[n*37,5,7],[n*50,-2,25],[n*52,2,43],[n*35,12,85]]);for(let i=0;i<6;i++)t.leaf(i%3?Wf:Al,[n*9,10,0],[n*23,26-i*3,17],[n*(11+i*2),29-6*i,54-3*i],3,[0,1,0],ct)}return t.leaf(Al,[0,10,4],[0,27,10],[0,22,32],6,[0,1,0],ct),t.attach(e,"玄鲲 · 翼鳍与鲸尾",Vl)}function Dv(e){const t=Qs();t.oval(Lv,[0,0,0],13,14,32,0,22),t.oval(ct,[0,4,-24],10.9,11,13,0,22),t.stroke(o=>o<.25?G0:ct,o=>.2+6.3*(1-o)**.7,[[0,3,-31],[0,3,-39],[0,1.5,-44],[0,-4,-47],[0,-9,-46]],18,14);for(const o of g1){t.stroke(Ds,n=>.3+je(Q0*n),[[5*o,.1,-32],[4*o,-1,-38],[1*o,-4,-45]]),t.oval(Ds,[8.15*o,5.45,-31],3.6,3.6,4.8,o*.49),t.oval(Ot,[8.6*o,5.1,-32.3],2.96,1.37,4.4,o*.57),t.oval(fa,[8.5*o,5.1,-35.5],1.16,1.12,1.5),t.oval(Ds,[8.55*o,5.1,-36.63],.33,.93,.49),t.stroke(G0,n=>.5+2.44*je(n*Q0),[[3*o,4,-38],[8*o,7.4,-37],[15*o,12,-31],[23*o,20,-18]]),t.stroke(ct,n=>.44+1.64*je(n*Q0),[[3*o,6.2,-39],[8*o,8.6,-38],[16*o,13,-34],[23*o,20,-18]]);for(let n=0;n<5;n++)t.leaf(n%2?G0:ct,[7*o,2-n*1.3,-34],[15*o,3-n*3,-28],[(22-n)*o,12-n*6,-15+n],3.53,[0,1,0],Ot),t.leaf(n%2?Ot:ct,[5*o,10,-31],[(9+n*2)*o,23-n,-27],[(9+5*n)*o,38-n*2,-7],4,[1,1,0],G0),t.leaf(n%2?G0:ct,[o*n,-2,-29],[o*(n+1),-7,-29],[o*(4+n),-16+n*.72,-14],3.2,[1,0,0],Ot);t.stroke(Ds,n=>.36+1.66*je(n*Q0),[[3*o,6,-37],[8*o,7.3,-34],[11*o,10,-27],[13*o,15,-18]]);for(let n=0;n<6;n++)t.leaf(n%2?Ot:ct,[o*(1+n),11,-30],[(n+4)*o,22-n,-20],[o*(n*2+5),26-n*3,4-n*2],2.65,[1,1,0],G0),t.leaf(n%2?G0:ct,[o*(1+n),2,15],[o*(2+n*4),-4,49],[(n*8+5)*o,-7-n,158-n*15],6,[1,0,0],Ot);t.stroke(G0,n=>1+3*(1-n),[[o*6,-8,8],[o*7,-16,15],[8*o,-19,8]]);for(let n=-1;n<=1;n++)t.stroke(Ds,i=>1.7*(1-i*i),[[8*o,-19,8],[8*o+n*2,-21,4],[8*o+n*2,-25,4]])}for(let o=0;o<3;o++)for(let n=0;n<17;n++){const i=Co*(n+.5*(o%2))/17;t.leaf((o+n)%3?ct:Ot,[9*lt(i),9*je(i)+3,-25+11*o],[17*lt(i),17*je(i),-9+11*o],[14*lt(i),14*je(i),2+11*o],3.6,[-je(i),lt(i),0],G0)}return t.attach(e,"金鹏 · 钩喙长翎")}function Iv(e,t){const o=Wc(e,"鹏翼"),n=Wc(o,"腕节");o.position.set(7*t,5,-6),n.position.set(56*t,0,-6);const i=Qs(),s=Qs(),r=[15369760,G0,ct,16698958];for(let f=0;f<3;f++){for(let l=0;l<13;l++){const d=l/12,u=d*56;i.leaf((m,p)=>p===.5?Ot:r[(l+2*f)%4],[u*t,3*f-4,5-d*7],[(u+7)*t,f*3,31-f*12],[(u+15+9*d)*t,f*3-4,54-f*17-d*8],5.7,[1,0,0],Ot)}for(let l=0;l<19;l++){const d=l/18,u=1-.25*f,m=13+91*d,p=19+82*(1-d*d)+20*d+11*lt(l*2.7);s.leaf((g,v)=>v===.5?Ot:g>.88?ct:f===0&&g>.54?l%2?668738:2700107:r[(l+2*f)%4],[d*34*t,f*3-4,d*5],[t*(d*41+m*.39*u),f*3+6+10*d,-10+.45*p*u],[(d*32+m*u)*t,f*3-18+64*d*d,(p-21*d)*u],9.6-.7*f,[(.95-d)*t,-.12,-d],Ot)}}i.stroke(G0,f=>2+3*je(Q0*f),[[0,1,-4],[27*t,4,-9],[57*t,4,-7]]),s.stroke(ct,f=>4*(1-f*f),[[0,4,-1],[29*t,6,-3],[67*t,17,-1]]);const a=i.attach(o,"覆羽"),c=s.attach(n,"金风 · 大翎");return(f,l,d)=>{const u=Xe(2.05,3.14,f),m=Xe(4.66,5.55,f),p=T0(3.72,4.08,4.14,4.66,f);o.rotation.z=t*(Vs(-.64,.52,u)-.84*p+m*.39),o.rotation.y=-t*(.84*(1-u)+1.07*m),n.rotation.z=t*(-.49+.38*u-.35*T0(3.92,4.16,4.27,4.78,f)+.23*m),n.rotation.y=-t*(.74*(1-u)+.48*m),n.scale.setScalar(.25+.75*u),Rs(a,f,l,d,24),Rs(c,f,l,d,24)}}function Ef(e,t,o,n,i){const s=Xe(.54,3.96,e),r=e2((e-4.15)/1.45)**2.28;o.set(-21*je(Q0*s),i+n*(-57+228*s+23*Xe(3.4,4.78,e))+Math.max(0,t.y-i)*s,-53-75*s),o.lerp(t,r);const a=Math.max(0,e-5.6);return o.y+=n*((47*je(.95)+5*lt(.95))*r-221*a),o.z+=n*((47*lt(.95)-5*je(.95))*r-148*a),o}function Rv(e){const t=Wc(e,"北冥"),o=Vv(t),n=Dv(t),i=g1.map(d=>Iv(t,d)),s=m1(e,"扶摇",16759106,46,31),r=m1(e,"飞瀑",Vl,42),a=Pv(e),c=z5(e,Ot,1640),f=R0();function l(d,u,m){var v;const p=m.battle?.86:2.5+.94*Xe(2.37,3.28,d),g=m.water?-(((v=m.hero)==null?void 0:v.y)??0):Math.max(0,u.y);return{scale:p,floor:g}}return{wide:1.34,shot(d,u,m,p){const{scale:g,floor:v}=l(d,u,p),k=Xe(1.39,3.19,d),C=Xe(4.26,5.59,d),q=Xe(5.26,5.85,d);return Ef(Math.min(d,5.6),u,m,g,v),m.y=Math.max(v+32,m.y)+g*38*T0(2.32,3.26,3.72,4.06,d),f.copy(u),f.y+=107,m.lerp(f,q),{angle:1.74+1.28*k-1.87*C-.27*T0(3.41,4.22,4.63,5.41,d)-.43*Xe(5.6,6.83,d),dist:266+496*k-275*T0(3.64,4.19,4.79,5.52,d)+96*q,pitch:.12-.43*k+.68*C+.18*q,fov:3+6*k-8*T0(3.74,4,4.58,5.21,d)+7*C}},draw(d,u,m,p,g){const{scale:v,floor:k}=l(d,u,g);Ef(d,u,t.position,v,k);const C=Xe(2.07,2.82,d),q=T0(2.2,2.67,2.88,3.39,d),z=Xe(4.22,5.34,d),T=C*(1-Xe(5.68,6.29,d));t.scale.setScalar(v),t.rotation.set(.74-.67*Xe(1.65,3.41,d)-1.02*z,-.19*je(d*1.83)*(1-z),.21*je(d*2.68)*(1-z),"YXZ"),o.scale.setScalar(1.38-.66*C),n.scale.setScalar(.5+.5*C),Rs(o,d,(1-C)*Xe(.39,.81,d),C,20*v),Rs(n,d,T,q*.88,21*v);for(const b of i)b(d,T,q*.61);a(d,v,k,m,g.water),s(d,T*(m?.34:.86),(b,x,P,w)=>{const h=b%2===0?1:-1,y=b*.618%1,A=d-x*(.21+y*.28);Ef(A,u,P,v,k);const S=(17+158*y)*(1-.79*Xe(4.34,5.51,A))*Xe(2.19,3.31,d);P.x+=h*S*(1+.19*x)*v,P.y+=v*(24*je(y*3.4+x*2.6-A*5.5)+18+54*x),P.z+=v*(19+x*(67+64*y)),w.set(1,1.6+1.5*lt(b),0).multiplyScalar(v)}),r(d,T0(.96,1.46,2.31,3.29,d)*(m?.38:.84),(b,x,P,w)=>{const h=b%2?1:-1,y=.5+.5*lt(b*15.42);P.copy(t.position),P.x+=h*v*(20+27*y+x*(22+49*y)),P.y-=v*(x*x*(112+y*70)+4+13*y-26*T0(.99,1.33,1.51,2.12,d)),P.z+=v*(b*1.62-31+x*20),w.set(1.4,0,1.2+1.7*y).multiplyScalar(v)}),f.copy(t.position),f.y-=v*60,c(d,.67*T0(.7,1.32,4.69,5.72,d),f,v*(80+78*C),v*137,v*65)}}}const qn=14189607,v2=9379088,Qv=15624231,Iu=3216677,Cp=1226931;function _v(e,t){const o=Qs(.73),n=t?fa:Cp,i=t?Ot:ct;o.surface(28,21,(s,r)=>r>.68?Iu:i,(s,r)=>{const a=je(Co*s),c=lt(Co*s),f=(r-.5)*47,l=Math.sqrt(Math.max(0,1-(2*r-1)**2))*(.82+.18*Xe(.1,.42,r));return R0(19*l*a,f,17.6*l*c-5*(1-r))}),o.stroke(qn,s=>.86+1.27*s,[[0,6,-19],[0,-4,-21],[0,-7,-22]]),o.stroke(G0,1.05,[[-3,-7,-20],[0,-7.4,-21],[3,-7,-20]]),o.oval(qn,[0,-12.2,-17.8],4.32,1.15,1.31),o.stroke(v2,s=>.18+.48*je(Q0*s),[[-5.31,-10.6,-17.7],[-2,-11.15,-18.9],[0,-10.8,-19],[2,-11.15,-18.9],[5.31,-10.6,-17.7]]);for(const s of g1){const r=(a,c,f)=>R0(a*s,c,f);o.oval(qn,r(17,-4,0),4,9.7,4),o.ring(Ot,r(20,-14,-1),4.6,.76,!0,20),o.oval(n,r(20,-20,-1),1.85,3.8,1.74),o.stroke(Ds,a=>.22+1.22*je(Q0*a),[r(2,3,-19.9),r(7,5,-18.9),r(12,6,-16),r(16,5,-11)]),o.stroke(Ds,a=>.29+.74*je(Q0*a),[r(3,-.9,-19.86),r(7,-1.86,-18.82),r(12,-.44,-15.82),r(15,1.5,-12.7)]),o.stroke(t?fa:Ot,.54,[r(3,-1.6,-19.72),r(7,-2.72,-18.75),r(12,-1.28,-15.84)]),o.stroke(G0,.49,[r(7,3,-18.67),r(12,3.72,-16),r(16,2.43,-10.8)]),o.stroke(Ds,a=>3.3-2.4*a,[r(16,11,-8),r(17,5,-8),r(17,0,-8),r(15,-3,-9)]);for(let a=0;a<4;a++){const c=a*.51;o.leaf(a%2?ct:qn,r(19*je(c),11,-19*lt(c)),r(20*je(c),28,-21*lt(c)),r(25*je(c),42-a*5,-22*lt(c)),5.47,[lt(c),0,je(c)*s],Ot),o.oval(n,r(22*je(c),18,-21*lt(c)),2.46,3.55,2.46)}}o.oval(qn,[0,6,-19],2.6,4.33,1.4),o.oval(n,[0,6,-20],1.81,3.56,1),o.oval(Iu,[0,22,1],14,12,13);for(let s=0;s<3;s++)o.ring(s%2?v2:Ot,[0,10+2*s,0],19+.36*s,1);return o.attach(e,"宝冠 · 白毫")}function Fv(e,t){const o=Qs(.73),n=t?v2:4139073;o.surface(52,32,(i,s)=>s>.65?qn:s<.24?n:G0,(i,s)=>{const r=26+18*Xe(.3,.72,s)-31*Xe(.87,1,s);return R0(r*je(Co*i),22+98*s,(20+7*je(s*Q0)-7*Xe(.88,1,s))*lt(Co*i))}),o.oval(ct,[0,120,-3],13,16,13);for(const i of g1){const s=(r,a,c)=>R0(r*i,a,c);o.oval(qn,s(15,92,-16),21,14,13,.21*i);for(let r=0;r<4;r++)o.stroke(r%2?qn:Ot,2.25,[s(22,114,-13),s(33,111,-21),s(30,100,-27-r),s(9,85-r*4,-30),s(-18,74-r*6,-24),s(-31,73-r*6,-9)]);o.stroke(n,7.4,[s(31,109,-11),s(42,101,-6),s(24,68,-12),s(-13,54,-23),s(-28,42,-13)]);for(let r=0;r<9;r++){const a=r/8;o.oval(r===4?Ot:ct,s(22*a,81+28*a*a,-30+5*a**6),2.46,2.46,2.46,0,8)}for(let r=0;r<6;r++)o.leaf(r%2?n:G0,s(11,66,-15),s(32+r*2,40,-28+r*5),s(22+6*r,14,-23+r*6),8,[1,0,0],ct)}o.oval(ct,[0,75,-32],8,11,4),o.oval(t?fa:Cp,[0,75,-35],5.4,8.6,3);for(let i=0;i<25;i++){const s=Co*i/25,r=lt(s),a=je(s);o.leaf(i%2?qn:ct,[4*r,2,4*a],[50*r,-1,50*a],[62*r,38+je(s*5)*7,62*a],13,[-a,0,r],Ot),o.leaf(i%2?n:v2,[21*r,2,21*a],[61*r,4,61*a],[74*r,17+je(s*5)*4,74*a],11,[-a,0,r],ct)}for(let i=0;i<5;i++)o.ring(i%2?G0:ct,[0,3+i*2.5,0],44+3*i,2.9);return o.attach(e,"璎珞莲座")}function Wv(e,t){const o=Qs(.73);for(const n of[45,52,56,88,100,103])o.ring(n===52||n===88?G0:ct,[0,0,0],n,n===52||n===88?2.36:1.05,!0,108);o.ring(Ot,[0,0,0],0,.82,!0,240,n=>91+4.3*lt(18*n));for(let n=0;n<36;n++){const i=Co*n/36,s=lt(i),r=je(i),a=[-r,s,0],c=(f,l=0)=>[s*f,r*f,l];o.leaf(n%2?qn:ct,c(53),c(71,-4),c(n%2?73:87),5,a),o.leaf(t?fa:n%2?ct:Ot,c(101),c(108,2),c(n%2?112:126),5.9,a,ct);for(let f=0;f<3;f++){const l=i+f*Co/108;o.stroke(Ot,.8,[[lt(l)*93,je(l)*93,0],[lt(l)*101,je(l)*101,0]],1,4)}}return o.attach(e,"焰光背")}function Ev(e,t){const o=Qs(.73);o.oval(qn,[0,0,0],10.7,12,5.28);const n=[13.4,15.7,14.4,10];for(let i=0;i<4;i++){const s=(i-1.5)*4.52*t,r=n[i];o.stroke(ct,a=>1.97+.33*je(Q0*a),[[s,5,0],[s,10,0],[s*1.1,8+r*.62,-.7],[s*1.15,8+r,-2]],9),o.oval(Ot,[s*1.15,8+r,-2],2,2,2,0,8)}return o.stroke(qn,i=>3.2-.8*i,[[-6*t,-4,-1],[-10*t,0,-2],[-14*t,5,-4],[-15*t,10,-4.5]]),o.oval(ct,[-15*t,10,-4.5],2.44,2.44,2.44),o.ring(Ot,[0,0,-5],4.92,.72,!0,18),o.ring(G0,[0,0,5],5,.63,!0,18),o.oval(fa,[0,0,5],2.1,3.2,.9),o.oval(Ot,[0,0,-5.5],2.1,3.5,.8),o.attach(e,"金刚掌")}function Ru(e,t){const o=Qs(.73);o.stroke(t?qn:ct,n=>8.1+2.6*je(n*Q0)-2*n,[[0,0,0],[0,0,21],[0,0,42]],8,14),o.oval(ct,[0,0,0],10,10,10);for(let n=0;n<4;n++)o.ring(n%2?Ot:G0,[0,0,(t?29:7)+n*2.6],9.83-n*.4,1.82,!0,18);if(!t)for(let n=0;n<9;n++){const i=Co*n/9;o.leaf(G0,[0,0,-9],[13*lt(i),13*je(i),-4],[13*lt(i),13*je(i),19],5,[-je(i),lt(i),0],ct)}return o.attach(e,t?"腕钏":"臂钏")}function Xi(e,t){const o=t.clone(!1);return o.material=t.material.clone(),e.add(o),o}function Bv(e,t,o,n){const i=t%2?1:-1,s=o?0:1-(t>>1),r=R0(33*i,99+11*s,6*s),a=t?Xi(e,n[0].upper):Ru(e,!1),c=t?Xi(e,n[0].lower):Ru(e,!0),f=t>1?Xi(e,n[t%2].hand):Ev(e,i),l=R0(),d=R0(),u=R0(),m=R0(),p=R0(0,0,1);function g(k,C,q){k.position.copy(C),k.quaternion.setFromUnitVectors(p,u.subVectors(q,C).normalize()),k.scale.z=C.distanceTo(q)/42}function v(k,C,q){const z=e1[t].at,T=Xe(.72+.17*t,1.61+.21*t,k),b=o?Xe(3.7,5.15,k):Xe(5.12+t*.064,6.12,k),x=o?0:T0(z-.71,z-.38,z-.27,z+.16,k),P=o?Xe(5.01,5.6,k):Xe(6,6.48,k),w=s*.79+.17+.065*je(3*k+.37*t);d.set(i*(33+74*lt(w)),101+11*s+74*je(w),-18),d.lerp(m.set(i*(26+s*8),87+s*22,-28),1-T),d.lerp(m.set(i*51,102+s*23,-71),x),d.lerp(m.set(i*(7+13*P),92+36*s+(o?16:0),-37-47*P),b),u.subVectors(d,r),m.set(.24*i,-.82,.71),m.addScaledVector(u,-m.dot(u)/u.lengthSq()).normalize(),l.copy(r).lerp(d,.5).addScaledVector(m,Math.sqrt(Math.max(0,2116-.25*u.lengthSq()))),g(a,r,l),g(c,l,d),f.rotation.set(-.15-.8*P,-i*(1.42*b*(1-P)+.15),i*(.55*s-.4)*(1-b)),f.position.copy(d).add(m.set(0,9,0).applyQuaternion(f.quaternion));for(const h of[a,c,f])Rs(h,k,C,q+.35*x,19)}return{move:v,upper:a,lower:c,hand:f}}function Ov(e,t){const o=Array.from({length:8},(f,l)=>Xi(e,t[l%2].hand)),n=m1(e,"掌风",ct,56,22),i=o.map(()=>R0()),s=o.map(()=>R0()),r=new Float32Array(8);let a=1;function c(f,l,d){const u=f>=6,m=f%2?1:-1;d.copy(i[f]).lerp(s[f],l),d.y+=je(Q0*l)*(u?91*a:29*a),d.x+=je(Q0*l)*m*(u?116*a:36*a)}return(f,l,d,u)=>{a=u,o.forEach((m,p)=>{const g=p>=6,v=p%2?1:-1,k=g?6.6:e1[p].at,C=e2(1+(f-k)/(g?.58:.43)),q=Xe(.01,.23,C)*(1-Xe(k,k+.2,f));if(r[p]=q,Rs(m,f,q,.45,16),!m.visible)return;const z=g?t[p-4]:t[p],T=z.hand.parent;i[p].copy(z.hand.position).multiplyScalar(T.scale.x).add(T.position),s[p].copy(l),g||(s[p].x+=e1[p].x,s[p].z+=e1[p].z),s[p].y+=g?31:5,c(p,C,m.position),m.rotation.set(g?-.36:-1.3*C,-v*(g?-1.55:.2),-.36*v),m.scale.setScalar((g?4:2.12)*u*(.44+.56*C))}),n(f,d?.35:.82,(m,p,g,v)=>{const k=Math.floor(m/7),C=k>=6,q=C?6.6:e1[k].at,z=e2(1+(f-q)/(C?.58:.43));c(k,Math.max(0,z-p*.57),g);const T=Co*m/7,b=(C?42:21)*u*(1-p*.67);g.x+=lt(T)*b,g.y+=je(T)*b,v.set(-je(T),lt(T),0).multiplyScalar((C?6:2.5)*r[k])})}}function Kv(e){const t=Qs(.74);t.oval((a,c)=>c<.2?fa:c>.83?ct:Ot,[0,0,0],20,20,20,0,26),t.ring(Qv,[0,0,0],22,1.32,!0,52),t.ring(ct,[0,0,0],25,.77,!0,52);for(let a=0;a<14;a++){const c=Co*a/14;t.leaf(a%2?ct:fa,[17*lt(c),17*je(c),0],[22*lt(c+.67),22*je(c+.67),6],[31*lt(c+.7),31*je(c+.7),0],3,[-je(c),lt(c),0])}const o=t.attach(e,"日珥",fa),n=Array.from({length:9},(a,c)=>c?Xi(e,o):o),i=m1(e,"九阳坠",16742949,72),s=new Float32Array(9),r=R0();return(a,c,f,l)=>{function d(u,m,p){const g=Q0*.5+Co*u/9+.31*je(a*1.3),v=151+11*Xe(1.42,2.07,a)-35*Xe(3.81,4.65,a);p.set(lt(g)*v,148+v*je(g)*.74,-13).multiplyScalar(l),r.copy(c),r.x+=Dl[u].x,r.z+=Dl[u].z,p.lerp(r,m),p.y+=110*l*je(Q0*m)}n.forEach((u,m)=>{const p=1.44+.31*m,g=Dl[m].at,v=s[m]=e2(1+(a-g)/1.23)**1.65,k=T0(p-.22,p,g,g+.24,a);d(m,v,u.position),u.rotation.set(.35*je(a+m),.13*lt(a-m),a*1.43+m),u.scale.setScalar(.001+l*k*(1+.13*je(a*3+m)+v*.41)),Rs(u,a,k,.56,12)}),i(a,T0(1.22,1.82,6.15,6.61,a)*(f?.37:1),(u,m,p,g)=>{const v=Math.floor(u/8),k=s[v];d(v,Math.max(0,k-.69*m),p);const C=u*Q0*.25+m*4.2+a*3.2,q=l*24*(1-m*.72);p.x+=q*lt(C),p.y+=q*je(C),p.z+=m*31,g.set(-je(C),lt(C),0).multiplyScalar(l*3.8*n[v].material.uniforms.fade.value)})}}function Qu(e,t){const o=t==="suns",n=Wc(e,o?"大日法身":"六臂尊"),i=Fv(n,o),s=Wv(n,o),r=_v(n,o),a=o?[r]:[r,Xi(n,r),Xi(n,r)],c=[];for(let v=0;v<(o?2:6);v++)c.push(Bv(n,v,o,c));const f=o?Kv(e):Ov(e,c),l=z5(e,o?16744231:ct),d=m1(e,"披帛",o?16740634:Ot,12,44),u=R0(),m=m1(e,o?"焚天金乌":"梵天金轮",o?16738085:16440200,o?99:72,42);function p(v,k){return v.battle?1:1+Xe(.66,2.43,k)*(o?1.12:1.43)}const g=o?5.8:6.6;return{wide:1.68,shot(v,k,C,q){const z=p(q,v),T=o?0:T0(2.32,3.56,5.04,5.9,v),b=Xe(g-1.54,g+.16,v),x=Xe(g+.13,g+1.3,v),P=o?Xe(1.3,3.85,v):0;C.set(0,108+32*P+31*T0(1.27,1.68,2,2.77,v)*o+34*T0(4.4,5.06,5.57,6.18,v)*o+13*je(Q0*Xe(1,2.7,v)),26).multiplyScalar(z),u.copy(k),u.y+=61,C.lerp(u,.41*T+.89*b);const w=2.65+.49*Xe(1.61,2.46,v)-1.13*T-1.34*b-.41*x,h=o?284+43*P+96*T0(4.4,5.2,5.85,6.71,v):219+77*T+84*b,y=!q.water;return{angle:y?w-.28*T0(1.28,1.97,4.22,5.42,v):Co-w,dist:h*z*(y?.92:1),pitch:(y?.22:-.17)+.28*T+.49*b,fov:(o?8:5+7*T+7*b)+(y?8:0)}},draw(v,k,C,q,z){const T=p(z,v),b=T0(.28,1.55,g-.09,g+.95,v),x=T0(g-1.16,g-.19,g,g+.62,v)*(C?.18:.48),P=Xe(.63,1.68,v);n.position.set(0,-6*(1-P)+6*je(v*2),48*P*T),n.scale.setScalar(.001+T*P),s.position.set(0,124,31),s.rotation.z=.24*v+1.36*Xe(g-1.61,g,v),s.scale.setScalar(.14+.86*Xe(.79,2.29,v)),Rs(i,v,b,x,35),Rs(s,v,b*Xe(.68,1.34,v),x+.08,36),a.forEach((w,h)=>{const y=h===0?0:h===1?-1:1;w.position.set(y*31*Xe(.81,1.76,v),h?132:142,h?8:-4),w.rotation.y=-y*(.59+.16*je(v*2)),w.rotation.x=-.21+.18*Xe(.74,2.08,v)-.23*Xe(g-.81,g,v),w.scale.setScalar(h?.81:1),Rs(w,v,b,x*.53,29)}),c.forEach(w=>w.move(v,b,x)),f(v,k,C,T),l(v,.82*b,u.set(0,0,23),175*T,249*T),m(v,T0(.95,2.17,g-.45,g+.68,v)*(C?.19:.69),(w,h,y,A)=>{const S=Co*w/(o?99:72)+v*(o?.17:-.21),j=49+(1+je(3.73*w+v)*.2)*h*(o?216:151),$=S+(o?.42*je(3.5*h+v*2.62):.18)*h;y.set(lt($)*j,128+je($)*j,83+27*h+8*lt(v*5+h*8+w)).multiplyScalar(T),A.set(-je($),lt($),0).multiplyScalar(T*(1-h)*(o?5.4:2.13)*(1.24+1.04*je(w*2)))}),d(v,b*Xe(.89,1.38,v)*(C?.28:.72),(w,h,y,A)=>{const S=w%2===0?1:-1,M=(w>>1)*.61;y.set(S*(32+h*131+29*je(h*7.21+v*1.8+M)),106-75*h+49*je(10*h+M*.41+v*1.6),61+43*je(5*h+v+M)),y.multiplyScalar(P*T),A.set(.7,2.5+je(11*h+M),0)})}}}const Hv={peng:Rv,dragon:U6,brahma:Qu,suns:Qu};function Uv(e){const t=new St;t.name="化身 · "+e;const o=Wc(t,"显相"),n=Hv[e](o,e),i=R0(),s=R0(),r=R0(),a=R0(),c=R0();let f=0,l=0,d;function u(k,C){return t.position.copy(C),t.rotation.y=Math.atan2(-k.dir.x,-k.dir.z),a.subVectors(k.center,C),c.set(a.dot(k.axis),a.y,-a.dot(k.dir))}function m(k,C,q){const{x:z,y:T,z:b}=k;k.copy(q).addScaledVector(C.axis,z).addScaledVector(C.dir,-b),k.y+=T}function p(k,C,q,z){const{t:T,spec:b}=q,x=Xe(0,.39,T)*(1-Xe(b.life+1.12,b.end-.03,T));if(x<=0)return 0;const{angle:P,dist:w,pitch:h,fov:y}=n.shot(T,u(q,z),s,q),A=Xe(0,1,(1.39-k.aspect)/.94),{start:S=.6,wide:M=1.78}=n,j=Xe(S,M,T),$=Vs(1.02,P,Xe(S-.11,M,T)),V=Vs(-.09,h,j),D=Vs(3.79,w,j)*(1+A*(.35+.25*j));if(r.set(0,1.11,0).lerp(s,j),i.set(je($)*lt(V),je(V),lt($)*lt(V)).multiplyScalar(D).add(r),i.y=Math.max(i.y,Math.min(0,c.y)+1.8),m(i,q,z),m(r,q,z),q.floorAt&&j>.07){let Q=0;for(let F=0;F<10;F++){const B=F*.081;a.copy(i).lerp(r,B);const O=q.floorAt(a);O>2.24&&(Q=Math.max(Q,(O+.038*D-a.y)/(1-B)))}Q=Math.min(Q,D*1.25);const _=Math.min(.08,Math.max(0,T-l));f=Vs(f,Q,1-Math.exp(-_*(Q>f?17:3))),l=T,i.y+=f*j}return C.position.copy(i),C.lookAt(r),k.position.lerp(i,x),k.quaternion.slerp(C.quaternion,x),x*(Vs(-6,y,j)+A*(12+17*j))}function g(k,C,q,z){const T=u(k,C);if(t.visible=k.t>0&&k.t<k.spec.end,t.visible&&(d??(d=!k.directed)),d){const b=Math.max(96,Math.hypot(T.x,T.z)),x=e==="peng"?k.battle?235:880:e==="dragon"?k.battle?285:600:k.battle?224:525,P=Math.min(1,b*(k.battle?.29:.45)/x),w=Math.PI+(k.battle?.98:.36);o.rotation.y=w,o.scale.setScalar(P),o.position.copy(T).sub(a.copy(T).multiplyScalar(P).applyQuaternion(o.quaternion))}t.visible&&n.draw(k.t,T,z,q,k)}function v(k,C,q){return a.set(C.x,0,C.z).multiply(o.scale).applyQuaternion(o.quaternion),q.copy(k.center).addScaledVector(k.axis,a.x).addScaledVector(k.dir,-a.z)}return{root:t,update:g,frame:p,projectile:v}}const _u=`
uniform float t, age, dim, wet, worldSize;
uniform vec3 rider;
const float pi=3.14159265, tau=6.28318531;
const vec3 amber=vec3(2.8,1.12,.145), ice=vec3(.34,1.67,2.42), jade=vec3(.14,2.15,1.18);
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float up(float a,float b,float x){return smoothstep(a,b,x);}
float down(float a,float b,float x){return 1.-smoothstep(a,b,x);}
float span(float a,float b,float c,float d,float x){return up(a,b,x)*down(c,d,x);}
float rnd(float x){return fract(23.47*fract(53.135*x+.147)*fract(3.731*x+.74));}
vec2 dir(float a){return vec2(cos(a),sin(a));}
vec3 radial(float a){return vec3(cos(a),0.,sin(a));}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 x){
  vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float mist(vec2 p){return noise2(p)*.58+noise2(p*2.27)*.28+noise2(p*4.49)*.14;}
varying vec2 q;
varying vec4 ink;
varying float sight;
`,Nv=`
float line(float v,float w){
  float a=max(w,fwidth(v)*.65);
  return down(0.,a*1.6,abs(v))*w/a;
}
float spark(vec2 p){float r=length(p); return (.27*exp(-r*3.)+exp(-r*12.))*down(.65,1.,r);}
`;function Zv([e,t,o]){const n=new Kt(1,1,e,t),i=new On;return i.setIndex(n.index),i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),i.instanceCount=o,i}function Yv(e,t){return function(n,i,s,r,a={}){const c=Array.isArray(i)?Zv(i):i;if(a.hits){const d=new Float32Array(a.hits.flatMap(({x:u,z:m,at:p})=>[u,m,p]));c.setAttribute("landing",new gn(d,3,!1,a.strands??1))}const f=new st({uniforms:t,transparent:!0,premultipliedAlpha:!0,side:Je,depthWrite:a.depth??!1,forceSinglePass:!0,vertexShader:_u+(a.hits?`attribute vec3 landing;
`:"")+(a.pre||"")+`
        void main(){
          q=uv;
          ink=vec4(1.);
          float i=float(gl_InstanceID);
          float h=rnd(i), g=rnd(i+21.812);
          vec2 p=q*2.-1.;
          vec3 pos=position;
          vec2 bill=vec2(0.);
          `+s+`
          vec4 eye=modelViewMatrix*vec4(pos,1.);
          sight=up(.28,2.8,-eye.z);
          eye.xy+=bill*worldSize;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:_u+Nv+`
        void main(){
          vec2 p=q*2.-1.;
          vec3 color=ink.rgb;
          float alpha=ink.a;
          `+r+`
          if(alpha*sight<.002)discard;
          gl_FragColor=vec4(color*dim,1.)*(alpha*sight);
        }`}),l=new wt(c,f);return l.name=n,l.renderOrder=a.order??6,l.frustumCulled=!1,e.add(l),l}}const jp=()=>{const e=new G3(1),t=new On;for(const o of["position","uv","normal"])t.setAttribute(o,e.attributes[o]);return t.instanceCount=190,t},$p=`
vec3 rock(float i,float time,vec3 p){
  p*=vec3(1.4+2.4*rnd(i+1.),1.1+1.9*rnd(i+5.),1.2);
  p.xy=rot(i+time)*p.xy;
  p.yz=rot(i*2.82-time*.63)*p.yz;
  return p;
}`;function Gv(e){const t=[],o=[],n=[],i=[],{PI:s,sin:r,cos:a}=Math;function c(d,u,m,p,g,v=0){for(let k=0;k<=u;k++)for(let C=0;C<=d;C++){const q=t.length/3,z=C/d,T=k/u;t.push(...g(z,T)),n.push(m,p,v),o.push(z,T),C&&k&&i.push(q-d-2,q-d-1,q,q,q-1,q-d-2)}}function f(d,u,m,p,g,v,k,C=0){c(10,6,k,0,(q,z)=>{const T=2*s*q,b=r(s*z);return[d+p*b*a(T),u-g*a(s*z),m+v*b*r(T)]},C)}f(0,1.52,0,.13,.19,.13,.17),f(0,1.57,-.04,.156,.18,.14,.004),f(0,1.75,-.03,.083,.115,.074,.023),f(0,1.716,-.01,.112,.027,.1,.8),f(0,1.58,.115,.012,.034,.015,1.6),c(30,14,.035,-.11,(d,u)=>{const m=2*s*d,p=.14+.25*(1-u)**1.8+.13*u**6+.019*r(10*m)*(1-u)**2;return[a(m)*p,u*1.36-.115*(1-u)*r(6*m),r(m)*p*.69-.05*(1-u)]}),c(26,1,.46,0,(d,u)=>[.183*a(2*s*d),.851+.073*u,.13*r(2*s*d)]),f(0,.89,.136,.063,.064,.029,1.2);for(const d of[-1,1]){f(.057*d,1.552,.118,.034,.008,.011,1.44),c(7,8,.82,0,(p,g)=>{const v=(.021+.022*r(g*s))*(1-g);return[d*(.04+g*g*.045)+a(p*2*s)*v,1.69+g*.21,r(p*2*s)*v+.054-.09*g]}),c(4,8,.26,0,(p,g)=>[d*(.14*g-.032+.074*(p-.5)),.98+.44*g,.144-.064*g**4+.028*r(s*p)]),c(3,15,.31,.13,(p,g)=>[d*(.05+.25*g*g+.118*p),.85-.89*g,.13+.12*g-.038*p]),c(4,18,.075,.19,(p,g)=>[d*(.08+.12*p+.21*g*g),1.51-1.36*g,-.086-g*.32]);for(let p=0;p<3;p++)c(2,16,p?.014:.73,.14,(g,v)=>[d*(.043+(p*.09+.58)*v*v+.05*r(s*v))+.073*g,1.66-.93*v+.06*p+.077*r(v*s*2+p*.7),-.11-v*.31-.03*p]);const m=d===-1?.36:-.19;c(18,12,.049,.043,(p,g)=>{const v=2*s*p,k=.102+.066*g+.051*g**3;return[d*(.15+.444*g),1.26+g*(m-.077)+k*r(v)-.23*g*g*Xv(1-r(v))*.41,.19*g+k*a(v)]},d),f(d*.66,1.258+m,.208,.107,.051,.05,.27,d);for(let p=0;p<3;p++)f(d*(.73+.014*p),1.234+m+p*.023,.226,.067,.012,.016,.68,d);c(2,12,.52,.16,(p,g)=>[d*(.57+.27*g+.038*p+.032*r(g*s*2)),1.18+m-.69*g,.15-g*.24],d)}const l=new On;return l.setAttribute("position",new Oe(t,3)),l.setAttribute("uv",new Oe(o,2)),l.setAttribute("tailor",new Oe(n,3)),l.setIndex(i),l.instanceCount=e,l}function Xv(e){return e*e}const Jv=`
vec3 armPose(vec3 v,float s,float i,float motion,float gesture){
  if(abs(s)>.1){
    vec2 shoulder=vec2(.15*s,1.26);
    v.xy=shoulder+rot(.14*sin(i*2.4+t*2.)-s*.68*gesture)*(v.xy-shoulder);
    v.xz=rot(-.58*s*motion)*v.xz;
  }
  v.y+=.035*sin(2.*t+i);
  return v;
}`,ex=`
attribute vec3 tailor;
vec3 pose(float i,float motion,float gesture){
  vec3 v=armPose(position,tailor.z,i,motion,gesture);
  float trailing=tailor.y*sq(uv.y);
  if(tailor.y<0.)trailing=-tailor.y*sq(1.-uv.y);
  v.x+=trailing*(sin(8.*t-6.*uv.y+i)+motion);
  v.z-=trailing*cos(5.*t-3.*uv.y+i);
  return v;
}
float fabric(){
  float f=tailor.x;
  float border=0.;
  if(tailor.y>.0)border=.58*up(.88,.99,uv.y)+.24*down(.018,.11,uv.x);
  if(tailor.y<0.)border=.88*down(.024,.071,uv.y);
  return f*(.79+.21*cos(uv.x*31.))+border;
}`,tx=`
  float grain=mist(q*vec2(49.,4.));
  color*=.61+.56*grain;
  color+=vec3(.006,.014,.039);
`,Us=Jv+`
vec3 dye(float i){
  return i<.5?jade:(i<1.5?vec3(2.21,.28,.074):vec3(.57,.43,2.58));
}
float gate(float i){return up(.86+.8*i,1.65+.8*i,t);}
float lift(float i){return up(3.65+.21*i,5.49,t);}
float attack(){return up(5.51,6.1,t);}
vec3 deity(float i){
  float middle=1.-abs(i-1.);
  float pull=1.-gate(i);
  return vec3((i-1.)*(184.+78.*pull),42.+77.*middle-59.*pull+23.*lift(i),-47.-48.*middle-160.*pull);
}
float gesture(float i){
  return -.57*lift(i)+1.31*attack()+.19*cos(t*1.37+i*2.4);
}
vec3 bodySpace(vec3 v,float i){
  if(i>1.5)v.x=-v.x;
  v.xz=rot(.53*(i-1.)+.08*sin(t))*v.xz;
  return deity(i)+v*(96.+6.*sin(pi*i*.5))-vec3(0.,26.*attack(),0.);
}
vec3 hand(float i){
  vec3 palm=armPose(vec3(-.71,1.62,.208),-1.,i,attack(),gesture(i));
  return bodySpace(palm,i)+vec3(0.,5.,1.);
}
`;function ox(e){e("三世洞天 · 星门",[1,1,3],`
    pos=deity(i)+vec3(0.,103.,-68.);
    bill=p*(175.+13.*sin(t+i))*gate(i);
    ink=vec4(dye(i),gate(i)*down(-.04,.79,age));
    `,`
    float r=length(p);
    float a=atan(p.y,p.x+.00001);
    float vein=mist(p*4.7+vec2(t*.73,t*.13));
    float cut=abs(fract(11.459*a+.82*t)-.5);
    float city=pow(.5+.5*cos(12.*a-1.26*t),4.);
    float radius=.78+.02*city;
    float rim=line(r-radius,.013)+line(r-.69,.004)+.37*line(r-.87,.008);
    rim+=line(cut,.083)*span(.7,.72,.79,.87,r);
    vec3 base=vec3(.007,.004,.037)+color*.12*vein;
    color=mix(base,color*.38,up(.38,.84,r)*vein)+rim*(color+.2*amber);
    alpha*=down(radius-.06,radius+.22,r)*.91;
    `,{pre:Us,order:3}),e("岁月长河 · 九曲星流",[166,15,3],`
    float a=p.x*3.33+t*.52+i*1.18;
    float k=up(.14,1.33,t);
    float w=43.-14.*i;
    pos=vec3(p.x*640.,146.+71.*sin(a)+w*p.y+51.*i,-213.+76.*cos(a));
    pos.y*=.17+.83*k;
    ink=vec4(dye(i),span(.22,.88,5.76,6.91,t)*down(k-.24,k,abs(p.x)));
  `,`
    float wave=mist(vec2(7.*p.x-t*1.4,6.*p.y));
    float ridge=sin(p.y*72.+wave*14.);
    color=color*(.11+.49*wave+.064*ridge)+vec3(.35,.39,.83)*line(abs(p.y)-.74,.016);
    alpha*=.68*down(.06,1.,abs(p.y));
  `,{pre:Us,order:2,depth:!0}),e("星沙 · 时隙流火",[1,1,1410],`
    float x=fract(g+t*.089)*2.-1.;
    float a=x*3.33+t*.52+h*2.68;
    vec3 stream=vec3(x*554.,141.+84.*sin(a)+134.*h,-213.+76.*cos(a));
    float fold=up(5.59,6.66,t);
    vec3 hit=radial(i*2.4)*(35.+191.*g)*sin(pi*fold)+vec3(0.,h*167.,0.);
    pos=mix(stream,hit,fold);
    pos=mix(pos,rider+vec3(0.,1.4,-1.82),up(6.41,7.61,t));
    bill=p*(1.23+2.95*h)*(1.-.94*up(7.1,7.61,t));
    ink=vec4(mix(vec3(1.37,1.75,3.2),amber,h),span(.14,1.17,7.32,7.97,t));
  `,"alpha*=spark(p);",{pre:Us,order:4}),e("他化 · 三世剑修",Gv(3),`
    pos=bodySpace(pose(i,attack(),gesture(i)),i);
    float fade=gate(i)*down(.0,.97,age);
    vec3 glow=dye(i)*fabric();
    ink=vec4(glow,fade*(.84+.16*up(.0,.41,position.y)));
  `,tx,{pre:Us+ex,order:5,depth:!0}),e("前尘 · 百剑阵",[1,9,r3.length],`
    float a=i*tau/37.-.69*t+step(37.,i)*1.36*t;
    float shift=up(landing.z-.65,landing.z,t);
    float fan=93.+43.*step(37.,i);
    vec3 start=deity(0.)+vec3(fan*dir(a).x,110.+fan*dir(a).y,-24.);
    float v=q.y;
    vec3 end=vec3(landing.x,0.,landing.y)+radial(i*2.4)*199.*up(.04,1.01,age);
    vec3 base=mix(start,end,shift);
    vec3 blade=vec3(cos(a),sin(a),0.);
    blade=mix(blade,normalize(end-start),up(4.45,5.43,t));
    blade=mix(blade,radial(i*2.4),up(.0,.35,age));
    float width=2.7+7.*exp(-sq((v-.22)*19.));
    pos=base+blade*((v-.5)*(57.+31.*shift));
    pos.xy+=vec2(blade.y,-blade.x)*p.x*width*(1.-.96*up(.74,1.,v));
    ink=vec4(jade,gate(0.)*up(1.04,2.17,t-.28*h)*down(.44,1.43,age));
  `,`
    color*=.33+.46*up(-.1,.1,p.x)+.49*line(p.x,.13);
    color=mix(amber,color,up(.16,.23,q.y));
    alpha*=up(.0,.17,q.y);
  `,{pre:Us,depth:!0,order:4,hits:r3}),e("今身 · 三重火莲",[6,14,24],`
    float v=q.y;
    float row=floor(i/8.);
    float angle=i*(tau/8.)+.397*row+t*1.97+1.9*attack();
    float bloom=up(2.07,4.86,t);
    float bloomWave=up(.0,.88,age);
    float r=(23.+54.*bloom-11.*row+215.*bloomWave)*v;
    float width=(14.+14.*bloom+72.*bloomWave)*sin(pi*v);
    float height=(20.+18.*row+48.*bloomWave)*v+6.*abs(p.x);
    vec3 base=mix(hand(1.),vec3(0.),attack());
    pos=base+radial(angle)*r+radial(angle+pi*.5)*p.x*width+vec3(0.,height,0.);
    ink=vec4(1.,row*.5,0.,gate(1.)*down(.51,1.49,age));
  `,`
    color=mix(vec3(1.24,.041,.035),amber,down(.0,.85,q.y));
    color+=vec3(1.41,.68,.27)*(line(p.x,.11)+up(.72,.98,abs(p.x)));
    color+=vec3(1.2,.37,.25)*up(.64,.95,q.y);
  `,{pre:Us,order:7,depth:!0}),e("来世 · 万雷引",[1,43,c3.length],`
    float v=q.y;
    float frame=floor(t*11.);
    float a=i*2.4-t*.72;
    vec3 start=deity(2.)+vec3(0.,117.,-69.);
    start+=vec3(119.*cos(a),131.*sin(a),g*13.);
    vec3 end=vec3(landing.x,0.,landing.y)+radial(i*2.4)*206.*up(.0,1.03,age);
    vec3 to=mix(hand(2.),end,up(5.33,landing.z,t));
    pos=mix(start,to,v);
    pos.z-=67.*(1.-attack())*sin(pi*v);
    float k=sin(pi*v);
    pos+=vec3((rnd(i+v+frame)-.5)*18.,(rnd(v*8.+i)-.5)*23.,0.)*k;
    bill.x=p.x*(2.2+3.65*h);
    ink=vec4(.73,.32,2.91,gate(2.)*down(.02,.88,age)*(.45+.55*h));
  `,"alpha*=down(.01,.97,abs(p.x));color+=vec3(.82,.74,.96)*line(p.x,.16);",{pre:Us,order:7,hits:c3}),e("本我 · 金锋合斩",[8,52,1],`
    float v=q.y;
    float launch=up(5.15,5.81,t);
    float swing=up(5.66,6.1,t);
    float a=1.59-1.01*swing;
    vec3 anchor=mix(rider+vec3(0.,1.35,-4.),vec3(-103.,127.,47.),launch);
    vec3 tip=mix(anchor+vec3(-51.,125.,0.),vec3(0.),swing);
    float bend=sin(pi*swing);
    vec3 path=mix(anchor,tip,v);
    path.xy+=dir(a)*v*bend*77.;
    float guard=exp(-sq((v-.17)*32.));
    float width=3.+12.*up(.12,.22,v)+38.*guard-14.*up(.77,1.,v);
    pos=path+vec3(dir(a)*p.x*width,sin(pi*q.x)*width*.42);
    ink=vec4(guard,bend,0.,span(5.26,5.77,6.32,6.84,t));
  `,`
    color=mix(vec3(.39,.087,.024),amber,up(.11,.19,q.y));
    color*=.41+.61*up(-.025,.025,p.x);
    color+=vec3(1.91,1.28,.61)*(line(p.x,.086)+.46*line(abs(p.x)-.88,.063)+ink.x);
  `,{pre:Us,order:9,depth:!0}),e("四式归一 · 锋影",[1,56,4],`
    float act=attack(), v=q.y;
    vec3 start=i<3.?hand(i):rider+vec3(0.,1.31,-3.);
    vec3 ray=mix(start,vec3(0.),act);
    pos=mix(start,ray,v);
    bill.x=p.x*(i<3.?14.:31.)*sin(pi*v);
    ink=vec4(i<3.?dye(i):amber,span(5.49,5.81,6.16,6.79,t));
  `,`
    alpha*=down(.12,1.,abs(p.x));
    color+=vec3(1.32,1.4,1.12)*line(p.x,.12);
  `,{pre:Us,order:8})}function nx(){let e=35251;const t=()=>(e=1664525*e+1013904223>>>0)/4294967296,o=[],n=[],i=[],s=[];function r(d,u,m,p,g,v){let k=d.clone(),C=u.clone().normalize();const q=g>1?7:4,z=g>1?9:4,T=()=>new Ce(t()-.5,t()-.5,t()-.5),b=new Ce(0,0,1),x=new Ce,P=new Ce;for(let w=0;w<=q;w++){const h=w/q,y=p*(1-(g?.7:.98)*h);w&&(C.addScaledVector(T(),g===4?.31:.84),C.y+=.084,C.normalize(),k.addScaledVector(C,m/q)),x.crossVectors(C,b).normalize(),P.crossVectors(C,x);for(let A=0;A<=z;A++){const S=2*Math.PI*A/z,M=k.clone().addScaledVector(x,y*Math.cos(S)).addScaledVector(P,y*Math.sin(S)),j=o.length/3;o.push(M.x,M.y,M.z),n.push(A/z,v+h*.24),w&&A&&i.push(j-z-2,j-z-1,j,j,j-1,j-z-2)}if(g>0&&(w===q||w===q-2||w===q-3)){const A=(w===q?1:-1)*(t()>.5?-1:1),S=C.clone().addScaledVector(x,A*(.42+t()*1.83)).addScaledVector(P,t()*1.9-.95);S.y+=.18,r(k,S,m*(.53+.31*t()),p*.49,g-1,v+h*.24)}if(g===0&&w>0)for(let A=0;A<5;A++)s.push(...k.clone().addScaledVector(T(),21).toArray())}}const a=(...d)=>new Ce(...d);r(a(0,-8,0),a(-.36,1,.08),78,16,4,0),r(a(-13,38,0),a(1,.47,-.2),69,8,4,.16),r(a(-8,29,0),a(-1,.33,-.23),62,7,3,.12);const c=new _t;c.setAttribute("position",new Oe(o,3)),c.setAttribute("uv",new Oe(n,2)),c.setIndex(i);const f=new On,l=new Kt;return f.setAttribute("position",l.attributes.position),f.setAttribute("uv",l.attributes.uv),f.setIndex(l.index),f.setAttribute("tip",new gn(new Float32Array(s),3)),f.instanceCount=s.length/3,{trunks:c,leaves:f}}const Br=`
uniform float groundOffset;
float wither(){return up(1.67,3.47,t);}
float crumble(){return up(4.42,4.94,t);}
vec3 branchWind(vec3 v){
  v.x+=v.y*(.033*sin(4.*t+v.y*.061)+.31*crumble());
  v.y*=up(.28,1.81,t)*(1.-crumble());
  return v*1.25;
}
vec3 life(vec3 tip,float v,float i){
  float arch=sin(pi*v);
  vec3 to=rider+vec3(0.,1.43,-2.2)/worldSize;
  vec3 p=mix(tip,to,v);
  p+=vec3(0.,95.,-40.)*arch;
  p.xy+=dir(i*2.4+t*3.8+v*tau)*arch*34.;
  return p;
}
`;function sx(e){const{trunks:t,leaves:o}=nx();e("荒脉 · 地龙翻身",[7,12,117],`
    float row=floor(i/39.);
    float d=q.y;
    float a=i*tau/39.+.085*row+p.x*.076*(1.+.17*sin(18.*d+i));
    float radius=43.+113.*row+108.*d;
    float k=up(.33,.9,t-radius*.0038);
    float die=up(1.93,3.93,t-.29*(2.-row));
    float s=up(4.68,5.37,t-radius*.0014);
    float ridge=sin(q.x*pi)*sin(d*pi);
    float column=up(.07,.18,q.x)*down(.83,.94,q.x)*up(.12,.23,d)*down(.75,.86,d);
    pos=radial(a)*(radius+s*row*29.);
    pos.y=(7.+ridge*(8.+14.*h)+column*(3.+19.*g))*k-9.;
    pos.y+=column*13.*die+(27.+78.*g)*sin(pi*s)-up(.82,2.,age)*106.;
    pos.y+=groundOffset-wet*14.*(1.-die);
    float range=length((modelViewMatrix*vec4(pos,1.)).xyz)/worldSize;
    ink=vec4(h,die,column,span(.12,.46,5.77,6.91,t)*k*up(88.,201.,range));
    `,`
    float fibre=mist(q*vec2(27.,26.)+ink.x);
    float edge=min(1.-abs(p.x),1.-abs(p.y));
    float fissure=abs(fract(fibre*1.85+.11*ink.x)-.5);
    color=mix(vec3(.026,.097,.066),vec3(.143,.056,.018),ink.y)*(.13+.57*ink.z)*(.11+1.27*fibre);
    color+=amber*.11*line(fissure,.027);
    color+=mix(jade,amber,ink.y)*exp(-17.*edge)*(.43+.78*fibre);
    color+=amber*.11*line(ink.z-.8,.19);
    `,{pre:Br,depth:!0,order:3}),e("地气 · 岩中拔根",[1,46,67],`
    float v=q.y,unwind=up(1.84,4.45,t);
    float a=i*2.4+t*.3-1.33*v+unwind*v*2.3;
    float radius=(115.+220.*h)*pow(1.-v,1.82);
    pos=radial(a)*radius;
    pos.y=(v*96.+sin(v*pi)*72.*g)*up(.27,1.9,t);
    pos.y+=sin(v*12.+i)*9.+groundOffset*(1.-v);
    bill.x=p.x*(4.+7.*g)*(1.-.84*v);
    ink=vec4(mix(jade,amber,wither()),span(.45,2.08,3.65,4.86,t));
    `,`
    float pulse=fract(q.y*1.73-t*1.27+q.x*.11);
    alpha*=down(.27,1.,abs(p.x))*down(.7,1.,q.y);
    color*=.14+.83*line(p.x,.072)+.51*up(.67,.98,pulse);
    `,{pre:Br,order:4}),e("荒天 · 山骨剥离",jp(),`
    float k=up(1.39+g*1.97,4.23,t);
    float release=up(4.43+.32*h,5.89,t);
    float a=i*2.4+.87*k*k;
    vec3 path=radial(a)*(119.+218.*g-91.*k+187.*release);
    path.y=-21.+k*(32.+122.*h)+sin(pi*release)*121.-release*204.;
    pos=path+rock(i,t*1.85,position)*(1.76+4.89*h*h);
    ink=vec4(mix(vec3(.029,.012,.004),vec3(.48,.22,.047),abs(normal.y)*h),span(1.2,2.82,5.57,6.57,t));
    `,"color+=amber*.47*line(q.y-.48,.04);",{pre:$p,depth:!0,order:4}),e("荒芜 · 枯荣神木",t,`
    pos=branchWind(position);
    ink=vec4(pos,span(.32,.71,4.62,4.94,t));
  `,`
    vec3 n=cross(dFdx(ink.xyz),dFdy(ink.xyz));
    n=normalize(n+vec3(.00001));
    float rib=mist(vec2(q.x*31.,q.y*38.));
    float light=.37+.59*abs(dot(n,normalize(vec3(.2,.7,.5))));
    float vein=up(.6,.72,rib+.13*q.y);
    float fade=up(1.62,3.7,t+q.y*.4);
    color=mix(vec3(.018,.082,.05),vec3(.091,.033,.016),fade)*light*(.6+rib);
    color+=mix(jade,amber,fade)*(.09+.4*vein)*(.45+.55*light);
    color+=vec3(.21,.08,.037)*fade*down(.22,.48,abs(q.x-.5));
  `,{pre:Br,depth:!0,order:3}),e("生息 · 万叶回元",o,`
    float v=up(1.69+g*1.58,3.37+g*.99,t);
    float recoil=up(4.43,4.91,t);
    pos=life(branchWind(tip),v,i);
    pos=mix(pos,radial(i*2.4)*h*recoil*90.,recoil);
    pos+=radial(i*2.41)*up(0.,1.52,age)*(96.+140.*g);
    pos.y+=sin(pi*up(0.,1.8,age))*h*173.;
    vec2 size=mix(vec2(1.74,3.7),vec2(.49,1.35),up(.0,.3,v))*(.42+1.12*h);
    size*=1.-.973*up(.8,1.,v)*(1.-recoil);
    bill=rot(4.*i+t*(1.14+h*1.9)+v*8.)*(p*size);
    vec3 leaf=mix(vec3(.024,.29,.085),vec3(.35,.65,.098),g);
    leaf=mix(leaf,vec3(.94,.29,.052),up(1.77,2.71,t+.57*h));
    ink=vec4(mix(leaf,jade*.84,up(.04,.32,v)),span(.65,1.31,5.36,6.53,t));
  `,`
    float x=p.x+.17*sin(4.*p.y);
    alpha*=down(.72,1.,abs(x)+sq(p.y));
    color*=.77+.26*p.x+.51*line(x,.05);
  `,{pre:Br+"attribute vec3 tip;",depth:!0,order:5}),e("荒脉 · 土裂",[1,1,1],`
    pos=vec3(p.x*380.,1.2+groundOffset,p.y*380.);
    ink=vec4(wither(),crumble(),0.,span(.06,.81,5.1,6.78,t));
  `,`
    float r=length(p);
    if(r>1.)discard;
    vec2 v=11.*p+.46*mist(p*24.);
    float nearCell=7.,nextCell=7.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 cell=vec2(x,y);
      vec2 a=cell+vec2(hash(floor(v)+cell),hash(floor(v)+cell+57.)) - fract(v);
      float d=dot(a,a);
      nextCell=min(nextCell,max(d,nearCell));
      nearCell=min(d,nearCell);
    }
    float edge=nextCell-nearCell;
    float dark=up(.67,2.21,t-r);
    float veins=exp(-16.*edge)*(.45+mist(21.*p));
    color=mix(vec3(.021,.091,.046),vec3(.089,.034,.011),dark)*(.7+nearCell);
    color+=mix(jade,amber,dark)*veins*(.62+ink.y);
    alpha*=down(.73,1.,r)*up(.0,.57,t-.97*r);
  `,{pre:Br,order:2}),e("元丹 · 归掌再发",[1,1,1],`
    float blow=up(4.43,4.9,t);
    pos=mix(rider+vec3(0.,1.4,-2.)/worldSize,vec3(0.),blow);
    bill=p*(5.+14.*up(3.01,4.45,t)+25.*blow)*mix(.19,1.,up(4.,52.,length((modelViewMatrix*vec4(pos,1.)).xyz)));
    ink=vec4(mix(jade,amber,blow),span(2.51,4.1,4.9,5.23,t)*up(2.,15.,length((modelViewMatrix*vec4(pos,1.)).xyz)));
  `,`
    float v=length(p);
    color=mix(color,vec3(1.12,2.3,1.21),down(.15,.26,v));
    alpha*=down(.0,.26,v)+.68*exp(-v*4.)+.32*line(v-.38,.017)+.28*exp(-31.*abs(p.y))*down(0.,1.,v);
  `,{order:9}),e("经络 · 天地长汲",[1,74,23],`
    float v=q.y;
    vec3 ground=radial(i*2.4)*(135.+99.*g);
    ground.y+=groundOffset;
    pos=life(ground,v,i);
    float blast=up(4.43,4.9,t);
    pos=mix(pos,mix(rider,vec3(0.),v*blast)+radial(i*2.4)*sin(pi*v)*(27.+72.*h)*blast,up(4.,4.5,t));
    pos+=vec3(0.,p.x*(1.6+3.2*h),0.);
    ink=vec4(mix(jade,amber,blast),span(1.3,2.2,4.88,5.08,t)*up(v-.12,v+.15,(t-1.29)*.52));
  `,`
    float shine=fract(q.y*2.4-t*1.59);
    alpha*=span(0.,.09,.9,1.,q.y)*(.25*down(.0,1.,abs(p.x))+.38*line(p.x,.069))*(.32+shine);
  `,{pre:Br,order:6})}const wc=`
float closeWell(){return up(6.64,7.14,t);}
vec3 core(){
  vec3 palm=rider+vec3(.32,1.37,-1.43)/worldSize;
  float go=up(.67,1.87,t);
  vec3 sky=vec3(0.,234.,0.);
  return mix(palm,sky,go);
}
float mouth(){
  float r=.41*up(.07,.44,t)/worldSize+44.*up(.71,1.74,t)+82.*up(1.47,3.16,t)+29.*up(3.88,6.15,t);
  return r*(1.+.04*sin(6.*t)+.145*up(4.4,6.61,t))*(1.-.96*closeWell());
}
vec3 suck(float a,float v,float h){
  float w=pow(max(.0001,1.-v),.47);
  float r=(280.+149.*h)*w;
  return radial(a+v*v*2.7+v*1.1)*r+vec3(0.,2.+234.*v*v+16.*h*sin(pi*v),0.);
}`,Bf=wc+`
uniform vec4 beds[12];
vec3 river(float n,float u,float side,float off){
  vec4 bed=beds[int(n)];
  float phase=n*2.399+u*7.-t*3.8;
  float lift=up(1.35+.055*n,2.81+.055*n,t);
  float v=mix(u,.995,up(6.11,6.97,t)*(.93+.07*u));
  float width=(1.05+.29*cos(phase))*(1.-.59*v);
  float a=atan(bed.z,bed.x)+v*(1.07+1.25*v+.16*t)+.095*sin(phase)*v;
  float radius=length(bed.xz)*pow(max(.0001,1.-v),.86);
  float f=sin(v*pi);
  float r=radius+width*(side*47.+off*21.)+4.*sin(phase*3.1)*f;
  float y=mix(bed.y-5.,234.,pow(max(.0001,v),1.31));
  y+=f*(13.+68.*rnd(n+51.)+18.*cos(phase*.72));
  y+=width*(off*17.+17.*sq(side)+9.*side*sin(phase)+4.*sin(phase*3.5));
  y=mix(bed.y-8.,y,lift);
  return radial(a)*r+vec3(0.,y,0.);
}
float feed(float n,float u){
  return up(1.28+n*.063+u*.74,1.65+n*.063+u*.74,t)*down(6.66,7.05,t)*down(.77,.97,u);
}`;function ax(e){e("倒悬 · 十二川入渊",[8,76,12],`
    pos=river(i,q.y,p.x,0.);
    ink=vec4(i,beds[int(i)].w,h,feed(i,q.y));
  `,`
    vec2 uv=vec2(q.x*6.+ink.x*12.,q.y*5.3-t*3.7);
    float veins=mist(uv*vec2(1.45,.6));
    float jet=mist(uv*vec2(4.7,1.2)+veins*1.35);
    float speed=mist(uv*vec2(.32,2.6));
    float froth=up(.46,.82,veins*.52+jet*.48+.17*abs(p.x));
    vec3 base=mix(vec3(.19,.059,.016),vec3(.002,.065,.106),ink.y);
    vec3 light=mix(vec3(1.39,.68,.24),vec3(.27,.92,1.43),ink.y);
    vec3 foam=mix(vec3(1.82,1.28,.7),vec3(1.68,2.,2.45),ink.y);
    color=mix(base,light,jet*.61+speed*.16);
    color=mix(color,foam,froth*.86);
    color+=vec3(.8,.35,.08)*up(.36,.77,q.y)*veins;
    color*=.5+.44*speed;
    alpha*=down(.61,.99,abs(p.x)+.15-.32*jet)*(.61+.35*ink.y)*up(.003,.11,q.y);
  `,{pre:Bf,order:2}),e("飞瀑 · 螺旋浪脊",[1,66,108],`
    float n=mod(i,12.);
    float side=(h*2.-1.)*1.14;
    float v=q.y;
    pos=river(n,v,side,g*.85)+vec3(0.,p.x*(1.+5.*h),0.);
    ink=vec4(g,h,beds[int(n)].w,feed(n,v));
  `,`
    float pulse=mist(vec2(ink.x*57.+q.x*.31,q.y*18.-t*(7.+6.*ink.y)));
    color=mix(vec3(1.48,.53,.19),vec3(.89,1.65,2.1),ink.z)*(1.+pulse);
    alpha*=down(.02,.98,abs(p.x))*up(.28,.72,pulse)*.41*up(.0,.1,q.y);
  `,{pre:Bf,order:3}),e("浪针 · 碎沫拔地",[1,1,1650],`
    float n=mod(i,12.);
    float v=fract(.33*t+h);
    pos=river(n,v,(g*2.-1.)*1.4,rnd(i+40.)*2.3);
    bill=p*(.71+3.6*g);
    ink=vec4(mix(vec3(1.7,.62,.24),vec3(.71,1.43,1.8),beds[int(n)].w),feed(n,v));
  `,"alpha*=spark(p);",{pre:Bf,order:3}),e("天裂 · 倒卷层云",[2,49,35],`
    float v=q.y;
    float a=i*2.4+v*(1.6+v*.91)+t*.35;
    float radius=mix(1010.+440.*h,49.,v);
    pos=radial(a)*radius;
    pos.y+=234.+(1.-v)*(50.+530.*g)+p.x*(42.+h*57.)*(1.-v);
    ink=vec4(i,g,v,span(1.1,3.3,6.47,7.09,t));
  `,`
    float storm=mist(vec2(q.x*6.+ink.x,q.y*6.-t*1.4));
    float arc=mist(vec2(q.x*42.+ink.x+storm,q.y*9.-t*2.8));
    color=mix(vec3(.065,.032,.164),vec3(.73,.43,.82),storm);
    color+=vec3(1.24,.5,.16)*arc*up(.59,1.,q.y);
    alpha*=down(.05,.99,abs(p.x))*up(.27,.83,storm+.14*arc)*span(.0,.27,.9,1.,q.y)*.19;
  `,{order:1})}function ix(e){ax(e),e("祖符 · 三重逆篆",[1,1,1],`
    pos=core();
    bill=p*mouth()*2.17;
    ink=vec4(up(.07,.31,t)*down(7.13,7.21,t),up(1.5,1.96,t),closeWell(),0.);
  `,`
    vec2 v=p*2.17;
    float r=length(v);
    if(r>1.83)discard;
    float a=atan(v.y,v.x+.0001);
    float phi=a+t*.88;
    vec2 u=rot(t*.78)*v;
    float teeth=abs(fract(phi*1.90986)-.5);
    float ticks=abs(fract((a-t*.65)*7.63944)-.5);
    float orbit=line(r-1.33,.012)+line(r-1.53,.005)+line(r-1.564,.01);
    orbit+=line(ticks,.072)*span(1.34,1.35,1.47,1.48,r);
    orbit+=line(teeth+abs(r-1.40)*2.-.32,.043)*down(.32,.35,teeth);
    orbit+=line(r-1.7,.008)*down(.29,.31,teeth);
    float slit=max(abs(u.x)*.78,abs(u.y)*.65);
    float shape=line(slit-.56,.025)+line(slit-.615,.014);
    u.x=abs(u.x);
    shape+=line(u.y+.6-u.x*.47,.033)*down(.57,.6,u.x);
    shape+=line(u.x-.24,.034)*span(-.46,-.44,.46,.47,u.y);
    shape+=line(u.x+abs(u.y-.13)*1.5-.51,.049);
    float raw=mist(vec2(8.*r-5.*t,a*7.));
    float hot=line(r-.99,.027)+line(r-1.075,.008)+exp(-abs(r-1.014)*14.)*(1.5+raw);
    vec3 red=vec3(2.1,.14,.026);
    vec3 violet=vec3(.095,.03,.33);
    float well=ink.y;
    float opacity=down(1.52,1.83,r)*(down(1.,1.48,r)*.81+.18*down(.93,1.72,r)+.05);
    color=vec3(.004,.001,.011)*opacity;
    color+=(red+.4*amber)*(shape*(1.-well)+.68*orbit)*(1.-.86*well);
    color+=violet*(.29*raw+.43*exp(-abs(r-1.23)*7.)+.1*orbit)*up(.88,1.,r)*down(1.76,2.16,r);
    color+=well*(mix(vec3(2.04,.61,.13),vec3(.54,.32,1.05),.5+.48*cos(a+2.*r))*hot+amber*line(r-1.,.014));
    color+=(1.-well)*red*.16*raw*down(.8,1.3,r);
    color+=vec3(.13,.016,.23)*well*up(.77,1.,r)*down(1.06,1.5,r);
    color+=amber*ink.z*hot;
    alpha=ink.x*sat(opacity);
  `,{pre:wc,depth:!0,order:8}),e("赤冕 · 双层引力弯折",[166,10,3],`
    float a=q.x*tau;
    float r=1.03+1.49*pow(q.y,1.8);
    vec3 ring=radial(a)*r;
    float rear=down(-1.,.42,sin(a));
    if(i>0.){
      ring.y=(i<1.5?1.:-1.)*rear*(.92+.43*q.y);
      ring.z=ring.z*.24+1.23;
      ring.x*=.92;
    }else{
      ring.y=.036*cos(a*3.+t*2.);
      ring.z+=.06;
    }
    ring.yz=rot(-.16)*ring.yz;
    ring.xy=rot(.22-.09*closeWell())*ring.xy;
    pos=core()+vec3(0.,0.,1.);
    bill=ring.xy*mouth();
    ink=vec4(a,q.y,i,span(1.54,2.05,7.02,7.19,t)*(i>0.?rear*.72:up(-.2,.05,sin(a))));
  `,`
    float y=ink.y;
    float stream=mist(vec2(ink.x*2.2-7.*t+7.*y,27.*y));
    float fibre=sin(y*178.+6.*stream);
    float hot=span(.0,.13,.15,.9,y)*(.24+2.3*stream*stream+.26*fibre);
    vec3 edge=vec3(1.56,.07,.018);
    color=mix(vec3(3.,1.74,.65),edge,up(.0,.57,y))*hot;
    color+=vec3(.42,.072,.64)*down(.32,.96,y)*(.35+stream);
    color+=vec3(.88,.51,.13)*line(y-.18,.055);
    alpha*=span(0.,.065,.42,1.,y);
  `,{pre:wc,order:9,depth:!0}),e("归墟 · 星陨",[1,1,1],`
    pos=vec3(0.,234.,0.);
    bill=p*(74.+721.*(1.-exp(-max(age,0.)*3.95)));
    ink=vec4(0.,0.,0.,span(-.058,.03,.25,1.44,age));
  `,`
    float r=length(p),a=atan(p.y,p.x+.00001);
    float f=mist(vec2(a*11.,r*4.-age*7.));
    float g=mist(vec2(a*77.,r*1.8-age*4.));
    float fil=pow(.5+.5*sin(83.*a+4.*f),7.);
    float wave=line(r-.56-.034*f,.011);
    float spike=exp(-abs(p.y)*94.)*down(.0,.95,abs(p.x));
    color=vec3(1.9,.37,.078)*(f+g+fil)*exp(-4.*r)+vec3(5.,2.41,.74)*exp(-14.*r);
    color+=vec3(.89,.46,1.61)*wave+vec3(4.3,1.34,.51)*spike;
    alpha*=down(.47,.98,r+g*.17)*sat(.16+fil*g+f*f+wave+spike*4.+exp(-r*6.));
  `,{order:15,depth:!0}),e("天崩 · 反冲星环",[145,6,3],`
    float v=age-.107*i;
    float a=q.x*tau, r=(1.-exp(-max(0.,v)*1.51))*1120.;
    pos=radial(a)*r*(.93+.14*q.y);
    pos.y+=231.-i*94.+p.y*9.+7.*sin(a*11.);
    pos.xy=rot(.16-.12*i)*pos.xy;
    ink=vec4(i,q.y,v,span(.0,.052,.51,1.61,v));
  `,`
    float cut=line(p.y,.05);
    color=mix(vec3(2.7,.56,.09),vec3(1.7,.94,2.2),ink.x*.4)+cut*amber;
    alpha*=.84*cut+.46*down(.0,.93,abs(p.y));
  `,{order:12}),e("噬空 · 逆卷碎岩",jp(),`
    float v=fract(g+t*(.37+.31*h));
    vec3 rockPos=rock(i,t*5.,position)*(1.+5.6*h)*span(0.,.16,.59,.92,v);
    pos=suck(i*2.35+t*1.45,v,g)+rockPos;
    pos.y+=v*v*(core().y-234.);
    float light=.03+.25*abs(normal.y);
    ink=vec4(vec3(.18,.15,.28)*light+vec3(1.8,.34,.084)*pow(abs(normal.x),15.),span(1.59,2.49,6.52,6.97,t));
  `,"",{pre:wc+$p,depth:!1,order:6}),e("坍缩 · 迸裂紫焰",[78,1,21],`
    float v=q.x;
    float lift=up(-.05,1.09+.36*h,age);
    float f=fract(.62*i);
    float a=i*2.4+lift*3.71+v*1.74;
    float radius=lift*(300.+487.*f)*(.49+.51*v);
    pos=radial(a)*radius;
    pos.y+=234.*(1.-lift)+sin(pi*v)*sin(pi*lift)*(40.+267.*g);
    pos.y+=p.y*(2.32+8.*g);
    ink=vec4(mix(vec3(2.24,.18,.038),vec3(.77,.072,1.63),h),span(-.13,.23,.83,1.65,age));
  `,`
    alpha*=span(.0,.16,.74,1.,q.x)*down(.04,1.,abs(p.y));
    color+=vec3(1.28,.69,1.57)*line(p.y,.21);
  `,{order:11}),e("余烬 · 反向喷流",[1,1,620],`
    float v=fract(g+t*(.37+.32*h));
    pos=suck(i*2.35+t*2.,v,h);
    pos.y+=v*v*(core().y-234.)+28.*h;
    float shock=up(0.,1.45,age);
    pos=mix(pos,radial(i*2.4)*shock*(120.+168.*h)+vec3(0.,264.*g*sin(pi*shock),0.),up(-.12,.01,age));
    bill=p*(.72+2.2*h);
    ink=vec4(mix(amber,vec3(.72,.055,2.06),g)*2.4,span(1.36,2.3,7.7,8.82,t));
  `,"alpha*=spark(p);",{pre:wc,order:8})}function rx(){const e=[],t=[],o=[],n=[],{PI:i,sin:s,cos:r}=Math;function a(d,u,m,p,g){for(let v=0;v<=u;v++)for(let k=0;k<=d;k++){const C=k/d,q=v/u,z=e.length/3;e.push(...g(2*i*C,q)),o.push(m,p),t.push(C,q),k&&v&&n.push(z-d-2,z-d-1,z,z,z-1,z-d-2)}}function c(d,u,m,p=0){const g=new W5(d.map(C=>new Ce(...C))),v=new Ce(0,1,0),k=d.length*3;a(6,k,m,p,(C,q)=>{const z=g.getPoint(q),T=g.getTangent(q);Math.abs(T.y)>.999&&v.set(1,0,0);const b=new Ce().crossVectors(v,T).normalize(),x=new Ce().crossVectors(T,b),P=u*(1-.998*q);return z.addScaledVector(b,P*s(C)).addScaledVector(x,P*r(C)).toArray()})}function f(d,u,m,p,g,v,k,C=0,q=0){a(14,8,k,q,(z,T)=>{const b=s(T*i),x=p*r(z)*b,P=g*s(z)*b;return[d+x*r(C)-P*s(C),u+P*r(C)+x*s(C),m-v*r(T*i)]})}f(0,1,-7,33,30,35,.09),f(0,-7,18,21,13,30,.13),f(0,-4,43,24,12,14,.17),f(0,-18,18,21,6,36,.15,0,1),f(0,-16,20,17,3,31,.61,0,1);for(const d of[-1,1]){f(17*d,5,17,14,8,9,.039,d*.46),f(17*d,5,22,11,4,6,1.42,d*.46),f(17*d,5,28,1.44,4,1,.008,0),f(12*d,-1,54,6,4,2,.014,d*.23),c([[6*d,9,24],[26*d,16,16],[48*d,34,8],[52*d,46,-9]],7,.31),c([[17*d,18,-6],[25*d,38,-23],[36*d,44,-35],[46*d,66,-45],[39*d,82,-61]],7,.52),c([[27*d,39,-26],[45*d,42,-35],[59*d,55,-40]],5,.59),c([[37*d,47,-36],[31*d,58,-41],[30*d,70,-41]],4,.38),c([[21*d,7,-8],[38*d,12,-19],[61*d,31,-36]],11,.11);for(let u=0;u<7;u++){const m=15-5*u;c([[20*d,m,9],[43*d,m-5,2],[d*(52+u*3),m-7+u*3,-17],[72*d,m+23,-38]],7,.08+.022*u),c([[d*(16+u*.8),-12+u,-10],[37*d,-26+u,-19],[63*d,-33+u*3,-34]],6,.21)}c([[d*15,-5,48],[d*39,-19,49],[d*73,-18,33],[d*98,3,16],[d*124,11,-12]],2.18,.82,2),c([[d*4,-17,49],[d*8,-21,49],[d*14,-50,42],[d*28,-63,30]],4,.34,1);for(let u=0;u<9;u++){const m=44-4*u,p=d*(15+2*s(u*.36)),g=u===1?15:6;c([[p,-11,m],[p-d,-12-g*.57,m-.56],[p-2*d,-12-g,m-3]],3,.8),c([[p,-18,m],[p-d,-12,m-2]],2,.72,1)}}const l=new _t;return l.setAttribute("position",new Oe(e,3)),l.setAttribute("uv",new Oe(t,2)),l.setAttribute("bone",new Oe(o,2)),l.setIndex(n),l}const Si=`
float stormRise(){return up(.29,2.38,t);}
float fall(){return up(4.48,5.19,t);}
float swirl(){return 2.64*stormRise()+.22*t+2.71*fall();}
vec3 snake(float v){
  float a=swirl()+v*9.21;
  float r=(134.+62.*v)*(1.-.76*fall());
  vec3 center=vec3(0.,sq(1.-v)*194.*stormRise()*(1.-fall()),0.);
  vec3 path=radial(a)*r;
  path.y=19.*sin(16.*v+t);
  vec3 start=vec3(-39.+27.*cos(t*2.),233.+13.*sin(t*2.6),108.);
  vec3 head=mix(vec3(-98.,3.,-24.),start,stormRise())*(1.-fall());
  return mix(head+vec3(45.,-18.,-235.)*v*5.,center+path,up(.0,.16,v));
}
vec3 rotateHead(vec3 v){
  v.yz=rot(.31+.14*sin(t*2.12)+1.25*fall())*v.yz;
  v.xz=rot(-.44+.23*cos(t*2.01))*v.xz;
  return snake(0.)+v;
}
`;function cx(e){e("天倾 · 万里层云",[104,16,2],`
    float a=q.x*tau+t*(.23+.18*i);
    float r=85.+q.y*865.;
    pos=radial(a)*r;
    pos.y=296.+r*.15+40.*i+35.*sin(3.*a-q.y*14.+t)+18.*sin(8.*a-q.y*9.);
    pos.y+=140.*(1.-stormRise())+126.*up(.18,1.78,age);
    ink=vec4(pos.xz/240.,i,span(.12,1.74,5.6,7.25,t));
    `,`
    float n=mist(ink.xy*2.8+mist(ink.xy*2.)+vec2(t*.24,ink.z));
    float arc=sin(13.*q.y+n*6.);
    float edge=up(.28,.86,n+.17*arc);
    float lightning=span(2.11,2.22,2.25,2.61,t)+span(3.8,4.22,4.25,4.88,t);
    color=mix(vec3(.006,.012,.032),vec3(.057,.13,.181),edge);
    color+=ice*(.3+lightning)*pow(edge,5.)*down(.03,.63,q.y);
    alpha*=up(.0,.16,q.y+.09*arc)*down(.82,1.,q.y)*.97;
    `,{pre:Si,order:2}),e("天罚 · 雷贯云海",[1,68,2*Ld.length],`
    float k=floor(i/2.);
    float v=q.y, branch=mod(i,2.);
    float beat=t<3.3?${vf[0]}:t<5.1?${vf[1]}:${vf[2]};
    float elapsed=t-beat-landing.z;
    float charge=span(-.39,0.,.084,.49,elapsed);
    float snap=floor(8.*t+k*2.);
    float rng=rnd(k+snap);
    vec3 bolt=vec3(landing.x,0.,landing.y)/.57;
    float u=v*up(-.36,0.,elapsed);
    pos=bolt*(1.-u*.43)+vec3(0.,490.*(1.-u),0.);
    pos.x+=(31.*sin(v*17.+k)+14.*cos(v*31.+snap)+14.*(rnd(snap+v+k)-.5)+branch*up(.46,.83,v)*95.)*down(.78,1.,v);
    pos.z+=35.*sin(v*27.+k)*down(.78,1.,v);
    bill.x=p.x*(11.-6.*branch)*(1.-.6*v);
    ink=vec4(ice,charge*(.33+.67*up(.37,.8,rng))*up(.0,.24,v));
    `,"color+=vec3(5.)*line(p.x,.096);alpha*=exp(-4.*abs(p.x));",{order:3,hits:Ld,strands:2}),e("倒悬天河 · 倾盆",[1,1,1970],`
    float pour=up(4.24,4.79,t);
    float phase=fract(g-t*(.74+.71*h)-1.45*pour);
    float a=i*2.4+1.72*(1.-phase)*(1.-pour)+t*.72;
    pos=radial(a)*(185.+352.*h);
    pos.z-=159.;
    pos.y=phase*425.;
    float farSide=down(16.,196.,pos.z);
    bill=vec2((.39+.5*g)*p.x-(1.-pour)*p.y*9.,p.y*(14.+27.*pour));
    ink=vec4(vec3(.47,1.36,2.1),span(.58,2.62,5.46,6.93,t)*(.24+.56*pour)*farSide);
    `,"alpha*=down(0.,1.,abs(p.y))*down(.2,1.,abs(p.x));",{order:3}),e("呼风 · 玄虬",rx(),`
    pos=position;
    if(bone.y==1.)pos.yz=rot(.12+.46*up(1.96,2.91,t)+.11*sin(9.*t))*(pos.yz+vec2(13.,0.))-vec2(13.,0.);
    if(bone.y==2.)pos.y+=sq(uv.y)*14.*cos(t*5.-5.*uv.y);
    pos=rotateHead(pos*(.51+.64*stormRise()));
    ink=vec4(pos,bone.x);
  `,`
    vec3 n=normalize(cross(dFdx(ink.xyz),dFdy(ink.xyz))+vec3(.00001));
    float diffuse=.18+.82*abs(dot(n,normalize(vec3(-.25,.79,.42))));
    float rim=pow(max(.0,1.-abs(n.z)),3.);
    float fib=mist(q*vec2(19.,4.));
    float eye=up(.92,1.28,ink.w);
    float horn=up(.29,.47,ink.w);
    color=vec3(.38,.66,.75)*ink.w*diffuse*(.69+fib);
    color+=vec3(.052,.175,.28)*rim+.67*ice*horn*(.22+.78*q.y);
    color+=vec3(1.18,2.74,3.19)*eye;
    alpha=span(.57,1.48,4.88,5.18,t);
  `,{pre:Si+"attribute vec2 bone;",order:5,depth:!0}),e("云躯 · 卷鳞",[22,148,1],`
    float v=q.y;
    float a=q.x*tau;
    vec3 tangent=normalize(snake(v+.003)-snake(v-.003)+vec3(.00001));
    vec3 right=normalize(cross(vec3(0.,1.,0.),tangent)+vec3(.00001));
    vec3 top=cross(tangent,right);
    float crest=pow(max(.0,sin(a)),22.)*abs(sin(84.*v));
    float r=(34.+25.*crest)*(1.-.96*v)*up(.36,1.48,t);
    pos=snake(v)+r*(right*cos(a)+top*sin(a));
    ink=vec4(crest,sin(a),cos(a),span(.26,1.28,4.9,5.19,t));
  `,`
    float tile=abs(fract(q.x*14.)-.5);
    float seam=abs(fract(61.*q.y+tile*tile*2.)-.5);
    float scale=line(seam,.083)*down(.01,.64,tile);
    color=vec3(.008,.024,.053)+vec3(.031,.109,.137)*(.63+.49*ink.z);
    color+=ice*(.27*scale+.51*ink.x);
  `,{pre:Si,order:4,depth:!0}),e("玄风 · 卷云",[101,4,17],`
    float v=q.x;
    float k=up(.13,1.69,t);
    float a=i*2.4+swirl()*2.+v*5.;
    float y=(4.+107.*g+47.*v)*k*(1.-fall());
    float r=(65.+163.*g+54.*h+23.*v)*(1.-.76*fall());
    pos=radial(a)*r;
    pos.y+=y+p.y*(6.+18.*g);
    ink=vec4(h,g,v,span(.1,.84,4.72,5.06,t));
  `,`
    float fibre=mist(q*vec2(14.,4.)+vec2(t*2.,0.));
    color=vec3(.013,.041,.076)+vec3(.07,.19,.25)*fibre;
    color+=ice*line(p.y+.57,.042)*.37;
    alpha*=span(.0,.19,.83,1.,q.x)*down(.17,1.,abs(p.y))*fibre*.69;
  `,{pre:Si,order:6}),e("云鬃 · 逆鳞",[4,9,44],`
    float u=.03+i*.02;
    vec3 tangent=normalize(snake(u+.006)-snake(u-.006)+vec3(.00001));
    vec3 side=normalize(cross(tangent,vec3(0.,1.,0.))+vec3(.00001));
    vec3 crest=cross(side,tangent);
    float k=(1.-u)*up(.59,1.41,t);
    float v=q.y;
    pos=snake(u)+k*(crest*(23.+24.*v)+tangent*(41.*v*v+p.x*12.*(1.-v))+side*sin(v*pi)*7.);
    ink=vec4(ice*(.081+.26*v),span(.55,1.76,4.4,5.02,t));
  `,"color+=ice*.31*line(p.x+.51,.16);",{pre:Si,order:5,depth:!0}),e("龙涎 · 口衔明珠",[1,1,1],`
    pos=rotateHead(vec3(0.,-27.,56.));
    bill=p*(11.+13.*up(2.96,4.47,t));
    ink=vec4(ice,span(1.76,2.83,4.63,4.93,t));
  `,`
    float r=length(p);
    alpha*=down(.03,.36,r)+exp(-r*5.)*.7+.53*line(r-.38,.026)+.28*exp(-abs(p.y)*25.)*down(.31,1.,r);
    color+=vec3(1.46,1.18,.79)*down(.1,.3,r);
  `,{pre:Si,order:8}),e("悬雨 · 千珠齐坠",[1,1,2289],`
    float fly=up(1.4,2.94,t);
    float contact=5.11+h*.26;
    float plunge=up(4.51+h*.17,contact,t);
    float a=i*2.4+(1.-fly)*2.7+(1.-plunge)*.52*t;
    float r=(34.+208.*h)*(1.-.5*plunge);
    pos=radial(a)*r;
    pos.y=(26.+318.*g)*fly*(1.-plunge);
    float drop=sqrt(max(0.,sin(plunge*pi)));
    bill=p*vec2(.31+1.26*h,1.01+1.46*g+min(36.*drop,pos.y+.1));
    bill.x-=p.y*drop*(8.+7.*h);
    ink=vec4(vec3(.53,1.23,1.73),span(1.49,2.87,5.21,5.4,t)*down(.92,1.,plunge));
    if(t>=contact){
      float splash=up(contact,contact+.24,t);
      bill=p*vec2(4.2,1.7)*(.21+splash);
      pos.y+=.62;
      ink=vec4(ice,(1.-splash)*.77);
    }
  `,`
    float r=length(p*vec2(1.+.33*p.y,1.));
    color+=vec3(1.27,1.75,2.32)*line(r-.57,.086);
    alpha*=down(.04,.94,r)*.64;
  `,{order:7,depth:!0}),e("余震 · 风雷走地",[1,57,11],`
    float u=q.y;
    float reach=up(-.1,1.31,age);
    float a=i*2.4-u*.28;
    float phase=floor(t*8.);
    pos=radial(a)*u*reach*(193.+284.*g);
    pos.y=5.+sin(pi*u)*h*69.*reach+13.*rnd(phase+i+.54*u);
    pos.xz+=vec2(rnd(phase+u*i)-.5,rnd(phase+u*i+13.)-.5)*23.;
    bill.y=p.x*(2.1+3.8*g);
    ink=vec4(ice,span(.0,.19,1.14,1.82,age)*(.42+.52*g));
  `,"alpha*=down(.05,1.,abs(p.x))*down(.77,1.,q.y);",{order:10}),e("唤雨 · 天裂",[1,80,l3.length],`
    float v=q.y;
    vec3 start=rotateHead(vec3(0.,-27.,56.));
    vec3 to=vec3(landing.x,0.,landing.y);
    pos=mix(start,to,v*up(4.21,landing.z,t));
    pos.y+=sin(pi*v)*(42.+72.*g);
    float phase=floor(t*13.);
    pos+=vec3(rnd(i+.25*v+phase)-.5,rnd(v+i)-.5,rnd(v+i*2.)-.5)*17.*sin(pi*v);
    bill.x=p.x*(1.81+3.*h);
    ink=vec4(ice,span(4.21,4.62,4.94,5.19,t)*(.42+.45*h));
  `,"alpha*=down(.0,1.,abs(p.x));color+=vec3(.82,.76,.95)*line(p.x,.18);",{pre:Si,order:8,hits:l3})}const lx={echo:[ox,.67,2.16,[-130,71,460,127],[72,129,418,169],[120,224,385,36],-3],waste:[sx,.67,1.91,[-140,242,373,108],[75,65,418,116],[71,233,331,34],-4],devour:[ix,.68,2.19,[279,143,569,149],[43,219,609,183],[135,383,757,118],-5],tempest:[cx,.69,1.86,[-185,66,378,183],[136,153,407,185],[91,233,366,47],4]},{smoothstep:Mn,lerp:Fu}=De;function fx(e){const[t,o,n,i,s,r,a]=lx[e],c=new St;c.name="天地 · "+e;const f=new Ce,l=new Ce,d=new Ce,u=new Ce,m={worldSize:{value:1},groundOffset:{value:0},t:{value:0},age:{value:0},dim:{value:1},wet:{value:1},rider:{value:f}};e==="devour"&&(m.beds={value:Array.from({length:12},()=>new or)}),t(Yv(c,m));const p=c.children.filter(x=>x.geometry.instanceCount>=500&&!x.geometry.attributes.tip).map(x=>[x.geometry,x.geometry.instanceCount]);let g,v;const k={echo:575,waste:378,devour:716,tempest:613};function C(x){if(g!==x){g=x;const P=x.battle?.48:1;v=x.directed===!1?De.clamp(x.origin.distanceTo(x.center)/k[e],.07,P):P}return v}function q(x){const P=C(x);let w=0;m.beds.value.forEach((h,y)=>{var D;const A=2*Math.PI*(y+.13)/12,S=267+142*(.5+.5*Math.sin(y*2.43)),M=Math.cos(A)*S,j=Math.sin(A)*S;u.copy(x.center).addScaledVector(x.axis,M*P).addScaledVector(x.dir,-j*P);const $=x.battle?0:x.aerial?x.center.y:((D=x.bedAt)==null?void 0:D.call(x,u))??x.center.y,V=!x.aerial&&$<=0;V&&w++,h.set(M,($-x.center.y)/P,j,V?1:0)}),x.inflow={scale:P,water:w,sand:12-w}}function z(x,P,w,h){const{dir:y,axis:A,t:S,center:M,spec:j}=x;if(c.visible=S>0&&S<j.end,!!c.visible){if(c.position.copy(M),x.target){const $={echo:173,waste:157,tempest:190,devour:190}[e];c.position.y-=$*C(x)*(1-Mn(S,j.life-.78,j.life))}if(c.rotation.y=Math.atan2(-y.x,-y.z),c.scale.setScalar(C(x)),m.groundOffset.value=x.target?-c.position.y/C(x):0,m.worldSize.value=C(x),e==="devour"){if(x.inflow||q(x),x.target)for(const $ of m.beds.value)$.y=m.groundOffset.value;x.core??(x.core=new Ce),x.core.copy(c.position),x.core.y+=234*C(x)}for(const[$,V]of p)$.instanceCount=x.quality===!1?V>>1:V;f.subVectors(P,c.position),f.set(f.dot(A),f.y,-f.dot(y)).divideScalar(C(x)),m.t.value=S,m.age.value=S-j.life,m.dim.value=h?.61:1,m.wet.value=x.water?1:0}}function T(x,P,w,h){const{t:y,center:A,dir:S,axis:M,spec:j}=w,$=y-j.life,V=Mn(y,0,.37)*(1-Mn($,1.21,2.77));if(!V)return 0;const D=C(w),Q=De.clamp((1.37-x.aspect)/.92,0,1),_=Mn(y,o,n),F=Mn(y,n-.65,j.life-.55),B=Mn($,-.35,.46),O=Mn($,-.01,.21)*(1-Mn($,.21,.94)),K=e==="devour",Z=K?Math.sin(Math.PI*F):0,te=K?Mn($,-.91,-.16)*(1-Mn($,-.16,.24)):0,ye=ze=>Fu(Fu(i[ze],s[ze],F),r[ze],B),le=i[0]<0?-1:1;l.copy(h).addScaledVector(M,le*2.8).addScaledVector(S,-4.1-4*Q),l.y+=1.38,d.copy(A).addScaledVector(M,D*ye(0)*(1-.58*Q)).addScaledVector(S,-D*((ye(2)+71*Z-75*te)*(1+.2*Q)+35*O)),d.y+=D*(ye(1)+125*Z),l.lerp(d,_),d.copy(h).addScaledVector(S,1.1),d.y+=1.34;const se=e==="devour"?Mn(y,o,n-.5):_;if(d.lerp(A,se),d.y+=D*(ye(3)+48*te)*se,e==="echo"){const ze=Mn(y,.9,1.41)*(1-Mn(y,1.41,2.24));d.addScaledVector(M,-132*D*ze)}if(w.floorAt)for(let ze=0;ze<=5;ze++){const we=ze/7;u.copy(l).lerp(d,we);const fe=w.floorAt(u)+.21+6*_-u.y;fe>0&&(l.y+=fe/(1-we))}return P.position.copy(l),P.lookAt(d),K&&P.rotateZ(.078*Z-.034*te),x.position.lerp(l,V),x.quaternion.slerp(P.quaternion,V),V*(-7*(1-_)+a*_*(1-B)+(K?16:8)*O-5*te+(25+28*_)*Q)}function b(x,P,w){const h=C(x);return w.copy(x.center).addScaledVector(x.axis,P.x*h).addScaledVector(x.dir,-P.z*h)}return{root:c,update:z,frame:T,projectile:b}}const At=2*Math.PI,Ve=(e,t,o)=>De.smoothstep(o,e,t),Xt=(e,t,o,n,i)=>Ve(t,o,e)*(1-Ve(n,i,e)),Hc=De.lerp,Dt=(e,t,o)=>new Ce(e,t,o),Ie=(e,t,o=0)=>[e*Math.cos(t),e*Math.sin(t),o],Zt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],va=e=>()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,dt=[2.7,1.28,.26],I0=[.51,.176,.033],pa=[.011,.018,.043],rs=[3.1,3.34,2.26],R2=[.065,.67,.52],oi=[.42,2.2,2.8];function io(){const e=[],t=[];function o(f,l,d,...u){for(const m of u)e.push(...l,...d,...m),t.push(...f,...f,...f),d=m}function n(f,l,...d){for(let u=0;u<d.length;u++)o(f[u%f.length],l,d[u],d[(u+1)%d.length])}function i(f,l,d,u,m,p,g){n(f,[l,d,u+g],[l-m,d,u],[l,d+p,u],[l+m,d,u],[l,d-p,u])}function s(f,l,d,u=0){const m=f.map(([p,g,v,k=0,C=0])=>Array.from({length:l},(q,z)=>[k+g*Math.sin(u+At*z/l),p,C+v*Math.cos(u+At*z/l)]));for(let p=1;p<m.length;p++){const g=m[p-1],v=m[p];for(let k=0;k<l;k++){const C=(k+1)%l;o(d(p-1,k),g[k],g[C],v[C],v[k])}}}function r(f,l,d){let[u,m]=l(0);for(let p=1;p<=f;p++){const[g,v]=l(p/f);o(typeof d=="function"?d(p/f,p):d,u,m,v,g),u=g,m=v}}function a(f,l,d,u,m=0,p=At){r(Math.max(3,Math.ceil(28*(p-m))),g=>{const v=Hc(m,p,g);return[Ie(l,v,u),Ie(l+d,v,u)]},f)}function c(f=!1){if(f){const d=Dt(),u=Dt(),m=Dt();for(let p=0;p<e.length;p+=9){d.fromArray(e,p),u.fromArray(e,p+3).sub(d),m.fromArray(e,p+6).sub(d).cross(u).normalize();const g=Math.abs(.38*m.z+.84*m.y-.388*m.x),v=Math.abs(.95*m.x+.23*m.z),k=.44+.58*g+.36*g**8;for(let C=p;C<p+9;C+=3)t[C]*=k+.1*v,t[C+1]*=k+.11*v,t[C+2]*=k+.22*v}}const l=new _t;return l.setAttribute("position",new Oe(e,3)),l.setAttribute("color",new Oe(t,3)),l}return{face:o,bevel:n,loft:s,jewel:i,strip:r,arc:a,build:c}}const Pp={blending:P2,blendSrc:$2,blendDst:ei,blendSrcAlpha:j2,blendDstAlpha:ei};function x2(e){const t=new St;return e.add(t),t}function n0(e,t,{count:o,order:n=3,glow:i=!1,solid:s=!1,map:r=null}={}){const a=new ma({vertexColors:!!t.attributes.color,map:r,transparent:!0,fog:!1,depthWrite:s,side:Je,forceSinglePass:!0,...i?Pp:{}}),c=o?new jo(t,a,o):new wt(t,a);return o&&(c.instanceMatrix.setUsage(Bn),c.frustumCulled=!1),c.renderOrder=n,e.add(c),c}function s0(e,t){return e.visible=t>.002,e.material.opacity=Math.min(1,t),e.isInstancedMesh&&(e.instanceMatrix.needsUpdate=!0),e.visible}function cr(e,t){const o=new wt(new Kt(1,1),new st({transparent:!0,depthWrite:!1,...Pp,side:Je,forceSinglePass:!0,uniforms:{tint:{value:Dt(...t)},intensity:{value:1}},vertexShader:`varying vec2 v;void main() {
      v=uv*2.-1.;
      vec4 centre=modelViewMatrix[3];
      centre.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
      gl_Position=projectionMatrix*centre;
    }`,fragmentShader:`uniform vec3 tint;uniform float intensity;varying vec2 v;
    void main(){
      float a=max(0.,1.-dot(v,v));
      gl_FragColor=vec4(tint,a*a*a*intensity);
    }`}));return o.renderOrder=8,o.frustumCulled=!1,e.add(o),(n,i,s,r)=>{o.visible=r>.001,o.position.copy(n),o.scale.set(i,s,1),o.material.uniforms.intensity.value=r}}const dx=Dt(0,1,0),Of=Dt();function S1(){const e=new Yc;function t(n,i,s,r,a,c=0,f=a){Of.subVectors(r,s);const l=Of.length();e.position.copy(s),e.scale.set(a,l,f),e.quaternion.setFromUnitVectors(dx,Of.normalize()),c&&e.rotateY(c),o(n,i)}function o(n,i){e.updateMatrix(),n.setMatrixAt(i,e.matrix)}return{line:t,put:o,pen:e}}function ni(e){const t=io();return t.bevel([e,Zt(e,.4),Zt(e,.9),Zt(e,.3)],[0,.35,.45],[0,0,0],[-.5,.26,0],[0,1,0],[.5,.38,0]),t.build()}const{cos:s1,sin:y2}=Math;function Lp(e,t,o){const n=io(),i=Zt(e,.17);for(let c=0;c<4;c++){const f=(c-1.5)*.488,l=[.21,.3,.18,.02][c],d=[.05,.1,.052,-.04][c],u=[[-.63,.08,.08,-.56],[-.61,.22,.29,-.28],[-.46,.235,.46,-.08],[-.27,.23,.34,.09],[-.23,.196,.28,.13],[-.2,.236,.32,.13],[.29,.263,.38,.18],[.49,.26,.45,.023],[.65,.225,.74,-.44],[.74,.18,.45,-.62],[.85,.002,.055,-.77]];n.loft(u.map(([m,p,g,v])=>[d+m,p,g,f,l+v]),10,(m,p)=>Zt([i,e,o,i,t,e,t,e,o,i][m],.66+.32*s1(p*.71))),n.jewel([t,e,o,t],f,d+.155,l+.577,.178,.26,.091),n.jewel([i,o],f,d+.155,l+.653,.105,.18,.064),n.jewel([rs,t],f,d+.155,l+.716,.036,.089,.026)}n.loft([[-.6,.42,.52,0,-.42],[-.36,.79,.77,0,-.49],[.38,.98,.84,0,-.5],[.57,.72,.68,0,-.59],[.66,.11,.28,0,-.61]],14,(c,f)=>Zt([i,e,o,e][c],.83+.17*y2(f))),n.loft([[-.91,.21,.13,-.21,.17],[-.8,.47,.31,-.39,.24],[-.62,.66,.34,-.53,.27],[-.47,.64,.39,-.62,.22],[-.26,.38,.61,-.9,-.17],[-.14,.39,.62,-.92,-.33],[.02,.24,.31,-.83,-.29],[.11,.12,.18,-.86,-.41]],12,(c,f)=>Zt([i,o,e,t,e,o,i][c],.72+.24*s1(f*.52))),n.jewel([o,i,e,t],-.45,-.59,.58,.48,.22,.14);const s=[[-.76,.61],[-1.05,.67],[-1.15,.76],[-1.27,.82],[-1.29,.74],[-1.64,.72],[-1.67,.79],[-1.74,.79],[-1.79,.68],[-2.32,.82],[-2.41,.88],[-2.51,.88],[-2.55,.74],[-2.8,.61],[-3.2,.021]],r=(c,f,l)=>[c*y2(f),c*.87*s1(f),l],a=[i,t,o,pa,e,o,t,o,e,t,o,i,e,i];for(let c=0;c<28;c++){const f=At*c/28,l=At/28;for(let d=1;d<s.length;d++){const[u,m]=s[d-1],[p,g]=s[d];n.face(Zt(a[d-1],.78+.22*s1(f)),r(m,f,u),r(m,f+l,u),r(g,f+l,p),r(g,f,p))}c%2===0&&(n.bevel([o,t,e,t],r(.9,f,-1.98),r(.68,f,-1.63),r(.81,f-.17,-2.04),r(.85,f,-2.39),r(.81,f+.17,-2.04)),n.bevel([t,o,e],r(.95,f,-2.84),r(.83,f,-2.48),r(.78,f-.18,-2.5),r(1.21,f,-3.8),r(.78,f+.18,-2.5)))}return n.build(!0)}function ux(e,t,o){const{line:n}=S1(),i=va(864),s=Dt(),r=Dt(),a=n0(e,ni(o),{glow:!0,count:t,order:6}),c=Array.from({length:t},()=>[i()*At,i(),i()]);return(f,l,d,u,m)=>{if(s0(a,m))for(let p=0;p<t;p++){const[g,v,k]=c[p],C=f*2.34+g,q=(k+f*.94)%1,z=u*(.46+.75*v);s.copy(l).lerp(d,q*.69),r.copy(l).lerp(d,q*.49+.51),s.x+=y2(C)*z*1.7,s.y+=s1(C)*z*1.7,r.x+=y2(C+.82)*z,r.y+=s1(C+.82)*z,n(a,p,s,r,u*(.02+.089*k),g)}}}const{sin:Oi,cos:jc,PI:Wu}=Math,px=[.11,.21,.39],hx=[3.4,1.18,.22],Eu=Dt(0,0,1);function gx(){const e=io(),t=va(1597);for(let o=0;o<49;o++){const n=t()*At,i=.42+t()**2*1.29,s=(t()-.5)*.43,r=.07+.86*t(),a=.024+.076*t()**2;e.strip(8,c=>{const f=n+s*c,l=.09+c*i,d=a*(1-c)**1.5*(.3+t()*.95),u=c*r*(.36+c);return[[l*jc(f),l*Oi(f),u],[l*jc(f)+d*Oi(f),l*Oi(f)-d*jc(f),u]]},c=>c<.22?rs:[2.6,2.5,2.1])}return e.build()}function Bu(e,t,o){const n=t<0,i=n?oi:hx,s=n0(e,Lp(n?[.034,.083,.19]:[.16,.053,.063],i,n?px:[.64,.24,.078]),{order:5,solid:!0});s.name=n?"六道 · 左拳":"六道 · 右拳";const r=n0(e,ni(i),{count:58,glow:!0,order:4}),a=x2(e);a.name=n?"六道 · 左击":"六道 · 右击";const c=n0(a,o,{order:8,glow:!0});n?c.material.color.setRGB(.41,1,1.4):c.material.color.setRGB(1.53,.66,.2);const f=n0(a,ni(rs),{count:84,order:9,glow:!0}),l=cr(a,n?[.63,1.94,2.7]:[3.1,1.13,.31]),d=Dt(),u=Dt(),m=Dt(),p=Dt(),g=Dt(),v=va(892+t),k=Array.from({length:f.count},()=>[At*v(),v(),v(),v()]),{line:C}=S1();return(q,z,T,b)=>{s.visible=r.visible=a.visible=!1;for(const x of Nc){if(x.side!==t)continue;const{at:P,dx:w,dy:h,y,z:A,force:S,radius:M,windup:j,final:$}=x,V=q-P,D=$&&b!=null?b:V,Q=$?.43:j+.086,_=$?.62:.268;if(V<-Q||D>=_)continue;const F=M*(T?.77:1),B=Ve(-Q,-j,V),O=Math.max(0,Math.min(1,1+V/j)),K=O**2.15,Z=Ve(.052,$?.43:.176,V),te=Ve(0,.062,V);u.set(0,y,A),$&&T?d.set(.68,-.33,-1).normalize():d.set(w,h,-1).normalize();const le=($?158:93)*(T?.73:1)*(1-K)-F*.37*te+Z*F*1.45,se=F*(.5+.5*B)*(1-.48*Z);s.position.copy(u).addScaledVector(d,-le-se),s.position.x+=($&&T?-1:t)*(1-K)*(13+17*B),s.position.y+=8*Oi(Wu*O)+($?19:-9)*(1-K)*B,s.quaternion.setFromUnitVectors(Eu,d),s.rotateZ(t*(.88-1.13*K+.31*Z)),s.scale.set(t*se,se,se*(1-.067*Oi(Wu*te)));const ze=Xt(V,-Q,-j*.57,$?.18:.064,$?.39:.165);if(s0(s,ze),s0(r,z*ze*(.09+.63*O)))for(let ne=0;ne<r.count;ne++){const[ie,ue,I,G]=k[ne],re=ie+.81*t*K,oe=se*(.73+.62*ue),pe=(G-.78)*se*3;m.set(jc(re)*oe,Oi(re)*oe,pe).applyQuaternion(s.quaternion).add(s.position),p.copy(m).addScaledVector(d,-se*(.63+3.8*I)*(.28+O)),p.x+=t*se*.33,C(r,ne,p,m,se*(.012+.063*G**3),ie)}if(D<0)continue;a.visible=!0,a.position.copy(u),$&&(d.set(-.15,.95,-.46).normalize(),a.position.y+=3.2),a.quaternion.setFromUnitVectors(Eu,d);const we=D/_,fe=1-Math.exp(-D*($?12:26)),N=F*($?1.07+2.53*fe:.94+1.65*fe);if(c.scale.set(N,N,N*($?.81:1.26)),s0(c,z*(1-Ve(.09,.49,we))),l(g,F*3.8,F*3.8,z*.58*(1-Ve(0,.37,we))),!!s0(f,z*(1-Ve(.29,1,we))))for(let ne=0;ne<f.count;ne++){const[ie,ue,I,G]=k[ne],re=F*(.25+(.32+ue*3.74)*(1-(1-we)**3));m.set(jc(ie),Oi(ie),1.62*I-.41).multiplyScalar(re),p.copy(m).multiplyScalar(.69+G*.29);const oe=174*D*D;m.y-=oe,p.y-=oe*.85,C(f,ne,p,m,F*(.012+.041*I)*S,ie)}}}}function mx(e){const t=gx(),o=Bu(e,-1,t),n=Bu(e,1,t);return(i,s,r,a)=>{o(i,s,r,a),n(i,s,r,a)}}const{sin:vo,cos:fs,abs:ql,PI:Ba}=Math,Q2=[[2.16,.17,.052],[.77,.23,1.8],oi,R2,[2.45,.32,.73],dt];function vx(e,t){const o=io(),n=Zt(t,.28);o.arc(Zt(t,.037),.001,.88,-.037);for(let s=0;s<84;s++){const r=s*At/84,a=(s+1)*At/84,c=s%7===0?.94:.89;o.face(s%7===0?Zt(t,.83):Zt(t,.17),Ie(c,r,.01),Ie(c,a,.01),Ie(c,a,-.29),Ie(c,r,-.29)),o.face(t,Ie(.91,r,-.29),Ie(.91,a,-.29),Ie(.85,a,-.29),Ie(.85,r,-.29)),s%3&&o.face(Zt(t,.4),Ie(.66,r),Ie(.72,r),Ie(.72,a),Ie(.66,a))}for(const[s,r,a]of[[.77,.02,t],[.81,.039,n],[.87,.012,rs],[.95,.035,t]])o.arc(a,s,r,0);for(let s=0;s<24;s++){const r=s*At/24;o.bevel([n,t,rs,t],Ie(.92,r,.075),Ie(.83,r),Ie(.92,r-.095),Ie(s%4?1.02:1.23,r),Ie(.92,r+.095)),s%4===0&&o.face(t,Ie(.71,r,.01),Ie(.78,r-.061,.01),Ie(.78,r+.061,.01))}function i(s,r,a){const c=Math.atan2(r[1]-s[1],r[0]-s[0])+Ba/2,f=l=>[l[0]+fs(c)*a,l[1]+vo(c)*a,.024];o.face(t,[...s,.024],[...r,.024],f(r),f(s))}if(e===0)for(let s=-2;s<=2;s++){const r=s*.16;o.strip(14,a=>{const c=-.54+ql(r)*.68+a*(1.13-ql(r)*1.7),f=r+.071*vo(9*a+s),l=vo(a*Ba)*(.112-ql(r)*.08);return[[f-l,c,.01],[f+l,c,.01]]},a=>a<.41?t:dt)}else if(e===1){o.jewel([rs,t,n],0,-.17,.01,.39,.41,.2);for(const s of[-1,1])o.strip(28,r=>{const a=s*(.16+.26*vo(r*2)),c=-.12+r*.67;return[[a,c,.03],[a-s*.17*(1-r),c,.03]]},t),i([0,-.26],[s*.3,-.07],.051)}else if(e===2)for(let s=0;s<3;s++)o.strip(36,r=>{const a=r*1.14-.57,c=(s-1)*.21+.106*vo(r*6.9+s*.39);return[[a,c,.01],[a,c+.087*vo(Ba*r),.01]]},s===1?rs:t);else if(e===3)for(const s of[-1,1])o.strip(14,r=>{const a=r*1.23-.65,c=.54*vo(Ba*r)-.24*fs(Ba*r);return[[c*.48,a,.016],[c*.48+s*.24*vo(r*Ba),a,.016]]},s===1?t:Zt(t,.61));else if(e===4)for(let s=-2;s<=2;s++){const r=.25*s,a=.52-ql(r)*1.2;o.bevel([t,rs,n,t],[r*.69,a*.41,.046],[0,-.49,0],[r*.69-.13,a*.49,0],[r,a,0],[r*.69+.13,a*.49,0])}else{for(let s=0;s<3;s++){const r=.21*s-.09,a=.53-.08*s;o.face(t,[-a,r,.01],[0,r+.2,.01],[a,r,.01]);for(const c of[-1,1])i([c*a*.58,r],[c*a*.58,r-.26],.056)}i([-.48,-.4],[.48,-.4],.065)}return o.build()}function xx(e){const t=io();for(let o=0;o<4;o++){const n=1.12+o*.101,i=o%2?e:Zt(dt,.64);for(let s=0;s<6;s++){const r=(s+.02)*At/6,a=r+.87;if(t.strip(18,c=>{const f=Hc(r,a,c),l=.27*vo(f*3+o);return[Ie(n,f,l),Ie(n+.021*vo(Ba*c)+.007,f,l)]},i),o%2===0&&t.bevel([dt,e,pa],Ie(n+.031,r,.12),Ie(n-.17,r),Ie(n,r-.087),Ie(n+.25,r),Ie(n,r+.087)),o===3){const c=r+.67;t.face(e,Ie(n,c),Ie(n+.46,c+.021),Ie(n+.053,c+.056))}}}return t.strip(116,o=>{const n=1.03+.23*fs(4*o*At),i=.46*vo(4*o*At);return[Ie(n,o*At,i),Ie(n+.022,o*At,i+.011)]},e),t.build()}function yx(e,t){const o=Q2[t],n=x2(e),i=n0(n,vx(t,o),{solid:!0}),s=n0(n,xx(o),{order:4}),r=n0(n,ni(o),{count:108,order:6}),a=cr(n,o),c=va(443+t),f=Array.from({length:r.count},()=>[c(),c()*At,c(),c()]),{pen:l,put:d}=S1(),u=Dt(),{at:m,y:p,z:g,final:v,dx:k,dy:C}=Nc[t];return(q,z,T,b)=>{const x=Ve(.47+.147*t,1.22+.124*t,q),P=Ve(1.87+t*.062,m-.106,q),w=v&&b!=null?b:q-m,h=1-Math.exp(-Math.max(0,w)*5.7),y=Xt(w,-.171,-.025,0,.06),A=Ve(1.96,2.4,q)*(1-Ve(-.31,-.116,w)),S=t*At/6+.43*q+.48*Ve(1.65,2.53,q),M=T?1:Ve(1.82+t*.041,2.36+t*.077,q);n.position.set(T?(41+23*t)*(1-P):0,p+(v?66*(1-Ve(4.04,m,q)):27*vo(t*2.32)*(1-P)),g-23*h),M<1&&n.position.lerp(u.set(27*fs(S),131+102*vo(S),138-98*fs(S)),1-M);const j=Ve(-.29,-.072,w);n.rotation.set(C*j*(T&&v?.22:.77),Hc(1.3,.84*(1-P),M)-k*j*.66,0,"YXZ");const $=Hc(35,21+10*P+(v?12:0),M)*(1-.16*y),V=x*(1-.77*A);if(s0(i,V*(1-Ve(0,.064,w))),i.scale.setScalar(($+28*h)*x),s0(s,V*(1-Ve(0,.126,w))),s.scale.setScalar(($+61*h)*x),s.rotation.z=(t%2?1:-1)*q*(1.42+P),i.rotation.z=(t%2?1:-1)*(1-x)*1.42,a(u.set(0,0,1),137,137,z*(.041*V*(1-h)+.14*y)),s0(r,z*.83*Xt(w,0,.033,.111,v?1.06:.42)))for(let D=0;D<f.length;D++){const[Q,_,F,B]=f[D],O=Q*31+h*(81*F+18);l.position.set(O*fs(_),O*vo(_)-h*h*35,h*(B-.79)*104),l.rotation.set(B*8+h*5,F*5+h*10,_),l.scale.set(.52+4*Q,.7+12*F,.5+3*Q),d(r,D)}}}function wx(){const e=io();e.arc(pa,2,31,0);for(const t of[29,32,37,42,133,137,146])e.arc(Zt(dt,.32),t,2,0),e.arc(dt,t+2,.61,0);for(let t=0;t<6;t++){const o=At*t/6,n=Q2[t];for(const i of[-1,1])e.strip(47,s=>{const r=32+104*s,a=o+i*(.48-.32*vo(s*Ba));return[Ie(r,a),Ie(r+2,a+.021)]},n);e.bevel([n,rs,pa,dt],Ie(20,o,2),Ie(0,o),Ie(17,o-.46),Ie(31,o),Ie(17,o+.46));for(let i=0;i<24;i++){const s=o+i*At/144;e.bevel([dt,n,pa],Ie(146,s,4),Ie(138,s),Ie(146,s-.017),Ie(i%4?151:167,s),Ie(146,s+.017))}}return e.build()}function bx(){const e=io();for(let t=0;t<6;t++)e.strip(124,o=>{const n=28+6*fs(o*At*3),i=t*At/6+o*At*1.33,s=fs(i)*n,r=vo(i)*n,a=270*(1-o);return[[s,r,a],[s+fs(i)*1.3,r+vo(i)*1.3,a]]},o=>Zt(Q2[Math.min(5,Math.floor(o*6))],.61));return e.build()}function kx(e){const t=Q2.map((l,d)=>yx(e,d)),o=n0(e,wx(),{order:2});o.name="六道 · 合轮";const n=n0(e,bx(),{order:4,glow:!0}),i=n0(e,ni([.86,.46,.91]),{count:624,order:3,glow:!0}),{pen:s,put:r}=S1(),a=mx(e);function c(l,d,u,m,p){if(t.forEach(v=>v(l,u,m,p)),a(l,u,m,p),s0(o,m?0:Xt(l,.58,1.52,1.91,2.41))){o.position.set(-27,131,130),o.rotation.set(0,1.3,.43*l+.48*Ve(1.65,2.53,l),"YXZ");const v=Ve(.58,1.68,l)*(1+.36*Ve(2.21,3,l));o.scale.setScalar(v)}const g=Ve(.76,2.87,l);if(s0(i,u*Xt(l,.62,1.75,2.28,3.72)*.48))for(let v=0;v<i.count;v++){const k=v*.34+l*2.71,C=(v*.381+l*.352)%1,q=47+23*fs(v*.93)+41*(1-g);s.position.set(vo(k)*q,55+fs(k)*q,284-279*C),s.scale.set(.67,1+11*g,.62),s.rotation.set(-1.21,v*.05,k),r(i,v)}s0(n,Xt(l,1.93,2.38,2.46,3.84)*u*.39),n.position.y=52,n.scale.set(g,g,1-Ve(2.46,3.94,l)),n.rotation.z=l*2.42}function f(l){const d=Ve(.5,1.86,l),u=Ve(1.76,2.48,l),m=Ve(2.54,3.64,l),p=Ve(3.31,3.88,l),g=Ve(3.79,4.23,l),v=Ve(4.18,4.42,l),k=.48*Ve(4.4,4.77,l)+.52*Ve(4.53,5.49,l),C=Ve(5.21,6.67,l),q=268-159*Math.min(1.67,Math.max(0,l-2.49)),z=Hc(138,q,u),T=128-72*u+16*p+46*g-75*v+38*k;return{eye:[316+18*d-158*u-30*m+105*g-31*v+609*k+74*C,79+37*d-45*u-38*p+59*g+26*v+224*k,z+71-49*u+65*m-111*g+281*k],look:[0,T,z+17*u+20*g-37*v],roll:-.083*u+.19*m-.21*g+.104*k,fov:5-9*u+7*m+6*g-7*v+14*k,pull:Ve(.63,1.49,l),side:1}}return{update:c,shot:f}}const{sin:ga,cos:Ji,abs:$c,PI:Vp}=Math,ca=[.73,.077,.024],Is=[.12,.012,.008],bc=[1.81,.37,.047],p1=[.005,.038,.068],h1=[.08,1.11,.86],Dp=[.55,1.15,.77];function Mx(e){const t=io(),[o,n,i,s]=e?[p1,[.032,.31,.26],Dp,oi]:[Is,[.73,.32,.12],[1.24,.65,.22],rs],r=(c,f)=>Zt(n,.23+Ji(f*At/24)**2*.42+c*.069);t.loft([[-1.2,.22,.24,0,.38],[-1.11,.4,.37,0,.33],[-.72,.72,.73,0,.12],[-.05,.92,.85],[.52,.96,.89],[.93,.84,.76],[1.18,.48,.43],[1.27,.03,.03]],24,r);for(const c of[-1,1]){const f=(l,d,u=1)=>[c*l,d,u];if(t.bevel([o,n,i,o],f(.83,.24,.62),f(.59,-.1,.69),f(1.02,-.6,.11),f(1.16,.74,-.06),f(.55,.76,.72)),t.bevel([n,i,n,o],f(.52,-.12,.868),f(.16,-.23,.86),f(.3,-.81,.83),f(.64,-.45,.67),f(.81,.04,.59),f(.32,-.083,.87)),t.face(o,f(.052,.036,.93),f(.27,-.1,.96),f(.68,.041,.8),f(.77,.265,.73),f(.37,.215,.93)),t.face(s,f(.123,.004,.957),f(.315,-.036,.998),f(.59,.116,.89),f(.37,.103,.957)),t.bevel([o,n,i,o],f(.45,.233,1.087),f(.034,.069,.985),f(.4,.122,1.03),f(.72,.244,.83),f(.96,.64,.55),f(.48,.401,.93)),t.face(e?h1:dt,f(.11,.109,1.015),f(.48,.238,1.101),f(.93,.56,.64),f(.45,.293,1.11)),t.bevel([o,n,i],f(.082,-.297,1.155),f(0,.19,1.027),f(.188,-.32,.962),f(.21,-.373,.943),f(0,-.42,1.067)),t.face(o,f(.033,-.371,1.116),f(.184,-.392,.977),f(.1,-.329,1.088)),e){for(let l=0;l<2;l++){const d=1-l*.44;t.loft([[.23,.32,.48,c*.71],[.65,.31,.43,c*.98,-.08],[.85,.27,.37,c*(1+.23*d),-.15],[1.37*d,.22,.27,c*(1+.57*d),-.17],[1.91*d,.16,.19,c*(.9+.63*d),-.27],[2.34*d,.01,.01,c*(.9+.44*d),-.69]],10,(u,m)=>Zt([n,i,o,n,h1][u],.7+.31*ga(m*2)))}for(let l=0;l<6;l++){const d=l*.062;t.strip(18,u=>{const m=.52+d+.46*u,p=.077+d*.7+u*.59,g=.956-.55*p*p-.89*(m-.49)**2;return[f(p,m,g),f(p+.024,m+.018,g)]},l%2===0?i:n)}for(let l=0;l<3;l++)t.bevel([i,o,n],f(.86,-.43,.69-l*.13),f(.58,-.31,.75),f(1.58,-.15+l*.37,.15-l*.23),f(1.01,-.62,.29),f(.39,-1.26,.61))}else{t.face(o,f(0,-.591,.985),f(.143,-.58,.985),f(.361,-.663,.834),f(.18,-.631,.961),f(0,-.639,.969)),t.face(i,f(0,-.669,.955),f(.251,-.671,.882),f(.15,-.705,.888),f(0,-.721,.912));for(let l=0;l<3;l++){const d=.7+l*.068;t.jewel([I0,dt],c*d,-.27-l*.043,.64-l*.063,.063,.39,.04),t.face(dt,f(d,-.03,.675-l*.057),f(d-.019,-.6,.627-l*.057),f(d,-1.27+l*.08,.58-l*.062)),t.jewel([dt,ca],c*d,-1.22+l*.08,.58-l*.062,.065,.15,.12)}}}const a=[s,n,o,i];return t.jewel(a,0,.53,.928,.18,.34,.17),t.jewel([s,s,i],0,.53,1.082,.058,.17,.06),t.build(!0)}function zx(){const e=io();e.loft([[.71,1.04,1.04],[.77,1.09,1.09],[.84,1.02,1.02],[1.07,.94,.94],[1.18,1.01,1.01],[1.27,.67,.67],[1.51,.54,.54],[1.65,.84,.84],[1.7,.045,.045]],24,(t,o)=>Zt([I0,dt,Is,dt,I0,ca,dt,I0][t],.7+.27*Ji(.56*o)));for(let t=0;t<17;t++){const o=(t-8)*.196,n=(i,s,r=o)=>[i*ga(r),s,i*Ji(r)];e.bevel([dt,I0,bc,dt],n(1.18,1.38),n(1.03,.75),n(1.07,1.05,o-.142),n(1.54,1.7+.47*$c(Ji(3*o))),n(1.07,1.05,o+.142)),e.bevel([Is,ca,dt],n(1.21,1.21),n(1.15,.99),n(1.18,1.22,o-.069),n(1.34,1.47),n(1.18,1.22,o+.069))}e.loft([[1.72,1.86,2.17],[1.78,1.89,2.19],[1.86,1.92,2.22],[1.92,1.91,2.21],[1.93,.03,.03]],4,t=>[I0,pa,dt,Is][t],Vp*.25);for(const t of[-1,1])for(let o=0;o<13;o++){const n=(o-6)*.209,i=$c(n)>.86?1.67:.6+.19*$c(n);e.face(dt,[n-.008,1.79,1.54*t],[n+.008,1.79,1.54*t],[n+.008,1.79-i,1.54*t],[n-.008,1.79-i,1.54*t]);for(let s=1;s<11;s++)e.jewel([s%2?ca:R2,dt],n,1.81-i*.1*s,1.54*t,.046,.058,.055*t)}return e.build(!0)}function Sx(){const e=io();e.loft([[-1.57,.17,.16,0,.7],[-1.43,.55,.42,0,.67],[-1.2,.59,.43,0,.68],[-1.12,.41,.39,0,.66]],14,(t,o)=>o%3===0?h1:p1);for(let t=0;t<28;t++){const o=(s,r,a)=>[r*.56*ga(s),-.915+r*.465*Ji(s),a],n=At*t/28,i=At/28;if(e.face([.003,.009,.017],o(0,0,1.011),o(n,1,1.086),o(n+i,1,1.086)),e.face(t%4?p1:h1,o(n,1,1.083),o(n+i,1,1.083),o(n+i,1.17,.87),o(n,1.17,.87)),t%2===0){const s=t===4||t===24;e.bevel([Dp,p1,h1],o(n,.91,1.161),o(n-i,1,1.06),o(n+i,1,1.06),s?[.396*Math.sign(ga(n)),-1.066,1.28]:o(n,.76,1.14))}}return e.build(!0)}function Ax(){const e=io(),t=[[-6,.18,.19],[-4.2,1.82,1.04],[-3.61,2.3,1.26],[-2.17,2.76,1.22],[-1.57,1.88,.94],[-1.33,.73,.61],[-.87,.54,.47]];e.loft(t,36,(o,n)=>Zt(o===4?I0:Is,.41+.47*$c(Ji(n*1.21))+.45*$c(ga(o*4))));for(const o of[-1,1]){for(let n=0;n<4;n++){const i=1.34+n*.28;e.strip(16,s=>{const r=(.11+.23*s)*(1-n*.1),a=c=>[o*(i*(1-s)-s*.34+c),-1.28-s*2.54-n*.28,1.09+.29*ga(Vp*s)+.061*o];return[a(-r),a(r)]},n%2?ca:dt)}for(let n=0;n<5;n++){const i=1.7+n*.24,s=-2.21-.27*n;e.bevel([bc,I0,dt,Is],[o*(i+.43),s+.11,1.22],[o*1.32,s+.31,.91],[o*i,s+.89,.12],[o*(i+1.37),s+1.52,.05],[o*(i+1.04),s-.21,.42],[o*i,s-.6,1.05]);const r=o*(i+.46),a=s+.15;e.jewel([I0,Is,ca],r,a,1.24,.38,.46,.14),e.jewel([dt,ca,I0],r,a,1.39,.21,.27,.13);for(let c=0;c<5;c++){const f=c*.14;e.jewel([dt,I0],r+o*(.34-f*.56),a+.14+f,1.3-.48*f,.047,.112,.05)}}}for(let o=0;o<4;o++){const n=-1.52-o*.25,i=1.02+.127*o,s=4-o;for(let r=-s;r<=s;r++)e.jewel([I0,Is,ca,bc],r*.216,n,i,.133,.213,.098),e.jewel([bc,dt,I0],r*.216,n+.04,i+.107,.028,.056,.017)}return e.jewel([bc,dt,I0],0,-2.99,1.49,.55,.72,.31),e.jewel([R2,dt,rs],0,-2.96,1.76,.27,.44,.18),e.build(!0)}function Tx(e){const t=io(),o=va(198);for(const n of[-1,1])for(let i=0;i<34;i++){const s=o(),r=o();t.strip(28,a=>{const c=.59+3*a*(.39+s)+ga(7*a+r*2)*.21,f=.13-r-.87*a,l=.69-.62*s+a*(r-.5)*3+ga(a*9+r*3)*a*.51,d=e?l+a*.86:l-a*2.2,u=.16*(1-a)*(.3+o());return[[n*c,d-u,f],[n*c,d+u,f]]},a=>Zt((e?[h1,p1,R2,p1]:[dt,Is,ca,Is])[i%4],1-.52*a))}return t.build(!0)}function Ip(e,t){const o=x2(e),n=x2(o),i=n0(n,Mx(t),{solid:!0,order:4}),s=n0(n,t?Sx():zx(),{solid:!0,order:5}),r=n0(n,Tx(t),{order:3}),a=t?null:n0(o,Ax(),{solid:!0,order:3}),c=[cr(n,t?oi:dt),cr(n,t?oi:dt)],f=Dt();function l(d,u,m,p){if(o.visible=u>.002,!!o.visible){s0(i,u),s0(s,u),s0(r,u*.89),a&&s0(a,u),r.rotation.z=.056*ga(d*4.6),r.scale.set(1+.21*m,1+.08*Ji(3.5*d),1),t&&(s.scale.set(1,.61+.39*m,1),s.position.y=-.18*(1-m));for(let g=0;g<2;g++)c[g](f.set((g-.5)*.66,.04,1.02),1.09,.33,u*(.16+m*.35)*p)}}return{body:o,head:n,update:l}}const{sin:as,cos:Gr,PI:qx}=Math,Za=[1.04,.12,.026],Ou=[2.3,.33,.044];function Cx(){const e=io();for(const[t,o,n]of[[1.38,.018,dt],[1.42,.1,I0],[1.58,.018,dt],[1.9,.039,Za],[2.1,.035,dt],[2.19,.05,Za]])e.arc(n,t,o,0);for(let t=0;t<60;t++){const o=t*At/60,n=t%3?1.78:2.09;e.bevel([I0,Za,dt],Ie(1.74,o,.08),Ie(1.49,o),Ie(1.7,o-.049),Ie(n,o),Ie(1.7,o+.049)),t%3===0&&e.bevel([Za,I0,dt],Ie(2.43,o,.06),Ie(2.09,o),Ie(2.34,o-.07),Ie(2.87,o),Ie(2.34,o+.07))}return e.build()}function jx(){const e=io(),t=va(751);for(let o=0;o<42;o++){const n=At*o/42,i=153+185*t(),s=(r,a,c=0)=>[r*as(n+c),a,r*Gr(n+c)];e.strip(38,r=>{const a=r*i,c=.16*as(r*19+o)+.041*t();return[s(a,4,c),s(a,4,c+.057*(1-r))]},dt);for(let r=0;r<5;r++){const a=66+i*.74*t(),c=9+t()*18,f=20+t()**2*135;e.bevel([pa,I0,Za,Zt(pa,.5)],s(a+38,f,.043),s(a-c,0),s(a,0,-.065),s(a+c,0),s(a,0,.055)),e.face(dt,s(a-c-1,0),s(a+38,f,.043),s(a-c-2,0,.019))}}return e.build(!0)}function $x(){const e=io();return e.loft([[0,.52,.52],[.32,.68,.68],[.61,.57,.57],[.84,.57,.57],[.87,.54,.54],[.91,.62,.62],[1,.48,.48]],20,(t,o)=>Zt([I0,Za,pa,dt,I0,Za][t],.66+.25*as(o*.72))),e.build()}function Px(e){const t=Ip(e,!1),o=n0(t.body,Cx(),{order:2,glow:!0}),n=n0(e,$x(),{count:1,solid:!0,order:3}),i=n0(e,Lp(Za,dt,I0),{order:5,solid:!0}),s=n0(e,jx(),{solid:!0,order:4});s.name="隔山崩 · 余劲";const r=n0(e,ni(Ou),{count:99,glow:!0,order:6}),a=n0(e,ni(dt),{count:528,order:6,glow:!0}),c=ux(e,95,Ou),f=cr(e,dt),{put:l,pen:d,line:u}=S1(),m=va(55),p=Array.from({length:a.count},()=>[m(),m()*At,m(),m()]),g=Dt(),v=Dt(),k=Dt(),C=Dt(),q=Dt();function z(b,x,P){const w=Ve(.59,2.29,b),h=Ve(1.94,3.74,b),y=Ve(3.86,4.71,b),A=Ve(4.56,5.39,b),S=Xt(b,.53,1.59,4.09,5.66);if(s0(s,Xt(b,4.6,4.97,5.84,6.77))){const j=.09+Ve(4.57,5.61,b);s.position.set(0,-64*Ve(5.71,6.78,b),-117*A),s.scale.set(j,Xt(b,4.79,5.43,5.6,6.88),j)}if(s0(r,P*Xt(b,.92,2.22,4.25,4.88)*.65))for(let j=0;j<r.count;j++){const $=j*2.4,V=(j*.171+b*.41)%1,D=Ve(3.38,4.3,b),Q=(151+52*as(j*5))*(1-.77*V)*(1-.83*D);d.position.set(-176+as($)*Q,-30+415*V,173+Gr($)*Q),d.position.lerp(k.set(17,108,212),D),d.scale.set(4+5*V,58+116*V,4+3*V),d.rotation.set(.14*Gr($),$,-.28*as($)-1.4*D),l(r,j)}t.body.position.set(-77,-32+170*w-27*y,177),t.body.scale.setScalar(46*w),t.body.rotation.y=1.26+.37*h+.27*y,t.head.rotation.set(.32-.36*h+.48*y,.2*h,.052*as(3.5*b)),t.update(b,S,h,P),o.position.set(0,.09,-1.19),o.rotation.z=.47*b,s0(o,S*(.3+.31*h)*P),t.body.updateMatrix(),g.set(-2.13,-1.98,.02).applyMatrix4(t.body.matrix);const M=29+11*h+21*y;if(i.position.set(-7+35*h,69+36*h,234-14*h),i.position.lerp(v.set(2,23,24),y),i.position.y+=22*as(qx*y)-44*A,i.position.z-=82*A,i.scale.setScalar(M*(.19+.81*w)),i.rotation.set(-.13-.27*h+1.16*y,1.74+.55*h+.92*y,-.65+.46*h+1.24*y,"YXZ"),s0(i,Xt(b,1.41,2.03,4.63,5.14)),v.set(0,0,-1.62*M).applyQuaternion(i.quaternion).add(i.position),s0(n,Xt(b,1.58,2.02,4.11,4.5))&&u(n,0,g,v,69,0),c(b,g,i.position,M,Xt(b,2.4,3.83,4.59,5.33)*P*.77),k.set(0,0,.75*M).applyQuaternion(i.quaternion).add(i.position),f(k,M*5,M*4,P*(.13*Xt(b,2.86,3.9,4.56,5.14)+.35*Xt(b,4.48,4.57,4.66,5.11))),s0(a,Xt(b,.8,1.96,5.21,6.71)*P*.57))for(let j=0;j<p.length;j++){const[$,V,D,Q]=p[j],_=($+b*.28)%1,F=Ve(1.59,3.98,b),B=(.71+Q)*100;C.set(-76+as(V)*B,(-.4+_)*251,166+Gr(V)*B),q.set(as(V+b*4)*M*(1.2+_),Gr(V+b*4)*M*(1.2+_),(D-.61)*M*2).add(i.position),d.position.copy(C).lerp(q,F);const O=Ve(4.41+$*.45,6.48,b);d.position.lerp(v.set(as(V)*324,251*Q-105,Gr(V)*282-109),O),d.scale.set(1.02,D*15+4,1.02),d.rotation.set(_*F,V,1.37*F+b*.49),l(a,j)}}function T(b){const x=Ve(1.13,3.56,b),P=Ve(3.75,4.81,b),w=Ve(4.65,5.69,b);return{eye:[231-26*x+18*P+167*w,67+102*x-61*P+146*w,247-119*x-73*P+142*w],look:[-73+39*x+35*P,91+37*x-89*P,167-142*P-76*w],fov:8+11*P,pull:Ve(.77,1.84,b),side:1}}return{update:z,shot:T}}const{sin:so,cos:Cn,PI:Lx}=Math,lr=[.066,2.16,1.22],d4=[.036,.23,.18];function Vx(){const e=io();for(let o=0;o<5;o++)e.strip(212,n=>{const i=n*At,s=1-.032*o+.026*so(i*11+o)+.011*Cn(i*27),r=Cn(3*i)*.062+.011*so(21*i);return[Ie(s,i,r),Ie(s+.007+.009*(1+Cn(19*i)),i,r-.026)]},o===0?oi:Zt(lr,.37));const t=va(17);for(let o=0;o<182;o++){const n=o*At/182;e.face(o%2?d4:lr,Ie(.98,n),Ie(.98,n+.01),Ie(1.006+t()*.16,n+.051,.038))}return e.build()}function Dx(){const e=io();for(let t=0;t<57;t++){const o=t*At/57;e.strip(42,n=>{const i=o+n*4+.36*so(n*11+t),s=.26+.31*n+.082*Cn(At*2*n+t),r=.012+.025*so(Lx*n);return[[s*Cn(i),n,s*so(i)],[(s+r)*Cn(i+.033),n,(s+r)*so(i+.033)]]},t%4?Zt(lr,.51):oi)}return e.build()}function Ix(){const e=io();for(let t=0;t<76;t++){const o=At*t/76,n=1.23+.39*Cn(t*7.42);e.strip(22,i=>{const s=o+.32*so(i*5.2+t*3)*i,r=(.39+i)*n,a=(1-i)*.128;return[Ie(r,s,i*.7),Ie(r,s+a,i*.7)]},i=>Zt(t%3?d4:lr,.87-i*.63))}return e.build()}function Rx(){const e=io();for(let t=0;t<6;t++)e.strip(51,o=>{const n=.31*Cn(t*.93+o*5.9)+so(11*o+t)*.09,i=.29*so(t*1.6+o*4.1),s=(1-o)*(.23+.064*t);return[[n-s,o,i],[n+s,o,i]]},o=>Zt(t%2?lr:d4,.88-o*.73));return e.build()}function Qx(e){const t=Ip(e,!0),o=n0(t.body,Ix(),{order:2});o.position.set(0,0,-1);const n=n0(e,Vx(),{count:10,glow:!0,order:7}),i=n0(e,ni(lr),{count:835,order:6,glow:!0}),s=n0(e,Rx(),{count:67,order:2});s.name="黄泉 · 逆流";const r=n0(e,Dx(),{count:1,order:6,glow:!0}),a=cr(e,oi),c=cr(e,lr),{put:f,pen:l,line:d}=S1(),u=va(499),m=Array.from({length:i.count},()=>[u(),u()*At,u(),u()]),p=Dt(),g=Dt(),v=Dt(),k=Dt();function C(z,T,b){const x=Ve(.49,2.17,z),P=Ve(1.88,3.46,z),w=Ve(3.47,4.21,z),h=Ve(5.15,6.93,z),y=Xt(z,1.31,2.68,4.99,5.54),A=Xt(z,.66,1.69,4.89,6.46);if(s0(s,Xt(z,.63,1.72,5.84,6.89)*.84))for(let S=0;S<s.count;S++){const M=S*2.4+.31*z,j=Ve(4.71+.008*S,6.36,z),$=222+46*so(S*3.9)+185*j,V=Ve(.68+S*.019,2.13+S*.017,z),D=Cn(M),Q=(127+77*Cn(S*2.4-z*2.6)+116*P)*(1-Ve(-.58,.52,D)*.95);l.position.set($*so(M),-19-61*h,$*D-80),l.scale.set(19+12*V,Q*V+91*j,19)+l.rotation.set(.06+j*.74,M+.46*P,-.31+.25*so(z*2+S),"YXZ"),f(s,S)}if(t.body.position.set(0,27+111*x+19*P-34*w+29*h,-82),t.body.scale.setScalar((21+41*x+6*y)*(1-.22*h)),t.body.rotation.y=-.37+.43*x+.12*P-.22*w,t.head.rotation.set(.19-.53*P+.55*w,.09*so(z*1.39),.052*so(2*z)),t.update(z,A,y,b),s0(o,A*.84),o.rotation.z=-.51*z,o.scale.setScalar(1+.14*so(z*3.9)+.28*w),t.body.updateMatrix(),t.head.updateMatrix(),v.set(0,-.91,1.25).applyMatrix4(t.head.matrix).applyMatrix4(t.body.matrix),a(v,127,128,b*(.12*y+.4*Xt(z,3.29,3.95,4.38,5.04))),c(k.set(0,10,0),367,72,b*Xt(z,4.74,4.9,5.06,5.82)),s0(r,Xt(z,3.78,4.44,4.98,5.5)*b*.67)){const S=Ve(3.78,4.9,z);g.copy(v).multiplyScalar(1-S),d(r,0,v,g,57+32*S,3.4*z)}if(s0(n,b*.89*Xt(z,2.44,3.01,5.42,6.99)))for(let S=0;S<n.count;S++){const M=S<3?2.46+.28*S:3.79+(S-3)*.173,j=Ve(M,M+1.11,z),$=Ve(M+1.07,M+2.84,z);if(S<3){const V=Xt(z,M,M+.58,M+.66,M+1.08);l.position.copy(v),l.position.z+=j*22,l.scale.setScalar(V*(45-31*j)),l.rotation.set(.32,0,S+.5*z)}else{const V=Ve(M,M+.36,z)*(35+71*j+413*$);l.position.copy(v).lerp(g.set(0,12+68*$,0),j),l.scale.set(V,V,V),l.rotation.set(-.42-.99*j-.15*$,0,z+S)}f(n,S)}if(s0(i,Xt(z,.5,1.41,5.96,7.36)*b*.52))for(let S=0;S<i.count;S++){const[M,j,$,V]=m[S],D=j+.78*z+1.66*P,Q=Xt(z,1.16+.66*$,3.22+.42*$,3.68+.31*M,5.08+.12*$),_=Ve(3.82+.59*M,5.89+.5*V,z),F=(.43+$)*127+_*97;p.set(so(D)*F,(M+z*.16)%1*273,Cn(D)*F-101),g.set(F*$*so(j),41*V+M*31-12,F*$*Cn(j)),l.position.lerpVectors(p,g,_),p.set((27+61*V)*Cn(D),(27+51*V)*so(D),M*29).add(v),l.position.lerp(p,Q*.93),l.scale.set(1+1.6*$,4+13*V,1+1.9*M),l.rotation.set(M,D*.12,.35*so(z*1.52)+D*Q),f(i,S)}}function q(z){const T=Ve(1.51,3.78,z),b=Ve(3.69,5.63,z),x=Ve(4.55,6.27,z);return{eye:[-99+151*T-47*b,69+87*T+91*b,302-103*T+147*b+115*x],look:[0,91+53*T-95*Ve(3.33,5.24,z),-71+79*b],fov:8+6*b,pull:Ve(.74,1.71,z),side:-1}}return{update:C,shot:q}}const Ku={cycle:kx,emperor:Px,roar:Qx};function _x(e){const t=new St;if(!Ku[e])throw new Error("未知武极招式 "+e);const{update:o,shot:n}=Ku[e](t),i=Dt(),s=Dt(),r=Dt(),a=Dt(),c=Dt(),f=new Qo;let l,d;function u(v){const k=Math.hypot(v.center.x-v.origin.x,v.center.z-v.origin.z);t.position.copy(v.center),d??(d=v.directed===!1);const C=d?e==="emperor"?1.21:e==="cycle"?.79:0:0;if(t.rotation.y=Math.atan2(-v.dir.x,-v.dir.z)-C,l??(l=e==="cycle"&&!d?De.clamp(k/324,.11,1):d?De.clamp(k/(e==="emperor"?570:472),.075,1.37):De.clamp(k/300,.55,1.37)),v.target)if(e==="cycle")t.rotation.order="YXZ",t.rotation.x=.24,t.position.y-=126*l*(1-Ve(3.81,4.4,v.t));else{const q=1-Ve(v.spec.life-.8,v.spec.life,v.t);t.position.y-=(e==="emperor"?208:176)*l*q,e==="roar"&&t.position.addScaledVector(v.axis,-182*l*q)}t.scale.setScalar(l),t.updateMatrix()}function m(v,k,C,q){const{t:z}=C,T=Xt(z,.02,.53,C.spec.life+1.25,C.spec.end-.21);if(!T)return 0;u(C);const{eye:b,look:x,fov:P,pull:w,side:h,roll:y=0}=n(z);C.stanceSide=-h,i.fromArray(b),s.fromArray(x);const A=1-Ve(.45,1.52,v.aspect);i.sub(s).multiplyScalar(1+A*(e==="cycle"?.55:.88)).add(s).applyMatrix4(t.matrix),s.applyMatrix4(t.matrix),i.y=Math.max(i.y,Math.min(i.y+42,C.origin.y+3)),a.copy(q),a.y+=1.11,r.copy(a).addScaledVector(C.axis,h*2.66).addScaledVector(C.dir,-.48-.84*A),r.y-=.15,k.position.copy(i),k.lookAt(s),f.copy(k.quaternion);const S=w*w,M=De.lerp(r.distanceTo(a),i.distanceTo(s),S);if(k.position.copy(r),k.lookAt(a),k.quaternion.slerp(f,Ve(0,.89,w)),s.lerp(a,1-S),i.set(0,0,M).applyQuaternion(k.quaternion).add(s),C.floorAt){const j=C.floorAt(i);j>i.y&&(i.y=j,k.position.copy(i),k.lookAt(s))}return y&&k.rotateZ(y*(1-.7*A)),v.position.lerp(i,T),v.quaternion.slerp(k.quaternion,T),(P+23*A)*T}function p(v,k,C,q){if(u(v),v.punch){const{y:z,z:T}=v.punch.hit;v.knuckle??(v.knuckle=Dt()),v.knuckle.set(0,z,T).applyMatrix4(t.matrix)}t.visible=v.t>0&&v.t<v.spec.end,t.visible&&(c.copy((C==null?void 0:C.position)??k).sub(t.position).applyAxisAngle(Yc.DEFAULT_UP,-t.rotation.y).divideScalar(t.scale.x),o(v.t,c,q?.34:1,d,v.impactAge))}function g(v,{y:k,z:C},q){return u(v),q.set(0,k,C).applyMatrix4(t.matrix)}return{root:t,update:p,frame:m,contact:g}}const Fx={brahma:[e1,"seal"],suns:[Dl,"meteor"],echo:[[...r3,...c3].sort((e,t)=>e.at-t.at),"rain"],tempest:[[...p8,...l3].sort((e,t)=>e.at-t.at),"rain"]},Hu=(e,t,o,n,i,s="rain",r=0)=>Array.from({length:e},(a,c)=>{const f=r+c*2*Math.PI/e;return[t+c*o,n*Math.cos(f),n*Math.sin(f),i,s]}),Uu=(e,t,o,n)=>Array.from({length:e},(i,s)=>[t+s*o,0,(s-e)*54,n+s*3,"nova",e]),Nu={peng:[[-4.35,0,55,129,"nova","origin"],...[-1,1].flatMap(e=>[[-3.05,e*135,80,84,"nova","origin"],[-1.65,e*280,110,105,"nova","origin"]]),...Uu(3,-.33,.11,69),[.21,0,197,143,"nova"]],dragon:[[-2.8,-54,-69,47,"rain"],...Uu(4,-.48,.12,39),[.22,0,98,61,"nova"]],echo:[[-.61,-114,11,59,"nova"],[-.39,0,80,62,"nova"],[-.18,115,16,53,"rain"],[.28,0,-76,74,"nova"]],waste:Hu(5,-1.39,.23,105,64,"seal"),devour:[...Hu(6,.13,.038,206,109,"nova"),[.67,0,0,289,"rain"]],tempest:Array.from({length:8},(e,t)=>{const o=(t+.5)/8,n=17+o*104;return[.01+.26*o,n*Math.cos(2.4*t),-n*Math.sin(2.4*t),69,"rain"]}),cycle:Nc.slice(0,5).map(({at:e,z:t,radius:o})=>[e,0,-t,o*3,"nova",5]),emperor:[[.22,0,81,49,"nova"],[.5,0,153,91,"nova"]],roar:[[.33,0,0,114,"rain"],[.72,0,0,145,"nova"]]};function Wx(e,t){var i,s,r,a;const o=Fx[e.id];if(o){const[c,f]=o;Il(c,e.previous,e.t,l=>{var u;const d=e.center.clone();(u=e.view)!=null&&u.projectile?e.view.projectile(e,l,d):d.addScaledVector(e.axis,l.x).addScaledVector(e.dir,-l.z),t(d,l.r,f,l.at,c.length>12)})}if(!Nu[e.id])return;const n=e.id==="cycle"?0:e.spec.life;for(const[c,[f,l,d,u,m,p]]of Nu[e.id].entries()){if(!Jr(e,n+f))continue;const g=(e.center.x-e.origin.x)*e.dir.x+(e.center.z-e.origin.z)*e.dir.z,v=typeof p=="number"?Math.max(0,Math.min(1,g/(54*(p+1)))):1,k=(p==="origin"?e.origin:e.center).clone().addScaledVector(e.axis,l).addScaledVector(e.dir,d*v);e.id==="cycle"&&((s=(i=e.view)==null?void 0:i.contact)==null||s.call(i,e,Nc[c],k)),e.spec.page==="realm"&&((a=(r=e.view)==null?void 0:r.projectile)==null||a.call(r,e,{x:l,z:-d},k)),t(k,u*Math.max(.62,Math.sqrt(v)),m,n+f)}}function Zu(e){return(e==null?void 0:e.id)==="devour"&&e.t>=1.55&&e.t<6.65}function Ex(e,t,o){return e.id==="waste"&&(t=Math.min(100,t+16),o=100),{hp:t,qi:o}}const Rp={peng:[.72,.87,1.13],brahma:[1.6,.84,.39],dragon:[.27,.68,1.12],suns:[2.16,.66,.25],echo:[.77,.65,1.13],waste:[1.68,.86,.24],devour:[.6,.31,.95],tempest:[.36,.75,.86],cycle:[.93,.46,1.26],emperor:[1.9,.64,.32],roar:[.37,.97,.7]},A1=`
uniform float age, wet, dim, split, folds, spin, size, budget;
uniform vec3 dye;
varying vec4 uvSeed;
varying float light;
float hash(float a) { return fract(sin(mod(a,317.)*274.137)*4317.931); }
float hash2(vec2 p) { vec3 q=fract(p.xyx*vec3(.103,.1031,.107));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z); }
float valueNoise(vec2 uv){
  vec2 f=fract(uv),p=floor(uv);f=f*f*(3.-2.*f);
  return mix(mix(hash2(p),hash2(p+vec2(1,0)),f.x),mix(hash2(p+vec2(0,1)),hash2(p+1.),f.x),f.y);
}
`,Bx=A1+`
void main() {
  float id=float(gl_InstanceID);
  float layer=step(61.5,id);
  float seed=hash(id+1.53);
  float jitter=hash(id+13.);
  float blade=hash(id+32.31);
  float q=uv.y, side=uv.x*2.-1.;
  float rise=1.-pow(max(.0,1.-q),1.34);
  float t=max(0., age-.038*layer-.128*seed);
  float life=1.65+.61*jitter;
  float p=clamp(t/life,0.,1.);
  float h=(4.*p*(1.-p));
  float az=2.399963*id+spin*(p*.87+rise*.2);
  float lobes=pow(.5+.5*cos(az*folds),3.);
  float height=(.27+.93*jitter*jitter+.28*lobes)*(.55+.45*wet);
  float range=.1+(.32+1.54*blade+.4*layer)*sqrt(p+.0001);
  float arc=range*(.35+.85*rise)+.34*(1.-rise)*p;
  float spread=(.078+.121*blade)*(1.-.66*rise)*(.14+.86*h);
  float ripple=sin(11.*q+id+8.*p)*.038+sin(31.*q-id+5.*p)*.018;
  float a=az+side*spread+ripple;
  vec3 pos=vec3(cos(a)*arc,height*h*rise,sin(a)*arc);
  if(split>.5){
    pos.x=sign(cos(az))*(arc*.73+ripple+side*.048);
    pos.z=sin(az)*(.96+.24*p)+side*spread;
    pos.z*=smoothstep(-.035,.26,t);
    pos.y*=.87+.24*cos(az);
  }
  pos.y+=.015+height*h*(ripple+.085*side*side*rise);
  pos*=size;
  vec4 view=modelViewMatrix*vec4(pos,1.);
  float cover=smoothstep(.1,.36,-view.z/size);
  float show=step(id,budget)*smoothstep(.0,.056,t)*(1.-smoothstep(.38,.92,p));
  uvSeed=vec4(side,q,id,cover*show);
  light=.32+.38*jitter+.26*lobes+.28*wet;
  gl_Position=projectionMatrix*view;
}
`,Ox=A1+`
void main(){
  if(uvSeed.w<.001) discard;
  vec2 uv=uvSeed.xy;
  vec2 p=vec2(uv.x*3.+uvSeed.z*23.7,uv.y*7.+age*2.2);
  float chop=.49*valueNoise(p)+.31*valueNoise(p*2.9)+.2*valueNoise(p*9.9);
  float spray=valueNoise(p*vec2(8.,2.));
  float edge=1.-smoothstep(.54,1.,abs(uv.x));
  float keep=chop+.22*spray+.13*edge-.41*pow(uv.y,5.);
  float foam=smoothstep(.6,.88,keep+.17*uv.y);
  float alpha=edge*uvSeed.w*(.072+.69*smoothstep(.47,.83,keep))*(1.-smoothstep(.79,1.,uv.y));
  vec3 sea=mix(vec3(.007,.134,.17),vec3(.77,1.25,1.44),.72*foam+.15*uv.y);
  vec3 land=mix(vec3(.19,.082,.037),vec3(.98,.67,.37),.43*foam+.51*uv.y);
  vec3 tint=mix(land,sea,wet)*light;
  tint+=dye*(1.-smoothstep(.05,.68,age))*(.12+.52*spray);
  gl_FragColor=vec4(tint,alpha*dim);
}
`,Kx=A1+`
void main() {
  float id=float(gl_InstanceID);
  float t=age-.105*id;
  float expand=1.-exp(-max(0.,t)*2.28);
  vec3 pos=vec3(position.x,.0,position.y)*(1.+expand*3.4)*size;
  pos.y=size*(.06+.13*expand+.024*id);
  vec4 view=modelViewMatrix*vec4(pos,1.);
  uvSeed=vec4(position.xy,id,smoothstep(.08,.31,-view.z/size));
  light=step(0.,t)*(1.-smoothstep(.18,1.14,t));
  gl_Position=projectionMatrix*view;
}
`,Hx=A1+`
void main(){
  vec2 p=uvSeed.xy;
  float dist=length(p);
  float a=atan(p.y,p.x);
  float ring=abs(dist-.41-.007*cos(folds*a+age*9.));
  float rays=pow(max(.0001,.5+.5*cos(a*folds*4.)),13.);
  float gate=light*uvSeed.w*(1.-smoothstep(.42,.5,dist));
  float glow=(exp(-ring*280.)+.22*exp(-ring*58.))*(.61+.39*rays)+(.37+.74*rays)*exp(-dist*8.);
  gl_FragColor=vec4(mix(vec3(.63,1.1,1.3),dye,.72)*1.7,gate*dim*glow);
}
`,Ux=A1+`
void main(){
  float id=float(gl_InstanceID);
  float az=id*2.39996, a=hash(id*.92), b=hash(id*1.13+8.), c=hash(id*2.31);
  float p=clamp((age-.19*a)/(1.32+b*.97),0.,1.);
  az+=p*spin;
  float range=(.05+1.53*p)*(.48+c);
  vec3 point=vec3(cos(az)*range,4.*p*(1.-p)*(.21+1.17*a*a)*(.75+.25*wet),sin(az)*range);
  if(split>.5) point.x=sign(cos(az))*(.06+range)*.68;
  vec4 view=modelViewMatrix*vec4(point*size,1.);
  float cover=smoothstep(.12,.31,-view.z/size);
  float cloud=step(.86,c);
  float alpha=smoothstep(0.,.08,p)*(1.-smoothstep(.51,.94,p))*step(id,budget*26.);
  view.xy+=position.xy*size*(.004+.009*b+.153*cloud)*vec2(1.,1.5-.55*cloud);
  uvSeed=vec4(position.xy,cloud,alpha*cover);
  light=.76+.73*c;
  gl_Position=projectionMatrix*view;
}
`,Nx=A1+`
void main(){
  float alpha=uvSeed.w*exp(-dot(uvSeed.xy,uvSeed.xy)*13.)*mix(.94,.113,uvSeed.z);
  gl_FragColor=vec4(light*mix(vec3(.61,.39,.21),vec3(.73,1.16,1.28),wet),dim*alpha);
}
`;function Zx(e,t){const{id:o,spec:n}=t,i={age:{value:-1},wet:{value:t.water||t.target?1:0},dim:{value:1},size:{value:n.r},dye:{value:new Ce(...Rp[o])},split:{value:n.contact==="great"?1:0},folds:{value:{suns:9,brahma:6,roar:3,cycle:6}[o]??5},spin:{value:{devour:2.5,dragon:1.37}[o]??.18},budget:{value:101}},s=new St,[r,a,c,f]={peng:[1.24,1.3,1.16,.9],dragon:[.9,1.35,1.52,.83],brahma:[1.14,.78,1.14,.72],suns:[1.29,.56,1.29,.61],echo:[1.34,.72,1.1,.58],waste:[1.25,.51,1.25,.54],devour:[1.26,.67,1.26,.38],tempest:[1.26,.81,1.26,.55],cycle:[1.4,.74,.85,.53],emperor:[1.56,.57,.72,.57],roar:[1.38,.61,1.38,.48]}[o];s.scale.set(r,a,c),t.battle&&s.scale.multiplyScalar(o==="devour"?.23:.43),e.add(s);function l(d,u,m,p,g,v){const k=new On().copy(new Kt(1,1,d,u));k.instanceCount=m;const C=new st({uniforms:i,vertexShader:p,fragmentShader:g,transparent:!0,side:Je,depthWrite:!1,forceSinglePass:!0,blending:v?Gc:Q5}),q=new wt(k,C);q.frustumCulled=!1,q.renderOrder=v?51:50,s.add(q)}return l(3,19,102,Bx,Ox,!1),l(1,1,2600,Ux,Nx,!1),l(1,1,o==="roar"?4:2,Kx,Hx,!0),()=>{const d=t.t-n.life;s.visible=d>=0&&d<2.36&&(t.target||t.material!=="air"),s.visible&&(s.rotation.y=Math.atan2(-t.dir.x,-t.dir.z),i.wet.value=t.water||t.target?1:0,s.position.copy(t.center),t.target&&(s.position.y=0),i.age.value=d,i.dim.value=(t.reduced?.58:1)*(t.battle?.54:1)*f,i.budget.value=!t.quality||t.reduced?61:101)}}const Yx={avatar:Uv,realm:fx,martial:_x};function Yu(e){const t=new Set;e.traverse(o=>{if(o.isInstancedMesh&&t.add(o),o.geometry&&t.add(o.geometry),!!o.material){for(const n of[o.material].flat())if(!t.has(n)){t.add(n);for(const i of Object.values(n))i!=null&&i.isTexture&&t.add(i);for(const{value:i}of Object.values(n.uniforms||{}))i!=null&&i.isTexture&&t.add(i)}}});for(const o of t)o.dispose()}function Gx(e,t){const o=Yx[t.spec.page](t.id),n=new St,i=Zx(n,t);return e.add(o.root,n),{contact:o.contact,projectile:o.projectile,frame:(s,r,a)=>o.frame(s,r,t,a),update(){o.update(t,t.hero,t.camera,t.reduced),i()},clear(){e.remove(o.root,n),Yu(n),o.dispose?o.dispose():Yu(o.root)}}}const{sin:Or,cos:Kf,hypot:Xx,max:Hf,min:Uf}=Math,dc=e=>De.smoothstep(e,0,1),Gu=(...e)=>new Ce(...e);function Jx({scene:e,island:t,damage:o}){let n,i,s;const r=new Set,a=new Map,c=[],f=Gu(),l=Gu(),d=new Qo,u=new M1,m=new q0,p=new q0,g=new q0,v=new q0().makeScale(1e-4,1e-4,1e-4).setPosition(0,-1e4,0);function k(){if(i){e.remove(i);for(const h of r)h.dispose();r.clear(),a.clear(),c.length=0,i=null}}function C(){k(),n=null}function q(h,y,A,S=!1){S&&r.add(h.geometry);let M=a.get(h.geometry);M||(M={source:h,rows:[]},a.set(h.geometry,M));const j=y.clone();j.elements[12]-=this.origin.x,j.elements[13]-=this.origin.y,j.elements[14]-=this.origin.z;const $={batch:M,slot:M.rows.length,transform:j,tint:A==null?void 0:A.clone(),seed:s()};this.rows.push($),M.rows.push($)}function z(h,y,A,S,M){const j=h.geometry,$=new _t;for(const[V,D]of Object.entries(j.attributes)){const Q=D.array.slice(y*D.itemSize,A*D.itemSize);$.setAttribute(V,new _s(Q,D.itemSize,D.normalized))}$.setIndex(new _s(j.index.array.slice(S,M).map(V=>V-y),1)),r.add($),this.bind({geometry:$,material:h.material},h.matrixWorld)}function T(h,y,A=0){const S=y.clone().sub(n.center),M=Xx(S.x,S.z),j=s(),$=1.65+.0025*M+j*1.16,V=Uf(6.66,$+2.59+s()*1.27),D={origin:y.clone(),offset:S,kind:h,seed:j,start:$,end:V,extent:A,rows:[],bind:q,cut:z};return n.harvest[h]++,c.push(D),D}function b(){const h=new Z3(1,0),y=h.attributes.position;for(let M=0;M<y.count;M++){const j=y.getX(M),$=y.getY(M),V=y.getZ(M),D=1+.27*Or(6*j+4*$-8*V);y.setXYZ(M,j*D,$*D,V*D)}h.computeVertexNormals();const A={geometry:h,material:new jn};r.add(h),r.add(A.material);const S=new ao;for(let M=0;M<(n.quality?780:440);M++){const j=M*2.39996,$=425*Math.sqrt(s()),V=n.center.x+Kf(j)*$,D=n.center.z+Or(j)*$,Q=t.height(V,D);if(Q<-.2||Math.abs(Q-n.center.y)>390)continue;const _=1.6+s()**4*14;f.set(V,Q-_*.54,D),u.set(s(),j,.5*s()),l.set(_,_*(.44+s()*.83),_*(.56+s()*.86)),p.compose(f,d.setFromEuler(u),l),S.setHex(Q<7?13605219:s()<.5?6771270:7563625).multiplyScalar(.62+s()*.97);const F=T("rocks",f);F.excavated=!0,F.bind(A,p,S);for(let B=0;B<4;B++)m.copy(p).scale(l.setScalar(.025+s()*.165)),m.setPosition(V+_*(s()-.5),f.y,D+_*(s()-.5)),F.bind(A,m,S)}}function x(h){n=h;let y=164391;s=()=>((y=Math.imul(y,1664525)+1013904223)>>>0)/4294967296,h.harvest={trees:0,rocks:0,buildings:0,active:0},i=new St,i.name="吞噬祖符 · 拔木卷楼",e.add(i),o.harvest(h.center,408,T,h.aerial),h.aerial||b();for(const A of a.values()){const{geometry:S,material:M}=A.source,j=new jo(S,M,A.rows.length);j.frustumCulled=!1,j.instanceMatrix.setUsage(Bn);for(const $ of A.rows)$.tint&&j.setColorAt($.slot,$.tint);i.add(j),r.add(j),A.mesh=j}}function P(h,y,A){const{offset:S,origin:M,seed:j,start:$,end:V,kind:D}=h,Q=Uf(1,Hf(0,(A-$)/(V-$)));if(Q===1){if(!h.gone)for(const ne of h.rows)ne.batch.mesh.setMatrixAt(ne.slot,v);h.gone=!0;return}Q>0&&n.harvest.active++;const _=Q*Q,F=_*(1.9+j*1.4)+.44*Q,B=Kf(F),O=Or(F),K=1-dc((Q-.66)/.34),Z=(1-_)*(1+.22*Or(Q*4)),te=.46*dc(Q)+.54*_,ye=Or(Math.PI*Q),le=D==="buildings"?.51:1.18,ze=1+dc((Q-.08)/.28)*(Uf(1,49/Hf(1,h.extent))-1),we=h.excavated?dc(Q/.16):1,fe=(1+le*ye)*ze*we;f.set(n.center.x+(S.x*B-S.z*O)*Z,M.y+(y.y-M.y)*te+ye*(25+j*103),n.center.z+(S.z*B+S.x*O)*Z);const N=dc((Q-.31)/.45);u.set((j-.5)*5*_,-F,(j-.5)*2*Q),p.compose(f,d.setFromEuler(u),l.setScalar(Hf(1e-4,K*fe)));for(const ne of h.rows){if(N>0&&h.rows.length>1){const ie=(ne.seed-.5)*N;g.makeRotationFromEuler(u.set(ie*1.7,ie*2,ie*5)),g.setPosition(19*ie*Or(57*ne.seed),ie*32,21*ie*Kf(50*ne.seed)),m.multiplyMatrices(p,g).multiply(ne.transform)}else m.multiplyMatrices(p,ne.transform);ne.batch.mesh.setMatrixAt(ne.slot,m)}}function w(h,y){if(!(h.battle||h.material==="air"||h.t<1.6)){if(n!==h&&(C(),x(h)),h.harvest.active=0,h.t>=6.66)return k();for(const A of c)P(A,y,h.t);for(const A of a.values())A.mesh.instanceMatrix.needsUpdate=!0}}return{update:w,clear:C}}const u4=`
  varying vec2 sight;
  void locateSight(){
    float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
    sight=gl_Position.xy*max(vec2(1.),vec2(aspect,1./aspect))/max(.001,gl_Position.w);
  }`,p4=`
  uniform float veil;
  varying vec2 sight;
  float opacity(float alpha){
    return mix(1.,alpha*smoothstep(.065,.205,length(sight)),veil);
  }`,ey={transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0,blending:P2,blendSrc:$2,blendDst:ei,blendSrcAlpha:j2,blendDstAlpha:ei};function ty(e){const t=[],o=[],n=[],i=[.026,.88,.48],s=[.003,.107,.077],r=[.002,.033,.035],a=[1.9,.94,.16],c=[.52,.161,.016],f=[.078,1.44,1.05],l=[3.8,2.7,.83],d=[.01,.31,.18];function u(C,q,z,T,b){const x=t.length/3;t.push(...q,...z,...T,...b),o.push(...C,...C,...C,...C),n.push(x,x+1,x+2,x,x+2,x+3)}const m=[[-.27,.034],[-.175,.029],[-.14,.032],[.33,.026],[.427,.018],[.5,2e-4]],p=[[0,.38],[.085,.365],[.24,.32],[.3,.31],[.72,.19],[.85,.145],[1,0]];for(const C of[-1,1])for(const q of[-1,1]){let T=function(b,x){const[P,w]=m[b],[h,y]=p[x];return[C*w*h,q*w*y,P]};const z=[f,r,a,C*q>0?s:d,i,l];for(let b=1;b<m.length;b++)for(let x=1;x<p.length;x++)u(z[x-1],T(b-1,x-1),T(b,x-1),T(b,x),T(b-1,x))}function g(C,q){for(let z=0;z<q;z++){let T=function(b,x){const P=(z+x)*2*Math.PI/q,[w,h]=C[b];return[h*Math.cos(P),h*Math.sin(P),w]};for(let b=1;b<C.length;b++)u(C[b][2],T(b-1,0),T(b-1,1),T(b,1),T(b,0))}}g([[-.5,.001],[-.497,.028,c],[-.49,.032,l],[-.466,.023,s],[-.46,.018,a],[-.314,.016,d],[-.3,.021,c],[-.292,.023,l],[-.27,.02,s]],12);for(const C of[-.428,-.39,-.352])g([[C-.004,.016],[C,.02,a],[C+.006,.017,i]],12);g([[-.287,.014],[-.282,.044,s],[-.279,.066,i],[-.274,.069,a],[-.27,.068,r],[-.266,.069,l],[-.262,.061,d],[-.261,.05,s],[-.256,.045,a],[-.228,.02,s],[-.225,.01,f]],24);const v=new _t;v.setAttribute("position",new Oe(t,3)),v.setAttribute("color",new Oe(o,3)),v.setIndex(n),v.computeVertexNormals();const k=new jo(v,new st({vertexColors:!0,side:Je,forceSinglePass:!0,uniforms:e,vertexShader:`
      ${u4}
      varying vec3 dye, p, eye, n;
      varying float phase;
      void main(){
        dye=color; p=position;
        phase=float(gl_InstanceID)*2.39996;
        vec4 q=modelViewMatrix*instanceMatrix*vec4(p,1.);
        eye=-q.xyz;
        n=normalMatrix*(mat3(instanceMatrix)*normal);
        gl_Position=projectionMatrix*q;
        locateSight();
      }`,fragmentShader:`
      ${p4}
      uniform float time, flux, strength;
      varying vec3 dye, p, eye, n;
      varying float phase;
      void main(){
        vec3 N=normalize(n), V=normalize(eye);
        vec3 H=normalize(V+vec3(.38,.69,.61));
        float fresnel=pow(1.-clamp(abs(dot(N,V)),0.,1.),3.);
        float spec=pow(abs(dot(N,H)),20.);
        float shine=pow(max(0.,cos(6.*p.z-4.*time+phase)),19.);
        float joint=1.-smoothstep(.01,.075,abs(fract(p.z*9.+abs(p.x)*11.)-.5));
        float vein=sin(p.z*32.+18.*time+phase+sin(p.z*51.))*p.x;
        float filigree=(1.-smoothstep(.0003,.0019,abs(abs(p.x)-.014+vein*.07)))*step(-.224,p.z);
        vec3 c=dye*(.77+.38*fresnel+.31*abs(N.y)+.55*shine+.27*flux);
        c+=vec3(.048,.54,.33)*(joint*.6+.14)*step(-.22,p.z);
        c+=vec3(1.6,1.16,.46)*(filigree+.51*spec+.19*shine)*strength;
        c+=vec3(.15,.84,.54)*(.51*fresnel+.31*flux)*strength;
        gl_FragColor=vec4(c,opacity(.14));
      }`}),72);return k.name="大庚 · 七十二青竹蜂云剑",k.renderOrder=5,k.instanceMatrix.setUsage(Bn),k.frustumCulled=!1,k}function oy(e,t,o){const n={...t,angle:{value:0},level:{value:0},beat:{value:0}},i=new st({transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,side:Je,uniforms:n,vertexShader:`
      ${u4}
      varying vec2 uv0;
      void main(){
        uv0=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        locateSight();
      }`,fragmentShader:`
      ${p4}
      varying vec2 uv0;
      uniform float angle,time,level,beat,strength;
      const float tau=6.2831853, layer=${o}.;
      const vec3 gold=vec3(3.16,1.57,.22), jade=vec3(.042,1.31,.72);
      float stroke(float d,float px,float w){return 1.-smoothstep(w-px,w+px,abs(d));}
      float zig(float u){return abs(fract(u)-.5)*4.-1.;}
      vec3 lightning(float r,float a,float divisions,float px){
        // The middle wheel runs backwards. Each pulse chases the next
        // tip, leaving a tapering pair of filaments in the moving frame.
        float rotation=layer==1. ? -1. : 1.;
        float turns=a*rotation/tau;
        float blade=turns*divisions*.5;
        float t=time*strength;
        float lag=fract(t*.46+layer*.23-turns*(2.+layer));
        float trail=smoothstep(0.,.06,lag)*(1.-smoothstep(.11,.64,lag));
        float head=1.-smoothstep(.0,.14,abs(lag-.14));
        float gap=abs(fract(blade+.5)-.5);
        float along=gap*2.*tau/divisions;
        // Pin the arcs at the tips, allowing fine ripples between them.
        float kink=.018*zig(2.*blade+2.*t)+.009*zig(5.*blade-t)+.004*zig(11.*blade+3.*t);
        float h=r-.913;
        float bolt=h-gap*(.062+2.*kink);
        float fork=h+gap*(.14+3.*kink);
        float core=stroke(bolt,px,.0026)+.52*stroke(fork,px,.0017);
        float heat=exp(-65.*abs(bolt))+.47*exp(-78.*abs(fork));
        float flare=exp(-103.*length(vec2(h,along)))+
                    exp(-22.*abs(h)-210.*along)+.65*exp(-180.*abs(h)-34.*along);
        vec3 spark=vec3(4.8,3.6,1.68)*(flare*head+.39*core*trail);
        vec3 silk=gold*(core+.32*heat)*trail;
        return (silk+spark)*(.48+.26*layer+.4*beat)*strength*strength;
      }
      void main(){
        float r=length(uv0), a=atan(uv0.y,uv0.x)-angle;
        float px=clamp(fwidth(r)*.54,.0003,.026);
        float divisions=24.+layer*24.;
        float u=a*divisions/tau;
        float x=abs(fract(u+.5)-.5);
        float ax=clamp(px*divisions/(tau*max(.1,r)),.003,.4);
        float tube=stroke(r-.568,px,.092);
        float band=stroke(r-.718,px,.035);
        float ring=stroke(r-.474,px,.008)+stroke(r-.65,px,.005)+stroke(r-.757,px,.004);
        float ivory=stroke(r-.494,px,.006)+stroke(r-.622,px,.008)+stroke(r-.693,px,.006);
        float rays=stroke(x,ax,.027)*smoothstep(.49,.52,r)*(1.-smoothstep(.78,.99,r));
        float steps=stroke(x,ax,.27)*stroke(r-.566,px,.046);
        float ticks=stroke(x,ax,.044)*stroke(r-.729,px,.029);
        float petals=stroke(abs(r-.57)+x*.18-.046,px,.007);
        float rim=stroke(r-.817,px,.0026)*step(.12,x);
        float spin=.5+.5*sin(a*6.+time*2.3);
        float fire=exp(-115.*abs(r-.48))+.6*exp(-83.*abs(r-.65));
        float halo=exp(-14.*abs(r-.582));
        float goldLevel=ticks+rays+ring+petals+.26*fire;
        float jadeLevel=.87*ivory+rim+.33*steps+.29*band+.54*fire;
        if(layer<.5){
          float f=sin(a*4.+r*1.34);
          goldLevel+=stroke(f,px*8.,.056)*smoothstep(.12,.43,r)*step(r,.476)
             +stroke(r-.34,px,.007)*step(.22,x);
          jadeLevel+=.47*exp(-26.*abs(r-.34));
        }
        // Give the jade blades a translucent ink ground against bright clouds.
        // The filaments outside the ring emit light without masking the sky.
        float mantle=smoothstep(.4,.52,r)*(1.-smoothstep(.73,.93,r));
        float cover=(.68*mantle+.19*tube+.1*band)*level;
        vec3 base=vec3(.002,.027,.043)+jade*halo*.038;
        vec3 emission=(gold*goldLevel*.26+jade*jadeLevel*.19)*(.72+spin*.37+beat*.58)*strength;
        if(r>.77) emission+=lightning(r,a,divisions,px)*smoothstep(.77,.82,r)*(1.-smoothstep(.98,1.,r));
        if(cover+emission.g*level<.004) discard;
        gl_FragColor=vec4(base*cover+emission*level,cover)*opacity(.18);
      }`}),s=new wt(new K8(o===0?.105:.39,1,160),i);return s.name="大庚 · 鎏金剑轮 "+(o+1),s.renderOrder=4-o,e.add(s),s}function ny(e,t){const o=new On,n=new Kt(1,1,1,36);o.index=n.index,o.setAttribute("position",n.attributes.position),o.setAttribute("uv",n.attributes.uv);const i=792,s=new H8(new Float32Array(i*13),13);s.setUsage(Bn);for(const[c,f]of[["head",0],["tail",3],["control",6],["tint",9]])o.setAttribute(c,new f3(s,f===9?4:3,f));const r=new wt(o,new st({...ey,uniforms:t,vertexShader:`
      ${u4}
      uniform float time;
      attribute vec3 head,tail,control;
      attribute vec4 tint;
      varying vec4 ink;
      varying vec2 st;
      float hash(float a){return fract(sin(a*181.98)*11583.3)-.5;}
      void main(){
        float u=uv.y,s=uv.x*2.-1.;
        vec3 path=mix(mix(head,control,u),mix(control,tail,u),u);
        vec3 axis=mix(control-head,tail-control,u);
        vec4 p=modelViewMatrix*vec4(path,1.);
        vec3 dir=mat3(modelViewMatrix)*axis;
        vec3 normal=cross(dir,p.xyz);
        normal*=inversesqrt(max(dot(normal,normal),1.e-10));
        float width=tint.x;
        float id=float(gl_InstanceID), k=tint.w;
        float bulb=sin(u*3.1415926);
        if(k>1.5){
          float seed=id*8.7+floor(time*21.);
          float cell=u*8.;
          float noise=hash(u*169.+seed)*.29+mix(hash(floor(cell)+seed),hash(ceil(cell)+seed),fract(cell));
          p.xyz+=normal*noise*length(head-tail)*.12*bulb;
        }
        if(k>2.5){
          // Smaller forks detach from the main channel towards its loose end.
          p.xyz+=normal*(hash(id)*.56)*length(head-tail)*u*bulb;
          width*=1.-u;
        }
        if(k<.5) width*=1.-u;
        p.xyz+=normal*s*width;
        ink=vec4(mix(vec3(.084,1.66,.91),vec3(3.46,1.88,.42),tint.y),tint.z);
        st=vec2(s,k<.5?(1.-u):min(1.,bulb*6.));
        gl_Position=projectionMatrix*p;
        locateSight();
      }`,fragmentShader:`
      ${p4}
      uniform float strength;
      varying vec4 ink;
      varying vec2 st;
      void main(){
        float d=abs(st.x), f=exp(-d*24.);
        float halo=(1.-d)*(1.-d);
        gl_FragColor=vec4((ink.rgb*(f+.17*halo)+vec3(.34,.48,.36)*f)*strength,ink.a*st.y*opacity(.21));
      }`}));r.name="大庚 · 金雷游丝",r.frustumCulled=!1,r.renderOrder=6,e.add(r);let a=0;return{add(c,f,l,d,u,m,p){if(u<.002)return;const g=s.array,v=13*a++;if(c.toArray(g,v),f.toArray(g,v+3),p)p.toArray(g,v+6);else for(let k=0;k<3;k++)g[v+6+k]=(g[v+k]+g[v+3+k])*.5;g[v+9]=l,g[v+10]=d,g[v+11]=u,g[v+12]=m},update(){o.instanceCount=a,a=0,s.needsUpdate=!0}}}const{sin:f0,cos:Ts,PI:Ul,max:uc,min:Ai}=Math,Xu=2*Ul,m0=()=>new Ce,Ju=Di[2],sy=(Ju.r+Ju.length*.5)*1.14*f1.scale,ay=De.lerp,iy=(e,t)=>Di[e].omega*(t+.24*be(.38+.23*e,.98+.14*e,t));function ry(e){const t=new St;t.name="大庚剑阵",t.visible=!1,e.add(t);const o={time:{value:0},flux:{value:0},strength:{value:1},veil:{value:0}},n=ty(o);t.add(n);const i=Di.map((B,O)=>oy(t,o,O)),s=ny(t,o),r=Array.from({length:72},()=>m0()),a=m0(),c=m0(),f=m0(),l=new Ce(0,1,0),d=new Ce(0,0,-1),u=m0(),m=m0(),p=m0(),g=m0(),v=m0(),k=m0(),C=new q0,q=new q0,z=m0(),T=m0(),b=m0(),x=m0(),P=m0(),w=m0(),h=new Qo,y=new Qo,A=m0(),S=m0();let M=1,j=!1;const $=m0(),V=m0(),D=m0(),Q=m0(),_=m0();let F;return function(O,K=!1,Z=null){var Tt;if(t.visible=!!O,!O){t.parent!==e&&e.add(t);return}const{phase:te,t:ye,age:le,origin:se,forward:ze,center:we,kind:fe,hit:N}=O,ne=te==="raise"||te==="hold",ie=te==="cast",ue=te==="finish",I=O.radius||120,G=Math.atan2(-ze.x,-ze.z);ne?F=le:ie?F=le-ye:te==="field"?F=le-ye-1.28:F??(F=le-ye-1.49),w.copy(se),t.position.copy(w),t.rotation.y=G,h.copy(t.quaternion).invert(),we&&b.copy(we).sub(w).applyQuaternion(h);const re=ue?ye/N:0,oe=ue?1-be(N-.04,N+.22,ye):1,pe=le-F,H=ne?le:F+Ai(.084,pe)*.5,ee=ne?.55*f0(le*6)**2:ie?1:ue?1.2:.5;o.time.value=le,o.flux.value=ee,o.strength.value=K?.53:1;const U=le-F-1.28,ae=ie?be(0,.175,ye):ne?0:1;if(ne&&(j=O.lift==null&&!!Z),ne&&j){y.multiplyQuaternions(h,Z.quaternion),S.set(0,0,1).applyQuaternion(y);const it=1.5;A.copy(se).y+=it,A.applyMatrix4(Z.matrixWorldInverse);const Yt=Ai(1.6,-A.z*.15),ro=uc(.01,-A.z-Yt)/Z.projectionMatrix.elements[5],x0=Ai(ro-Math.abs(A.y),ro*Z.aspect-Math.abs(A.x));M=Ai(1,.68*uc(.38*ro*Ai(1,Z.aspect),x0)/sy),A.set(0,it,0).addScaledVector(S,Yt)}else j||(M=1,y.identity(),S.set(0,0,1),A.set(0,f1.height+(O.lift??0),f1.depth));const R=f1.scale*M,ke=K?.41:1,Y=ke*(j?.32:1),de=j&&(ne||ie&&ye<.35),me=de?((Tt=e.userData.lightTrails)==null?void 0:Tt.fxScene)??e:e;t.parent!==me&&me.add(t),o.veil.value=de?1-be(0,.35,pe):0,n.material.transparent=de,n.material.depthWrite=!de;const Ke=ie&&O.motion;function ut(it,Yt=0,ro=1){if(!Ke)return;const x0=uc(0,pe+Yt);O.motion(x0,$).applyQuaternion(h),$.z-=(A.z+7)*be(0,.18,x0),it.addScaledVector($,ro)}for(let it=0;it<3;it++){const{start:Yt,count:ro,omega:x0,r:a0,length:d0}=Di[it],C0=iy(it,H*Y),J0=le-.23*it,Ne=be(.025,.32,J0),co=be(.19,.31,J0)*(1-be(.31,.6,J0)),$o=i[it],Go=Ne*(1-be(.08,.51,pe));$o.visible=Go>.001;const Fs=it*1.2*M;$o.quaternion.copy(y),$o.material.depthWrite=!de,$o.position.copy(A).addScaledVector(S,Fs+1.5*M),ut($o.position),$o.scale.setScalar(R*(a0+d0*.5)*1.14*(.31+.69*Ne+.09*co));const j0=$o.material.uniforms;j0.angle.value=C0,j0.beat.value=co,j0.level.value=Go;for(let eo=0;eo<ro;eo++){const Jt=Yt+eo,y0=r[Jt],ii=eo*Xu/ro,J=ii+C0,Po=f0(Jt*437.58),Kn=.09+.116*it+.072*Po,wo=pe-Kn,to=ie?be(0,.846,wo):ne?0:1,lo=be(.01,.33,J0-Po*.044),Lo=(1-lo)*(.96+Po*.33),F0=R*a0*(.31+.69*lo+.09*co),W0=J-Lo*1.14;T.set(Ts(W0),f0(W0),0).applyQuaternion(y),y0.copy(A).addScaledVector(T,F0).addScaledVector(S,Fs+Lo*(3*Po+2)*M),k.copy(T).addScaledVector(S,-.28-.27*f0(W0*3+le*4)),k.normalize().lerp(d,ae).normalize();let ve=R*d0*lo;const bt=(E0,Vo)=>{const B0=ii+x0*ke*(U+Vo)*.69,$t=f0(B0),Un=Ts(B0),It=.32-.17*it+.35*$t+f0(B0*3+le+Vo)*.048+.099*Ts(eo*2.396),Xo=.68+.151*it+.042*f0(2*B0-le-Vo)+Po*.084,w0=2.094395*it;if(E0.set((Un*Ts(w0)-$t*f0(w0))*Xo,It,(Un*f0(w0)+$t*Ts(w0))*Xo),ue){const Ft=re+Vo/N,O0=be(.04,.68,Ft),fo=h8(it,eo,Ft);if(fe==="silk")E0.applyAxisAngle(l,5*Ft*Ft),E0.multiplyScalar(1-.98*be(.18,1,Ft)),E0.y+=.17*f0(B0*3+Ft*11)*f0(Ul*Ft);else if(fe==="unity"){const Ct=.19*f0(Ul*O0);P.set(Ct*Ts(fo+7*Ft),1.05+.36*Ct*f0(fo),.52+Ct*f0(fo+7*Ft)),E0.lerp(P,O0)}else if(fe==="thunder"){const Ct=.39+.32*it+(it===2?.03:0);P.set(Ts(fo)*Ct,1.55-.35*it-.104,f0(fo)*Ct),E0.lerp(P,O0)}else{const Ct=g8(it),ri=Ai(1.14,uc(0,(Ft-.74)/.26));P.set(Ts(fo)*Ct,1.32-1.8*ri*ri,f0(fo)*Ct),E0.lerp(P,O0)}}E0.multiplyScalar(I).add(b)};if(!ne&&wo>0){const E0=Math.floor(eo*6/ro),Vo=x.copy(y0),B0=(It,Xo)=>{if(bt(It,Xo),!ie)return;const w0=be(0,.846,wo+Xo),Ft=f0(w0*Ul),O0=E0*Xu/6+2.26*w0+.17*it+.02*eo,fo=(I*.29+18)*Ft,Ct=be(.25,1,w0);It.lerp(b,1-Ct),It.lerp(Vo,1-w0),ut(It,Xo,1-w0),It.x+=Ts(O0)*fo+Ft*Po*3.1,It.y+=(.96+f0(O0)*.87)*fo,It.z+=f0(O0*.87)*fo*.32};B0(y0,0),B0(v,-.01),f.subVectors(y0,v).normalize(),k.lerp(f,be(0,.057,wo)),ue&&fe==="thunder"&&k.lerp(l,be(.25,.66,re)),ue&&fe==="press"&&k.lerp(c.copy(l).negate(),be(.25,.66,re)),k.normalize(),ve=ay(ve,I*(.193+.01*it),Ai(1,to*2)),ue&&fe==="unity"&&(ve*=1-be(.49,.72,re)),ue&&fe==="silk"&&(ve*=1-be(.76,1.02,re));const $t=ie?.22:.18;B0(p,-$t),B0(g,-$t*.5),g.multiplyScalar(2).addScaledVector(y0,-.5).addScaledVector(p,-.5),s.add(y0,p,ve*.19,Jt%4===0?1:.09,oe*1.51,0,g);const Un=oe*(1-be(.23,.64,re))*be(.03,.33,wo);if(Un>0)for(let It=0;It<2;It++){const Xo=Jt*75.59+3.1*It,w0=I*(.14+.066*f0(Xo))*(.34+.66*to);V.set(f0(Xo+le*.92),Ts(Xo+le),f0(Xo+2)).multiplyScalar(w0),D.copy(y0).addScaledVector(V,1),Q.copy(p).addScaledVector(V,.85),_.copy(g).addScaledVector(V,1.12),s.add(D,Q,ve*.079,It===0?.07:.89,Un*.86,0,_),Q.copy(D).addScaledVector(k,-ve*.68),s.add(D,Q,ve*.1,.06,Un*.98,1)}}else p.copy(y0).sub(A).applyAxisAngle(S,-x0*.091*Y).add(A),p.addScaledVector(S,Lo*6.1*M),ut(y0),ut(p,-.091),s.add(y0,p,ve*.14,.13,lo*(.71+Lo),0);ve*=oe,k.lengthSq()<.001&&k.copy(d);const Hn=ne||ie&&wo<=0;Hn?a.crossVectors(S,T):a.crossVectors(Math.abs(k.y)>.99?d:l,k).normalize(),c.crossVectors(k,a),C.makeBasis(a,c,k),q.makeRotationZ((Hn?0:J)+.17*f0(le*5+ii));const ds=Hn?1.66:1.26+.18*to+.21*ae;C.multiply(q).scale(z.set(ds,ds,1).multiplyScalar(uc(1e-5,ve))).setPosition(y0),n.setMatrixAt(Jt,C),m.copy(y0).addScaledVector(k,.49*ve),u.copy(y0).addScaledVector(k,-.47*ve),s.add(u,m,.14*ve,.05,lo*oe*.7,1),(Jt+Math.floor(le*9))%4===0&&s.add(u,m,.044*ve,1,lo*oe,2)}}const _0=(ne?be(.17,.95,le):ie?1-be(.02,.26,ye)+be(.9,1.28,ye):1)*oe*(fe==="unity"&&ue?1-be(.39,.7,re):1);for(let it=0;it<3;it++){const{start:Yt,count:ro}=Di[it],x0=Di[(it+1)%3],a0=ne||pe<.6?.24*M:I*(.011+.007*re);for(let d0=0;d0<ro;d0++){const C0=Yt+d0,J0=r[C0],Ne=r[Yt+(d0+1)%ro];s.add(J0,Ne,a0*.74,.93,_0*.72,1);const co=.5+.5*f0(d0*17.07+le*16+it*7.73);if(co>.58){const $o=r[x0.start+Math.floor(d0*x0.count/ro)],Go=_0*be(.58,1,co);s.add(J0,Ne,a0*2,1,Go,2),(C0%2===0||ue)&&!(ne&&(it===0||it===2)&&le>1.06)&&(s.add(J0,$o,a0*1.65,1,Go*(ue?1.45:.69),2),s.add(J0,$o,a0*1.13,.89,Go*.56,3))}}}n.instanceMatrix.needsUpdate=!0,s.update()}}function cy(e){const t=[],o=[],n=[1.78,.69,.087],i=[3.5,2.42,.62],s=[.36,.113,.014],r=[.008,.252,.119],a=[.018,.698,.379],c=[.002,.058,.047],f=[.34,2.86,1.83];function l(v,k,C,q,z){t.push(...v,...k,...C,...v,...C,...q);for(let T=0;T<6;T++)o.push(...z)}const d=[[0,.002],[.27,.081],[1.42,.104],[1.59,.093],[1.71,.112],[1.87,.106]],u=[[0,.38],[.027,.371],[.064,.355],[.28,.236],[.31,.262],[.39,.23],[.78,.154],[.87,.121],[.93,.1],[1,0]];for(const v of[-1,1])for(const k of[-1,1]){let q=function(z,T){const[b,x]=d[z],[P,w]=u[T];return[P*x*v,b,w*x*k]};const C=[f,i,c,n,a,v>0?r:a,c,i,f];for(let z=1;z<d.length;z++)for(let T=1;T<u.length;T++)l(q(z-1,T-1),q(z,T-1),q(z,T),q(z-1,T),C[T-1]);for(let z=0;z<12;z++){const T=.36+.106*z,b=(x,P)=>[x*v,T+P,k*(.045-.32*x)];l(b(.006,.045),b(.023,.007),b(.065,-.043),b(.024,.031),z%3?n:i)}}function m(v){const C=([q,z],T)=>[q*Math.cos(T*2*Math.PI/80),z,q*Math.sin(T*2*Math.PI/80)];for(let q=0;q<80;q++)for(let z=1;z<v.length;z++){const T=v[z-1],b=v[z];l(C(T,q),C(b,q),C(b,q+1),C(T,q+1),b[2])}}m([[0,1.65],[.086,1.74,a],[.126,1.79,n],[.137,1.81,c],[.24,1.82,r],[.248,1.825,i],[.255,1.84,s],[.25,1.87,n],[.245,1.877,f],[.205,1.881,c],[.198,1.884,n],[.15,1.89,a],[.105,1.92,s],[.089,1.95,i],[.052,1.971,a],[.037,2.31,r],[.098,2.318,n],[.098,2.34,i],[.09,2.35,r],[.054,2.37,c],[.048,2.41,n],[0,2.44,f]]);for(let v=0;v<8;v++){const k=1.98+.044*v,C=.055-.0016*v;m([[C-.012,k],[C,k+.003,s],[C,k+.011,v%3?n:i],[C-.012,k+.016,c]])}for(let v=0;v<36;v++){const k=v*Math.PI/18,C=(T,b,x)=>[T*Math.cos(k+x),b,T*Math.sin(k+x)],q=C(v%3?.275:.31,v%3?1.848:1.886,.034),z=C(.172,1.795,0);l(C(.086,1.707,-.022),C(.212,1.799,-.07),q,z,n),l(C(.086,1.707,-.022),C(.212,1.799,.07),q,z,v%3?a:i),l(C(.139,1.91,0),C(.222,1.884,-.053),q,C(.222,1.884,.053),v%3?n:f)}const p=new _t;p.setAttribute("position",new Oe(t,3)),p.setAttribute("color",new Oe(o,3));const g=new wt(p,new st({uniforms:e,vertexColors:!0,side:Je,forceSinglePass:!0,transparent:!0,vertexShader:`
      varying vec3 ink,pos,eye;
      void main(){
        eye=(modelViewMatrix*vec4(position,1.)).xyz;
        ink=color;pos=position;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`
      varying vec3 ink,pos,eye;
      uniform float f,dim;
      void main(){
        float dissolve=smoothstep(1.05,1.55,f);
        float fade=smoothstep(.38,.75,f-.054*pos.y)*(1.-dissolve);
        if(fade<.002)discard;
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        vec3 r=reflect(normalize(eye),n);
        float spec=pow(max(0.,1.-abs(r.y-.23)),9.);
        float wave=exp(-7.*abs(pos.y-2.44+6.*(f-.46)));
        float glow=.5+.5*sin(pos.y*21.+f*9.);
        vec3 c=ink*(.52+.47*abs(n.z)+.39*abs(r.y)+.55*glow);
        c+=dim*(spec*vec3(.75,.73,.49)+wave*vec3(.32,1.54,.69)+dissolve*vec3(.36,2.3,1.74));
        gl_FragColor=vec4(c,fade);
      }`}));return g.renderOrder=4,g}const Qp={transparent:!0,depthWrite:!1,side:Je,forceSinglePass:!0,blending:P2,blendSrc:$2,blendDst:ei,blendSrcAlpha:j2,blendDstAlpha:ei},ly=`
uniform float f,dt,ground,dim;
uniform vec3 tone;
attribute vec4 seed;
varying float edge;
varying vec3 light;
const float tau=6.283185307;
const vec3 gold=vec3(3.75,1.73,.21), jade=vec3(.05,1.94,1.07), ice=vec3(.38,.97,3.84);
float sat(float x){return clamp(x,0.,1.);}
vec3 circle(float r,float a,float y){return vec3(r*cos(a),y,r*sin(a));}
float rand(float i){return fract(sin(i*4.231+8.65)*692.718);}
float noise(float i){return mix(rand(floor(i)),rand(floor(i)+1.),fract(i))-.5;}
vec2 fork(float u,float id){
  float k=15.*id;
  return vec2(noise(k+u*11.)+.43*noise(k+u*37.)+.15*noise(k+u*103.),
              noise(k+124.+u*9.)+.36*noise(k+u*41.)+.16*noise(k+u*107.));
}
`;function En(e,t,o,n,i){const s=new Kt(1,1,1,n),r=new On;r.index=s.index,r.setAttribute("position",s.attributes.position),r.setAttribute("uv",s.attributes.uv);const a=new Float32Array(o*4);for(let l=0;l<o;l++)a.set([l,...m8(l)],4*l);r.setAttribute("seed",new gn(a,4)),r.instanceCount=o;const c=new st({...Qp,uniforms:t,vertexShader:ly+`
      vec3 curve(float u,out float w,out vec3 ink){
        float i=seed.x, a=seed.y*tau;
        float fade=1.-smoothstep(.02,.75,dt);
        ${i}
      }
      void main(){
        float w;vec3 ink;
        float u=uv.y;
        vec3 farPoint=curve(min(u+.001,1.),w,ink);
        vec3 p=curve(min(u,.9999),w,ink);
        vec3 v=(modelViewMatrix*vec4(p,1.)).xyz;
        vec3 tangent=mat3(modelViewMatrix)*(farPoint-p);
        vec3 right=cross(tangent,v);
        edge=uv.x*2.-1.;
        v+=right*inversesqrt(max(1.e-16,dot(right,right)))*length(modelViewMatrix[0].xyz)*w*edge;
        light=ink*dim;
        gl_Position=projectionMatrix*vec4(v,1.);
      }`,fragmentShader:`
      varying float edge;
      varying vec3 light;
      void main(){
        float x=clamp(1.-abs(edge),0.,1.);
        gl_FragColor=vec4(light*(.27*x*x+.95*pow(x,10.)),1.);
      }`}),f=new wt(r,c);f.frustumCulled=!1,f.renderOrder=8,e.add(f)}function fy(e,t){En(e,t,96,74,`
    float side=mod(i,2.)*2.-1.;
    float turn=f*.74+f*f*3.;
    float s=step(48.,i);
    float wave=sin(u*tau*.5);
    float collapse=1.-.972*smoothstep(.38,.995,f);
    float r=(.51+.61*wave)*collapse;
    float theta=i*tau/48.+(turn+u*(1.78+s*1.18))*side;
    float height=(u-.5)*1.74*collapse;
    vec3 p=circle(r*(1.-.16*s),theta,height);
    float tilt=mix(.27,-.33,s);
    p.xy=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p.xy;
    p.y+=ground*smoothstep(.68,1.,f);
    w=(.011+.012*step(6.,mod(i,8.)))*smoothstep(.02,.23,f)*(.5+.5*wave);
    float run=abs(fract(u*.9-f*2.+seed.w)-.5);
    ink=mix(gold,vec3(4.,2.96,1.4),s)*(.47+.97*exp(-run*25.))*smoothstep(.05,.41,f)*(1.-smoothstep(.76,1.,f));
    return p;
  `),En(e,t,38,8,`
    float start=.38+seed.w*.69;
    float x=sat((f-start)*3.3);
    float d=1.3*seed.z+.92;
    float z=(u-.5)*2.*d;
    float theta=i*tau*.618;
    float tilt=.36*sin(i*1.618)+.11;
    float y=tilt*z+(.5-x)*1.49+ground*smoothstep(.55,1.,f);
    float alpha=sin(x*3.14159);
    w=(.025+seed.z*.045)*alpha*max(0.,sin(u*3.14159));
    ink=mix(gold,vec3(3.5,3.,1.2),seed.y)*alpha;
    return circle(z,theta,y);
  `)}function dy(e,t){const o=cy(t);return o.scale.set(1.21,1,1.21),e.add(o),En(e,t,14,80,`
    float theta=a+u*(i<7.?1.:-1.)*6.28+f*4.;
    float r=(.11+seed.w*.34)*(1.-.51*smoothstep(.42,.81,f));
    float h=2.48*u;
    w=(.012+.022*seed.z)*max(0.,sin(u*3.14159));
    ink=mix(jade,gold,step(.66,seed.y))*smoothstep(.31,.74,f)*fade;
    return circle(r*(.3+u),theta,h);
  `),En(e,t,8,120,`
    float x=fract(f*1.87+.25*floor(i*.5));
    float r=.14+pow(x,1.7)*.6+mod(i,2.)*.029;
    w=.022*(1.-x);
    ink=mix(jade,gold,step(.5,seed.w))*smoothstep(.39,.71,f)*sin(x*3.14159)*fade;
    return circle(r,tau*u,.12+1.91*x+sin(tau*u+a)*.07);
  `),En(e,t,2,16,`
    w=(i<.5?.33:.071)*max(0.,sin(3.14*u));
    ink=(i<.5?jade:gold)*smoothstep(.33,.72,f)*fade;
    return vec3(0.,2.58*u,0.);
  `),o}function uy(e,t){En(e,t,72,43,`
    float layer=i<12.?0.:i<36.?1.:2.;
    float theta=tau*i/(layer<.5?12.:layer<1.5?24.:36.)+(layer==1.?-1.:1.)*(f-.66);
    float r=layer<.5?.39:layer<1.5?.71:1.06;
    vec3 bottom=circle(r,theta,1.55-.35*layer);
    vec3 top=circle(.45*r,theta+.62,2.17+.16*seed.w);
    vec3 p=mix(bottom,top,u);
    p.xz+=fork(u,i+floor(f*17.*step(.5,dim))*.38)*.22*sin(u*3.14159);
    float alpha=smoothstep(.42,.67,f-.23*seed.y)*(1.-smoothstep(.92,1.17,f));
    w=(.015+seed.w*.025)*alpha;
    ink=mix(gold,ice,step(.69,seed.z))*(.49+.48*dim*sin(61.*f+i))*alpha;
    return p;
  `),En(e,t,15,140,`
    float turn=2.*f+tau*u+a;
    float r=(.52+.94*seed.z)*(1.-smoothstep(.68,1.,f)*.53)+dt*.08;
    vec3 p=circle(r,turn,2.2+sin(turn*3.+i)*.073);
    p.xy+=fork(u,i)*.1;
    w=.021+.06*seed.w;
    ink=mix(ice,gold,step(.38,seed.z))*smoothstep(.07,.66,f)*fade*.79;
    return p;
  `),En(e,t,30,114,`
    float core=1.-step(3.,i);
    float frame=floor(19.*dt*step(.5,dim));
    float surge=sat((f-.74-.24*seed.z*(1.-core))*4.4);
    float h=u*surge;
    vec3 p=circle((1.-core)*(.1+seed.z*1.12)*h,a,mix(2.4+.36*seed.w,ground,h));
    p.xz+=fork(h,mix(i,0.,core)+frame*.31)*(.27+.28*(1.-core))*(.19+.81*sin(h*3.14159));
    float strength=(.73+.27*dim*cos(42.*dt))*fade*surge;
    w=i<.5?.45:i<1.5?.167:i<2.5?.072:.022+.053*seed.w;
    w*=strength;
    ink=(i<.5?vec3(.57,.52,1.2):i<1.5?vec3(4.97,2.25,.28):i<2.5?vec3(7.,6.,4.7):mix(gold,ice,step(.71,seed.z)))*strength;
    return p;
  `),En(e,t,46,63,`
    float advance=sat((dt+.04)*3.8);
    float k=u*advance;
    vec3 p=circle(1.74*k,a,ground+.035+.06*sin(12.*u+i));
    p.xz+=fork(u,i+floor(dt*16.*step(.5,dim)))*.27*u;
    w=.047*(1.-u)*advance;
    ink=mix(gold,ice,step(.67,seed.z))*fade;
    return p;
  `)}function py(e,t){const o=[],n=[],i=[2.75,1.19,.17],s=[.15,1.62,1.38],r=[3.1,2.12,.79];function a(d,u,m,p,g,v){const k=(C,q)=>[Math.cos(C)*q,0,Math.sin(C)*q];o.push(...k(u,d),...k(m,d),...k(m,d+g),...k(u,d),...k(m,d+g),...k(u,d+p));for(let C=0;C<6;C++)n.push(...v)}const c=2*Math.PI;for(let d=0;d<240;d++){const u=d*c/240,m=(d+1)*c/240;for(const p of[.08,.13,.36,.42,.5,.68,.71,.87,.98,1,1.13,1.15]){const g=p===1||p===.42?.018:.007;a(p,u,m,g,g,p===1||p===.68?s:i)}if(d%2===0&&a(1.02,u,m,.083,.012,d%6?i:s),d%10===0&&(a(.72,u-.084,u,0,.14,s),a(.72,u,u+.084,.14,0,i),a(.86,u-.038,u+.016,.086,.02,r),a(.18,u-.061,u,.026,.17,i),a(.18,u,u+.061,.17,.026,s)),d%30===0)for(let p=0;p<3;p++)for(const g of[-1,1]){const v=d/30>>p&1,k=u+g*(v?.056:0),C=u+g*.238;for(let q=0;q<6;q++)a(.528+p*.048,k+(C-k)*q/6,k+(C-k)*(q+1)/6,.027,.027,r)}}const f=new _t;f.setAttribute("position",new Oe(o,3)),f.setAttribute("color",new Oe(n,3));const l=[1,.77,.59].map((d,u)=>{const m=new wt(f,new ma({...Qp,fog:!1,vertexColors:!0}));return m.renderOrder=7,e.add(m),m});return En(e,t,72,3,`
    float theta=tau*i/72.-f*.36;
    float y=mix(1.32,ground,pow(sat((f-.74)/.26),2.));
    float r=(.99+.09*seed.w)*smoothstep(.05,.6,f);
    w=.017+.062*seed.z;
    ink=mix(gold,jade,step(.72,seed.z))*smoothstep(.14,.78,f)*fade*(.075+u*u*u*.37);
    return circle(r,theta,mix(ground,y+.12,u));
  `),l}function hy(e,t){En(e,t,10,131,`
    float k=sat((dt+.06-.034*i)*1.43);
    float ripple=sin(7.*u*tau+i+dt*10.)+.6*sin(17.*u*tau+i);
    float r=.16+(1.-pow(1.-k,2.))*(2.44-i*.129+.034*ripple);
    float y=ground+.034+(.05*i+.032*ripple)*k;
    w=(.052+.066*seed.y)*sin(3.14159*k);
    float arc=.62+.37*cos((4.+mod(i,3.))*u*tau+dt*14.+a);
    ink=mix(tone,gold,step(.65,seed.z))*sin(k*3.14159)*arc;
    return circle(r,u*tau,y);
  `),En(e,t,486,5,`
    float k=sat((dt+.031-.18*seed.y)/(.36+.85*seed.w));
    float d=k*(1.-.4*k);
    float r=.05+(.42+3.7*seed.y)*d;
    float h=(.54+2.5*seed.z*seed.z)*k*(1.-k);
    float lag=(1.-u)*.181;
    w=(.005+.011*seed.z*seed.z)*u;
    ink=mix(tone,gold,step(.51,seed.z))*(1.-smoothstep(.37,1.,k))*smoothstep(.0,.12,k);
    return circle(r*(1.-lag),a,ground+.02+h*(1.-lag));
  `)}const La=De.smoothstep;function gy(e){const t=new St;t.name="大庚 · 收阵",t.visible=!1,e.add(t);const o={silk:new St,unity:new St,thunder:new St,press:new St};t.add(...Object.values(o));const n={f:{value:0},dt:{value:0},ground:{value:0},dim:{value:1},tone:{value:new Ce}},i={silk:[3.64,1.75,.24],unity:[.16,2.55,1.58],thunder:[.52,1.11,3.86],press:[.13,1.65,1.32]};fy(o.silk,n);const s=dy(o.unity,n);uy(o.thunder,n);const r=py(o.press,n);hy(t,n);const a=new Ce(0,1,0),c=new Ce;return function(l,d=!1){if(t.visible=(l==null?void 0:l.phase)==="finish",!t.visible)return;const{center:u,goal:m,forward:p,radius:g,kind:v,t:k,hit:C}=l;t.position.copy(u),t.scale.setScalar(g),t.rotation.y=Math.atan2(-p.x,-p.z);for(const x in o)o[x].visible=v===x;const q=n.f.value=k/C,z=n.dt.value=k-C,T=n.ground.value=(m.y-u.y)/g,b=n.dim.value=d?.38:1;if(n.tone.value.set(...i[v]),v==="unity"){const x=o.unity;c.set(0,1.05-T,.52),x.quaternion.setFromUnitVectors(a,c.normalize());const P=De.clamp((q-.8)/.24,0,1),w=.18*La(q,.57,.79),h=Math.hypot(.52,1.05-T)+w;x.position.copy(c).multiplyScalar(h*(1-1.44*P*P)),x.position.y+=T,x.rotateY(1.9-1.06*La(q,.31,.84)-.22*La(q,.84,1.08)),x.scale.setScalar(.06+.94*La(q,.33,.76)),s.visible=q>.38&&q<1.55}if(v==="press"){const x=De.clamp((q-.74)/.26,0,1)**2;for(let P=0;P<3;P++){const w=r[P];w.scale.setScalar((1-.21*P)*La(q,.04+.05*P,.51+.075*P)),w.rotation.y=(P===1?-1:1)*(.6+P*.26)*(q+La(q,.21,.84)),w.position.y=De.lerp(1.32+P*.16,T+.044+P*.027,x),w.material.opacity=b*La(q,.11,.52)*(1-La(z,.03,.8))*(P?.64:1)}}}}const Ns=new n2,un=new Ce,qs=new Ce,Zs=new Ce,{sin:Ys,cos:e5,PI:Kr}=Math,Hr=new Ce,pc=new Ce,kc=De.lerp;function my(e,t,o,n,i){let s=0,r=0,a=0;if(t){const{age:c,t:f,phase:l,hit:d}=t,u=m=>be(-.063,.02,m)*(1-be(.02,.23,m));l==="raise"||l==="hold"?(s=be(0,.4,c)*(1-.63*be(1.44,2.15,c)),r=.46*u(c-.28)+.67*u(c-.53)+.84*u(c-.79)):l==="cast"?(s=1,r=.88*u(f-.22)+.58*u(f-.51)+.49*u(f-1.05)):l==="field"?s=1-.49*be(.3,1.65,f):(s=1-be(.28,1.24,f-d),a=u(f-d),r=a+.45*u(f-.47*d))}e.x=kc(e.x,s*(n?.41:1),1-Math.exp(-i*12)),e.y=o&&!n?r:0,e.z=n?0:a}function vy(e,t,o=!1){return!o&&e.phase==="hold"&&e.t>=j3?null:Math.max(0,t+54-e.origin.y)*be(.16,.57,e.age)}function xy(e,t,o=!1,n=!1,i=null,s=!1){const{origin:r,forward:a,phase:c,center:f,radius:l,t:d,age:u,hit:m,kind:p}=t;Zs.set(-a.z,0,a.x);let g=1,v=0,k=0;if(c==="raise"||c==="hold"||c==="cast"){const C=c==="cast"?u-d:u,q=be(.035,.42,C),z=be(.35,.75,C),T=h=>be(h-.087,h,C)*(1-be(h,h+.21,C)),b=T(.28)*.55+T(.53)*.8+T(.79),x=Math.max(0,46/e.aspect-46),P=kc(2.22,18.75+x,z)+1.4*b*z,w=1.22*(1-q);if(un.copy(r).addScaledVector(a,P*e5(w)).addScaledVector(Zs,P*Ys(w)),un.y+=f1.height+(t.lift??0),qs.copy(r).addScaledVector(a,-23*z),qs.y=un.y-z*f1.height-(s?.74*(1-z):0),g=o?1:be(0,.17,C),v=-9+16*z+3*b,k=.09*Ys(Kr*q)-.025*b,c==="cast"){const h=be(.035,.45,d),y=be(.16,1.11,d),A=Ys(y*Kr);Hr.copy(r).addScaledVector(a,-8),Hr.y+=3+(t.lift??0),Hr.lerp(f,y).addScaledVector(Zs,7*(1-y)+(.36*A+1.32*y)*l).addScaledVector(a,-1.54*y*l+.48*A*l),Hr.y+=l*(.41*y+.15*A),t.lift==null?un.copy(Hr):un.lerp(Hr,h).addScaledVector(Zs,24*Ys(Kr*h)),pc.copy(r),pc.y+=t.lift??0;const S=Math.min(.12,16/Math.max(1,r.distanceTo(f)));pc.lerp(f,kc(S,1,be(.18,.96,d))).addScaledVector(Zs,-4),t.lift==null?qs.copy(pc):qs.lerp(pc,h),k=-.085*Ys(Kr*h)+.09*A,g=t.lift==null?h:1,v=kc(v,2+18*(1-be(.36,1.09,d)),h)}}else if(c==="field"){g=1-be(.32,1.36,d);const C=be(0,1.36,d);qs.copy(f).addScaledVector(Zs,-4),un.copy(f).addScaledVector(Zs,l*(1.32-.73*C)).addScaledVector(a,-l*(1.54+.48*C)),un.y+=l*(.41+.43*C),v=2-3*C}else{const C=d/m,q=be(p==="unity"?.81:p==="press"?.74:.68,1.01,C),z=p==="unity",T=p==="thunder",b=p==="press",x=be(-.075,.045,d-m)*(1-be(.045,.46,d-m)),P=be(0,.45,C),w=(z?1.34:b?.88:T?.52:.45)+(C-1)*.59,h=l*((z?2.8:T?2.92:b?2.6:2.16)-.41*q+.48*x+.34*be(1,1.5,C));qs.copy(f),qs.y+=l*((z?1.58*be(.17,.6,C):T?1.02:b?.79:.09)*(1-q)-.18*q),un.copy(f).addScaledVector(Zs,h*Ys(w)).addScaledVector(a,-h*e5(w)),un.y+=l*((b?-.14+1.88*be(.13,1.21,C):z?.35:T?.58:.19)+.26*q+.38*x+.42*be(1,1.5,C)),g=1-be(m+.49,m+1.24,d),v=16-(z?12:b?11:T?10:15)*P+28*x+10*q,k=(.09*Ys(Kr*P)-.13*P+.19*q+.056*x*Ys(d*66))*(b?-1:1)}if(!g)return 0;if((c==="raise"||c==="hold")&&g<1)return e.position.lerp(un,g).addScaledVector(Zs,2.1*Ys(Kr*g)),Ns.position.copy(e.position),Ns.lookAt(qs),n||Ns.rotateZ(k),e.quaternion.slerp(Ns.quaternion,be(0,.085,u)),g*v;if(e.aspect<1.12&&(c==="cast"||c==="field")){const C=c==="cast"?be(.35,.98,d):1;un.lerp(qs,(1-1.12/e.aspect)*C)}if(Ns.position.copy(un),Ns.lookAt(qs),n||Ns.rotateZ(k),c==="finish"&&i&&d<.34){const C=be(0,.34,d);return e.position.lerpVectors(i.position,un,C),e.quaternion.slerpQuaternions(i.quaternion,Ns.quaternion,C),kc(i.fov-55,v,C)}return e.position.lerp(un,g),e.quaternion.slerp(Ns.quaternion,g),g*v}function yy(e){const t=document.createElement("div");t.id="gengBar",t.hidden=!0;const o=(i,s,r)=>`<button data-touch="geng-${i}" aria-label="${r}"><b>${s}</b>${r}</button>`;t.innerHTML=o("deploy","左键","向前布阵")+K3.map((i,s)=>o(i,s+1,l1[i].name)).join("")+o("cancel","X","撤阵"),e.append(t);let n="";return i=>{const s=!i||i.kind?"":i.queued||(i.target?"field":"ready");if(n!==s){n=s,t.hidden=!s;for(const r of t.children){const a=r.dataset.touch.slice(5);r.hidden=a==="cancel"?!1:s==="ready"?a!=="deploy":s==="field"?a==="deploy":a!==s,r.classList.toggle("reserved",a===s)}}}}function wy(e,t,o){let n=-Ni,i=0;for(let d=0;d<12;d++){const u=(n+i)/2;e(u,0).angle>t?n=u:i=u}const{handHeight:s,ahead:r,tipHeight:a,tipAhead:c}=e(i,0),f=s+(a-s)*o,l=-r-(c-r)*o;return{origin:new Ce(0,f,l),radial:new Ce(0,Math.sin(t),-Math.cos(t)),tangent:new Ce(0,-Math.cos(t),-Math.sin(t)),birth:i}}function by(e,t){const o=[],n=[],i=[],s=[];e.forEach(({origin:c,radial:f,birth:l},d)=>{const u=d/(e.length-1),m=f.clone().multiplyScalar(46*Math.sin(Math.PI*u)**.62);m.x=m.length()*.58;const p=2*d;d&&s.push(p-2,p-1,p,p,p-1,p+1);for(const g of[-1,1])o.push(...c),n.push(...m,g),i.push(l,u)});const r=new _t;r.setIndex(s),r.setAttribute("position",new Oe(o,3)),r.setAttribute("edge",new Oe(n,4)),r.setAttribute("timing",new Oe(i,2));const a=new st({side:Je,premultipliedAlpha:!0,uniforms:t,vertexShader:`
      uniform float time, power;
      attribute vec4 edge;
      attribute vec2 timing;
      varying float side, age, along;
      void main(){
        side=edge.w;
        age=time-timing.x;
        along=timing.y;
        float span=smoothstep(0.,.084,age)*(1.-.78*smoothstep(.24,.91,age));
        vec3 p=position+edge.xyz*(span*side*power);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float power;
      varying float side, age, along;
      // Anchor the stars to the swept surface, even as the lens pulls back.
      float starlight(vec2 uv){
        vec2 cell=floor(uv);
        vec3 h=fract(cell.xyx*vec3(.1031,.103,.0973));
        h+=dot(h,h.yzx+33.33);
        vec2 seed=fract((h.xx+h.yz)*h.zy);
        vec2 d=fract(uv)-.2-.6*seed;
        return smoothstep(.45,.92,seed.x)*exp(-92.*dot(d,d));
      }
      void main(){
        // Ripples stay attached to the lips of the cut. The two rims
        // meet in a single thread of gold after the interior dissolves.
        float close=smoothstep(.29,.76,age);
        float flow=along*31.-age*4.;
        float fold=sin(flow+1.3*sin(flow*1.7));
        float curl=sin(85.*along+1.5*fold);
        float ripple=.043*fold+.025*curl+.016*sin(213.*along+flow);
        float x=side-(.031*sin(flow*1.3)+.021*curl+.009*sin(357.*along))*(1.-close);
        float gap=abs(x)-(.33+ripple)*(1.-close);
        float aa=clamp(fwidth(gap),.012,.22);
        float life=smoothstep(0.,.032,age)*(1.-smoothstep(.51,1.,age));
        float cover=(1.-smoothstep(-.036-aa,.04+aa,gap))*(1.-close)*life*.96;
        float rim=exp(-abs(gap)*7.);
        float line=exp(-abs(gap)/(.017+.5*aa))*.017/(.017+.5*aa);
        float halo=rim*smoothstep(-.08,.06,gap)*(.34+.19*fold);
        float wisp=exp(-abs(x+.135*fold+.03*curl)*13.);
        float stars=starlight(vec2(6.5*side,84.*along));
        vec3 night=vec3(.006,.014,.059)+vec3(.045,.23,.31)*(.39*wisp+rim*.67);
        night+=vec3(.79,1.27,1.6)*stars*(1.-smoothstep(.044,.13,aa));
        vec3 gold=vec3(1.5,.73,.15), pearl=vec3(.88,1.53,1.72);
        vec3 tint=mix(gold,pearl,smoothstep(-.22,.22,x)*(1.-close));
        vec3 light=tint*(halo+line*(3.2+fold))+vec3(1.6,1.32,.94)*line;
        light*=life*power*(1.-smoothstep(.72,1.,abs(side)));
        if(cover+light.g<.004) discard;
        // Scene alpha masks the sky. Only the core contributes coverage.
        gl_FragColor=vec4(night*cover+light,cover);
      }`});return new wt(r,a)}function ky(e,t,o){const n=[],i=[],s=[];for(let c=2;c<e.length-1;c+=4){const{origin:f,radial:l,tangent:d,birth:u}=e[c];for(const m of[-1,1]){const p=d.clone().multiplyScalar(55+t()*188);p.addScaledVector(l,t()*196-98+m*91),p.x=m*(95+t()*353),n.push(...f,u+t()*.052),i.push(...p,2+t()**2*8),s.push(t()*6.28,4+t()*10,.54+t()*.5,t())}}const r=new On;r.instanceCount=n.length/4,r.setAttribute("position",new X3().attributes.position),r.setAttribute("source",new gn(new Float32Array(n),4)),r.setAttribute("launch",new gn(new Float32Array(i),4)),r.setAttribute("spin",new gn(new Float32Array(s),4));const a=new st({uniforms:o,vertexShader:`
      uniform float time, power;
      attribute vec4 source, launch, spin;
      varying vec3 bary, eye;
      varying float tint, fade;
      void main(){
        float age=max(0.,time-source.w), life=age/spin.z;
        fade=smoothstep(0.,.042,age)*(1.-smoothstep(.25,1.,life));
        float size=launch.w*fade;
        vec3 p=source.xyz+launch.xyz*((1.-exp(-age*2.8))*.357*power);
        p.y-=86.*age*age;
        // Long crystals initially follow the blast. Their three axes tumble
        // together, exposing fresh facets as the outward motion slows.
        vec3 dir=normalize(launch.xyz), right=normalize(cross(dir,vec3(0,1,0)));
        vec3 up=cross(dir,right);
        float a=.25*spin.x+age*spin.y*power;
        vec3 axis=dir*cos(a)+up*sin(a);
        vec3 q=position*vec3(.29,.145,1.);
        q.x+=.24*abs(q.z);
        q.z+=.28*abs(q.z);
        p+=mat3(right,cross(axis,right),axis)*q*(size*power);
        tint=spin.w;
        bary=abs(position);
        eye=(modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,fragmentShader:`
      uniform float power;
      varying vec3 bary, eye;
      varying float tint, fade;
      void main(){
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        float shine=max(0.,dot(n,vec3(-.42,.72,.55)));
        vec3 light=mix(vec3(.78,1.87,2.21),vec3(2.63,1.56,.52),step(.42,tint));
        float edge=min(min(bary.x,bary.y),bary.z);
        vec3 glass=light*(.32+.66*shine*shine);
        float rim=1.-smoothstep(.012,.069,edge);
        gl_FragColor=vec4(glass+light*(.74*rim+1.47*pow(shine,18.)),.77*power*fade);
      }`});return new wt(r,a)}function My(e,t){let o=719;function n(){return o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296}const i={time:{value:0},power:{value:1}},s=t(-Ni,0).angle-.02,r=t(0,0).angle,a=96,c=Array.from({length:a+1},(l,d)=>{const u=d/a,m=.69+.055*u+.012*Math.sin(u*12)+.003*Math.sin(u*27);return wy(t,De.lerp(s,r,u),m)}),f=new St;f.name="开天 · 虚空破碎",f.visible=!1,f.add(by(c,i),ky(c,n,i));for(const l of f.children)l.frustumCulled=!1,l.renderOrder=10,l.material.transparent=!0,l.material.forceSinglePass=!0;return e.add(f),function(d,u,m){f.visible=d>c[0].birth&&d<1.1,f.visible&&(f.position.y=u,i.time.value=d,i.power.value=m?.58:1)}}function zy(e,t){const o=new St;o.name="开天 · 三变",e.add(o);const n={age:{value:0},stage:{value:0},intensity:{value:1}};function i(s,r,a,c){const f=new Kt(1,1,1,r),l=new On;l.index=f.index,l.setAttribute("position",f.attributes.position),l.setAttribute("uv",f.attributes.uv);const d=new Float32Array(s*4);for(let p=0;p<s;p++)d.set([p,p*.61803399%1,(p*.7548776+.31)%1,(p*.32378+.791)%1],p*4);l.setAttribute("seed",new gn(d,4)),l.instanceCount=s;const u=new st({...t,uniforms:n,depthWrite:!1,side:Je,forceSinglePass:!0,transparent:!0,vertexShader:`
        uniform float stage, age;
        attribute vec4 seed;
        varying vec3 hue;
        varying vec2 st;
        const float tau=6.2831853;
        void main(){
          st=uv;
          float t=clamp(age/.29,0.,1.);
          float wave=1.-pow(1.-t,2.);
          float u=uv.y, edge=uv.x*2.-1.;
          vec3 ice=vec3(.18,1.97,3.27), gold=vec3(3.62,1.58,.22);
          vec3 ink=stage<.5?ice:stage<1.5?gold:mix(vec3(.44,1.35,4.9),gold,step(.72,seed.z));
          vec3 p;
          ${a}
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform float intensity;
        varying vec3 hue;
        varying vec2 st;
        void main(){
          float edge=abs(st.x*2.-1.);
          float hot=exp(-edge*12.);
          float core=(1.-edge)*(1.-edge);
          float alpha=1.;
          ${c}
          gl_FragColor=vec4((hue*(.57*core+hot)+vec3(.41,.36,.29)*hot)*intensity*alpha,1.);
        }`}),m=new wt(l,u);m.frustumCulled=!1,m.renderOrder=8,o.add(m)}return i(16,94,`
    float pair=floor(seed.x*.5);
    float signX=mod(seed.x,2.)*2.-1.;
    float sweep=sin(3.1415926*u);
    float w=pow(max(0.,sweep),.54);
    float width=(3.+8.*seed.z)*w;
    float x=0.,y=0.,z=0.;
    if(stage<.5){
      float a=pair*1.571+signX*(u*5.3+wave*5.);
      float r=44.+w*(28.+wave*(64.+9.*pair)) + edge*width;
      x=r*cos(a);z=r*sin(a);
      y=470.-(110.+wave*469.)*u+36.*seed.w;
    }else if(stage<1.5){
      float fan=.093*pair+.09;
      float r=(143.+wave*271.)*u;
      x=signX*(46.+r*cos(fan));
      y=385.-(64.+19.*wave)*sweep-r*sin(fan)+edge*width;
      z=16.*pair-75.+sweep*51.;
    }else{
      float a=pair*1.86+wave*.67+u*.88;
      float cell=u*(13.+seed.w*21.)+seed.x*137.4;
      float branch=mix(fract(sin(floor(cell)*41.76)*461.89),fract(sin((floor(cell)+1.)*41.76)*461.89),fract(cell))-.5;
      float r=24.+w*(44.+wave*(83.+seed.z*209.))+branch*103.*w+edge*width*.69;
      x=signX*(r*(.79+.25*cos(a)));
      z=sin(a)*r*.68;
      y=455.-u*(177.+wave*(358.+seed.w*186.))+23.*seed.w;
    }
    p=vec3(x,y,z);
    hue=ink;
  `,`
    alpha=sin(st.y*3.1415926)*.84;
  `),i(9,160,`
    float ring=floor(seed.x/3.);
    float thread=mod(seed.x,3.);
    float a=u*tau+ring*.5;
    float f=clamp((t-.13*ring)*1.33,0.,1.);
    float r=(33.+(1.-pow(1.-f,2.))*(491.-86.*ring))
      +thread*11.+sin(a*5.+wave*8.+ring)*6.+edge*(4.+10.*(1.-f));
    p=vec3(cos(a)*r,438.-ring*149.-73.*wave+sin(a+ring*1.5)*(.11+.048*ring)*r,sin(a)*r);
    float caustic=.65+.35*sin(a*7.+thread+t*21.);
    hue=ink*caustic*smoothstep(.02,.22,f)*(1.-smoothstep(.49,.96,f))/(thread+1.);
  `,`
    alpha=1.13;
  `),i(192,5,`
    float delay=.145*seed.w;
    float f=clamp((t-delay)/(1.-delay),0.,1.);
    float head=1.-pow(1.-f,3.);
    float a=tau*seed.y+stage*1.196;
    float reach=(123.+seed.w*390.)*(.82+stage*.21);
    float radius=44.+reach*head-(1.-u)*min(reach*head*.79,23.+137.*seed.z*seed.z)*(1.-f);
    float width=(.63+3.84*seed.z*seed.z)*edge*(.085+u)*sin(u*2.57);
    vec2 axis=vec2(cos(a),sin(a));
    vec2 q=radius*axis+width*vec2(-axis.y,axis.x);
    float y=stage<.5?365.-260.*seed.z:stage<1.5?391.:333.-253.*seed.z;
    p=vec3(q.x,y+q.y*(stage<.5?.45:.86),radius*(seed.w-.5)*.97);
    hue=ink*(.28+1.34*seed.z)*smoothstep(0.,.13,f)*(1.-smoothstep(.58,1.,f));
  `,`
    alpha=st.y*st.y+.38*st.y;
  `),function({index:r,t:a},c){o.visible=a>0&&a<.29,o.visible&&(n.age.value=a,n.stage.value=r,n.intensity.value=be(0,.048,a)*(1-be(.135,.29,a))*(c?.26:1))}}const{sin:$s,cos:_2,PI:L3,max:Pc,min:F2}=Math,t5=L3*2,er={blending:P2,blendSrc:$2,blendDst:ei,blendSrcAlpha:j2,blendDstAlpha:ei},Jc=(e,t,o)=>new Ce(e,t,o);function Sy(){const e=[],t=[],o=[3.7,2.48,.95],n=[1.36,.56,.072],i=[.39,.119,.025],s=[.032,.29,.3],r=[.008,.042,.081],a=[2.2,4.1,3.97];function c(m,...p){for(let g=2;g<p.length;g++)e.push(...p[0],...p[g-1],...p[g]),t.push(...m,...m,...m)}function f(m,p,g,v){const k=m.reduce((C,q)=>[C[0]+q[0]/m.length,C[1]+q[1]/m.length],[0,0]);for(let C=0;C<m.length;C++){const q=m[C],z=m[(C+1)%m.length];c(v[C%v.length],[...q,p],[...z,p],[...k,p+g]),c(i,[...q,p],[...z,p],[...z,-p],[...q,-p]),c(v[C%v.length],[...q,-p],[...z,-p],[...k,-p-g])}}function l(m,p,g,v,k,C){f([[m,p+v],[m+g,p],[m,p-v],[m-g,p]],k,g*.38,C)}const d=[[0,.01],[68,18],[294,25],[352,20],[380,26],[411,24]];for(const m of[-1,1]){for(const g of[-1,1]){const v=(q,z,T)=>[m*d[q][1]*z,d[q][0],g*d[q][1]*T],k=[[0,.35],[.065,.33],[.36,.24],[.47,.26],[.58,.2],[.89,.05],[1,0]],C=[a,m>0?r:s,n,r,m>0?[.13,.67,.69]:[.31,1.4,1.55],o];for(let q=0;q<k.length-1;q++)for(let z=1;z<d.length;z++)c(C[q],v(z-1,...k[q]),v(z,...k[q]),v(z,...k[q+1]),v(z-1,...k[q+1]))}const p=(g,v,k,C)=>f(g.map(([q,z])=>[m*q,z]),v,k,C);p([[4,440],[52,443],[98,462],[73,426],[31,395]],6,8,[n,o,i,r,n]),p([[11,398],[54,418],[108,407],[142,421],[106,385],[55,398],[25,380]],8,7,[o,n,o,n,i,s,n]),p([[18,407],[78,414],[131,444],[110,414],[66,401]],12,5,[r,o,n,i,s]),p([[15,406],[50,388],[72,352],[36,380],[9,360]],8,5,[o,i,r,n,o]),p([[2,432],[23,480],[26,449],[38,435],[13,396]],10,6,[n,o,i,n,r]);for(let g=0;g<7;g++)l(m*(42+8*g),409+g*.96,2.3,6,18,[n,o])}f([[-9,426],[-7,523],[7,523],[9,426]],6,5,[s,o,r,n]);for(let m=0;m<10;m++)l(0,444+7.7*m,10,4,11,[n,i,o]);l(0,524,23,39,12,[n,i,n,o]),l(0,527,10,22,21,[s,a,r,s]),l(0,397,38,73,18,[n,i,n,o]),l(0,399,29,57,23,[s,r,s,r]),l(0,403,11,29,32,[a,o]);for(let m=0;m<8;m++){const p=101+30*m;l(0,p,6+m*.55,15,9,[o,n]),l(0,p,4+m*.37,11,12,[r,s])}const u=new _t;return u.setAttribute("position",new Oe(e,3)),u.setAttribute("color",new Oe(t,3)),u}function Cl(e,t,o,n){const i=new wt(new Kt(e,t),new st({transparent:!0,...er,depthWrite:!1,side:Je,forceSinglePass:!0,uniforms:{energy:{value:1},tint:{value:new Ce(...o)}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 tint;uniform float energy;varying vec2 st;
      void main(){vec2 p=2.*st-1.;float v=${n};
      gl_FragColor=vec4(tint*energy*v,1.);}`}));return i.renderOrder=6,i}function Ay(){const e=[],t=[];function o(a,c,f,l,d,u){const m=(p,g)=>[_2(p)*g,$s(p)*g,0];e.push(...m(c,a),...m(f,a),...m(f,a+d),...m(c,a),...m(f,a+d),...m(c,a+l));for(let p=0;p<6;p++)t.push(...u)}const n=[3.2,1.5,.33],i=[.36,1.62,1.48];for(let a=0;a<240;a++){const c=a*t5/240,f=(a+1)*t5/240;for(const l of[121,158,189,196,247]){if(l===247&&a%20>13)continue;const d=l===189?2.1:1.25;o(l,c,f,d,d,l===158?i:n)}if(a%2===0&&o(200,c,c+.008,a%10?6:21,a%10?5:14,n),a%20===0){o(206,c-.042,c,0,60,n),o(206,c,c+.042,60,0,i);for(let l=0;l<3;l++)for(const d of[-1,1]){const u=a/20>>l&1?.024:0;o(167+l*6,c+d*u,c+d*.105,2.7,2.7,n)}}}const s=new _t;return s.setAttribute("position",new Oe(e,3)),s.setAttribute("color",new Oe(t,3)),new wt(s,new ma({transparent:!0,side:Je,forceSinglePass:!0,depthWrite:!1,vertexColors:!0,...er,fog:!1}))}function Ty(e,t){const o=new _t,n=new Float32Array(2048*3);let i=4183;for(let r=0;r<n.length;r++)n[r]=((i=Math.imul(i,1664525)+1013904223)>>>0)/4294967296;o.setAttribute("position",new _s(n,3));const s=new ai(o,new st({depthWrite:!1,transparent:!0,...er,uniforms:{t:e,dim:t,level:{value:0}},vertexShader:`uniform float t,dim,level;varying vec3 light;
      void main(){
        vec3 s=position;
        float v=fract(s.x+t*(.31+.2*s.y)), a=s.y*6.283+t*.46;
        float r=(.2+s.z*s.z)*(.91-.58*v);
        vec3 p=vec3(cos(a)*r*183.,level-15.+v*555.,-48.-s.z*324.+sin(a)*r*102.);
        float glow=sin(3.14159*v)*smoothstep(-2.4,-1.7,t);
        if(t>0.){
          float u=14.+s.z*s.z*1960.,age=t-sqrt(u/1800.)-.15*s.y;
          float f=clamp(age/(1.+2.*s.y),0.,1.);
          float side=sign(s.x-.5);
          p=vec3(side*(5.+f*(23.+abs(s.x-.5)*320.)),level*(1.-smoothstep(.0,25.,level))+(5.+s.y*169.)*4.*f*(1.-f),-u-f*85.);
          glow=sin(3.14159*sqrt(f));
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((410.+s.x*1380.)/max(1.,-mv.z),1.35,19.);
        light=mix(vec3(3.,1.1,.21),vec3(.66,1.9,2.2),step(.79,s.z))*glow*dim;
      }`,fragmentShader:`varying vec3 light;void main(){
      vec2 p=(gl_PointCoord-.5)*2.;float x=length(p);
      gl_FragColor=vec4(light*(.63*exp(-x*4.)+1.73*max(0.,1.-abs(p.x)*3.-abs(p.y))),1.);
    }`}));return s.frustumCulled=!1,s.renderOrder=9,s}const qy=479,b1=485,si=.0024,Nl=[si,.027,.17,1];function _p(e){const t=e+A5;for(let o=0;o<r1.length;o++){const n=t-r1[o];if(n<=0)return Nl[o];if(n<Jl){const i=n/Jl;return De.lerp(Nl[o],Nl[o+1],be(0,1,1-(1-i)**1.5))}}return 1}function w2(e,t=0){const o=be(-2.27,-.9,e),n=_p(e),i=Math.log(n/si)/Math.log(1/si),s=be(-.84,-.32,e),r=F2(1,Pc(0,1+e/Ni)),a=r*r*(.54+.46*r),c=1-Math.exp(-Pc(0,e)/.025),f=.36+1.235*o-.055*s-1.58*a-.15*c+.045*be(.075,.23,e),l=t+1.7+n*(113-7*s-88*a-12*c),d=-18+n*(4+4*s+27*a+55*(1-Math.exp(-Pc(0,e)/.185)));return{grow:i,scale:n,angle:f,handHeight:l,ahead:d,tipHeight:l+b1*n*$s(f),tipAhead:d+b1*n*_2(f)}}function Cy(e,t){const i=new Kt(1,1,20,76),s=i.attributes.position;s.setUsage(Bn);const r=new wt(i,new st({transparent:!0,...er,depthWrite:!1,side:Je,forceSinglePass:!0,uniforms:{t:e,dim:t},vertexShader:`varying vec2 st;void main(){
      st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 st;uniform float t,dim;
    void main(){
      float fade=clamp(st.y,0.,1.);float u=st.x,tail=1.-fade;
      float r=u+.055*tail*tail+.005*sin(tail*18.+u*2.+t*9.);
      float gleam=smoothstep(-${Ni},-.15,t)*(1.-smoothstep(.025,.55,t))*dim;
      float a=pow(fade,1.74)*smoothstep(.08,.45,u)*(1.-smoothstep(.935,1.,r));
      float sliver=pow(abs(sin(79.*r+sin(24.*r)*2.)),16.);
      float filaments=pow(abs(sin(r*352.+4.*cos(r*30.))),8.);
      vec3 light=mix(vec3(.14,.56,.72),vec3(1.25,.63,.16),smoothstep(.61,.94,u));
      light*=a*(.31+.58*sliver+.32*filaments+1.4*exp(-15.*tail));
      float tip=exp(-abs(r-.9)*109.)+.4*exp(-abs(r-.936)*166.)+.22*exp(-abs(r-.87)*144.);
      light+=vec3(2.4,1.67,.61)*tip*pow(fade,1.25);
      gl_FragColor=vec4(light*gleam,1.);
    }`}));r.frustumCulled=!1,r.renderOrder=5;function a(c,f){if(r.visible=c>-Ni&&c<.55,!r.visible)return;const l=F2(c,.08);for(let d=0;d<=76;d++){const u=w2(l-d/76*(l+Ni),f);for(let m=0;m<=20;m++){const p=m/20*b1/.9;s.setXYZ(d*21+m,0,u.handHeight+p*$s(u.angle),-u.ahead-p*_2(u.angle))}}s.needsUpdate=!0}return{mesh:r,update:a}}function jy(e,t){const o=new St;o.name="开天 · 天剑",o.visible=!1,e.add(o);const n={value:0},i={value:new Ce},s={value:1},r=new St,a=Ay(),c=new wt(Sy(),new st({vertexColors:!0,uniforms:{t:n,dim:s,burst:i},transparent:!0,side:Je,forceSinglePass:!0,vertexShader:`varying vec3 hue; varying vec3 p;void main(){
      hue=color;p=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`uniform float t,dim;uniform vec3 burst;varying vec3 hue,p;
      void main(){
        float a=smoothstep(-2.27,-1.95,t-.00035*(425.-p.y))*(1.-smoothstep(.02,.38,t));
        float sheen=exp(-.022*abs(p.y+1.9*p.x-585.+760.*fract(t+.28)));
        vec3 c=mix(hue,hue*1.44+vec3(.4,.49,.5),sheen*dim);
        c+=vec3(.17,.61,.84)*dim*max(0.,1.-abs(p.x)*.24);
        float wave=abs((413.-p.y)/415.-burst.y*4.65);
        vec3 energy=mix(vec3(.12,2.34,3.67),vec3(3.56,1.37,.25),min(1.,burst.z));
        if(burst.z>1.5) energy=vec3(2.52,2.85,3.91);
        float edge=smoothstep(15.,24.,abs(p.x))*(1.-smoothstep(368.,405.,p.y));
        c+=energy*burst.x*dim*(1.23*exp(-wave*18.)+.42*edge+.009);
        gl_FragColor=vec4(c*(.62+.38*dim),a);
      }`}));c.renderOrder=4,r.add(c);const f=Cl(334,728,[.39,1.37,1.75],"pow(max(0.,1.-length(p)),2.)");f.position.set(0,247,-19);const l=Cl(754,152,[2.9,1.28,.29],"exp(-abs(p.y)*20.)*pow(1.-abs(p.x),2.) + .3*pow(max(0.,1.-length(p)),4.)");l.position.set(0,405,42);const d=Cl(174,228,[1.1,2,2.7],"exp(-length(p)*7.)+.79*exp(-abs(p.x*p.y)*91.)*max(0.,1.-length(p))");d.position.set(0,0,6);const u=Cl(665,665,[1.13,.56,.12],"exp(-abs(length(p)-.58)*23.)+.57*pow(max(0.,1.-length(p)),2.)");u.position.set(0,395,-68),a.position.set(0,395,-72),r.add(f,l,d,u,a);const m=zy(r,er),p=Ty(n,s),g=Cy(n,s),v=Jc();o.add(r,p,g.mesh);const k=My(o,w2),C=v8(o,er),q=new wt(new Kt(1,1),new st({transparent:!0,depthWrite:!1,...er,side:Je,forceSinglePass:!0,uniforms:{t:n,dim:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,dim;varying vec2 st;
      void main(){
        float d=st.x*4030., h=st.y*1020.-150.;
        float a=t-sqrt(d/1800.);
        float k=smoothstep(0.,.096,a)*(1.-smoothstep(.1,2.35,a))*smoothstep(0.,54.,d);
        float ray=pow(.5+.5*sin(d*.131+cos(d*1.123)*.5),8.);
        float k2=exp(-abs(h)*(.003+.009*max(0.,a)))*(.33+.45*ray);
        vec3 glow=mix(vec3(2.5,1.09,.25),vec3(1.,2.1,2.7),smoothstep(20.,240.,h));
        gl_FragColor=vec4(glow*k*k2*dim*(1.-smoothstep(2940.,4030.,d)),1.);
      }`}));return q.rotation.y=L3*.5,q.position.set(0,360,-2015),q.scale.set(4030,1020,1),o.add(q),function(T,b){if(o.visible=!!T&&T.age<5.2,!o.visible)return;const x=n.value=T.age,P=s.value=b?.58:1;o.position.set(T.x,0,T.z),o.rotation.y=Math.atan2(-T.dx,-T.dz);const w=be(-Ni,.03,x),h=w2(x,T.y);r.visible=x<.38;const y=S5(x),A=y.power*(b?.25:1);i.value.set(A,y.t,y.index);const S=h.scale*(.78+.17*A-.078*y.compression);r.scale.set(S,b1/qy*h.scale,S);const M=.18*A*(y.index===1?-1:1);if(r.rotation.set(L3*.5+h.angle,2.34-.89*w+M,0,"XYZ"),r.position.set(0,h.tipHeight,-h.tipAhead),t&&h.grow<1){t.localToWorld(v.set(0,-.12,0)),o.worldToLocal(v);const V=1-be(si,Nl[1],h.scale);r.position.x+=v.x*V,r.position.y+=(v.y-h.handHeight)*V,r.position.z+=(v.z+h.ahead)*V}m(y,b),g.update(x,T.y),k(x,T.y,b),C(T,b),a.rotation.z=.096*x+.47*w+h.grow*(b?.2:2.76),a.scale.setScalar(.53+.38*h.grow-.19*w+.3*A);const j=be(-2.18,-1.21,x)*(1-be(-.43,-.14,x))*P;a.material.opacity=j*(.83+.29*A),u.material.uniforms.energy.value=j*(.59+.27*A);const $=be(-2.28,-1.8,x)*(.56+.44*h.grow)*(1-be(.03,.38,x))*P;f.material.uniforms.energy.value=(.28+.26*A)*$,d.material.uniforms.energy.value=$*(1+1.66*A),l.material.uniforms.energy.value=(.56+.9*A)*$,p.material.uniforms.level.value=T.y,q.visible=x>0}}const Ps=new n2,Zl=Jc(),o5=Jc(),n5=Jc();function Nf(e){return be(.008,.169,e)+.114*be(.083,.17,e)*(1-be(.17,.32,e))}function Fp({dx:e,dz:t,x:o,z:n,y:i},s,r,a=s,c=16/9){const f=w2(s),{scale:l,grow:d}=f,u=(l-si)/(1-si),m=be(-2.34,-1.5,s),p=be(-.83,-.34,s),g=be(-.29,-.008,s),v=be(-.48,-.018,s)*(1-be(.035,.67,s)),k=be(.12,1.42,s),C=be(1.05,3.72,s),q=be(1.23,3.16,s)*(1-be(3.16,4.68,s)),z=1-be(.48,1.23,c),T=z*be(-.41,-.04,s)*(1-k),b=18+u*(226-64*p+57*g-124*v-95*k-98*C)+177*T-125*q,x=2+u*(318+64*p-20*g-178*v-334*k-45*C)-73*T,P=1+u*(114+134*p-82*g-83*v+37*k-93*C)+75*T-64*q,w=r*u*(1-be(.56,1.98,s));Ps.position.set(o-e*b-t*x,i+P+w,n-t*b+e*x);const h=-18+u*(75+10*p+124*g-73*v-16*k+230*C),y=2+u*(280-256*g-13*k+13*C);Zl.set(o+e*h,i+y,n+t*h);const A=F2(11,w*.061)*(1-g);let S=.11-.24*p+.055*g+.075*k,M=20+A-7*p-8*v+12*g-7*k-9*C;if(s<-.54){const{index:j,t:$,power:V,compression:D}=S5(s),Q=s+A5,_=Nf(Q-r1[0]),F=Nf(Q-r1[1]),B=Nf(Q-r1[2]),O=1-.097*D,K=be(-1.47,-1.22,s)*(1-be(-1.2,-.82,s)),Z=(1.99-m*2.67+8.3*_+6*F+238*B)*O,te=(1.06+m*1.39+8.1*_+71*F+255*B-53*K*F+1.73*z)*O,ye=V*$s($*58)*(.06+.25*_+.92*F+5*B),le=1+.17*m+1.82*_+(17-15*K)*F+61*B+ye+r*u;o5.set(o-e*(18+Z)-t*te,i+le,n-t*(18+Z)+e*te);const se=f.ahead+b1*l*.435*_2(f.angle),ze=f.handHeight+b1*l*(.41-.14*K)*$s(f.angle),we=De.lerp(-17.93+.35*m+.43*z,se,be(0,.39,d)),fe=De.lerp(1.27+.84*m,ze,be(0,.39,d));n5.set(o+e*we,i+fe,n+t*we);const N=1-be(-.81,-.54,s);Ps.position.lerp(o5,N),Zl.lerp(n5,N);const ne=(j===1?-1:1)*(.065*V-.02*D);S=De.lerp(S,-.08+.12*_+.49*K+.07*B+ne,N),M=De.lerp(M,-10+14*_+5*F+10*B+A+20*V-9*D,N)}if(Ps.lookAt(Zl),Ps.rotateZ(S*(1-.73*z)),a>=0&&a<.42){const j=(1-a/.42)**2,$=$s(a*39)*Math.exp(-a*8);Ps.rotateX(-.092*$+.014*j*$s(87*a)),Ps.rotateY(j*(.017*$s(57*a)+.01*$s(105*a))),Ps.rotateZ(.051*$+.021*j*$s(68*a)),M+=18*be(0,.055,a)*j}return M+z*(10-4*u+9*T)}function $y(e,t,o=16/9){const n=Jc();let i=0;for(let s=-33;s<=22;s++){const r=s/20;Fp(e,r,0,r,o);const a=(_p(r)-si)/(1-si);if(!(a<.02))for(let c=0;c<=8;c++){const f=c/16;n.lerpVectors(Ps.position,Zl,f);const l=t(n);n.x+=e.dx*242*f*a,n.z+=e.dz*242*f*a;const d=Pc(l,t(n)),u=(75-32*f)*a;i=Pc(i,(d+u-n.y)/((1-f)*a))}}return F2(380,i)}function Py(e,t,o,n=0){const i=t.age,s=be(-2.4,-2.06,i)*(1-be(3.24,5.4,i))*o;if(!s)return 0;const r=Fp(t,i,n,t.impactAge,e.aspect);return e.position.lerp(Ps.position,s),e.quaternion.slerp(Ps.quaternion,s),s*r}function Ly(e,{island:t,realm:o,damage:n,ocean:i,fx:s,music:r,palm:a}){const c=jy(e,a),f=new Ce,l=new Ce,d=b=>Math.max(t.height(b.x,b.z),o.floor(b));let u=null,m,p=null,g=null;function v(b,x){g=p,p=N6(b,x),u=null,p.launched=0,f.set(p.dx,0,p.dz),k(),e.userData.heaven=p}function k(){const b=p.x+64*p.dx,x=p.z+64*p.dz;p.wet=window.__cityOceanHeight?window.__cityOceanHeight(b,x)>=0:v1(b,x)<=0}function C(){!p||p.age>=0||(p=g,g=null,e.userData.heaven=p,c(p,!0))}function q(){g=p=e.userData.heaven=null,c(null,!0)}function z(b,x,P,w){if(!p)return;const h=p.age<0?-1:p.front;g&&Md(g,b);const y=Md(p,b,w);return y&&(g=null,n.cleave(p),window.__onGateCleave&&window.__onGateCleave(p),r.impact("heaven",p.wet?"sea":"rock",30,0,{r:92,water:p.wet})),p.age>=0&&p.front>h&&(p.launched+=n.sweep(p,h),x8(p,h,p.front,x.x,x.z,2600,(A,S,M)=>{window.__onGateSweep&&window.__onGateSweep(A,S,M);const j=v1(A,S);if(j>0&&M>27&&s.strike(l.set(A,j,S),"heaven",M*.69,f,0,"earth"),S<Vt+3e3){l.set(A,500,S);const $=o.floor(l);Number.isFinite($)&&o.strike(l.set(A,$+15,S),M,"great",f),S>Vt+630&&o.strike(l.set(A,7,S),M,"great",f)}})),p.age>=M5&&q(),c(p,P),y}function T(){if(!p)return null;const b=p.x+p.dx*118,x=p.z+p.dz*118;return{...p,bed:t.height(b,x),water:i.height(b,x)}}return{charge:v,follow(b){!p||p.age>=0||(Y6(p,b),k())},reset:q,interrupt:C,tick:z,stats:T,get time(){return(p==null?void 0:p.age)??1/0},onAxis(b,x){return p&&o3(p,b.x,b.z)>=-x&&Math.abs(n3(p,b.x,b.z))<x},get left(){return p?Math.max(0,Z6(p.length)-p.age):0},contains(b){if(!p||p.age<0)return!1;const x=o3(p,b.x,b.z);return x>0&&x<p.front&&Math.abs(n3(p,b.x,b.z))<60},frame(b,x){return p?((u==null||m!==b.aspect)&&(m=b.aspect,u=$y(p,d,m)),Py(b,p,x,u)):0}}}const a1=e=>Math.max(0,Math.min(1,e)),os=e=>a1(e)**2*(3-2*a1(e)),h4='"STKaiti","KaiTi","Kaiti SC","DFKai-SB","FangSong",serif',Wp={zoom:1.29,height:37,recoil:.151,bounce:5.2,spray:.42,radius:1.53},Vy={...Wp,zoom:.61,height:14,spray:.62},Dy={zoom:1.44,height:83,recoil:.28,bounce:11,spray:.66,radius:2.15},Iy={zoom:1.18,height:53,recoil:.22,bounce:7,spray:.29,radius:.9};function Ry(e){var a;const t=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)").matches;Qy();let o,n;function i(c){if(!(!o||c&&o.kind!==c)){o.layer.remove();for(const f of o.glyphs)f.replaceChildren();o.stamp.replaceChildren(),o=null,e.classList.remove("ink-show")}}function s(c,f,l){const d=document.createElement("div");d.className="verse "+c,l.page&&(d.classList.add("myriad",l.page),d.style.setProperty("--count",f.length)),c==="geng"&&f.length===5&&d.classList.add("five"),d.setAttribute("aria-hidden","true");const u=[...f].map((g,v)=>{const k=document.createElement("div");return k.className="mark mark"+v,k.dataset.letter=g,l.page&&k.style.setProperty("--i",v),k.style.opacity="0",k.append(By(g,c)),d.append(k),k}),m=document.createElement("div");m.className="credit",m.textContent=c==="palm"?l.name:"",d.append(m);const p=document.createElement("div");p.className="red-mark",c!=="dragonArmor"&&(p.append(n??(n=Oy())),d.append(p)),e.append(d),e.classList.add("ink-show"),o={layer:d,note:m,stamp:p,kind:c,glyphs:u,life:l.life||Qt[c].life,ink:l.ink||Qt[c].ink},r({kind:c,phase:0,age:0})}function r(c){if(!o||!c||o.kind!==c.kind)return;const{layer:f,note:l,stamp:d,kind:u,glyphs:m,life:p}=o,{age:g=0,phase:v=0,dim:k=1}=c;if(g>1.34){i();return}const C=u==="lotus",q=u==="heaven",z=u==="dragonArmor",{beats:T,fall:b}=o.ink,x=u==="geng",P=g>0?1:a1(v);if(z&&(T[0]-P)*p>b)return;const w=1-os((g-.8)/.5);f.style.opacity=w,l.style.opacity=os((P-.08)/.16);const h=t?.14:k<.8?.43:1;if(o.ink.quiet){m.forEach((A,S)=>{const M=(P-T[S])*p+g,j=os(M/b+.65),$=(1-os(M/.09+1))*h;A.style.opacity=j,A.style.transform=`translate(-50%,${-50-7*$}%) scale(${1+.14*$})`,A.lastElementChild.style.opacity=0}),d.style.opacity=os(((P-T.at(-1))*p+g-b)/.44),d.style.transform="rotate(-6deg)";return}if(m.forEach((A,S)=>{const M=(P-T[S])*p+g,j=(q||x||z||f.classList.contains("martial"))&&S===m.length-1,$=j?Dy:z?Iy:C?Vy:Wp,V=a1(1+M/b),D=j||z?1-V**2:1-os(V),Q=a1(M/.24),_=M<0?0:Math.sin(Q*Math.PI*3)*Math.exp(-Q*5.4);A.style.opacity=os(V);const F=1+h*(D*$.zoom-_*$.recoil),B=h*(_*$.bounce-D*$.height),O=h*(D*(S%2?14:-13)+_*3.52),K=x?h*D*(j?32:88):0;A.style.transform="translate("+(-50+K)+"%,"+(-50+B)+"%) scale("+F+") rotate("+O+"deg)";const Z=A.lastElementChild,te=a1(M/$.spray),ye=.71+$.radius*os(te**.56);Z.style.transform="scale("+ye+") rotate("+te*(C?21:4)+"deg)",Z.style.opacity=M<0?0:(1-os(te))*h*(C?.65:1)}),z)return;const y=g>0?g:(P-1)*p;d.style.opacity=os((y-.038)/.093),d.style.transform="rotate(-6deg) scale("+(1+.84*h*(1-os((y-.02)/.12)))+")"}return{start:s,clear:i,advance:r}}const ia=new Map,Zf=new Map,V3=56;function Yf(e,t){return ia.delete(e),ia.set(e,t),ia.size>V3&&ia.delete(ia.keys().next().value),t}let s5=!1;function Qy(){var s,r;if(s5)return;s5=!0;const e="佛怒火莲",t=[...new Set("一佛指怒囚火天莲地二碎山河三灭生灵四破苍穹五动乾坤")].map(a=>[a,e.includes(a)?"lotus":"palm"]);for(const[a,c]of[...Qt.heaven.name].entries())t.splice(a*3+2,0,[c,"heaven"]);for(const[a,c]of Object.keys(Bp).entries())t.splice(a*3,0,[c,"dragonArmor"]);for(const{id:a,word:c}of G6)for(const f of c)t.push([f,a]);const o=new Set(Object.values(I2).map(a=>a.word).join(""));for(const[a,c]of[...o].entries())t.splice(a*2+1,0,[c,"geng"]);const n=((s=window.requestIdleCallback)==null?void 0:s.bind(window))||(a=>setTimeout(a,75)),i=a=>{ia.size>=V3||((!a||a.didTimeout||a.timeRemaining()>=5)&&Op(...t.shift()),t.length&&ia.size<V3&&n(i,{timeout:450}))};(r=document.fonts)==null||r.load("900 288px "+h4,"佛一"),n(i,{timeout:180})}const r0=416;function Lc(){const e=document.createElement("canvas");return e.width=e.height=r0,e}function Ep(e){let t=e.codePointAt(0)*42997;return()=>((t=Math.imul(t,1664525)+1013904223)>>>0)/4294967296}function Uc(e,t,o,n,i,s,r=1,a=0){e.fillStyle=i,e.globalAlpha=s,e.beginPath(),e.ellipse(t,o,n,n*r,a,0,Math.PI*2),e.fill()}function a5(e,t,o,n,i,s,r=1){e.save(),e.translate(t,o),e.scale(1,r);const a=e.createRadialGradient(0,0,.02,0,0,n);a.addColorStop(0,i),a.addColorStop(.49,i+"a4"),a.addColorStop(1,i+"00"),e.fillStyle=a,e.globalAlpha=s,e.fillRect(-n,-n,n*2,n*2),e.restore()}function Mc(e,t,o,n,i,s,r,a,c=36){const f=i-o,l=s-n,d=Math.hypot(f,l);for(let u=0;u<c;u++){const m=t()-.5,p=r*m,g=.64+.42*t(),v=l*p/d,k=-f*p/d;e.beginPath(),e.moveTo(o+v,n+k),e.quadraticCurveTo((o+i)*.5+v,(n+s)*.5+k+r*.19,o+f*g+v*.35,n+l*g+k*.35),e.lineWidth=.38+t()*r*.084,e.strokeStyle=a,e.globalAlpha=.22+.73*t(),e.stroke()}}const _y={一:"M-154 -4Q-119 3 91 -22Q133 -31 161 3Q164 12 143 14Q38 5 -113 28Q-144 24 -154 -4",剑:`
    M-73 -134Q-32 -130 -42 -110Q-92 -28 -164 -1Q-84 -87 -73 -134
    M-61 -97Q14 -102 17 -59Q6 -34 -61 -97
    M-98 -34Q-57 -37 -31 -49Q-11 -48 -9 -36Q-17 -27 -71 -18Q-94 -17 -98 -34
    M-132 7Q-75 17 -94 49Q-107 59 -132 7
    M-75 -2Q-34 -2 -42 35Q-54 52 -75 -2
    M-12 -16Q32 -7 19 8L-47 76Q-9 9 -12 -16
    M-148 79Q-113 89 8 46Q30 45 31 61Q-2 82 -109 113Q-136 115 -148 79
    M35 -74Q68 -66 63 -50L53 28Q48 56 31 31Q26 19 33 3Q44 -47 35 -74
    M93 -146Q144 -133 136 -106Q125 -93 126 94Q121 140 94 150Q73 115 29 92Q68 100 85 94Q110 -77 93 -146`,开:`
    M-118 -104Q-68 -95 65 -128Q98 -131 112 -113Q117 -101 94 -100Q42 -101 -83 -77Q-106 -77 -118 -104
    M-151 -9Q-113 4 107 -39Q141 -42 156 -17Q156 -10 130 -9Q42 -16 -115 24Q-135 22 -151 -9
    M-73 -88Q-20 -78 -36 -46Q-51 93 -156 136Q-54 30 -73 -88
    M25 -110Q79 -95 74 -75Q64 -57 59 97Q56 154 39 151Q26 144 22 110Q42 -61 25 -110`,天:`
    M-90 -112Q-51 -105 48 -128Q90 -132 98 -106Q68 -102 -48 -83Q-73 -82 -90 -112
    M-134 -22Q-107 -11 90 -52Q121 -52 134 -31Q139 -21 110 -22Q24 -22 -97 10Q-121 9 -134 -22
    M-20 -100Q37 -83 22 -57Q-4 88 -159 128Q-14 41 -20 -100
    M-6 0Q43 46 164 95L100 116Q71 120 48 93L-10 7`,门:`
    M-114 -144Q-25 -138 -45 -91Q-62 -68 -114 -144
    M-135 -73Q-87 -69 -96 -38Q-102 -8 -107 109Q-117 160 -141 113Q-148 98 -142 73Q-126 1 -135 -73
    M-39 -100Q2 -104 90 -130Q112 -141 146 -100C122 -68 147 72 130 116Q122 143 99 153Q85 120 26 87Q77 100 88 87Q100 45 90 -96Q14 -78 -4 -77Q-28 -78 -39 -100`},Bp={青:`
    M8 -147Q23 -183 50 -161Q75 -147 56 -121L31 -25L-10 -12Q27 -124 8 -147
    M-68 -106Q-36 -94 58 -122Q88 -130 101 -100Q88 -93 71 -92L-25 -69Q-54 -68 -68 -106
    M-40 -53Q-1 -58 47 -77Q77 -81 78 -62Q65 -57 -11 -35Q-29 -32 -40 -53
    M-155 0Q-133 8 -116 0Q71 -57 110 -44Q141 -39 157 -10L116 -12L130 -8Q63 -20 -14 0L-67 14L-31 1Q-97 22 -142 46Q-159 51 -155 0
    M-114 35Q-11 -13 90 -13Q35 -14 -62 18L-99 32L-82 21
    M-25 8Q15 18 2 53Q-17 102 -24 148L-28 128L-32 147Q-51 141 -49 111L-36 37
    M-29 24Q18 14 48 -3Q64 -12 92 13Q82 37 81 129Q77 179 44 166L7 129L40 138Q48 120 48 26Q12 40 -18 43
    M-19 69L32 48Q47 50 49 63L1 82L-14 79
    M-19 106Q13 85 41 84L50 95Q8 119 -19 106`,天:`
    M-69 -115Q-41 -110 16 -134Q51 -151 80 -124Q90 -113 68 -109L-29 -83Q-62 -85 -69 -115
    M-112 -28Q-72 -21 53 -65Q84 -73 107 -44Q115 -33 87 -31Q46 -30 -14 -12L-86 9Q-101 5 -112 -28
    M-18 -98Q38 -108 26 -69Q-8 88 -111 121Q-138 128 -155 100Q-116 116 -65 43L-84 76Q-32 14 -18 -98
    M-8 -5Q22 22 88 81Q112 104 165 126L111 127L132 132Q90 145 62 120Q28 83 -8 -5`,化:`
    M-70 -149Q-20 -129 -42 -98Q-98 -23 -156 -2L-145 -16L-166 -4Q-76 -104 -70 -149
    M-93 -52Q-58 -48 -61 -10Q-75 62 -82 122Q-108 144 -118 108Q-117 78 -96 15L-93 69Q-88 8 -93 -52
    M87 -103Q142 -71 103 -47Q33 2 -47 21Q58 -49 87 -103
    M-1 -126Q53 -111 40 -71Q1 73 49 89Q87 99 125 86Q145 80 148 17L153 51L156 38Q173 110 163 115Q139 144 56 132Q-35 122 -12 -6Q9 -116 -1 -126`,龙:`
    M-144 -50Q-98 -38 41 -73Q72 -80 93 -52Q79 -47 28 -40L-86 -12Q-118 -7 -144 -50
    M-38 -139Q-25 -169 7 -135Q28 -122 4 -86Q-72 88 -154 133L-114 83L-141 106Q-38 -34 -38 -139
    M10 -36Q52 -38 39 -7Q-11 100 43 101Q140 106 152 3L154 36L163 13Q169 101 155 118Q135 143 43 139Q-60 132 2 2
    M65 -7Q112 -10 98 18Q40 71 -85 100Q55 23 65 -7
    M50 -128Q127 -132 123 -100Q116 -69 50 -128`,诀:`
    M-126 -123Q-43 -127 -68 -73Q-79 -57 -126 -123
    M-153 -28Q-138 -20 -99 -48Q-65 -61 -71 -25L-96 48L-40 19Q-76 65 -103 103Q-135 109 -132 71Q-110 18 -110 -15Q-140 6 -153 -28
    M-44 -75Q-28 -69 61 -98Q89 -116 113 -83Q94 -62 81 -4L47 1L65 -67L-18 -48Q-44 -48 -44 -75
    M-60 3Q-35 7 105 -26Q136 -35 152 -1Q109 -7 -27 29Q-47 30 -60 3
    M12 -158Q24 -177 57 -147Q61 -140 49 -114Q21 105 -107 144Q-3 74 12 -158
    M20 24Q61 58 143 110L158 143L137 137L148 150Q106 146 74 114Q28 52 20 24`};let Fy,Wy,Gf;function Ey(e,t,o){const n=t==="lotus",i=t==="dragonArmor",s=Fy??(Fy=Lc()),r=s.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,r0,r0),r.save(),r.save(),r.translate(r0*.5,r0*.5),r.transform(1,-.052-o()*.048,-.052-o()*.06,1,0,0),r.fillStyle=r.strokeStyle="#000";const a=t==="dragonArmor"?Bp:t==="heaven"||t==="geng"?_y:null;if(a!=null&&a[e])for(const p of a[e].trim().split(`
`))r.fill(new Path2D(p));else{r.font=(n?"600 264px ":"900 288px ")+h4,r.lineJoin="round",r.textAlign="center";const p=r.measureText(e),g=(p.actualBoundingBoxAscent-p.actualBoundingBoxDescent)*.5,v=(p.actualBoundingBoxLeft-p.actualBoundingBoxRight)*.5;r.lineWidth=n?3.25:8.26,r.fillText(e,v,g),r.strokeText(e,v,g)}r.restore();const f=r.getImageData(0,0,r0,r0).data;Gf??(Gf=r.createImageData(r0,r0));const l=Gf.data,d=n?.43:i?.56:1,u=new Float32Array(r0),m=new Float32Array(r0);for(let p=0;p<r0;p++)u[p]=d*(3.41*Math.sin(p*.051)+1.56*Math.sin(p*.19)+1.15*Math.sin(p*.31)),m[p]=d*(3.03*Math.cos(p*.055)+1.63*Math.sin(p*.22));for(let p=20;p<r0-20;p++)for(let g=20;g<r0-20;g++){const v=g+u[p]+(o()-.5)*3.9*d+.5|0,C=((p+m[g]+(o()-.5)*5.9*d+.5|0)*r0+v)*4+3;let q=f[C];q<32&&f[C-4*r0*3+24]>.01&&o()<.49&&(q=f[C-4*r0*3+24]*o()),l[(p*r0+g)*4+3]=q}r.putImageData(Gf,0,0);for(let p=0;p<155;p++){const g=49+o()*312,v=54+o()*296,k=((v|0)*r0+(g|0))*4+3;if(l[k]<70)continue;const C=(n?16:i?23:42)*(.49+o()**3),q=o()>.35;Mc(r,o,g,v,g+C*(q?1:-1),v+C*(q?-.47:.69),6+o()*9,"#000",6)}r.globalCompositeOperation="destination-out";for(let p=0;p<(n?72:i?38:176);p++){const g=42+o()*285,v=49+o()*309,k=28+o()**2*120,C=o(),q=C>.38?1:C>.19?.31:-.69,z=C>.38?-.27:C>.19?.92:1;r.strokeStyle="#000",r.globalAlpha=(.11+.48*o())*(i?.48:1),r.lineWidth=.43+o()**3*2.7,r.beginPath(),r.moveTo(g,v),r.quadraticCurveTo(g+.58*q*k,v+z*k*.46+4,g+q*k,v+z*k),r.stroke()}for(let p=0;p<670;p++)Uc(r,54+o()*310,46+o()*311,.21+1.86*o()**4,"#000",.68*o());return r.restore(),s}function Op(e,t){var b;const o=t==="lotus",n=t==="geng",i=t==="dragonArmor",s=(b=Ui[t])==null?void 0:b.page,r=s||t==="heaven"||n||t==="dawn"||t==="still"||t==="tide",a=e+(s||t);if(ia.has(a))return Yf(a,ia.get(a));const c=Ep(e),f=Ey(e,t,c),l=Lc(),d=l.getContext("2d"),u=i?"#061221":n?"#042320":r?"#061525":o?"#071f2c":"#ffedd6",m=o?"#093844":"#120d07";for(let x=0;x<14;x++)a5(d,102+c()*202,104+c()*208,63+c()*86,u,(o?.17:.101)*c()+.042);if(a5(d,207,210,205,u,r?.48:o?.5:.32),r){const x=42+146*c();Mc(d,c,31,315,365,x,153,"#0917243c",48),Mc(d,c,79,337,396,x+43,83,"#2d171136",20),Mc(d,c,23,255,351,x-47,24,"#fff0bd62",7)}const p=d.createRadialGradient(208,208,146,208,208,207);p.addColorStop(0,"#fff"),p.addColorStop(1,"#fff0"),d.globalCompositeOperation="destination-in",d.globalAlpha=1,d.fillStyle=p,d.fillRect(0,0,r0,r0),d.globalCompositeOperation="source-over";for(let x=0;x<70;x++){const P=c()*Math.PI*2,w=94+c()**2*85,h=208+Math.cos(P)*w,y=208+Math.sin(P)*w;Uc(d,h,y,1.2+c()**6*11,i?"#071828":o?"#b8fff6":x%3?"#1a1309":"#edc680",.17+.78*c(),.15+.86*c(),P)}const g=Wy??(Wy=Lc()),v=g.getContext("2d"),k=(x,P,w)=>{v.globalCompositeOperation="source-over",v.clearRect(0,0,r0,r0),v.drawImage(f,0,0),v.globalCompositeOperation="source-in";const h=v.createLinearGradient(168,72,211,327);h.addColorStop(0,x),h.addColorStop(.49,P),h.addColorStop(1,w),v.fillStyle=h,v.fillRect(0,0,r0,r0)};i?k("#050d15","#000a0d","#080f1f"):n?k("#092220","#063328","#021214"):r?k("#1e1913","#552909","#120b05"):k(o?"#104353":"#c68930",o?"#053748":"#ffecaf",o?"#079eaa":"#ad711e"),d.save(),d.globalAlpha=1,d.shadowBlur=o||i?14:8,d.shadowColor=i?"#00111b":r?"#100f18e6":o?"#47d1d9c4":"#ffe3a4d8";for(const[x,P]of[[-1,-2],[1,3],[-3,2],[3,0]])d.drawImage(g,x,P);d.restore(),i?k("#fff","#fff","#eaffff"):s==="realm"?k("#86cdea","#ffffed","#7bedfa"):s==="martial"?k("#ffefc4","#fffad7","#eb775d"):n?k("#ffbf43","#fff6bc","#4eedbd"):r?k("#ffbe50","#fff4c2","#e49723"):k(o?"#f6ffff":"#141211",o?"#defcff":"#050607",o?"#8fe6ef":"#251a10"),d.globalAlpha=1,d.drawImage(g,0,0);const C=(s||t)+e.codePointAt(0)%3;if(Zf.has(C))return Yf(a,{paper:l,scatter:Zf.get(C)});const q=Lc(),z=q.getContext("2d"),T=i?"#fff":o?"#befff9":"#ffdf97";for(let x=0;x<103;x++){const P=c()*Math.PI*2,w=80+c()*106,h=208+Math.cos(P)*w,y=208+Math.sin(P)*w,A=1+c()**5*11;Uc(z,h,y,A,o||x%4?T:m,.45+.52*c(),.14+.45*c(),P)}for(let x=0;x<9;x++){const P=c()*Math.PI*2;Mc(z,c,208+45*Math.cos(P),208+45*Math.sin(P),208+185*Math.cos(P),208+185*Math.sin(P),7,T,5)}return Zf.set(C,q),Yf(a,{paper:l,scatter:q})}function By(e,t){const{paper:o,scatter:n}=Op(e,t),i=document.createDocumentFragment();for(const[s,r]of[[o,"ink-glyph"],[n,"splash"]]){const a=s.parentNode?Lc():s;a.className=r,a!==s?a.getContext("2d").drawImage(s,0,0):a.removeAttribute("style"),i.append(a)}return i}function Oy(){const e=document.createElement("canvas");e.width=e.height=168;const t=e.getContext("2d"),o=Ep("海"),n=t.createLinearGradient(0,0,168,168);n.addColorStop(0,"#9e2218"),n.addColorStop(.5,"#c33823"),n.addColorStop(1,"#a71a0d"),t.fillStyle=n,t.fillRect(4,4,160,160),t.strokeStyle="#ffe2b4",t.lineWidth=5,t.strokeRect(11,11,146,146),t.lineWidth=3.6,t.strokeRect(16,16,136,136),t.fillStyle="#fff1c8",t.font="bold 61px "+h4,b5(t,84,86,32);for(let i=0;i<940;i++)Uc(t,4+o()*160,4+o()*160,.24+o()**4*2.52,o()>.53?"#ffedbb":"#8a1506",o()*.63);t.globalCompositeOperation="destination-out";for(let i=0;i<280;i++)Uc(t,4+o()*160,4+o()*160,.35+1.84*o(),"#000",o());return e}function Ky(){const e=document.getElementById("recite"),t=Ry(e);let o;function n(){o=null,t.clear(),e.classList.remove("run")}function i(r,a){var l;if(r==="nine"||r==="rift")return;const c=a||Qt[r];n();const f=r==="heaven"?c.name:c.word.replace(/[\s·]/g,"");if(e.querySelector("strong").textContent=f,e.querySelector("span").textContent=c.name,e.classList.toggle("earthSeal",r==="palm"),e.classList.toggle("blueFlame",r==="lotus"),c.ink||(l=Qt[r])!=null&&l.ink){t.start(r,f,c);return}e.style.setProperty("--duration",(c.life||1.32)+"s"),e.offsetWidth,e.classList.add("run")}function s(r,a=!1){const c=Mp(r);if(!c){o&&n();return}const{key:f,time:l}=c,d=I2[f];if(l>d.life+1.34){o&&n();return}o!==f&&(n(),o=f,e.classList.remove("earthSeal","blueFlame"),e.querySelector("strong").textContent=d.word,e.querySelector("span").textContent="大庚剑阵",t.start("geng",d.word,d)),t.advance({kind:"geng",phase:l/d.life,age:Math.max(0,l-d.life),dim:a?.5:1})}return{play:i,clear:n,cancelInk:t.clear,advance:t.advance,geng:s}}const{PI:Ls,sin:t0,cos:Uo,abs:b2,max:Vc,min:k2,pow:Dc}=Math,{smoothstep:i1,lerp:Ic}=De,No=(e,t,o)=>new Ce(e,t,o),Ya=e=>new ao(e),na=0,Hy=1,Ci=2,Ki=3,Uy=4,Ny=5,Rc=6,Mo=858666,ea=1978438,ji=3623274,Hi=396051,Va=16774889,hc=12372438,Fa=7899814,Xf=8865827,Wa=13734457,zc=16767875,g4=[-1,1],Zy=`
uniform vec4 motion;
attribute vec3 tint;
attribute vec3 part;
varying vec3 N,V,Tint;
varying vec2 st;
varying float kind;
void main(){
  float t=motion.x, speed=motion.y, leap=motion.z, bank=motion.w;
  kind=part.x;
  vec3 p=position;
  float wave=t*2.05+part.z-p.z*.96;
  float wind=part.y;
  if(wind>0.){
    float side=sign(p.x);
    p.x+=wind*(.21*sin(wave)-bank*.89-side*(speed*.44+leap*.66));
    p.y+=wind*(.28*cos(wave*.87)+.12*sin(wave*1.86)+.16*speed+bank*.28*side);
    p.z+=wind*(.65*speed+.94*leap+.11*sin(wave));
    // Keep the tallest strands outside the rider's sightline in a bank.
    p.x=side*max(side*p.x,1.24*smoothstep(-.32,.08,p.y));
  }
  float jaw=(1.-smoothstep(-4.,-1.,p.z))*(1.-smoothstep(-2.7,-1.4,p.y));
  p.y-=jaw*(.033*sin(t*2.18)+.065*leap);
  vec4 eye = modelViewMatrix*vec4(p,1.);
  V=-eye.xyz;
  N=normalMatrix*normal;
  Tint=tint;
  st=uv;
  gl_Position=projectionMatrix*eye;
}
`,Yy=`
uniform vec4 motion;
varying vec3 N,V,Tint;
varying vec2 st;
varying float kind;
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight { vec3 direction; vec3 color; };
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
#endif
float grain(vec2 uv){
  vec3 h=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
}
float brushed(vec2 uv){
  vec2 i=floor(uv),f=fract(uv);
  f=f*f*(3.-2.*f);
  return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),
             mix(grain(i+vec2(0.,1.)),grain(i+1.),f.x),f.y);
}
void main(){
  vec3 v=normalize(V), n=normalize(N);
  if(dot(n,v)<0.) n=-n;
  vec3 up=vec3(viewMatrix[1]);
  vec3 l=normalize(mat3(viewMatrix)*vec3(-.68,.84,.45));
  vec3 sun=vec3(1.15,.98,.78);
  #if NUM_DIR_LIGHTS > 0
    l=directionalLights[0].direction;
    sun=directionalLights[0].color*.29;
  #endif
  float d=max(0.,dot(n,l));
  float h=max(0.,dot(n,normalize(l+v)));
  float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float sky=.5+.5*dot(n,up);
  float fine=1.-smoothstep(5.,21.,length(V));
  float t=motion.x, leap=motion.z;
  vec3 base=Tint*(vec3(.29,.34,.43)+.37*sky+sun*d);
  vec3 metal=vec3(1.2,.74,.31);
  vec3 c=base;
  if(kind<1.5){
    if(kind>.5){
      float tip=smoothstep(.966,1.,st.y);
      vec2 q=vec2(abs(2.*st.x-1.)*(1.+.5*st.y),st.y);
      float patina=.5, fleck=0.;
      if(fine>0.){
        patina=mix(.5,brushed(q*vec2(14.,7.)),fine);
        fleck=brushed(vec2(q.x+.04*patina,q.y)*vec2(37.,18.));
      }
      float ridge=pow(1.-min(1.,q.x),8.);
      c*=.26+.36*st.y+.12*sin(st.x*3.14159)+.43*patina;
      c+=vec3(.17,.39,.72)*(.16*edge+.29*pow(h,27.)+.075*ridge)*mix(.38,1.,sky);
      c+=sun*(.09+.55*patina*fine)*pow(h,92.);
      c+=fine*(.021*patina+.088*smoothstep(.71,.91,fleck))*vec3(.21,.39,.61);
      c+=mix(vec3(.06,.14,.23),metal,.54+.23*leap)*tip*(.44+.71*edge+leap*.31);
    }else{
      c+=vec3(.14,.26,.41)*(.12*edge+.19*pow(h,38.))+.062*sun*pow(h,96.);
    }
  }else if(kind<3.5){
    float phi=6.2831853*st.x;
    float line=phi*13.+2.61*sin(2.*phi+st.y*8.)+.91*sin(5.*phi-st.y*12.);
    float fibre=1.-smoothstep(7.,32.,length(V));
    float groove=fibre*(.53*sin(line)+.30*sin(line*3.)+.17*fine*sin(line*7.));
    float streak=mix(.5,brushed(vec2(line*.87,st.y*6.)),fibre);
    if(kind<2.5){
      float strand=.5+.5*sin(4.*phi+3.*st.y+groove*.7);
      c*=.57+.33*groove+.34*streak+.27*strand;
      c+=vec3(.67,.76,.89)*(.28*edge+.26*pow(h,16.)+.11*strand*strand);
    }else{
      float band=.5+.5*sin(5.*phi+3.*st.y+groove*.53);
      c*=.07+.41*sky*sky+.28*groove+.26*streak;
      c+=metal*(.028+.33*edge+.22*pow(h,9.)+.17*leap+.12*band);
      c+=vec3(1.48,1.25,.86)*(1.23*pow(h,46.)+fibre*(.82*pow(streak,6.)+.50*pow(band,14.)+.48*pow(abs(groove),4.)));
    }
  }else if(kind<4.5){
    vec2 q=vec2((st.x+.11)*1.78,st.y);
    float r=length(q);
    float a=atan(q.y,q.x+.0001);
    float rays=.5+.28*sin(a*44.+r*3.)+.22*sin(a*83.-r*5.);
    c=mix(vec3(4.,2.1,.29),vec3(1.55,.38,.02),smoothstep(.23,1.,r))*(.79+.44*rays+.53*leap);
    c*=1.-.89*smoothstep(.92,1.78,r);
    c=mix(vec3(.008,.012,.019),c,smoothstep(.79,.94,abs(q.x)*4.6+q.y*q.y*1.32));
    vec2 glint=q-vec2(-.23,.35);
    c+=vec3(4.,3.8,3.)*exp(-110.*dot(glint,glint));
    float k=mod(t,8.7);
    float shut=smoothstep(6.,6.14,k)*(1.-smoothstep(6.22,6.49,k))*(1.-leap);
    float lid=abs(st.y+.17*shut)-(1.-shut)*pow(max(0.,1.-st.x*st.x),.68);
    c=mix(c,vec3(.008,.018,.031),smoothstep(-.09,.02,lid));
  }else if(kind<5.5){
    c*=.59;
    c+=metal*(.31+leap*.73)+.39*edge;
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Gy(){const e=[],t=[],o=[],n=[],i=[],s=[];function r(l,d,u,m,p,g=0,v=0){e.push(l.x,l.y,l.z);const k=d.isColor?d:Ya(d);t.push(k.r,k.g,k.b),o.push(m,p),n.push(u,g,v)}function a(l,d,u,m=!1){const p=e.length/3,g=d+(m?0:1);for(let v=0;v<=l;v++)for(let k=0;k<g;k++){if(u(k/d,v/l),v===l||k===d)continue;const C=p+v*g+k,q=p+v*g+(k+1)%g;i.push(C,q,q+g,C,q+g,C+g)}}function c(l,d,u=na,m=1,p=0,g=0,v=8,k=(l.length-1)*4){const C=new W5(l.map(A=>No(...A))),q=d.map(Ya),z=new Qo;let T,b,x,P,w,h;const y=u===Ci||u===Ki;if(y)for(let A=0;A<=k;A++)s.push(e.length/3+A*(v+1),v);a(k,v,(A,S)=>{if(!A){const V=C.getTangent(S);P=C.getPoint(S),T?b.applyQuaternion(z.setFromUnitVectors(T,V)):b=No().crossVectors(V,b2(V.y)>.95?No(0,0,1):No(0,1,0)).normalize(),T=V,x=No().crossVectors(V,b);const D=S*(l.length-1),Q=k2(l.length-2,Math.floor(D));w=Vc(.001,Ic(l[Q][3],l[Q+1][3],D-Q));const _=S*(q.length-1),F=k2(q.length-2,Math.floor(_));h=q[F].clone().lerp(q[F+1],_-F)}const M=A*2*Ls,j=u===Ki?w*(1+.06*t0(5*M+S*4)):w,$=P.clone().addScaledVector(b,j*Uo(M)).addScaledVector(x,j*m*t0(M));r($,h,u,A,S,p*S*S,g)},!y)}function f(){const l=new _t;for(const[p,g,v]of[["position",e,3],["tint",t,3],["part",n,3],["uv",o,2]])l.setAttribute(p,new Oe(g,v));l.setIndex(i),l.computeVertexNormals();const d=l.getAttribute("normal"),u=No(),m=No();for(let p=0;p<s.length;p+=2){const g=s[p],v=g+s[p+1];u.fromBufferAttribute(d,g).add(m.fromBufferAttribute(d,v)).normalize(),d.setXYZ(g,u.x,u.y,u.z),d.setXYZ(v,u.x,u.y,u.z)}return l.computeBoundingSphere(),l.boundingSphere.radius+=2.2,l}return{grid:a,vertex:r,sweep:c,finish:f}}const In=[[-5.55,.008,-2.33,-2.35],[-5.47,.54,-1.99,-2.77],[-5.21,.93,-1.72,-3.02],[-4.88,1.09,-1.67,-3.18],[-4.37,1.13,-1.79,-3.32],[-3.74,1.1,-1.6,-3.39],[-3.1,1.22,-1.23,-3.4],[-2.48,1.45,-.74,-3.55],[-1.86,1.78,-.29,-3.76],[-1.18,2.04,-.09,-3.89],[-.52,2.16,-.08,-4.02],[.22,2.19,-.09,-4.1],[1.1,2.13,-.12,-4.11],[1.78,2,-.21,-3.98],[2.44,1.76,-.51,-3.76],[2.56,.01,-2,-2.07]];function Xr(e,t,o=0){let n=0;for(;n<In.length-2&&In[n+1][0]<e;)n++;const i=In[Vc(0,n-1)],s=In[n],r=In[n+1],a=In[k2(In.length-1,n+2)],c=(e-s[0])/(r[0]-s[0]),f=v=>Ic(s[v],r[v],c*c*(3-2*c))+.5*c*(1-c)*((r[v]-i[v])*(1-c)-(a[v]-s[v])*c),l=f(1),d=f(2),u=f(3),m=t0(t)*(l+o),p=Ic(u,d,.5+.5*Uo(t))+o*Uo(t),g=(1-i1(b2(m),.8,1.51))*i1(e,-2,-1.18)*(1-i1(e,.75,1.93))*i1(Uo(t),.4,.78);return No(m,Ic(p,-.046+o*.55,g),e)}function Xy({grid:e,vertex:t,sweep:o}){e((In.length-1)*4,48,(s,r)=>{const a=r*(In.length-1),c=k2(In.length-2,Math.floor(a)),f=2*Ls*s,l=Ic(In[c][0],In[c+1][0],a-c),d=Ya(Mo).lerp(Ya(8491932),.8*i1(-Uo(f),.63,.98));t(Xr(l,f),d,na,s,r)},!0);for(let s=0;s<16;s++){const r=-4.96+.433*s;for(let a=-6;a<=6;a++){const c=(a+(s%2?.5:0))*.29;if(b2(c)>.8&&r>-3.28&&r<-.8)continue;const f=Ya(ea).lerp(Ya(ji),.38+.21*Uo(s*3.43+a*5.21));e(4,6,(l,d)=>{const u=l*2-1,m=c+u*(.143+.06*t0(d*Ls)),p=r+d*(.77-.37*Dc(b2(u),1.45)),g=.006+.076*d+.055*t0(d*Ls)-.03*u*u,v=f.clone().multiplyScalar(.51+.63*d);t(Xr(p,m,g),v,Hy,l,d)})}}for(const s of g4){const r=[],a=[];for(let c=0;c<=15;c++){const f=c/15,l=-5.5+4.22*f,d=s*(1.96-.08*t0(f*Ls*2)-.17*Dc(f,4)),u=Xr(l,d,.073);r.push([...u.toArray(),.042+.021*t0(Ls*f)]),a.push([...Xr(l,d+s*.108,.049).toArray(),.069+.048*t0(Ls*f)])}o(r,[Hi,Hi,Mo],Rc,1,0,0,7,31),o(a,[Mo,ea,Fa,Mo],na,.83,0,0,7,31)}const n=[],i=Xr(-5.5,1.96,.073);for(let s=-5;s<=5;s++){const r=i.x*s/5;n.push([r,i.y+.028*(1-s*s/25),-5.57+.07*s*s/25,.044])}o(n,[Hi,Hi],Rc,1,0,0,7,11);for(const s of[-1.19,.83]){const r=s<0?.225:.15,a=r*1.53,c=[No(0,.016,s-a),No(r,.01,s),No(0,.016,s+a),No(-r,.01,s)];for(let f=0;f<4;f++)e(1,1,(l,d)=>{const u=c[f].clone().lerp(c[(f+1)%4],l).lerp(No(0,.092,s),d);t(u,d?zc:Wa,Ki,l,d)})}}function Jy({grid:e,vertex:t,sweep:o},n){const i=(a,...c)=>o(a.map(([f,l,d,u])=>[f*n,l,d,u]),...c);function s(a,c,f){return No(n*(1.72+.425*a+.81*f),-1.59+.21*a+.249*c,-2.06+.56*a-.58*f)}for(const a of[!0,!1])e(10,22,(c,f)=>{const l=2*c-1,d=(2*f-1)*Dc(Vc(0,1-l*l),.68),u=1-l*l-d*d;a?t(s(l*1.38,d*1.72,-.08+.14*u),Hi,Rc,l,d):t(s(l,d,.062+.103*u),Wa,Uy,l,d)});for(const a of g4){const c=[];for(let f=0;f<=10;f++){const l=f/5-1,d=a*Dc(Vc(0,1-l*l),.68);c.push([...s(l,d,.069).toArray(),(a>0?.06:.034)*(1-.49*Dc(l,6))])}o(c,[Mo,Hi,Mo],Rc,1,0,0,7,17)}i([[1.05,-1.86,-2.67,.04],[1.57,-1.97,-2.12,.057],[2.05,-1.71,-1.5,.044],[2.45,-1.27,-.6,0]],[Xf,Wa,Xf],Ki,.73),i([[.92,-1.46,-2.6,.19],[1.36,-1.32,-2.3,.265],[1.78,-.92,-1.84,.31],[2.13,-.69,-1.18,.36],[2.36,-.4,-.27,.23],[2.65,-.04,.44,0]],[Mo,ea,ji,Mo],na,.86);for(let a=0;a<6;a++){const c=a*.085;i([[1.2,-1.45,-2.71,.018],[1.52+c*.36,-1.26+c*.35,-2.51,.096],[1.86+c*.49,-.82+c*.36,-2.04,.135],[2.15+.85*c,-.57+c*.57,-1.35,.14],[2.34+c,-.45+c*.89+.17*t0(a*2),-.71,.079],[2.76+c*.79,-.25+c*.46+.37*t0(a),.98+.38*t0(3*a),0]],[Fa,hc,Va],Ci,.68,.26,a)}for(let a=0;a<3;a++){const c=-1.42-a*.48;i([[1.57,c-.78,-2.02+a*.11,.055],[1.98,c-.33,-1.26,.225],[2.26,c,-.51,.31],[2.57,c+.02,.54,.235],[2.95,c+.41,1.46+.39*Uo(a),0]],[Mo,ea,ji,Mo],na,.7),i([[1.75,c-.63,-1.8+a*.12,.02],[2.19,c-.37,-1.25,.034],[2.44,c+.04,-.49,.037],[2.74,c+.09,.49,.026],[2.95,c+.41,1.46+.39*Uo(a),0]],[ea,ji,a===2?Wa:Fa],na)}for(let a=0;a<3;a++){const c=-2.12-a*.18;i([[1.03,c-.22,-3.66,.03],[1.21,c-.18,-3.15,.089],[1.47,c-.09,-2.56,.151],[1.75,c,-2.07,.164],[1.94,c-.06,-1.58,.118],[2.18,c+.18,-.91,0]],[Mo,ea,ji,Mo],na,.69)}e(7,18,(a,c)=>{const f=Uo(a*2*Ls)*c,l=t0(a*2*Ls)*c,d=[0,.013,.036,.084,.15,.2,.1,-.18][Math.round(c*7)],u=No(n*(.89+.181*f+.66*d),-2.04-.141*f+.16*l+.59*d,-5.1+.39*l-.43*d),m=Ya(ea).lerp(Ya(6586514),i1(u.y,-2.2,-1.8));t(u,c<.67?Hi:c<.73?m:c<.87?ea:Mo,Rc,a,c)},!0),i([[.64,-1.81,-5.33,.04],[.85,-1.77,-5.01,.079],[1.05,-1.94,-4.64,.095],[1.05,-2.09,-4.18,.08],[1.04,-1.99,-3.32,.03],[1.26,-1.69,-2.59,0]],[Mo,ji,ea,Mo],na,.76);const r=[Xf,Wa,zc,Wa,zc];i([[1.29,-.48,-.28,.46],[1.69,.11,.03,.351],[2.11,.48,.61,.32],[2.77,.69,1.52,.299],[3.39,.96,2.44,.241],[4.05,1.36,3.78,.182],[4.8,1.46,5.35,.098],[5.27,1.17,6.46,0]],r,Ki,.96,0,0,13,36),i([[2.45,.51,1.14,.217],[2.72,.89,1.32,.249],[2.87,1.39,1.48,.16],[3.28,1.68,1.75,0]],r,Ki,.85,0,0,11,15),i([[1.78,.22,.32,.117],[1.96,.75,.47,.127],[2.26,1.04,.61,0]],r,Ki,.91,0,0,9,11),i([[1.88,-1.34,-.16,.22],[2.4,-.68,.41,.3],[2.71,-.42,1.11,.32],[3.02,-.25,1.8,0]],[Mo,ji,Mo],na,.48),i([[.78,-2.44,-5.06,.04],[1.37,-2.22,-4.8,.041],[2.26,-1.97,-4.4,.034],[3.32,-2.13,-3.58,.032],[4.34,-2.01,-2.65,.029],[5.02,-1.18,-1.14,.024],[5.55,-.61,.94,.019],[6.18,-1.88,4.44,.012],[6.28,-2.27,6.58,0]],[Wa,zc,Wa,zc],Ny,1,1.3,1.1*n,7,46);for(let a=0;a<4;a++){const c=a*.14;i([[1.36+c,-.55-c,-1.55,.015],[1.4+c,-.12-c,-1.01,.135],[1.71+c,-.05-c,-.24,.155],[2.32+c,.17-c+.19*Uo(a*1.3),.81,.121],[3.13+c,.35-c+.33*t0(a),2.28+.18*a,.054],[3.9+.21*a,.32+.34*t0(a*2),3.27+.26*a,0]],[Fa,hc,Va],Ci,.81,.55,3+a*.54,6,16)}for(let a=0;a<5;a++){const c=a*.105;i([[1.02+c,-.46,-1.11,.01],[1.28+c,-.26,-.68,.073],[1.43+c,-.12+.11*Uo(a),.18,.104],[1.64+c,.035+.16*t0(a),1.08,.087],[2.09+c,.28+.16*Uo(a*2.25),1.98,.062],[2.84+c,.43+.22*t0(a),3.27+.22*a,0]],[Fa,hc,Va],Ci,.7,.49,4+a*.83,6,19)}for(let a=0;a<18;a++){const c=a/17*2.23+.56,f=Xr(-.43+.37*Uo(a*2.72),c),l=.54+.49*t0(a*5.3),d=6.65+1.72*Uo(a*2.81)+.73*t0(a),u=a*1.89+n,m=[[f.x*.89,f.y,f.z,.06]];for(let p=1;p<7;p++){const g=p/6,v=2.21+.93*t0(Ls*g*.94)+g*l+.33*t0(u+7*g),k=Vc(1.64,v*t0(c)+.71*g),C=-2.12+v*Uo(c)+g*(.77*t0(a*6.8-6*g)+.25);m.push([k,C,f.z+d*g,[0,.345,.407,.34,.21,.084,0][p]])}i(m,[4675958,Fa,a%3?hc:Va,Va],Ci,.75,.95,u,8,21),i(m.map(([p,g,v,k],C)=>[p+.33*t0(C*.47)+C*.043,g+.29*t0(C+u),v+C*.145,k*(a%2?.145:.215)]),[Fa,Va,Va],Ci,.8,1.1,u+.5,5,18)}for(let a=0;a<7;a++){const c=a/6;i([[.22+.61*c,-2.77-.22*c,-5.27+.78*c,.053],[.39+.58*c,-3.22,-4.82+.77*c,.12],[.5+.97*c,-3.54,-4.36+.93*c,.21],[.62+1.18*c,-3.75-.48*c,-3.67+1.19*c,.189],[.91+1.41*c,-3.96-.33*c+.18*t0(a*7.9),-2.88+1.48*c,.105],[1.01+1.55*c,-3.89+.41*t0(a*7.9),-1.47+1.81*c,0]],[Fa,hc,Va],Ci,.78,.58,a*.89,7,18)}}function ew(e){const t=Gy();Xy(t);for(const r of g4)Jy(t,r);const o=U3.clone(N3.lights),n=new or(0,0,0,0);o.motion={value:n};const i=new st({uniforms:o,vertexShader:Zy,fragmentShader:Yy,lights:!0,side:Je}),s=new wt(t.finish(),i);return s.name="照夜 · 额鳞与双角",e.add(s),(r,a=0,c=0,f=0)=>{n.set(r,a,c,f)}}const{sin:Da,cos:Ur,PI:tw,exp:Vi,min:i5,max:Ia}=Math,{smoothstep:V0,lerp:Ti}=De,Ra=()=>new Ce,sa=75,c0=60,Jf=sa/c0,gc=1,ow=36,Nr=8,nw=130,sw=155,r5=e=>sa*e+ow*e**3;function tr(e){const t=Vi(-((e-.13)**2)/.009),o=Vi(-((e-.61)**2)/.008);return 1.88+t*.55+o*.22-.94*e-.79*e**3}function aw(){const e=Array.from({length:Math.ceil(r5(1+Nr/c0)/gc)+2},()=>new Qo),t=new Float32Array(e.length),o=Array.from({length:c0+1},Ra),n=o.map(()=>new Ce(0,0,1)),i=Array.from({length:c0+Nr+1},Ra),s=new Float32Array(c0+1),r=Ra(),a=new Qo,c=new Qo,f=new Qo,l=new Qo,d=Ra(),u=Ra(),m=Ra(),p=Ra(),g=Ra();let v=0,k=0,C=!1,q=0,z=0,T=0;function b(P,w){const h=Ia(0,(P-k)/gc),y=Math.floor(h),A=(v+e.length-y)%e.length,S=(A+e.length-1)%e.length;return w.slerpQuaternions(e[A],e[S],h-y),Ti(t[A],t[S],h-y)}function x(P,w,h,y,A,S,M,j=0){const $=r.distanceTo(P),V=!C||$>115;if(g.set(0,0,1).applyQuaternion(w),c.copy(w),V){for(const se of e)se.copy(w);T=0,z=Math.abs(S),t.fill(z),v=k=0,C=!0}else{m.subVectors(r,P).normalize();const se=V0($/Ia(h,1e-6),2,84)*V0(m.dot(g),-.4,.7);se>0&&c.premultiply(f.setFromUnitVectors(g,m)).slerp(w,1-se);const ze=a.angleTo(c)/Ia(h,1e-6),we=Ti(z,Ia(Math.abs(S),V0(ze,.65,3.7)),1-Vi(-h*6)),fe=Ia(h*nw,i5($,h*sw));for(let N=gc-k;N<=fe;N+=gc)v=(v+1)%e.length,e[v].slerpQuaternions(a,c,N/fe),t[v]=Ti(z,we,N/fe);z=we,k=(k+fe)%gc}r.copy(P),a.copy(c),l.copy(w).invert();const D=t2(A),Q=Ia(y,D),_=V0(Q,.02,.26),F=V0(Q,.6,1);T=Ti(T,j*_,1-Vi(-h*6));const B=V0(T,0,1),O=Ti(Ti(4.8,3.2,V0(Q,.25,.63)),2.15,F);q+=h*tw*2/O;const K=(.67-.16*Q-.31*F)*(1-.78*D),Z=V0(A,0,.13)*(1-V0(A,.13,.31)),te=.82*Vi(-(((A-.34)/.084)**2))-.43*Z,ye=V?1:1-Vi(-h*(7+Q*20+D*18));o[0].set(0,-2.05,1.45),u.copy(o[0]).applyQuaternion(w).add(P);let le=-1/0;for(let se=1;se<=c0+Nr;se++){const ze=se/c0,we=V0(ze,0,.15),fe=V0(ze,.36,1),N=V0(ze,.62,1),ne=b(r5(ze),f);se<=c0&&(s[se]=ne);const ie=1-(.75-.4*fe)*ne;we<1&&f.slerp(w,1-we);const ue=q-ze*(10.7-2.8*Q),I=(1-_)*(.62*Da(7.1*ze)-.82*V0(ze,.62,1)),G=N*(.24+.22*ne)*Da(ue-1.85*ze),re=we*(ie*K*Da(ue)+(1-.75*ne)*I+G),oe=we*(K*.69*Ur(ue-.43)-T*(.02+.035*ne)*(1+F)-Z*.46*Da(11*ze)-N*te+.19*(1-_)*Da(8*ze+q*.46));p.set(Da(re)*Ur(oe),Da(oe)-.24*(1-we),Ur(re)*Ur(oe)).normalize().applyQuaternion(f);const pe=fe*(.12-.025*Q),H=i[se];V||!pe?H.copy(p):H.lerp(p,1-Vi(-h/pe)).normalize()}for(let se=1;se<=c0;se++){const ze=se/c0;p.set(0,0,0);for(let ne=Ia(1,se-Nr);ne<=se+Nr;ne++)p.addScaledVector(i[ne],Nr+1-Math.abs(se-ne));if(p.normalize().lerp(i[se],1-V0(ze,0,.2)).normalize(),B&&M&&se>1&&le<3){const ne=B*V0(ze,.12,.34)*(1-V0(le,1,3))*(.045+.91*V0(s[se],0,.77)),ie=De.clamp((le+tr(ze)+.4-u.y)/5,-.46,.18);p.setY(Ti(p.y,ie,ne)).normalize()}const we=n[se];we.lerp(p,ye).normalize();const fe=we.dot(g),N=.18+V0(ze,.68,1)*.14;if(fe<Ur(N)&&(we.addScaledVector(g,-fe),we.lengthSq()<1e-10&&we.set(0,1,0).cross(g),we.setLength(Da(N)).addScaledVector(g,Ur(N))),M){d.copy(u).addScaledVector(we,Jf),se%4===1&&(le=M(d));const ne=2.7*Ia(V0(se,1,8)*(1-V0(se,8,16)),1-V0(Math.abs(se-36),0,8)),ie=le+tr(ze)+.32+ne-d.y;if(ie>0){const ue=i5(.95,we.y+ie/Jf);we.setY(0),we.lengthSq()<1e-8&&we.set(0,0,1).applyQuaternion(w).setY(0),we.setLength(Math.sqrt(1-ue*ue)).setY(ue)}}u.addScaledVector(we,Jf),o[se].copy(u).sub(P).applyQuaternion(l),g.copy(we)}return o}return{update:x,reset(){C=!1}}}const{sin:Fn,cos:la,PI:Yl,min:k1,max:Kp}=Math,ot=(e,t,o)=>new Ce(e,t,o),Gl=2*Yl,M2=sa/c0,D3=5,I3=c0+D3,Hp=e=>k1(1.4,.86+.27*e),Xl=[12,16,20,24,28,32,36,40,44,48,52,56,60,63,65],iw=Xl.map(e=>e>c0?Hp(e-c0-1):tr(e/c0)),Qc=1583942,_c=529443,R3=3492197,c5=7423525,Q3=13669187,rw=16770210,Fc=[c5,Q3,rw,Q3,c5],cw=[6520210,11848410,16774889,14476011,7768737];function Up(){const e=[],t=[],o=[],n=[],i=new ao;function s(f,l,d=0,u=0){return e.push(f.x,f.y,f.z),i.setHex(l),t.push(i.r,i.g,i.b),n.push(d,u),e.length/3-1}function r(f,l,d,u){o.push(f,l,d,f,d,u)}function a(f,l,d,u=1,m=9,p=0,g=0){const v=e.length/3;let k=ot(1,0,0);for(let C=0;C<f.length;C++){const q=f[k1(f.length-1,C+1)].clone().sub(f[Kp(0,C-1)]).normalize();Math.abs(k.dot(q))>.99&&k.set(0,1,0);const z=ot().crossVectors(q,k).normalize();k.crossVectors(z,q).normalize();for(let T=0;T<m;T++){const b=Gl*T/m,x=f[C].clone().addScaledVector(k,la(b)*l[C]*u).addScaledVector(z,Fn(b)*l[C]),P=s(x,d[Math.round((1+Fn(b))*.5*(d.length-1))],p,g*C/(f.length-1)),w=v+C*m+(T+1)%m;C&&r(P-m,w-m,w,P)}}}function c(f=!1){const l=new _t;if(l.setAttribute("position",new Oe(e,3)),l.setAttribute("color",new Oe(t,3)),l.setAttribute("scaleMark",new Oe(n,2)),f){const d=[],u=[];for(let m=0;m<e.length/3;m++){const p=n[m*2+1]>0?I3:c0,g=De.clamp(e[m*3+2]/M2,0,p),v=k1(p-1,Math.floor(g));d.push(v,v+1,0,0),u.push(1-(g-v),g-v,0,0)}l.setAttribute("skinIndex",new Y8(d,4)),l.setAttribute("skinWeight",new Oe(u,4))}return l.setIndex(o),l.computeVertexNormals(),l}return{vertex:s,quad:r,sweep:a,finish:c}}function lw(){const{vertex:e,quad:t,sweep:o,finish:n}=Up(),i=106,s=22,r=(a,c,f=0)=>{const l=tr(De.clamp(c/sa,0,1))+f;return ot(l*Fn(a),l*la(a),c)};for(let a=0;a<=i;a++){const c=a*sa/i;for(let f=0;f<s;f++){const l=Gl*f/s,d=e(r(l,c),la(l)<-.68?6321025:_c),u=a*s+(f+1)%s;a&&t(d-s,d,u,u-s)}}for(let a=0;a<i;a++){const c=a*sa/i,f=k1(1,tr(c/sa)*.76);for(let l=-8;l<=8;l++){const d=l*Gl/s,u=c+Math.abs(l%2)*.35,m=Math.abs(l)===8||(a+3*l)%31===0,p=[[-.46,-.15,.008,_c],[-.58,.45,.058,Qc],[-.42,.82,.108,R3],[0,1.13,.153,m?Q3:4549e3],[.42,.82,.108,R3],[.58,.45,.058,Qc],[.46,-.15,.008,_c]],g=e(r(d,u+.46,.16*f),a%3?Qc:2702935);for(const[v,k,C,q]of p)e(r(d+v*Gl/s,u+k,C*f),q,C>.09?m?.82:.13:0);for(let v=1;v<7;v+=2)t(g,g+v+2,g+v+1,g+v)}for(let l=0;l<=10;l++){const d=Yl+(l-5)*.168,u=c+.21*la((d-Yl)*1.9),m=e(r(d,u),6913936);e(r(d,u+.29,.117*f),14276549),e(r(d,u+.76,.082*f),9610414),l&&(t(m-3,m-2,m+1,m),t(m-2,m-1,m+2,m+1))}if(a>2&&a%2===0){const l=(.85+.26*Fn(a*2.46)+.34*Math.exp(-(((a-14)/8)**2)))*f,d=tr(c/sa);o([ot(0,d-.28,c-.52),ot(0,d+.21*l,c),ot(0,d+.65*l,c+.38),ot(0,d+l,c+1.3),ot(0,d+1.18*l,c+1.65)],[.35*f,.5*f,.31*f,.09*f,.005],Fc,.38,10,.78)}}for(let a=0;a<31;a++){const c=a*2.4,f=4.2+2.26*Fn(a*13.27),l=.38+.83*(a/31),d=[],u=[];for(let m=0;m<=9;m++){const p=m/9,g=l*Fn(p*2.42)*1.15;d.push(ot(g*la(c+p*.8),g*Fn(c+p*.8)+.74*p*p,sa-.9+p*f)),u.push(.012+(.16+.23*(1-a/31))*Fn(Yl*p)**.8)}o(d,u,a%7?cw:Fc,.77,8,.16,1)}return n(!0)}function l5(e){const{sweep:t,finish:o}=Up(),n=[_c,Qc,R3,Qc,_c];if(e){t([ot(0,0,.35),ot(0,0,0),ot(.1,-.68,-.4),ot(.28,-1.2,-1.11),ot(.35,-1.55,-1.49),ot(.43,-1.65,-2.05),ot(.46,-1.75,-2.35)],[.12,.53,.48,.37,.29,.5,.14],n,1,13);for(let i=0;i<3;i++){const s=ot(.22+i*.02,-.46-i*.27,-.42-i*.26);t([s,s.clone().add(ot(.22,.03,.52)),s.clone().add(ot(.28,.26,1.5-i*.2))],[.32,.19,.01],i===2?Fc:n,.72)}for(let i=-1;i<=2;i++){const s=(i-.5)*.32,r=ot(.43+s*1.48,-1.87+Math.abs(s)*.32,-2.92+.77*Math.abs(s));t([ot(.4,-1.68,-2),ot(.43+s,-1.62,-2.33),r,r.clone().add(ot(0,-.2,-.08))],[.23,.215,.153,.086],n),t([r,r.clone().add(ot(s*.21,-.14,-.18)),r.clone().add(ot(s*.37,-.44,-.25)),r.clone().add(ot(s*.44,-.72,-.12))],[.13,.156,.079,.004],Fc)}}else{t([ot(-.4,-.12,-.5),ot(0,0,0),ot(.44,-.38,.55),ot(.75,-.74,1.41),ot(.84,-.96,2),ot(.86,-.96,2.25)],[.18,.87,.88,.64,.48,.14],n,1,14);for(let i=0;i<4;i++){const s=ot(.8+i*.18,-.07-i*.24,i*.45);t([s,s.clone().add(ot(.38,.12,.34)),s.clone().add(ot(.42,.41,.94))],[.3,.26,.01],i===1?Fc:n,.45)}}return o()}function fw(){const e=new H3({vertexColors:!0,roughness:.39,metalness:.28,side:Je}),t={value:new Ce};return e.onBeforeCompile=o=>{o.uniforms.ridgeBeat=t,o.vertexShader=`attribute vec2 scaleMark; varying vec2 vEdge; uniform vec3 ridgeBeat;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vEdge=vec2(position.z/75.,scaleMark.x);
      float wave=position.z*1.25-ridgeBeat.z*3.;
      transformed.xy+=scaleMark.y*scaleMark.y*vec2(.16*cos(wave),.21*sin(wave));`),o.fragmentShader=`varying vec2 vEdge; uniform vec3 ridgeBeat;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float fire=1.-smoothstep(.025,.24,abs(vEdge.x-ridgeBeat.y));
      totalEmissiveRadiance+=diffuseColor.rgb*.16+vec3(1.,.54,.13)*vEdge.y*(.12+ridgeBeat.x*(.18+2.6*fire));`)},{material:e,beat:t}}function dw(e,t,o){const n=Array.from({length:D3},()=>ot()),i=ot(),s=ot(),r=ot(),a=ot(),c=ot(),f=ot(),l=new Qo;let d;return(u,m,p,g,v)=>{const k=m-d;d=m;const C=e.scale.x;i.copy(u[c0]).multiplyScalar(C).applyQuaternion(e.quaternion).add(e.position);const q=v||!(k>=0&&k<.2)||s.distanceToSquared(i)>115**2;s.copy(i),l.copy(e.quaternion).invert(),r.subVectors(u[c0],u[c0-1]).normalize().applyQuaternion(e.quaternion),a.subVectors(u[c0-1],u[c0-3]).normalize().applyQuaternion(e.quaternion),a.subVectors(r,a);const z=q?1:k/(k+.043-.014*p-.009*g);let T;for(let b=0;b<D3;b++){const x=n[b];c.copy(r).addScaledVector(a,.45-b*.08).normalize(),x.lerp(c,z).normalize();const P=x.dot(r),w=.2+.02*b;if(P<-.9999||x.lengthSq()<1e-8?x.copy(r):P<la(w)&&x.addScaledVector(r,-P).setLength(Fn(w)).addScaledVector(r,la(w)),o){const y=M2*C;b%2===0&&(T=o(f.copy(i).addScaledVector(x,y)));const A=k1(.95,(T+C*Hp(b)-i.y)/y);x.y<A&&(x.setY(0),x.lengthSq()<1e-8&&x.set(0,0,1).applyQuaternion(e.quaternion).setY(0),x.setLength(Math.sqrt(1-A*A)).setY(A)),i.addScaledVector(x,y)}const h=c0+b;t[h+1].position.copy(x).applyQuaternion(l).multiplyScalar(M2).add(t[h].position),r.copy(x)}}}function uw(e,t){const{material:o,beat:n}=fw(),i=new U8(lw(),o);i.name="照夜 · 金脊玄鳞",i.frustumCulled=!1;const s=Array.from({length:I3+1},(q,z)=>{const T=new N8;return T.position.z=z*M2,i.add(T),T});i.bind(new Z8(s));const r=dw(e,s,t);e.add(i);const a=Xl.map(()=>ot());function c(){i.updateWorldMatrix(!0,!1);const q=i.matrixWorld.getMaxScaleOnAxis();for(let z=0;z<Xl.length;z++)a[z].copy(s[Xl[z]].position).applyMatrix4(i.matrixWorld),a[z].y-=iw[z]*q;return a}const f=l5(!1),l=l5(!0),d=[];for(const q of[!1,!0])for(const z of[-1,1]){const T=q?36:8,b=new wt(f,o),x=new wt(l,o);b.position.set(z*tr(T/c0)*.82,-.58,0),b.scale.set(z,1,1).multiplyScalar(q?.82:1),x.position.set(.84,-.96,2),b.add(x),s[T].add(b),d.push({arm:b,wrist:x,rear:q,side:z})}const u=ot(0,0,1),m=ot(),p=ot(),g=new Qo,v=new Qo,k=new Qo;function C(q,z,T,b,x,P,w,h=!1){n.value.set(w?0:b,x*1.36-.18,z);for(let A=0;A<=c0;A++)s[A].position.copy(q[A]);r(q,z,T,b,h),p.copy(u),g.identity();for(let A=0;A<s.length;A++){const S=s[A];m.subVectors(s[k1(A+1,I3)].position,s[Kp(A-1,0)].position).normalize(),g.premultiply(v.setFromUnitVectors(p,m)),p.copy(m);const M=A/c0;S.quaternion.copy(g).multiply(k.setFromAxisAngle(u,Math.min(1,M*6)*(.14*Fn(z*2-M*9)+.27*P)))}const y=.81*T+b*(1-.81*T);for(const{arm:A,wrist:S,rear:M,side:j}of d){const $=z*1.75+j*.84+(M?2.2:0);A.rotation.x=.39-.42*y+.21*Fn($)*(1-y),A.rotation.y=-.1+.12*la($),S.rotation.x=-.26-1.94*y+.21*la($-.3)*(1-y),S.rotation.z=.2+.12*Fn($-.4)}}return C.waterline=c,C}const{max:f5,sin:z2,exp:d5,PI:pw}=Math,{lerp:u5,smoothstep:S2,clamp:hw}=De;function gw(e,t){const o=new St;o.name="御龙 · 照夜";const n=aw(),i=ew(o),s=uw(o,t);e.add(o);let r,a=0,c=0,f=0,l=0,d=1,u;function m(k,C,q,z,T,b,x,P,w=0){const h=z.size("zhaoye");if(h<.001)return o.visible=!1,0;const y=!o.visible||r!==z.epoch;y&&(n.reset(),r=z.epoch,a=q.rotation.y,c=f=l=0,d=T),T>d&&z.speed>3&&(l=1),d=T,l=f5(0,l-C/.7);const A=q.rotation.y-a;a=q.rotation.y;const S=Math.atan2(z2(A),Math.cos(A))/f5(.001,C);c=u5(c,hw(.53*x-.36*S,-1,1),1-d5(-C*6));const M=[0,.25,.63,1][T]*S2(z.speed,0,10);f=u5(f,M,1-d5(-C*5));const j=t2(b),$=-c*(P?.07:.21),V=z.transition,D=(V==null?void 0:V.to)==="zhaoye",Q=D?S2(J6(V),0,X6):h;o.visible=!0,o.position.copy(q.position),o.rotation.set(q.rotation.x,a,$,"YXZ"),z.mode==="zhaoye"&&(q.rotation.z=$,q.rotateX((.035*z2(k*1.8)-.028*j)*(P?.3:1)*Q),o.quaternion.copy(q.quaternion)),Q<1&&(o.translateY(-(1-Q)*3.2),o.translateZ((1-Q)*(D?3:-6))),o.scale.setScalar(.34+.66*h);const _=b||(l>0?1-l:0);return u=n.update(q.position,o.quaternion,C,f,_,c,t,w*h),i(k,f,j,c),s(u,k,f,j,b,c,P,y),f}function p(k){o.position.copy(k.position),o.quaternion.copy(k.quaternion)}function g(){o.visible=!1}function v(){if(!o.visible||!u)return null;const k=o.localToWorld(u[(u.length-1)/2].clone()).toArray(),C=o.localToWorld(u.at(-1).clone()).toArray();return{seat:o.position.toArray(),spine:k,tail:C,flow:f,turn:c}}return{update:m,hide:g,state:v,waterline:()=>o.visible&&u?s.waterline():null,syncSeat:p,get turn(){return c}}}function e3(e,t,o,n,i,s,r,a=!1){const c=i.distance,f=S2(c,0,2.6),l=1-S2(e.aspect,.48,1.2),d=c*(2.15+10.4*(c/14)**2.05)*(1+.23*l),u=s?o+pw:o,m=s?-n:n,p=(a?.26:.43)-m,g=d*Math.cos(p);e.position.copy(t),e.position.x+=g*z2(u),e.position.z+=g*Math.cos(u),e.position.y+=d*z2(p)+r*.5*(1-f);const v=a?.1:s?.52:.27;e.rotation.set(m-f*v,u,0,"YXZ")}function mw(e,t,o){const n=Math.hypot(e,t);if(n<8)return{x:0,y:0,fast:!1};Math.abs(e)<n*.22&&(e=0),Math.abs(t)<n*.22&&(t=0);const i=Math.min(1,(n-8)/(o*.75-8))/Math.hypot(e,t);return{x:e*i,y:t*i,fast:n>=o}}function vw({fight:e,armor:t,expose:o,charge:n,warning:i,qi:s,course:r,trailAssist:a,skyAssist:c,closeView:f,tourDistance:l,forwardHeld:d,dash:u,sprint:m,route:p,pos:g,state:v,ward:k,giant:C,age:q}){return C||u?"":e?t?o?"技能一正上方，"+Qt.rain.name+"破印":n||i?"点闪避离开红圈":s<100?"按住九剑回复剑意":q<7?"红圈亮起时点闪避":"":"技能一左侧，万剑归一镇钟":k.charge>0?"移出红圈，点斩空破阵":r?d?"转向可离开航线":"前推摇杆跟随道标":a&&!d&&q<8?"前推左摇杆，穿过树林到花海":c?d?q<7&&l<150?"转向可离开航线":"":"前推摇杆，"+((f==null?void 0:f.hint)||"沿航线飞行"):p&&(g.z<-350||v.peakDown)?"向北飞往沉钟海":p&&(g.z<-150||v.gateDown)?"技能一左侧，万剑归一断峰":p&&g.z<0&&g.y<85?"瞄准听涛门，点斩空":q<6?"左摇杆移动，右侧滑动转向":q<12&&m<.4?"摇杆推到底加速，松手悬停":""}function xw(e){const{$:t,skills:o}=e;t("play").insertAdjacentHTML("beforeend",`
    <div id="touchDeck">
      <div id="touchStick" data-touch="stick" aria-label="移动摇杆">
        <i></i><span>疾行</span>
      </div>
      <button id="toyMenu" data-touch="menu" aria-haspopup="dialog" aria-controls="sheet">设置</button>
      <button id="touchLock" data-touch="lock" hidden></button>
      <div id="touchMount">
        <button id="touchSword" data-touch="sword">御剑</button>
        <button id="touchWings" data-touch="wings">展翅</button>
        <button id="touchZhaoye" data-touch="zhaoye">御龙</button>
      </div>
      <div id="touchLift">
        <button id="touchUp" data-touch="up"><i></i><span id="liftText">跳</span></button>
        <button id="touchDown" data-touch="down" aria-label="下降">降<i></i></button>
      </div>
    </div>`),t("jadeDial").insertAdjacentHTML("beforeend",'<button data-touch="map" aria-label="打开地图"></button>'),e.skills=["nine","cut","dash","wheel"].map((n,i)=>{const s=o[i],r=document.createElement("button");return r.dataset.touch=n,r.append(s.querySelector(".icon"),s.querySelector("span")),s.replaceWith(r),r})}function yw(e,t,o){xw(t);const{$:n}=t,{wheel:i}=o,s=Object.create(null),r=new Map,a=eh()||/Macintosh/.test(navigator.userAgent),c=n("touchStick"),f=c.querySelector("i"),l=n("touchLock"),d=n("ritual"),u=d.querySelector(".wheelHint"),m="左手切页 · 点选确认 · 点圆心取消";u.textContent=m;const p=w=>[...r.values()].some(h=>h.name===w),g=(w,h,y)=>{const A=mw(w,h,y);s.KeyA=Math.max(0,-A.x),s.KeyD=Math.max(0,A.x),s.KeyW=Math.max(0,-A.y),s.KeyS=Math.max(0,A.y);const S=!!s.fast&&o.riding()&&Math.hypot(w,h)>.92*y;s.fast=Number(A.fast||S),c.classList.toggle("fast",!!s.fast);const M=y*.67;f.style.transform=`translate(${A.x*M}px, ${A.y*M}px)`};function v(w){w.el.classList.remove("held"),w.name==="stick"&&g(0,0,w.radius),w.name==="up"&&(s.Space=0),w.name==="down"&&(s.ControlLeft=0)}function k(){P(),r.forEach(v),r.clear(),i.close()}function C(w){const h=d.querySelector("svg").getBoundingClientRect();w.dial={x:h.left+h.width/2,y:h.top+h.height/2,radius:h.width/2},w.onDial=w.name==="choose"}function q(w){if(i.page!==w){i.switchPage(w);for(const h of r.values())h.name!=="wheel"&&h.name!=="choose"||(C(h),h.flip={x:h.x,y:h.y},u.textContent="重新滑选 · 松手施放")}}function z(w,h,y){if(w.flip){if(Math.hypot(h-w.flip.x,y-w.flip.y)<7)return;w.flip=null}const A=Math.hypot(h-w.cx,y-w.cy);A>=12&&!w.dragged&&(w.dragged=!0,w.name==="wheel"&&(u.textContent="左手切页 · 松手施放 · 回中取消"));const{x:S,y:M,radius:j}=w.dial,$=Math.hypot(h-S,y-M);if(w.name==="wheel"&&(A<12?w.onDial=!1:A>=72&&$<=j&&(w.onDial=!0)),w.onDial){if($<j*.36||$>j)return i.point(0,0);i.point(h-S,y-M)}else A<12?i.point(0,0):i.point(h-w.cx,y-w.cy)}function T(w){var V,D,Q;const h=oh(w.target);if(!o.playing()||!(h!=null&&h.closest))return!1;const y=i.active&&h.closest("[data-wheel-page]");if(y)return w.preventDefault(),q(y.dataset.wheelPage),!0;const A=h.closest("[data-touch]")??h,S=i.active?"choose":A===e?"view":(V=A.dataset)==null?void 0:V.touch;if(!S)return!1;if(w.preventDefault(),S!=="view"&&p(S)||S==="choose"&&p("wheel"))return!0;if(S==="view"&&n("play").classList.contains("spectacle")&&o.releaseSpellView(),S.startsWith("geng-"))return o.orderArray(S.slice(5)),!0;if(S!=="choose"&&A.parentElement===n("touchMount"))return o.changeMount(S),!0;if(S==="menu")return o.pause(),!0;if(S==="map")return o.map(),!0;if(S==="lock")return o.toggleLock(),!0;if(S==="wheel"){if(!o.openWheel())return!0;u.textContent=m}const M=w.clientX,j=w.clientY,$={name:S,el:A,x:M,y:j,cx:M,cy:j};r.set(w.pointerId,$);try{!w.nativeTouch&&(!a||A===e)&&((D=e.setPointerCapture)==null||D.call(e,w.pointerId))}catch{}if((Q=A.dataset)!=null&&Q.touch&&A.classList.add("held"),S==="stick"){const _=c.getBoundingClientRect();$.cx=_.left+_.width/2,$.cy=_.top+_.height/2,$.radius=_.width/2,g(M-$.cx,j-$.cy,$.radius)}else(S==="choose"||S==="wheel")&&(C($),S==="choose"&&z($,M,j));return S==="up"&&(o.jump(),s.Space=1),S==="down"&&(s.ControlLeft=1),S==="dash"&&o.teleport(),S==="nine"&&o.attack(),S==="cut"&&o.cut(),!0}function b(w){var S;const h=r.get(w.pointerId);if(!h)return;(S=w.preventDefault)==null||S.call(w);const y=w.clientX,A=w.clientY;if(h.name==="stick"&&g(y-h.cx,A-h.cy,h.radius),(h.name==="wheel"||h.name==="choose")&&z(h,y,A),h.name==="view"&&!i.active){const M=[...r.values()].find(j=>j!==h&&j.name==="view");if(M){const j=Math.hypot(h.x-M.x,h.y-M.y);o.zoom((j-Math.hypot(y-M.x,A-M.y))*5)}else{const j=Math.min(3,1700/innerWidth);o.turn((y-h.x)*j,(A-h.y)*j)}}h.x=y,h.y=A}function x(w){const h=r.get(w.pointerId);if(h&&(r.delete(w.pointerId),v(h),!(h.name!=="wheel"&&h.name!=="choose"))){if(w.type!=="pointerup"||!o.playing())return i.close();if(z(h,w.clientX,w.clientY),h.name==="wheel"&&!h.dragged){u.textContent=m;return}i.close(!0)}}const P=th(window,T,b,x);return window.addEventListener("pagehide",k),{keys:s,reset:k,get attacking(){return p("nine")},showMotion(w){t.setText("touchSword",w.gear==="sword"?"收剑":"御剑"),t.setText("touchWings",w.gear==="wings"?"敛翅":"展翅"),t.setText("touchZhaoye",w.gear==="zhaoye"?"离龙":"御龙");for(const h of n("touchMount").children){const y=String(w.gear===h.dataset.touch);h.getAttribute("aria-pressed")!==y&&h.setAttribute("aria-pressed",y)}t.setText("liftText",w.gear?"升":w.jumpCount===1?"二跳":w.airGear?"起飞":"跳"),n("touchDown").hidden=!w.flying},showLock(w,h){l.hidden===w&&(l.hidden=!w),w&&t.setText("touchLock",h?"解锁":"锁定")}}}const Np="Shift 升档　C 降档",Zp=ti+" 冲刺 / 方向闪避",_3="按住 R 切换出行方式",m4=e=>Np+`
`+e+`
`+_3,Yp=`空格 上升　Ctrl 下降
X 切回徒步
`,ww=Yp+m4(Zp),bw=Yp+m4(ti+" 龙跃 / 方向闪避"),kw=`空格 跳跃
`+m4(Zp),p5="点御剑、展翅或御龙",Mw={sword:"御剑",wings:"风雷翅",zhaoye:"御龙"};function h5(e,t=!1,o=0){if(e.gear==="zhaoye")return t?`按住「升」或「降」
点「闪避」龙跃`:bw;if(e.gear)return t?"按住「升」上升，按住「降」下降":ww;if(e.jumpCount===1)return t?"点「二跳」前空翻":"再按空格　二段跳";if(e.airGear){const n=Mw[e.airGear];return t?"点「起飞」使用"+n:(e.jumpCount===2?"第三次空格　":"再按空格　")+n+"起飞"}if(e.mode==="air"&&!e.boundingStride)return t?p5:_3;if(e.mode==="swim")return t?"点「跳」跃出水面":`空格 跃出水面
`+Np+`
`+_3;if(t){const n=e.mode==="ground"&&e.speed<.15&&!e.transition;return o<10&&n?`左摇杆推到底加速
`+p5:""}return(o<8?`WASD 移动
`:"")+kw}function zw(){const e=t=>document.querySelector(t);e("#kunSearch").placeholder="搜地名",e("#kunScroll canvas").setAttribute("aria-label","拖动移图，点加减号缩放，点朱砂印选择目的地"),e("#worldChart").setAttribute("aria-label","上北下南，拖动移图，点加减号缩放")}const Sc=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),t3=2.4,g5=2.6,Sw=14;function Aw(e){let t,o,n;function i(s=e){n=s===0,t=n?t3:s,o=s}return i(),{reset:i,scroll(s){t=Math.max(t3,Math.min(Sw,t+s*.005)),t<=t3?n=!0:t>=g5&&(n=!1)},update(s){const r=n?0:Math.max(g5,t);o+=(r-o)*(1-Math.exp(-18*s)),Math.abs(o-r)<.005&&(o=r)},get distance(){return o},get firstPerson(){return n},get shoulder(){return Sc(o/3.8)}}}function Tw(e,t,o,n,i){let s=0,r=0,a=0,c=0,f=0,l=0;if(o&&i>0){const m=Math.min(1,o.time/o.life),p=Sc(m/.49),g=Sc((m-.52)/.45),v=Math.sin(Math.PI*m);switch(o.kind||(o.n===72?"rain":"")){case"seal":s=5*p,r=-3.4*v,a=-1.38*p+3.9*g,f=.148*(p-g),l=7*p;break;case"stars":r=p*(4.4-7*g),c=-.072*v,a=1.26*p,f=.142*v,s=6*v+2*g,l=10*v;break;case"lotus":l=-7*p+18*Sc((m-.5)/.35);break;case"palm":l=(9+o.stage*1.1)*p;break;case"nova":s=2.6*p+8.4*Sc((m-.66)/.28),a=-.86*v,f=.117*v,l=4*p+9*g;break;case"great":r=-3.5*p+5.3*g,s=4.5*v,f=.084*v,c=.09*v-.05*g,l=6*v;break;case"rain":s=3.7*v-.64*g,a=1.06*v,l=6.1*v;break}}const d=1-Math.exp(-n*(o?17:7.5)),u=(m,p)=>t[m]+=(p*i-t[m])*d;return e.translateZ(u("distance",s)),e.translateX(u("side",r)),e.translateY(u("lift",a)),e.rotateY(Math.atan2(t.side,55)),e.rotateX(u("tilt",f)-Math.atan2(t.lift,80)),e.rotateZ(u("roll",c)),u("fov",l)}const jl=()=>({side:0,lift:0,roll:0,distance:0,tilt:0,fov:0}),{sin:Bt,cos:S0,abs:Zr,PI:$l,max:Le,min:Oo,atan2:Ea,hypot:ho}=Math,Qe=(e=0,t=0,o=0)=>new Ce(e,t,o),Qa=Qe(0,1,0),mt=(e,t=0,o=1)=>Le(t,Oo(o,e)),ft=e=>mt(e)**2*(3-2*mt(e)),bo=(e,t,o,n)=>e+(t-e)*(1-Math.exp(-o*n)),Pl=(e,t,o,n)=>e+Ea(Bt(t-e),S0(t-e))*(1-Math.exp(-o*n)),Ll=Qe(0,0,-580);function Iw({scene:e,camera:t,sky:o,hero:n,boss:i,island:s,ocean:r,ruins:a,fx:c,renderer:f},l=uh(),d={}){var td,od,nd;let u=l?"点闪避":"按 "+ti;document.documentElement.classList.toggle("mobile",l);let m;const p=new Set,g=L=>Number(p.has(L))||(m==null?void 0:m.keys[L])||0,v=()=>g("ControlLeft")||g("ControlRight"),k=new Y9;let C=null;const q=()=>l?(C==null?void 0:C.level)===1:k.level===1,z=()=>m?!C&&m.keys.fast:k.level===3,T=N7(e),b=null,x=null,P=null,w=()=>-1/0;let h=null,y=null;const A=Qe(),S=Fm(n,l,{editLook:d.editLook}),{$:M,setText:j}=S,$=qm(),V=Array.from(S.skills,L=>L.querySelector("b")),D=(td=S.skills[1])==null?void 0:td.querySelector("span"),Q=nh(n,t);n.previewAudio=(L,W)=>$.previewHands(Nn||document.hidden?null:L,W);const _=fg(T),F=rm(_,(L,W)=>Math.max(s.height(L,W),T.floor(Qe(L,600,W)),Math.hypot(L,W-Vt)<850?320:0,Math.hypot(L+685,W-Vt-1170)<540?220:0)),B=[...L2,...y8(s.height)],O=ug(B,ba,{initialIndex:d.coverIndex??0,initialFade:d.initialFade??0}),K=d.portrait?(d.portrait.setHero(n),d.portrait):sh(f,n);let Z=1;const te=Q9(e,s.height,T.burst,v1),ye=yg(()=>te.weishiSeed),le=Tg(e,s.height,T.burst,v1),se=F9(te,le,P,b,x),ze=_9({island:s,ruins:a,realm:T,structures:se}),we=Jx({scene:e,island:s,damage:ze}),fe=Dg(e,s.height),N=Fg(e,s.height),ne=Og(e,s.height),ie=Ly(e,{island:s,realm:T,damage:ze,ocean:r,fx:c,music:$,palm:{localToWorld:L=>n.palms[1].localToWorld(L)}});let ue=F;const I=Qe(),G=Qe(),re=Qe(),oe=Qe(),pe=Qe(),H=Qe(),ee=Qe(),U=Qe(),ae=Qe(),R=new ah(n6,s6,pl,(L,W)=>{L==="splash"?R.onWater?(r.waterStep(I,R.facing,R.side,W,ho(G.x,G.z)),$.sfx("waterStep",{side:R.side,impact:W})):(I.y<1&&r.paddle(I,R.facing,R.phase,R.boost),$.sfx("water")):$.sfx(L)});let ke=!1;const Y=n.root,de=i.root,me=Aw(5);let Ke=!0,ut="left",at,_0=0;const Tt=()=>R.mode==="zhaoye";let it=0,Yt=0;const ro=new _5,x0=new C2,a0=Qe(),d0=Qe(),C0=Qe(),J0=Qe(),Ne={charge:0,wait:2.2,mark:Qe(),active:!1},co=fm(o,t,n);let $o="";function Go(){if(Ze==="palette")co.close(),Ze=$o;else{if(qt.active||Ze&&Ze!=="help")return;$o=Ze,Ze="palette",m==null||m.reset(),sn.release(),co.open()}$.mute(Nn||!!Ze)}const Fs=()=>$8(I.x,I.z),j0=()=>z8(I.x,I.z),eo=()=>ho(I.x-1960,I.z+90)<390,Jt=Sm(),y0={},ii={tide:()=>fv(e),dawn:()=>Mv(e,o,n),still:()=>$v(e)};let J=null,Po=!1,Kn,wo=0,to=0,lo=!1;const Lo=Qe(),F0=new n2,W0=Qe();let ve=null,bt="",Hn=null;const ds=()=>{ve=null,$.cancelRitual()},E0=[],Vo=new URLSearchParams(location.search).has("test")?[]:null;let B0=null,$t="air",Un=jl(),It=!1,Xo=1,w0=0,Ft=0,O0=0,fo=0,Ct=0,ri=0,T1=0,xa=1,Rt=null,el=1,W2=0,E2=0,v4="start",Re="home",Ze="",et=0,B2=0,Jo=0,Fe=0,jt=0,$0=!1,oo=!l||zd(),We=!1,$n=!0,Nn=!1,_o=100,K0=100,Ht=200,Ws=0,ya=0,Fo=0,us=0,Es=0,ci=0,mn=!1,H0=!1,tl=0,Wo=0,li=0,ps=0,hs=0,wa=0,gs=0;const x4=Qe();e.userData.jadeArray=x4;const y4=new n2;let ol,nl;const w4=Qe(),O2=new Oa;let ge=null,Eo=!1,Pe=null,Ae=null,qe=null,P0=null,uo=0,en=null;const fr=Qe(0,0,-1);let dr=!1,K2=0,U0=0,b0=0,e0=0,tn=0,q1=!1,H2=Qe(),C1=0,fi=0,sl=16,vn=null,on=0,b4=performance.now(),U2=60,ur=0;function Mt(L,W=2.15){us=W,l&&(L=L.replace("按住 W","前推摇杆").replace("右键","点").replace("按住左键连发九剑","按住九剑")),j("notice",L)}const u0=()=>Re!=="home"&&!Ze,ms=X9(u0,()=>{ms.enable(!1),S.setSwitch("flightLock",!1)}),Gp=J9(()=>u0()&&!ms.locked,Mt);function al(){N2(ie.time<1.5||!!ve||!!ge||!!J,!0)}function N2(L=!1,W=!1){p.clear(),Gp(),m==null||m.reset(),qt.close(),sn.reset(),L||nn.clear(),w0||(M("slice").hidden=!0),W||(gr(),Q1(),wo=0)}function xn(L=""){Ze=L,al(),document.body.classList.remove("clean"),S.modal(L,Re),L&&ms.release(),L==="help"&&F1(!1),L&&sn.release(),$.mute(Nn||!!Ze)}function j1(){return Rt!=null&&Rt.riverside&&Re!=="battle"?_d(I.x,I.y,I.z):0}function k4(L,W,E,X,he,xe,ce){var Gt;const{distance:Me,shoulder:Te}=me,Ee=1-De.smoothstep(ho(I.x+685,I.z-Vt-1170),740,1060),_e=(1-De.smoothstep(ho(I.x,I.z-Vt),415,650))*De.smoothstep(ho(I.x-470,I.z-Vt+170),103,212),Ye=0,$e=ft((I.y-2500)/2800),nt=Ye*(10+14*$e)+E*1.17+.46*Wo+.55*X+he+1.65*xe*(1-X),vt=L||ce?0:it*(1-ft((Me-7.4)/3))*(1-Ye),Ut=L||ce?0:(1-ft((t.aspect-.52)/.53))*(1-Ye),Wt=vt*(1-.69*Ut)*Oo(2.68,Le(0,Me-3.2)*.74),i0=Me+Te*(nt-Wt),yn=De.lerp(1.53+Ye*(3.6+6.4*$e),1.24+.065*E,W),N0=L||ce?0:j1(),k0=Rt===((Gt=Dd)==null?void 0:Gt.wonder)?.64:.29,pt=De.lerp(1.13-vt*.34,.38+vt*.36,W),an=ce||H0?1:Le(E,Ee,_e,Ye,N0),Ge=ut==="right"?2*an-1:1,rt=De.lerp(-4*Ee+.64*_e+Ye*Oo(1,t.aspect/1.5)*(7.8+4*$e)*1,-.61*E,W),h0=L?Z:pt*Ge+rt,ks=De.lerp(h0,mt(h0,-.18,.18),Ut),Ms=yn-Ut*vt*De.lerp(.265,.08,W);t.position.copy(I).addScaledVector(Qa,De.lerp(n.eyeHeight,Ms,Te)-k0*N0).addScaledVector(re,ce?i0:-i0).addScaledVector(oe,ks*Te),L||(t.position.y+=(R.cameraLift+Yt*i0*.273)*Te)}const M4={mode:"ground",level:1};function z4({mode:L="sword",level:W=2}={}){R.reset(L,Fe),k.reset(W),C=null,R.walk=!l&&W===1}function $1(L,W=null,E){var $e;const X=(E==null?void 0:E.mode)==="ground";Po=!1,ke=X,ie.interrupt();const he=B[L];Rt=W;const[xe,ce,Me,Te,Ee=he.name]=(W??he).pose;_.reset(),y=h=null,Ze&&xn(),N2(),Re!=="free"&&(Re="start"),Ne.wait=2.2,Ne.charge=0,Ne.active=!1,xa=L,mn=he.guide==="trail",tl=0,H0=!!(W!=null&&W.flightLength)||!ta||["gate","water","whale"].includes(he.guide),ci=0,ds(),$.resetSpells(),o.weather.resetStorm(),o.blasts.clear(),Vo&&(Vo.length=0),r.clearSurges(),p0(),E0.length=0,O0=yr=0,Un=jl(),$0=!1,I.set(xe,ce,Me),X?I.y=L1(I):mn&&(I.y=xs(I)),d0.copy(I),jt=Te,Fe=(W??he).heading,z4(E),it=X?1:0,Yt=0,X&&(jt=-.105),vn=null,Jo=Ws=ya=Fo=Es=Wo=ps=hs=wa=gs=0,uo=0,Fo=.16,_o=K0=100,G.setScalar(0),a0.setScalar(0),T.update(0,et,I,a0,!1,oo),W!=null&&W.theme,he.site&&(j("place",So(he)),te.update(0,et,I,oo),le.update(et,I)),gr(),P0=qe=en=Pe=Ae=B0=null,U0=b0=e0=tn=li=Ct=w0=Ft=0,M("slice").hidden=!0,c.clear();const _e=W&&!W.flightLength?5.1:he.site?8.8:H0?he.guide==="water"?7.2:9.6:L===1?6.7:5.8;me.reset(me.firstPerson?0:he===Y1?11:_e),ll(),k4(!1,j0(),0,0,0,0,!1),t.rotation.set(jt,Fe,0,"YXZ"),Tt()&&e3(t,I,Fe,jt,me,!1,n.eyeHeight),t.updateMatrixWorld();const Ye=W?So(he)+"　·　"+W.label:nr(he.region)+"　·　"+So(he);Mt(X?"花溪　·　青岚古径":W&&W===(Y1==null?void 0:Y1.flight)?"红帆穿桥　·　"+(l?"前推摇杆":"按住 W")+" 飞往分水挑灯楼":W&&W===(($e=Dd)==null?void 0:$e.extraWonder)?"穿行金芦荡　·　"+(l?"前推摇杆":"按住 W")+" 寻窑船":he.site?Ye:Ee,1.8)}function di(L,W){if(ie.interrupt(),Vo&&(Vo.length=0),L||_.reset(),y=h=null,N2(),M("slice").hidden=!0,L||(c.clear(),o.blasts.clear(),Jt.reset()),ds(),$.resetSpells(),r.clearSurges(),p0(),E0.length=0,v4=Re==="free"?"free":"start",Re="battle",$0=!0,dr=L,vn=null,Jo=on=C1=Ws=ya=K2=0,U0=b0=e0=tn=wa=gs=ps=0,uo=0,Un=jl(),Ht=200,_o=K0=100,q1=!1,P0=qe=en=Pe=Ae=B0=null,Ne.active=!1,fi=4.8,ri=0,W2=0,el=1,i.resetArmor(),!L){const E=oa.get("battle");I.set(...E.pose.slice(0,3)),T.update(0,et,I,a0,!1,oo),d0.copy(I),G.setScalar(0),me.reset(me.firstPerson?0:7.1),Fe=E.heading,jt=E.pose[3],z4(W)}de.scale.setScalar(2.65),de.rotation.set(0,2.06,0),de.position.set(18,L?-49:42,Ll.z+34),de.visible=!0,Mt("古鲲逐雷　·　红圈出现时"+u+(l?"":" 闪避"),2)}function il(L=!1){Q1(),wo=0,ie.interrupt(),ds(),p0(),L||xn(),Re=L?"free":v4,_o=K0=100,e0=tn=U0=b0=0,$0=!1,gr(),Pe=Ae=en=null,vn=L?{age:0,height:de.position.y}:null,de.visible=L,L||Mt("古鲲已归海　·　靠近可再战")}function ui(L,W=null){const E=!W&&L==="start";W??(W=oa.get(L==="start"?"spring":"start")),me.reset(),ie.reset(),Jt.reset(),xn(),Re=L,dr=!1,B2=0,O0=w0=Ft=Ct=0,fo=0,ze.reset(),r.reset(),i.resetArmor(),$1(W.stage,W.approach,E?M4:void 0),Re=L,Re==="battle"&&di(!1),L==="home"&&(ms.release(),O.reset(),I.set(...O.point.pose.slice(0,3)),us=Fo=0),M("coverMist").hidden=M("intro").hidden=Re!=="home",M("play").hidden=Re==="home",Re!=="home"&&(K.clear(),$.sfx("clock"))}function S4(){Re==="home"&&!Ze&&document.querySelector('#intro [data-action="start"]').focus({preventScroll:!0})}function pr(){Ze==="lost"?(xn(),Re==="battle"?di(!1):$1(3)):xn(),S4()}function ba(L,W=!1){const E=Re!=="home"&&R.gear?{mode:R.gear,level:k.level}:void 0;if(W&&Re!=="home"&&Re!=="battle"&&L.action!=="spring"){$1(L.stage,null,E);return}const X=L.action==="start"?"start":"free";if(!(Re==="home"&&(ui(X,L),L.action!=="battle"))){if(L.action==="battle"){di(!1,E);return}Re==="battle"&&il(),Re=X,dr=!1,Jt.reset(),$1(L.stage,L.approach,E)}}function rl(L){if(qt.active||Ze&&Ze!=="help")return;const W=Ze,E=document.body.classList.contains("clean");Ze="atlas",ms.release(),al(),sn.release(),$.mute(!0);function X(){ue.close(),Ze=W,S4(),$.mute(Nn||!!Ze),Os()}function he(ce,Me){$.start(),ue.close(),xn(),Me==="clear"?(h=y=null,Mt("已收起道标",1.3)):Me==="weishiLayout"&&ce===Y1?(te.cycleWeishi(),ba(ce),Mt("苇市　·　街坊 "+te.weishiSeed,2)):["near","flight","palace","wonder","extraWonder"].includes(Me)?ba({...ce,approach:Me==="near"?ce.close:ce[Me]}):Me!=="jump"&&Re!=="home"?(Re==="battle"&&il(),y=ce,h=Me==="guide"?G7(I,ce):null,h&&(qe=P0=en=null,R.gear!=="sword"&&R.switchGear("sword",G,!0)),H0=mn=!1,Mt(h?"按住 W 跟随道标":"已标记　·　"+So(ce),1.7)):ba(ce),E&&document.body.classList.add("clean"),Os()}function xe(ce){ue=ce?ye:F;const Me=()=>{ue.close(),xe(!ce)};ce?ye.open(I,Re==="home",he,X,Me,y,We):F.open(I,Re==="home",he,X,y!=null&&y.site?null:y,Me)}xe(L)}function cl(){var L;if(!((L=window.HTMLDialogElement)!=null&&L.prototype.showModal)){M("lookStatus").textContent="请更新客户端或换用新版浏览器后捏脸。",Mt("请更新客户端或换用新版浏览器后捏脸。");return}if(!B4("mirror",cl)){if(Ze==="help")return S.editLook();Ze="mirror",$.mute(!0),S.editLook(pr)}}function Z2(L){if($.start(),L==="atlas"||L==="world"){rl(L==="world");return}if(L==="start")return ui("start");if(oa.has(L)){ba(oa.get(L));return}switch(L){case"mirror":cl();break;case"help":Ze?pr():xn("help");break;case"resume":pr();break;case"palette":Go();break;case"home":ui(L);break;case"cinema":$n=!$n,S.setSwitch("cinema",$n);break;case"mute":Nn=!Nn,$.mute(Nn||!!Ze),u0()&&Mt(Nn?"声音已关":"声音已开",1.1),S.setSwitch("sheetSound",!Nn);break;case"quality":oo=!oo,l&&ph(oo),vi();break;case"reduced":We=!We,S.setSwitch("reduced",We);break}}function p0(){bt==="dragonArmor"&&$.stopDragon(),bt="",Hn=null,(J==null?void 0:J.id)==="cycle"&&(J.punchView=0)}function hr(L){Hn=null,bt=me.firstPerson||qe||vs().lengthSq()>.01?"":L}function gr(){ge&&(ge=null,bt==="rain"&&p0(),$.geng(null),nn.geng(null)),Eo=!1,ps=0}function Xp(){if(!(Pe||Ae||Gn(J)||wa>0||ge||qe||!u0()||g("KeyZ"))){if(K0<99.99){Mt("剑意不足　·　按住左键连发九剑",1.35);return}ve&&ds(),hr("rain"),ol??(ol=ry(e)),nl??(nl=gy(e)),Eo=!0,us=0,ge=C8(I,w4.set(-Bt(Fe),0,-S0(Fe))),c.wingBeat("rain")}}function Jp(){!u0()||g("KeyZ")||!ge||ge.target||(ge.aim=hl(O2),L8(ge,H,$t,e0>0)&&(ge.forward.set(-Bt(Fe),0,-S0(Fe)),Eo=!1,wa=2.15,K0=0,us=0))}function P1(L){if(!(!u0()||!ge||ge.kind)){if(L==="cancel")return gr();if(!ge.target)return Jp();P8(ge,L)}}function e6(L){const W=Qe(-L.forward.z,0,L.forward.x),E=L.radius*l1[L.kind].radius*Math.sqrt(L.power);if(L.target==="boss"){H.copy(L.goal),_1(72,L.power,L.weak,{kind:"rain",r:E,axis:W,geng:L.kind});return}const X=l1[L.kind].effect;Bs(L.goal,200*L.power,X,L.target,W,0,{r:E,axis:W,formation:!0,geng:L.kind})}function t6(L){if(!ge)return;const W=ge.phase;if(ge.target==="boss"&&i.seal.getWorldPosition(H),W==="finish"){const E=ge;E.contacts??(E.contacts=V8(E.kind,E.radius));const X=Qe(-E.forward.z,0,E.forward.x);Il(E.contacts,E.t,E.t+L,he=>{const xe=(E.target==="boss"&&!E.landed?H:E.goal).clone().addScaledVector(X,he.x).addScaledVector(E.forward,-he.z);gi(xe,he.r*Math.sqrt(E.power),"rain",E.target,X,!0,E.kind)})}if(ge=D8(ge,L,I,w4.set(-Bt(Fe),0,-S0(Fe)),H,e6),!ge){bt==="rain"&&p0();return}if(W!==ge.phase&&(ge.phase==="cast"||ge.phase==="finish")){if(ge.phase==="cast"){const E=vr(ge.aim,O3,ge.radius*1.25);E?(ge.motion=E.motion,ge.forward.set(-Bt(Fe),0,-S0(Fe)),I8(ge,E.point,E.kind)):(qe||vs().lengthSq()>.01)&&(ge.motion=Td(G,qe,!0))}ge.phase==="finish"&&y4.copy(t,!1),hr("rain"),c.wingBeat("rain")}ge.phase==="finish"&&!ge.landed&&ge.target!=="boss"&&ge.target!=="sea"&&ge.target!=="air"&&!za(ge.goal)&&!ge.prepared&&ge.t>=ge.pulse&&(ge.pulse=ge.t+.1,ge.prepared=!s.prepareStrike(ge.goal,ge.radius*l1[ge.kind].radius*Math.sqrt(ge.power)))}function A4(L){if(Gn(J)){!hs&&yl(J)&&(G2(),kh(J,I.clone().addScaledVector(Qa,1.42),H,$t,It)&&(hs=.72,c.wingBeat("nine")));return}if(Pe||Ae||ge||!u0()||hs>0||Eo)return;const W=.55,E=vr(hl(),W,6);E&&R1(E),Pe={time:0,life:W,origin:I.clone(),blinkMotion:qe&&(E==null?void 0:E.motion),distance:I.distanceTo(H),orientation:Y.quaternion.clone(),starts:[],power:1,n:L,blades:S8(L,W,It?0:I.distanceTo(H)),material:$t,axis:oe.clone(),seal:on,weak:e0>0,target:It?null:H.clone()};const X="nine";c.wingBeat(X),p0(),hs=.72,$.sfx(X),nn.play(X)}function o6(L="great"){const W=L!=="great";if(!u0()||Ae||Pe||Gn(J)||g("KeyZ"))return;if(!W&&Re==="battle"&&Ht>0){Mt("先破两道锁印，再用万剑归一",1.4);return}gr(),ps=0,us=0;const E=hl(),X=L==="palm"?Jt.next:null,he=(X==null?void 0:X.life)??Qt[L].life,xe=I.distanceTo(H);if(L!=="lotus"&&L!=="heaven"){const ce=vr(E,he);ce&&R1(ce)}ve&&ds(),hr(L),Ae={time:0,life:he,aim:L==="lotus"?E:null,stage:(X==null?void 0:X.stage)??0,power:(X==null?void 0:X.power)??2,r:(X==null?void 0:X.r)??Qt[L].r,scale:(X==null?void 0:X.scale)??1,kind:L,nova:W,material:$t,seal:on,target:It?null:H.clone(),weak:e0>0,axis:oe.clone()},c.wingBeat(L,Ae.life),L==="heaven"&&ie.charge(I,Fe),_f(L)&&(ve={...Ae,point:H.clone(),from:I.clone(),phase:0,age:0,distance:X?mt(xe,X.stage===5?86:69,X.stage===5?143:180):mt(xe,48,202),water:!It&&$t==="sea",land:!!X&&!It&&$t!=="air"&&$t!=="sea",ground:X&&!It&&$t!=="air"&&!za(H)?Le(0,s.height(H.x,H.z)):H.y,right:oe.clone(),toward:Qe(-oe.z,0,oe.x),center:Qe(),size:0,dim:1},L==="lotus"&&(Ae.r=ve.r=j8(ve))),$.sfx(L),nn.play(L,X)}function ll(){re.set(-Bt(Fe)*S0(jt),Bt(jt),-S0(Fe)*S0(jt)),oe.set(S0(Fe),0,-Bt(Fe))}function Y2(){return Ke&&R.flying&&!me.firstPerson&&!$0&&!h&&!H0&&!gl(J)}function vs(){const L=g("KeyD")-g("KeyA"),W=g("KeyW")-g("KeyS"),E=g("Space")-v();return R.flying?Qe().addScaledVector(re,W).addScaledVector(oe,L).addScaledVector(Qa,E).clampLength(0,1):Qe(-Bt(Fe)*W+S0(Fe)*L,0,-S0(Fe)*W-Bt(Fe)*L).clampLength(0,1)}function T4(){return Re==="battle"?0:Rt!=null&&Rt.meadow?1:xa===9?j0():0}function q4(L,W){if(Tt()){const he=(qe==null?void 0:qe.level)??(P0==null?void 0:P0.level)??k.level;return he===1?18:wl(Re==="battle",he===3?1:0,"zhaoye")}if(q())return $h(R.mode,j1());const E=wl(Re==="battle",W,R.mode);if(R.mode==="wings")return E;const X=j1()*(1-W);return X?De.lerp(E,8,X):L?De.lerp(E,De.lerp(26,wl(!1,1),W),L):T.zone(I)==="天河灵泉"?De.lerp(22,wl(!1,1),W):E}function C4(L,W){L===W||R.gear!=="zhaoye"||(W>L?$.sfx(W===3?"zhaoyeBreak":"zhaoyeRise"):$.sfx(W===1?"zhaoyeSettle":"zhaoyeGlide"))}function j4(L){const W=k.level,E=L?k.up():k.down();if(E===W){Mt(L?"已是最高档":"已是最低档",1.05);return}R.cancelRunOut(G),R.walk=!l&&E===1,C=null,C4(W,E);const X=E===3&&R.flying&&!R.transition;X&&R.mode==="sword"&&(R.surge=0),R.gear==="wings"&&R.wing.shift(W,E,X&&!We&&!me.firstPerson);const he=Tt()?["枕风","行云","逐日"]:R.flying?["缓行","巡航","疾飞"]:R.mode==="swim"?["游水","游水","疾泳"]:["行走","小跑",R.settings.lightness?"奔跑":"小跑"];Mt((L?"升至":"降至")+k.label+"　·　"+he[E-1],1.25)}function fl(L){if(!u0()||qt.active||L===R.gear)return;const W=L&&!R.gear&&!R.stowed,E=R.mode!=="swim"&&R.settings.lightness&&z();C=W?Ph(L,ho(G.x,G.z),vs().length(),E,j1()):null,C&&m&&(C.fast=!!m.keys.fast);const X=!L&&ho(g("KeyD")-g("KeyA"),g("KeyW")-g("KeyS"))>(m?.52:.1);R.equip(L,G,X),L&&!R.flying&&R.prepare(0,I,G,!1,!1),p0(),R.surge=1,P0=qe=en=null,h=null,H0=mn=!1,W&&(k.reset((C==null?void 0:C.level)??1),R.walk=!l&&k.level===1,uo=0)}function $4(){var L;if(R.airGear)return fl(R.airGear);R.jump(G)&&(p0(),((L=R.transition)==null?void 0:L.lift)===0&&R.prepare(0,I,G,!1,!1))}function P4(){if(!u0()||qe||gs>0)return;const L=Re==="battle",W=vs(),E=W.lengthSq()<.01,X=E&&L&&$0;E&&W.copy(X?oe:re),W.normalize();const he=X||g("KeyA")||g("KeyD")||g("KeyS");if(!R.flying){p0(),R.evadeAlong(W,he),gs=.72,L&&(b0>0||U0>0)&&(q1=!0),$.sfx(R.lunge?"lunge":"fold");return}const xe=R.mode,ce=g("Space")-v(),Me=k.level,{distance:Te,life:Ee,cooldown:_e,sustained:Ye}=hh(xe,L,Me);if(!he&&!ce&&!L&&g("KeyW")&&(h||H0)){gs=_e,P0={kind:xe,life:Ee,sustained:Ye,level:Me,age:0},$.sfx(xe==="wings"?"dash":Tt()?"dragonLeap":"swordJet"),xe==="wings"&&c.burst(I,"dash");return}const $e=I.clone(),nt=$e.clone().addScaledVector(W,Te),vt=Qe(),Ut=$e.clone();for(let Wt=1;Wt<=Te&&(vt.lerpVectors($e,nt,Wt/Te),!ul(vt,Ut));Wt++)Ut.copy(vt);if(nt.copy(Ut),$e.distanceTo(nt)<1.2){Mt("前路受阻　·　斩开或升高",1.5);return}if(fr.subVectors(nt,$e).normalize(),L&&(b0>0||U0>0)&&(q1=!0),qe={kind:xe,start:$e,end:nt,age:0,life:Ee,sustained:Ye,level:Me},gs=_e,Tt())return $.sfx("dragonLeap");if(xe==="sword"){$.sfx(Ye?"swordJet":"swordRush");return}en={start:$e,end:$e.clone(),life:1.68,left:1.68},$.sfx("dash"),c.burst($e,"dash"),ce?qe.drift=Qe():G.multiplyScalar(.4)}function L1(L){return Le(s.height(L.x,L.z),T.floor(L),w(L.x,L.z),-1/0)}function n6(L,W){return Le(L1(L),se.floor(L.x,W,L.z)+.079)}function s6(L,W){return L.z>93&&L.z<209&&Zr(L.x-Vd(L.z))<2.3?Oo(w8(L.z)+.13,W+1.03):W<.4?r.height(L.x,L.z,et):0}function xs(L,W=L1(L)){const E=W<0&&ie.contains(L),X=W<.4?r.height(L.x,L.z,et):0;if(E&&X<-.5)return Le(X+1.29,W+1.17);if(W<-.5&&X<-900)return W+1.17;const he=Rt!=null&&Rt.riverside&&Re!=="battle"?.84*_d(L.x,L.y,L.z)*(1-ft(W/.65)):0;return Le(1.29+mt(X*.48,-.22,.83),W+1.17)-he}const mr=Qe(),L4=Qe(),ka=Qe(),pi=new Oa;let Ma=!1;function V4(L){const W=L1(L),E=xs(L,W),X=Tt()?4.5+Le(0,-Bt(Y2()?R.flightPitch:jt))*4.3:0;return Le(W,R.clearance(E+X))}const V1=Qe(),dl=Qe(),hi=Qe(),ys=new M1(0,0,0,"YXZ");let D4=-1;function a6(L){if(D4!==R.epoch||R.transition){ys.copy(L),D4=R.epoch;return}const W=Ea(Bt(L.y-ys.y),S0(L.y-ys.y)),E=L.x-ys.x,X=Math.ceil(ho(W,E)/.16);for(let he=0;he<X;he++){L.set(ys.x+E/X,ys.y+W/X,L.z);for(let xe=-1;xe<=1;xe++)if(hi.set(xe*1.72,-2.45,xe?-2.4:-5.1),dl.copy(hi).applyEuler(ys).add(I),V1.copy(hi).applyEuler(L).add(I),pl(V1,dl)){L.copy(ys);return}ys.copy(L)}}function i6(L,W){if(!Tt()||R.size("zhaoye")<.74||!W)return!1;for(let E=-1;E<=1;E++)if(hi.set(E*1.72,-2.45,E?-2.4:-5.1).applyEuler(ys),!(V1.subVectors(L,W).dot(hi)<=0)&&(dl.copy(W).add(hi),V1.copy(L).add(hi),pl(V1,dl)))return!0;return!1}function ul(L,W,E){if(L.y=Le(V4(L),L.y),i6(L,W))return L.copy(W),E==null||E.setScalar(0),!0;const X=pl(L,W,E);return X&&(L.y=Le(L.y,V4(L))),X}function pl(L,W,E){if(L4.copy(L),a.collide(L),!W)return!1;let X=L.distanceToSquared(L4)>.002;return se.collide(W,L,E)&&(X=!0),s.collide(W,L,E)&&(X=!0),T.collide(W,L,E)&&(X=!0),X}function r6(){pi.origin.copy(I).y+=1.43;const L=pi.direction.subVectors(t.position,pi.origin).length();if(L<.18||L>(Tt()?245:20))return;pi.direction.multiplyScalar(1/L);let W=L;const E=se.aim(pi,L+.15,!0);E&&(W=Oo(W,Le(.1,E.distanceTo(pi.origin)-.18))),W<L&&(pi.at(W,t.position),W<1.38&&(Y.visible=!1))}function c6(L){const W=qt.active?0:g("ArrowRight")-g("ArrowLeft"),E=qt.active?0:g("ArrowUp")-g("ArrowDown");if((W||E)&&($0=!1),Fe-=W*L*1.7,jt=mt(jt+E*L,-.99,1.02),$0&&!(dr&&Jo<2.1)){const _e=pe.copy(de.position).sub(I);Fe=Pl(Fe,Ea(-_e.x,-_e.z)+.12,6,L),jt=bo(jt,mt(Ea(_e.y-1.55,ho(_e.x,_e.z))-.035,-.91,.96),6,L)}ll();const X=g("KeyD")-g("KeyA"),he=Re==="battle",xe=ho(X,g("KeyW")-g("KeyS"));if(C&&(xe<=.1||m&&!!m.keys.fast!==C.fast)&&(C=null),Tt()&&m&&!C&&xe>.01){const _e=k.level,Ye=_e===1?.58:.52;k.reset(xe<Ye?1:m.keys.fast?3:2),C4(_e,k.level)}const ce=z();R.prepare(L,I,G,!!(X||g("KeyW")||g("KeyS")),he||!!ce||!!Eo);const Me=vs(),Te=Me.lengthSq()>.01;(Te||qe||(W||E)&&(ge||J))&&p0();const Ee=Te&&ce;if(uo=bo(uo,R.flying&&Ee?1:0,Ee?6.6:10.5,L),R.flying)l6(L,Me,X,W,E,Te,Ee,he);else{if((X||W||E||g("KeyS")||Zr(Fe)>.002||!Fs()||I.z<0)&&(mn=!1),mn&&g("KeyW")){const Ye=Me.length();Me.x=mt((Fd(I.z-3)-I.x)/3,-.15,.15)*Ye,Me.setLength(Ye)}const _e=!!R.stowed;Ma=R.step(L,I,G,Me,Ee,Fe,$0||Eo||!!(Pe||J||Ae||ge||Ft)),_e&&!R.stowed&&R.runOut!=null&&(k.reset(3),R.walk=!1),Wo=Oo(.72,R.speed/16),Es=bo(Es,R.turn*.38,9,L),ci=0}f6()}function l6(L,W,E,X,he,xe,ce,Me){var an;h&&(E||X||he||qe||Me||g("KeyS")||g("Space")||v())&&(h=null);let Te=0;if(h){const Ge=h.sample(I,pe,uo,xs(I));if(Fe=Pl(Fe,Ge.yaw,4.1,L),jt=bo(jt,Ge.pitch,4.2,L),g("KeyW")&&(W.copy(pe),Te=q()?Oo(12,Ge.speed):Ge.speed,Ge.reached)){const rt=h.point;if(mr.copy(I),I.set(...rt.pose.slice(0,3)),ul(I,mr),!rt.custom&&rt.action!=="battle"&&(xa=rt.stage,ke=!1,Rt=null),tl=0,H0=["gate","water","whale","ancestor"].includes(rt.guide),mn=rt.guide==="trail",Fe=rt.heading,jt=rt.pose[3],y=h=null,rt.action==="battle"){di(!0);return}G.setScalar(0),W.setScalar(0),Mt("已抵达　·　"+So(rt),1.6)}}const Ee=T4(),_e=Ee&&xe&&!qe&&jt>=-.13&&jt<.025&&!g("Space")&&!v()&&I.y-xs(I)<1;(E||X||he||g("KeyS")||qe||Math.abs(Fe)>.002||!Ee||I.z<0)&&(mn=!1);const Ye=mn&&_e&&g("KeyW")&&!ce;Ye&&(W.x=mt((Fd(I.z-4.6)-I.x)/4.6,-.15,.15),W.normalize()),ci=bo(ci,Ye?W.x:0,6,L),(E||X||he||g("KeyS")||g("Space")||v()||qe||Me)&&(H0=!1);const $e=I.z-Vt;if(H0&&g("KeyW")){if(xa===11){const Ge=rt=>216+36*ft((rt-50)/255)+167*ft((17-rt)/153);W.y=mt((Ge($e-11)-I.y)/11,-.45,1.72),W.x=mt((-.132*($e-13)-I.x)/13,-.3,.3),W.z=-1,jt=bo(jt,$e>100?-.011:$e>-75?.41:.035,2,L),$e<-370&&(H0=!1)}else if(xa===13){const Ge=rt=>31+227*ft((1738-rt)/503);if(W.y=mt((Ge($e-20)-I.y)/20,-.5,.88),W.z=-1,W.x=.14+.49*ft((1530-$e)/300),Fe=bo(Fe,-.265-1.01*ft((1480-$e)/315),1.7,L),jt=bo(jt,.162-.34*ft((1580-$e)/276),2,L),$e<1260){const rt=I.x-T.tide.x,h0=ft((1260-$e)/86);W.x=.62+h0*.38,W.z=-(1-h0*.91),W.y=mt((258+53*ft((rt+166)/151)-I.y)*.075,-.34,.76),Fe=bo(Fe,-1.29-.21*h0,2,L),jt=bo(jt,-.18,3,L),rt>117&&(H0=!1)}}else if(W.y=0,Rt!=null&&Rt.flightLength){const[Ge,,rt]=Rt.pose;ho(I.x-Ge,I.z-rt)>=Rt.flightLength&&(H0=!1)}W.normalize()}const nt=gl(J)?ft((J.t-.85)/1.4)*ft((J.spec.life-.75-J.t)/.54):0;let vt=Te>0?Te:q4(Ee,uo)+nt*86;const Ut=C&&R.transition?ft(R.transition.phase):1;if(C&&!Te){const Ge=W.length();Ut<1&&!g("Space")&&!v()&&(W.y*=Ut,W.setLength(Ge)),vt=Th(C,Ut,vt,Ge)}if(P0){P0.age+=L;const Ge=P0.age/P0.life;Ge>=1||!(h||H0)||!g("KeyW")?P0=null:P0.kind==="zhaoye"?vt*=1+.72*t2(Ge):vt*=1+(P0.sustained?Ad(Ge,!0):.5*pf(Ge))}const Wt=Y2(),i0=Eo||Pe||J||ge||Ae||Ft,yn=!Wt&&!!(me.firstPerson||$0||h||H0||i0);let N0=Fe-ci,k0=jt;if(Wt&&!i0){const Ge=qe&&(!xe||Tt())?fr:W,rt=ho(Ge.x,Ge.z);N0=rt>.001?Ea(-Ge.x,-Ge.z):R.facing,k0=rt>.001?Ea(Ge.y,rt):Math.sign(Ge.y)*.2}if(Tt()&&!yn){const Ge=N0;N0=R.dragonHeading(L,Ge),!qe&&!i0&&(Wt||g("KeyW"))&&W.applyAxisAngle(Qa,N0-Ge)}if(R.accelerateFlight(L,G,W.multiplyScalar(vt),xe,Wt),Wo=mt(G.length()/(Me?32:56)),C&&R.transition&&(Wo=De.lerp(Oo(.72,C.speed/16),Wo,Ut)),Es=bo(Es,(Tt()&&Wt?0:E*.85)+(Wt?0:X*.45)+2.4*ci,5,L),Ma=!1,(qe==null?void 0:qe.kind)==="wings"){qe.age+=L;const Ge=mt(qe.age/qe.life);ka.lerpVectors(qe.start,qe.end,qh(Ge)),qe.drift&&ka.add(qe.drift.addScaledVector(G,L));const rt=Le(1,Math.ceil(I.distanceTo(ka)));for(let h0=rt;h0>0;h0--)if(mr.copy(I),I.lerp(ka,1/h0),ul(I,mr,G)){Ma=!0;break}en==null||en.end.copy(I),(Ge>=1-1e-9||Ma)&&(c.burst(I,"dash"),qe=null,$.sfx("thunder"))}else{if(ka.copy(G).multiplyScalar(L),qe){const rt=qe.kind==="zhaoye"?Ch:jh,h0=rt(qe.age/qe.life,qe.sustained);qe.age+=L;const ks=rt(qe.age/qe.life,qe.sustained)-h0;ka.addScaledVector(fr,qe.start.distanceTo(qe.end)*ks)}const Ge=Le(1,Math.ceil(ka.length()));for(let rt=0;rt<Ge&&(mr.copy(I),qe?I.addScaledVector(ka,1/Ge):I.addScaledVector(G,L/Ge),_e&&((an=R.transition)==null?void 0:an.base)==null&&(I.y=bo(I.y,xs(I),11*Ee,L/Ge)),!(ul(I,mr,G)&&(Ma=!0,qe)));rt++);qe&&(Ma||qe.age>=qe.life-1e-9)&&(qe=null)}const pt=Tt()?k0:mt(k0,-.52,.61)*(.2+Wo*.69);R.fly(L,N0,G.length(),E,{pitch:pt,free:Wt,immediate:yn})}function f6(){if(Re==="battle"){const E=Qe().subVectors(I,de.position),X=E.length();X<64&&I.addScaledVector(E.normalize(),64-X)}const L=ho(I.x,I.z-Ll.z),W=a.state();if(B2=W.peakDown?4:W.gateDown?3:I.z<5?2:I.z<177?1:0,!h&&y&&u1(I,y).distance<24){const E=y;if(y=null,E.action==="battle"){di(!0);return}Mt("已抵达　·　"+So(E),1.6)}Re==="start"&&!y&&L<153&&I.y<130&&!qe?di(!0):Re==="battle"&&(L>310||I.y>285)&&il()}function D1(L,W){return ro.setFromCamera(x0.set(L/innerWidth*2-1,1-W/innerHeight*2),t),ro.ray.clone()}function d6(L,W,E=!1){const X=M("slice");X.hidden=!1,X.className=E?"stroke":"",X.style.left=L[0]+"px",X.style.top=L[1]+"px",X.style.width=ho(L[0]-W[0],L[1]-W[1])+"px",X.style.transform="rotate("+Ea(W[1]-L[1],W[0]-L[0])+"rad)",X.style.opacity="1"}function u6(L,W,E=1){if(Gn(J))return;if(Ft>0||!u0()||Ae||Pe||qe||ho(W[0]-L[0],W[1]-L[1])<30){M("slice").hidden=!0;return}gr(),hr("rift");const X=D1(...L),he=D1(...W),xe=Qe().crossVectors(X.direction,he.direction).normalize(),ce=new G8().setFromNormalAndCoplanarPoint(xe,t.position),Me=D1((L[0]+W[0])*.5,(L[1]+W[1])*.5);let Te=null,Ee=I1(Me);for(const Ye of[.5,.33,.67,.16,.84,0,1]){const $e=D1(L[0]+Ye*(W[0]-L[0]),L[1]+Ye*(W[1]-L[1])),nt=I1($e,220*E);if(nt!=null&&nt.aerial&&(!Ee||Ee.material==="sea")&&(Ee=nt),nt!=null&&nt.prop&&nt.point.distanceTo(I)<205*E&&(Te=a.cut(ce,$e,E),Te))break}d6(L,W,!0),Xo=W[0]>=L[0]?1:-1,Ft=.58,c.wingBeat("rift"),w0=.31,$.sfx("rift"),nn.play("rift");const _e=mt((L[1]-W[1])/(W[0]-L[0]||.01),-1.3,1.3);if(!Te&&Re==="battle"&&Me.distanceToPoint(de.position)<53)i.seal.getWorldPosition(H),_1(9,E,!1,{kind:"rift",axis:oe,slope:_e,r:wr.rift*Math.sqrt(E)});else if(Te||Ee){fo++;const Ye=Te?Te.z<-240?"rock":"gate":Ee.material,$e=Te||Ee.point;Bs($e,E,"rift",Ye,oe,_e),Mt(E>1?"剑诀成　·　断空":"斩空诀　·　开",1.15)}else fo++,Bs(Wd(Me,o.weather.uniforms.strata,Qe()),E,"rift","air",oe,_e)}function ws(L){const W=s.height(L.x,L.z);return ie.contains(L)?Le(W,r.height(L.x,L.z)):Le(0,W)}function I1(L,W=960){const E=a.aim(L),X=s.aim(L),he=T.aim(L),xe=se.aim(L,W);let ce=null,Me="air",Te=W;for(const _e of[E,X,he,xe]){if(!_e)continue;const Ye=L.origin.distanceTo(_e);Ye>Te||Ye<(_e===xe?.05:2)||(Te=Ye,ce=_e,Me=_e===X?"wood":_e===E&&_e.z<-240?"rock":"gate")}let Ee=2;for(let _e=4;_e<=Te+6;_e+=_e<168?2.5:6){const Ye=Oo(Te,_e);if(L.at(Ye,J0),J0.y<=ws(J0)){let $e=Ee,nt=Ye;for(let Wt=0;Wt<7;Wt++){const i0=($e+nt)*.5;L.at(i0,J0),J0.y>ws(J0)?$e=i0:nt=i0}const vt=L.at(nt,Qe());vt.y=ws(vt);const Ut=vt.y===0||vt.y>s.height(vt.x,vt.z);return{point:vt,material:Ut?"sea":vt.y>18?"rock":"earth",surface:!0}}if(Ye===Te)break;Ee=Ye}return ce?{point:ce,material:Me,prop:ce===E,aerial:ce===he||ce===xe}:null}function G2(L){if(ee.set(0,1,-24).multiplyScalar(de.scale.x).applyQuaternion(de.quaternion).add(de.position),Pe!=null&&Pe.target||Ae!=null&&Ae.target){H.copy((Pe==null?void 0:Pe.target)||Ae.target);return}if(window.__cityAim){It=!1;B0=null;window.__cityAim(H);$t=window.__cityAimMaterial||"earth";return !0;}const W=L||D1(innerWidth*.5,innerHeight*.5);if(It=Re==="home"||Re==="battle"&&($0||!!Pe||!!Ae||W.distanceToPoint(de.position)<51),It){B0=null,$t="boss",i.seal.getWorldPosition(H);return}return I4(W)}function I4(L){const W=I1(L);if(B0=W!=null&&W.prop||W!=null&&W.aerial?W.point:null,$t=(W==null?void 0:W.material)??"air",W)H.copy(W.point);else{const E=o.weather.uniforms.strata;if(Wd(L,E,H),L.direction.y>=.06||I.y>E.x-100)return!0;L.at(165,H),H.z<Vt+3e3&&T.floor(H)>4?(H.y=T.floor(H),$t="gate"):T.zone(I)==="天河灵泉"&&L.direction.y<.06?(L.at(44,H),H.y=230,$t="gate"):L.direction.y<.06&&(H.y=Le(0,s.height(H.x,H.z)),$t=H.y===0?"sea":H.y>18?"rock":"earth")}return!W||!!W.surface}function hl(L){const W=G2(L);return It?null:{free:W,origin:I.clone(),point:H.clone(),kind:$t,yaw:Fe,moving:!!qe||vs().lengthSq()>.01}}function vr(L,W,E=0){if(!L)return null;const X=Qe(-Bt(L.yaw),0,-S0(L.yaw)),he=I.clone().sub(L.origin).dot(X);if(!L.moving&&he<1)return null;let xe=L.kind;const ce=L.point.clone().sub(L.origin);if(L.free)ce.applyAxisAngle(Qa,Fe-L.yaw);else{if(he<=ce.dot(X))return null;const Ut=new Oa(I.clone().addScaledVector(Qa,1.4),re.clone());if(!I4(Ut))return{point:H.clone(),kind:$t,pin:B0};ce.subVectors(H,I),xe=$t}const Me=G.clone(),Te=vs();if(R.flying&&!h&&!Ma&&Te.lengthSq()>.01){const Ut=q4(T4(),z()?1:0);Me.dot(Te)<Ut&&Me.copy(Te).multiplyScalar(Ut)}const Ee=Qe(-Bt(Fe),0,-S0(Fe));Me.addScaledVector(Ee,-Oo(0,Me.dot(Ee)));const _e=Td(Me,qe,xe!=="air"),Ye=Le(0,E-ce.dot(Ee)),$e=ce.addScaledVector(Ee,Ye).add(I).add(_e(W,Qe())),nt=ws($e),vt=$e.z<Vt+3e3?T.floor($e):-1/0;return vt>Le(4,nt)&&(xe!=="air"||$e.y<vt)?($e.y=vt,xe="gate"):(xe!=="air"||$e.y<nt)&&($e.y=nt,xe=nt===0||nt>s.height($e.x,$e.z)?"sea":nt>18?"rock":"earth"),{motion:_e,point:$e,kind:xe}}function R1(L){H.copy(L.point),$t=L.kind,B0=L.pin??null}function Q1(){J&&(J.id==="devour"&&(we.clear(),r.gravity(null),o.abyss=null),J.id==="dragonArmor"?(Kn==null||Kn.clear(),$.stopDragon()):J.view.clear(),e.userData.punchLens=null,nn.cancelInk(J.id),bt===J.id&&p0(),o.divineStill=o.divineTide=0,o.horizon=null,o.wither=!1,$.divine(null),J=null)}function p6(L){if(Q1(),ve&&ds(),L==="dragon"&&!Po){const ce=Re==="battle";!ce&&$n&&!We&&!R.transition&&["ground","sword"].includes(R.mode)?hr("dragonArmor"):p0(),J=Mh(I,bt==="dragonArmor",ce),J.directed&&(Kn??(Kn=zh(e)),nn.play(J.id,hf));return}const W=hl(),E=Ui[L];if(E.page&&W){const ce=vr(W,E.life-.6,54);ce&&R1(ce)}if(L==="tide"){const ce=vr(W,4.3,48);ce&&R1(ce)}const X=Qe(-Bt(Fe),0,-S0(Fe)),he=H.clone();let xe=$t;if(L==="tide"&&xe!=="air"&&(he.y=It?0:ws(he),!It&&za(H)&&(he.y=H.y),xe=It||he.y<=0?"sea":he.y>18?"rock":"earth"),L==="still"&&!It&&he.distanceTo(I)>180&&(he.sub(I).setLength(172).add(I),xe="air"),J=Sh(L,I,X,he,xe,Re==="battle",It,on,e0>0),J.floorAt=xs,L==="devour"&&(J.core=he.clone(),J.bedAt=ws,J.aerial=!J.battle&&(xe==="air"||za(he))),J.view=E.page?Gx(e,J):y0[L]??(y0[L]=ii[L]()),L==="dawn"&&(J.ground=Ah(J,xe==="air"?()=>he.y:ws),J.water=J.ground.some(ce=>ce<=0)),J.battle&&(wo=24),L==="still"||We||!$n||J.battle&&(E.page||L==="dawn")?p0():hr(L),L==="cycle"){const ce=$n&&!We&&!me.firstPerson&&!qe&&vs().lengthSq()<=.01;J.punchView=ce?J.battle?.32:1:0}c.wingBeat(L,L==="still"?.7:J.spec.release),nn.play(L,J.spec)}function h6(){if(!J)return;const{id:L,spec:W,t:E}=J;if(L==="dragonArmor"){Kn==null||Kn.draw(J,Y,t,R.mode==="ground"),J.directed?nn.advance({kind:L,phase:E/hf.life,age:Le(0,E-hf.life)}):nn.cancelInk(L);return}J.camera=t,J.hero=Y.position,J.reduced=We,J.quality=oo,o.divineTide=L==="tide"?ft(E/1.3)*(1-ft((E-6.3)/2.6)):0,o.divineStill=L==="still"?ft((E-.45)/.25)*(1-ft((E-5.75)/.5)):0,W.page&&(o.divineTide=W.sky*ft(E/1.3)*(1-ft((E-W.life-.4)/2.65)),o.horizon=Rp[L],o.wither=L==="waste"),J.view.update(J),e.userData.punchLens=J.punchView&&J.punch?J:null,L==="devour"&&(o.abyss=J,r.gravity(J.material==="air"?null:J),we.update(J,J.core)),nn.advance({kind:L,phase:mt(E/W.life),age:Le(0,E-W.life),dim:We?.45:1}),$.divine(J)}function gl(L){return((L==null?void 0:L.id)==="dragon"||(L==null?void 0:L.id)==="peng")&&L.material!=="air"&&!L.battle&&!h&&!qe&&g("KeyW")&&L.t<L.spec.life-.75}function g6(L){const{id:W,spec:E,axis:X}=L;if(gl(L)&&(L.dir.set(-Bt(Fe),0,-S0(Fe)),X.set(-L.dir.z,0,L.dir.x),L.center.copy(I).addScaledVector(L.dir,154+.8*Le(0,G.dot(L.dir))),L.center.y=ws(L.center),L.water=L.center.y<=0||L.center.y>s.height(L.center.x,L.center.z),L.material=L.water?"sea":L.center.y>18?"rock":"earth",T.floor(L.center)>Le(4,L.center.y)&&(L.water=!1,L.center.y=T.floor(L.center),L.material="gate")),L.target&&L.t<E.life-.64&&on===L.seal&&L.center.copy(Lo),Zu(L)&&(L.battle&&(b0||U0)&&(b0=U0=tn=0,fi=3.7,K0=100,c.burst(U,"ready",2.7),$.sfx("expose"),Mt("祖符吞雷　·　剑意已满")),Ne.charge&&(Ne.charge=0,Ne.wait=4.6,K0=100,c.burst(Ne.mark,"ready",1.8))),!L.target&&L.material!=="air"&&!za(L.center)&&!L.prepared&&L.t>=(L.prepareAt??0)&&(L.prepareAt=L.t+.09,L.prepared=!s.prepareStrike(L.center,L.radius)),Wx(L,(he,xe,ce,Me,Te)=>{gi(he,xe,ce,L.material,X,Te),L.target&&Me<E.life&&J2(L,he,xe,E.power*(Te?.002:.08)),L.front++,!We&&W!=="cycle"&&xe>40&&(Ct=Le(Ct,.21+xe/430))}),Jr(L,E.life)){const he=Ex(L,_o,K0);he.hp>_o&&Mt("荒芜回元　·　气血 +"+(he.hp-_o)),_o=he.hp,K0=he.qi,Bs(L.center,360,E.contact,L.material,X,0,{r:L.radius,divine:!0,formation:!0,myriad:!0})}}function m6(L,W){const E=J;if(E.id==="dragonArmor"){const X=bt===E.id&&$n&&!We&&!qe&&!g("KeyZ")&&!qt.active&&!me.firstPerson&&!R.transition&&["ground","sword"].includes(R.mode);!X&&bt===E.id&&p0(),Dh(E,L,X,(xe,ce)=>{(xe!=="fist"||Q(0)||Q(1))&&$.dragon(xe,ce)})&&(Po=!0,Q1(),Mt("青龙覆甲　·　再施青天化龙诀，苍龙入渊"));return}if(Ih(E,L,I,W),E.t>=E.spec.end)return Q1();if(E.battle&&i.seal.getWorldPosition(Lo),E.spec.page)g6(E);else if(E.id==="tide")E.target&&E.t<=4.3&&E.center.set(Lo.x,0,Lo.z),Jr(E,E.spec.life)&&Bs(E.center,360,"nova",E.material,E.axis,0,{r:E.radius,divine:!0,myriad:!0,formation:!0});else if(E.id==="dawn"){const X=qd/6;for(;E.front<6;){const he=qd-X*(E.front+.5);if(E.t<s3(he))break;E.front++;const xe=E.origin.clone().addScaledVector(E.dir,he);E.material==="air"&&(xe.y=E.center.y),gi(xe,E.radius,"nova",E.material,E.axis)}}else if(Jr(E,5.75)){lo=sn.held||(m==null?void 0:m.attacking),E.marks.length||(c.burst(E.center,"ready",2),E.water&&r.impact(E.center.x,E.center.z,8),E.battle&&(b0||U0)&&U.distanceTo(I)<=sl&&U.distanceTo(E.center)<=E.radius&&(U0=b0=tn=0,fi=2.9,c.burst(U,"ready",1.5)),Ne.charge&&Ne.mark.distanceTo(I)<8&&Ne.mark.distanceTo(E.center)<=E.radius&&(Ne.charge=0,Ne.wait=4.6,c.burst(Ne.mark,"ready",1.5)));for(const X of E.marks)gi(X.to,52,"nova",X.material,E.axis)}if(Jr(E,E.id==="still"?5.75:E.spec.life)&&(Ws=1,We||(E.id!=="cycle"&&(Ct=Le(Ct,1.06),Fo=Le(Fo,.12)),O0=Le(O0,.085))),E.battle&&Ht>0){const X=Rh(E,Lo,on);X&&(E.struck=!0,H.copy(Lo),ef(72,X-(E.spent??0),E.weak))}}function xr(L,W,E,X){const he=pe.subVectors(E,I).length();$.impact(L,W,he,mt(pe.dot(oe)/Le(16,he),-1,1),X)}let R4=-1,yr=0;e.userData.onDebris=(L,W)=>{et-R4<.29||I.distanceToSquared(L)>25e4||(R4=et,xr("collapse",W,L),Ct=Le(Ct,.32))};const wr=Object.fromEntries(ih.map(L=>[L.id,L.r]));function X2(L,W,E,X){o.blasts.strike(L,W,et,I),Vo&&(Vo.length>=160&&Vo.shift(),Vo.push({p:L.toArray(),r:W,kind:E,material:X,time:et}))}function gi(L,W,E,X,he,xe=!1,ce){X!=="boss"&&X!=="air"&&!za(L)&&!(X==="gate"&&L.y>ws(L)+30)&&(L.y=ws(L),X=L.y<=0||L.y>s.height(L.x,L.z)?"sea":L.y>18?"rock":"earth"),Bs(L,Math.min(240,W*3),E,X,he,0,{r:W,secondary:!0,dense:xe,divine:!0,formation:E!=="nine",geng:ce})}function Q4(L,W,E,X=0){const he=W.clone();return L==="great"&&he.set(he.z,0,-he.x),L==="seal"&&he.applyAxisAngle(Qa,.29),L==="rift"&&E&&he.applyAxisAngle(Qa,Math.atan(X*.85)),he}function Bs(L,W,E,X=$t,he=oe,xe=0,ce=null){var K1,H1,Ta,U1,vl;const Me=(ce==null?void 0:ce.stage)??0,Te=a.state(),Ee=!!((K1=Qt[E])!=null&&K1.life)&&E!=="great",_e=E==="nine",Ye=E==="rift",$e=(ce==null?void 0:ce.r)??wr[E]*(E==="rain"?Math.sqrt(W/72):Ye?Math.sqrt(W):1),nt=X==="sea",vt=Q4(E,(ce==null?void 0:ce.axis)||he,nt,xe),Ut=Me?ve==null?void 0:ve.size:0;if(window.__onSkillBurst)window.__onSkillBurst(L.x,L.z,E,$e);if(X2(L,$e,E,X),ce!=null&&ce.secondary?(c.contact(L,$e,E),ce.dense||c.scatter(L,"meteor",$e,vt,X),(E==="meteor"||ce.dense)&&xr(E==="meteor"?E:"nine",X,L,{r:$e,water:nt,geng:ce.geng})):ce!=null&&ce.myriad?c.scatter(L,E,Oo(238,$e),vt,X):(c.strike(L,E,$e,vt,xe,X,Me,Ut),xr(E,X,L,{stage:Me,r:$e,slope:xe,water:nt,geng:ce==null?void 0:ce.geng})),X==="air")return;if(X==="boss"){r.strike(L,E,$e,vt);return}const Wt=s.height(L.x,L.z),i0=s.state(),yn=Me?Me<=2?"rain":Me===3?"great":"nova":E==="stars"||E==="meteor"?"rain":Ee?"nova":E,N0=Me&&(ve!=null&&ve.land)?A8(ve):null,k0=L.z<Vt+3e3,pt=za(L)||X==="gate"&&!o2(L.x,L.z)&&L.y-Wt>$e,an=k0?T.springStats():void 0,Ge=Me&&Me<3,{struck:rt,after:h0,broken:ks,changed:Ms,collapsed:Gt}=ze.strike(L,$e,E,he,{power:Ge?50*Me:Ye?null:W,blast:!Ge&&(Ee||(ce==null?void 0:ce.formation)),north:k0,elevated:pt,terrain:yn,imprint:N0,dense:ce==null?void 0:ce.dense});N0&&Ms&&(ve.printed=!0,ve.bed=Le(0,s.height(L.x,L.z))),Ms&&r.refresh(L.x,L.z,$e*1.6);const Aa=s.height(L.x,L.z),po=Aa<=0,Z0=s.state(),wn=Z0.treesFelled-i0.treesFelled+(((H1=Z0.spring)==null?void 0:H1.treesFelled)??0)-(((Ta=i0.spring)==null?void 0:Ta.treesFelled)??0),rn=(Z0.winterRuins||0)-(i0.winterRuins||0),kr=Math.round(Wt-Aa),g0=k0?cm(ks,T.lastImpact,an,T.springStats()):[];if(Gt&&g0.push("击碎建筑与陈设 "+Gt+" 处"),te.launched&&g0.push("震飞 "+te.launched+" 人"),(U1=Z0.spring)!=null&&U1.pavilionDown&&!((vl=i0.spring)!=null&&vl.pavilionDown)&&g0.push("听瀑钟亭崩塌"),Me===5&&Ms&&N0&&g0.push("掌印入地"),kr>=2&&g0.push((Wt>52?"削山 ":"裂地 ")+kr+" 米"),wn>0&&g0.push("摧木 "+wn+" 株"),rn>0&&g0.push("摧毁楼桥 "+rn+" 座"),Z0.beaconsDown>i0.beaconsDown&&g0.unshift("引路塔倾落 "+(Z0.beaconsDown-i0.beaconsDown)+" 座"),g0.length&&(yr=3.25,j("aftermath",g0.join("　·　"))),nt?r.strike(L,E,$e,vt,Me,Ut):!pt&&(po||Wt<.6)&&r.impact(L.x,L.z,Math.min(11,.18*$e)),!_e&&!(ce!=null&&ce.divine)){bt===E&&!Me&&E!=="lotus"&&(nt||Ee||E==="great")&&(Hn={point:L.clone(),kind:E,r:$e,time:et,wet:nt}),Ct=Le(Ct,Me?.92+.121*Me:Ee?1.25:E==="great"?1:.75),Fo=Le(Fo,(nt?.43:1)*(Me?.072+.009*Me:E==="nova"?.53:Ee?.23:E==="great"?.31:.12));const N1=_f(E)?We?0:.062+.007*Me:Ee?.112:E==="great"?.085:.055;if(O0=Le(O0,N1),!pt&&!nt&&(Me>=2&&Me<5||E==="lotus")){const xl=Me?Me*4:16;for(let l0=0;l0<xl;l0++){if(Me&&(l0%4!==2||l0<Me*2)||E==="lotus"&&l0%3!==2)continue;const Zn=l0*2.4,Mr=$e*(.32+.6*l0/xl);E0.push({point:L.clone().add(Qe(Bt(Zn)*Mr,0,S0(Zn)*Mr)),time:et+.1+l0*(E==="lotus"?.055:.062),r:Me?4+Me*3:$e*.21,kind:"rain",material:X,axis:vt})}E0.sort((l0,Zn)=>l0.time-Zn.time)}}else _e&&!(ce!=null&&ce.secondary)&&(Ms||rt||Gt)&&(Ct=Le(Ct,.26));!Te.peakDown&&h0.peakDown?Mt("山开见海　·　向北寻鲲",3):!Te.gateDown&&h0.gateDown&&Mt("听涛门开　·　前往镇海阁",2)}function v6(){for(;E0.length&&E0[0].time<=et;){const{point:L,r:W,kind:E,material:X,axis:he}=E0.shift();gi(L,W,E,X,he),E==="meteor"&&!We&&(Ct=Le(Ct,.36))}}function _4(L){const{kind:W,r:E,stage:X=0,slope:he=0}=L,xe=Q4(W,L.axis,!0,he);X2(H,E,W,"boss"),r.strike(de.position,W,E,xe,X,X?ve==null?void 0:ve.size:0),xr(W,"boss",H,{stage:X,r:E,slope:he,water:!0,geng:L.geng}),c.strike(H,W,E,xe,he)}function _1(L,W,E,X=null){const he=Re==="battle"&&!(Pe!=null&&Pe.target),xe=L===72&&W>1?"thunder":L===72?"hit":"ready";if($t!=="sea"&&c.burst(H,xe,L===72?1.8:.7),L===9&&(K0=mt(K0+34,0,100)),!he){Bs(H,L*W,L===72?"rain":"nine");return}if(X)_4(X);else{const Me=L===72?"rain":"nine";X2(H,wr[Me],Me,"boss"),xr(Me,"boss",H,{r:wr[Me]}),c.strike(H,Me,wr[Me],oe)}const ce=X??Pe;(ce==null?void 0:ce.seal)!=null&&ce.seal!==on||ef(L,(L===9&&X?1:W)-((ce==null?void 0:ce.spent)??0),E)}function J2(L,W,E,X,he=72){Re!=="battle"||L.seal!==on||Ht<=0||(i.seal.getWorldPosition(Lo),!(W.distanceToSquared(Lo)>E*E)&&(L.spent=(L.spent??0)+X,ef(he,X,L.weak,!0),L.seal!==on&&(L.struck=!0)))}function ef(L,W,E,X=!1){if(Ht<=0||W<=0)return;const he=E||e0>0,xe=W*(L===9?he?21:5:he?100:18),ce=Ht,Me=Ht>100?100:0;if(Ht=Ht-xe<=Me+1e-8?Me:Ht-xe,Ws=.6,Ht===100&&ce>100||Ht===0){on++,on===1&&(el=de.worldToLocal(I.clone()).x<0?-1:1);const Te=on===1?el:-el;i.shatter(Te),W2=Te,Ct=.76,O0=.086,$.sfx("break"),Mt(Ht?"第一道锁印已破":"锁印已破　·　用万剑归一镇钟",3),e0=0,fi=Ht?2.9:100,U0=b0=0,tn=0,Fo=.29,$.sfx("clock"),c.burst(H,"thunder",2.3)}else!X&&L===72&&Mt(he?"金印震动":"玄甲护钟　·　诱其吞雷再出剑",2)}function x6(L){if(!(Re==="start"&&!y&&!a.state().gateDown&&ho(I.x,I.z+145)<98&&I.y<70)){Ne.active=!1,Ne.charge=0,Ne.wait=2.2;return}if(Ne.active||Mt("听涛门　·　护宗阵苏醒",1.8),Ne.active=!0,Ne.wait-=L,!(Ne.wait>0)&&(Ne.charge||(Ne.mark.copy(I),$.sfx("aim"),Mt("阵雷将至　·　"+u+(l?"":" 闪避"),1.2)),Ne.charge+=L/2.15,Ne.charge>=1)){Ne.mark.distanceTo(I)<8&&!qe?(_o=Le(0,_o-16),ya=.8,$.sfx("hurt"),_o===0&&xn("lost")):K0=100,c.burst(Ne.mark,"enemy",1.2);const E=Ne.mark.clone();E.y=Le(0,s.height(E.x,E.z)),Bs(E,9,"nine",E.y?"earth":"sea"),Ne.wait=4.6,Ne.charge=0}}function y6(L){if(Ht<=0){tn=b0=U0=e0=0;return}const W=Ht<=100;if(e0>0){e0=Le(0,e0-L);return}if(!b0&&!U0)fi-=L,fi<=0&&(b0=W?1.76:2.4,U.copy(I),q1=!1,H2.copy(de.position),sl=W?22:17,Mt("吞雷将至　·　"+u+" 闪避",1.5),$.sfx("aim"));else if(b0)b0=Le(0,b0-L),tn=1-b0/(W?1.76:2.4),b0||(U0=.85,$.sfx("dash"));else{U0=Le(0,U0-L);let E=1-U0/.85;const X=pe.copy(U).sub(H2);if(de.position.copy(H2).addScaledVector(X,Math.min(.55,32/X.length())*Math.sin($l*E*.7)),de.rotation.y=Pl(de.rotation.y,Ea(-X.x,-X.z),6,L),U0<=0){tn=0;const he=I.distanceTo(U)>sl||!!qe;if(c.burst(U,"enemy",2.8),r.impact(U.x,U.z,16),xr("rain","sea",U),c.strike(U,"rain",26,oe),he)q1?(e0=5.2,K0=100,wa=0,$0=!0,$.sfx("expose"),Mt("金印显露　·　用"+Qt.rain.name+"破印",1.65)):Mt("躲过雷潮　·　"+u+" 闪避可破甲",2);else if(ya=1,_o=Le(0,_o-(W?36:28)),$.sfx("hurt"),Mt("被雷潮卷中　·　离开红圈",1.8),!_o){xn("lost");return}fi=W?3.5:4.6}}}function za(L){return L.z<Vt+3e3&&L.y>4&&s.height(L.x,L.z)<0}function F4(L,W){!L.target||za(L.target)||L.prepared||$t==="air"||$t==="sea"||L.time<(L.nextPrep??.1)||(L.nextPrep=L.time+.085,L.prepared=!s.prepareStrike(L.target,W))}const W4=new Oa(Qe(),Qe(0,-1,0)),w6=Bm(e,t,o.weather,(L,W)=>{const{x:E,z:X}=L,he=Le(0,s.height(E,X),w(),T.floor(L),0),xe=Le(192,W-he);W4.origin.set(E,he+xe,X);const ce=I1(W4,xe);return Le(he,(ce==null?void 0:ce.point.y)??0)},r.impact),tf=new Oa(Qe(),Qe(.22,1,-.067).normalize());let of=0,nf=!1;function b6(L,W=L){var fd,dd,ud,pd,hd,gd,md,vd;ve&&!Ae&&(ve.age+=L,ve.age>3.6&&ds()),et+=L,Jo+=L,de.visible=!0;const E=Re==="home",X=Re==="battle";wo=Le(0,wo-L);const he=X&&uf(J)&&de.position.distanceTo(J.center)<=J.radius;if(he||(to+=L),d0.copy(I),E){const tt=O.update(L,We,t.aspect);I.set(tt.x,tt.y,tt.z),d0.copy(I),Fe=tt.yaw,jt=tt.pitch,li=0,me.reset(tt.zoom),Z=tt.offset,ll(),de.visible=tt.whale,tt.whale&&(de.scale.setScalar(mt(t.aspect,.69,1.08)),de.position.copy(I).addScaledVector(re,182).addScaledVector(oe,mt(t.aspect-.5)*(-19+Bt(et*.13)*24)),de.position.y+=41+Bt(et*.38)*3+6*mt(1-t.aspect),de.rotation.set(.044*Bt(et),Fe+2.1+Bt(et*.19)*.125,.08*S0(et*.52)))}else{gs=Le(0,gs-L),hs=Le(0,hs-L);const tt=sn.held||(m==null?void 0:m.attacking);if(tt||(lo=!1),tt&&!lo&&!hs&&!Pe&&!Ae&&!ge&&!g("KeyZ")&&u0()&&A4(9),wa=Le(0,wa-L),K0=Oo(100,K0+L*9),Ws=Le(0,Ws-L*2),ya=Le(0,ya-L*1.8),Fo=Le(0,Fo-L*2),en&&(en.left-=L,en.left<=0&&(en=null)),vn&&(vn.age+=L,vn.age>=2.4&&(vn=null)),(X||vn)&&!he){if(!U0){C1+=L*(Ht>100?.15:.235);let He=Qe(18+Bt(C1)*36,40+5*Bt(to*.67)+mt((I.y-29)*.44,-4,35),Ll.z-9+S0(C1)*43);dr&&Jo<2.4&&(He.y-=90*(1-ft(Jo/2.1)),Jo>1.1&&K2===0&&(K2=1,c.burst(Qe(He.x,3,He.z),"ready",3.4),r.impact(He.x,He.z,9),$.sfx("thunder"))),vn&&(He.y=vn.height-vn.age*22),(Jo<.06||dr&&Jo<2.1)&&de.position.copy(He),de.position.lerp(He,1-Math.exp(-1.35*L)),de.rotation.y=Pl(de.rotation.y,2.03+C1,1.8,L)}de.rotation.z=Bt(to*.83)*.068+(W2||1)*Ws*.29,ri-=L,ri<0&&de.position.y<47&&(r.impact(de.position.x,de.position.z,vn?8:U0?6:2.8),ri=vn?.38:1.3),de.rotation.x=Bt(to*.76)*.045,X&&y6(L)}else X||(de.visible=!1);c6(L),(!uf(J)||!Ne.charge||Ne.mark.distanceTo(J.center)>J.radius)&&x6(L),J&&m6(L,W),li=bo(li,(qe==null?void 0:qe.kind)==="wings"?1:Eo?.73:Wo*(.46+uo*.49),6.4,L)}const xe=(qe==null?void 0:qe.kind)==="wings",ce=xe?qe.age/qe.life:0,Me=xe?pf(ce):0,Te=qe||P0,Ee=(Te==null?void 0:Te.kind)==="zhaoye"?Te.age/Te.life:0,_e=t2(Ee);Ee>=.31&&!Te.tail&&(Te.tail=!0,$.sfx("dragonTail"));const Ye=(P0==null?void 0:P0.kind)==="wings"?pf(P0.age/P0.life):Me,$e=(Te==null?void 0:Te.kind)==="sword"?Te.age/Te.life:0,nt=Ad($e,Te==null?void 0:Te.sustained),vt=Te!=null&&Te.sustained?nt:0;if(ps=E?0:mt(ps+(Eo?L*3.8:-L*5)),t6(L),Pe){const tt=Pe.time;Pe.time+=L,Pe.n===72&&F4(Pe,wr.rain*Math.sqrt(Pe.power)),Il(Pe.blades,tt,Pe.time,He=>{if(He.main)return;const Et=H.clone().add(Qe(He.x,0,He.z)),cn=He.r*Math.sqrt(Pe.power);gi(Et,cn,"nine",Pe.material,Pe.axis,!0),Pe.target||J2(Pe,Et,cn,Pe.power/Pe.n,Pe.n)}),Pe.time>=Pe.life&&(_1(Pe.n,Pe.power,Pe.weak),Pe=null)}const Ut=vh(ie.time,L);if(Ae){const tt=Ae.time;if(Ae.kind==="heaven"?(ie.follow(I),Ae.time=Ae.life+Ut):Ae.time+=L,Ae.kind==="stars"){const He=Ae;if(Il(Id,tt,Oo(He.time,He.life),Et=>{if(Et.main)return;const cn=H.clone().add(Qe(Et.x,0,Et.z));gi(cn,Et.r,"meteor",He.material,He.axis),He.target||J2(He,cn,Et.r,He.power*.055)}),He.time>=He.life){for(const Et of Id)Et.at>He.life&&E0.push({point:H.clone().add(Qe(Et.x,0,Et.z)),time:et+Et.at-He.time,r:Et.r,kind:"meteor",material:He.material,axis:He.axis});E0.sort((Et,cn)=>Et.time-cn.time)}}if(Ae.aim&&Ae.time>=b8*Ae.life){const He=vr(Ae.aim,Ae.life-Ae.time,48);Ae.aim=null,He&&(R1(He),Ae.target.copy(H),Ae.prepared=!1,ve.water=$t==="sea",ve.motion=He.motion,ve.releasePhase=Ae.time/Ae.life,ve.right.copy(oe),ve.toward.set(-oe.z,0,oe.x))}if(Ae.kind!=="heaven"&&!((fd=Ae.aim)!=null&&fd.moving)&&F4(Ae,Ae.r),ve&&(ve.phase=mt(Ae.time/Ae.life),ve.point.copy(Ae.target||H),ve.land&&ve.stage===5&&(ve.point.y=ve.ground),ve.phase>=1&&(ve.stage&&Rd(ve,et,I,n.palms,We),ve.age=.001,Jt.land(Ae),$.sfx(Ae.kind+"Impact"))),Ae.time>=Ae.life){const He=X&&!Ae.target,Et=Ae,{nova:cn,kind:Yn,weak:zr}=Ae;Ae=null,Ws=1,Yn==="heaven"?((bt!==Yn||We||!$n)&&(Ct=We?.25:1,Fo=.17),fo++,O0=We?0:.088,He&&Ht>0&&ie.onAxis(de.position,62)&&_1(72,3,zr||e0>0)):He?(Fo=.62,Ct=1,Ht>0?_1(72,Et.power,zr||e0>0,Et):(c.burst(H,"thunder",4),_4(Et),il(!0),$.sfx("win"))):Bs(H,cn?350:200,Yn,$t,oe,0,Et)}}const Wt=Bt(et*1.97)*.067;Y.position.copy(I),R.flying&&(Y.position.y+=Wt*(((dd=R.transition)==null?void 0:dd.phase)??1)),R.transition&&(Y.position.y+=xh(R.transition));const i0=R.mode==="wings"?R.wing.bank*(We?.45:1):null;if(R.flying?Y.rotation.set(R.flightPitch,R.facing,i0??-Es*.29,"YXZ"):Y.rotation.set(0,R.facing,0,"YXZ"),Tt()){const tt=ft((I.y-xs(I)-4.5)/10);Y.rotation.x=mt(R.flightPitch,-.94,.11+.85*tt)*(.84+.12*Wo),a6(Y.rotation)}if(!E&&R.size("zhaoye")>.001){at??(at=gw(e,He=>xs(He)-1.17));const tt=Tt()&&I.y<50&&L1(I)<0?1-ft((I.y-r.height(I.x,I.z,et)-6.5)/3.5):0;_0=at.update(et,L,Y,R,(Te==null?void 0:Te.level)??k.level,Ee,Es,We,tt)}else at==null||at.hide(),_0=0;if(R.jumpSpin<1&&!We&&!me.firstPerson){const tt=n.look.height*.0055;Y.translateY(tt),Y.rotation.x-=2*$l*ft(R.jumpSpin),Y.translateY(-tt)}R.surge<1&&(R.surge=Oo(1,R.surge+L/.4)),(We||me.firstPerson)&&(R.wing.roll=null),R.wing.roll&&(Y.translateY(1.05),Y.rotation.z+=R.wing.roll.angle,Y.translateY(-1.05));const yn=(Pe==null?void 0:Pe.n)===72,N0=(J==null?void 0:J.id)==="dragonArmor",k0=N0&&Lh(J,R.mode==="ground"),pt=Gn(J)&&!N0,an=pt?J.id:(Ae==null?void 0:Ae.kind)||(ge?"geng":yn||Eo?"rain":Pe?"nine":Ft>0?"rift":""),Ge=Ae?Ae.time/Ae.life:Pe?yn?.45+.55*Pe.time/Pe.life:Pe.time/Pe.life:ge?ge.phase==="cast"?.45+.35*mt(ge.t/.68):ge.phase==="finish"?.45+.55*mt(ge.t/ge.hit):.45*mt(ge.age/.42):Ft>0?1-Ft/.58:ps*.45,rt=!an&&!qe&&!E&&Ut>=0&&ie.time<.3,h0={motion:R,transform:k0,reduced:We,armor:N0?J:Po?yh:null,spell:rt?"heaven":an,stage:(Ae==null?void 0:Ae.stage)||0,phase:pt?mt(J.t/(J.id==="still"?.7:J.spec.release)):rt?1+.125*mt(Ut/.3):Ge,speed:Wo,sprint:Le(uo,Ye),cast:Le(ps,ge||yn?.88:Pe?.64:0,Ae||pt?1:0),bank:Tt()?(at==null?void 0:at.turn)??0:i0==null?Es:-1.8*i0,dash:Ye,swordRush:nt,dragonFlow:_0,dragonRush:_e,slash:Xo*Bt($l*Ft/.58)};E||n.update(et,L,h0),k0&&(Y.position.y+=k0.height*Y.scale.x,Y.rotation.x=Y.rotation.z=0),he||(i.update(to,L,{speed:U0?1:.38,expose:e0?1:0,rage:Ht<=100?1:0,hit:Ws}),i.debris(L,r.impact)),ie.tick(L,I,We,W),ie.time<1.5&&nn.advance({kind:"heaven",phase:mt(1+ie.time/Qt.heaven.life),age:Le(0,ie.time),dim:We?.55:1}),a.update(L,et),v6(),a0.subVectors(I,d0).divideScalar(L),T1=a0.length();const ks=a.state();s.scars.lerp(x0.set(ks.gateDown?1:0,ks.peakDown?1:0),1-Math.exp(-3.7*L)),s.update(L,et,I,a0,xe,oo,B1),T.update(L,et,I,a0,xe,oo),te.update(L,et,I,oo),le.update(et,I),N.update(et,I,oo),ne.update(et,I,oo),fe.update(et,I,oo),r.update(L,et,I,a0,xe||_e>0,oo,R.flying,R,Tt()?at==null?void 0:at.waterline():null),E2-=L,!E&&R.flying&&T1>14&&I.y<(Tt()?7.7:3.2)&&E2<=0&&($.sfx("water"),E2=.55),Ft=Le(0,Ft-L),w0>0&&(w0=Le(0,w0-L),M("slice").style.opacity=String(w0/.31),w0||(M("slice").hidden=!0)),Ct=Le(0,Ct-L*1.85);const Ms=ft((5-I.y)/3),Gt=g("KeyZ")&&!E&&!X&&!Pe&&!Ae,Aa=We?0:Me,po=!We&&xe?ft(ce/.085)*(1-ft((ce-.1)/.12)):0,Z0=Ms*(1.5*Wo+Aa*1.1),wn=uo*(We?.2:1),rn=X||E?0:j0(),kr=rn?Qd(I.x,I.z)*(1-ft((I.y-s.height(I.x,I.z)-2)/8)):0,{shoulder:g0}=me,K1=We?0:nt*g0,H1=We?0:(((ud=R.lunge)==null?void 0:ud.power)??0)*g0,Ta=ge&&(ge.phase==="raise"||ge.phase==="hold");if(Ta){const tt=!me.firstPerson&&!X&&(Gt?!ge.target:bt==="rain"&&$n&&!We&&!qe);ge.lift=tt?vy(ge,xs(I),Gt):null,bt==="rain"&&(Gt||ge.lift==null)&&p0()}const U1=!E&&!X&&!Gt&&!Eo&&!bt,vl=((pd=R.transition)==null?void 0:pd.style)==="still"&&R.gear==="sword";if(it=bo(it,U1&&(!R.flying||vl)?1:0,6,L),Yt=bo(Yt,U1&&R.mode==="swim"?1:0,6,L),k4(E,rn,kr,Aa,Z0-.48*po,wn,Gt),Y.visible=!E&&me.distance>=2,!E){const tt=We?0:Bt(et*96)*(.072*ya+.035*Fo);t.position.y+=g0*(Wt*.33+tt+(Gt?1.8:Z0*.37))}const N1=E||We?0:Ct*Ct*g0;t.position.x+=Bt(et*84)*.13*N1;const xl=Es*(De.lerp(.023,.115,rn)+wn*.035)+Aa*(.027+.07*fr.dot(oe));if(t.rotation.set(Gt?De.lerp(-jt,-.22,g0):jt-(Z0*.033+Yt*.25)*g0,Gt?Fe+$l:Fe-ci*.36*g0,We?0:-xl*g0,"YXZ"),!E&&Tt())e3(t,I,Fe,jt,me,Gt,n.eyeHeight,X&&$0);else if(!E&&((hd=R.transition)==null?void 0:hd.from)==="zhaoye"&&!R.transition.to&&!me.firstPerson){const tt=1-ft(R.transition.phase);F0.aspect=t.aspect,e3(F0,I,Fe,jt,me,Gt,n.eyeHeight,X&&$0),t.position.lerp(F0.position,tt),t.quaternion.slerp(F0.quaternion,tt)}Gt||O2.set(t.position,t.getWorldDirection(pe));const l0=!!bt&&$n&&!We&&!qe&&!Gt;let Zn=Tw(t,Un,Ae||Pe,L,l0?X?.47:1:0);if(J&&(Gt&&bt===J.id&&p0(),J.punchView&&(Gt||qe||We||!$n||me.firstPerson||qt.active)&&p0(),N0||(J.directed=l0&&bt===J.id),J.directed&&!N0&&(J.id==="dawn"&&(Y.position.y+=Ap(J.t),Y.rotation.y+=dv(J.t),Y.rotation.x=De.lerp(Y.rotation.x,-.09,g2(J.t))),Zn+=J.spec.page?J.view.frame(t,F0,I):uv(t,F0,J,I),J.spec.page&&J.t<1.47))){const tt=ft(J.t/.29)*(1-ft((J.t-.74)/.73)),He=pe.subVectors(F0.position,I).dot(J.axis)<0?1:-1;J.stanceSide??(J.stanceSide=He),Y.rotation.y+=J.stanceSide*1.99*tt}if(J!=null&&J.punchView&&J.punch){const{hit:tt,recoil:He,load:Et}=J.punch,cn=J.punchView*tt.force,Yn=cn*He;t.rotateY((.044*tt.side-.008)*Yn),t.rotateX((.051*tt.dy-.012)*Yn),t.rotateZ(tt.side*.072*Yn),Zn+=cn*(15*He-4*Et)}const Mr=ge&&(Ta?ge.lift!=null:l0&&bt==="rain"&&!X&&!me.firstPerson);let sd=0,ad=!1;if(Mr){if(ge.lift!=null&&(Ta||ge.phase==="cast")){const tt=Ta?0:ge.t;sd=ft((ge.age-.32)/.49)*(1-ft(tt/.28));const He=ge.lift*(1-ft((tt-.31)/.82));Y.position.y+=He,ad=He>0}Zn+=xy(t,ge,Gt,We,y4,Tt())}if(bt==="heaven"&&(ie.time>=5.4||qt.active||!l0)&&p0(),e.userData.heavenLens=l0&&bt==="heaven",e.userData.heavenLens){const tt=ft((ie.time+1.85)/.54)*(1-ft((ie.time-.06)/.86));Zn+=ie.frame(t,X?.44+.43*tt:1)}if(ve&&(Rd(ve,et,I,n.palms,We),l0&&bt===ve.kind&&!qt.active&&(Zn+=k8(t,ve,I,X)),nn.advance(ve)),Hn){const{point:tt,kind:He,r:Et,time:cn,wet:Yn}=Hn,zr=et-cn,Z1=He==="rift",df=He==="great",xd=Z1?2.12:He==="rain"?1.49:Yn?3.17:2.45;if(zr>=xd||!l0||qt.active||X)Hn=null;else{const yd=ft(zr/(Z1?.47:Yn?.72:.61))*(1-ft((zr/xd-.59)/.41)),P6=I.distanceTo(tt),L6=Z1?1.92:df?1.42:He==="nova"?1.08:1.18;F0.position.copy(t.position),F0.position.y=Le(t.position.y,tt.y+L6*Et),F0.position.addScaledVector(oe,(df?.32:Z1?.43:-.28)*Et).addScaledVector(re,-Le(Et*.14,Et*(df?2.16:Yn?1.63:1.44)-P6)),W0.copy(tt),W0.y+=Et*(He==="nova"?.31:Z1?.076:.107),F0.lookAt(W0),t.position.lerp(F0.position,yd),t.quaternion.slerp(F0.quaternion,yd)}}Tt()&&!R.transition&&(Mr||J!=null&&J.directed&&J.id==="dawn")&&(at==null||at.syncSeat(Y));const A6=I.y<0&&ie.contains(t.position),D6=I.y<0&&!A6&&r.height(t.position.x,t.position.z)<-900;t.position.y=Le(A6||R.mode==="swim"?r.height(t.position.x,t.position.z)+.76:D6?-1/0:.76,s.height(t.position.x,t.position.z)+.65+kr*.62,w(t.position.x,t.position.z)+.65,T.floor(t.position)+.65,t.position.y+S0(et*56)*.19*N1),!E&&!l0&&!Mr&&me.distance>0&&r6();const T6=55+kr*4.8+Zn+N1*6+Wo*5+wn*14+ps*2,cf=De.lerp(70+Wo*3+wn*7,T6,g0),q6=De.lerp(86,X?91:100,g0),id=cf-7*po*g0+Me*(We?3:q6-cf)+(Te!=null&&Te.sustained?16:3)*K1+8*H1+(We?0:_e*g0*8)+0*Le(0,0-cf),C6=Te||R.lunge?38:l0&&(bt==="heaven"||bt==="rain"||_f(bt))?25:9,j6=J!=null&&J.punchView&&((gd=J.punch)!=null&&gd.hit.final)?W:L;t.fov=E?id:bo(t.fov,id,C6,j6),k0&&Vh(t,n,k0),t.userData.dragonSeat=Tt()&&!E&&!me.firstPerson?Y.position:null,t.updateProjectionMatrix(),t.updateMatrixWorld(),s.cullCreek(t),J&&h6(),G2(ge?O2:void 0),my(x4,ge,l0&&!X,We,L),ol==null||ol(ge,We,Y.visible&&!me.firstPerson?t:null),nl==null||nl(ge,We),nn.geng(ge,We),$.geng(ge);const $6=l0||Gt&&Y.visible?1:De.smoothstep(me.distance,3,5.5),lf=(J==null?void 0:J.id)==="dawn"&&J.directed,rd=E||l0||Gt||an?0:j1()*(1-Le(uo,Me)),ff=o.weather.state;of-=L,!E&&ff&&(ff.rain>.01||ff.snow>.01)?(of<=0||tf.origin.distanceToSquared(I)>9)&&(tf.origin.copy(I),nf=!!I1(tf,44),of=.12):nf=!1;const cd=o.weather.update(et,I,L,nf,E||X||l0,We,Math.max(((md=e.userData.tianchui)==null?void 0:md.weight)??0,((vd=e.userData.ancestorLayer)==null?void 0:vd.twilight)??0));w6(et,cd),c.draw(et,L,{motion:R,ritual:ve,reduced:We,wingDistance:me.distance,wheelLifted:ad,wingScale:(k0?0:1)*(1-.78*rd)*(1-.26*sd-(lf?.24*g2(J.t):0))*(J!=null&&J.spec.page?.26+.74*ft((J.t-.8)/.68):1),backlit:lf?ft(J.t/1.12)*(1-ft((J.t-4.78)/1.26)):0,hero:Y,transform:k0,prevPos:d0,spine:n.head.parent,palms:n.palms,groundAt:s.height,stance:an,phase:Ge,head:ee,goal:H,show:E,scenic:rd>.5?1:rn,power:Me?li:De.lerp(li,li*uo,rn),run:Wo,cast:ps,fly:Me,dragonRush:_e,swordRush:nt,swordJet:vt,swordPhase:$e,sprint:uo,blink:Me,blinkPhase:ce,dashDir:fr,shot:Pe,giant:Ae,charge:tn,mark:U,radius:sl,echo:en,expose:e0,ward:Ne.active?Ne:null});const ld=s.height(I.x,I.z);h0.handFocus=Q,h0.hideHands=E||me.firstPerson||qt.active,h0.silhouette=lf&&J.t>=2.1&&J.t<4.6,$.tick(et,L,Wo,{weather:cd,yaw:Math.atan2(t.matrixWorld.elements[8],t.matrixWorld.elements[10]),pose:h0,handFacing:S0(Y.rotation.y-Fe)*(Gt?-1:1),casting:(Ae==null?void 0:Ae.kind)||"",castPhase:Ae?Ae.time/Ae.life:0,ritual:(ve==null?void 0:ve.kind)||"",landing:(ve==null?void 0:ve.age)??0,stage:(ve==null?void 0:ve.stage)??0,phase:(ve==null?void 0:ve.phase)??0,altitude:I.y-Le(0,ld),ground:ld,grove:rn?M8(I.x,I.z):0,meadow:rn?Qd(I.x,I.z):0,stream:rn*mt((I.x-Vd(I.z))*S0(Fe)*.13,-1,1),flight:T1,dash:xe,sprint:uo,blink:Me,blinkPhase:ce,dashDir:fr}),k6(L),o.render(et,Te!=null&&Te.sustained?.58*K1:Le(.39*H1,Me*(We?.3:1)),ya,(Fo+.09*Me)*(We?.17:1),uo*(We?.2:1),a0,We,E&&O.point.name==="叠霄城"?O.point.site:null,k0||Tt()||Ta||J!=null&&J.spec.page&&J.directed?0:$6*(1-it)),E&&K.draw(L,We)}function k6(L){if(Re==="home")return;const W=$n&&Re!=="battle"&&!!bt,E=W&&bt===(ve==null?void 0:ve.kind),X=W&&bt==="heaven"&&ie.time<3.45,he=W&&bt===(J==null?void 0:J.id)&&(Gn(J)||J.id==="dawn"&&J.t<6.93||J.spec.page&&J.t<J.spec.end-.38),xe=(ge==null?void 0:ge.lift)!=null&&(ge.phase==="raise"||ge.phase==="hold");M("play").classList.toggle("viewing-wheel",xe),M("play").classList.toggle("spectacle",he||X||W&&bt==="rain"&&!!ge&&(ge.phase==="raise"||ge.phase==="finish"||ge.phase==="cast")||E&&ve.age<(We?1.16:2.54)),M("play").classList.toggle("performing",!!(W&&(he||Hn||Ae||ge!=null&&ge.kind||(Pe==null?void 0:Pe.n)===72||E&&ve.age<.8)));const ce=Re==="battle",Me=Re==="start"&&!y&&Zr(I.x)<600&&I.z>=-820&&I.z<=600;t.getWorldDirection(A),_.update(et,I,V2(A.x,A.z),ce?{pose:de.position.toArray()}:y,ce,uo);const Te=a.state(),Ee=Ac.find(po=>ho(I.x-po.x,I.z-po.z)<185),_e=!o2(I.x,I.z),Ye=_e&&T8(I.x,I.z,820,1900),$e=H0&&(Rt==null?void 0:Rt.theme)&&Rt.label||!ta||(x==null?void 0:x.active)||!ta||!ta||!ta||_e&&(Ye?So(Ye):nr(q8(I.x,I.z)))||(Ee==null?void 0:Ee.name)||T.zone(I)||(I.z<-2850?"北溟云海":I.z<-820?"北溟群岛":"")||(Fs()?I.z>65?"青岚古径":I.z>-175?"飞花汀":"望岚亭":ho(I.x-414,I.z-12)<205?"惊雷峰":eo()?"霁雪镇":I.y>125?"凌云渡":Zr(I.x)>600||I.z>580?"东溟远海":I.z>1?"裂潮湾":I.z>-88?"丹枫汀":I.z>-185?"听涛门":I.z>-396?"镇海阁":"沉钟海");j("place",ce?"沉钟海":$e);const nt=R.flying?Math.round(T1):R.speed.toFixed(1),vt=l?"":" "+k.label,Ut=R.flying?Math.round(I.y)+" 米　·　":"";j("height",R.label+vt+"　·　"+Ut+nt+" 米/秒");const Wt=M("focus");Wt.classList.toggle("acquired",!!B0),yr=Le(0,yr-L),M("aftermath").style.opacity=String(mt(Oo(yr,3.25-yr)*3)),M("hp").style.width=_o+"%",M("qi").style.width=K0+"%";const i0=M("enemy");i0.hidden!==!ce&&(i0.hidden=!ce);const yn=!!(ce&&$0||g("KeyZ")||Ae||xe);Wt.hidden!==yn&&(Wt.hidden=yn),M("life").style.width=Ht*.5+"%";const N0=Ht===0?"锁印已破　·　可镇钟":e0>0?"金印显露　"+e0.toFixed(1)+" 秒":tn?"吞雷　·　立即离开雷圈":"锁印　"+(2-on)+" / 2　·　玄甲";j("enemyState",N0),us-=L;const k0=M("notice");k0.hidden!==us<=0&&(k0.hidden=us<=0),us>0&&(k0.style.opacity=String(mt(us*3)));let pt="";if(ce)Ht<=0?pt="T　·　技能一左侧万剑归一镇钟":e0?pt="T　·　技能一正上大庚剑阵破印":tn||b0?pt=u+" 闪出红圈":K0<100?pt="按住左键，九剑回复剑意":Jo<7&&(pt="等待金印显露　·　Tab 切换锁定");else if(Ne.charge>0)pt="离开红圈，右键斩开山门";else if(h)pt=g("KeyW")?"转向即可离开航线":"按住 W 跟随道标";else if(H0){const po=Rt!=null&&Rt.theme?Rt.hint:"沿航线飞行";g("KeyW")?tl<150&&Jo<8&&(pt="转向即可自由飞行"):pt="按住 W "+po}else Me?I.z<-350||Te.peakDown?pt="向北飞往沉钟海":I.z<-150||Te.gateDown?pt="T　·　技能一左侧万剑归一开山":I.z<0&&I.y<85?pt="瞄准听涛门，右键斩空":Jo<8&&I.z>118&&!g("KeyW")?pt=me.firstPerson?"滚轮拉远回第三人称":Y2()?"W 随镜头前飞　A/D 转身侧飞":"W 前进　鼠标转向":I.z<118&&(pt="穿过丹枫林，前往听涛门"):mn&&!g("KeyW")&&(pt="按住 W 穿林入花海");if(qe||Ae?pt="":!ce&&Jt.next.stage>1&&!Eo&&!Pe&&!Ne.charge&&!h&&(pt="T　·　技能一　·　下方偏右　·　下一式　"+Jt.next.word),m&&(m.showLock(ce,$0),pt=vw({trailAssist:mn,skyAssist:H0,closeView:Rt,tourDistance:tl,warning:b0,qi:K0,forwardHeld:g("KeyW"),fight:ce,armor:Ht,expose:e0,charge:tn,course:h,dash:qe,sprint:uo,route:Me,pos:I,state:Te,ward:Ne,giant:Ae,age:Jo})),m==null||m.showMotion(R),!Ne.charge&&!Ae&&!J&&!ge&&!qe&&!ve&&!g("KeyZ")){if(!R.gear&&(R.jumpCount>0||R.airGear)&&!(ce&&(tn||b0)))pt=h5(R,l);else if(!ce&&!Eo&&!Pe){const Z0=h5(R,l,Jo);R.gear?l?(!pt||!(h||H0||mn||Me))&&(pt=Z0):pt=pt?Z0+`
`+pt:Z0:!h&&(!y||R.mode==="swim")&&Jt.next.stage===1&&(pt=Z0)}}if(z6(ge),ge&&(pt=ge.kind?"":ge.queued?"阵合即发":ge.target?l?"选一式收阵":"选一式收阵　·　左键绞杀":xe?l?"滑动屏幕瞄准":"移动鼠标瞄准":l?"瞄准后点「向前布阵」":"瞄准阵心　·　按住 Z 观阵"),Gn(J)&&(pt=""),yl(J)){const po=J.marks.length;pt=(l?"九剑留痕":"左键留痕")+" "+po+"/3　·　"+(l?"点收剑":"右键收剑")+"　"+(5.5-J.t).toFixed(1)+" 秒"}if(l){const po=yl(J)?"收剑":"斩空";D.textContent!==po&&(D.textContent=po)}const an=R.flying?g("Space")-v():0;S.setTips(pt,an>0?"空格":an<0?"Ctrl":""),y?C0.set(...y.pose.slice(0,3)):!Te.gateDown&&I.z>-148?C0.set(0,17,-145):!Te.peakDown&&I.z>-345?C0.set(0,54,-325):C0.set(0,31,Ll.z);const Ge=ce?H:C0,rt=I.distanceTo(Ge);ae.copy(Ge).project(t);const h0=ae.z<=1&&ae.z>0&&Zr(ae.x)<.93&&Zr(ae.y)<.79,ks=!g("KeyZ")&&(y?rt>32:!eo()&&(ce?$0||e0>0||Ht<=0:Me&&rt>92&&!B0&&xa<6)),Ms=C0.z===-145?"听涛门":C0.z===-325?"孤峰":"沉钟海";S.setTarget(50+50*ae.x,50-50*ae.y,ks&&h0&&(!ge||ce),ce?e0>0?"破印":"":y?"":Ms+" · "+Math.round(rt)+" 米");const Gt=Gn(J)?J.spec.release-J.t:Ae?Ae.life-Ae.time:0,Aa=[hs,Ft,gs,Gt];S.skills.forEach((po,Z0)=>{const wn=Aa[Z0];po.classList.toggle("dim",wn>.01),po.classList.toggle("ready",wn<=.01&&Z0===3&&!!(Eo||e0||ce&&Ht<=0));const rn=wn>.01&&wn<20?wn.toFixed(1):"";V[Z0].textContent!==rn&&(V[Z0].textContent=rn)})}function M6(){const L=innerWidth*.25,W=innerHeight*.12;u6([L,innerHeight*.5+W],[L*3,innerHeight*.5-W])}function E4(L){if(Gn(J))return"施法中";if(Ui[L]&&wo>0)return"调息 "+wo.toFixed(1)+" 秒";if(Ae||Pe||ge)return"施法中";if(g("KeyZ"))return"回望中";if(L==="great"&&Re==="battle"&&Ht>0)return"先破两道锁印";if(L==="rain"&&K0<99.99)return"九剑回复剑意";if(L==="heaven"&&ie.left>0)return"剑气未尽 "+ie.left.toFixed(1)+" 秒";if(L==="rift"&&qe)return qe.kind==="wings"?"瞬遁中":"冲刺中";const W=L==="nine"?hs:L==="rift"?Ft:L==="rain"?wa:0;return W>0?"调息 "+W.toFixed(1)+" 秒":""}function sf(L){if(!u0())return;if(pn.some(E=>E.id===L)){fl(L);return}const W=E4(L);if(W){Mt(W,1.25);return}if(window.__onSkill)window.__onSkill(L);(Ui[L]?p6(L):L==="rift"?M6():L==="rain"?Xp():o6(L))}const z6=yy(M("play")),nn=Ky(),mi=d.unlock??rh();function B4(L,W){var X;if(!(mi!=null&&mi.label(L)))return!1;if(!((X=window.HTMLDialogElement)!=null&&X.prototype.showModal))return Mt("请更新客户端或换用新版浏览器后解锁。"),!0;const E=Ze;return Ze="unlock",al(),sn.release(),$.mute(!0),mi.open(L,he=>{Ze=E,$.mute(Nn||!!Ze),Os(),he&&W()}),!0}const qt=Nm({chain:Jt,inDragonMail:()=>Po,currentTravel:()=>R.gear,sound:()=>$.sfx("select"),why:E4,lock:function(){return ''},cast:sf}),O4={mobile:l,riding:Tt,playing:u0,wheel:qt,pause:()=>xn("help"),attack:()=>{lo=!1,ge?P1("silk"):g("KeyZ")||A4(9)},cut:()=>yl(J)?bh(J):ge?P1("cancel"):sf("rift"),orderArray:P1,turn(L,W){(L||W)&&($0=!1,(bt==="heaven"||bt==="rain"||bt===(J==null?void 0:J.id)||J!=null&&J.punchView)&&p0(),mn=H0=!1,h=null),Fe-=L*.0027,jt=mt(jt-W*.0027,-1,1),ll()},zoom(L){if(!L)return;p0();const W=me.firstPerson;me.scroll(L),!W&&me.firstPerson&&(Un=jl())}},sn=ch(f.domElement,O4),ml=M("flightLock");if(!l&&document.fullscreenEnabled&&((od=navigator.keyboard)!=null&&od.lock)&&!navigator.userAgent.includes("Electron/")){let E=function(X){S.setSwitch("flightLock",X),ms.enable(X)};ml.hidden=!1;const L="zhaoyuan.flightLock";let W=sn.mode==="native";try{W&&(W=localStorage.getItem(L)!=="false")}catch{}E(W),ml.onclick=()=>{const X=ml.getAttribute("aria-checked")!=="true";E(X);try{localStorage.setItem(L,String(X))}catch{}}}function K4(L){return!u0()||qt.active?!1:Pe||Ae||Gn(J)||ge||qe||g("KeyZ")?(Mt("收势后再开轮盘",.95),!1):(sn.reset(),J&&p0(),qt.open(L),!0)}function H4(){Re==="battle"&&($0=!$0,Mt($0?"已锁定负钟鲲":"自由视角",1))}function U4(){Po=!1,ie.reset(),Jt.reset(),ze.reset(),r.reset(),fo=0,Re==="battle"?di(!1):$1(xa,Rt,ke?M4:void 0),Mt("山海复原",1.4)}function af(){m||(document.removeEventListener("pointerdown",Sa,!0),document.removeEventListener("touchstart",Sa,!0),window.removeEventListener("pointerdown",Sa,!0),window.removeEventListener("touchstart",Sa,!0),l||(l=!0,R.walk=!1,u="点闪避",document.documentElement.classList.add("mobile"),sn.useTouch(),ms.enable(!1),ml.hidden=!0,S.useTouch(),oo=zd(),W1.value=Sd(globalThis,!0),vi()),zw(),m=yw(f.domElement,S,{...O4,releaseSpellView:p0,openWheel:K4,toggleLock:H4,changeMount:L=>fl(R.gear===L?"":L),jump:$4,teleport:P4,map:()=>rl(!0)}))}function Sa(L){(L.type==="touchstart"||L.pointerType==="touch"||L.pointerType==="pen")&&af()}l?af():(document.addEventListener("pointerdown",Sa,!0),document.addEventListener("touchstart",Sa,{capture:!0,passive:!0}),window.addEventListener("pointerdown",Sa,!0),window.addEventListener("touchstart",Sa,{capture:!0,passive:!0}));function Os(){u0()?(sn.capture(),ms.capture()):(sn.release(),ms.release())}document.addEventListener("click",L=>{const W=L.target.closest("button");if(!(!W||W.dataset.touch)){if((L.detail||!W.closest("#sheet, #palette"))&&W.blur(),W.dataset.mobileAction==="reset"){const E=Re==="battle";S.confirm(E?"重新挑战":"重置场景",E?"将修复场景，重置指法，从第一道锁印重新开始。":"将修复所有区域、重置指法，回到本次出发点。",()=>{pr(),u0()&&U4()})}else W.dataset.mobileAction==="battle"?($.start(),pr(),ba(oa.get("battle"))):W.dataset.action==="home"&&Ze==="help"?S.confirm("返回首页","本局进度将清除，角色外观会保留。",()=>ui("home")):W.dataset.page?S.showPage(W.dataset.page):Pi&&W.dataset.travel?($.start(),ba(oa.get(W.dataset.travel),!0)):W.dataset.look?co.pick(W.dataset.look):Z2(W.dataset.action);Os()}});const N4=L=>L==="KeyT";addEventListener("keydown",L=>{var E,X,he,xe,ce,Me,Te,Ee,_e,Ye,$e;const W=L.code;if(!((E=M("mirror"))!=null&&E.open||(X=M("changelogDialog"))!=null&&X.open||(he=M("changelogDialog"))!=null&&he.hasAttribute("open")||Ze==="unlock"||M("decision").open||L.isComposing||L.metaKey)){if(L.ctrlKey||kp(W)){if(!u0()||L.altKey||!G9(W))return;L.preventDefault()}if(!(Ze==="help"&&((ce=(xe=L.target).matches)!=null&&ce.call(xe,'select, input[type="range"], summary'))&&W!=="Escape")){if(Ze==="atlas"){ue.key(L);return}if(W==="KeyM"&&Ze!=="palette"&&!L.ctrlKey&&!L.metaKey&&!L.altKey){L.preventDefault(),L.repeat||rl(!0);return}if(!((W==="Tab"||W==="Enter"||W==="Space")&&(Re==="home"||!M("sheet").hidden)&&Ze!=="palette"&&(W==="Tab"||(Te=(Me=L.target).closest)!=null&&Te.call(Me,"button")))){if(W==="Backquote"){if(qt.active||Ze&&Ze!=="palette"||L.altKey||L.ctrlKey||L.target.isContentEditable||(_e=(Ee=L.target).matches)!=null&&_e.call(Ee,"input, textarea, select"))return;L.preventDefault(),L.repeat||co.next();return}if(Ze==="palette"||W==="KeyG"&&!qt.active){if(W==="Tab"||W==="Enter"&&(($e=(Ye=L.target).closest)!=null&&$e.call(Ye,"button"))||(!L.ctrlKey&&!L.metaKey&&L.preventDefault(),L.repeat||L.ctrlKey||L.metaKey))return;W==="KeyG"||W==="Escape"||W==="Enter"?(Go(),Os()):co.key(W);return}if(!(Ze==="help"&&["ArrowDown","ArrowUp","Space"].includes(W))){if((N4(W)||W==="KeyR")&&u0()){L.preventDefault(),L.repeat||(qt.active&&W==="KeyR"?qt.switchPage("travel"):K4(W));return}if(["Space","Tab","ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(W)&&L.preventDefault(),!L.repeat){if($.start(),W==="Escape"||Pi&&W==="Slash"){if(qt.active){qt.close();return}Z2("help"),Os();return}if(qt.active){qt.page==="travel"&&/^Key[WASD]$/.test(W)&&p.add(W),/^Digit[126]$/.test(W)&&(L.preventDefault(),qt.shortcut(Number(W.at(-1))));return}if(/^Digit[0-9]$/.test(W)&&u0()){L.preventDefault();if(!L.repeat){const _n=Number(W.at(-1)),_ids=["rain","tide","great","dawn","lotus","palm","stars","heaven","seal"];const _id=_n===0?"nova":_ids[_n-1];if(_id)sf(_id);}return}if(W==="Minus"&&u0()){L.preventDefault();if(!L.repeat)sf("still");return}if(Re==="home"&&!Ze&&(W==="ArrowLeft"||W==="ArrowRight")){O.step(W==="ArrowLeft"?-1:1);return}if(W==="Enter"){Ze?pr():Re==="home"&&ui("start"),Os();return}if(!Ze){if(Pi&&W==="KeyN"){co.next();return}if(Pi&&Xd.has(W)&&!L.ctrlKey&&!L.metaKey){ba(Xd.get(W)),Os();return}if(W==="KeyU"&&Z2("mute"),!!u0()){if(Pi&&W==="Home"&&R.flying)return U4();if(!L.altKey){if(W==="KeyX")return ge?P1("cancel"):fl("");if(W==="KeyC")return j4(!1);if(W==="Space"&&$4(),bp(W))return j4(!0);if(W==="Key"+ti&&!g("KeyZ"))return P4()}if(ge!=null&&ge.target&&/^Digit[1-4]$/.test(W))return P1(K3[Number(W.at(-1))-1]);W==="KeyV"&&document.body.classList.toggle("clean"),p.add(W),(bt||J!=null&&J.punchView)&&vs().lengthSq()>.01&&p0(),W==="Tab"&&Re==="battle"&&H4()}}}}}}}}),addEventListener("keyup",L=>{const W=L.code;p.delete(W),W==="Space"&&Ze==="palette"&&co.compare(!1),(N4(W)||W==="KeyR"&&qt.active)&&(L.preventDefault(),qt.release(W,u0()))});function F1(L){const W=o.weather.mode,{profile:E,values:X}=o.weather.settings(I),he=["auto","storm","tempest","downpour"].includes(W),xe={sunshower:"背向日月看虹",stardrift:"夜里可见流星",storm:"先闪电，后闻雷",snow:"屋瓦渐白",blizzard:"风急雪深",downpour:"暴雨无雷",tempest:"多道落雷",auto:E.id==="storm"?"":E.name+(E.count?" · 雷场":" · 暴雨")};if(j("weatherNote",xe[W]??""),L=he&&L,M("tuneStorm").hidden=!he,M("tuneStorm").setAttribute("aria-expanded",String(L)),j("tuneStorm",L?"收起调节":"调节雷雨"),M("displayOptions").hidden=L,M("stormPanel").hidden=!L,!!L){j("stormTitle",E.name+(W==="auto"?" · 随风":"")),j("stormHint",W==="auto"?E.id==="storm"?"随风遇雷雨时生效。特殊雷场单独调节。":"仅调整此地天气。往外飞，雨势逐渐减弱。":"仅调整当前天气，继续游玩后生效。");for(const[ce,,,,,Me]of i3){const Te=M("storm-"+ce),Ee=X[ce];Te.parentNode.hidden=Ee==null,Ee!=null&&(Te.value=Ee,Te.previousElementSibling.textContent=Te.value+Me,Te.setAttribute("aria-valuetext",Te.value+Me))}}}function Z4(){const L=gh(n.look);R.sheet=L,Object.assign(R.settings,{walk:L.walk.speed,jog:L.jog.speed,bound:L.run.speed});for(const W of["walk","jog","run","water"])M("pace-"+W).textContent=L[W].speed+" 米/秒"}n.onLookChange=Z4,Z4();try{Ke=localStorage.getItem("zhaoyuan.freeLook")!=="false",localStorage.getItem("zhaoyuan.characterSide")==="right"&&(ut="right")}catch{}S.setSwitch("freeLook",Ke),M("freeLook").onclick=()=>{Ke=!Ke,S.setSwitch("freeLook",Ke);try{localStorage.setItem("zhaoyuan.freeLook",String(Ke))}catch{}},M("characterSide").value=ut,M("characterSide").onchange=L=>{ut=L.target.value;try{localStorage.setItem("zhaoyuan.characterSide",ut)}catch{}};const Y4="zhaoyuan.lightness";try{const L=localStorage.getItem(Y4);R.settings.lightness=L===null?((nd=JSON.parse(localStorage.getItem("zhaoyuan.gaits")))==null?void 0:nd.lightness)!==!1:L!=="false"}catch{}S.setSwitch("lightness",R.settings.lightness),M("lightness").onclick=()=>{R.settings.lightness=!R.settings.lightness,S.setSwitch("lightness",R.settings.lightness);try{localStorage.setItem(Y4,String(R.settings.lightness))}catch{}},M("openStudio").onclick=cl,M("tuneStorm").onclick=()=>{F1(M("stormPanel").hidden),M("guide").scrollTop=0},M("resetStorm").onclick=()=>{o.weather.tune(o.weather.settings(I).profile,null),F1(!0)};for(const[L]of i3)M("storm-"+L).oninput=W=>{const{profile:E,values:X}=o.weather.settings(I);o.weather.tune(E,{...X,[L]:W.target.valueAsNumber}),F1(!0)};M("weather").addEventListener("change",L=>{o.weather.mode=L.target.value,o.weather.resetStorm(),F1(!M("stormPanel").hidden)}),M("daytime").addEventListener("change",L=>{o.weather.time=L.target.value});const W1=M("resolution");W1.value=Sd(globalThis,l);const E1=M("terrainRange");E1.value=lh();let B1;function vi(){var E;M("quality").querySelector("span").textContent=oo?"精细":l?"流畅":"轻盈",B1=mh(E1.value,oo),j("terrainSize",E1.value==="auto"?B1/1e3+" 公里":""),o.size(oo,W1.value,B1,l);const{width:L,height:W}=f.domElement;j("resolutionSize",L+" × "+W),Ze==="palette"?co.redraw():Ze&&!((E=M("mirror"))!=null&&E.open)&&o.redraw()}E1.addEventListener("change",()=>{vi(),fh(E1.value)}),W1.addEventListener("change",()=>{vi(),dh(W1.value,globalThis,l)}),vi();let G4=innerWidth,X4=innerHeight;addEventListener("resize",()=>{(G4!==innerWidth||X4!==innerHeight)&&(G4=innerWidth,X4=innerHeight,m==null||m.reset(),qt.close()),vi()}),addEventListener("blur",()=>{Ze==="palette"?(p.clear(),co.compare(!1)):u0()?xn("help"):al()}),document.addEventListener("visibilitychange",()=>{document.hidden&&u0()&&xn("help")}),ui("home"),d.audioContext&&$.start(d.audioContext),d.initialAction==="start"?(ui("start"),Os()):d.initialAction==="world"?rl(!0):d.initialAction==="help"&&xn("help");const{gmPreview:qw,previewHero:S6}=document.documentElement.dataset;!d.initialAction&&(S6==="mirror"||new URLSearchParams(location.search).has("mirror"))&&cl();function J4(){return Ze?0:qt.active&&!(qt.page==="travel"&&!R.flying&&vs().lengthSq()>.01)?wh:O0>0?.13:1}const bs=f.getContext();let O1=!1,br=0;function rf(L){var W;(W=L==null?void 0:L.preventDefault)==null||W.call(L),O1=!0,window.toyBootScreen&&ur<=1&&!br&&(br=setTimeout(()=>{var E;br=0,O1&&ur<=1&&(f.setAnimationLoop(null),(E=window.toyBootScreen)==null||E.fail("画面被系统回收，请关闭其他后台应用后重试。","webglcontextlost [frame="+ur+", progs="+f.info.programs.length+"]"))},3500))}f.domElement.addEventListener("webglcontextlost",rf,!1),f.domElement.addEventListener("webglcontextrestored",()=>{O1=!1,br&&(clearTimeout(br),br=0),vi()},!1);let ed=!1;return f.setAnimationLoop(L=>{var W,E,X,he;if(O1||(W=bs==null?void 0:bs.isContextLost)!=null&&W.call(bs)){O1||rf();return}try{const xe=mt((L-b4)*.001,.001,.061);b4=L,Ze==="help"&&j("skyClock",o.weather.clockLabel),Ze||(O0=Le(0,O0-xe),Re!=="home"&&me.update(xe),b6(xe*J4(),xe),qt.active&&qt.refresh(),U2=bo(U2,1/xe,3,xe),ur++),ed||(ed=!0,(E=d.onReady)==null||E.call(d)),ta&&ur<=1&&((X=window.toyBootScreen)==null||X.finish())}catch(xe){if((he=bs==null?void 0:bs.isContextLost)!=null&&he.call(bs)){rf();return}throw window.toyBootScreen&&(f.setAnimationLoop(null),window.toyBootScreen.fail("游戏启动失败，请重试。若仍无法进入，请更新客户端或换用浏览器。",((xe==null?void 0:xe.message)||String(xe))+" [progs="+f.info.programs.length+"]")),xe}}),new URLSearchParams(location.search).has("test")&&(window.stats=()=>{var L,W;return{...f.info.render,tianchui:(L=e.userData.tianchui)==null?void 0:L.time.value,weather:o.weather.state,contacts:Vo,cloudBlasts:o.blasts.uniforms.blastSpheres.value.slice(0,o.blasts.uniforms.blastCount.value).map(E=>E.toArray()),frame:ur,wheel:qt.active,wheelPage:qt.page,divineCD:wo,dragonMail:Po,divine:J&&{id:J.id,t:J.t,center:J.center.toArray(),marks:J.marks.length,stopped:uf(J),struck:J.struck,directed:bt===J.id,water:J.water,impacts:J.front,...J.id==="cycle"&&{punch:J.punch&&{number:J.punch.i+1,age:J.punch.age,point:J.knuckle.toArray()},punchView:J.punchView},target:J.target,material:J.material,...J.id==="devour"&&{harvest:J.harvest,core:J.core.toArray(),tide:J.inflow,siphoning:Zu(J)},guiding:!!gl(J),...J.id==="dawn"&&{facing:Qe(0,0,-1).applyQuaternion(Y.quaternion).dot(J.dir),front:J.front,ground:Array.from(J.ground)}},stage:(ve==null?void 0:ve.stage)??0,nextStage:Jt.next.stage,ritual:ve==null?void 0:ve.kind,impactAge:ve==null?void 0:ve.age,impactRadius:ve==null?void 0:ve.r,ritualCenter:ve==null?void 0:ve.center.toArray(),ritualOrigin:ve==null?void 0:ve.point.toArray(),handSize:ve==null?void 0:ve.size,cloudHeight:ve==null?void 0:ve.cloudHeight,palmPrint:!!(ve!=null&&ve.printed),waves:r.waveStats(),sweep:r.sweepStats(),heaven:ie.stats(),heavenLens:e.userData.heavenLens,timeScale:J4(),sprint:uo,dashCooldown:gs,dashKind:(qe==null?void 0:qe.kind)??"",dashDistance:qe?qe.end.distanceTo(qe.start):0,blinkDistance:(qe==null?void 0:qe.kind)==="wings"?qe.end.distanceTo(qe.start):0,blocked:Ma,rider:I.toArray(),locomotion:{mode:R.mode,label:R.label,gait:R.walk?"walk":"jog",equipped:R.gear,jumpCount:R.jumpCount,jumpSpin:R.jumpSpin,bodyYaw:Y.rotation.y,bodyPitch:Y.rotation.x,bodyRoll:Y.rotation.z,torsoPitch:n.head.parent.rotation.x,wingStroke:R.wing.stroke(0),lunge:((W=R.lunge)==null?void 0:W.phase)??null,level:k.level,surge:R.mode==="wings"?R.wing.progress:R.surge,keyboardLocked:ms.locked,phase:R.phase,bounded:R.bounding,gap:R.gap,speed:R.speed,sword:R.size("sword"),wings:R.size("wings"),glide:R.glide,zhaoye:R.size("zhaoye"),dragon:(at==null?void 0:at.state())??null,transition:R.transition,settings:{...R.settings},sheet:structuredClone(R.sheet),dodge:R.dodge},fov:t.fov,cameraY:t.position.y,cameraPosition:t.position.toArray(),cameraDirection:t.getWorldDirection(Qe()).toArray(),heroVisible:Re==="home"?K.mask!=null:Y.visible,previewMask:K.mask,mask:n.masks.id,appearance:n.look,eyeHeight:n.eyeHeight,heroY:Y.position.y,illustrated:!!o.look.contours,look:o.look.id,lookCount:o.lookCount,programs:f.info.programs.length,flash:Fo,selected:qt.selected,mouse:sn.captured,kunVisible:de.visible,pointerMode:sn.mode,zoom:me.distance,firstPerson:me.firstPerson,locked:$0,geng:ge&&{phase:ge.phase,t:ge.t,kind:ge.kind,hit:ge.hit,queued:ge.queued,landed:ge.landed,goal:ge.goal.toArray(),radius:ge.radius,target:ge.target},spell:Gn(J)&&J.id||(Ae==null?void 0:Ae.kind)||(ge||(Pe==null?void 0:Pe.n)===72)&&"rain"||Pe&&"nine"||Ft>0&&"rift"||"",phase:Ae?Ae.time/Ae.life:0,fps:Math.round(U2),...f.info.memory,mode:Re,overlay:Ze,armor:Ht,hp:_o,qi:Math.round(K0),pos:I.toArray().map(Math.round),aim:Eo,expose:e0,warning:b0,gate:B2,cuts:fo,world:{...a.state(),...s.state()},realm:T.stats(),vista:null,ancestor:null,mapSpot:ue.selected,mapScale:ue.zoom,settlements:te.stats(),skyRange:le.stats(),tracked:y==null?void 0:y.action,markPos:y==null?void 0:y.pose.slice(0,3),heading:n4(_.heading),trailPoints:_.trail.length,muted:Nn,course:h==null?void 0:h.point.action,cover:Re==="home"?So(O.point):void 0,landing:B[xa].action,closeView:Rt==null?void 0:Rt.label,material:$t,terrain:s.height(H.x,H.z),nova:!!(Ae!=null&&Ae.nova),target:H.toArray().map(Math.round),targetFound:!!B0,dash:!!qe,seals:on,speed:T1,altitude:R.flying?I.y-xs(I):R.mode==="swim"?0:R.gap,quality:oo,terrainRange:B1,yaw:Fe,pitch:jt,ward:Ne.active,wardCharge:Ne.charge,shot:ge!=null&&ge.target?72:Pe==null?void 0:Pe.n,giant:!!Ae,stamp:et}}),af}export{Iw as run};
