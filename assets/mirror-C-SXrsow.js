import{bj as ne,bk as st,bl as lt,bm as dt,bn as Je,bo as gt,bp as ct,C as le,a0 as yt,bq as $t,aP as et,br as Oe,N as wt,F as _,bs as J,bt as Ge,bu as tt,bv as xt,bw as xe,bx as kt,by as De,bz as at,bA as ut,bB as St,bC as ue,bD as Mt,bE as Ie,bF as Ze,bG as Ct,bH as jt,bI as At,M as Pt,bJ as it,bK as Et,bL as Lt,bM as de}from"./index-QZw2uPju.js?v=27";import"./three-BUBko260.js?v=20";const He=new Map;function Tt(){const t=document.createElement("canvas");t.width=t.height=128;for(const{id:r,defaults:u}of Je)He.has(r)||(gt(t,r,u.color),He.set(r,t.toDataURL()));const o=["朱红","粉红","橘红","金色","象牙白","青绿","靛蓝","紫色","墨色"];return`
    <div class="mPaintLayers" role="group" aria-label="脸妆图层">
      ${Array.from({length:dt},(r,u)=>`<button data-layer="${u}"><b>${u+1}</b><span></span></button>`).join("")}
    </div>
    <div class="mPaintGroups" role="group" aria-label="部位">
      ${ct.map(r=>`<button data-paint-group="${r}">${r}</button>`).join("")}
    </div>
    <div class="mPaintStamps">
      ${Je.map(({id:r,name:u})=>`<button data-paint="${r}"><img src="${He.get(r)}" alt="">${u}</button>`).join("")}
    </div>
    <p class="mPaintHelp">点图案试妆，选空位可叠加</p>
    <div class="mPaintEdit" hidden>
      <div class="mRow">
        <button data-paint-action="mirror">左右对称</button>
        <button data-paint-action="reset">重置</button>
        <button data-paint-action="clear">移除</button>
      </div>
      <div class="mSwatches" role="group" aria-label="颜色">
        ${st.map((r,u)=>`<button data-paint-color="${r}" style="--dye:${r}" title="${o[u]}" aria-label="${o[u]}"></button>`).join("")}
        <label title="自选颜色">＋<input type="color" aria-label="自选颜色" data-paint-key="color"></label>
      </div>
      <div class="mPaintDials">
        ${Object.entries(lt).map(([r,[u,f,n,b=1]])=>`<label>${u}<input type="range" aria-label="${u}" data-paint-key="${r}" min="${f}" max="${n}" step="${b}"><output></output></label>`).join("")}
      </div>
    </div>`}function zt(t,o,r){const u=p=>t.querySelectorAll(p),f=()=>{var p;return(p=o().makeup)==null?void 0:p[n]};let n,b,k,S;function h(){var x,P,E;n===void 0&&(t.innerHTML=Tt(),n=Math.max(0,((x=o().makeup)==null?void 0:x.findIndex(Boolean))??0));const p=f();p&&S!==p.id&&(b=ne.get(p.id).group),S=p==null?void 0:p.id,b??(b=ct[0]);for(const $ of u("[data-layer]")){const s=+$.dataset.layer,D=ne.get((E=(P=o().makeup)==null?void 0:P[s])==null?void 0:E.id);$.setAttribute("aria-pressed",String(s===n)),$.setAttribute("aria-label",`第${s+1}层，${(D==null?void 0:D.name)||"添加脸妆"}`),$.querySelector("span").textContent=(D==null?void 0:D.name)||(s===n?"选图案":"＋ 添加")}for(const $ of u("[data-paint-group]"))$.setAttribute("aria-pressed",String($.dataset.paintGroup===b));for(const $ of u("[data-paint]")){const s=$.dataset.paint;$.hidden=ne.get(s).group!==b,$.setAttribute("aria-pressed",String((p==null?void 0:p.id)===s))}if(t.querySelector(".mPaintHelp").hidden=!!p,t.querySelector(".mPaintEdit").hidden=!p,!p)return;t.querySelector("[data-paint-action=mirror]").setAttribute("aria-pressed",String(p.mirror));for(const $ of u("[data-paint-color]"))$.setAttribute("aria-pressed",String($.dataset.paintColor===p.color));for(const $ of u("[data-paint-key]")){const s=$.dataset.paintKey;if($.value!==String(p[s])&&($.value=p[s]),s==="color"){const D=!st.includes(p.color);$.parentElement.classList.toggle("mCustomTint",D),$.parentElement.style.setProperty("--dye",D?$.value:"transparent")}else $.nextElementSibling.value=$.value+(lt[s][4]||"")}}function j(p,g=!0){var E;const x=o(),P=((E=x.makeup)==null?void 0:E.slice())||Array(dt).fill(null);P[n]=p,r({...x,makeup:P},g)}return t.addEventListener("click",p=>{var P;const g=(P=p.target.closest("button"))==null?void 0:P.dataset;if(!g)return;k=null;const x=f();if(g.layer)n=+g.layer,S=null,h(),t.parentElement.scrollTop=0;else if(g.paintGroup)b=g.paintGroup,h();else if(g.paint&&g.paint!==(x==null?void 0:x.id))j(ne.get(g.paint).defaults);else if(g.paintColor&&g.paintColor!==x.color)j({...x,color:g.paintColor});else if(g.paintAction==="clear")j(null);else if(g.paintAction==="reset")j(ne.get(x.id).defaults);else if(g.paintAction==="mirror"){const E=!x.mirror&&x.x===0?22:x.x;j({...x,x:E,mirror:!x.mirror})}}),t.addEventListener("input",({target:p})=>{const g=p.dataset.paintKey;!g||!f()||(j({...f(),[g]:g==="color"?p.value:+p.value},k!==p),k=p)}),t.addEventListener("change",()=>{k=null}),{sync:h}}function Ht(){let t=618;const o=()=>(t=t*16807%2147483647)/2147483647,r=[];function u(f,n){const b=[];function k(h,j,p,g,x){if(p-h<2){b.push([Math.round(h),Math.round(j)]);return}const P=(h+p)/2,E=(j+g)/2+x*(o()-.5);k(h,j,P,E,.62*x),k(P,E,p,g,.62*x)}for(let h=1;h<f.length;h++)k(...f[h-1],...f[h],35);const S=b.map(h=>h.join(" ")).join(" ");r.push(`<path opacity="${n}" d="M${S} L1000 880 H0Z" fill="url(#mWash)"/>`);for(const[h,j]of b){if(o()>.14)continue;const p=Math.round(10+o()*90);r.push(`<path d="M${h} ${j}l-${Math.round(p*.27)} ${p} 11 -${p*.7}Z" opacity=".06"/>`)}}u([[0,255],[86,335],[142,195],[175,258],[201,219],[263,371],[360,398],[512,600],[730,367],[821,298],[866,152],[880,197],[909,173],[941,271],[1e3,206]],.38),u([[0,322],[55,355],[69,266],[105,294],[155,411],[233,430],[310,391],[500,600],[662,427],[700,477],[745,332],[810,427],[880,399],[921,266],[955,274],[1e3,195]],.54),u([[0,380],[52,460],[81,423],[132,529],[220,600],[490,714],[739,582],[840,466],[884,459],[921,501],[963,390],[1e3,358]],.86);for(const[f,n,b]of[[223,158,.8],[260,144,.48],[246,169,.4],[198,149,.39],[705,273,.55],[736,262,.33]])r.push(`<path transform="translate(${f} ${n}) scale(${b}) rotate(-12)" d="M-16 -5Q-5 -6 0 0 Q9 -9 19 -8 Q8 -5 0 4 Q-8 -4 -16 -5"/>`);return`<svg viewBox="0 0 1000 850" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="mWash" x1="0" y1="0" x2=".05" y2="1"><stop stop-color="currentColor"/><stop offset=".53" stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
    <g fill="currentColor">${r.join("")}</g></svg>`}const ye={},Ot={male:{},female:{}},Dt=[...De.filter(t=>t.cut),...De.filter(t=>!t.cut)],rt="crest",It={male:{},female:{}},Rt={male:{},female:{}},ot=["falcon","cloud","frost","swallow","scholar","stream","reed","lotus"],qt=[...ot,...Object.keys(Ge).filter(t=>!ot.includes(t))],$e=Object.fromEntries(xe.map(({id:t,name:o})=>[t,{name:o,look:t in _?le(_[t]):kt(t)}])),ce={skin:"肤色",hairColor:"发色",hairTip:"发梢色",iris:"瞳色",irisRight:"角色右眼"},ft={hairSheen:"发质"},Fe=t=>Pt[Ze[t]??t],Re=(t,o)=>t[o]??Fe(o)[0];function Gt(t,o){const r=Re(t,Ze[o]),[u,f,n]=r.slice(1).match(/../g).map(b=>parseInt(b,16));return o==="hairTip"?(u+f+n)/3<148?"#dfdeef":"#225466":u>n?"#597bc3":"#dfa73b"}const fe={eyeStyle:"眼型",browStyle:"眉形",irisStyle:"瞳纹",catchlight:"高光",lashStyle:"睫毛",noseStyle:"鼻形",lipStyle:"唇形",earStyle:"耳形",earring:"耳饰"},Zt={natural:"上下睑舒展，眼尾略扬",peach:"上睑含弧，眼尾轻轻回挑",apricot:"眼形短圆，瞳仁饱满",phoenix:"内角尖，外角细长上扬",willow:"眼睑细长，眼尾平缓",fox:"眼峰偏外，眼尾高挑",doe:"外眼角低，弧线柔和",star:"上睑利落，瞳底明亮",round:"眼峰居中，上下睑舒展",drop:"内角尖细，外侧饱满",crescent:"下睑轻抬，含笑如月",cat:"上睑圆拱，眼尾翘起",haze:"上睑平压，半遮瞳仁",drowsy:"眼尾低垂，睡意朦胧",frost:"细长平收，眼峰靠外",sanpaku:"瞳仁偏小，下方露白",sword:"内角低，外侧斜切",hawk:"上睑斜压，下睑平托",tiger:"眼峰高挑，眼白开阔",square:"上下睑平行，转角方正"},Ft={presets:"形象",face:"脸部",makeup:"脸妆",hair:"发型",body:"身形",dress:"衣装",share:"捏人码"},ke={hair:Ge,...J,mask:{none:"不佩戴",crane:"鹤隐",dragon:"镇渊",moon:"掩月"},outfit:Object.fromEntries(De.map(({id:t,name:o})=>[t,o]))},Be=t=>"data-"+t.replace(/[A-Z]/g,o=>"-"+o.toLowerCase()),Bt=["tab","frame","clip","base","preset","mood","freeze","dye","yaw","light","detail","expression",...Object.keys(ke)].map(t=>"button["+Be(t)+"]").join(","),Z=(t,o)=>Object.entries(o).map(([r,u])=>`<button ${Be(t)}="${r}">${u}</button>`).join(""),te=t=>`<button data-freeze="${t}" title="随机时保留此项" aria-label="随机时保留${ue[t]||Ie[t]||ft[t]||ce[t]||fe[t]||"发型"}">
    <svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round">
      <path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3"/><rect x="5" y="10" width="14" height="11" rx="2"/>
      <path d="M12 14v3"/>
    </svg></button>`;function ee(t,o){return t.map(r=>`<div class="mDial">
    <label for="mirror-${r}">${o[r]}</label>
    <input id="mirror-${r}" type="range" data-dial="${r}" ${r==="height"?'min="160" max="190" step=".5"':'min="-100" max="100" step="1"'}>
    <button data-zero="${r}" title="复原${o[r]}" aria-label="复原${o[r]}"></button>${te(r)}</div>`).join("")}function Vt(t,o){return Object.entries(t).map(([r,u])=>`<details class="mDialGroup">
        <summary>${r}<small>${u.length} 项</small></summary>
        ${ee(u,o)}
      </details>`).join("")}function Kt(){return`<div class="mPreviewHeading mFilter">
      <h4 id="mirror-portraits">初始形象</h4>
      <div class="mMode" role="group" aria-label="筛选形象">
        <button data-filter="all" aria-pressed="true">全部</button>
        <button data-filter="male" aria-pressed="false">男</button>
        <button data-filter="female" aria-pressed="false">女</button>
      </div>
    </div>
    <div class="mCards" role="group" aria-labelledby="mirror-portraits">${xe.map(({id:t,name:o})=>`<button data-${t in _?"base":"preset"}="${t}"><img alt="" hidden><b>${o}</b></button>`).join("")}</div>`}function Yt(t,o){return Object.fromEntries(Object.entries(t).map(([r,u])=>[r,u.filter(f=>!o.includes(f))]).filter(([,r])=>r.length))}function Ut(){const t=["height","shoulders","bust","waist","legRatio","headSize"];return`<div class="mMeasure">
      <h4>比例</h4>
      <button data-do="measure" title="恢复正面站姿和标尺">正面量身</button>
      <button data-do="bodyPreview" title="仅在这里查看贴身衣物">贴身预览</button>
    </div>
    <div class="mProportions">${ee(t,Ie)}</div>
    ${Vt(Yt(Lt,t),Ie)}`}function Qt(){return'<span class="mEyeSample"><img alt="" hidden></span>'}function Wt(t){const o=jt({browStyle:t}),r=Array.from({length:33},(f,n)=>o(n/32)),u=f=>r.map(n=>(n[0]-5).toFixed(1)+","+(21-n[f]).toFixed(1));return`<svg viewBox="0 0 66 32" aria-hidden="true">
    <path fill="currentColor" d="M${u(1).join("L")}L${u(2).reverse().join("L")}Z"/>
  </svg>`}function Xt(t){return`<svg viewBox="0 0 60 32" aria-hidden="true">
    <path d="${Ct(t)}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
  </svg>`}function Nt(t){const o=r=>Array.from({length:33},(u,f)=>{const{x:n,y:b}=Et(t,f/32,r);return(-n).toFixed(1)+","+(-b).toFixed(1)});return`<svg viewBox="-28 -13 56 26" aria-hidden="true">
    <path fill="#cb8281" d="M${o(1).join("L")}L${o(-1).reverse().join("L")}Z"/>
    <path fill="none" stroke="#582e37" stroke-width="1.45" d="M${o(0).join("L")}"/>
  </svg>`}const Se={eyeStyle:[Qt,"眼形","eyeWidth"],browStyle:[Wt,"眉形","browHeight"],noseStyle:[Xt,"鼻形","noseLength"],lipStyle:[Nt,"唇形","lipFull"]},_t=[["含情","peach","doe","drop","crescent"],["清亮","natural","apricot","round","star"],["清冷","willow","haze","drowsy","frost"],["灵巧","phoenix","fox","cat","sanpaku"],["英气","sword","hawk","tiger","square"]];function qe(t){const o=t.filter(u=>it.includes(u)),r=t.filter(u=>!it.includes(u));return`${ee(o,ue)}
    <details class="mAdvanced">
      <summary>高级微调</summary>
      ${ee(r,ue)}
    </details>`}function Jt(t){const[o,r,u]=Se[t],f=t==="eyeStyle",n=J[t],b=(k,S)=>`<div class="mCuts" role="group" aria-label="${S}">
    ${k.map(h=>`<button ${Be(t)}="${h}" title="${f?Zt[h]:n[h]}">${o(h)}${n[h]}</button>`).join("")}
  </div>`;return`<section data-kind="${t}" ${f?"":"hidden"}>
    <div class="mEyeHeading">
      <div class="mMode" role="group" aria-label="${fe[t]}编辑">
        <button data-pick aria-pressed="true">选型</button>
        <button data-tune="${u}" aria-pressed="false">微调</button>
      </div>
      <strong></strong>${te(t)}
    </div>
    <div class="mChoices">
      ${f?_t.map(([k,...S])=>`<div class="mEyeRow"><small>${k}</small>${b(S,k)}</div>`).join(""):b(Object.keys(n),fe[t])}
    </div>
    <div class="mAdjust" hidden>${qe(de[r])}</div>
  </section>`}function we(t){const o=fe[t];return`<div class="mRow mFeature" role="group" aria-label="${o}">
    <span>${o}</span>${Z(t,J[t])}${te(t)}
  </div>`}const ea={none:'<path stroke="currentColor" stroke-width="1.8" d="M16 10a11 11 0 1 1 0 22 11 11 0 1 1 0-22M8 29l16-16"/>',ring:`<g stroke="#d3e4f7" stroke-width="1.8" transform="rotate(-12 16 21)">
    <circle cx="19" cy="5" r="2.3" fill="#fff"/><path d="M19 7v5"/>
    <ellipse cx="19" cy="25" rx="9" ry="13"/><ellipse cx="19" cy="24" rx="4.5" ry="11"/>
  </g>`,jade:`<path stroke="#ffd38b" stroke-width="2" d="M16 5v12"/>
    <circle cx="16" cy="5" r="3" fill="#ffe3a1"/>
    <path fill="#52c6aa" d="M16 14C14 19 7 25 7 31a9 9 0 0 0 18 0c0-6-7-12-9-17Z"/>
    <path fill="#acf8db" d="M16 19Q4 36 14 36Z"/><path fill="#dfaa56" d="M16 10l4 5-4 4-4-4z"/>`,blade:`<path stroke="#edbf77" stroke-width="2" d="M16 6v8"/>
    <path fill="#d4e6f4" d="M12 14h8v17l-4 9-4-9Z"/>
    <path fill="#222540" d="M14 15h4v14l-2 7-2-7Z"/>
    <path fill="#f6d38a" d="M16 1l3 4-3 4-3-4ZM5 10l11 3 11-3-4 6H9Z"/>`,moon:`<path stroke="#ffe0a4" stroke-width="2" d="M16 4v10"/>
    <circle cx="16" cy="4" r="2.8" fill="#ffd18a"/>
    <path fill="#f6d892" d="M19 11a14 14 0 1 0 10 20A12 12 0 0 1 19 11Z"/>
    <circle cx="19" cy="23" r="5" fill="#60bce1"/><circle cx="17.5" cy="21.5" r="1.6" fill="#e7ffff"/>`,tassel:`<circle cx="16" cy="5" r="3.2" fill="#f17256"/>
    <path fill="#d53e37" d="M11 16h10l4 21-6 2-2-17-1 18-4-1 .3-15L10 38l-4-2Z"/>
    <path stroke="#ff9372" d="M14 17l-1 19m6-19 3 18"/>
    <path fill="#fbc980" d="M16 7l6 8-6 3-6-3ZM10 18h12v2H10Z"/>`,star:`<path stroke="#d1e8ff" stroke-width="1.8" d="M16 4v9"/>
    <circle cx="16" cy="4" r="2.7" fill="#bfdfff"/>
    <path fill="#e0f4ff" d="M16 8l4 12 11 4-11 4-4 13-4-13-11-4 11-4Z"/>
    <path fill="#679fe3" d="M16 16l5 8-5 9-5-9Z"/><path fill="#adf4ff" d="M16 16v9l-5-1Z"/>`};function ta(){return`<div class="mRow mFeature mEarrings" role="group" aria-label="耳饰">
    <span>耳饰</span>
    <div class="mCuts">${Object.entries(J.earring).map(([t,o])=>`<button data-earring="${t}"><svg viewBox="0 0 32 42" aria-hidden="true">${ea[t]}</svg>${o}</button>`).join("")}</div>
    ${te("earring")}
  </div>`}function aa(){const t=Object.keys(Se),o=Object.fromEntries(t.map(r=>[r,fe[r]]));return`<div class="mParts" role="group" aria-label="五官部位">
    ${Z("part",{...o,contour:"脸型",eyes:"瞳睫",earStyle:"耳形"})}
  </div>
  <div class="mRow mExpressions" role="group" aria-label="表情预览">
    <span>表情预览</span>${Z("expression",Mt)}
  </div>
  ${t.map(Jt).join("")}
  <section data-kind="contour" hidden>
    <h4>神态</h4><div class="mRow mMoods">${Oe.map(({name:r},u)=>`<button data-mood="${u}">${r}</button>`).join("")}<button data-do="swordGaze" title="同时设置眼型、眉形、瞳纹和高光">剑眉星目</button></div>
    <h4>脸型</h4>${qe(de.轮廓)}
  </section>
  <section data-kind="eyes" hidden>
    ${we("lashStyle")}${we("irisStyle")}${we("catchlight")}
    ${qe([...de.睫毛与眼线,...de.瞳与视线])}
  </section>
  <section data-kind="earStyle" hidden>
    ${we("earStyle")}${ta()}${ee(de.耳形,ue)}
  </section>`}function se(t,o,r){const u=o?`<button data-accent="${o}" aria-controls="mirror-${o}">${r}</button>`:"";return`<section id="mirror-${t}"${Ze[t]?" hidden":""}>
    <h4><span id="mirror-${t}-name">${ce[t]}</span>${te(t)}${u}</h4>
    <div class="mSwatches" role="group" aria-labelledby="mirror-${t}-name">
      ${Fe(t).map((f,n)=>`<button style="--dye:${f}" aria-label="${ce[t]} ${n+1}" data-dye="${t}" data-hex="${f}"></button>`).join("")}
      <label title="自选颜色">＋<input type="color" data-tint="${t}" aria-label="自选${ce[t]}"></label>
    </div></section>`}const pt=t=>`<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="${t}"/></svg>`,nt=pt("M8 4 3 9l5 5M3 9h11a6 6 0 0 1 0 12h-2"),ia=pt("M12 2v20M9 5H3v14h6m6-14h6v14h-6"),ra=()=>Z("clip",Object.fromEntries(Object.entries(ut).filter(([t])=>t!=="wingDash").map(([t,[o]])=>[t,o]))),oa={0:"正面",38:"斜侧",90:"侧面",180:"背面"};function na(){return`<button data-do="view" aria-expanded="false" aria-controls="mView">角度</button>
    <div class="mMenu" id="mView" hidden role="group" aria-label="观察角度">${Z("yaw",oa)}</div>
    <button data-do="poses" aria-expanded="false" aria-controls="mPoses" title="动作预览"><span>动作</span></button>
    <div class="mMenu" id="mPoses" hidden role="group" aria-label="动作预览">
      ${ra()}<button data-do="play"></button>
    </div>`}function sa(){return`<main class="mStage" data-light="day">
    <div class="mMoon"></div><div class="mMountains">${Ht()}</div><div class="mFloor"></div>
    <canvas tabindex="-1" autofocus aria-label="角色预览，拖动旋转，滚轮缩放"
      title="拖动旋转，滚轮缩放。正面待机时，在脸部或身形页按住 Shift 再用鼠标左键拖动可塑形。"></canvas>
    <div class="mTop">
      <div class="mBrand"><i aria-hidden="true">照</i><h2 id="mirrorTitle">捏脸</h2></div>
      
      <div class="mLights" role="group" aria-label="光线">${Z("light",{day:"晨光",sunset:"暮色",night:"月夜"})}</div>
      <button data-do="compare" title="按住查看原形象">${ia}按住对比</button>
    </div>
    <div class="mDock">
      <div class="mFraming" role="group" aria-label="景别">${Z("frame",{face:"脸部",bust:"半身",full:"全身"})}</div>
      ${na()}
    </div>
    
    <output class="mMessage" aria-live="polite"></output>
  </main>
  <aside>
    <div class="mHead">
      <span></span>
      <button data-do="bare" hidden></button>
      <button data-do="pinUp" hidden></button>
      <button data-do="undo" aria-label="撤销" title="撤销 (Ctrl+Z)">${nt}</button>
      <button data-do="redo" aria-label="重做" title="重做 (Ctrl+Y)">${nt}</button>
    </div>
    <nav class="mTabs">${Z("tab",Ft)}</nav>
    <div class="mScroll">
      <div data-pane="presets">${Kt()}</div>
      <div data-pane="face" hidden>${aa()}</div>
      <div data-pane="makeup" hidden></div>
      <div data-pane="hair" hidden>
        <section class="mHair" data-view="front">
          <div class="mPreviewHeading">
            <h4>发型${te("hair")}</h4>
            <button data-do="colors">调色</button>
            <div class="mMode" role="group" aria-label="发式预览角度">
              ${Z("hairView",{front:"斜前",back:"侧后"})}
            </div>
          </div>
          <div class="mPreviewGrid mHairGrid">${qt.map(t=>`<button data-hair="${t}"><span><img alt="" hidden></span><b>${Ge[t]}</b></button>`).join("")}</div>
        </section>
        <div class="mSheen">${ee(["hairSheen"],ft)}</div>
        ${se("hairColor","hairTip","发梢渐染")}${se("hairTip")}
        ${se("iris","irisRight","异瞳")}${se("irisRight")}${se("skin")}
      </div>
      <div data-pane="body" hidden>${Ut()}</div>
      <div data-pane="dress" hidden>
        <div class="mRow mMasks" role="group" aria-label="面具"><span>面具</span>${Z("mask",ke.mask)}</div>
        <section class="mDress" data-view="front">
          <div class="mPreviewHeading">
            <h4>衣装</h4>
            <div class="mMode" role="group" aria-label="衣装预览角度">
              ${Z("dressView",{front:"正面",back:"背面"})}
            </div>
          </div>
          <div class="mPreviewGrid mGarments">${Dt.map(({id:t,name:o,detail:r})=>`<button data-outfit="${t}" title="${r}"><span><img alt="" hidden></span><b>${o}<small>${r.split(" · ")[0]}</small></b></button>`).join("")}</div>
        </section>
      </div>
      <div data-pane="share" hidden><h4>捏人码</h4>
        <textarea spellcheck="false" aria-label="捏人码" placeholder="粘贴捏人码"></textarea>
        <div class="mRow"><button data-do="copy">复制捏人码</button><button data-do="import">导入预览</button></div>
        <p>含衣装和面具，保存后生效。</p></div>
    </div>
    <footer><button data-do="random"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.1m3.9 4h.1m3.9 4h.1" stroke-width="3" stroke-linecap="round"/></svg>随机</button>
    <button data-do="cancel">取消</button><button class="mConfirm" data-do="save">保存形象</button></footer>
  </aside>`}function ca(t,o,r,u){const f=document.createElement("dialog");f.id="mirror",f.setAttribute("aria-labelledby","mirrorTitle"),f.innerHTML=sa(),document.body.append(f);const n=e=>f.querySelector(e),b=e=>f.querySelectorAll(e),k=n(".mStage"),S=n("canvas"),h=n(".mScroll"),j=n(".mTime"),p=n(".mPlayback select"),g=n("[data-do=play]"),x=n(".mClock");function P(e,d,a){const c=n(e),T=Array.from(c.querySelectorAll("button[data-"+d+"]"),i=>({id:i.getAttribute("data-"+d),image:i.querySelector("img")}));return{panel:c,items:T,cache:a,pending:[],base:null}}const E={face:P('[data-kind="eyeStyle"] .mChoices',"eye-style",Rt),hair:P(".mHair","hair",It),dress:P(".mDress","outfit",Ot)},$=le(t);let s=$,D="fine",W,m="presets",Ve=m,pe="eyeStyle",ae="neutral",z,Me,V="bust",me=0,I=!0,w="idle",R=0,H=!0,F=!0,K=!1,q=!1,B=!1,G=!1,X=!1,Ke=0,Q=[],ie=[],be,y,Ce,je,Ae,Ye=-1/0;const re=new Set;yt(f),f.showModal();const A=$t(S,r),mt=zt(n("[data-pane=makeup]"),()=>s,O);let Ue,he=et(s),Qe=2;const N=()=>St(w,he,Qe);function bt(){m!=="motion"&&(Ue=void 0);const e=At(s,Ue);f.dataset.style=e;for(const c of b("[data-motion-style]"))c.setAttribute("aria-pressed",String(c.dataset.motionStyle===e));const d=et(s);if(he===d)return;const a=R/N();he=d,R=a*N(),F=!0}function ve(e){clearTimeout(Ae),n(".mMessage").textContent=e,Ae=setTimeout(()=>n(".mMessage").textContent="",2800)}function Pe(){j&&(j.value=R/N(),x.textContent=R.toFixed(2)+" s");const e=!I;(k.hasAttribute("data-paused")!==e||!g.textContent)&&(k.toggleAttribute("data-paused",e),g.textContent=I?"暂停动作":"继续播放")}function We(e){const d=Ce==null?0:Math.min(.09,(e-Ce)/1e3);Ce=e;let a=I||F||K;if(H){const i={...q?$:s,detail:D};ae!=="neutral"&&!q&&(i.expression=ae),X&&!q&&(i.hair=rt);const l=G||["face","makeup","hair","presets"].includes(m)?{...i,mask:"none"}:i,v=W?Object.keys({...l,...W}).filter(M=>l[M]!==W[M]):["base"],C=v.length===1&&v[0]==="hairSheen",U=l.mask==="none"&&v.every(M=>M==="makeup"||M==="expression"||M==="iris"||M==="irisRight"||M in J||M in ue&&M!=="faceWidth");(C||U||!y||e-Ye>110)&&(C?A.sheen(l):v.length===1&&v[0]==="makeup"&&l.makeup&&W.makeup?A.makeup(l):v.every(M=>M==="mask"||M==="outfit")&&(l.mask==="none"||W.mask!=="none")?A.wear(l):U?A.features(l):A.setLook(l),W=l,Ye=e,H=!1,F=a=!0)}if(m==="presets"&&Ke<xe.length&&!y&&!H){const{id:i}=xe[Ke++],l=n(`[data-${i in _?"base":"preset"}="${i}"] img`);ye[i]??(ye[i]=A.thumbnail($e[i].look)),l.src=ye[i],l.hidden=!1,a=!0}const c=E[m];if(c!=null&&c.pending.length&&!y&&!H&&!q&&(m!=="face"||pe==="eyeStyle"&&!c.panel.hidden)){const{id:i,image:l}=c.pending.shift(),v=m==="face"?{eyeStyle:i,iris:"#319386",catchlight:"dew"}:m==="hair"?{hair:i,hairColor:"#363448",outfit:"reed"}:{hair:rt,outfit:i},C=m==="face"?"eye":m==="hair"?"hair":"garment",U=A.thumbnail(le({..._[c.base],...v}),C);c.cache[c.base][i]=l.src=U,l.hidden=!1,a=!0}const T=I?d*(p?Number(p.value):1):0;I&&(R=(R+T)%N()),a&&(A.draw(w,R,F?1:T,I&&!F&&!q,he,{body:m==="body",makeup:m==="makeup",bare:B,bodyPreview:G,level:Qe}),F=K=!1,Pe()),je=requestAnimationFrame(We)}function ge(){bt(),m==="makeup"&&mt.sync();const e=E[m];if(e&&e.base!==s.base){e.base=s.base;const i=e.cache[s.base];e.pending=e.items.filter(({id:l,image:v})=>(v.hidden=!i[l],i[l]?v.src=i[l]:v.removeAttribute("src"),v.hidden))}if(e)for(const i of e.panel.querySelectorAll(".mMode button"))i.setAttribute("aria-pressed",String(i.dataset[m+"View"]===e.panel.dataset.view));for(const i of b("[data-part]"))i.setAttribute("aria-pressed",String(i.dataset.part===pe));for(const i of Object.keys(Se))n(`[data-kind="${i}"] .mEyeHeading strong`).textContent=J[i][s[i]];n("[data-do=swordGaze]").setAttribute("aria-pressed",String(Object.entries(at).every(([i,l])=>s[i]===l)));let d="自定";for(const i of b(Bt)){const l=i.dataset;let v=l.tab===m||l.expression===ae||l.frame===V||l.clip===w||l.detail===D||l.yaw===String(me)||l.light===k.dataset.light;if(l.base||l.preset){const{name:C,look:U}=$e[l.base||l.preset];v=Object.keys({...U,...s}).every(M=>M==="mask"||M==="outfit"||M==="earring"||M==="makeup"||U[M]===s[M]),v&&(d=C)}l.mood&&(v=Object.entries(Oe[+l.mood].params).every(([C,U])=>s[C]===U)),l.freeze&&(v=re.has(l.freeze)),l.dye&&(v=l.hex===Re(s,l.dye));for(const C of Object.keys(ke))l[C]&&(v=l[C]===s[C]);i.setAttribute("aria-pressed",String(v))}for(const i of b("[data-dial]")){const l=i.dataset.dial,v=l==="height";l==="bust"&&(i.closest(".mDial").hidden=s.base!=="female"),i.value=v?s[l]:Math.round((s[l]??0)*100),i.style.setProperty("--amount",100*(i.value-i.min)/(i.max-i.min)+"%"),i.nextElementSibling.textContent=v?i.value+" cm":i.value>0?"+"+i.value:i.value}for(const i of b("[data-accent]")){const l=i.dataset.accent;i.setAttribute("aria-pressed",String(!!s[l])),n("#mirror-"+l).hidden=!s[l]}n("#mirror-iris-name").textContent=s.irisRight?"角色左眼":ce.iris;for(const i of b("[data-tint]")){const l=i.dataset.tint;i.value=Re(s,l);const v=!Fe(l).includes(i.value);i.parentElement.classList.toggle("mCustomTint",v),i.parentElement.style.setProperty("--dye",v?i.value:"transparent")}n('[data-do="undo"]').disabled=!Q.length,n('[data-do="redo"]').disabled=!ie.length,n(".mHead span").textContent=d+" · "+s.height+" cm",k.dataset.frame=V,k.dataset.clip=w,k.toggleAttribute("data-measuring",m==="body"&&w==="idle"&&V==="full"),n("[data-do=poses] span").textContent=w==="idle"?"动作":ut[w][0];const a=n("[data-do=bodyPreview]");a.setAttribute("aria-pressed",String(G)),a.textContent=G?"恢复衣装":"贴身预览";const c=n("[data-do=bare]");c.hidden=!["face","makeup","hair"].includes(m),c.setAttribute("aria-pressed",String(B)),c.textContent=B?"显示头发":"隐藏头发";const T=n("[data-do=pinUp]");T.hidden=m!=="dress",T.textContent=X?"恢复发型":"临时盘发",T.setAttribute("aria-pressed",String(X)),f.dataset.edit=m,m==="share"&&Me!==s&&(n("textarea").value=tt(s),Me=s)}function O(e,d=!0){be=void 0,d&&(Q.push(s),Q.length>60&&Q.shift(),ie=[]);const a=s;s=le(e),s.makeup&&e.makeup===a.makeup&&(s.makeup=a.makeup),H=!0,ge()}function Ee(e,d,a=!0){e==="iris"||e==="irisRight"?w==="idle"&&V!=="face"&&(L("face"),Y(0)):(e==="hairColor"||e==="hairTip")&&(B=!1,w==="idle"&&V==="face"&&L("bust")),O({...s,[e]:d},a)}function ht(e){w=e,F=!0,G&&w!=="idle"&&(G=!1,H=!0);const d=w==="wingDash";I=!d,R=d?N()*.5:0,d?L("elbows"):w==="idle"&&(m==="face"||m==="makeup")?L("face"):w==="idle"&&["presets","hair"].includes(m)||["seal","cast"].includes(w)?L("bust"):L("full"),Y(w==="swim"||w==="run"&&m==="motion"?90:["sword","run","walk","jog","water"].includes(w)?62:0)}function L(e){V=e,A.frame(e),K=!0}function Le(){const e=E[m].panel.dataset.view==="back";return m==="dress"?e?180:0:e?142:38}function Y(e){me=e,A.angle(e*Math.PI/180),K=!0}function Te(){w!=="idle"&&(R=0,F=!0),w="idle",L("full"),Y(0)}function Xe(e){e==="motion"&&(Ve=m),m=e,m!=="face"&&(ae="neutral"),["face","makeup","hair"].includes(m)||(B=!1),m!=="body"&&(G=!1),m!=="dress"&&(X=!1),m!=="share"&&(Me=null),H=!0;for(const d of b("[data-pane]"))d.hidden=d.dataset.pane!==e;h.scrollTop=0,e==="body"?Te():e==="dress"?(L("full"),Y(Le())):e==="motion"||e==="body"?L("full"):(["face","makeup","hair"].includes(e)||e==="presets"&&w==="idle")&&(w!=="idle"&&(w="idle",R=0),L(e==="face"||e==="makeup"?"face":"bust"),B||Y(e==="hair"?Le():0)),ge()}function vt(e,d){pe=e;for(const a of b("[data-kind]"))a.hidden=a.dataset.kind!==e,!(a.hidden||!Se[e])&&(a.querySelector(".mChoices").hidden=d,a.querySelector(".mAdjust").hidden=!d,a.querySelector("[data-pick]").setAttribute("aria-pressed",String(!d)),a.querySelector("[data-tune]").setAttribute("aria-pressed",String(d)));h.scrollTop=0}function oe(e){const d=z;z&&(z.setAttribute("aria-expanded","false"),z.nextElementSibling.hidden=!0,z.nextElementSibling.contains(document.activeElement)&&z.focus({preventScroll:!0})),z=d===e?null:e,z&&(z.setAttribute("aria-expanded","true"),z.nextElementSibling.hidden=!1)}function Ne(e){cancelAnimationFrame(je),clearTimeout(Ae),_e.disconnect(),A.dispose(),f.close(),f.remove(),e&&o(s),u==null||u()}const _e=new ResizeObserver(()=>{K=!0});_e.observe(S),f.addEventListener("cancel",e=>{e.preventDefault(),z?oe():Ne(!1)}),f.addEventListener("keydown",e=>{if(e.stopPropagation(),e.key==="Escape"&&z){e.preventDefault(),oe();return}if(e.target.matches("[data-do=compare]")&&["Space","Enter"].includes(e.code)&&(e.preventDefault(),q=H=!0),!(m==="motion"||e.target.matches("textarea, input[type=text]")||e.isComposing)&&(e.ctrlKey||e.metaKey)){const d=e.code==="KeyZ"?e.shiftKey?"redo":"undo":e.code==="KeyY"?"redo":null;d&&(e.preventDefault(),n(`[data-do="${d}"]`).click())}}),f.addEventListener("keyup",e=>{e.stopPropagation(),q&&["Space","Enter"].includes(e.code)&&ze()}),n("[data-do=compare]").addEventListener("blur",()=>{q&&ze()}),h.addEventListener("toggle",({target:e})=>{if(!e.open||m!=="face"&&m!=="body")return;const d=h.clientHeight-(parseFloat(getComputedStyle(h).scrollPaddingTop)||0);e.offsetHeight>d?e.querySelector("summary").scrollIntoView({block:"start"}):e.scrollIntoView({block:"nearest"})},!0),f.addEventListener("click",async e=>{if(e.stopPropagation(),e.target.closest("[data-do=return]")&&m==="motion"){Xe(Ve),n("[data-tab=motion]").focus({preventScroll:!0});return}if(e.target.closest("[data-pane=motion], [data-pane=makeup]"))return;const d=e.target.closest("button");if(!d)return;const a=d.dataset;if(a.do==="view"||a.do==="poses")return oe(d);if(z&&oe(),a.do==="save"||a.do==="cancel")return Ne(a.do==="save");if(a.tab&&(Xe(a.tab),a.tab==="motion"&&S.focus({preventScroll:!0})),a.light&&(k.dataset.light=a.light,A.light(a.light),K=!0),a.frame&&L(a.frame),a.yaw&&Y(+a.yaw),a.filter){for(const c of b("[data-filter]"))c.setAttribute("aria-pressed",String(c===d));for(const c of b(".mCards button")){const T=$e[c.dataset.base||c.dataset.preset].look;c.hidden=a.filter!=="all"&&T.base!==a.filter}h.scrollTop=0}if((a.base||a.preset)&&(O({...$e[a.base||a.preset].look,mask:s.mask,makeup:s.makeup}),w==="idle"&&!G&&Y(0)),a.mood&&O({...s,...Oe[+a.mood].params}),a.expression&&(ae=a.expression,H=!0),a.do==="swordGaze"&&O({...s,...at}),(a.part||a.tune||"pick"in a)&&vt(a.part||pe,!!a.tune),a.do==="measure"&&Te(),a.do==="bodyPreview"&&(G=!G,G&&(w!=="idle"?Te():V==="face"&&L("full")),H=F=!0),(a.dressView||a.hairView)&&(E[m].panel.dataset.view=a.dressView||a.hairView,a.dressView&&L("full"),Y(Le())),a.do==="colors"){n("#mirror-hairColor").scrollIntoView({block:"start"});return}if(a.do==="pinUp"&&(X=!X,H=!0),a.hair&&(B=!1),a.do==="bare"&&(B=!B,K=!0),a.clip&&ht(a.clip),a.do==="play"&&(I=!I,I||r==null||r(null),Pe()),a.freeze&&(re.has(a.freeze)?re.delete(a.freeze):re.add(a.freeze)),a.do==="undo"&&Q.length&&(ie.push(s),O(Q.pop(),!1)),a.do==="redo"&&ie.length&&(Q.push(s),O(ie.pop(),!1)),a.do==="random"&&O(wt(s,re)),(a.base||a.preset||a.do==="random")&&!document.documentElement.classList.contains("reduceMotion")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&n(".mMoon").animate([{scale:".92",opacity:.47},{scale:"1",opacity:1}],{duration:440,easing:"cubic-bezier(.16,.9,.26,1)"}),a.zero&&O({...s,[a.zero]:le(_[s.base])[a.zero]}),a.dye&&Ee(a.dye,a.hex),a.accent){const c=a.accent;Ee(c,s[c]?void 0:Gt(s,c)),s[c]&&n("#mirror-"+c).scrollIntoView({block:"nearest"})}for(const c of Object.keys(ke))a[c]&&(O({...s,[c]:a[c]}),c==="mask"&&L("face"),c==="outfit"&&L("full"));if(a.do==="copy"){const c=n("textarea");c.value=tt(s),c.select();try{await navigator.clipboard.writeText(c.value),ve("已复制捏人码")}catch{ve(document.execCommand("copy")?"已复制捏人码":"已选中，请手动复制")}}if(a.do==="import")try{O(xt(n("textarea").value.trim())),ve("已导入，确认后生效")}catch{ve("捏人码不完整或版本不兼容");return}ge()}),f.addEventListener("input",e=>{const d=e.target,a=d.dataset.dial;d===j&&(I=!1,R=d.value*N(),F=!0),d.dataset.tint&&(Ee(d.dataset.tint,d.value,be!==d),be=d),a&&(a==="hairSheen"&&(B=!1),O({...s,[a]:a==="height"?+d.value:+d.value/100},!(y!=null&&y.changed)),y&&(y.changed=!0))}),f.addEventListener("change",()=>{be=void 0}),f.addEventListener("pointerdown",e=>{const d=e.target.closest("button");if(z&&!e.target.closest(".mMenu, [aria-controls]")&&oe(),(d==null?void 0:d.dataset.do)==="compare")d.setPointerCapture(e.pointerId),q=!0,H=!0;else if(e.target===S||e.target.matches("[data-dial]")){e.target===S&&S.setPointerCapture(e.pointerId),y={id:e.pointerId,x:e.clientX,y:e.clientY,look:s};const a=e.pointerType==="mouse"&&e.button===0&&e.shiftKey;if(e.target===S&&a&&me===0&&w==="idle"){const{left:c,top:T,width:i,height:l}=S.getBoundingClientRect(),v=(e.clientX-c-i/2)/l,C=(e.clientY-T)/l;m==="face"&&V==="face"&&Math.abs(v)<.19&&C>.39&&C<.76&&(y.key=C<.54?"eyeTilt":C<.65?"faceWidth":"chin"),m==="body"&&V==="full"&&(y.key=A.bodyPoint(e.clientX-c,e.clientY-T)),y.sign=v>0?1:-1}}}),S.addEventListener("pointermove",e=>{if(!y||y.id!==e.pointerId)return;const d=e.clientX-y.x,a=e.clientY-y.y;if(y.key){const c=y.key,T=c==="eyeTilt"?-a:c==="chin"?a:d*y.sign,i=c==="height"?Math.round((y.look.height-a*A.cmPerPixel())*2)/2:y.look[c]+T/72;O({...y.look,[c]:i},!y.changed),y.changed=!0}else{A.rotate(d*.011,a*.006),y.x=e.clientX,y.y=e.clientY,me=null;for(const c of b("[data-yaw]"))c.setAttribute("aria-pressed","false");K=!0}});function ze(){y=null,q&&(q=!1,H=!0)}for(const e of["pointerup","pointercancel","lostpointercapture"])f.addEventListener(e,ze);S.addEventListener("wheel",e=>{e.preventDefault(),e.stopPropagation(),A.zoomBy(Math.exp(-e.deltaY*.001)),K=!0},{passive:!1}),Y(0),Pe(),new URLSearchParams(location.search),ge(),je=requestAnimationFrame(We)}export{ca as openMirror};
