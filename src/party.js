/* ===== Тоглоомууд. Нэг өрөөнд хэн ч эхлүүлнэ, найзууд нь нэг товчоор нэгдэнэ; ганцаараа бол ботуудтай.
   Эхлүүлсэн хүн нь эзэн: цаг, оноо, ботыг тэр хариуцаж, бусдад мэдэгдэнэ. Эзэн гарвал дараагийн хүн нь үргэлжлүүлнэ.
   Тоглоом бүр UP.games-д бүртгүүлнэ: {n,ic,d,opts,def,teams,car,pad,enter,leave,phase,tick,out,inn,ev,sum}. ===== */
{
 UP.B5=B;const DF=UP.games={},G=UP.gm={k:"",d:null,id:0,host:0,ph:0,t:0,g:0,sc:[0,0],win:-1,op:{},hs:0,an:["",0],at:-9,vk:"",vd:null,vid:0,vs:0},N=()=>M.net,on=()=>!!(N()&&N().on);
 const TC=G.TC=["#3f9dff","#ff8a34"],TN=G.TN=["Хөх","Улбар шар"],esc=s=>String(s).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c])),n5=(v,a,b)=>te(v,a,b)|0;
 /* PH: 0 цугларах, 1 тоолох (t<0), 2 тоглож байна, 3 дүн */
 G.esc=esc;G.me=()=>N().me;G.peers=()=>on()&&G.vid?[...N().P.values()].filter(p=>p.gx&&p.gx.i===G.vid):[];
 const hostOf=()=>G.peers().find(p=>p.gx.h);

 /* ---------- мэдээ солилцох ---------- */
 UP.gOut=()=>G.k?{k:G.k,i:G.id,g:G.g,a:G.an,h:G.host?[G.ph,Math.round(G.t*10),G.sc[0],G.sc[1],G.win]:0,o:G.host?G.op:0,d:G.d.out?G.d.out():0}:void 0;
 const clean=(k,o)=>{const r={...DF[k].def};if(o&&typeof o==="object")for(const q in r)typeof o[q]==="number"&&(r[q]=te(o[q],-1e4,1e9));return r};
 UP.gIn=(p,m)=>{if(!m||typeof m!=="object"||!DF[m.k]){if(p.gx){const q=p.gx;p.gx=null;G.d&&q.i===G.id&&G.d.gone&&G.d.gone(p)}return}
  const o=p.gx,q=p.gx={k:m.k,i:n5(m.i,0,2e9),g:n5(m.g,0,1),a:Array.isArray(m.a)?String(m.a[0]).slice(0,2):"",as:Array.isArray(m.a)?n5(m.a[1],0,1e6):0,at:o?o.at:-9,ac:o?o.ac:"",h:Array.isArray(m.h)?1:0};
  if(o?o.as!==q.as:0){q.at=M.time;q.ac=q.a}if(q.h){q.hd=m.h;q.op=m.o}
  if(!G.k&&q.h&&(!G.vid||G.vid!==q.i&&M.time-G.vs>4)){G.vid=q.i;G.vk=q.k;G.vd=DF[q.k];G.ph=0;G.op=clean(q.k,q.op);G.vd.see&&G.vd.see()}
  if(q.i!==G.vid)return;
  if(q.h){G.vs=G.hs=M.time;if(G.host&&G.k){if(p.i<G.me())G.host=0;else{G.vd.inn&&G.vd.inn(p,m.d,q);return}}sync(q)}
  G.vd.inn&&G.vd.inn(p,m.d,q)};
 const sync=q=>{const h=q.hd,ph=n5(h[0],0,3),t=te(h[1],-1e3,1e5)/10,a=n5(h[2],-999,9999),b=n5(h[3],-999,9999);G.op=clean(q.k,q.op);if(a!==G.sc[0]||b!==G.sc[1]){G.sc=[a,b];G.d&&G.d.score&&G.d.score();hud(1)}G.win=n5(h[4],-1,99);if(Math.abs(G.t-t)>.7)G.t=t;else G.t+=(t+.1-G.t)*.1;ph!==G.ph&&phase(ph)};
 const e0=UP.mEv;UP.mEv=(p,e,n)=>e[0]==="g"&&e.length>1?(G.k&&p.gx&&p.gx.i===G.id&&G.d.ev&&G.d.ev(p,e,n),1):e0?e0(p,e,n):0;
 G.tell=(e,...n)=>on()&&N().emit("*",e,...n);
 G.act=c=>{G.an=[c,(G.an[1]+1)%1e6];G.at=M.time};

 /* ---------- явц ---------- */
 const phase=ph=>{G.ph=ph;ph===1&&(G.sc=[0,0],G.win=-1);G.d&&G.d.phase&&G.d.phase(ph);mt("gmr").hidden=ph!==3||!G.k;ph===3&&G.k&&result();hud(1)};
 G.setPh=(ph,t)=>{if(t!==void 0)G.t=t;phase(ph)};
 G.over=w=>{if(!G.host||G.ph!==2)return;G.win=w;G.setPh(3,0)};
 G.ok=()=>(M.free||on())&&!UP.m5.on;
 const enter=k=>{const own=z.car&&!z.seat?z.car:null;G.k=G.vk=k;G.d=G.vd=DF[k];G.vid=G.id;G.ph=0;G.sc=[0,0];G.win=-1;G.an=["",0];G.at=-9;G.hs=M.time;G.kp={cur:z.cur,fp:M.fp,x:z.x,y:z.y,z:z.z,yaw:M.yaw,car:own};z.car&&c0(1);document.body.classList.add("gm","gm-"+k);document.body.classList.toggle("gmcar",!!G.d.car);document.body.classList.toggle("gmpad",!!G.d.pad);mt("gmi").hidden=!0;G.d.enter&&G.d.enter();hud(1)};
 const teamFor=()=>{const l=G.peers(),a=l.filter(p=>p.gx.g===0).length,b=l.length-a;return a>b?1:a<b?0:hostOf()?hostOf().gx.g:0};
 G.start=(k,op)=>{if(!G.ok())return ne("Энэ тоглоомыг чөлөөт горимд, эсвэл найзуудтайгаа онлайнд тоглоно",4);if(G.k)leave();if(M.state==="pause")Wc();Et.init();G.id=1+Math.floor(Math.random()*2e9);G.host=1;G.op=clean(k,op);G.g=0;enter(k);G.setPh(1,-3.6)};
 G.join=p=>{if(!p.gx||!p.gx.h||!G.ok())return;if(G.k)leave();if(M.state==="pause")Wc();G.id=p.gx.i;G.vid=G.id;G.host=0;G.op=clean(p.gx.k,p.gx.op);const q=p.gx;G.vk=q.k;G.g=DF[q.k].teams?teamFor():0;enter(q.k);sync(q);ne(`${p.name}-тай нэгдлээ`,2.5)};
 const leave=()=>{if(!G.k)return;const d=G.d,k=G.k;d.leave&&d.leave();d.car&&home();z.cur=G.kp.cur;M.fp=G.kp.fp;UP.cdt=0;UP.cht=0;UP.mvk=1;G.k="";G.d=null;G.id=0;G.host=0;G.vid=0;G.vk="";G.vd=null;G.ph=0;document.body.classList.remove("gm","gm-"+k,"gmcar","gmpad");G.padOn(0);for(const i of["gmh","gmr","gmx","gmg","gms"])mt(i).hidden=!0};
 G.leave=leave;
 /* машинтай тоглоомын дараа байсан газартаа, өөрийн машиндаа буцна */
 const home=()=>{const p=G.kp;z.x=p.x;z.z=p.z;z.vx=z.vz=z.vy=0;M.world.update(z.x,z.z,60,1);z.y=p.y;z.on=1;M.yaw=z.yaw=p.yaw;M.pt=-.1;UP.tr=UP.cb=null;const v=p.car;if(v&&M.vehs.includes(v)&&!v.rem&&!v.dead&&v.y!==null&&$hy(v.x-z.x,v.z-z.z)<9){v.mesh(In,M.atlas);UP.go=1;try{ap(v)}finally{UP.go=0}}};
 {const h0=M.hurt;M.hurt=(...a)=>{if(!G.k)h0(...a)};const x0=c0;c0=s=>{if(!s&&G.k&&G.d.car)return;x0(s)}}
 G.again=()=>{G.host&&G.setPh(1,-3.6)};
 G.swap=()=>{if(!G.d||!G.d.teams||G.ph>2)return;G.g=1-G.g;Et.ui();ne(`${(G.d.tn||TN)[G.g]}${G.d.tn?"":" баг"}`,1.6);G.d.swap&&G.d.swap();hud(1)};

 /* ---------- дэлгэц ---------- */
 const bx=document.createElement("div");bx.innerHTML='<div id="gmh" hidden><div class="s"><b></b><i></i></div><div class="c"><b></b><small></small></div><div class="s"><i></i><b></b></div></div><button id="gmg" hidden aria-label="Баг солих">⇄</button><button id="gmx" hidden aria-label="Тоглоомоос гарах">Гарах</button><div id="gmi" hidden><span></span><button class="go">Нэгдэх</button><button class="no" aria-label="Хаах">✕</button></div><div id="gmr" hidden></div><div id="gpad" hidden><button class="ab" id="gA"></button><button class="ab" id="gB"></button><button class="ab" id="gJ"></button></div><div id="gms" hidden><s></s><u></u><i></i></div><div id="gtx"></div><div id="gkh" hidden></div>';
 for(const e of[...bx.children])mt("hud").append(e);
 for(const[i,f]of[["gmx",()=>{leave();ne("Тоглоомоос гарлаа",2)}],["gmg",()=>G.swap()]])mt(i).addEventListener("click",e=>{e.stopPropagation();Et.ui();f()});
 let hk="";const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;G.clock=clock;
 const hud=f=>{const e=mt("gmh"),d=G.d;if(!d){e.hidden=!0;return}const c=d.hud?d.hud():null,k=[G.sc,G.g,G.ph,c&&c[0],c&&c[1]].join();if(k===hk&&!f)return;hk=k;e.hidden=mt("gmx").hidden=G.ph===3;mt("gmg").hidden=!d.teams||G.ph===3||!!G.op.fr;const t=d.teams&&!G.op.fr;e.classList.toggle("one",!t);
  for(const g of[0,1]){const s=e.children[g*2];s.style.setProperty("--c",TC[g]);s.classList.toggle("my",G.g===g);s.querySelector("b").textContent=G.sc[g];s.querySelector("i").textContent=d.tn?d.tn[g]:TN[g]}const m=e.children[1];m.firstChild.textContent=c?c[0]:"";m.lastChild.textContent=c?c[1]||"":""};
 G.hud=hud;
 const result=()=>{const e=mt("gmr"),d=G.d,r=d.sum?d.sum():{h:"",rows:[]};e.innerHTML=`<div class="bx"><h2 class="${r.win?"w":""}">${r.h}</h2>${r.p?`<p>${r.p}</p>`:""}<div class="tb">${(r.rows||[]).map((l,i)=>`<div class="${i||!r.hd?"":"hd"}">${l.map((c,j)=>`<span${j||!l.c?"":` style="color:${l.c}"`}>${c}</span>`).join("")}</div>`).join("")}</div><div class="bt">${G.host?'<button class="go">Дахин тоглох</button>':"<p>Эзэн нь дахин эхлүүлнэ…</p>"}<button class="go2">Гарах</button></div></div>`;const a=e.querySelector(".go");a&&(a.onclick=()=>{Et.ui();G.again()});e.querySelector(".go2").onclick=()=>{Et.ui();leave()};L6()};

 /* ---------- урилга ---------- */
 /* товч: утсан дээр гурван том товч, компьютер дээр доор нь товчны сануулга */
 let lk="";G.lab=l=>{const k=l.map(q=>q?q[0]+(q[1]?1:0):"").join("|");if(k===lk)return;lk=k;if(ss){["gA","gB","gJ"].forEach((i,j)=>{const b=mt(i),q=l[j];b.hidden=!q;if(q){b.textContent=q[0];b.classList.toggle("off",!q[1])}})}else mt("gkh").innerHTML=["Зүүн товч","Баруун товч","Space"].map((n,j)=>l[j]?`<span class="${l[j][1]?"":"off"}"><kbd>${n}</kbd>${l[j][0]}</span>`:"").join("")};
 G.padOn=v=>{mt("gpad").hidden=!v||!ss;mt("gkh").hidden=!v||ss;lk="";pad.ta=pad.tb=pad.tj=0};
 for(const[i,k]of[["gA","ta"],["gB","tb"],["gJ","tj"]]){const b=mt(i),up=e=>{pad[k]=0;b.classList.remove("dn")};b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();pad[k]=1;k==="tj"&&(Ct.jump=1);b.classList.add("dn");try{b.setPointerCapture(e.pointerId)}catch{}});for(const v of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(v,up)}
 let txt=0;G.say=(t,c)=>{const e=mt("gtx");e.textContent=t;e.style.color=c||"#fff";e.style.opacity=1;clearTimeout(txt);txt=setTimeout(()=>e.style.opacity=0,900)};

 const no=new Set;let iv=0,ivp=null;
 const invite=()=>{const e=mt("gmi");if(G.k||!on()||M.state!=="play"||!G.ok()){e.hidden=!0;return}const p=[...N().P.values()].find(q=>q.gx&&q.gx.h&&!no.has(q.gx.i)&&q.gx.hd[0]<3);ivp=p;e.hidden=!p;p&&(e.firstChild.innerHTML=`<b>${esc(p.name)}</b> «${DF[p.gx.k].n}» тоглож байна`)};
 mt("gmi").children[1].onclick=()=>{Et.init();Et.ui();ivp&&G.join(ivp)};mt("gmi").children[2].onclick=()=>{Et.ui();ivp&&no.add(ivp.gx.i);mt("gmi").hidden=!0};
 addEventListener("keydown",e=>{if(e.code==="KeyY"&&!mt("gmi").hidden&&M.state==="play"&&ivp&&!/INPUT|TEXTAREA/.test(e.target.tagName))G.join(ivp)});

 /* ---------- цэсний «Тоглоом» хуудас ---------- */
 const tb=document.createElement("button");tb.dataset.t="game";tb.textContent="Тоглоом";tb.onclick=()=>{Et.ui();sel="";ca("game")};document.querySelector('.tabs [data-t="cars"]').before(tb);
 let sel="";const pick={};
 G.open=k=>{sel=k;ca("game")};
 const page=()=>{const s=mt("pbody"),ok=G.ok(),live={};if(on())for(const p of N().P.values())p.gx&&p.gx.h&&(live[p.gx.k]=p);
  if(!sel){s.innerHTML=(ok?"":'<p class="g0">Чөлөөт горимд, эсвэл найзуудтайгаа онлайнд тоглоно. Эхлэл дэх «Чөлөөт»-ийг сонгоорой.</p>')+`<div class="gmc">${Object.entries(DF).map(([k,d])=>`<button data-k="${k}" style="--h:${d.hue||30}"><i>${d.ic}</i><b>${d.n}</b><small>${live[k]?`<u>${esc(live[k].name)} тоглож байна</u>`:d.d}</small></button>`).join("")}</div>`;for(const b of s.querySelectorAll(".gmc button"))b.onclick=()=>{Et.ui();sel=b.dataset.k;page()};return}
  const d=DF[sel],o=pick[sel]||(pick[sel]={...d.def,...(zt.gm&&zt.gm[sel]||{})}),p=live[sel];
  s.innerHTML=`<div class="gmo" style="--h:${d.hue||30}"><div class="l"><button class="bk" aria-label="Буцах">‹</button><i>${d.ic}</i><div class="nm"><h2>${d.n}</h2><p>${d.d}</p></div><div class="bt">${p?`<button class="go" id="gjo">${esc(p.name)}-тай нэгдэх</button>`:""}<button class="${p?"go2":"go"}" id="gst" ${ok?"":"disabled"}>${p?"Шинээр":"Эхлүүлэх"}</button>${d.free?`<button class="go2" id="gfr" ${ok?"":"disabled"}>${d.free}</button>`:""}</div></div>${(d.opts||[]).map(q=>`<div class="row"><span>${q.l}${q.s?` <small>${q.s}</small>`:""}</span><span class="seg${q.wide?" wd":""}" id="go_${q.k}">${q.v.map(([v,t])=>`<button data-v="${v}">${t}</button>`).join("")}</span></div>`).join("")}<ul>${(ss?d.hp:d.hk||d.hp||[]).map(t=>`<li>${t}</li>`).join("")}</ul></div>`;
  s.querySelector(".bk").onclick=()=>{Et.ui();sel="";page()};for(const q of d.opts||[])Ys("go_"+q.k,String(o[q.k]),v=>{o[q.k]=+v});for(const e of s.querySelectorAll(".seg.wd")){const b=e.querySelector(`[data-v="${o[e.id.slice(3)]}"]`);b&&(e.scrollLeft=b.offsetLeft-e.offsetLeft-e.clientWidth/2+b.clientWidth/2)}
  const run=fr=>{zt.gm={...(zt.gm||{}),[sel]:o};pn.set("cfg",zt);G.start(sel,{...o,fr})};mt("gst").onclick=()=>{Et.ui();run(0)};const j=mt("gjo");j&&(j.onclick=()=>{Et.ui();G.join(p)});const f=mt("gfr");f&&(f.onclick=()=>{Et.ui();run(1)})};
 const m0=UP.menu;UP.menu=()=>{if(i0==="game"){mt("panel").classList.remove("see");page()}else m0()};

 /* ---------- кадр бүр ---------- */
 const pad=G.pad={a:0,b:0,j:0,a1:0,a0:0,b1:0,b0:0,j1:0,ta:0,tb:0,tj:0};let fz=0,am=0;
 /* алхахаас өмнө: буудах, онилох товчийг тоглоом өөртөө авна. 1 буцаавал энэ кадрт алхахгүй */
 UP.gPre=s=>{fz=0;if(!G.k||!G.d.pad&&!G.d.car||G.ph===3)return 0;fz=1;am=Ct.aim;const f=Ct.fire,a=f||pad.ta?1:0,b=am&&!ss||pad.tb?1:0,j=Ct.jump||pad.tj?1:0;G.fire=f;pad.a1=a&&!pad.a;pad.a0=!a&&pad.a;pad.b1=b&&!pad.b;pad.b0=!b&&pad.b;pad.j1=j&&!pad.j;pad.a=a;pad.b=b;pad.j=j;Ct.fire=0;Ct.aim=0;M.sf=0;z.st=100;z.fd=Math.max(z.fd,60);z.hp=100;if(z.cur!=="fist"){z.cur="fist";z.rl=0;z.at=0}return G.d.pre?G.d.pre(s,pad):0};
 let tk=0,cd=9;
 const t0=UP.tick;UP.tick=s=>{t0(s);if(fz){Ct.fire=G.fire;Ct.aim=ss?0:am;fz=0}try{tick(s)}catch(e){G.er||(G.er=1,console.error(e))}};
 const tick=s=>{if(G.k){if(G.ph===1||G.ph===2)G.t+=s;
   if(UP.m5.on){leave();return}
   if(G.host){if(G.ph===1&&G.t>=0)G.setPh(2,0);on()&&!N().P.size&&(G.vs=M.time)}
   else if(M.time-G.hs>3.5){const ids=[G.me(),...G.peers().map(p=>p.i)].sort();if(!on()||ids[0]===G.me()){G.host=1;ne("Та эзэн боллоо",2)}G.hs=M.time}
   if(G.ph===1){const c=Math.ceil(-G.t);if(c!==cd&&c>0&&c<4){Zs(String(c),.8);sr(.16,.12,"square",660,660,0)}cd=c}else cd=9;
   if((tk-=s)<0){tk=.25;hud()}G.d&&G.d.tick&&G.d.tick(s)}
  else{if(G.vid&&(M.time-G.vs>4||!on())){G.vd&&G.vd.leave&&G.vd.leave(1);G.vid=0;G.vk="";G.vd=null}G.vd&&G.vd.tick&&G.vd.tick(s,1);if((iv-=s)<0){iv=.6;invite()}}};

 /* ---------- бие: тоглоомын хувцас, гарын байрлал ---------- */
 const TT=[[.30,.34,.42],[.40,.36,.32]];G.TT=TT;
 /* багийн өмсгөл: дугаартай, ханцуйгүй цамц */
 const JG={},SEG=["1110111","0010010","1011101","1011011","0111010","1101011","1101111","1010010","1111111","1111011"],jersey=(g,n)=>{const k=g+"_"+n;if(JG[k])return JG[k];const t=new ft,M5=A(g?"#f0721a":"#1f63d6"),D5=A(g?"#b94d08":"#123f94"),W5=A("#ffffff"),L={t:R.cloth,cap:!1};
  t.rings([[-.085,.186,.150,D5,0,.012],[-.06,.190,.155,W5,0,.012],[-.045,.190,.156,M5,0,.012],[.08,.184,.156,M5,0,.014],[.20,.196,.166,M5,0,.016],[.31,.206,.168,M5,0,.012],[.385,.202,.152,M5,0,.004],[.428,.180,.128,M5,0,-.004],[.460,.134,.104,M5,0,-.010],[.478,.096,.088,W5,0,-.008],[.488,.090,.084,W5,0,-.008]],24,L);
  for(const a of[-1,1])t.push(a*.186,.388,-.004,0,0,a*.42).rings([[-.050,.053,.080,M5],[.035,.046,.074,M5]],14,{...L}).pop();
  const dig=(d,x,y,q,sg,w,h)=>{const s5=SEG[d],b=(dx,dy,a,c)=>t.box(x+dx*sg,y+dy,q,a,c,.008,{c:W5});if(s5[0]==="1")b(0,h-.014,w,.017);if(s5[1]==="1")b(-w/2+.007,h/2,.017,h/2);if(s5[2]==="1")b(w/2-.007,h/2,.017,h/2);if(s5[3]==="1")b(0,h/2-.008,w,.017);if(s5[4]==="1")b(-w/2+.007,0,.017,h/2);if(s5[5]==="1")b(w/2-.007,0,.017,h/2);if(s5[6]==="1")b(0,0,w,.017)},S5=String(n),W0=.075;
  for(let i=0;i<S5.length;i++){const o=(i-(S5.length-1)/2)*(W0+.022);t.push(0,.13,-.1535,-.065,0,0);dig(+S5[i],-o,0,0,-1,W0,.155);t.pop();t.push(0,.155,.187,.01,0,0);dig(+S5[i],o*.8,0,0,1,W0*.8,.115);t.pop()}
  return JG[k]=t.build()};
 G.wear=(rig,g,n)=>{const k=g<0?"":g+"_"+n;if(rig.jk===k)return;rig.jk=k;if(!k){if(rig.j5){rig.j5.visible=!1}return}const q=jersey(g,n);if(!rig.j5){const m=rig.j5=new B.Mesh(q,rig.em);m.matrixAutoUpdate=!1;m.frustumCulled=!1;m.castShadow=m.receiveShadow=!0;m.j5=1;rig.g.add(m);(rig.p.torso||(rig.p.torso=[])).push(m)}rig.j5.geometry=q;rig.j5.visible=!0};
 const numOf=i=>{let h=0;for(const c of String(i))h=h*31+c.charCodeAt(0)|0;return 4+Math.abs(h)%30};G.num=numOf;
 G.bare=(rig,o)=>{for(const k in rig.p)for(const m of rig.p[k]){if(m.j5)continue;if(o){if(m.g5===void 0)m.g5=1;m.visible=!1}else if(m.g5){m.g5=void 0;m.visible=!0}}rig.ng=o?1:0;o||G.wear(rig,-1)};
 const b0=UP.body;UP.body=s=>{const r=b0(s);if(!G.k||!G.d.pose){if(M.rig.ng){G.bare(M.rig,0);M.rig.tint=G.mt5}return r}if(!M.rig.ng)G.mt5=M.rig.tint;G.bare(M.rig,1);M.rig.tint=TT[G.g];G.wear(M.rig,G.d.teams?G.g:-1,numOf(G.me()));return Object.assign(r,G.d.pose({me:1,id:G.me(),ac:G.an[0],at:G.at,g:G.g}))};
 UP.pBody=p=>{const r=p.rig;if(!p.gx||p.gx.i!==G.vid||!G.vd||!G.vd.pose){if(r&&r.ng){G.bare(r,0);r.tint=r.t5}return}if(!r.ng)r.t5=r.tint;G.bare(r,1);r.tint=TT[p.gx.g];G.wear(r,G.vd.teams?p.gx.g:-1,numOf(p.i));return G.vd.pose({id:p.i,ac:p.gx.ac,at:p.gx.at,g:p.gx.g,p})};
 /* бугуйн байрлалыг биеийн координатаар өгнө: x зүүн тийш, y өлмийнөөс дээш, z урагш */
 const P5=[0,0,0],D5=[0,0,0],Q5=[0,0,0],U5=[0,1,0];
 UP.hands=(t,s,e)=>{const B0=t.root,i=1/e,h=s.hd5;for(const f of[1,0]){const v=f?h.l:h.r;if(!v)continue;const d=v[3]||(v[1]>1.55?[0,1,.25]:[0,.1,1]),q=v[4]||[f?.8:-.8,-.6,-.35],l=1/(Math.hypot(d[0],d[1],d[2])||1);for(let k=0;k<3;k++){P5[k]=B0[k]*v[0]+B0[4+k]*v[1]+B0[8+k]*v[2]+B0[12+k];D5[k]=(B0[k]*d[0]+B0[4+k]*d[1]+B0[8+k]*d[2])*l*i;Q5[k]=B0[k]*q[0]+B0[4+k]*q[1]+B0[8+k]*q[2]}Wm(t,f,P5,D5,Q5,U5,e)}};

 const st=document.createElement("style");st.textContent=`#gmh{position:absolute;left:50%;transform:translateX(-50%);top:calc(6px + var(--st));display:flex;gap:10px;align-items:center;padding:5px 12px;border-radius:14px;background:var(--gl);border:1px solid var(--line);width:max-content;-webkit-backdrop-filter:var(--bl);backdrop-filter:var(--bl);box-shadow:var(--sh);pointer-events:none}
#gmh .s{display:flex;align-items:center;gap:8px}#gmh .s b{font-size:26px;line-height:1;font-weight:800;color:var(--c);min-width:30px;text-align:center;font-variant-numeric:tabular-nums}#gmh .s i{font-style:normal;font-size:11px;font-weight:700;color:rgba(255,255,255,.62)}#gmh .s.my i{color:#fff;text-decoration:underline;text-decoration-color:var(--c);text-decoration-thickness:3px;text-underline-offset:4px}
#gmh .c{text-align:center;min-width:54px}#gmh .c b{display:block;font-size:16px;line-height:1.15;font-variant-numeric:tabular-nums}#gmh .c small{display:block;font-size:11px;color:var(--ochre);line-height:1.15}#gmh.one .s{display:none}
#gmx,#gmg{position:absolute;top:calc(58px + var(--st));left:50%;pointer-events:auto;background:var(--gl);border:1px solid var(--line);border-radius:10px;font-size:12px;font-weight:700;padding:6px 12px;height:30px}#gmx{transform:translateX(6px)}#gmg{transform:translateX(-46px);font-size:16px;padding:0 12px}
#gmi{position:absolute;left:50%;transform:translateX(-50%);top:calc(64px + var(--st));display:flex;gap:10px;align-items:center;padding:8px 8px 8px 14px;border-radius:14px;background:var(--gl);border:1px solid rgba(240,176,74,.7);box-shadow:var(--sh);pointer-events:auto;font-size:14px;width:max-content;max-width:94vw;z-index:3}#gmi .go{padding:9px 16px;font-size:14px;min-height:0;width:auto;min-width:0;margin:0}#gmi .no{width:34px;height:34px;color:var(--dust)}
#gmi[hidden],#gmh[hidden],#gmr[hidden]{display:none}
#gmr{position:fixed;inset:0;display:grid;place-items:center;background:rgba(6,8,12,.62);pointer-events:auto;z-index:4}#gmr .bx{background:rgba(16,20,28,.94);border:1px solid var(--line);border-radius:20px;padding:18px 22px;min-width:min(420px,92vw);max-height:92vh;max-height:calc(100dvh - 14px);box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;text-align:center;animation:ov .2s ease-out}#gmr .bx>*{flex:none}#gmr h2{font-size:28px;margin:0 0 4px}#gmr h2.w{color:var(--ochre)}#gmr p{color:var(--dust);margin:4px 0 8px}
#gmr .bx>.tb{flex:0 1 auto;min-height:0;overflow:auto;touch-action:pan-y;overscroll-behavior:contain}#gmr .tb{margin:10px 0;text-align:left}#gmr .tb>div{display:flex;gap:10px;padding:6px 4px;border-bottom:1px solid var(--line);font-size:14px}#gmr .tb span{flex:1;text-align:right;font-variant-numeric:tabular-nums}#gmr .tb span:first-child{flex:2.2;text-align:left;font-weight:700}#gmr .tb .hd span{color:var(--dust);font-size:12px;font-weight:500}#gmr .bt{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:12px}#gmr .bt .go{width:auto}
.g0{color:var(--ochre);margin:4px 0 10px;font-size:14px}.gmc{display:grid;grid-template-columns:repeat(auto-fill,minmax(212px,1fr));gap:10px;padding:4px 0 14px}.gmc button{display:grid;grid-template-columns:52px 1fr;column-gap:12px;text-align:left;padding:13px;border-radius:16px;border:1px solid var(--line);background:linear-gradient(135deg,hsla(var(--h),62%,40%,.42),rgba(255,255,255,.04) 62%);align-items:center}.gmc i,.gmo i{font-style:normal;grid-row:1/3;width:52px;height:52px;display:grid;place-items:center;border-radius:14px;background:hsla(var(--h),70%,52%,.24);border:1px solid hsla(var(--h),80%,66%,.4)}.gmc svg,.gmo svg{width:34px;height:34px}.gmc b{font-size:16px;align-self:end}.gmc small{font-size:12px;color:var(--dust);line-height:1.3;align-self:start}.gmc u{text-decoration:none;color:var(--ochre);font-weight:700}
.gmo{max-width:820px}.gmo .l{display:flex;gap:12px;align-items:center;margin:2px 0 6px;flex-wrap:wrap}.gmo .nm{flex:1;min-width:180px}.gmo h2{margin:0;font-size:21px}.gmo .l p{margin:2px 0 0;color:var(--dust);font-size:13px}.gmo .bk{width:38px;height:44px;font-size:30px;line-height:1;color:var(--dust)}.gmo ul{margin:10px 0 4px;padding:0 0 0 18px;color:var(--dust);font-size:13px;line-height:1.55;columns:2;column-gap:26px}.gmo .bt{display:flex;gap:10px;flex-wrap:wrap}.gmo .bt .go,.gmo .bt .go2{width:auto;margin:0}.gmo .row{padding:7px 0}
body.gm #wpn,body.gmpad #act,body.gm #x,body.gm .bars,body.gm #quest,body.gm #tcrew,body.gm #tbag{display:none!important}
#gpad{position:absolute;right:var(--sr);bottom:var(--sb);width:0;height:0}#gpad[hidden]{display:none}#gpad .ab{display:grid;place-items:center;padding:0;line-height:1.1;text-align:center;font-weight:800;touch-action:none}#gpad #gA{right:22px;bottom:70px;width:98px;height:98px;font-size:15px;border-radius:50%;background:linear-gradient(160deg,rgba(240,150,52,.86),rgba(196,84,20,.74))}#gpad #gB{right:132px;bottom:40px;width:80px;height:80px;font-size:13px;border-radius:50%;background:linear-gradient(160deg,rgba(70,150,235,.82),rgba(28,84,170,.7))}#gpad #gJ{right:112px;bottom:134px;width:76px;height:76px;font-size:13px;border-radius:50%}#gpad .ab.off{opacity:.42}#gpad .ab.dn{transform:scale(.93);filter:brightness(1.25)}
#gms{position:absolute;left:50%;top:50%;margin:-70px 0 0 74px;width:14px;height:140px;border-radius:9px;background:rgba(8,10,14,.62);border:1.5px solid rgba(255,255,255,.5);pointer-events:none;overflow:hidden}#gms[hidden]{display:none}#gms u{position:absolute;left:0;right:0;background:rgba(74,222,128,.85)}#gms s{position:absolute;left:0;right:0;background:rgba(250,204,21,.55)}#gms i{position:absolute;left:-3px;right:-3px;height:4px;background:#fff;box-shadow:0 0 6px #fff}
#gkh{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + var(--sb));display:flex;gap:16px;font-size:13px;font-weight:700;text-shadow:0 1px 3px #000;pointer-events:none;white-space:nowrap}#gkh[hidden]{display:none}#gkh .off{opacity:.42}#gkh kbd{font:700 11px/1 inherit;background:rgba(10,13,18,.72);border:1px solid rgba(255,255,255,.35);border-radius:6px;padding:4px 7px;margin-right:6px}
#gtx{position:absolute;left:50%;top:30%;transform:translateX(-50%);font-size:24px;font-weight:800;text-shadow:0 2px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;white-space:nowrap}
@media (max-height:480px) and (orientation:landscape){#gmh{left:calc(252px + var(--sl));right:calc(300px + var(--sr));margin:0 auto;transform:none;padding:3px 10px;gap:8px}#gmh .s b{font-size:21px;min-width:24px}#gmh .s i{display:none}#gmh .c b{font-size:14px}#gmx,#gmg{top:calc(48px + var(--st));height:27px;padding:4px 10px}#gmi{top:calc(50px + var(--st));padding:5px 5px 5px 12px;font-size:13px}.gmc{grid-template-columns:repeat(3,1fr);gap:8px}.gmc button{padding:9px;grid-template-columns:42px 1fr;column-gap:9px}.gmc i,.gmo i{width:42px;height:42px}.gmc svg,.gmo svg{width:28px;height:28px}.gmc b{font-size:14px}.gmc small{font-size:11px}.gmo ul{font-size:12px;margin:6px 0 2px}.gmo .row{padding:4px 0}#gmr .bx{padding:8px 18px 9px;width:min(620px,94vw)}#gmr h2{font-size:19px;margin:0;line-height:1.15}#gmr p{margin:0;font-size:12px}#gmr .tb{margin:2px 0}#gmr .tb>div{padding:1px 4px;font-size:12px;line-height:1.27}#gmr .tb .hd span{font-size:11px}#gmr .bt{margin-top:5px}#gmr .bt button{padding:8px 22px;margin:0}}
@media (max-width:480px){.gmo ul{columns:1}#gmh{top:calc(126px + var(--st))}#gmx,#gmg{top:calc(178px + var(--st))}#gmi{top:calc(126px + var(--st))}}`;document.head.append(st);
}
