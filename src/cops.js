/* ===== Цагдаа, хулгайч: сумын гудамжаар машинтай хөөцөлдөнө.
   Хулгайч мөнгөний уут түүж, цагдаа машиныг нь шахаж зогсоон баривчилна. Онооны дүнгээр хожино.
   Баривчлах, уут байрлуулах, ботыг эзэн нь шийднэ. 0-р баг цагдаа, 1-р баг хулгайч. ===== */
{
 const G=UP.gm,W=UP.gw,N=()=>M.net,T3=UP.B5,cl=It,rnd=Math.random,TC=G.TC,DS=9;
 const CAR=["sp1","sp2","sp3","sp4","gt","hyb","hyb2","hybw","cross","saloon","suv","sedan","jeep","van","truck","bus","moto"],HOME=[[254,140],[300,62]];

 /* ---------- гудамжны сүлжээ: зам бүрийн цэгүүд, уулзвараар холбоно ---------- */
 let NV=null;const nav=()=>{if(NV)return NV;const P=[],E=[],H=new Map,R5=[],key=(x,q)=>Math.floor(x/12)*4096+Math.floor(q/12);
  for(const r of Zn){if(r.out)continue;const seg=[];let run=[];const inb=p=>p[0]>-640&&p[0]<1060&&p[1]>-660&&p[1]<900;const D=[];for(let i=0;i<r.p.length;i++){if(!i){D.push(r.p[0]);continue}const a=r.p[i-1],b=r.p[i],n=Math.max(1,Math.round($hy(b[0]-a[0],b[1]-a[1])/DS));for(let k=1;k<=n;k++)D.push([tt(a[0],b[0],k/n),tt(a[1],b[1],k/n)])}
   let pr=-1;for(const p of D){if(!inb(p)){pr=-1;continue}const q=P.length;P.push([p[0],p[1],r.w]);E.push([]);R5.push(r);const k=key(p[0],p[1]);(H.get(k)||H.set(k,[]).get(k)).push(q);if(pr>=0){const l=$hy(P[pr][0]-p[0],P[pr][1]-p[1]);E[pr].push([q,l]);E[q].push([pr,l])}pr=q}}
  const near=(x,q,m)=>{let b=-1,d=m;const i=Math.floor(x/12),j=Math.floor(q/12),n=Math.ceil(m/12);for(let a=-n;a<=n;a++)for(let c=-n;c<=n;c++){const l=H.get((i+a)*4096+j+c);if(l)for(const k of l){const e=$hy(P[k][0]-x,P[k][1]-q);if(e<d){d=e;b=k}}}return b};
  P.forEach((p,i)=>{const a=Math.floor(p[0]/12),b=Math.floor(p[1]/12);for(let x=-1;x<2;x++)for(let y=-1;y<2;y++){const l=H.get((a+x)*4096+b+y);if(l)for(const j of l)if(j>i&&R5[j]!==R5[i]){const d=$hy(P[j][0]-p[0],P[j][1]-p[1]);if(d<(E[i].length<2||E[j].length<2?10.5:7)){E[i].push([j,d+1]);E[j].push([i,d+1])}}}});
  /* хамгийн том холбогдсон хэсгийг л ашиглана */
  const C5=new Int32Array(P.length).fill(-1);let best=0,bn=0,c=0;for(let i=0;i<P.length;i++){if(C5[i]>=0)continue;const q=[i];C5[i]=c;for(let h=0;h<q.length;h++)for(const[j]of E[q[h]])if(C5[j]<0){C5[j]=c;q.push(j)}if(q.length>bn){bn=q.length;best=c}c++}
  const ok=i=>C5[i]===best,near2=(x,q)=>{for(const m of[14,40,110,300]){let b=-1,d=m;const i=Math.floor(x/12),j=Math.floor(q/12),n=Math.ceil(m/12);for(let a=-n;a<=n;a++)for(let e=-n;e<=n;e++){const l=H.get((i+a)*4096+j+e);if(l)for(const k of l){if(!ok(k))continue;const f=$hy(P[k][0]-x,P[k][1]-q);if(f<d){d=f;b=k}}}if(b>=0)return b}return-1};
  const L=[];for(let i=0;i<P.length;i++)ok(i)&&L.push(i);return NV={P,E,near:near2,L,g:new Float32Array(P.length),f:new Int32Array(P.length),s:new Int32Array(P.length),v:0}};
 /* A*: bad(x,z) нэмэлт зардал */
 const find=(a,b,bad)=>{const V=nav(),{P,E,g,f,s}=V;if(a<0||b<0)return null;const v=++V.v,hp=[],hc=[],up=(k,c)=>{let i=hp.length;hp.push(k);hc.push(c);while(i){const p=i-1>>1;if(hc[p]<=c)break;hp[i]=hp[p];hc[i]=hc[p];i=p}hp[i]=k;hc[i]=c},pop=()=>{const r=hp[0],k=hp.pop(),c=hc.pop(),n=hp.length;if(n){let i=0;for(;;){let j=2*i+1;if(j>=n)break;if(j+1<n&&hc[j+1]<hc[j])j++;if(hc[j]>=c)break;hp[i]=hp[j];hc[i]=hc[j];i=j}hp[i]=k;hc[i]=c}return r},hh=i=>$hy(P[i][0]-P[b][0],P[i][1]-P[b][1])*.85;
  g[a]=0;s[a]=v;f[a]=-1;up(a,hh(a));let n=0;while(hp.length&&n++<9e3){const c=pop();if(c===b){const r=[];for(let i=b;i>=0;i=f[i])r.push(i);return r.reverse().map(i=>[P[i][0],P[i][1]])}for(const[j,l]of E[c]){const w=g[c]+l*(P[j][2]>=7?.85:1)*(bad?bad(P[j][0],P[j][1]):1);if(s[j]!==v||w<g[j]-1e-3){s[j]=v;g[j]=w;f[j]=c;up(j,w+hh(j))}}}return null};
 const soft=p=>{for(let k=0;k<2;k++)p=p.map((e,i)=>!i||i===p.length-1?e:[(p[i-1][0]+e[0]*2+p[i+1][0])/4,(p[i-1][1]+e[1]*2+p[i+1][1])/4]);return p};

 const S={tm:0,bg:[],bn:0,m:{},ar:{},pt:{},last:0,lk:0,fz:0,inv:{},got:{},say:0};
 const cop=()=>G.g===0,hum=g=>[...(G.k&&G.g===g?[G.me()]:[]),...G.peers().filter(p=>p.gx.g===g).map(p=>p.i)].sort();
 const roster=()=>{const l=[];if(G.k&&W.v)l.push({id:G.me(),g:G.g,v:W.v,me:1});for(const p of G.peers())p.car&&p.car.y!==null&&p.car.id===p.cv5&&l.push({id:p.i,g:p.gx.g,v:p.car,p});for(const b of W.bots)l.push({id:b.id,g:b.g,v:b.v,b});return l};
 const nameOf=id=>id===G.me()?N().name||"Би":id[0]==="~"?(W.bots.find(b=>b.id===id)||{name:"Бот"}).name:(N().P.get(id)||{name:"Найз"}).name;
 /* гарааны байр: гэрийнхээ ойролцоох замын цэгүүд */
 const HB=[null,null],spot=(g,i)=>{const V=nav();if(!HB[g]){const a=V.near(...HOME[g]),q=[a],see=new Set(q),o=[];for(let h=0;h<q.length&&o.length<9;h++){const c=q[h];if(o.every(e=>$hy(V.P[e][0]-V.P[c][0],V.P[e][1]-V.P[c][1])>8.4))o.push(c);for(const[j]of V.E[c])if(!see.has(j)){see.add(j);q.push(j)}}HB[g]=o}
  const c=HB[g][i%HB[g].length],p=V.P[c],e=V.E[c][0],q=e?V.P[e[0]]:[p[0],p[1]+1];return[p[0],p[1],Math.atan2(q[0]-p[0],q[1]-p[1])]};
 const away=(R,m)=>{const V=nav();let b=-1,bd=-1;for(let k=0;k<26;k++){const i=V.L[rnd()*V.L.length|0],p=V.P[i];if(p[0]<-380||p[0]>760||p[1]<-420||p[1]>560)continue;let d=1e9;for(const e of R)d=Math.min(d,$hy(e.v.x-p[0],e.v.z-p[1]));if(d>bd&&d<m*2.4||bd<m&&d>bd){bd=d;b=i}}const p=V.P[b],q=V.P[V.E[b][0][0]];return[p[0],p[1],Math.atan2(q[0]-p[0],q[1]-p[1])]};
 const lock=()=>G.ph===1||G.ph===2&&(cop()&&S.lk>0||S.fz>0);

 /* ---------- машин: цагдаагийн будаг, дохио; хулгайчийн өнгө ---------- */
 const look=(g,i)=>g?{b:["#6a12b4","#c8102e","#f2b600","#0f8a3c","#ff5a08","#0b0c0e"][i%6],l:["#FF20C0","#FF1010","#FFE000","#00FF44"][i%4],w:"#0d0e10",p:1}:{b:"#eef1f4",l:"#2A48FF",w:"#0d0e10",p:1};
 const RB=new T3.Color(6,.12,.10),BB=new T3.Color(.12,.35,7),OF=new T3.Color(.05,.05,.07);let bar=null,mR=null,mB=null,mG=null;
 const lamp=v=>{if(!bar){const t=new ft;t.box(0,0,0,1.02,.05,.25,{c:[.05,.05,.06]});t.box(0,.05,0,.16,.10,.20,{c:[.75,.77,.80]});bar=t.build();mR=new T3.MeshBasicMaterial({toneMapped:!1});mB=new T3.MeshBasicMaterial({toneMapped:!1});mG=[0,1].map(i=>new T3.SpriteMaterial({map:halo(),color:i?0x3a6cff:0xff2a22,transparent:!0,depthWrite:!1,blending:T3.AdditiveBlending}))}
  const g=new T3.Group,q=v.V.st?v.V.st[0]:v.V.seat||[0,0,0],bk=v.V.bike;g.add(new T3.Mesh(bar,M.world.em));for(const s of[0,1]){const m=new T3.Mesh(BX||(BX=new T3.BoxGeometry(.40,.105,.21)),s?mB:mR);m.position.set(s?-.29:.29,.10,0);g.add(m);const e=new T3.Sprite(mG[s]);e.position.set(s?-.30:.30,.16,0);e.scale.setScalar(2.2);g.add(e)}g.position.set(0,(bk?1.05:v.V.h)+.01,bk?-.85:(q[2]||0)-.22);bk&&g.scale.setScalar(.5);v.b.add(g);v.sr5=g};
 let BX=null,HL=null;const halo=()=>{if(HL)return HL;const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(.25,"rgba(255,255,255,.38)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return HL=new T3.CanvasTexture(c)};
 const off=v=>{if(v.sr5){v.sr5.removeFromParent();v.sr5=null}};
 /* дуут дохио: хамгийн ойрын цагдаагийн машин */
 let au=null;const siren=(k,pan)=>{if(!Wt)return;if(!au){if(k<.01)return;const o=Wt.createOscillator(),l=Wt.createOscillator(),lg=Wt.createGain(),f=Wt.createBiquadFilter(),g=Wt.createGain(),p=Wt.createStereoPanner?Wt.createStereoPanner():null;o.type="sawtooth";o.frequency.value=880;l.type="triangle";l.frequency.value=.42;lg.gain.value=320;l.connect(lg);lg.connect(o.frequency);f.type="bandpass";f.frequency.value=1150;f.Q.value=.8;g.gain.value=0;o.connect(f);f.connect(g);if(p){g.connect(p);p.connect(ir)}else g.connect(ir);o.start();l.start();au={g,p}}nr(au.g.gain,k*.050,.12);au.p&&nr(au.p.pan,cl(pan||0,-.8,.8),.12)};
 const lights=s=>{const on=G.vid&&G.vk==="cop",f=M.time*2.6%1,a=f<.5,fl=f*8%1<.62;let n=1e9,nv=null;if(on)for(const e of roster()){const v=e.v;if(e.g===0&&v.b){if(!v.sr5||v.sr5.parent!==v.b){v.sr5=null;lamp(v)}const d=$hy(v.x-he.position.x,v.z-he.position.z);if(d<n){n=d;nv=v}if(v.V.x4&&v.o4)v.o4.l=a?"#FF1020":"#2050FF"}else if(v.sr5)off(v)}if(mR){mR.color.copy(a&&fl?RB:OF);mB.color.copy(!a&&fl?BB:OF);mG[0].opacity=a&&fl?.95:0;mG[1].opacity=!a&&fl?.95:0}siren(on&&nv&&n<260&&G.ph===2&&!S.mu&&M.state==="play"?(1-n/260)**2*(nv===W.v?.55:1):0,nv?M.panOf(nv.x,nv.z):0)};

 /* ---------- мөнгөний уут ---------- */
 const bag=()=>{const V=nav();let b=null,bd=-1;for(let k=0;k<14;k++){const p=V.P[V.L[rnd()*V.L.length|0]];if(p[0]<-330||p[0]>700||p[1]<-380||p[1]>520)continue;let d=1e9;for(const e of S.bg)d=Math.min(d,$hy(e[1]-p[0],e[2]-p[1]));for(const e of roster())d=Math.min(d,$hy(e.v.x-p[0],e.v.z-p[1])*1.4);if(d>bd){bd=d;b=p}}S.bg.push([++S.bn,Math.round(b[0]*10)/10,Math.round(b[1]*10)/10])};
 const take=(id,by)=>{const i=S.bg.findIndex(b=>b[0]===id);if(i<0)return;S.bg.splice(i,1);G.sc[1]++;(S.pt[by]||(S.pt[by]=[0,0]))[1]++;bag();G.hud(1)};
 const gotB=i=>S.got[i]>M.time-2.5,pick=(v,f)=>{for(const b of S.bg)if(!gotB(b[0])&&$hy(v.x-b[1],v.z-b[2])<3.6)f(b)};
 const cash=(x,y,q)=>{for(let i=0;i<16;i++)M.fx.emit(x,y+.8,q,(rnd()-.5)*5,2+rnd()*4,(rnd()-.5)*5,.7+rnd()*.5,.14,.10,.5,1.5,.45,1,7,.6,0);sr(.12,.09,"sine",980,1480,0);setTimeout(()=>sr(.12,.14,"sine",1320,1980,0),70)};

 /* ---------- ботууд ---------- */
 const LV=[.70,.85,1],team=()=>cl(G.op.n|0,1,4);
 const fill=()=>{for(const g of[0,1]){const h=hum(g).length,need=Math.max(0,team()-h),l=W.bots.filter(b=>b.g===g);for(let i=l.length;i>need;i--)W.drop(l[i-1]);for(let i=l.length;i<need;i++){let n=0;while(W.bots.some(b=>b.n===n))n++;const b=W.bot(n,W.X4[(n+g*2)%4],...spot(g,h+i),{o4:look(g,n)});b.g=g}}};
 const place=()=>{const i=hum(G.g).indexOf(G.me());W.go(...spot(G.g,Math.max(0,i)));if(G.host)for(const b of W.bots){const l=W.bots.filter(q=>q.g===b.g);W.set(b.v,...spot(b.g,hum(b.g).length+l.indexOf(b)));b.ai={};b.v.no=1}};
 let bud=0;const drive=(b,s,R)=>{const v=b.v,a=b.ai,L=LV[cl(G.op.lv|0,0,2)],V=nav(),e={on:1,an:1,thr:0,brk:0,st:0,hb:0,nos:0},sp=v.speed;let tx,tz,vm=62;
  const dir=(x,q,m)=>{const dx=x-v.x,dz=q-v.z,d=$hy(dx,dz);return d<m&&M.world.ray(v.x,v.y+.9,v.z,dx/d,0,dz/d,d,1)>=d-1.2};
  if(b.g===0){/* цагдаа: ойрын хулгайчийг хуваарилж хөөнө */
   let t=null,bd=1e9;for(const r of R)if(r.g===1&&!(S.inv[r.id]>M.time)){const d=$hy(r.v.x-v.x,r.v.z-v.z)+(W.bots.some(o=>o!==b&&o.g===0&&o.ai.tid===r.id)?130:0)-(a.tid===r.id?40:0);if(d<bd){bd=d;t=r}}a.tid=t?t.id:"";
   if(!t){e.brk=v.vf>1?1:0;return e}const q=t.v,d=$hy(q.x-v.x,q.z-v.z),ld=cl(d/(sp+12),0,1.1);if((a.lt=(a.lt||0)-s)<0){a.lt=.35;a.los=dir(q.x,q.z,70)}
   if(a.los){tx=q.x+q.vx*ld+Math.sin(q.yaw)*(d<14?4:0);tz=q.z+q.vz*ld+Math.cos(q.yaw)*(d<14?4:0);a.P=null;if(d<7&&q.speed<3)vm=2;else if(d<16)vm=Math.max(7,q.speed+4)}
   else if((a.pt=(a.pt||0)-s)<0&&bud<1||!a.P&&bud<1){bud++;a.pt=1.6+rnd();const g=V.near(q.x+q.vx*1.5,q.z+q.vz*1.5);a.P=find(V.near(v.x,v.z),g);a.P&&(a.P=soft(a.P));a.i=0}}
  else{/* хулгайч: цагдаанаас хол уут руу */
   const C=R.filter(r=>r.g===0),near=(x,q)=>{let d=1e9;for(const c of C)d=Math.min(d,$hy(c.v.x-x,c.v.z-q));return d};let bg=S.bg.find(o=>o[0]===a.bg);
   if(!bg||(a.pt=(a.pt||0)-s)<0){a.pt=3+rnd()*2;let m=1e9,g=null;for(const o of S.bg){const c=$hy(o[1]-v.x,o[2]-v.z)-Math.min(160,near(o[1],o[2]))*1.1+(o[0]===a.bg?-70:0)+(W.bots.some(w=>w!==b&&w.ai.bg===o[0])?90:0);if(c<m){m=c;g=o}}if(g&&(g!==bg||!a.P)&&bud<1){bud++;a.bg=g[0];bg=g;a.P=find(V.near(v.x,v.z),V.near(g[1],g[2]),(x,q)=>{const d=near(x,q);return d<55?4-d/22:1});a.P&&(a.P=soft(a.P));a.i=0}}
   if(bg&&dir(bg[1],bg[2],26)){tx=bg[1];tz=bg[2];vm=17}const nc=near(v.x,v.z);if(nc<42&&L>.8)a.run=1.2;a.run=(a.run||0)-s;if(a.run>0&&v.no>.15)e.nos=1}
  if(tx===void 0){const P=a.P;if(!P||P.length<2){e.brk=v.vf>1?1:0;return e}a.i=cl(a.i|0,0,P.length-1);for(let k=0;k<4&&a.i<P.length-1;k++){if($hy(P[a.i+1][0]-v.x,P[a.i+1][1]-v.z)<$hy(P[a.i][0]-v.x,P[a.i][1]-v.z)+2)a.i++;else break}
   const n=1+Math.round((5+sp*.42)/DS),j=Math.min(P.length-1,a.i+n);tx=P[j][0];tz=P[j][1];for(let k=0;k<6;k++){const q=a.i+k;if(q+2>=P.length){if(b.g===1)vm=Math.min(vm,14+k*5);break}const A5=Math.atan2(P[q+1][0]-P[q][0],P[q+1][1]-P[q][1]),B5=Math.atan2(P[q+2][0]-P[q+1][0],P[q+2][1]-P[q+1][1]),h=Math.abs(Ze(A5,B5));if(h>.05)vm=Math.min(vm,Math.sqrt(6.2*DS/h+2*5.2*DS*k))}}
  vm*=L;const df=Ze(v.yaw,Math.atan2(tx-v.x,tz-v.z)),f=Math.abs(df);if(a.rv>0){a.rv-=s;e.brk=1;e.nos=0;e.st=cl(df*2,-1,1);return e}
  if(f>2.1&&sp<7&&v.vf<4){e.brk=1;e.nos=0;e.st=cl(df*2,-1,1)}else{e.st=cl(-df*2.4,-1,1);if(sp>vm+1)e.brk=cl((sp-vm)/6,.1,1);else e.thr=cl((vm-sp)/3,.2,1)*(f>.9?.5:1);if(f>.8&&sp>10)e.hb=1;if(f>.14||vm<sp+6)e.nos=0;else if(L>.8&&b.g===0&&v.no>.35&&f<.08)e.nos=1}
  a.sk=sp<.9&&(e.thr>.15||e.brk>.3)?(a.sk||0)+s:0;if(a.sk>.9){a.sk=0;a.n5=(M.time-(a.t5||0)<7?a.n5||0:0)+1;a.t5=M.time;if(a.n5>3){a.n5=0;const p=V.P[V.near(v.x,v.z)];W.set(v,p[0],p[1],v.yaw+Math.PI);a.P=null}else{a.rv=.9;a.P=null;a.los=0}}
  return e};

 /* ---------- эзэн: баривчилгаа, цаг ---------- */
 const free=(b,R)=>{W.set(b.v,...away(R.filter(r=>r.g===0),230));b.ai={}};
 const hostT=s=>{fill();const R=roster();bud=0;for(const b of[...W.bots]){const lk=G.ph===1||G.ph===2&&(b.g===0&&S.lk>0||b.ai.fz>0);if(b.ai.fz>0&&(b.ai.fz-=s)<=0)free(b,R);if(!lk)W.drive(b,s,G.ph===3?{on:1,thr:0,brk:b.v.vf>1?1:0,st:0,hb:1}:drive(b,s,R));if(G.ph===2&&b.g===1&&!(b.ai.fz>0))pick(b.v,q=>{const[i,x,q2]=q;take(i,b.id);M.vol(x,q2)>.05&&cash(x,wt(x,q2),q2)})}
  if(G.ph!==2)return;while(S.bg.length<6)bag();if((S.tm-=s)<=0){S.tm=0;G.over(G.sc[0]>G.sc[1]?0:G.sc[0]<G.sc[1]?1:2);return}if(S.lk>0)return;
  for(const r of R)if(r.g===1){let c=null,cd=8.6;if(!(S.inv[r.id]>M.time)&&r.v.speed<4.2)for(const q of R)if(q.g===0){const d=$hy(q.v.x-r.v.x,q.v.z-r.v.z);if(d<cd){cd=d;c=q}}const m=S.m[r.id]||0;S.m[r.id]=c?m+s/1.7:Math.max(0,m-s*.7);if(S.m[r.id]>=1){S.m[r.id]=0;S.inv[r.id]=M.time+8;G.sc[0]+=3;(S.pt[c.id]||(S.pt[c.id]=[0,0]))[0]++;S.ar[r.id]=(S.ar[r.id]||0)+1;S.last=[(S.last?S.last[0]:0)+1,r.id,c.id];r.b&&(r.b.ai={fz:3.2});G.hud(1);busted(r.id,c.id)}}};
 const busted=(id,by)=>{const me=id===G.me();G.say(`${nameOf(id)} баригдлаа`,TC[0]);if(me){S.fz=3.2;Zs("Баригдлаа!",2.4);Et.quest()}else if(by===G.me()){Zs("Баривчиллаа! +3",2);Et.quest()}else Et.ui()};

 /* ---------- өөрийн машин ---------- */
 const move=s=>{const v=W.v;if(!v||v!==z.car||G.ph!==2)return;if(S.fz>0){if((S.fz-=s)<=0){W.go(...away(roster().filter(r=>r.g===0),230));v.ver++;v.no=1;ne("Чөлөөлөгдлөө. Дахин мөнгө түү!",3)}return}
  if(!cop())pick(v,b=>{S.got[b[0]]=M.time;cash(b[1],wt(b[1],b[2]),b[2]);G.host?take(b[0],G.me()):G.tell("gB",b[0])});
  /* сум: цагдаад ойрын хулгайч, хулгайчид ойрын уут */
  let t=null,d=1e9;if(cop()){for(const r of roster())if(r.g===1){const q=$hy(r.v.x-v.x,r.v.z-v.z);if(q<d){d=q;t=[r.v.x,r.v.y+1.6,r.v.z]}}}else for(const b of S.bg)if(!gotB(b[0])){const q=$hy(b[1]-v.x,b[2]-v.z);if(q<d){d=q;t=[b[1],wt(b[1],b[2])+1.4,b[2]]}}S.nd=d;if(t)G.arrow(...t,cop()?TC[1]:"#7dff8a");else G.arrow(null)};
 const drv=(n,t)=>{t.aiN=G.fire&&!ss?1:0};
 let mk="";const tick=(s,w)=>{if(G.k&&!w){if(W.v&&z.car!==W.v&&!z.dead)W.sit(W.v);if(G.ph===2&&S.lk>0){const c=Math.ceil(S.lk);S.lk-=s;if(S.lk<=0){S.lk=0;Zs(cop()?"Хөөцөлд!":"Цагдаа гарлаа!",1.6)}else if(cop()&&Math.ceil(S.lk)!==c&&S.lk<4)Zs(String(Math.ceil(S.lk)),.8)}if(G.host)hostT(s);else if(G.ph===2)S.tm=Math.max(0,S.tm-s);if(!G.k||G.d!==DF)return;if(G.ph===3)G.arrow(null);
   const m=!cop()&&G.ph===2?S.m[G.me()]||0:cop()&&G.ph===2?Math.max(0,...roster().filter(r=>r.g===1&&$hy(r.v.x-z.x,r.v.z-z.z)<14).map(r=>S.m[r.id]||0)):0,k=m>.03?Math.round(m*40):-1;if(k!==mk){mk=k;const e=mt("gbu");e.hidden=k<0;if(k>=0){e.firstChild.textContent=cop()?"Баривчилж байна":"Баригдах нь! Хөдөл!";e.lastChild.firstChild.style.transform=`scaleX(${m.toFixed(2)})`}}}
  W.tick(s);lights(s);bags(s)};

 const out=()=>({v:W.v?W.v.id:0,t:G.host?W.botsOut():0,x:G.host?[Math.round(S.tm*10),S.bg,Object.entries(S.m).filter(e=>e[1]>.02).map(([i,m])=>[i,Math.round(m*40)]),S.last,Math.round(S.lk*10),Object.entries(S.pt).slice(0,12)]:0});
 const id5=v=>String(v||"").slice(0,14);
 const inn=(p,d,q)=>{if(!d||typeof d!=="object")return;p.cv5=te(d.v,0,1e8)|0;if(p.car&&p.car.id===p.cv5)p.car.gs=1;if(!q.h||G.host)return;W.botsIn(p,d.t);for(const b of W.bots)if(b.v.V.x4&&!b.dk){b.dk=1;b.v.o4=look(b.g?1:0,b.n);b.v.k4&&UP.look4()}
  const x=d.x;if(!Array.isArray(x))return;const t=te(x[0],0,1e5)/10;if(Math.abs(t-S.tm)>.6)S.tm=t;S.bg=(Array.isArray(x[1])?x[1]:[]).slice(0,12).filter(Array.isArray).map(b=>[te(b[0],0,1e6)|0,te(b[1],-3e4,3e4),te(b[2],-3e4,3e4)]);S.m={};for(const e of(Array.isArray(x[2])?x[2]:[]).slice(0,12))if(Array.isArray(e))S.m[id5(e[0])]=te(e[1],0,40)/40;
  const l=x[3];if(Array.isArray(l)){const n=te(l[0],0,1e4)|0,o=S.last?S.last[0]:-1;S.last=[n,id5(l[1]),id5(l[2])];if(o>=0&&n>o||o<0&&n===1&&G.t<4)busted(S.last[1],S.last[2])}else S.last=S.last||[0,"",""];const k=te(x[4],0,300)/10;if(Math.abs(k-S.lk)>.7)S.lk=k;if(Array.isArray(x[5])){S.pt={};for(const e of x[5].slice(0,12))if(Array.isArray(e)&&Array.isArray(e[1]))S.pt[id5(e[0])]=[te(e[1][0],0,999)|0,te(e[1][1],0,999)|0]}};
 const ev=(p,e,n)=>{if(e==="gB"&&G.host&&p.gx.g===1){const id=te(n[0],0,1e6)|0,b=S.bg.find(o=>o[0]===id),v=p.car;if(b&&v&&Math.min($hy(v.x-b[1],v.z-b[2]),$hy(p.nx-b[1],p.nz-b[2]))<26)take(id,p.i)}};
 const gone=p=>{p.cv5&&UP.carDel(p.cv5);p.cv5=0};
 const init=()=>{Object.assign(S,{tm:(G.op.tm||5)*60,bg:[],bn:rnd()*1e5|0,m:{},ar:{},pt:{},last:G.host?[0,"",""]:0,lk:0,fz:0,inv:{},got:{}})};

 const IC='<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 25v-5l3.4-1.7L11 13h11l4.4 5.3L30 20v5z"/><circle cx="10" cy="25.5" r="2.8"/><circle cx="24" cy="25.5" r="2.8"/><path d="M13.5 13v-2.6h6V13M16.5 6V3.6M10 8 8.3 6.3M23 8l1.7-1.7"/></svg>';
 const DF=UP.games.cop={n:"Цагдаа, хулгайч",ic:IC,hue:225,teams:1,car:1,tn:["Цагдаа","Хулгайч"],d:"Мөнгө түүж зугт, эсвэл машиныг нь шахаж барь",
  opts:[{k:"me",l:"Чи",v:[[0,"Цагдаа"],[1,"Хулгайч"]]},{k:"car",l:"Машин",wide:1,v:CAR.map((k,i)=>[i,wr[k].n])},{k:"n",l:"Баг",v:[[1,"1–1"],[2,"2–2"],[3,"3–3"],[4,"4–4"]]},{k:"lv",l:"Бот",v:[[0,"Амархан"],[1,"Дунд"],[2,"Хэцүү"]]},{k:"tm",l:"Хугацаа",v:[[3,"3 мин"],[5,"5 мин"],[8,"8 мин"]]}],def:{me:1,car:0,n:2,lv:1,tm:5,fr:0},
  hp:["Хулгайч: ногоон уутан дээгүүр гарвал +1","Цагдаа: хулгайчийг шахаж удаашруулбал баривчилна, +3","Дуут дохиог сигналын товчоор унтрааж асаана","Сум: хамгийн ойрын хулгайч эсвэл уут"],hk:["Хулгайч: ногоон уутан дээгүүр гарвал +1","Цагдаа: хулгайчийг шахаж удаашруулбал баривчилна, +3","H: дуут дохио","Shift: нитро, Space: гулсах"],
  lock,drv,move,tick,out,inn,ev,gone,
  enter(){if(G.host)G.g=G.op.me?1:0;init();const k=CAR[cl((zt.gm&&zt.gm.cop?zt.gm.cop.car:0)|0,0,CAR.length-1)],i=Math.max(0,hum(G.g).indexOf(G.me())),p=spot(G.g,i),v=W.make(k,p[0],p[1],p[2],{c:G.g?rnd()*$m.length|0:WH,o4:wr[k].x4?(G.g?{...UP.opt4(k)}:look(0,i)):0});W.sit(v);G.host&&fill();S.mu=0},
  leave(w){if(w!==1){W.v&&off(W.v);W.out()}for(const p of N().P.values())p.car&&off(p.car);W.clear();G.arrow(null);siren(0);mt("gbu").hidden=!0;mk="";S.bg=[];bags(0)},
  see(){init()},
  phase(p){if(p===1){init();G.host&&fill();G.k&&place()}if(p===2){S.lk=10;S.tm=(G.op.tm||5)*60;G.k&&(Zs(cop()?"Хулгайч зугтаж байна…":"Зугт! Мөнгө түү!",2))}},
  swap(){const v=W.v;if(!v)return;const o=v.k;W.v=null;off(v);c0(1);UP.carDel(v.id,1);const i=Math.max(0,hum(G.g).indexOf(G.me())),p=spot(G.g,i);W.sit(W.make(o,p[0],p[1],p[2],{c:G.g?rnd()*$m.length|0:WH,o4:wr[o].x4?(G.g?{...UP.opt4(o)}:look(0,i)):0}))},
  hud:()=>[G.clock(Math.ceil(S.tm)),G.ph===2&&S.lk>0&&cop()?`${Math.ceil(S.lk)} секундын дараа`:cop()?"Шахаж зогсоо":"Ногоон уут түү"],
  sum(){const w=G.win,r=Object.entries(S.pt).sort((a,b)=>b[1][0]*3+b[1][1]-a[1][0]*3-a[1][1]).slice(0,8);return{win:w===G.g,h:w===2?"Тэнцлээ":w===G.g?"Хожлоо!":"Хожигдлоо",p:`Цагдаа ${G.sc[0]} : ${G.sc[1]} Хулгайч`,hd:1,rows:[["Тоглогч","Баривчилсан","Уут"],...r.map(([id,q])=>Object.assign([G.esc(nameOf(id)),q[0]||"",q[1]||""],{c:TC[q[0]?0:1]}))]}}};
 const WH=(()=>{let b=0,i=0;$m.forEach((c,k)=>{const l=Math.min(...c);if(l>b){b=l;i=k}});return i})();
 {const t5=UP.tick;let h=0;UP.tick=s=>{t5(s);if(G.host&&!h&&G.k==="cop"){W.own();S.last=S.last||[0,"",""]}h=G.host}}
 /* сигнал дарвал дуут дохио унтарч асна */
 {const mute=()=>{if(G.k==="cop"&&cop()){S.mu=S.mu?0:1;ne(S.mu?"Дуут дохио унтарлаа":"Дуут дохио аслаа",1.4)}};mt("dhorn").addEventListener("pointerdown",mute);addEventListener("keydown",e=>{if(e.code==="KeyH"&&!e.repeat&&M.state==="play"&&!/INPUT|TEXTAREA/.test(e.target.tagName||""))mute()})}

 /* ---------- уутны дүрс ---------- */
 let bm=null;const bags=s=>{const on=G.vid&&G.vk==="cop"&&S.bg.length;if(!bm){if(!on)return;const t=new ft,C5=A("#3f8a3a"),D5=A("#2c6a2a");t.rings([[0,.30,.26,D5],[.10,.44,.38,C5],[.34,.46,.40,C5],[.56,.30,.26,C5],[.64,.13,.12,D5],[.70,.13,.12,A("#d9c27a")],[.76,.22,.19,C5],[.82,.16,.14,C5]],14,{});for(const q of[-1,1])t.box(0,.24,q*.405,.09,.26,.02,{c:A("#f4e6a0")}),t.box(0,.42,q*.405,.22,.05,.02,{c:A("#f4e6a0")}),t.box(0,.27,q*.405,.22,.05,.02,{c:A("#f4e6a0")});const g=new T3.Group,b=new T3.InstancedMesh(t.build(),M.world.em,12);b.castShadow=!0;b.frustumCulled=!1;const c=new T3.InstancedMesh(new T3.CylinderGeometry(.34,.72,16,14,1,!0).translate(0,8,0),new T3.ShaderMaterial({transparent:!0,depthWrite:!1,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float t;void main(){float k=pow(1.-clamp(p.y/16.,0.,1.),2.)*(.7+.3*sin(p.y*2.-t*5.));gl_FragColor=vec4(vec3(.16,.95,.24)*k*.55,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}),12);c.frustumCulled=!1;c.renderOrder=6;g.add(b,c);In.add(g);bm={g,b,c}}
  bm.g.visible=!!on;if(!on)return;let n=0;for(const q of S.bg){if(gotB(q[0])||n>=12)continue;const y=wt(q[1],q[2]);X5.makeRotationY(M.time*1.6+q[0]);X5.setPosition(q[1],y+.35+Math.sin(M.time*2.4+q[0])*.12,q[2]);bm.b.setMatrixAt(n,X5);X5.makeTranslation(q[1],y,q[2]);bm.c.setMatrixAt(n,X5);n++}bm.b.count=bm.c.count=n;bm.b.instanceMatrix.needsUpdate=bm.c.instanceMatrix.needsUpdate=!0;bm.c.material.uniforms.t.value=M.time%600};const X5=new T3.Matrix4;
 {const m5=UP.mMap;UP.mMap=(s,i,w)=>{m5(s,i,w);if(!G.vid||G.vk!=="cop")return;const dot=(x,q,r,c,o)=>{let u=i.X(x),v=i.Z(q);if(w===1){const l=$hy(u,v);if(l>95){if(!o)return;u*=95/l;v*=95/l}}s.fillStyle=c;s.strokeStyle="#14110d";s.lineWidth=1.6*w;s.beginPath();s.arc(u,v,r*w,0,7);s.fill();s.stroke()};for(const b of S.bg)gotB(b[0])||dot(b[1],b[2],4.5,"#7dff8a",!cop());for(const r of roster())r.me||dot(r.v.x,r.v.z,6,TC[r.g],1)}}
 mt("hud").insertAdjacentHTML("beforeend",'<div id="gbu" hidden><b></b><u><i></i></u></div>');const st=document.createElement("style");st.textContent="#gbu{position:absolute;left:50%;top:27%;transform:translateX(-50%);text-align:center;pointer-events:none}#gbu[hidden]{display:none}#gbu b{display:block;font-size:19px;font-weight:800;color:#ff8a7a;text-shadow:0 2px 8px #000}#gbu u{display:block;width:190px;height:9px;margin:6px auto 0;border-radius:6px;background:rgba(10,13,18,.7);overflow:hidden;text-decoration:none}#gbu i{display:block;height:100%;background:linear-gradient(90deg,#ff4a3a,#3f8cff);transform-origin:0 50%}body.gm-cop #dhorn{display:grid!important}";document.head.append(st);
 G.CP={S,nav,find,roster,drive,spot,away};
}
