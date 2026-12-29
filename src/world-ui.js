/* ===== UYANGA upgrade module, stage 2: light, reflections, mud, glass HUD, garage, character, key bindings ===== */
{
 const V3=B.Vector3,cl=(x,a,b)=>x<a?a:x>b?b:x,T1=new V3,T2=new V3,M3=new B.Matrix3;
 const hq=()=>(zt.q==="high"||zt.q==="ultra")&&(!M.gv||M.gv.lv<2)&&(M.pr||1)>.66;

 /* ---------- light scattering, golden grade and wet reflections ---------- */
 UP.post2=(P,r,a,o)=>{const U=P.mF.uniforms;if(!o.depthTexture)return;const S=M.sky,d=S.u.sun.value,e=he.projectionMatrix.elements,n=S.night||0,c=S.cur;
  U.tD.value=o.depthTexture;U.uPj.value.set(1/e[0],1/e[5],he.near,he.far);
  T1.copy(d).transformDirection(he.matrixWorldInverse);const low=Yt((.62-d.y)/.55)*Yt((d.y+.06)*9),clr=1-Yt(c.c*1.1-.12);
  U.uSv.value.set(T1.x,T1.y,-T1.z,low*clr);const s=gt.sc.value,h=gt.skH.value;
  U.uIc.value.set(s.r*.30+h.r*.12,s.g*.24+h.g*.12,s.b*.15+h.b*.14,tt(5.5e-4,2.6e-4,Yt(d.y*2)));
  U.uHz.value.set(h.r,h.g,h.b,(1-n)*7e-5*(1+c.c));U.uGd.value=low*clr*(1-n);
  const wet=gt.wet.value*(1-gt.snow.value)*(UP.sun5===void 0?1:UP.sun5);U.uRf.value=0;
  if(P.r0&&wet>.12&&hq()&&!M.scope){const u=P.mRf.uniforms;u.tD.value=o.depthTexture;u.tC.value=o.texture;u.uPj.value.copy(U.uPj.value);T2.set(0,1,0).transformDirection(he.matrixWorldInverse);u.uUp.value.set(T2.x,T2.y,-T2.z,wet);
   const m=he.matrixWorld.elements,k=2048,w=(v)=>((v%k)+k)%k;u.uWx.value.set(m[0],m[4],-m[8],w(m[12]));u.uWz.value.set(m[2],m[6],-m[10],w(m[14]));u.uTm.value.set(gt.time.value,gt.rain.value,1/r,1/a);u.uS.value.copy(P.uS.value);u.uM.value.copy(P.uM.value);
   P.blit(P.mRf,P.r0);U.tR.value=P.r0.texture;U.uRf.value=1}};

 /* ---------- mud ---------- */
 const tick1=UP.tick;UP.tick=s=>{tick1(s);const me=z.car,rain=gt.rain.value;for(const v of M.near){if(!v.du)continue;const d=v.du,sp=v.speed;let k=0;if(sp>1.5&&!v.air)k=v.pave?.0006*gt.wet.value*sp:(.00035+.0016*gt.wet.value)*sp*(1-gt.snow.value*.7);if(rain>.2)k-=.012*rain;vi(v.x,v.z)>v.y+.25&&(k-=.25);k&&(d.value=cl(d.value+k*s,0,1))}
  me&&gauge(me)};

 /* ---------- speedometer ---------- */
 const NS="http://www.w3.org/2000/svg",sv0=mt("spg"),A0=-130,A1=130,pt=(a,r)=>{const t=(a-90)*Math.PI/180;return[100+Math.cos(t)*r,100+Math.sin(t)*r]},arc=(r,a,b)=>{const p=pt(a,r),q=pt(b,r);return`M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`};
 {let t="";for(let i=0;i<=20;i++){const a=A0+(A1-A0)*i/20,m=i%2===0,p=pt(a,86),q=pt(a,m?76:80);t+=`<path d="M${p}L${q}" stroke="${i>16?"#ff6a55":"#fff"}" stroke-opacity="${m?.8:.35}" stroke-width="${m?2:1.2}"/>`;if(i%4===0){const n=pt(a,64);t+=`<text class="gt5" x="${n[0]}" y="${n[1]+3.5}">${i*10}</text>`}}
  sv0.innerHTML=`<circle cx="100" cy="100" r="98" class="bg"/><path d="${arc(92,A0,A1)}" class="tr"/><path id="ga" d="${arc(92,A0,A1)}" pathLength="100" class="ar"/><path d="${arc(52,A0,A1)}" class="tr t2"/><path id="gr" d="${arc(52,A0,A1)}" pathLength="100" class="rp"/>${t}<g id="gn"><path d="M98.4 58L100 17L101.6 58Z"/></g>`}
 const ga=mt("ga"),gr=mt("gr"),gn=mt("gn"),ic=[...document.querySelectorAll("#gic i")];let gs=0,gk="",gt0=0,gm=200;const GI=ss?.075:.034;
 const gauge=c=>{if(M.time-gt0<GI&&M.time>=gt0)return;gt0=M.time;const mxs=c.V.top*3.6>215?400:200;if(mxs!==gm){gm=mxs;document.querySelectorAll("#spg .gt5").forEach((e,i)=>e.textContent=i*gm/5)}const v=cl(c.speed*3.6,0,gm);gs+=(v-gs)*.6;const f=gs/gm,r=cl(c.rpm||0,0,1),k=Math.round(gs)+"|"+(r*30|0);if(k!==gk){gk=k;ga.style.strokeDashoffset=100-f*100;gr.style.strokeDashoffset=100-r*100;gn.setAttribute("transform",`rotate(${(A0+(A1-A0)*f).toFixed(1)} 100 100)`)}
  const I=c._in||{};[M.hl,I.hb,c.fuel<c.V.tank*.14,c.hp<c.V.hp*.35].forEach((x,i)=>{x=!!x;ic[i]._x!==x&&(ic[i]._x=x,ic[i].classList.toggle("on",x))})};

 /* ---------- character: outfit, cap, vest, pack ---------- */
 const LOOKS=[["me","Анчин","Өнгөлөн далдлах хувцас"],["gan","Хотын","Хар куртик, жинсэн өмд"],["sum","Засварчин","Хөх ажлын хувцас"],["und","Спорт","Улаан цагаан куртик"],["om","Дээлтэй","Хүрэн дээл, шар бүс"]];
 const fit=()=>Object.assign({l:"me",cap:1,vest:1,pack:1,armor:0},zt.fit||{});
 UP.dress=()=>{const r=M.rig;if(!r)return;const f=fit();r.look=LOOKS.some(l=>l[0]===f.l)?f.l:"me";const [vest,pack]=r.p.torso||[],cap=(r.p.head||[])[0];for(const [m,on] of[[vest,f.vest],[pack,f.pack],[cap,f.cap]])m&&(on?m.parent||r.g.add(m):m.parent&&r.g.remove(m))};
 const preview=()=>{const p=mt("panel");if(z.car||z.dead||M.net.on){p.classList.remove("see");return}p.classList.add("see");const fp=M.fp,yw=z.yaw,a=yw,mv=z.mv,sf=M.sf;M.fp=0;M.sf=0;z.mv=0;M.cd=3;M.time+=.4;
  const sd=innerWidth>innerHeight?-.62:0,D=innerWidth>innerHeight?3.1:4.4;he.position.set(z.x+Math.sin(a+.35)*D,z.y+1.35,z.z+Math.cos(a+.35)*D);he.lookAt(z.x-Math.cos(a+.35)*sd*-1,z.y+(innerWidth>innerHeight?.98:.45),z.z+Math.sin(a+.35)*sd*-1);he.fov=42;he.updateProjectionMatrix();he.updateMatrixWorld();
  const cr=md();cr.begin(he.position);tI(.016);cr.end();M.vm.visible=!1;dn.shadowMap.needsUpdate=!0;M.render();M.fp=fp;z.mv=mv;M.sf=sf};
 const meTab=()=>{const s=mt("pbody"),f=fit(),row=(t,i,on)=>`<div class="row">${t}<span class="seg" id="${i}"><button data-v="1">Өмсөх</button><button data-v="0">Тайлах</button></span></div>`;
  s.innerHTML=`<div class="half"><div class="stat"><div><small>Амь</small><b>${Math.round(z.hp)}</b></div><div><small>Тэнхээ</small><b>${Math.round(z.st)}</b></div><div><small>Хоол</small><b>${Math.round(z.fd)}</b></div><div><small>Өдөр</small><b>${M.day}</b></div><div><small>Устгасан</small><b>${M.zom.kills||0}</b></div></div><h3>Хувцас</h3><div class="grid" id="fits">${LOOKS.map(l=>`<button class="it fit${l[0]===f.l?" on":""}" data-l="${l[0]}"><b>${l[1]}</b><small>${l[2]}</small></button>`).join("")}</div><h3>Хэрэгсэл</h3>${row("Малгай","fcap")}${row("Хантааз","fvest")}${row("Үүргэвч","fpack")}${row("Мөрний хамгаалалт","farmor")}</div>`;
  const set=(k,v)=>{const n=fit();n[k]=v;zt.fit=n;pn.set("cfg",zt);UP.dress();preview()};
  for(const b of s.querySelectorAll(".fit"))b.onclick=()=>{Et.ui();for(const x of s.querySelectorAll(".fit"))x.classList.toggle("on",x===b);set("l",b.dataset.l)};
  for(const k of["cap","vest","pack","armor"])Ys("f"+k,f[k]?"1":"0",v=>set(k,+v));preview()};

 /* ---------- garage: real models, real cars from the map ---------- */
 const KIND=["sp1","sp2","sp3","sp4","gt","hyb","hyb2","hybw","cross","saloon","suv","sedan","jeep","van","truck","bus","moto"],PIC={};let sel="sp1",gcol=null,G3=null,angle=0,custom=false;
 const pic=(k,col,rot=0,kit=0)=>{const x4=!!UP.C4[k],id=[k,x4?JSON.stringify(UP.opt4(k)):col,rot,kit].join(":");if(PIC[id])return PIC[id];if(!G3){const S=new B.Scene;S.add(new B.HemisphereLight(0xdfe9ff,0x3a3630,2.2));const a=new B.DirectionalLight(0xfff2dc,4.2);a.position.set(3,5,4);const b=new B.DirectionalLight(0x9fc4ff,1.6);b.position.set(-4,2,-3);S.add(a,b);G3={S,c:new B.PerspectiveCamera(26,1.7,.1,60),t:new B.WebGLRenderTarget(612,360,{samples:4})}}
  const v=new Tc({k,x:0,z:0,r:0,fix:1,c:$m[col]},7000);v.trim=kit;v.du={value:0};v.y=0;v.pitch=v.roll=0;v.wset=1;v.wear=1;v.mesh(G3.S,M.atlas);v.g.position.set(0,0,0);v.g.rotation.set(0,.77+rot*Math.PI/6,0);v.lod(1);v.bl&&(v.bl.visible=!1);v.ku&&v.ku.uI.value.set(0,0,1);const un4=x4&&UP.show4(v,G3.S);
  const h=v.V.h,D=Math.max(v.V.len,h*2)*1.43+1.1;G3.c.position.set(0,h*.6+.75,D);G3.c.lookAt(0,h*.47,0);G3.c.updateMatrixWorld();v.g.updateMatrixWorld(!0);
  const vis=[M.sky.sun,M.sky.hemi].map(l=>l.visible),su=dn.shadowMap.needsUpdate,cc=new B.Color;dn.getClearColor(cc);const ca=dn.getClearAlpha();dn.shadowMap.needsUpdate=!1;dn.setRenderTarget(G3.t);dn.setClearColor(0,0);dn.clear();dn.render(G3.S,G3.c);const W=612,H=360,b=new Uint8Array(W*H*4);dn.readRenderTargetPixels(G3.t,0,0,W,H,b);dn.setRenderTarget(null);dn.setClearColor(cc,ca);dn.shadowMap.needsUpdate=su;un4&&un4();v.unmesh(G3.S);
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),im=x.createImageData(W,H),L=new Uint8ClampedArray(256);for(let i=0;i<256;i++){const q=i/255;L[i]=255*Math.pow(q*(1.25)/(1+q*.25),1/2.2)}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const p=((H-1-j)*W+i)*4,q=(j*W+i)*4;im.data[q]=L[b[p]];im.data[q+1]=L[b[p+1]];im.data[q+2]=L[b[p+2]];im.data[q+3]=b[p+3]}x.putImageData(im,0,0);if(Object.keys(PIC).length>55)delete PIC[Object.keys(PIC)[0]];return PIC[id]=c.toDataURL("image/webp",.91)};
 UP.pic=pic;
 const find=k=>{let b=null,d=1e9;for(const v of M.vehs)if(v.k===k&&!v.dead&&!v.rem&&v!==z.car&&(!M.free||!v.story)){const q=$hy(v.x-z.x,v.z-z.z);q<d&&(d=q,b=v)}return b&&{v:b,d}};
 const spot=v=>{for(let r=6;r<16;r+=1.5)for(let i=0;i<12;i++){const a=M.yaw+(i&1?1:-1)*Math.ceil(i/2)*.52,x=z.x+Math.sin(a)*r,Z=z.z+Math.cos(a)*r,y=wt(x,Z);if(Math.abs(y-z.y)>1.6||vi(x,Z)>y+.05||M.world.bld(x,Z)||Ho(x,Z,3))continue;const q={x,z:Z};const R=v.V.len/2;let ok=!0;for(const o of[-1,0,1]){q.x=x+Math.sin(M.yaw)*o*R*.7;q.z=Z+Math.cos(M.yaw)*o*R*.7;const sx=q.x,sz=q.z;if(M.world.resolve(q,v.V.hw+.25,y+.3,y+1.5)||q.x!==sx||q.z!==sz){ok=!1;break}}if(!ok)continue;for(const o of M.vehs)if(o!==v&&$hy(o.x-x,o.z-Z)<(o.V.len+v.V.len)/2+.4){ok=!1;break}if(ok)return[x,Z]}return null};
 UP.call=(k,col,kit=0,force=0)=>{if(!M.free||M.net.on)return"no";let v=null,d=40;for(const o of M.vehs)if(o.k===k&&!o.rem&&!o.story&&o!==z.car){const q=$hy(o.x-z.x,o.z-z.z);q>d&&(d=q,v=o)}if(!v){const n=find(k);if(!n)return"none";v=n.v}const p=spot(v)||(force?[z.x,z.z]:null);if(!p)return"space";
  v.unmesh(In);v.trim=kit;v.x=p[0];v.z=p[1];v.yaw=M.yaw;v.vx=v.vz=v.vy=0;v.dead=0;v.burn=0;v.wn=0;v.bk=null;v.dhp=null;v.hp=v.V.hp;v.fuel=v.V.tank;v.y=v.settle().y;const t=v.settle();v.pitch=t.p;v.roll=t.r;v.gy=v.y;v.parked=1;v.wset=0;v.du={value:0};v.mk=null;v.dhp=null;v.ap=v.ar=v.st=v.spin=v.si=v.wr=v.tp=v.bp=0;col!=null&&(v.col=$m[col]);return v};
 const carTab=()=>{const s=mt("pbody"),free=M.free&&!M.net.on,bar=(t,x)=>`<div class="sbar"><small>${t}</small><u><i style="width:${(cl(x,0,1)*100).toFixed(0)}%"></i></u></div>`;gcol==null&&(gcol=2);
  const V=wr[sel],near=find(sel);s.innerHTML=`<div class="gar"><div class="gv"><img alt="${V.n}" id="gimg" draggable="false"><div id="turncar"><button id="gleft" aria-label="Зүүн эргүүлэх">‹</button><button id="gright" aria-label="Баруун эргүүлэх">›</button></div><div class="gn"><h2>${V.n}</h2><p>${Math.round(V.top*3.6)} км/ц · ${Math.round(V.pow*1.36)} морины хүч · ${V.seats||2} суудал</p></div>${V.x4?UP.pick4(sel):V.bike?"":`<div class="sw" id="gsw">${$m.map((c,i)=>`<button aria-label="Өнгө ${i+1}" data-i="${i}" class="${i===gcol?"on":""}" style="background:#${new B.Color(...c).getHexString()}"></button>`).join("")}</div>`}</div><div class="gs">${bar("Хурд",V.top/97)}${bar("Хөдөлгүүр",Math.pow(V.pow/V.mass/.30,.6))}${bar("Бартаат зам",V.off)}${bar("Бат бөх",V.hp/460)}<button class="go" id="gcall">${free?"Машин дуудах":near?`Зурагт тэмдэглэх · ${near.d>950?(near.d/1e3).toFixed(1)+" км":Math.round(near.d)+" м"}`:"Ойролцоо алга"}</button><div class="g2b"><button class="go2" id="trim">${V.x4?"LED: "+["унтраалттай","бүдэг","тод"][Math.round(UP.opt4(sel).p*2)]:custom?(V.bike?"Ачааны хайрцаг":UP.kitType(sel)===2?"Спорт тоноглол":"Аяллын тоноглол"):"Тоноглол нэмэх"}${V.x4?"":" ⇄"}</button>${free?`<button class="go2" id="trial">${UP.racing()?"Уралдааныг зогсоох":"Уралдах"+UP.record(sel)}</button>`:""}</div><p class="nt">${free?"Дүүрэн түлштэй, засвартай ирнэ.":"Түүхтэй горимд ба найзуудтай үед машинаа өөрөө олно."}</p></div></div><div class="gl" id="gl">${KIND.map(k=>`<button data-k="${k}" class="${k===sel?"on":""}"><img alt="" data-p="${k}"><span>${wr[k].n}</span></button>`).join("")}</div>`;
  const car=mt("gimg"),turn=d=>{angle=(angle+d+12)%12;car.src=pic(sel,gcol,angle,custom?UP.kitType(sel):0)};
  turn(0);mt("gleft").onclick=()=>turn(-1);mt("gright").onclick=()=>turn(1);
  let dx=null;car.onpointerdown=e=>{dx=e.clientX;car.setPointerCapture(e.pointerId)};
  car.onpointermove=e=>{if(dx!=null&&Math.abs(e.clientX-dx)>32){turn(Math.sign(e.clientX-dx));dx=e.clientX}};
  car.onpointerup=car.onpointercancel=()=>dx=null;
  V.x4&&UP.bind4(s,sel,carTab);mt("trim").onclick=()=>{if(V.x4)UP.set4(sel,{p:(Math.round(UP.opt4(sel).p*2)+1)%3/2});else custom=!custom;const l=mt("gl").scrollLeft;carTab();mt("gl").scrollLeft=l};
  if(free)mt("trial").onclick=()=>UP.race(sel,gcol,custom?UP.kitType(sel):0);for(const b of s.querySelectorAll("#gl button"))b.onclick=()=>{Et.ui();const x=mt("gl").scrollLeft;sel=b.dataset.k;carTab();mt("gl").scrollLeft=x};const sw=mt("gsw");if(sw)for(const b of sw.children)b.onclick=()=>{Et.ui();gcol=+b.dataset.i;carTab()};
  mt("gcall").onclick=()=>{if(free){const r=UP.call(sel,gcol,custom?UP.kitType(sel):0);if(typeof r==="string"){ne({no:"Энэ горимд машин дуудахгүй",none:"Ийм машин олдсонгүй",space:"Энд машин багтахгүй. Задгай газар оч."}[r],3)}else ne(`${r.V.n} ирлээ`,3);Wc()}else if(near){M.wp={x:near.v.x,z:near.v.z};ne("Зурагт тэмдэглэлээ",2.5);Wc()}};
  const im=[...s.querySelectorAll("[data-p]")];let i=0;const nx=()=>{const e=im[i++];if(!e||!e.isConnected)return;e.src=pic(e.dataset.p,4);setTimeout(nx,28)};nx()};

 /* ---------- key bindings ---------- */
 const ACT=[["KeyW","Урагш, хаз"],["KeyS","Арагш, тоормос"],["KeyA","Зүүн"],["KeyD","Баруун"],["Space","Үсрэх, гар тоормос"],["ShiftLeft","Гүйх, нитро"],["KeyC","Бөхийх, баруун дохио"],["KeyE","Ашиглах, машинд суух"],["KeyX","Машинаас буух"],["KeyR","Цэнэглэх"],["KeyQ","Зэвсэг солих"],["KeyF","Гэрэл"],["KeyV","Камер"],["KeyZ","Зүүн дохио"],["KeyG","Аваарын дохио"],["KeyB","Арагш харах"],["KeyH","Дуут дохио"],["KeyL","LED гэрэл"],["Tab","Цүнх"],["KeyM","Зураг"]];
 const nm=c=>({Space:"Space",ShiftLeft:"Shift",ShiftRight:"R Shift",ControlLeft:"Ctrl",AltLeft:"Alt",Tab:"Tab"}[c]||c.replace(/^Key|^Digit/,"").replace("Arrow","")),km=()=>zt.keys||{};let wait=null,inv={};
 const reinv=()=>{inv={};const k=km();for(const [a] of ACT){const c=k[a];c&&c!==a&&(inv[c]=a)}for(const [a] of ACT)k[a]&&k[a]!==a&&!inv[a]&&(inv[a]="None")};reinv();
 const remap=e=>{if(e._up||e.isTrusted===!1&&e.up2)return;if(wait&&e.type==="keydown"){e.preventDefault();e.stopImmediatePropagation();if(e.code!=="Escape"){const k={...km()},old=k[wait]||wait;for(const [a] of ACT)if(a!==wait&&(k[a]||a)===e.code)k[a]=old;k[wait]=e.code;zt.keys=k;pn.set("cfg",zt);reinv()}wait=null;keyRows();return}
  if(/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||""))return;const c=inv[e.code];if(!c)return;e.stopImmediatePropagation();e.preventDefault();if(c==="None")return;const n=new KeyboardEvent(e.type,{code:c,key:e.key,repeat:e.repeat,bubbles:!0,cancelable:!0});n.up2=1;(e.target||document.body).dispatchEvent(n)};
 UP.remap=remap;
 const keyRows=()=>{const b=mt("krows");if(!b)return;const k=km();b.innerHTML=ACT.map(([a,t])=>`<button class="kr" data-a="${a}"><span>${t}</span><kbd>${wait===a?"…":nm(k[a]||a)}</kbd></button>`).join("")+`<button class="kr" id="kdef"><span>Анхны тохиргоо</span><kbd>↺</kbd></button>`;for(const e of b.querySelectorAll("[data-a]"))e.onclick=()=>{wait=e.dataset.a;keyRows()};mt("kdef").onclick=()=>{zt.keys=null;pn.set("cfg",zt);reinv();keyRows()}};

 const menu1=UP.menu;UP.menu=()=>{mt("panel").classList.remove("see");wait=null;if(i0==="cars")return carTab();if(i0==="me")return meTab();menu1();if(!ss&&mt("m1")&&!mt("krows")){mt("pbody").insertAdjacentHTML("beforeend",'<h3>Товчлуур <small>дараад шинэ товчоо сонго</small></h3><div id="krows"></div>');keyRows()}};
}
