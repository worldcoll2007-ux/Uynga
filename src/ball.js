/* ===== Спорт заал: сагсан бөмбөг, волейбол. Байрлал бүр талбайн төвөөс: x хөндлөн, z уртааш, y шалнаас.
   Бөмбөгийг хамгийн сүүлд хөдөлгөсөн хүний тооцоо (B.sq дугаартай) бүгдэд хүчинтэй; нислэгийг бүх төхөөрөмж адилхан тооцдог.
   Оноо, ботуудыг эзэн нь (G.host) хариуцна. ===== */
{
 const G=UP.gm,N=()=>M.net,R=Math.random,TAU=Math.PI*2,g0=9.81,H=1/120,cl=It,dir=g=>g?-1:1,C=()=>UP.court,pad=G.pad,NET=2.35;
 const pick=a=>a[R()*a.length|0],ce2=(a,b,k,s)=>a+(b-a)*(1-Math.exp(-k*s));

 /* ---------- дуу ---------- */
 const vol=()=>{const c=C();return Math.max(.15,M.vol(c.x+B.x,c.z+B.z))};
 const SN={bounce:v=>{const k=Math.min(1,v/7)*vol();if(k<.03)return;sr(.40*k,.10,"sine",175,80,0);zs(.15*k,.045,"lowpass",1200,320,0)},board:v=>{const k=Math.min(1,v/8)*vol();zs(.36*k,.09,"lowpass",640,220,0);sr(.2*k,.13,"sine",185,150,0)},
  rim:v=>{const k=Math.min(1,.25+v/8)*vol();sr(.12*k,.32,"triangle",655,640,0);sr(.06*k,.24,"triangle",1240,1222,0)},swish:()=>{const k=vol();zs(.30*k,.32,"bandpass",4400,1700,0,1.1,.03)},hit:v=>{const k=Math.min(1,.35+v/14)*vol();zs(.40*k,.06,"lowpass",1900,380,0);sr(.24*k,.08,"sine",260,120,0)},
  whistle:()=>{sr(.06,.38,"square",2380,2330,0);sr(.05,.38,"square",2475,2420,0)},point:()=>{[523,659,784].forEach((f,i)=>setTimeout(()=>sr(.10,.28,"triangle",f,f,0),i*90))},bad:()=>{sr(.10,.35,"triangle",330,220,0)}};

 /* ---------- бөмбөг ---------- */
 /* k: 0 алга, 1 хэн нэгний гарт (o), 2 чөлөөтэй. by: сүүлд хүрсэн, g: түүний баг, sh: шидэлт {g,p}, lk: зөвхөн энэ баг авна, to: дамжуулалтын эзэн
    волейбол: tg тал, tc хүрэлтийн тоо, kd сүүлийн хүрэлтийн төрөл */
 const B=G.B={k:0,o:"",sq:0,au:"",by:"",g:-1,x:0,y:.12,z:0,vx:0,vy:0,vz:0,ac:0,t:0,ox:0,oy:0,oz:0,sh:null,lk:-1,lu:0,to:"",rm:0,dp:0,tg:-1,tc:0,kd:"",r:.12,e:.76,vb:0,dn:0};
 const own=()=>{B.au=G.me();B.sq++},hold=p=>{own();B.k=1;B.o=p.id;B.by=p.id;B.g=p.g;B.sh=null;B.lk=-1;B.to="";B.t=0;B.dp=0;B.rm=0};
 const fly=(p,at,v,o={})=>{own();B.k=2;B.o="";B.by=p.id;B.g=p.g;[B.x,B.y,B.z]=at;[B.vx,B.vy,B.vz]=v;B.sh=o.sh||null;B.to=o.to||"";B.lk=-1;B.t=0;B.ac=0;B.rm=0;B.dn=0;B.ox=B.oy=B.oz=0};
 /* хоёр цэгийг өгсөн өндрөөр холбох нум */
 const arc=(a,b,top)=>{top=Math.max(top,a[1]+.05,b[1]+.05);const up=Math.sqrt(2*(top-a[1])/g0),T=up+Math.sqrt(2*(top-b[1])/g0);return[(b[0]-a[0])/T,up*g0,(b[2]-a[2])/T,T]};
 const flat=(a,b,sp)=>{const T=Math.max(.12,Math.hypot(b[0]-a[0],b[2]-a[2])/sp);return[(b[0]-a[0])/T,(b[1]-a[1])/T+.5*g0*T,(b[2]-a[2])/T,T]};
 const push5=(dx,dy,dz,l,e)=>{const vn=B.vx*dx+B.vy*dy+B.vz*dz;if(vn<0){const j=-(1+e)*vn;B.vx+=dx*j;B.vy+=dy*j;B.vz+=dz*j}B.x+=dx*l;B.y+=dy*l;B.z+=dz*l;return-vn};
 const hoops=y0=>{const[rd,ry,rr]=C().ring,bf=C().bf,d=B.z>0?1:-1,q=B.z*d,r=B.r;if(q<bf-1.4||B.y<2.3||B.y>4.4)return;
  {const cx=cl(B.x,-.9,.9),cy=cl(B.y,2.86,3.95),cq=cl(q,bf,bf+.07);let dx=B.x-cx,dy=B.y-cy,dq=q-cq;const l=Math.sqrt(dx*dx+dy*dy+dq*dq);if(l<r){if(l>1e-5){dx/=l;dy/=l;dq/=l}else{dx=dy=0;dq=-1}const v=push5(dx,dy,dq*d,r-l,.60);if(v>.4){SN.board(v);B.rm=1}}}
  const aq=B.z*d-rd,l=Math.sqrt(B.x*B.x+aq*aq)||1e-6,R1=rr+.010;{const px=B.x/l*R1,pq=aq/l*R1;let dx=B.x-px,dy=B.y-ry,dq=aq-pq;const m=Math.sqrt(dx*dx+dy*dy+dq*dq);if(m<r+.010&&m>1e-6){dx/=m;dy/=m;dq/=m;const v=push5(dx,dy,dq*d,r+.010-m,.48);if(v>.35){SN.rim(v);B.rm=1}}}
  if(y0>ry&&B.y<=ry&&l<rr-.03&&!B.dn)basket(d);
  if(l<rr+.02&&B.y<ry&&B.y>ry-.46){B.vx*=.955;B.vz*=.955;if(B.vy<-2.6)B.vy*=.955}};
 const net=z0=>{if(Math.abs(B.x)>4.75||B.y>NET+.4)return;const r=B.r;if(B.y<NET&&B.y>1.30&&(Math.abs(B.z)<r||z0*B.z<0)){const s=z0>=0?1:-1;B.z=s*r;if(B.vz*s<0){B.vz*=-.12;B.vx*=.45;B.vy*=.5;nt5=.5;B.nh=1;SN.bounce(2)}}else if(B.y>=NET){const dy=B.y-NET,l=Math.sqrt(dy*dy+B.z*B.z);if(l<r&&l>1e-5){push5(0,dy/l,B.z/l,r-l,.25);nt5=.35}}};
 const sub=()=>{const c=C(),r=B.r,y0=B.y,z0=B.z;B.x+=B.vx*H;B.z+=B.vz*H;B.y+=B.vy*H-.5*g0*H*H;B.vy-=g0*H;
  if(B.y<r){B.y=r;if(B.vy<0){const v=-B.vy;if(v>.5){SN.bounce(v);B.vb?land():0}B.vy=v>.7?v*B.e:0;B.vx*=.94;B.vz*=.94;B.bn=(B.bn||0)+1}}if(B.y<=r+.003&&!B.vy){B.vx*=.991;B.vz*=.991;if(B.vx*B.vx+B.vz*B.vz<.0016)B.vx=B.vz=0}
  const hu=c.hu-r-.12,hw=c.hw-r-.02;if(Math.abs(B.x)>hu){const v=Math.abs(B.vx);B.x=Math.sign(B.x)*hu;B.vx*=-.62;v>1&&SN.board(v)}if(Math.abs(B.z)>hw){const v=Math.abs(B.vz);B.z=Math.sign(B.z)*hw;B.vz*=-.62;v>1&&SN.board(v)}if(B.y>c.H-r){B.y=c.H-r;B.vy=-Math.abs(B.vy)*.5;SN.board(3)}
  B.vb?net(z0):hoops(y0)};

 /* ---------- тоглогчид: би, найзууд, ботууд нэг хэлбэртэй ---------- */
 let PL=[],BT=[];const PM=new Map,slot=(id,k)=>{let q=PM.get(id);if(!q)PM.set(id,q={id,k,x:0,y:0,z:0,vx:0,vz:0,yaw:0,g:0,st:{}});return q},who=id=>PL.find(p=>p.id===id);
 const roster=w=>{const c=C();PL=[];if(!w){const m=slot(G.me(),0);m.x=z.x-c.x;m.y=z.y-c.y;m.z=z.z-c.z;m.vx=z.vx;m.vz=z.vz;m.yaw=z.yaw;m.g=G.g;m.name=N().name;PL.push(m)}
  for(const p of G.peers()){const q=slot(p.i,1);q.p=p;q.x=p.x-c.x;q.y=p.y-c.y;q.z=p.z-c.z;q.vx=p.vx||0;q.vz=p.vz||0;q.yaw=p.yaw;q.g=p.gx.g;q.name=p.name;PL.push(q)}for(const b of BT)PL.push(b)};
 const near=(l,p)=>{let e=null,m=99;for(const q of l){const d=$hy(q.x-p.x,q.z-p.z);d<m&&(m=d,e=q)}return{p:e,d:m}};
 /* биеийн координат: a зүүн, y дээш, f урагш */
 const loc=(p,a,y,f)=>{const s=Math.sin(p.yaw),c=Math.cos(p.yaw);return[p.x+c*a+s*f,p.y+y,p.z-s*a+c*f]};

 /* ---------- хөдөлгөөн: [хугацаа, баруун бугуй, зүүн бугуй] ---------- */
 const rest=null,KF={
  c:[[0,[-.20,1.05,.32],[.20,1.05,.32]],[.24,[-.14,1.66,.20],[.10,1.62,.22]],[99,[-.14,1.70,.18],[.10,1.66,.20]]],
  s:[[0,[-.13,1.74,.20],[.10,1.68,.22]],[.09,[-.08,1.93,.30],[.15,1.72,.24]],[.34,[-.06,1.88,.44],[.22,1.40,.28]],[.52,[-.22,1.12,.24],[.24,1.10,.20]]],
  p:[[0,[-.15,1.24,.22],[.15,1.24,.22]],[.09,[-.10,1.32,.58],[.10,1.32,.58]],[.26,[-.16,1.28,.52],[.16,1.28,.52]],[.42,[-.26,1.0,.22],[.26,1.0,.22]]],
  b:[[0,[-.22,1.35,.25],[.22,1.35,.25]],[.12,[-.17,1.95,.16],[.17,1.95,.16]],[.66,[-.17,1.95,.16],[.17,1.95,.16]],[.85,[-.28,1.05,.2],[.28,1.05,.2]]],
  t:[[0,[-.34,1.02,.34],[.42,1.15,.22]],[.12,[.02,.92,.72],[.46,1.15,.2]],[.34,[-.30,1.0,.3],[.36,1.05,.2]]],
  d:[[0,[-.16,1.5,.22],[.12,1.4,.25]],[.25,[-.10,1.95,.08],[.22,1.5,.25]],[.46,[-.06,1.92,.34],[.28,1.4,.2]],[.56,[-.05,1.74,.48],[.32,1.2,.1]],[.78,[-.06,1.80,.42],[.34,1.1,.1]],[1,[-.26,1.0,.2],[.26,1.0,.2]]],
  l:[[0,[-.16,1.3,.3],[.14,1.3,.28]],[.20,[-.10,1.94,.24],[.22,1.35,.25]],[.42,[-.10,1.80,.40],[.26,1.2,.2]],[.58,[-.26,1.0,.2],[.26,1.0,.2]]],
  r:[[0,[-.10,.86,.40],[.10,.86,.40]],[.08,[-.05,.96,.60],[.05,.96,.60]],[.20,[-.05,1.14,.60],[.05,1.14,.60]],[.44,[-.24,1.0,.2],[.24,1.0,.2]]],
  o:[[0,[-.13,1.62,.20],[.13,1.62,.20]],[.07,[-.13,1.78,.20],[.13,1.78,.20]],[.19,[-.12,1.96,.28],[.12,1.96,.28]],[.44,[-.24,1.05,.2],[.24,1.05,.2]]],
  k:[[0,[-.34,1.62,-.20],[.12,1.85,.34]],[.15,[-.36,1.76,-.24],[.14,1.88,.34]],[.25,[-.15,1.96,.20],[.20,1.5,.30]],[.35,[-.04,1.55,.56],[.24,1.2,.2]],[.54,[.08,1.0,.40],[.26,1.05,.1]],[.7,[-.2,1,.2],[.26,1,.2]]],
  v:[[0,[-.22,1.1,.1],[.06,1.10,.42]],[.26,[-.34,1.70,-.18],[.08,1.62,.46]],[.44,[-.34,1.76,-.2],[.10,1.7,.4]],[.54,[-.13,1.96,.22],[.20,1.4,.3]],[.66,[-.02,1.5,.55],[.24,1.2,.2]],[.88,[-.24,1,.2],[.26,1,.2]]]};
 const kf=(c,t)=>{const a=KF[c];if(!a||t>=a[a.length-1][0])return rest;let i=0;while(i<a.length-2&&a[i+1][0]<=t)i++;const p=a[i],q=a[i+1],k=Yt((t-p[0])/(q[0]-p[0])),e=k*k*(3-2*k),m=(u,v)=>u.map((n,j)=>n+(v[j]-n)*e);return{r:m(p[1],q[1]),l:m(p[2],q[2])}};
 /* гар дээрх бөмбөгний байрлал (биеийн координат) */
 const drib=p=>{const k=B.dp%1,h=k<.5?1-Math.pow(k*2,1.7):1-Math.pow((1-k)*2,1.7),run=Math.min(1,$hy(p.vx,p.vz)/5);return[-.32,B.r+(.98-B.r)*h,.40+run*.22]};
 const inHand=(ac,t)=>{const h=kf(ac,t);return h?[(h.r[0]+h.l[0])/2,(h.r[1]+h.l[1])/2+.10,(h.r[2]+h.l[2])/2+.08]:null};
 const two=(ac,t)=>ac==="c"||ac==="v"&&t<.44||(ac==="d"||ac==="l")&&t<.5;
 const heldAt=(p,ac,at)=>{const t=M.time-at;if(B.vb){if(ac==="v"&&t<.9)return[.06,1.22+Math.max(0,t-.1)*1.6,.46];return[.02,1.06,.40]}if(ac==="d"&&t<.6){const h=kf("d",t);return[h.r[0]*.6,h.r[1]+.12,h.r[2]+.05]}if(two(ac,t))return inHand(ac,t);return drib(p)};
 const pose=o=>{const p=who(o.id);if(!p||!C())return{};const t=M.time-o.at,h=kf(o.ac,t),have=B.k===1&&B.o===o.id,r={arm:"swing",pitch:0};
  if(h){r.arm="punch~"+o.ac;r.hd5=h;if(o.ac==="r")r.cr=.42;return r}
  if(have){r.arm="punch~h";if(B.vb){r.hd5={r:[-.10,1.02,.38],l:[.12,.98,.38]};return r}const b=drib(p),y=Math.max(.74,b[1]+.15);r.hd5={r:[b[0]+.01,y,b[2]-.05,[0,-.5,.85]]};r.cr=Math.max(.12,z.cr*(o.me?1:0));return r}
  if(G.ph===2&&p.y<.15){const b=$hy(B.x-p.x,B.z-p.z);if(B.vb){if($hy(p.vx,p.vz)<3.4){r.arm="punch~w";r.cr=.26;r.hd5=Math.abs(p.z)<1.4&&p.g!==B.tg?{r:[-.20,1.45,.26],l:[.20,1.45,.26]}:{r:[-.14,.98,.46],l:[.14,.98,.46]}}}
   else if(B.k===1&&B.g!==p.g&&b<3.2){r.arm="punch~g";r.cr=.30;r.hd5={r:[-.56,1.18,.30],l:[.56,1.18,.30]}}}
  return r};
 const act=(p,c)=>{if(p.k===2){p.ac=c;p.as=(p.as||0)+1&1023;p.at=M.time}else G.act(c)},acOf=p=>p.k===2?[p.ac,p.at]:p.k?[p.p.gx.ac,p.p.gx.at]:[G.an[0],G.at];

 /* ---------- ботын бие ---------- */
 const BN=["Болд","Ганаа","Тулга","Эрдэнэ","Сүхээ","Отгоо","Мөнхөө","Баяраа"],LK=["sum","sar","gan","und","me"];
 const mkBot=(n,g)=>({id:"~"+n,n,k:2,g,name:BN[n%8],x:(R()-.5)*4,y:0,z:-dir(g)*3,vx:0,vz:0,vy:0,yaw:g?Math.PI:0,ph:R()*6,mv:0,cr:0,ac:"",as:0,at:-9,rig:null,th:R()*.3,hd:0,sd:1,st:{},sp:n,cd:0});
 const dropBots=()=>{for(const b of BT)b.rig&&b.rig.free();BT=[]};
 const team=()=>G.op.fr?0:cl(G.op.n|0,1,4);
 const fill=()=>{const n=team(),hum=[0,0];for(const p of PL)p.k<2&&hum[p.g]++;for(const g of[0,1]){const l=BT.filter(b=>b.g===g),need=Math.max(0,n-hum[g]);for(let i=l.length;i>need;i--){const b=l[i-1];if(B.o===b.id&&B.k===1){own();B.k=2;B.o="";B.vx=B.vz=0;B.vy=1}b.rig&&b.rig.free();BT.splice(BT.indexOf(b),1)}for(let i=l.length;i<need;i++){let q=0;while(BT.some(b=>b.n===q))q++;const b=mkBot(q,g);BT.push(b);PL.push(b)}}};
 const r2=v=>Math.round(v*100)/100;
 const botsOut=()=>BT.map(b=>[b.n,b.g,r2(b.x),r2(b.z),r2(b.y),r2(b.yaw),r2(b.vx),r2(b.vz),r2(b.cr),b.ac,b.as]);
 const botsIn=l=>{const see=new Set;for(const e of l.slice(0,8)){if(!Array.isArray(e))continue;const v=(i,a,b)=>te(e[i],a,b),n=v(0,0,7)|0;see.add(n);let b=BT.find(q=>q.n===n);if(!b){b=mkBot(n,v(1,0,1)|0);b.x=v(2,-9,9);b.z=v(3,-14,14);BT.push(b)}b.g=v(1,0,1)|0;b.nx=v(2,-9,9);b.nz=v(3,-14,14);b.ny=v(4,0,3);b.nw=v(5,-99,99);b.vx=v(6,-9,9);b.vz=v(7,-9,9);b.cr=v(8,0,1);b.nt=M.time;const a=v(10,0,1023)|0;if(a!==b.as){b.as=a;b.ac=String(e[9]).slice(0,1);b.at=M.time}}for(const b of[...BT])if(!see.has(b.n)){b.rig&&b.rig.free();BT.splice(BT.indexOf(b),1)}};
 const botMove=(b,tx,tz,v,s)=>{tx=cl(tx,-5.1,5.1);tz=cl(tz,-11.9,11.9);const dx=tx-b.x,dz=tz-b.z,d=$hy(dx,dz),q=d>.06?Math.min(v,d*5)/d:0,k=b.y>.02?1.2:9;b.vx=ce2(b.vx,dx*q,k,s);b.vz=ce2(b.vz,dz*q,k,s);
  for(const p of PL){if(p===b)continue;const X=b.x-p.x,Z=b.z-p.z,l=$hy(X,Z);if(l<.62&&l>1e-3){const f=(.62-l)*6*s/l;b.x+=X*f;b.z+=Z*f}}b.x=cl(b.x+b.vx*s,-5.2,5.2);b.z=cl(b.z+b.vz*s,-12,12);if(b.vy||b.y>0){b.vy-=13*s;b.y+=b.vy*s;if(b.y<=0){b.y=0;b.vy=0}}};
 const jump=(b,v=5.3)=>{if(b.y<=0){b.vy=v;b.y=.01}},turn=(b,a,s,k=11)=>{b.yaw+=Ze(b.yaw,a)*Math.min(1,s*k)},aim=(b,x,q,s,k)=>turn(b,Math.atan2(x-b.x,q-b.z),s,k);
 const botDraw=(b,s,c)=>{if(!G.host){const L=Math.min(.25,M.time-(b.nt||0)+.06);b.x=ce2(b.x,b.nx+b.vx*L,11,s);b.z=ce2(b.z,b.nz+b.vz*L,11,s);b.y=ce2(b.y,b.ny,16,s);b.yaw+=Ze(b.yaw,b.nw)*Math.min(1,s*11)}const u=$hy(b.vx,b.vz);b.ph+=u*s*(u>3?2.62:3.1);b.mv=ce(b.mv,u<.25?0:u>3?1.2+Yt((u-3)/3.6)*.8:cl(u/2.6,.3,1),10,s);
  if(!b.rig){const k=Xv.me;Xv.me=[];try{b.rig=new Cs(In,M.atlas,LK[b.n%5],G.TT[b.g])}finally{Xv.me=k}b.rig.g.visible=!0}G.bare(b.rig,1);b.rig.tint=G.TT[b.g];G.wear(b.rig,b.g,b.n+1);const o=pose({id:b.id,ac:b.ac,at:b.at,g:b.g});b.rig.set({x:c.x+b.x,y:c.y+b.y,z:c.z+b.z,yaw:b.yaw,ph:b.ph,mv:b.mv,cr:b.cr,t:M.time+b.n*7,sd:b.n,dir:1,die:0,...o,cr:Math.max(o.cr||0,b.cr)})};

 /* ---------- зурах: бөмбөг, тор, сүүдэр, тэмдэг, онооны самбар ---------- */
 let ms=null,nt5=0,sw=[0,0],sbk="";
 const sph=(t,P,w,r,c,a)=>{for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1],d=q.map((v,j)=>v-p[j]),n=[p[1]*d[2]-p[2]*d[1],p[2]*d[0]-p[0]*d[2],p[0]*d[1]-p[1]*d[0]],l=Math.hypot(...n)||1,f=(v,k)=>{const u=v.map((m,j)=>m+n[j]/l*w*k),L=Math.hypot(...u);return u.map(m=>m/L*r)};t.quad(f(p,1),f(p,-1),f(q,-1),f(q,1),15,c,a)}};
 const circ=(ax,o)=>{const r=Math.sqrt(1-o*o),P=[];for(let i=0;i<=36;i++){const a=i/36*TAU,u=Math.cos(a)*r,v=Math.sin(a)*r;P.push(ax===0?[o,u,v]:ax===1?[v,o,u]:[u,v,o])}return P};
 const bbGeo=a=>{const t=new ft,k=A("#1d120c");t.ball(0,0,0,.119,.119,.119,A("#dd6a22"),a,30,20);for(const[x,o]of[[0,0],[1,0],[0,.60],[0,-.60]])sph(t,circ(x,o),.026,.1202,k,a);return t.build()};
 const vbGeo=a=>{const t=new ft,r=.105,col=[A("#f4f4f0"),A("#2459c4"),A("#f5c52c")];t.ball(0,0,0,r*.985,r*.985,r*.985,[.12,.13,.15],a,20,14);const F=[[0,1,2,1],[0,1,2,-1],[1,2,0,1],[1,2,0,-1],[2,0,1,1],[2,0,1,-1]];
  for(const[n,u,v,s]of F)for(let k=0;k<3;k++){const v0=-1+k*2/3+.035,v1=-1+(k+1)*2/3-.035,c=col[(k+(s>0?0:1))%3],P=(a5,b5)=>{const p=[0,0,0];p[n]=s;p[u]=Math.tan(a5*.7854);p[v]=Math.tan(b5*.7854);const l=Math.hypot(...p);return p.map(m=>m/l*r)};for(let i=0;i<8;i++)for(let j=0;j<3;j++){const a0=-1+i/4+(i?0:.03),a1=-1+(i+1)/4-(i>6?.03:0),b0=v0+(v1-v0)*j/3,b1=v0+(v1-v0)*(j+1)/3,q=[P(a0,b0),P(a1,b0),P(a1,b1),P(a0,b1)];s>0?t.quad(...q,15,c,a):t.quad(q[0],q[3],q[2],q[1],15,c,a)}}return t.build()};
 const netGeo=a=>{const t=new ft,W5=[.96,.96,.94],n=12,rw=[[0,.234],[-.09,.205],[-.18,.178],[-.27,.158],[-.36,.150],[-.43,.158]],P=(j,k)=>{const q=(k+(j%2)*.5)/n*TAU;return[Math.sin(q)*rw[j][1],rw[j][0],Math.cos(q)*rw[j][1]]};
  const ln=(p,q)=>{const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d);t.push(p[0],p[1],p[2],Math.acos(d[1]/l),Math.atan2(d[0],d[2]),0).cyl(0,0,0,.0042,.0042,l,4,{c:W5,a,cap:!1}).pop()};for(let j=0;j<5;j++)for(let k=0;k<n;k++){ln(P(j,k),P(j+1,j%2?k+1:k));ln(P(j,k),P(j+1,j%2?k:k-1))}return t.build()};
 const vnetGeo=a=>{const t=new ft,BL=A("#23478f"),W5=[.95,.95,.93],K5=[.10,.11,.13],RD=A("#d23a2e");for(const x of[-1,1]){t.cyl(x*4.85,0,0,.045,.045,2.42,14,{c:BL,a});t.cyl(x*4.85,2.42,0,.05,.02,.04,14,{c:W5,a});t.cyl(x*4.85,0,0,.20,.16,.05,18,{c:K5,a});t.box(x*4.85,.05,0,.14,1.35,.14,{c:RD,a});t.box(x*4.79,1.30,0,.05,.08,.09,{c:K5,a});for(let k=0;k<6;k++)t.box(x*4.5,NET-.95+k*.29,.012,.014,.145,.014,{c:k%2?W5:RD,a}),t.box(x*4.5,NET-.95+k*.29+.145,.012,.014,.145,.014,{c:k%2?RD:W5,a})}
  t.box(0,NET-.07,0,9.6,.07,.016,{c:W5,a});t.box(0,NET-1.0,0,9.6,.045,.012,{c:W5,a});for(const y of[NET-.02,NET-.98])t.box(0,y,0,9.7,.008,.008,{c:K5,a});for(let k=0;k<=80;k++)t.box(-4.75+k*9.5/80,NET-.97,0,.0065,.92,.0065,{c:K5,a});for(let k=1;k<8;k++)t.box(0,NET-.96+k*.114,0,9.5,.0065,.0065,{c:K5,a});return t.build()};
 const SHN=14,make=()=>{const c=C(),em=M.world.em,g=new B5.Group,ad=(q,m=em)=>{const e=new B5.Mesh(q,m);e.frustumCulled=!0;g.add(e);return e};ms={g};ms.bb=ad(bbGeo(5.66));ms.vb=ad(vbGeo(5.72));ms.bb.castShadow=ms.vb.castShadow=!0;const ng=netGeo(5.75);ms.nt=[-1,1].map(d=>{const m=ad(ng);m.position.set(c.x,c.y+c.ring[1]-.012,c.z+d*c.ring[0]);return m});ms.vn=ad(vnetGeo(5.62));ms.vn.position.set(c.x,c.y,c.z);ms.vn.visible=!1;
  /* сүүдэр, багийн өнгөт цагираг: нэг дуудалтаар бүгд */
  const pg=new B5.PlaneGeometry(1,1).rotateX(-Math.PI/2),ak=new Float32Array(SHN*4);pg.setAttribute("aK",ms.ak=new B5.InstancedBufferAttribute(ak,4));ms.sh=new B5.InstancedMesh(pg,new B5.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"attribute vec4 aK;varying vec4 k;varying vec2 v;void main(){k=aK;v=uv*2.-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);p.xyz*=.988;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 k;varying vec2 v;void main(){float r=length(v),d=1.-smoothstep(.05,.62,r),q=smoothstep(.74,.80,r)*(1.-smoothstep(.90,.97,r))*step(.01,k.a);d=d*d*.52;gl_FragColor=vec4(k.rgb*q,max(q*k.a,d*step(0.,k.a)+d*step(k.a,-.01)*-k.a));}"}),SHN);ms.sh.frustumCulled=!1;ms.sh.renderOrder=2;g.add(ms.sh);
  /* бөмбөг унах газар, цохих мөч: гадна цагираг дотогшоо шахагдана */
  ms.mk=ad(new B5.PlaneGeometry(2.2,2.2).rotateX(-Math.PI/2),new B5.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{k:{value:1},c:{value:new B5.Color("#fff")}},vertexShader:"varying vec2 v;void main(){v=(uv*2.-1.)*1.1;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.986;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;uniform float k;uniform vec3 c;float b(float r,float a,float w){return 1.-smoothstep(w*.5,w,abs(r-a));}void main(){float r=length(v),q=max(b(r,.30,.055),b(r,.30+.72*k,.045));q=max(q,(1.-smoothstep(.0,.30,r))*.25);if(q<.02)discard;gl_FragColor=vec4(c,q*.95);}"}));ms.mk.renderOrder=3;ms.mk.visible=!1;
  /* ханан дээрх онооны самбар */
  const cv=ms.cv=document.createElement("canvas");cv.width=512;cv.height=208;ms.tx=new B5.CanvasTexture(cv);ms.tx.colorSpace=B5.SRGBColorSpace;const sb=ad(new B5.PlaneGeometry(2.7,1.1),new B5.MeshBasicMaterial({map:ms.tx,toneMapped:!1}));sb.position.set(c.x-c.hu+.05,c.y+3.75,c.z+5.7);sb.rotation.y=Math.PI/2;ms.sb=sb;
  In.add(g);g.visible=!1;board(1)};
 const board=f=>{const k=G.vid?[G.sc,G.ph,G.vk,G.op.fr].join():"";if(k===sbk&&!f)return;sbk=k;const x=ms.cv.getContext("2d"),on=!!G.vid&&!G.op.fr;x.fillStyle="#0b0e13";x.fillRect(0,0,512,208);x.strokeStyle="#39424f";x.lineWidth=8;x.strokeRect(4,4,504,200);x.textAlign="center";x.font="800 26px system-ui,sans-serif";x.fillStyle="#5db0ff";x.fillText("ХӨХ",110,44);x.fillStyle="#ffa052";x.fillText("УЛБАР ШАР",402,44);x.font="800 118px system-ui,sans-serif";x.fillStyle=on?"#5db0ff":"#2a3340";x.fillText(on?G.sc[0]:"0",110,158);x.fillStyle=on?"#ffa052":"#2a3340";x.fillText(on?G.sc[1]:"0",402,158);x.fillStyle="#ffd23a";x.font="800 60px system-ui,sans-serif";x.fillText(":",256,138);x.font="700 22px system-ui,sans-serif";x.fillStyle="#8a96a6";x.fillText(G.vk==="vb"?"ВОЛЕЙБОЛ":"САГС",256,186);ms.tx.needsUpdate=!0};
 const B5=UP.B5,m4=new B5.Matrix4,V3=B5.Vector3,ax=new V3,q4=new B5.Quaternion;
 const spin=(m,s)=>{const v=$hy(B.vx,B.vz);if(B.k===2&&v>.05){const b=B.y>B.r+.02&&!B.bn?-.5:1;ax.set(B.vz/v,0,-B.vx/v);m.quaternion.premultiply(q4.setFromAxisAngle(ax,v/B.r*s*b*(B.y>B.r+.02?.35:1)))}else if(B.k===1){const p=who(B.o);if(p&&!B.vb){const u=$hy(p.vx,p.vz);ax.set(Math.cos(p.yaw),0,-Math.sin(p.yaw));m.quaternion.premultiply(q4.setFromAxisAngle(ax,(1.5+u*.8)*s))}}};
 const draw=(s,w)=>{const c=C(),d=$hy(z.x-c.x,z.z-c.z),on=d<70&&Math.abs(z.y-c.y)<14;ms.g.visible=on;for(const b of BT){if(b.rig)b.rig.g.visible=on;(on||G.host)&&botDraw(b,s,c)}if(!on)return;
  const vb=G.vk==="vb",live=!!G.vid&&B.k>0,m=vb?ms.vb:ms.bb;ms.vn.visible=vb;ms.bb.visible=!vb;ms.vb.visible=!0;
  const k=Math.exp(-13*s);B.ox*=k;B.oy*=k;B.oz*=k;if(live){m.position.set(c.x+B.x+B.ox,c.y+B.y+B.oy,c.z+B.z+B.oz);spin(m,s)}if(!live&&!vb)idle(ms.bb,c,0);if(!live&&!vb||!vb)idle(ms.vb,c,1);if(vb&&!live)ms.vb.visible=!1;
  for(let i=0;i<2;i++){sw[i]=Math.max(0,sw[i]-s*1.6);const t=1-sw[i],a=sw[i]*Math.sin(t*19);ms.nt[i].scale.set(1-a*.16,1+a*.24,1-a*.16)}nt5=Math.max(0,nt5-s*1.5);ms.vn.rotation.x=Math.sin(nt5*22)*nt5*.10;
  let n=0;const put=(x,y,q,r,g,al)=>{if(n>=SHN)return;m4.makeScale(r,1,r);m4.setPosition(c.x+x,c.y+.022,c.z+q);ms.sh.setMatrixAt(n,m4);const t=g<0?null:TK[g];ms.ak.setXYZW(n,t?t[0]:0,t?t[1]:0,t?t[2]:0,al);n++};
  if(G.vid)for(const p of PL)put(p.x,0,p.z,1.32,p.g,G.op.fr?0:.85*(1-Math.min(.6,p.y*.5)));if(live&&B.y<5){const h=cl(1-(B.y-B.r)/5,.25,1);put(B.x+B.ox,0,B.z+B.oz,.55-.18*h,-1,-h*1.35)}ms.sh.count=n;ms.sh.instanceMatrix.needsUpdate=!0;ms.ak.needsUpdate=!0;board()};
 const TK=[[.16,.52,1],[1,.42,.08]],idle=(m,c,v)=>{m.visible=!0;v?m.position.set(c.x-4.95,c.y+.105,c.z+.5):m.position.set(c.x,c.y+.12,c.z)};

 /* ---------- хуваалцах ---------- */
 const r3=v=>Math.round(v*1e3)/1e3;
 const out=()=>({b:B.au===G.me()&&B.k?[B.sq,B.k,B.o,B.by,B.g,r3(B.x),r3(B.y),r3(B.z),r3(B.vx),r3(B.vy),r3(B.vz),B.sh?B.sh.p:0,B.to,B.lk,B.tg,B.tc,B.kd,B.rm]:0,t:G.host?botsOut():0,x:G.host&&UP.sp5x?UP.sp5x():0});
 const inn=(p,d,q)=>{if(!d||typeof d!=="object"||!C())return;if(q.h&&!G.host&&Array.isArray(d.t))botsIn(d.t);if(q.h&&!G.host&&d.x&&UP.sp5i)UP.sp5i(d.x);const e=d.b;if(!Array.isArray(e))return;const f=(i,a,b)=>te(e[i],a,b),sq=f(0,0,1e9)|0;if(sq<B.sq||sq===B.sq&&B.au===G.me()&&G.me()<p.i)return;const same=sq===B.sq&&B.au===p.i,k=f(1,1,2)|0,x=f(5,-7,7),y=f(6,0,7),q5=f(7,-14,14);
  if(same&&(k!==2||$hy(x-B.x,y-B.y,q5-B.z)<.45))return;const X=B.x+B.ox,Y=B.y+B.oy,Z=B.z+B.oz,was=B.k,o0=B.o;B.sq=sq;B.au=p.i;B.k=k;B.o=String(e[2]).slice(0,14);B.by=String(e[3]).slice(0,14);B.g=f(4,-1,1)|0;B.x=x;B.y=y;B.z=q5;B.vx=f(8,-40,40);B.vy=f(9,-40,40);B.vz=f(10,-40,40);const pt=f(11,0,3)|0;B.sh=pt?{g:B.g,p:pt}:null;B.to=String(e[12]||"").slice(0,14);B.lk=f(13,-1,1)|0;B.lu=M.time+4;B.tg=f(14,-1,1)|0;B.tc=f(15,0,9)|0;B.kd=String(e[16]||"").slice(0,1);B.rm=f(17,0,1)|0;
  if(!same){B.t=0;B.dn=0;B.bn=0;if(k===1&&o0!==B.o)B.dp=0;if(k===2&&B.vb&&was)SN.hit($hy(B.vx,B.vy,B.vz))}B.ac=0;if(k===2)for(let i=0;i<9;i++)sub();if(was){B.ox=X-B.x;B.oy=Y-B.y;B.oz=Z-B.z;if($hy(B.ox,B.oy,B.oz)>2.5)B.ox=B.oy=B.oz=0}};
 const gone=p=>{if(B.k===1&&B.o===p.i&&G.host){own();B.k=2;B.o="";B.vx=B.vz=0;B.vy=1}};

 /* ---------- хоёуланд нь нийтлэг ---------- */
 const inHall=()=>{const c=C();return Math.abs(z.x-c.x)<c.hu&&Math.abs(z.z-c.z)<c.hw&&Math.abs(z.y-c.y)<4};
 const go5=(x,q,yaw)=>{const c=C();z.x=c.x+x;z.z=c.z+q;M.world.update(z.x,z.z,60,1);z.y=c.y;z.vx=z.vz=z.vy=0;z.on=1;z.cr=0;if(yaw!==void 0){M.yaw=z.yaw=yaw;M.pt=-.12}};
 const cam5=(s,x,q,k)=>{if(M.time-(M.look||-9)<1.1||M.fp)return;const c=C(),dx=c.x+x-z.x,dz=c.z+q-z.z;if($hy(dx,dz)<1.6)return;M.yaw+=Ze(M.yaw,Math.atan2(dx,dz))*Math.min(1,s*k);M.pt=ce(M.pt,-.12,1.2,s)};
 const begin=v=>{if(!C()){ne("Заал ачаалагдаагүй байна",3);return}if(!ms)make();Object.assign(B,{k:0,o:"",sq:0,au:"",by:"",g:-1,sh:null,to:"",lk:-1,tg:-1,tc:0,kd:"",ac:0,ox:0,oy:0,oz:0,vb:v,r:v?.105:.12,e:v?.70:.76,x:0,y:.12,z:0,vx:0,vy:0,vz:0,dn:0,bn:0});dropBots();PM.clear();M.fp=0;UP.cdt=v?5.0:4.4;UP.cht=v?.55:.35;Ct.cr=0;Ct.run=0;Ct.aim=0;mt("baim").classList.remove("on");G.padOn(1);if(!inHall())go5((R()-.5)*5,-dir(G.g)*(3+R()*3),G.g?Math.PI:0)};
 const end5=()=>{dropBots();B.k=0;UP.mvk=1;mt("gms").hidden=!0;if(ms)ms.mk.visible=!1;S.dk=null;S.ch=0};
 const see=()=>{B.vb=G.vk==="vb"?1:0;B.r=B.vb?.105:.12;B.e=B.vb?.70:.76;B.k=0;B.sq=0;B.au="";if(!ms&&C())make()};
 const S=UP.s5={ch:0,dk:null,call:null,b:[0,0,0,0],cd:0,BT:()=>BT,PL:()=>PL,B};
 G.S5={B,S,own,hold,fly,arc,flat,near,loc,act,acOf,who,kf,fill,botMove,jump,turn,aim,go5,cam5,begin,end5,see,roster,draw,out,inn,gone,pose,SN,heldAt,team,dropBots,inHall,sub,get PL(){return PL},get BT(){return BT},get ms(){return ms},get sw(){return sw},NET,ce2,pick,H,dir,sbReset(){sbk="?"}};

 /* ---------- нэг кадр: бөмбөгийг эзнийх нь гарт, эсвэл агаарт ---------- */
 G.ballStep=s=>{B.t+=s;if(B.k===1){const p=who(B.o);if(!p){if(G.host){own();B.k=2;B.o="";B.vx=B.vz=0;B.vy=.5}return}const[a,at]=acOf(p),v=heldAt(p,a,at),k0=B.dp;if(!B.vb&&!two(a,M.time-at)){const u=$hy(p.vx,p.vz);B.dp+=s/(u>3.5?.40:u>.4?.47:.54);if((k0%1)<.5&&(B.dp%1)>=.5)SN.bounce(4.2)}const q=loc(p,...v),l=.35;const X=B.x+B.ox,Y=B.y+B.oy,Z=B.z+B.oz,far=$hy(q[0]-X,q[1]-Y,q[2]-Z);B.vx=p.vx;B.vz=p.vz;B.vy=0;[B.x,B.y,B.z]=q;if(B.t<.02&&far<2){B.ox=X-B.x;B.oy=Y-B.y;B.oz=Z-B.z}}
  else if(B.k===2){B.ac=Math.min(.2,B.ac+s);while(B.ac>=H){sub();B.ac-=H;S.sub&&S.sub()}}};
 const basket=d=>{B.dn=1;sw[d>0?1:0]=1;SN.swish();G.d&&G.d.basket&&G.d.basket(d)};
 const land=()=>{G.d&&G.d.land&&G.d.land()};

 /* заал дотор хэн ч тоглоогүй үед бөмбөгнүүд шалан дээр байна: ойртоод авна */
 const ey0=ey;ey=()=>{if(G.k)return null;if(C()&&!z.car&&G.ok()&&!G.vid&&inHall()){const c=C(),x=z.x-c.x,q=z.z-c.z;if($hy(x,q)<1.7)return{t:"Сагс тоглох",f:()=>G.open("bb")};if($hy(x+4.95,q-.5)<1.7)return{t:"Волейбол тоглох",f:()=>G.open("vb")}}return ey0()};
 const t0=UP.tick;UP.tick=s=>{t0(s);if(!C()||G.vk==="bb"||G.vk==="vb")return;const c=C();if($hy(z.x-c.x,z.z-c.z)<60){if(!ms)make();draw(s)}else if(ms)ms.g.visible=!1};
}
