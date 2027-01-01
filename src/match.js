/* ===== 5 vs 5: онлайн багийн тулаан. Өрөөний дугаараар орж, бүгд бэлэн болмогц эхэлнэ. ===== */
{
 const TC=["#4aa8ff","#ff9240"],TN=["Хөх баг","Улбар шар баг"],WN=k=>nn[k]?nn[k].n:k==="car"?"Машин":k==="zone"?"Бүс":k==="fire"?"Гал":"";
 const S=UP.m5={on:0,want:0,host:0,ph:0,g:0,r:0,a:0,k:0,d:0,seed:0,t:0,win:-1,items:[],gone:new Set,last:null,khp:0,hs:0};
 const N=()=>M.net,peers=()=>[...N().P.values()].filter(p=>p.m5&&p.m5.o),mate=p=>p.m5&&p.m5.o&&p.m5.g===S.g,cl=It,esc=s=>String(s).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
 /* [цаг хүлээх, агших, шинэ радиус, секундэд хасах амь] */
 const Z=[[70,35,150,1],[45,30,85,2],[35,25,42,4],[30,20,18,7],[25,20,5,10],[20,15,0,15]],R0=250;let zc=[];
 const zoneAt=t=>{let T=0;for(let i=0;i<Z.length;i++){const[w,s,r,d]=Z[i],a=zc[i],b=zc[i+1],r0=i?Z[i-1][2]:R0;if(t<T+w)return{x:a[0],z:a[1],r:r0,d:i?Z[i-1][3]:1,nx:b[0],nz:b[1],nr:r,left:T+w-t,sh:0};T+=w;if(t<T+s){const k=(t-T)/s;return{x:tt(a[0],b[0],k),z:tt(a[1],b[1],k),r:tt(r0,r,k),d,nx:b[0],nz:b[1],nr:r,left:T+s-t,sh:1}}T+=s}const e=zc[Z.length];return{x:e[0],z:e[1],r:.01,d:18,nx:e[0],nz:e[1],nr:0,left:0,sh:0}};
 S.zone=null;

 /* ---------- network ---------- */
 UP.mOut=()=>S.on?{o:1,g:S.g,r:S.r,a:S.a,k:S.k,d:S.d,h:S.host?[S.ph,S.seed,Math.round(S.t*10),S.win,S.botsOn()?1:0]:0,b:S.host&&S.ph===1?S.bOut():void 0}:void 0;
 UP.mIn=(p,m)=>{if(!m||typeof m!=="object"){p.m5=null;return}const n=(v,a,b)=>te(v,a,b)|0,q=p.m5={o:1,g:n(m.g,0,1),r:n(m.r,0,1),a:n(m.a,0,2),k:n(m.k,0,99),d:n(m.d,0,1e5),h:0};
  if(!Array.isArray(m.h))return;q.h=1;S.hs=M.time;if(!S.on)enter(0);if(S.host){if(p.i<N().me)S.host=0;else return}
  S.hb=n(m.h[4],0,1);const h=[n(m.h[0],0,2),te(m.h[1],0,2e9),te(m.h[2],-200,1e5)/10,n(m.h[3],-1,2)];
  if(h[0]===1&&(S.ph!==1||S.seed!==h[1]))start(h[1],h[2]);else if(h[0]===2&&S.ph===1)over(h[3]);else if(h[0]===0&&S.ph)lobby();
  if(S.ph===1&&Math.abs(S.t-h[2])>.8)S.t=h[2];S.ph===1&&S.bIn(m.b,p)};
 const gotHit=(p,d,w,h)=>{S.last={i:p.i,n:p.name,w,h,t:M.time};if(S.a===1){if(M.time-(S.kt||-9)<1.5)return;S.khp-=d;S.khp<=0&&out()}else{z.car&&!z.car.V.bike&&w!=="car"?M.hurt(d*.6,p):M.hurt(d,p)}};
 UP.mEv=(p,e,n)=>{if(!S.on)return 0;if(/^m[BUQSWG]$/.test(e))return S.bEv(p,e,n);const f=(i,a=-3e4,b=3e4)=>te(n[i],a,b);
  if(e==="mP"){if(S.ph!==1||mate(p)||S.a===2||S.t<0)return 1;gotHit(p,f(0,0,250),String(n[2]||"").slice(0,10),n[1]?1:0);return 1}
  if(e==="mK"){const v=p,k=n[0]===N().me?{n:N().name,g:S.g}:[...N().P.values()].filter(q=>q.i===n[0]).map(q=>({n:q.name,g:q.m5?q.m5.g:0}))[0],kd=n[3]?1:0;S.host&&kd&&S.bk(n[0]);if(n[0]===N().me){kd?S.k++:0;ne(kd?`${v.name} устлаа`:`${v.name} уналаа`,2.5);Et.quest&&kd&&Et.heal()}feed(k,{n:v.name,g:v.m5?v.m5.g:0},n[1],n[2],kd);return 1}
  if(e==="mL"){take(String(n[0]));return 1}
  if(e==="mD"){const l=Array.isArray(n[3])?n[3].slice(0,12):[];bag(p.i,f(0),f(1),f(2),l);return 1}
  if(e==="s"||e==="m"||e==="c"||e==="o"||e==="r"||e==="mR")return 0;return e==="h"||e==="d"||e==="k"?1:0};
 const feed=(k,v,w,h,kd)=>{const e=document.createElement("div");e.innerHTML=(k?`<b style="color:${TC[k.g]}">${esc(k.n)}</b> `:"")+`<i>${esc(WN(w))}${h?" · толгой":""}</i> <b style="color:${TC[v.g]}">${esc(v.n)}</b>${kd?" ✕":" ↓"}`;const f=mt("m5f");f.append(e);while(f.children.length>5)f.firstChild.remove();setTimeout(()=>e.remove(),7e3)};
 const tellK=kd=>{const L=S.last&&M.time-S.last.t<20?S.last:null;N().emit("*","mK",L?L.i:0,L?L.w:"zone",L?L.h:0,kd);const p=L&&N().P.get(L.i);S.host&&kd&&L&&S.bk(L.i);feed(L?{n:L.n,g:p&&p.m5?p.m5.g:1-S.g}:null,{n:N().name,g:S.g},L?L.w:"zone",L?L.h:0,kd)};

 /* ---------- targets for bullets ---------- */
 const foes=()=>S.on&&S.ph===1&&S.t>=0&&S.a===0?[...N().P.values()].filter(p=>p.m5&&p.m5.o&&p.m5.g!==S.g&&p.m5.a<2):[];
 const pseudo=p=>({pvp:p,x:p.x,y:p.y,z:p.z,sc:1,t:p.dead?"crawler":"p",die:0});
 UP.tgts=l=>S.on?[...l,...foes().map(pseudo)]:l;
 UP.pick=(ox,oy,oz,dx,dy,dz,max,pad)=>{let T=M.zom.pick(ox,oy,oz,dx,dy,dz,max,pad);if(!S.on)return T;pad=Math.min(pad,.12);
  for(const p of foes()){const car=p.car&&!p.car.V.bike,low=p.dead,cr=(p.cr||0)*.55,top=low?.5:1.78-cr;
   const test=(cy,r,head)=>{const X=p.x-ox,Y=p.y+cy-oy,Q=p.z-oz,k=X*dx+Y*dy+Q*dz;if(k<0||k>max||T&&k>T.t)return;const a=X-dx*k,b=Y-dy*k,c=Q-dz*k;if(a*a+b*b+c*c<r*r)T={t:Math.max(0,k-.1),head,x:ox+dx*k,y:oy+dy*k,zz:oz+dz*k,z:{pvp:p,die:0,sc:1}}};
   if(car){test(1.05,.34+pad,0);continue}if(low){test(.28,.42+pad,0);continue}for(let y=.3;y<top-.32;y+=.3)test(y,.27+pad*.6,0);test(top-.14,.155+pad*.35,1)}return T};
 UP.hitP=(p,d,head,w)=>{if(!p||S.ph!==1||S.t<0||S.a||p.m5&&(p.m5.g===S.g||p.m5.a===2))return;w=typeof w==="string"?w:"";d*=w==="rifle"?.6:w==="axe"||w==="bat"?.75:.74;w==="rifle"&&head&&(d*=1.3);S.d+=Math.round(d);p.bot?S.hitBot(p,Math.round(d),head,w):N().emit(p.i,"mP",Math.round(d),head?1:0,w);UP.hmk&&UP.hmk(head)};

 /* ---------- items on the ground ---------- */
 const G=()=>M.gm,mats={};const small=(k)=>{if(!mats.g){const f=new ft,bx=(c,w,h,d)=>{const q=new ft;q.box(0,0,0,w,h,d,{c:A(c)});return q};
   let q=bx("#e8e8e4",.34,.2,.24);q.box(0,.2,0,.05,.012,.16,{c:A("#d2322c")});q.box(0,.2,0,.16,.013,.05,{c:A("#d2322c")});mats.medkit=q.build();q=bx("#e9e2d0",.13,.12,.13);q.box(0,.12,0,.08,.01,.08,{c:A("#c9402f")});mats.bandage=q.build();
   q=bx("#56603a",.42,.12,.36);q.box(0,.12,0,.30,.1,.26,{c:A("#4b5433")});mats.armor=q.build();q=bx("#7a6a2e",.24,.15,.16);q.box(0,.15,0,.25,.015,.17,{c:A("#c9a23a")});mats.ammo=q.build();q=bx("#4a5038",.5,.3,.34);q.box(0,.3,0,.5,.03,.34,{c:A("#2f3426")});mats.bag=q.build();mats.g=1}return mats[k]};
 const rg=new B.RingGeometry(.34,.42,20).rotateX(-Math.PI/2),rm=c=>new B.MeshBasicMaterial({color:c,transparent:!0,opacity:.7,depthWrite:!1}),RM={gun:rm("#ffd24a"),med:rm("#6fe08a"),ammo:rm("#d8d8d8")};
 const put=(id,x,q,y,kind,give)=>{if(S.gone.has(id))return;S.items.push({id,x,z:q,y,kind,give,m:null})};
 const mesh=o=>{const g=o.m=new B.Group,k=o.kind;let m;if(nn[k]){m=new B.Mesh(G()[k][0].geometry,M.world.em);m.rotation.set(0,o.x*7%6.28,Math.PI/2,"YXZ");m.position.y=.06}else m=new B.Mesh(small(k),M.world.em);g.add(m);const r=new B.Mesh(rg,nn[k]?RM.gun:k==="ammo"?RM.ammo:RM.med);r.position.y=.03;r.renderOrder=3;g.add(r);g.position.set(o.x,o.y,o.z);In.add(g)};
 const take=id=>{S.gone.add(id);const i=S.items.findIndex(o=>o.id===id);if(i>=0){const o=S.items[i];o.m&&In.remove(o.m);S.items.splice(i,1)}};
 const bag=(own,x,q,y,l)=>{let n=0;for(const e of l){if(!Array.isArray(e))continue;const k=String(e[0]),c=te(e[1],0,400)|0,a=n*1.1,id="b"+own+S.seed%97+n++;if(nn[k]&&!nn[k].melee)put(id,x+Math.cos(a)*.9,q+Math.sin(a)*.9,y,k,[["w:"+k,1]]);else if(Rs[k])put(id,x+Math.cos(a)*.9,q+Math.sin(a)*.9,y,k==="medkit"||k==="bandage"||k==="armor"?k:"ammo",[[k,c]])}};
 const GUN={pistol:["a9",30],smg:["a9",60],shotgun:["shell",14],ak:["a762",60],m4:["a762",60],rifle:["a762",15],lmg:["a762",100]};
 const pickup=o=>{if(nn[o.kind]&&o.kind!=="molotov"){const h=z.w[o.kind],a=GUN[o.kind];if(!h){z.w[o.kind]=1;z.clip[o.kind]=nn[o.kind].mag;if(nn[z.cur].melee||z.cur==="pistol"&&o.kind!=="pistol"){z.cur=o.kind;z.rl=0}}z.inv[a[0]]=(z.inv[a[0]]||0)+(o.id[0]==="b"?a[1]>>1:a[1]);ne(`${nn[o.kind].n}${h?" · сум":""}`,1.6)}
  else for(const[k,n]of o.give){if(k==="armor"){if(z.ar>=100)return;z.ar=100;ne("Хуягт хантааз",1.6)}else{z.inv[k]=(z.inv[k]||0)+n;if(k==="molotov")z.w.molotov=1;ne(`${s0(k)} +${n}`,1.6)}}
  Et.pick();N().emit("*","mL",o.id);take(o.id)};

 /* ---------- match flow ---------- */
 const order=g=>[{i:N().me,g:S.g},...peers().map(p=>({i:p.i,g:p.m5.g}))].filter(p=>p.g===g).map(p=>p.i).sort();
 const clearAll=()=>{for(const o of S.items)o.m&&In.remove(o.m);S.items=[];S.gone.clear()};
 const free=(x,q,r=1)=>{const p={x,z:q};for(let i=0;i<60;i++){const a=i*2.4,d=Math.sqrt(i)*2.2*r;p.x=x+Math.cos(a)*d;p.z=q+Math.sin(a)*d;const y=wt(p.x,p.z);if(vi(p.x,p.z)>y+.05||M.world.inB(p.x,p.z,1.5))continue;const X=p.x,Y=p.z;M.world.resolve(p,.5,y+.3,y+1.6);if(p.x===X&&p.z===Y)return p}return p};
 const alive=()=>{z.dead=0;z.hp=100;z.st=100;z.fd=100;z.tired=0;z.hit=0;z.vx=z.vz=z.vy=0;M.down=0;mt("down").hidden=!0;S.a=0;S.last=null};
 const start=(seed,t)=>{clearAll();S.seed=seed;S.t=t;S.ph=1;S.win=-1;S.k=S.d=0;S.r=0;S.sum=0;S.end=0;S.heal=null;S.rv=null;const R=qt(seed%2147483646+1);for(let i=0;i<5;i++)R();
  const B0=Qi.filter(b=>Math.abs(b.x)<520&&Math.abs(b.z)<330),b=B0[R()*B0.length|0],c=[b.x+(R()-.5)*60,b.z+(R()-.5)*60];zc=[c];S.c0=c;for(let i=0;i<Z.length;i++){const p=zc[i],r=(i?Z[i-1][2]:R0)-Z[i][2],a=R()*6.283,d=Math.sqrt(R())*r*.72;zc.push([p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d])}
  const A0=R()*6.283;if(z.car)c0(1);alive();z.w={axe:1};z.inv={bandage:2};z.clip={};z.cur="axe";z.ar=0;z.rl=0;z.seat=0;M.zom.l=[];M.pools=[];M.drops=[];M.fires=[];M.wp=null;Ct.aim=0;Ct.fire=0;Ct.cr=0;mt("baim").classList.remove("on");mt("bcr").classList.remove("on");
  if(t>40){S.a=2}
  const sp=S.sp=[0,1].map(g=>free(c[0]+Math.cos(A0+g*Math.PI)*165,c[1]+Math.sin(A0+g*Math.PI)*165,2)),me=sp[S.g],i=Math.max(0,order(S.g).indexOf(N().me)),pa=A0+Math.PI/2,q=free(me.x+Math.cos(pa)*(i-2)*5,me.z+Math.sin(pa)*(i-2)*5);
  z.x=q.x;z.z=q.z;M.world.update(z.x,z.z,60,1);z.y=M.world.floor(z.x,z.z);M.yaw=z.yaw=Math.atan2(c[0]-z.x,c[1]-z.z);M.pt=-.05;const hr=R();if(!M.net.P.size||S.host)M.sky.t=10.5+hr*4;
  /* loot: same seed, same places for everyone */
  const T=[["ak",14],["m4",13],["smg",13],["shotgun",10],["rifle",7],["lmg",5],["pistol",7],["armor",12],["medkit",8],["bandage",12],["ammo",10],["molotov",6]],sum=T.reduce((a,b)=>a+b[1],0),roll=()=>{let r=R()*sum;for(const[k,w]of T)if((r-=w)<0)return k;return"ammo"};let n=0;
  const add=(x,q2,y,k=roll(),am=R())=>put("l"+n++,x,q2,y,k,k==="ammo"?[[am<.6?"a762":"a9",40]]:k==="bandage"?[[k,3]]:k==="molotov"?[[k,2]]:[[k,1]]);
  const L=M.world.buildings(c[0],c[1],R0).filter(b=>!b.rem).sort((a,b)=>a.x-b.x||a.z-b.z).slice(0,110),p={x:0,z:0};
  for(const b of L){const m=b.big?4+(R()*3|0):R()<.75?1:0;for(let j=0;j<m;j++){const u=(R()-.5)*b.hx*1.3,v=(R()-.5)*b.hz*1.3,k=roll(),am=R(),w=ie.w(b,u||.1,v||.1);p.x=w[0];p.z=w[1];M.world.resolve(p,.4,b.y+.1,b.y+1.6);if(!M.world.bld(p.x,p.z,b.y+.5)){n++;continue}add(p.x,p.z,M.world.floor(p.x,p.z,b.y+.4),k,am)}}
  for(let j=0;j<34;j++){const a=R()*6.283,d=Math.sqrt(R())*R0*.9,f=free(c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d);add(f.x,f.z,wt(f.x,f.z))}
  for(const s of sp)for(const[j,k]of["pistol","pistol","smg","shotgun","ak","bandage","armor"].entries()){const a=j*.9,f=free(s.x+Math.cos(a)*9,s.z+Math.sin(a)*9);add(f.x,f.z,wt(f.x,f.z),k)}
  S.host&&t<40&&(S.fill(),S.placeBots(sp,pa,c));for(const q of N().P.values()){q.rig&&q.rig.free();q.rig=null}
  mt("lob5").hidden=!0;S.fps=0;wall.visible=!0;Zs(S.a===2?"Үзэгч":"Тулаан эхэллээ",2.6);ne(S.a===2?"Тоглолт явж байна. Дараагийн тоглолтод орно.":"Зэвсэг ол. Цэнхэр бүсээс гадуур гарвал амь хасагдана.",5);Et.quest()};
 const loadout=()=>{const l=[];for(const k in z.w)z.w[k]&&GUN[k]&&l.push([k,1]);for(const k of["a762","a9","shell","medkit","bandage","molotov"])z.inv[k]>0&&l.push([k,z.inv[k]]);return l.slice(0,12)};
 const out=()=>{if(S.a===2)return;S.a=2;tellK(1);const l=loadout(),y=M.world.floor(z.x,z.z,z.y+.5);N().emit("*","mD",+z.x.toFixed(1),+z.z.toFixed(1),+y.toFixed(1),l);bag(N().me,z.x,z.z,y,l);z.w={axe:1};z.inv={};z.cur="axe";M.down=0;mt("down").hidden=!0;Zs("Та хасагдлаа",2.5);ne("Багийнхаа тоглогчийг үзэж байна",4)};
 /* тулаанд бүгд цэргийн хэрэгсэлтэй (хөнгөн хувилбар) */
 UP.crg=(sc,at,look,tint)=>{if(!S.on)return new Cs(sc,at,look,tint);const k=Xv.me;Xv.me=[["torso","rig"],["torso","pack"],["head","cap"],["head","shade"]];try{return new Cs(sc,at,"me",tint)}finally{Xv.me=k}};
 S.down=s=>{M.pq=null;if(S.ph!==1){z.dead&&alive();return}if(!z.dead||S.a===2)return;const up=peers().some(p=>mate(p)&&p.m5.a===0);
  if(S.a===0){S.a=1;S.kt=M.time;S.khp=100;M.down=40;S.rv=null;S.heal=null;if(!up){out();return}tellK(0)}
  M.down-=s;if(!up||M.down<=0){out();return}mt("down").hidden=!1;oa("down",`Та унасан. Найз тань босгож болно · ${Math.ceil(M.down)} сек`)};
 S.revive=l=>{if(S.rv)return;S.rv={p:l,t:4};ne(`${l.name}-г босгож байна`,3)};
 S.can=l=>!S.on||mate(l)&&l.m5.a===1&&S.a===0;S.ghost=()=>S.on&&S.a===2;S.show=l=>!S.on||!l.m5||l.m5.a<2;S.tag=l=>!S.on||S.ph!==1||!!mate(l)&&l.m5.a<2;S.col=l=>S.on&&l.m5?TC[l.m5.g]:Xa[l.col];S.hear=i=>{const p=N().P.get(i);return!S.on||S.ph!==1||!p||!p.m5||mate(p)};
 const over=w=>{if(S.ph!==1)return;S.ph=2;S.win=w;S.end=0;const me=w===S.g;mt("down").hidden=!0;S.rows=[{n:N().name,g:S.g,k:S.k,d:S.d},...peers().map(p=>({n:p.name,g:p.m5.g,k:p.m5.k,d:p.m5.d}))].sort((a,b)=>b.k-a.k||b.d-a.d);Zs(w===2?"Тэнцлээ":me?"ЯЛАЛТ!":"Ялагдлаа",4);Et.quest();setTimeout(()=>{S.ph===2&&(draw(),mt("lob5").hidden=!1)},2600)};
 const lobby=()=>{S.clearBots();S.ph=0;S.r=0;S.k=S.d=0;clearAll();wall.visible=!1;S.zone=null;alive();z.car&&c0(1);z.w={axe:1};z.cur="axe";L6();draw();mt("lob5").hidden=!1};
 const enter=h=>{if(S.on)return;S.on=1;S.want=0;S.host=h;S.ph=0;S.r=0;S.hs=M.time;M.free=1;M.quest=7;M.ch=ar;M.pq=null;M.crew&&M.crew.on&&M.crew.end();mt("tcrew").hidden=!0;M.evt.reset();const q=mt("quest");q.style.display="none";document.body.classList.add("m5");M.nf=0;lobby();S.pick=1;setTimeout(()=>{if(S.pick&&!S.ph){const a=peers().filter(p=>p.m5.g===0).length,b=peers().length-a;S.g=a>b?1:0;draw()}},1800)};
 S.enter=enter;
 const leave=()=>{N().end();location.reload()};
 {const u=M.evt&&M.evt.update;}

 /* ---------- lobby screen ---------- */
 const code=()=>N().tr&&N().tr.code||"";
 const host=document.createElement("div");host.innerHTML='<div id="lob5" hidden></div><div id="m5h" hidden><div class="t0"></div><div class="mz5"><b></b><small></small></div><div class="t1"></div></div><div id="m5f"></div><button id="m5m" class="ab" hidden aria-label="Эмчлэх"><b>+</b><small></small></button><div id="m5p" hidden><i></i><span></span></div>';
 document.body.append(host.children[0]);for(const e of[...host.children])mt("hud").append(e);
 mt("m5h").hidden=!0;
 const draw=()=>{const e=mt("lob5"),P=[{n:N().name+" (та)",g:S.g,r:S.r,me:1,h:S.host},...peers().map(p=>({n:p.name,g:p.m5.g,r:p.m5.r,h:p.m5.h}))];
  if(S.ph===2){e.innerHTML=`<div class="bx"><h2 class="${S.win===S.g?"w":""}">${S.win===2?"Тэнцлээ":S.win===S.g?"Ялалт!":"Ялагдлаа"}</h2><div class="tb"><div class="hd"><span>Тоглогч</span><span>Устгасан</span><span>Хохирол</span></div>${S.rows.map(r=>`<div><span style="color:${TC[r.g]}">${esc(r.n)}</span><span>${r.k}</span><span>${r.d}</span></div>`).join("")}</div><div class="bt">${S.host?'<button class="go" id="m5a">Дахин тоглох</button>':"<p>Өрөөний эзэн дахин эхлүүлнэ…</p>"}<button class="go2" id="m5x">Гарах</button></div></div>`;const a=mt("m5a");a&&(a.onclick=()=>{Et.ui();lobby()});mt("m5x").onclick=leave;return}
  const B5=S.botsOn(),all=(P.length>1||B5)&&P.every(p=>p.r),both=B5||P.some(p=>!p.g)&&P.some(p=>p.g),n0=P.filter(p=>!p.g).length,col=g=>{const l=P.filter(p=>p.g===g);let s="";for(let i=0;i<5;i++){const p=l[i];s+=p?`<div class="pl5"><b>${esc(p.n)}</b><span>${p.h?"эзэн · ":""}${p.r?"бэлэн ✓":"хүлээж байна"}</span></div>`:B5?`<div class="pl5 b5p"><b>${S.bName(g?5-n0+i-l.length:i-l.length)}</b><span>бот</span></div>`:'<div class="pl5 em"><b>Хоосон</b></div>'}return`<div class="tm" style="--c:${TC[g]}"><h3>${TN[g]} · ${l.length}/5</h3>${s}<button class="go2 sw5" data-g="${g}" ${S.g===g||l.length>4?"disabled":""}>${S.g===g?"Та энд байна":"Энэ багт орох"}</button></div>`};
  e.innerHTML=`<div class="bx"><div class="top"><div><small>5 vs 5 · Өрөөний дугаар</small><h2>${code()?Ud(code()):"Ойрын холболт"}</h2></div><button class="go2" id="m5i">Найзаа урих</button><button class="go2" id="m5x">Гарах</button></div><div class="tms">${col(0)}${col(1)}</div>${S.bRow()}<div class="bt"><button class="go${S.r?" rd":""}" id="m5r">${S.r?"Бэлэн ✓":"Бэлэн"}</button>${S.host?`<button class="go2" id="m5s" ${both?"":"disabled"}>Шууд эхлүүлэх</button>`:""}<p id="m5t">${!both?"Хоёр багт хоёуланд нь дор хаяж нэг хүн байх ёстой.":all?"Бүгд бэлэн. Эхэлж байна…":"Бүгд «Бэлэн» дармагц тоглолт эхэлнэ."}</p></div></div>`;
  for(const b of e.querySelectorAll(".sw5"))b.onclick=()=>{Et.ui();S.pick=0;S.g=+b.dataset.g;S.r=0;draw()};S.bBind(draw);mt("m5r").onclick=()=>{Et.init();Et.ui();S.pick=0;S.r=S.r?0:1;draw()};const s=mt("m5s");s&&(s.onclick=()=>{Et.ui();go()});mt("m5x").onclick=leave;
  mt("m5i").onclick=async ev=>{const u=location.href.split(UP.play?/[?#]/:"#")[0]+"#"+code(),t=`Уянга 5 vs 5! «5 vs 5» дээр дараад өрөөний дугаар ${code()} гэж бичээрэй.\n${u}`;try{if(navigator.share){await navigator.share({text:t});return}}catch(x){if(x&&x.name==="AbortError")return}try{await navigator.clipboard.writeText(t);ev.target.textContent="Хуулагдлаа"}catch(x){}}};
 const go=()=>{S.ph||start(1+Math.floor(Math.random()*2e9),-5)};

 /* ---------- zone wall ---------- */
 const wm=new B.ShaderMaterial({transparent:!0,depthWrite:!1,side:B.DoubleSide,uniforms:{t:{value:0},r:{value:1}},vertexShader:"varying vec3 v;varying vec2 u;void main(){v=position;u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;varying vec2 u;uniform float t,r;void main(){float n=max(12.,floor(r*.8)),a=abs(fract(u.x*n)-.5)*2.,l=smoothstep(.93,1.,a),h=1.-u.y,s=smoothstep(.96,1.,abs(fract(u.y*24.-t*.25)-.5)*2.);gl_FragColor=vec4(.18,.50,1.,(.10+.22*l+.20*s)*h*h+.16*smoothstep(.93,1.,h));}"});
 const wall=new B.Mesh(new B.CylinderGeometry(1,1,1,96,1,!0),wm);wall.frustumCulled=!1;wall.renderOrder=20;wall.visible=!1;In.add(wall);
 const ring=(s,X,Y,r,c,w)=>{s.beginPath();s.arc(X,Y,Math.max(1,r),0,7);s.strokeStyle=c;s.lineWidth=w;s.stroke()};
 UP.mMap=(s,i,w)=>{const o=S.zone;if(!S.on||!o)return;const k=Math.abs(i.X(1)-i.X(0));ring(s,i.X(o.x),i.Z(o.z),o.r*k,"#3f8cff",3*w);o.nr>0&&ring(s,i.X(o.nx),i.Z(o.nz),o.nr*k,"#ffffff",2*w)};

 /* ---------- every frame ---------- */
 let ui=0,zt0=0,pc=0,hc=0,key="";
 const spect=()=>{const L=peers().filter(p=>p.m5.a<2),T=L.find(p=>mate(p))||L[0];if(!T)return;z.x=T.x;z.y=T.y;z.z=T.z;z.vx=z.vz=z.vy=0;z.dead=.01;z.hp=1;S.sp=T.name};
 const tick=s=>{const n=N();if(!n)return;if(!S.on){if(n.on&&S.want&&M.state==="play"&&(!M.ng||n.age>5&&![...n.P.values()].some(p=>p.m5&&p.m5.h)))enter(1);return}
  if(!n.on){S.on=0;S.host=0;clearAll();wall.visible=!1;document.body.classList.remove("m5");mt("lob5").hidden=mt("m5h").hidden=mt("m5m").hidden=mt("m5p").hidden=!0;alive();ne("Холболт тасарлаа. Хуудсаа дахин ачаалаад өрөөндөө буцаж ороорой.",9);return}
  M.free=1;M.diff&&(M.diff.n=0);if(M.zom.l.length)M.zom.l=M.zom.l.filter(q=>{if(q.rem)q.sink=9;return 0});M.fd=100;z.fd=Math.max(z.fd,60);
  if(!S.host&&!peers().some(p=>p.m5.h)&&M.time-S.hs>4){const ids=[n.me,...peers().map(p=>p.i)].sort();if(ids[0]===n.me)S.host=1;S.hs=M.time-2}
  for(const[i,a]of n.voice.au){const p=n.tid.get(i);if(p&&!n.voice.deaf)a.muted=!S.hear(p)}
  if((ui-=s)<0){ui=.4;const P=peers();if(S.ph===0){const k=[code(),S.g,S.r,S.host,n.name,S.hb,...P.map(p=>p.i+p.name+p.m5.g+p.m5.r+p.m5.h)].join();if(k!==key){key=k;draw()}if(mt("lob5").hidden)mt("lob5").hidden=!1;
    const all=(P.length||S.botsOn())&&S.r&&P.every(p=>p.m5.r),both=[S.g,...P.map(p=>p.m5.g)];S.cd=S.host&&all&&(S.botsOn()||both.includes(0)&&both.includes(1))?(S.cd||0)+.4:0;S.cd>2.4&&(S.cd=0,go())}
   if(S.ph===1){const c=[0,1].map(g=>(S.g===g?[S.a]:[]).concat(P.filter(p=>p.m5.g===g).map(p=>p.m5.a)));for(const g of[0,1])mt("m5h").children[g*2].innerHTML=c[g].map(a=>`<i class="a${a}" style="--c:${TC[g]}"></i>`).join("");
    const o=S.zone;if(o){const h=mt("m5h").children[1],d=$hy(z.x-o.nx,z.z-o.nz)-o.nr;h.firstChild.textContent=S.t<0?Math.ceil(-S.t):`${Math.floor(o.left/60)}:${String(Math.floor(o.left%60)).padStart(2,"0")}`;S.k&&S.t>=0&&(h.firstChild.innerHTML+=` <em>✕${S.k}</em>`);h.lastChild.textContent=S.t<0?"Бэлдээрэй":(o.sh?"Бүс хумигдаж байна":"Бүс хумигдах хүртэл")+(d>0&&S.a<2?` · ${Math.round(d)} м`:"")}
    if(S.host&&S.t>6){const up=c.map(l=>l.some(a=>a<2));if(!up[0]||!up[1]){if(S.end++>1)over(up[0]?0:up[1]?1:2)}else S.end=0}
    mt("m5m").hidden=S.a!==0||!!z.car||z.hp>=100||!(z.inv.medkit||z.inv.bandage);mt("m5m").lastChild.textContent=(z.inv.medkit||0)+(z.inv.bandage||0)}
   mt("m5h").hidden=S.ph!==1}
  if(S.ph!==1){S.runBots(s);mt("m5m").hidden=mt("m5p").hidden=!0;if(S.ph===0){Ct.mx=Ct.mz=Ct.fire=0;z.hp=100}return}
  S.t+=s;const o=S.zone=zoneAt(Math.max(0,S.t));wall.position.set(o.x,z.y+20,o.z);wall.scale.set(o.r,140,o.r);wm.uniforms.t.value=M.time;wm.uniforms.r.value=o.r;S.runBots(s);if(S.ph!==1)return;
  if(S.a===1&&!z.dead){S.a=0;S.last=null;S.rv=null}if(S.a===2){spect();return}
  if((zt0-=s)<0){zt0=1;if($hy(z.x-o.x,z.z-o.z)>o.r){S.last&&M.time-S.last.t>8&&(S.last=null);S.a===1?((S.khp-=o.d*2)<=0&&out()):M.hurt(o.d,null,1);S.a===0&&M.time-(S.wz||0)>6&&(S.wz=M.time,ne("Бүсээс гадуур байна! Цагаан тойрог руу яв.",3))}}
  for(const q of M.pools||[])if(q.net&&$hy(z.x-q.x,z.z-q.z)<2.8&&!z.car){const p=n.P.get(q.net);if(p&&!mate(p)&&(q.k5=(q.k5||0)-s)<0){q.k5=.35;S.last={i:p.i,n:p.name,w:"fire",h:0,t:M.time};S.a?0:M.hurt(6,q)}}
  if(z.car&&!z.seat&&z.car.speed>6&&(hc-=s)<0)for(const p of foes()){if(p.car)continue;const v=z.car,X=p.x-v.x,Q=p.z-v.z,sn=Math.sin(v.yaw),c=Math.cos(v.yaw);if(Math.abs(X*c-Q*sn)<v.V.hw+.35&&Math.abs(X*sn+Q*c)<v.V.len/2+.4&&Math.abs(p.y-v.y)<1.5){hc=.6;const d=Math.min(150,v.speed*7);S.d+=d|0;p.bot?S.hitBot(p,d|0,0,"car"):n.emit(p.i,"mP",d|0,0,"car");Et.hit(1)}}
  if((pc-=s)<0){pc=.12;for(const q of S.items){const d=$hy(q.x-z.x,q.z-z.z);if(d<65){q.m||mesh(q);q.m.visible=!0}else if(q.m){In.remove(q.m);q.m=null}}if(S.a===0&&!z.car)for(const q of[...S.items])if($hy(q.x-z.x,q.z-z.z)<1.25&&Math.abs(q.y-z.y)<1.3){pickup(q);break}}
  const pg=mt("m5p");if(S.rv){const r=S.rv;r.t-=s;if($hy(r.p.x-z.x,r.p.z-z.z)>2.6||S.a||!r.p.dead||!n.P.has(r.p.i))S.rv=null;else if(r.t<=0){r.p.bot?S.upBot(r.p):n.emit(r.p.i,"r");Et.heal();ne("Босголоо");S.rv=null}else{pg.hidden=!1;pg.firstChild.style.transform=`scaleX(${1-r.t/4})`;pg.lastChild.textContent="Босгож байна"}}
  else if(S.heal){const h=S.heal;h.t-=s;if(S.a||Ct.fire)S.heal=null;else if(h.t<=0){z.inv[h.k]--;z.hp=h.k==="medkit"?100:Math.min(100,z.hp+35);Et.heal();S.heal=null}else{pg.hidden=!1;pg.firstChild.style.transform=`scaleX(${1-h.t/h.m})`;pg.lastChild.textContent=h.k==="medkit"?"Анхны тусламж":"Боолт"}}else pg.hidden=!0};
 const heal=()=>{if(S.heal||S.a||S.ph!==1||z.hp>=100)return;const k=z.inv.bandage>0&&(z.hp>50||!(z.inv.medkit>0))?"bandage":z.inv.medkit>0?"medkit":null;if(k){const t=k==="medkit"?4:2.2;S.heal={k,t,m:t}}};
 mt("m5m").addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();heal()});addEventListener("keydown",e=>{e.code==="KeyH"&&S.on&&!z.car&&!e.repeat&&heal()});
 const t0=UP.tick;UP.tick=s=>{t0(s);try{tick(s)}catch(e){S.er||(S.er=1,console.error(e))}};

 S.bk=i=>{const p=typeof i==="string"&&i[0]==="~"&&N().P.get(i);p&&p.m5.k++};S.api={peers,feed,take,bag,free,order,gotHit,start};

 /* ---------- title button ---------- */
 const b=document.createElement("button");b.className="go2 b5";b.id="b5v5";b.innerHTML="5 vs 5 <small>багаараа</small>";b.onclick=()=>{S.want=1;Et.init();mt("bnet").click()};mt("bnet").after(b);mt("bnet").addEventListener("click",e=>{e.isTrusted&&(S.want=0)});
 S.join=()=>S.want;
 const st=document.createElement("style");st.textContent=`#lob5{position:fixed;inset:0;z-index:6;display:grid;place-items:center;background:radial-gradient(120% 90% at 50% 0,rgba(30,40,56,.72),rgba(7,9,13,.9));padding:calc(8px + var(--st)) calc(12px + var(--sr)) calc(8px + var(--sb)) calc(12px + var(--sl));overflow:auto;touch-action:pan-y}
#lob5 .bx{width:min(860px,100%)}#lob5 .top{display:flex;gap:10px;align-items:center;margin-bottom:10px}#lob5 .top>div{flex:1}#lob5 .top small{color:var(--dust)}#lob5 h2{font-size:30px;line-height:1.05;font-weight:800}#lob5 h2.w{color:var(--ochre)}#lob5 .tms{display:grid;grid-template-columns:1fr 1fr;gap:12px}#lob5 .tm{border:1px solid rgba(255,255,255,.12);border-top:3px solid var(--c);border-radius:14px;background:rgba(255,255,255,.05);padding:9px 11px 11px}#lob5 .tm h3{margin:0 0 6px;color:var(--c);font-size:15px}
#lob5 .pl5{display:flex;justify-content:space-between;gap:8px;padding:6px 9px;border-radius:9px;background:rgba(0,0,0,.28);margin-bottom:4px;min-height:32px;align-items:center}#lob5 .pl5 b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#lob5 .pl5 span{color:var(--dust);font-size:12.5px;white-space:nowrap}#lob5 .em{opacity:.38}#lob5 .em b{font-weight:400}#lob5 .go2{font-size:14px;padding:9px 14px}#lob5 button:disabled{opacity:.4}#lob5 .sw5{width:100%;margin-top:4px}#lob5 .bt{display:flex;gap:10px;align-items:center;margin-top:11px;flex-wrap:wrap}#lob5 .bt .go{min-width:150px}#lob5 .go.rd{background:linear-gradient(180deg,#7fe0a2,#3fae6c)}#lob5 .bt p{color:var(--dust);flex:1;min-width:180px}
#lob5 .tb{margin:12px 0;max-height:52vh;overflow:auto}#lob5 .tb div{display:grid;grid-template-columns:1fr 90px 90px;padding:7px 10px;border-radius:9px;background:rgba(255,255,255,.05);margin-bottom:4px;font-weight:700}#lob5 .tb .hd{background:none;color:var(--dust);font-weight:400}
#m5h{left:50%;transform:translateX(-50%);top:calc(8px + var(--st));display:flex;gap:12px;align-items:center;padding:6px 14px;border-radius:14px;background:var(--gl);border:1px solid var(--line)}#m5h i{display:inline-block;width:11px;height:11px;border-radius:50%;margin:0 2px;background:var(--c)}#m5h i.a1{background:none;box-shadow:inset 0 0 0 3px var(--c)}#m5h i.a2{background:rgba(255,255,255,.16)}.mz5{text-align:center;min-width:120px}.mz5 b{display:block;font-size:21px;line-height:1;font-variant-numeric:tabular-nums}.mz5 small{font-size:11.5px;color:#dfe3e8;white-space:nowrap}
#m5f{left:calc(12px + var(--sl));top:calc(150px + var(--st));font-size:13px;text-shadow:0 1px 3px #000;display:grid;gap:3px;justify-items:start}#m5f div{background:rgba(8,10,14,.5);border-radius:7px;padding:3px 9px}#m5f i{font-style:normal;color:#cfd4da}
#hud>#m5m{right:calc(190px + var(--sr));bottom:calc(16px + var(--sb));width:56px;height:56px;padding:0;position:absolute;color:#8ff0ac}#m5m b{font-size:27px;line-height:1}#m5m small{position:absolute;right:7px;top:5px;font-size:12px;color:#fff}#m5p{left:50%;transform:translateX(-50%);bottom:calc(150px + var(--sb));width:190px;height:24px;border-radius:8px;background:rgba(0,0,0,.55);overflow:hidden;text-align:center;font-size:13px;line-height:24px}#m5p i{position:absolute;inset:0;background:rgba(80,190,120,.75);transform-origin:left}#m5p span{position:relative}
body.m5.car:not(.pc) #m5h{top:calc(6px + var(--st))}#m5h{width:max-content}#m5h .t0,#m5h .t1{white-space:nowrap}#m5h em{font-style:normal;font-size:14px;color:var(--ochre);margin-left:5px}body.m5 #loc{display:none}@media (max-width:1240px){body.m5 #clock{display:none}}@media (min-width:940px) and (max-width:1240px) and (orientation:landscape){body.m5 #m5h{left:calc(252px + var(--sl));right:calc(384px + var(--sr));margin:0 auto;transform:none!important;padding:4px 10px;gap:8px}body.m5 #m5h i{width:9px;height:9px;margin:0 1.5px}body.m5 #m5h .mz5{min-width:0}body.m5 #m5h .mz5 b{font-size:19px}body.m5 #m5h .mz5 small{font-size:11px}}.b5 small{font-weight:400;font-size:12px;opacity:.75}@media (max-height:480px){#lob5 h2{font-size:23px}#lob5 .pl5{min-height:24px;padding:2px 9px;margin-bottom:2px}#lob5 .go{padding:9px 18px;font-size:16px}#lob5 .bt{margin-top:7px}#lob5 .sw5{padding:6px}#lob5 .tm{padding:6px 9px 8px}#lob5 .top{margin-bottom:6px}}@media (orientation:portrait){#lob5 .tms{grid-template-columns:1fr}}`;document.head.append(st);
}
