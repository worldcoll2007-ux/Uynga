/* ===== 5 vs 5 bots. The owner of the room thinks for them; everybody else only sees them, like any other player. ===== */
{
 const S=UP.m5,N=()=>M.net,R=Math.random,NAMES=["Болд","Дорж","Ганаа","Тулга","Эрдэнэ","Сүхээ","Отгоо","Мөнхөө","Зоригоо","Баяраа"],LV=[{n:"Амархан",aim:1.15,re:.95,dmg:.52},{n:"Дунд",aim:.88,re:.6,dmg:.62},{n:"Хэцүү",aim:.7,re:.34,dmg:.74}];
 const cfg=()=>zt.b5||(zt.b5={on:1,lv:1}),lv=()=>LV[It(cfg().lv,0,2)],A5=S.api,peers=A5.peers,gOf=p=>p.me?S.g:p.m5.g,aOf=p=>p.me?S.a:p.m5.a;
 const bots=()=>[...N().P.values()].filter(p=>p.bot),d2=(a,b)=>$hy(a.x-b.x,a.z-b.z),me5=()=>({me:1,i:N().me,x:z.x,y:z.y,z:z.z,vx:z.vx,vz:z.vz,cr:z.cr,dead:z.dead,car:z.car,name:N().name});
 S.botsOn=()=>S.host?!!cfg().on:!!S.hb;

 /* a bot is stored like a remote player, so tags, bodies, map marks and scores all work */
 const mk=(id,g)=>{const n=N();let p=n.P.get(id);if(p)return p;const k=+id.slice(1);p={i:id,bot:1,seq:0,zs:new Map,x:z.x,y:-99,z:z.z,vx:0,vz:0,yaw:0,ph:R()*6,mv:0,cr:0,ry:0,new:0,C:new Cd,K:new Rl,t:null,pt:0,name:"Бот "+NAMES[k%10],col:k%5,t0:0,w:"axe",fl:0,hp:100,ar:0,vid:-1,seat:0,dead:0,car:null,at:performance.now(),q:[0,0,0,0],m5:{o:1,g,r:1,a:0,k:0,d:0,h:0}};n.P.set(id,p);p.tag=document.createElement("div");p.tag.className="tag";p.tag.innerHTML="<b></b><i><u></u></i>";n.el.append(p.tag);return p};
 const clear=()=>{for(const b of bots())N().drop(b.i);NV.on=0};S.clearBots=clear;
 S.fill=()=>{clear();if(!cfg().on)return;const P=peers();let k=0;for(const g of[0,1]){let n=(S.g===g&&S.a!==2?1:0)+P.filter(p=>p.m5.g===g).length;for(;n<5&&k<10;n++)mk("~"+k++,g)}};

 /* ---------- sharing ---------- */
 const r1=v=>Math.round(v*20)/20;
 S.bOut=()=>bots().map(b=>[+b.i.slice(1),b.m5.g,b.m5.a,b.m5.k,b.m5.d,r1(b.x),r1(b.y),r1(b.z),r1(b.yaw),r1(b.pt),r1(b.mv),r1(b.cr),zo.indexOf(b.w),b.fl,Math.round(Math.max(0,b.hp)),r1(b.vx),r1(b.vz)]);
 S.bIn=(l,h)=>{if(S.host||!Array.isArray(l))return;const now=performance.now(),a=now/1e3,T=h&&h.C.ls||a,seen=new Set;for(const e of l.slice(0,10)){if(!Array.isArray(e))continue;const v=(i,a,b)=>te(e[i],a,b),id="~"+(v(0,0,9)|0),b=mk(id,v(1,0,1)|0);seen.add(id);b.at=now;b.has=null;b.m5.g=v(1,0,1)|0;b.m5.a=v(2,0,2)|0;b.m5.k=v(3,0,99)|0;b.m5.d=v(4,0,1e5)|0;b.w=zo[v(12,0,zo.length-1)|0]||"axe";b.fl=v(13,0,1023)|0;b.hp=v(14,0,100);b.dead=b.fl&1;if(b.y<-90){b.x=v(5,-3e4,3e4);b.y=v(6,-100,5e3);b.z=v(7,-3e4,3e4)}b.C.add(T,a);b.K.add({t:T,x:v(5,-3e4,3e4),y:v(6,-100,5e3),z:v(7,-3e4,3e4),yaw:v(8,-1e3,1e3),vx:v(15,-20,20),vz:v(16,-20,20),wr:0,e:[v(9,-2,2),v(10,0,2),v(11,0,1)]},b.t)}
  for(const b of bots())seen.has(b.i)||N().drop(b.i)};

 /* ---------- damage ---------- */
 const hostId=()=>{const h=peers().find(p=>p.m5.h);return h&&h.i};
 const say=(b,L,w,h,kd)=>{const k=L&&(L.i===N().me?{n:N().name,g:S.g}:N().P.has(L.i)?{n:L.n,g:gOf(N().P.get(L.i))}:null);A5.feed(k,{n:b.name,g:b.m5.g},w,h,kd);N().emit("*","mW",b.i,L?L.i:0,w,h?1:0,kd?1:0)};
 const credit=(i,b)=>{if(i===N().me){S.k++;ne(`${b.name} устлаа`,2.5);Et.heal()}else{const p=N().P.get(i);p&&p.bot&&p.m5.k++}};
 const kill=(b,L)=>{b.m5.a=2;b.dead=1;b.fl=1;b.hp=0;const w=L?L.w:"zone";say(b,L,w,L&&L.h,1);L&&credit(L.i,b);const l=[];for(const k of b.has||[])l.push([k,1]);for(const[k,n]of[["a762",60],["a9",40],["medkit",b.med>0?1:0],["bandage",2]])n&&l.push([k,n]);const y=M.world.floor(b.x,b.z,b.y+.5);A5.bag(b.i,b.x,b.z,y,l);N().emit("*","mG",b.i,+b.x.toFixed(1),+b.z.toFixed(1),+y.toFixed(1),l)};
 const hurt=(b,d,L)=>{if(S.ph!==1||S.t<0||b.m5.a===2)return;if(b.ar>0&&L&&L.w!=="zone"){const n=Math.min(b.ar,d*.6);b.ar-=n;d-=n}b.hp-=d;b.hitT=M.time;if(L&&L.i!==0){b.alert=2.5;const p=L.i===N().me?z:N().P.get(L.i);p&&(b.from=Math.atan2(p.x-b.x,p.z-b.z),b.seen={x:p.x,y:p.y,z:p.z,t:M.time})}
  if(b.hp>0)return;if(b.m5.a===1)return kill(b,L||b.last);b.last=L;const up=[{me:1},...peers()].some(p=>p!==b&&gOf(p)===b.m5.g&&aOf(p)===0);if(!up)return kill(b,L);b.m5.a=1;b.dead=1;b.fl=1;b.hp=100;b.bl=40;b.cr=0;b.goal=b.rt=b.tgt=null;say(b,L,L?L.w:"zone",L&&L.h,0);L&&L.i===N().me&&ne(`${b.name} уналаа`,2.5)};
 S.hitBot=(b,d,h,w)=>{const L={i:N().me,n:N().name,w,h:h?1:0};S.host?hurt(b,d,L):N().emit(hostId()||"*","mB",b.i,d,h?1:0,w)};
 const rise=b=>{b.m5.a=0;b.dead=0;b.fl=0;b.hp=35;b.last=null;b.think=.2};S.upBot=b=>S.host?rise(b):N().emit(hostId()||"*","mU",b.i);
 S.bEv=(p,e,n)=>{const b=N().P.get(String(n[0]));if(e==="mB"){S.host&&b&&b.bot&&gOf(p)!==b.m5.g&&hurt(b,te(n[1],0,250),{i:p.i,n:p.name,w:String(n[3]||"").slice(0,10),h:n[2]?1:0});return 1}
  if(e==="mU"){S.host&&b&&b.bot&&b.m5.a===1&&gOf(p)===b.m5.g&&rise(b);return 1}
  if(S.host)return/^m[QSWG]$/.test(e)?1:0;
  if(e==="mQ"){b&&S.ph===1&&S.t>=0&&S.a!==2&&A5.gotHit(b,te(n[1],0,250),String(n[2]||"").slice(0,10),n[3]?1:0);return 1}
  if(e==="mS"){b&&N().event(b,"s",n.slice(1));return 1}
  if(e==="mW"){if(b){const k=n[1]===N().me?{n:N().name,g:S.g}:N().P.has(n[1])?{n:N().P.get(n[1]).name,g:gOf(N().P.get(n[1]))}:null;A5.feed(k,{n:b.name,g:b.m5.g},String(n[2]||"").slice(0,10),n[3]?1:0,n[4]?1:0);if(n[1]===N().me){n[4]&&(S.k++,Et.heal());ne(`${b.name} ${n[4]?"устлаа":"уналаа"}`,2.5)}}return 1}
  if(e==="mG"){A5.bag(String(n[0]).slice(0,3),te(n[1],-3e4,3e4),te(n[2],-3e4,3e4),te(n[3],-100,5e3),Array.isArray(n[4])?n[4].slice(0,12):[]);return 1}return 0};

 /* ---------- way finder: a grid over the battlefield, filled in only where somebody looks.
    Every cell keeps the free point nearest to its middle, so narrow doors and gates are found too. ---------- */
 const CS=.8,GN=Math.ceil(592/CS),TN=Math.ceil(GN*CS/8)+1,NV={},OX=[1,1,0,-1,-1,-1,0,1],OZ=[0,1,1,1,0,-1,-1,-1],OFF=OX.map((x,i)=>x+OZ[i]*GN);
 const navInit=(x,q)=>{const n=GN*GN;if(!NV.st){for(const k of["st","ek","ef","eh","vb"])NV[k]=new Uint8Array(n);for(const k of["px","pz"])NV[k]=new Int8Array(n);NV.y=new Float32Array(n);NV.g=new Float32Array(n);NV.pr=new Int32Array(n);NV.mk=new Int32Array(n);NV.hi=new Int32Array(1<<17);NV.hf=new Float32Array(1<<17);NV.id=1}
  NV.st.fill(0);NV.ek.fill(0);NV.ef.fill(0);NV.eh.fill(0);NV.vb.fill(0);NV.vl=[];NV.vt=-9;NV.tl=[];NV.ox=Math.floor((x-GN*CS/2)/8)*8;NV.oz=Math.floor((q-GN*CS/2)/8)*8;NV.q=[];NV.j=null;NV.lk=new Map;NV.mid=new Map;NV.bl=M.world.buildings(x,q,GN*CS/2-8).filter(b=>!b.rem&&b.door);NV.on=1};
 const link=b=>{const o=ie.w(b,b.door[0],b.door[1]+1.05),i=ie.w(b,b.door[0],b.door[1]-1),A5=nearCell(o[0],o[1],2),B5=nearCell(i[0],i[1],2);if(A5<0||B5<0||A5===B5)return;const ad=(a,b,m)=>{NV.lk.has(a)||NV.lk.set(a,[]);NV.lk.get(a).push(b);NV.mid.set(a*GN*GN+b,m)};ad(A5,B5,[...o,...i]);ad(B5,A5,[...i,...o])};
 let cur5=null;const fk={cells:{get:()=>cur5}},q5={x:0,z:0},rs5=(x,q,r,a,b)=>{cur5=tile(x,q);q5.x=x;q5.z=q;return M.world.resolve.call(fk,q5,r,a,b)};
 const tile=(x,q)=>{const a=(x-NV.ox)/8|0,b=(q-NV.oz)/8|0,k=a+b*TN,t0=NV.tl[k];if(t0)return t0;const c=M.world.cells.get(ps(Math.floor(x/ae),Math.floor(q/ae))),X=NV.ox+a*8+4,Z5=NV.oz+b*8+4,t={c:[]};if(c)for(const w of c.c){const dx=X-w.x,dz=Z5-w.z,d=w.t?$hy(dx,dz)-w.r:$hy(Math.max(0,Math.abs(dx*w.c-dz*w.s)-w.hx),Math.max(0,Math.abs(dx*w.s+dz*w.c)-w.hz));d<6.6&&t.c.push(w)}if(c&&c.wild)NV.tl[k]=t;return t};
 const cellAt=(x,q)=>{const a=(x-NV.ox)/CS|0,b=(q-NV.oz)/CS|0;return a<2||b<2||a>GN-3||b>GN-3||x<NV.ox||q<NV.oz?-1:a+b*GN};
 const nst=i=>{const s=NV.st[i];if(s)return s;const x=NV.ox+(i%GN+.5)*CS,q=NV.oz+((i/GN|0)+.5)*CS,y=NV.y[i]=M.world.floor(x,q);let ok=1,X=x,Z5=q;if(rs5(x,q,.36,y+.42,y+1.6)){X=q5.x;Z5=q5.z;ok=Math.abs(X-x)<=CS/2&&Math.abs(Z5-q)<=CS/2&&!rs5(X,Z5,.33,y+.42,y+1.6)}NV.px[i]=Math.round((X-x)*100);NV.pz[i]=Math.round((Z5-q)*100);return NV.st[i]=ok?1:2};
 const cx5=i=>NV.ox+(i%GN+.5)*CS+NV.px[i]/100,cz5=i=>NV.oz+((i/GN|0)+.5)*CS+NV.pz[i]/100;
 /* 0 closed, 1 walk, 2 climb over a fence */
 const edge=(i,d)=>{if(d>3){i+=OFF[d];d-=4}const bit=1<<d;if(NV.ek[i]&bit)return NV.ef[i]&bit?1:NV.eh[i]&bit?2:0;NV.ek[i]|=bit;const j=i+OFF[d];if(nst(i)!==1||nst(j)!==1)return 0;const ya=NV.y[i],yb=NV.y[j];if(Math.abs(yb-ya)>.95)return 0;const ax=cx5(i),az=cz5(i),bx=cx5(j),bz=cz5(j),L=$hy(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/.42)-1);let hop=0;for(let k=1;k<=n;k++){const t=k/(n+1),x=ax+(bx-ax)*t,q=az+(bz-az)*t,y=Math.max(ya,yb)-.0;if(rs5(x,q,.32,y+.42,y+1.6)){if(rs5(x,q,.3,y+1.42,y+1.9))return 0;hop=1}}if(hop){NV.eh[i]|=bit;return 2}NV.ef[i]|=bit;return 1};
 const lineOk=(ax,az,bx,bz)=>{const L=$hy(bx-ax,bz-az),n=Math.ceil(L/.45);for(let k=1;k<=n;k++){const t=k/n,x=ax+(bx-ax)*t,q=az+(bz-az)*t,i=cellAt(x,q);if(i<0)return!1;nst(i);if(NV.vb[i])return!1;const y=NV.y[i];if(rs5(x,q,.33,y+.42,y+1.6))return!1}return!0};
 const nearCell=(x,q,r)=>{const c=cellAt(x,q);if(c<0)return-1;if(nst(c)===1&&!NV.vb[c])return c;let e=-1,m=1e9;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const i=c+a+b*GN;if(i<0||i>=GN*GN||nst(i)!==1||NV.vb[i])continue;const d=$hy(cx5(i)-x,cz5(i)-q)+Math.abs(NV.y[i]-NV.y[c])*2;d<m&&(m=d,e=i)}return e};
 const cars=()=>{if(M.time-NV.vt<2.5&&M.time>=NV.vt)return;NV.vt=M.time;for(const i of NV.vl)NV.vb[i]=0;NV.vl.length=0;for(const v of M.vehs){if(v.y===null||v.speed>1)continue;const c=cellAt(v.x,v.z);if(c<0)continue;const sn=Math.sin(v.yaw),cs=Math.cos(v.yaw),w=v.V.hw+.42,l=v.V.len/2+.42,r=Math.ceil(l/CS)+1;for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const i=c+a+b*GN;if(i<0||i>=GN*GN)continue;const X=NV.ox+(i%GN+.5)*CS-v.x,Q=NV.oz+((i/GN|0)+.5)*CS-v.z;if(Math.abs(X*cs-Q*sn)<w&&Math.abs(X*sn+Q*cs)<l){NV.vb[i]=1;NV.vl.push(i)}}}};
 /* open list */
 let hn5=0;const hpush=(i,f)=>{const I=NV.hi,F=NV.hf;if(hn5>131070)return;let k=hn5++;while(k>0){const p=k-1>>1;if(F[p]<=f)break;I[k]=I[p];F[k]=F[p];k=p}I[k]=i;F[k]=f},hpop=()=>{const I=NV.hi,F=NV.hf,r=I[0],i=I[--hn5],f=F[hn5];let k=0;for(;;){let c=k*2+1;if(c>=hn5)break;c+1<hn5&&F[c+1]<F[c]&&c++;if(F[c]>=f)break;I[k]=I[c];F[k]=F[c];k=c}I[k]=i;F[k]=f;return r};
 const hx5=(i,t)=>{const a=Math.abs(i%GN-t%GN),b=Math.abs((i/GN|0)-(t/GN|0));return(a>b?a+b*.414:b+a*.414)*CS*1.7};
 const jobNew=(ax,az,bx,bz)=>{cars();const s=nearCell(ax,az,3),t=nearCell(bx,bz,Math.ceil(2.4/CS));if(s<0||t<0)return null;hn5=0;NV.id+=2;NV.g[s]=0;NV.pr[s]=-1;NV.mk[s]=NV.id;hpush(s,hx5(s,t));return{s,t,n:0,b:s,bh:hx5(s,t)}};
 /* works for at most ms milliseconds; 0 not ready yet, 1 found, 2 only part of the way, 3 no way */
 const jobRun=(J,ms)=>{const t1=performance.now()+ms,o=NV.id,c=o+1,G5=NV.g,mk=NV.mk;for(;;){if(!hn5||J.n>16e3){J.t=J.b;return J.bh<24?2:3}const i=hpop();if(mk[i]===c)continue;mk[i]=c;if(i===J.t)return 1;J.n++;const h=hx5(i,J.t);h<J.bh&&(J.bh=h,J.b=i);const gi=G5[i];for(let d=0;d<8;d++){const j=i+OFF[d];if(mk[j]===c||NV.vb[j])continue;const a=j%GN,b=j/GN|0;if(a<2||b<2||a>GN-3||b>GN-3)continue;const e=edge(i,d);if(!e)continue;let g=gi+(d&1?1.414:1)*CS+(e===2?4.5:0)+(NV.px[j]||NV.pz[j]?.15:0);vi(cx5(j),cz5(j))>NV.y[j]+.6&&(g+=2);if(mk[j]===o&&g>=G5[j]-1e-4)continue;mk[j]=o;G5[j]=g;NV.pr[j]=i;hpush(j,g+hx5(j,J.t))}const lk=NV.lk.get(i);if(lk)for(const j of lk){if(mk[j]===c)continue;const g=gi+2.4;if(mk[j]===o&&g>=G5[j]-1e-4)continue;mk[j]=o;G5[j]=g;NV.pr[j]=i;hpush(j,g+hx5(j,J.t))}if(!(J.n&15)&&performance.now()>t1)return 0}};
 const jobPath=J=>{const p=[];let i=J.t;for(let k=0;i>=0&&k<4e3;k++){const r=NV.pr[i];let h=0,m=null;if(r>=0){const d=OFF.indexOf(i-r),e=d<0?0:edge(r,d);h=e===2?1:0;if(!e)m=NV.mid.get(r*GN*GN+i)}p.push(cx5(i),cz5(i),h);m&&p.push(m[2],m[3],0,m[0],m[1],0);i=r}const n=p.length/3,q=new Float32Array(p.length);for(let k=0;k<n;k++){q[k*3]=p[(n-1-k)*3];q[k*3+1]=p[(n-1-k)*3+1];q[k*3+2]=p[(n-1-k)*3+2]}return q};

 /* one search at a time, a small piece of it every frame */
 const ask=b=>{NV.q.includes(b)||NV.q.push(b)},navTick=()=>{const t1=performance.now()+(ss?1.1:1.6);while(NV.bl.length){if(performance.now()>t1)return;link(NV.bl.pop())}while(performance.now()<t1){if(!NV.j){const b=NV.q.shift();if(!b)return;const r=b.rt;if(!r||r.st||b.m5.a)continue;const J=jobNew(b.x,b.z,r.X,r.Z);if(!J){r.st=3;continue}J.w=b;J.r=r;NV.j=J}const J=NV.j,k=jobRun(J,Math.max(.15,t1-performance.now()));if(!k)return;NV.j=null;S.nst&&(S.nst[k]=(S.nst[k]||0)+1);const r=J.r;if(J.w.rt!==r)continue;r.st=k;if(k<3){const p=r.p=jobPath(J),n=p.length/3;let m=1e9;r.i=0;for(let i=0;i<Math.min(n,24);i++){if(p[i*3+2])break;const d=$hy(p[i*3]-J.w.x,p[i*3+1]-J.w.z);d<m&&(m=d,r.i=i)}}}};

 /* ---------- start places ---------- */
 const fresh=b=>Object.assign(b,{K:new Rl,C:new Cd,t:null,has:b.w&&b.w!=="axe"?[b.w]:[],clip:b.w&&nn[b.w]&&nn[b.w].mag||0,rl:0,med:1,ar:b.ar||0,rt:null,seen:null,hd:null,tgt:null,goal:null,think:R()*.3,stk:0,sk:0,hop:0,alert:0,cd:0,hl:0,v:0,lazy:R()*3,cv:0,ut:0,bl:b.bl||30});
 S.placeBots=(sp,pa,c)=>{navInit(c[0],c[1]);for(const b of bots()){const me=sp[b.m5.g],i=Math.max(0,A5.order(b.m5.g).indexOf(b.i)),q=A5.free(me.x+Math.cos(pa)*(i-2)*5,me.z+Math.sin(pa)*(i-2)*5);Object.assign(b,{x:q.x,z:q.z,vx:0,vz:0,hp:100,ar:0,w:"axe",cr:0,mv:0,dead:0,fl:0});fresh(b);b.y=M.world.floor(b.x,b.z);b.yaw=Math.atan2(c[0]-b.x,c[1]-b.z);b.m5.a=0;b.m5.k=b.m5.d=0}};

 /* ---------- senses ---------- */
 const eye=p=>p.y+(p.dead?.35:1.55-(p.cr||0)*.5),clearLine=(ax,ay,az,bx,by,bz)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,l=Math.hypot(dx,dy,dz);if(l<.5)return!0;if(M.world.ray(ax,ay,az,dx/l,dy/l,dz/l,l)<l-.35)return!1;const n=Math.min(7,l/9|0);for(let i=1;i<=n;i++){const t=i/(n+1);if(wt(ax+dx*t,az+dz*t)>ay+dy*t+.05)return!1}return!0};
 const sees=(b,p)=>{const y=eye(b);return clearLine(b.x,y,b.z,p.x,p.y+(p.dead?.3:1.15-(p.cr||0)*.35),p.z)||!p.dead&&clearLine(b.x,y,b.z,p.x,p.y+1.62-(p.cr||0)*.5,p.z)};
 const RANK={ak:6,m4:6.5,lmg:5.5,smg:4,shotgun:3.2,rifle:4.5,pistol:2},best=b=>{let k=null;for(const g of b.has)if(!k||RANK[g]>RANK[k])k=g;return k};
 const inZone=(x,q,o,m=0)=>$hy(x-o.x,q-o.z)<o.r-m;
 const spot=b=>{const o=S.zone;if(S.t>40&&R()<.42){const L=[me5(),...peers()].filter(p=>gOf(p)!==b.m5.g&&aOf(p)===0),p=L[R()*L.length|0];if(p){const x=p.x+(R()-.5)*90,q=p.z+(R()-.5)*90;if($hy(x-o.nx,q-o.nz)<Math.max(o.nr,o.r*.6))return[x,q]}}const r=Math.max(3,(o.nr>0?o.nr:o.r)*.75),L=M.world.buildings(o.nx,o.nz,r).filter(q=>!q.rem);if(L.length&&R()<.6){const q=L[R()*L.length|0],a=R()*6.283,e=Math.max(q.hx,q.hz)+2.5;return[q.x+Math.cos(a)*e,q.z+Math.sin(a)*e]}const a=R()*6.283,d=Math.sqrt(R())*r;return[o.nx+Math.cos(a)*d,o.nz+Math.sin(a)*d]};
 /* a place close by that T cannot see */
 const cover=(b,T)=>{let e=null,m=1e9;const y0=eye(T);for(let i=0;i<14;i++){const a=i*2.4+R(),d=2.5+i*.8,c=cellAt(b.x+Math.cos(a)*d,b.z+Math.sin(a)*d);if(c<0||nst(c)!==1||Math.abs(NV.y[c]-b.y)>2)continue;const x=cx5(c),q=cz5(c);if(d2(T,{x,z:q})<5||clearLine(T.x,y0,T.z,x,NV.y[c]+1.1,q))continue;const w=d+(lineOk(b.x,b.z,x,q)?0:6);w<m&&(m=w,e={k:"cover",x,z:q,run:1})}return e};
 /* shots are heard */
 S.noise=(x,q,r)=>{if(!S.host||S.ph!==1||S.t<0)return;let w=null,m=4;for(const p of[me5(),...peers()]){const d=$hy(p.x-x,p.z-q);d<m&&(m=d,w=p)}if(!w)return;for(const b of bots()){if(b.m5.a||b.m5.g===gOf(w)||b.tgt||!b.has)continue;const d=$hy(b.x-x,b.z-q);if(d>r*2.6||b.hd&&M.time-b.hd.t<3)continue;b.hd={x:x+(R()-.5)*d*.3,z:q+(R()-.5)*d*.3,t:M.time,go:R()<.65};b.from=Math.atan2(x-b.x,q-b.z);b.alert=Math.max(b.alert,1.6)}};

 const think=b=>{const L=lv(),all=[me5(),...peers()].filter(p=>p.i!==b.i&&aOf(p)!==2),o=S.zone,gun=best(b);b.w=gun||"axe";
  /* whom do I see */
  let T=null,sc=1e9;const see=gun==="rifle"?230:gun?165:60;for(const p of all){if(gOf(p)===b.m5.g)continue;const d=d2(b,p);if(d>see)continue;const old=b.tgt&&b.tgt.i===p.i,an=Math.abs(Ze(b.yaw,Math.atan2(p.x-b.x,p.z-b.z)));if(d>11&&an>(b.alert>0?2.6:1.15))continue;if(!old&&d>28&&p.cr>.5&&$hy(p.vx||0,p.vz||0)<.5&&R()<.85)continue;if(!sees(b,p))continue;const s=d*(p.dead?2.6:1)*(old?.7:1);s<sc&&(sc=s,T=p)}
  if(T){if(!b.tgt||b.tgt.i!==T.i){b.tgt={i:T.i,t0:M.time,aim:1};b.re=L.re*(.7+R()*.7)*(b.alert>0?.7:1)}b.seen={x:T.x,y:T.y,z:T.z,t:M.time}}else if(b.tgt&&M.time-b.seen.t>1.1)b.tgt=null;
  /* what do I want */
  const near=(f,r)=>{let e=null,m=r;for(const q of S.items){if(!f(q)||b.no&&b.no[q.id]>M.time)continue;const d=d2(b,q)+Math.abs(q.y-b.y)*6;d<m&&(m=d,e=q)}return e};
  const dn=$hy(b.x-o.nx,b.z-o.nz),out=!inZone(b.x,b.z,o),late=o.nr>=0&&dn>o.nr-2&&(o.sh||o.left<10+Math.max(0,dn-o.nr)/4.5);
  let G=null;if(out||late&&!(T&&d2(b,T)<30)){if(!b.goal||b.goal.k!=="zone"||$hy(b.goal.x-o.nx,b.goal.z-o.nz)>o.nr*.9+1){const a=Math.atan2(b.z-o.nz,b.x-o.nx)+(R()-.5)*1.4,r=Math.max(0,o.nr*(.25+R()*.5));G={k:"zone",x:o.nx+Math.cos(a)*r,z:o.nz+Math.sin(a)*r,run:1}}else G=b.goal}
  else if(T&&gun){if(b.goal&&b.goal.k==="cover")return;if((b.hp<42||b.rl>.5&&R()<.25)&&M.time>b.cv&&d2(b,T)>5){b.cv=M.time+6;b.goal=cover(b,T);b.rt=null;return}b.goal=null;return}
  else{const q=!gun?near(q=>nn[q.kind]&&!nn[q.kind].melee&&!nn[q.kind].thr,260):b.hp<70&&b.med<1&&near(q=>q.kind==="medkit"||q.kind==="bandage",60)||b.ar<40&&near(q=>q.kind==="armor",45)||RANK[gun]<5&&near(q=>RANK[q.kind]>RANK[gun]+.9,55);
   if(b.hp<62&&b.med>0&&!T&&M.time-(b.hitT||-9)>1.6&&!(b.goal&&b.goal.k==="cover")){b.hl||(b.hl=3.6);b.goal=null;return}
   if(b.goal&&b.goal.k==="cover")return;
   const w=gun&&all.filter(p=>gOf(p)===b.m5.g&&aOf(p)===1&&d2(b,p)<55).sort((a,c)=>d2(b,a)-d2(b,c))[0];
   if(w&&!(b.seen&&M.time-b.seen.t<3))G={k:"up",i:w.i,x:w.x,z:w.z,run:1};else if(q)G={k:"item",id:q.id,x:q.x,z:q.z,y:q.y,run:!gun||d2(b,q)>12};
   else if(gun&&b.seen&&M.time-b.seen.t<9&&M.time-b.seen.t>.5&&b.hp>45)G={k:"hunt",x:b.seen.x,z:b.seen.z,run:d2(b,b.seen)>30};
   else if(gun&&b.hd&&b.hd.go&&M.time-b.hd.t<9&&b.hp>55&&inZone(b.hd.x,b.hd.z,o,3))G={k:"hunt",x:b.hd.x,z:b.hd.z,run:d2(b,b.hd)>40};
   else{const h=all.find(p=>!p.bot&&gOf(p)===b.m5.g&&aOf(p)===0),far=h&&d2(b,h)>26&&inZone(h.x,h.z,o,4);if(far)G=b.goal&&b.goal.k==="mate"&&$hy(b.goal.x-h.x,b.goal.z-h.z)<13?b.goal:{k:"mate",x:h.x+(R()-.5)*17,z:h.z+(R()-.5)*17,run:d2(b,h)>42};else if(b.goal&&b.goal.k==="walk")G=b.goal;else if((b.lazy-=.17)<0){const q=h&&inZone(h.x,h.z,o)?[h.x+(R()-.5)*30,h.z+(R()-.5)*30]:spot(b);G={k:"walk",x:q[0],z:q[1],run:!h&&R()<.45};b.lazy=.8+R()*(h?5:3)}}}
  if(G&&(!b.goal||b.goal.k!==G.k||b.goal.id!==G.id||$hy(b.goal.x-G.x,b.goal.z-G.z)>3))b.goal=G,b.gt=0;else if(!G&&b.goal&&b.goal.k!=="walk")b.goal=null};

 /* ---------- legs ---------- */
 const ui5={x:0,z:0},go=(b,X,Z5,sp,s)=>{if(b.hop>0)return step(b,0,0,sp,s);const d=$hy(X-b.x,Z5-b.z);let r=b.rt,tx=X,tz=Z5;if(r&&$hy(r.X-X,r.Z-Z5)>Math.max(1.2,d*.15))r=null;if(!r){r=b.rt={X,Z:Z5,st:0,p:null,i:0,la:0};if(d<26&&lineOk(b.x,b.z,X,Z5))r.st=4;else ask(b)}
  if(r.st===3)return-1;if(r.st===4){if((r.la-=s)<0){r.la=.5;if(d>1&&!lineOk(b.x,b.z,X,Z5)){r.st=0;ask(b)}}}
  else if(r.p){const p=r.p,n=p.length/3,D=i=>$hy(p[i*3]-b.x,p[i*3+1]-b.z);while(r.i<n-1&&D(r.i)<.5&&!p[r.i*3+5])r.i++;if((r.la-=s)<0){r.la=.2;let e=r.i;while(e<n-1&&!p[e*3+5])e++;for(const k of[16,10,6,3,1])if(r.i+k<=e&&lineOk(b.x,b.z,p[(r.i+k)*3],p[(r.i+k)*3+1])){r.i+=k;break}}
   if(r.i<n-1&&p[r.i*3+5]&&D(r.i)<.55){r.i++;b.hop=.55;b.hx=(p[r.i*3]-b.x)/.55;b.hz=(p[r.i*3+1]-b.z)/.55;b.yaw=Math.atan2(b.hx,b.hz);return step(b,0,0,sp,s)}
   tx=p[r.i*3];tz=p[r.i*3+1];if(r.i>=n-1&&D(r.i)<.6){if(r.st===2)b.rt=null;tx=X;tz=Z5}}
  step(b,tx-b.x,tz-b.z,sp,s);return d};
 const step=(b,dx,dz,sp,s)=>{const W=M.world,l=$hy(dx,dz);if(vi(b.x,b.z)>b.y+.15)sp*=.6;b.v=ce(b.v||0,l<.12?0:Math.min(sp,Math.max(1,l*6)),9,s);let a=Math.atan2(dx,dz);if(b.sk>0){b.sk-=s;a+=b.sd}let vx=Math.sin(a)*b.v,vz=Math.cos(a)*b.v;for(const p of peers())if(p!==b&&!p.dead){const X=b.x-p.x,Q=b.z-p.z,d=$hy(X,Q);d<.8&&d>.01&&(vx+=X/d*(.8-d)*4,vz+=Q/d*(.8-d)*4)}{const X=b.x-z.x,Q=b.z-z.z,d=$hy(X,Q);S.a===0&&!z.car&&d<.8&&d>.01&&(vx+=X/d*(.8-d)*5,vz+=Q/d*(.8-d)*5)}
  const x0=b.x,z0=b.z;if(b.hop>0){b.hop-=s;b.x+=b.hx*s;b.z+=b.hz*s;const f=W.floor(b.x,b.z,b.y+.3);b.y=Math.max(f,f+Math.sin(It(b.hop/.55,0,1)*Math.PI)*1.15);if(b.hop<=0){b.y=f;b.hop=0;b.stk=0}}
  else{ui5.x=b.x+vx*s;ui5.z=b.z+vz*s;W.resolve(ui5,.31,b.y+.42,b.y+(b.cr>.5?1.1:1.6),ui5);for(const v of M.near)Math.abs(v.y-b.y)<1.6&&v.push(ui5,.32);b.x=ui5.x;b.z=ui5.z;const f=W.floor(b.x,b.z,b.y);b.y=ce(b.y,f,b.y-f>.6?8:18,s)}
  const K=$hy(b.x-x0,b.z-z0)/Math.max(s,.001);b.vx=(b.x-x0)/Math.max(s,.001);b.vz=(b.z-z0)/Math.max(s,.001);b.ph+=K*s*(K>3.8?2.35:3.1);b.mv=ce(b.mv,K<.25?0:K>3.8?1.2+Yt((K-3.8)/3)*.8:It(K/2.6,.3,1),9,s);
  if(b.v>.9&&K<b.v*.35&&b.hop<=0)b.stk+=s;else b.stk=Math.max(0,b.stk-s*2);
  if(S.nst&&b.v>.9){S.nst.mv=(S.nst.mv||0)+s;K<b.v*.35&&(S.nst.sk=(S.nst.sk||0)+s)}
  if(b.stk>.4){b.stk=0;b.sd=(R()<.5?1:-1)*(1.1+R()*.8);b.sk=.35+R()*.5;if(b.rt){const i=cellAt(b.x+Math.sin(Math.atan2(dx,dz))*.8,b.z+Math.cos(Math.atan2(dx,dz))*.8);i>=0&&!NV.vb[i]&&(NV.vb[i]=1,NV.vl.push(i));if(b.rt.st!==0)b.rt=null}}
  return l};

 /* ---------- guns ---------- */
 const fire=(b,T,s)=>{const W=nn[b.w],L=lv();if(b.rl>0){b.rl-=s;b.fl|=8;if(b.rl<=0)b.clip=W.mag;return}if(b.clip<=0){b.rl=W.rl*1.15;return}b.cd-=s;const d=d2(b,T),ty=T.y+(T.dead?.3:1.12-(T.cr||0)*.35),yw=Math.atan2(T.x-b.x,T.z-b.z);b.fl|=4;b.pt=ce(b.pt,Math.atan2(ty-eye(b),d),10,s);const off=Math.abs(Ze(b.yaw,yw));b.tgt.aim=Math.max(0,b.tgt.aim-s/1.25);if(M.time-b.tgt.t0<b.re||off>.16||b.cd>0)return;
  if(b.bur===void 0||b.bur<=0){if((b.pau=(b.pau||0)-s)>0)return;if(!sees(b,T)){b.pau=.12;return}b.bur=W.auto?d<14?9+R()*8:3+(R()*4|0):W.one?2+(R()*3|0):1;b.pau=W.auto?.28+R()*.4:.15+R()*.3}
  b.bur--;b.clip--;b.cd=W.rate*(W.auto?1.12:1.45);const mv=$hy(T.vx||0,T.vz||0),e=(W.sp*1.2+.011+.052*b.tgt.aim+mv*.0030+$hy(b.vx,b.vz)*.0035+(b.cr>.5?-.004:0))*L.aim;let hit=0,head=0,n=W.pel||1;for(let i=0;i<n;i++){const u=Math.sqrt(-2*Math.log(R()+1e-6))*e*d*.62,a=R()*6.283,mx=Math.cos(a)*u,my=Math.sin(a)*u;if(!T.dead&&Math.abs(mx)<(T.car?.40:.26)&&my>-.95&&my<.42){hit++;my>.30&&Math.abs(mx)<.13&&(head=1)}else if(T.dead&&u<.4)hit++}
  const x=b.x+Math.sin(b.yaw)*.75-Math.cos(b.yaw)*.12,y=eye(b)-.12,q=b.z+Math.cos(b.yaw)*.75+Math.sin(b.yaw)*.12,ex=T.x+(R()-.5)*e*d*(hit?.3:2),ey=ty+(R()-.5)*e*d*(hit?.2:1.4),ez=T.z+(R()-.5)*e*d*(hit?.3:2),A6=[zo.indexOf(b.w),+x.toFixed(1),+y.toFixed(1),+q.toFixed(1),+ex.toFixed(1),+ey.toFixed(1),+ez.toFixed(1)];N().event(b,"s",A6);(b.ns=(b.ns||0)+1)&1&&N().emit("*","mS",b.i,...A6);b.fl|=16;
  if(!hit||!sees(b,T))return;const f=1-.45*Yt((d-W.r*.25)/(W.r*.75)),dm=W.dmg*(head?1.9:1)*f*(W.pel?hit:1)*(b.w==="rifle"?.6:.74)*(T.bot?.80:L.dmg);b.m5.d+=Math.round(dm);if(T.bot)hurt(T,dm,{i:b.i,n:b.name,w:b.w,h:head});else T.me?A5.gotHit(b,Math.round(dm),b.w,head):N().emit(T.i,"mQ",b.i,Math.round(dm),b.w,head)};
 const chop=(b,T,s)=>{const d=d2(b,T);b.cd-=s;if(d<1.9&&Math.abs(T.y-b.y)<1.4){b.fl|=2;if(b.cd<=0){b.cd=.95;const dm=nn.axe.dmg*.6*(T.bot?.8:lv().dmg);b.m5.d+=Math.round(dm);T.bot?hurt(T,dm,{i:b.i,n:b.name,w:"axe",h:0}):T.me?A5.gotHit(b,Math.round(dm),"axe",0):N().emit(T.i,"mQ",b.i,Math.round(dm),"axe",0)}}};
 const grab=(b,gu)=>{const q=S.items.find(e=>e.id===gu.id);if(!q)return;if(Math.abs(q.y-b.y)>1.6){(b.no||(b.no={}))[q.id]=M.time+45;return}const k=q.kind;if(nn[k]&&!nn[k].melee&&!nn[k].thr){b.has.includes(k)||b.has.push(k);b.w=best(b);b.clip=nn[b.w].mag;b.rl=0}else if(k==="armor")b.ar=100;else if(k==="medkit"||k==="bandage")b.med++;A5.take(q.id);N().emit("*","mL",q.id)};
 const giveUp=b=>{const g=b.goal;g&&g.id&&((b.no||(b.no={}))[g.id]=M.time+60);b.goal=b.rt=null;b.lazy=Math.min(b.lazy,.4)};

 const life=(b,s)=>{const o=S.zone;b.fl=b.dead?1:0;if(b.m5.a===2){b.mv=0;b.vx=b.vz=0;return}
  if(!inZone(b.x,b.z,o)&&(b.zt=(b.zt||0)-s)<0){b.zt=1;hurt(b,o.d*(b.m5.a?2:1),{i:0,w:"zone"});if(b.m5.a===2)return}
  if(b.m5.a===1){b.mv=0;b.vx=b.vz=0;const f=M.world.floor(b.x,b.z,b.y+.3);b.y=ce(b.y,f,10,s);b.hop=0;b.bl-=s;if(b.bl<=0)kill(b,b.last);return}
  if(S.t<0){step(b,0,0,0,s);return}
  b.alert=Math.max(0,b.alert-s);if((b.think-=s)<0){b.think=.13+R()*.09;think(b)}
  const T=b.tgt&&(b.tgt.i===N().me?S.a!==2&&me5():N().P.get(b.tgt.i)),gun=b.w!=="axe"&&nn[b.w];let face=null;
  if(T&&(T.me||T.m5&&T.m5.a!==2)&&gun){const d=d2(b,T),yw=Math.atan2(T.x-b.x,T.z-b.z),gu=b.goal;b.hl=0;face=yw;fire(b,T,s);if((b.jt=(b.jt||0)-s)<0){b.jt=.6+R()*1.3;b.js=R()<.5?-1:1;b.cw=R()<(d>28?.45:.12)}
   if(gu&&(gu.k==="zone"||gu.k==="cover")){const e=go(b,gu.x,gu.z,5.2,s);b.cr=ce(b.cr,0,7,s);if(gu.k==="cover"&&(e<1||(b.gt=(b.gt||0)+s)>7))b.goal=null}
   else{const pref=b.w==="shotgun"?9:b.w==="rifle"?70:b.w==="smg"?16:30,f=d>pref*1.35?1:d<pref*.45?-.7:0,sn=Math.sin(yw),cs=Math.cos(yw),dx=sn*f+cs*b.js*.8,dz=cs*f-sn*b.js*.8;b.rt=null;step(b,dx*3,dz*3,b.cw&&!f?1.1:f?3.9:2.7,s);b.cr=ce(b.cr,b.cw&&!f?1:0,7,s)}}
  else{b.pt=ce(b.pt,0,5,s);b.bur=0;const gu=b.goal;b.cr=ce(b.cr,b.hl>0?1:0,7,s);if(gun&&b.rl>0){b.rl-=s;b.fl|=8;b.rl<=0&&(b.clip=gun.mag)}else if(gun&&b.clip<gun.mag*.5&&!T)b.rl=gun.rl;
   if(T&&!gun&&d2(b,T)<14&&(T.me||T.m5&&T.m5.a===0)){face=Math.atan2(T.x-b.x,T.z-b.z);go(b,T.x,T.z,5.4,s);chop(b,T,s)}
   else if(b.hl>0){step(b,0,0,0,s);b.hl-=s;if(b.hl<=0){b.hl=0;b.med--;b.hp=Math.min(100,b.hp+55)}}
   else if(gu){b.gt=(b.gt||0)+s;const d=$hy(gu.x-b.x,gu.z-b.z);if(gu.k==="up"){const p=gu.i===N().me?me5():N().P.get(gu.i);if(!p||aOf(p)!==1)b.goal=null;else{gu.x=p.x;gu.z=p.z;if(d<1.6){step(b,0,0,0,s);face=Math.atan2(p.x-b.x,p.z-b.z);b.cr=ce(b.cr,1,14,s);b.ut+=s;if(b.ut>4){b.ut=0;if(p.me)N().h.revived(b);else p.bot?rise(p):N().emit(p.i,"r");b.goal=null}}else{b.ut=0;go(b,gu.x,gu.z,5.6,s)<0&&giveUp(b)}}}
    else{const arr=gu.k==="item"?.9:gu.k==="walk"||gu.k==="mate"?2.2:1.2;if(d<arr&&!(b.hop>0)){step(b,0,0,0,s);gu.k==="item"&&grab(b,gu);if(gu.k==="hunt")b.seen=b.hd=null;b.goal=b.rt=null}else if(go(b,gu.x,gu.z,gu.run?5.6:3.3,s)<0||b.gt>60)giveUp(b)}}
   else{step(b,0,0,0,s);if((b.lk=(b.lk||0)-s)<0){b.lk=1.4+R()*2.4;b.ly=b.yaw+(R()-.5)*2.6}face=b.ly}
   if(b.alert>1.2&&b.from!==void 0&&!T&&$hy(b.vx,b.vz)<4.2)face=b.from}
  const mvY=$hy(b.vx,b.vz)>.7?Math.atan2(b.vx,b.vz):b.yaw,Y=face??mvY;b.hop>0||(b.yaw+=Ze(b.yaw,Y)*Math.min(1,s*(T?9:7)));
  for(const q of M.pools||[])if($hy(b.x-q.x,b.z-q.z)<2.8&&Math.abs((q.y||b.y)-b.y)<2){const p=q.net?N().P.get(q.net):null,g=q.net?p?gOf(p):-1:S.g;if(g>=0&&g!==b.m5.g&&(b.ft5=(b.ft5||0)-s)<0){b.ft5=.35;hurt(b,6,{i:q.net||N().me,n:p?p.name:N().name,w:"fire",h:0})}}};

 S.runBots=s=>{const B5=bots();if(!B5.length)return;const now=performance.now();if(!S.host){if(S.ph===1)for(const b of B5)b.at=now;return}for(const b of B5)b.at=now;if(S.ph!==1||!S.zone){for(const b of B5){b.vx=b.vz=0;b.mv=ce(b.mv,0,9,s);b.fl&=1}return}if(!NV.on)navInit(S.c0[0],S.c0[1]);if(!S.nz0&&M.zom.noise){S.nz0=M.zom.noise;M.zom.noise=function(x,q,r){S.on&&S.noise(x,q,r);return S.nz0.apply(this,arguments)}}
  try{navTick()}catch(e){S.ne||(S.ne=1,console.error(e))}for(const b of B5){b.has||fresh(b);try{life(b,Math.min(s,.05))}catch(e){S.be||(S.be=1,console.error(e))}}};

 /* ---------- lobby row ---------- */
 S.bRow=()=>{const c=cfg();return S.host?`<div class="bt5"><span>Хоосон байрыг ботоор гүйцээх</span><span class="seg" id="m5b"><button data-v="1" class="${c.on?"on":""}">Тийм</button><button data-v="0" class="${c.on?"":"on"}">Үгүй</button></span>${c.on?`<span class="seg" id="m5l">${LV.map((l,i)=>`<button data-v="${i}" class="${i===c.lv?"on":""}">${l.n}</button>`).join("")}</span>`:""}</div>`:S.hb?'<div class="bt5"><span>Хоосон байрыг ботоор гүйцээнэ.</span></div>':""};
 S.bBind=redo=>{const set=(id,k)=>{const e=mt(id);if(e)for(const b of e.children)b.onclick=()=>{Et.ui();cfg()[k]=+b.dataset.v;pn.set("cfg",zt);redo()}};set("m5b","on");set("m5l","lv")};
 S.bName=k=>"Бот "+NAMES[k%10];
 {const st=document.createElement("style");st.textContent="#lob5 .bt5{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:9px;color:var(--dust);font-size:13.5px}#lob5 .seg button{padding:7px 12px;font-size:13px}#lob5 .pl5.b5p{opacity:.72}#lob5 .pl5.b5p b{font-weight:500}body:has(#lob5:not([hidden])) #hud{visibility:hidden}";document.head.append(st)}
}
