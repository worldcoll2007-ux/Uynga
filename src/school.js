/* ---------- 1-р сургууль: урлагийн заал баруун талын барилгад, спорт заал доод давхартай холбогдсон ---------- */
{
 /* The art hall used to sit behind the school. Its builder is unchanged; the result is turned so that the steps
    start at the west end of the ground floor corridor and the hall fills the south part of the building next door. */
 const DX=-18.2,fz=x=>x<5.15?x-4.05:1.1+(x-5.15)*.68,V=0;
 const turn=q=>{const p=q.p,n=q.n;for(let i=0;i<p.length;i+=3){const x=p[i],z0=p[i+2];p[i]=z0+DX;p[i+2]=fz(x);const nx=n[i];n[i]=n[i+2];n[i+2]=nx}for(let i=0;i<q.i.length;i+=3){const a=q.i[i+1];q.i[i+1]=q.i[i+2];q.i[i+2]=a}};
 UP.art=f=>{const U0=Ue,k=$u.length;Ue=(x,z0,hx,hz,...r)=>{const a=fz(x-hx),b=fz(x+hx);return U0(z0+DX,(a+b)/2,hz,(b-a)/2,...r)};f();Ue=U0;turn(Qt);turn(mm);for(let i=k;i<$u.length;i++){const l=$u[i];$u[i]=[l[2]+DX,l[1],fz(l[0]),l[3]?0:1]}};
 UP.artText=(t,a)=>{const x=a[6]-t.x,q=a[8]-t.z;a[6]=t.x+q+DX;a[8]=t.z+fz(x);a[9]=Math.PI/2-a[9];return jn(...a)};
 /* Үүдний өрөө (сүүлийн зураг): ширээ, буйдан, хөргөгч, ургамал, жаазтай зургууд, хар хүрэн тааз */
 UP.room5=(e,o,i,p)=>{le=p;const x0=2.28,x1=5.92,W=A("#c79a5e"),W2=A("#b0803f"),BG=A("#5c1f2b"),G=A("#3f7a3a");
  un(p,"z",Ge,x0,x1,e,0,i,1);Li(x0,x1,Ge,-4.9,e+.02,R.marble,[1,1,1],1.2,1);Li(x0,x1,-4.9,-1.42,e+.02,R.marble,[1,1,1],1.2,1);ho(x0,x1,Ge,-1.42,o-.02,A("#4a3524"),1.2);
  for(let k=0;k<9;k++)Pt((x0+x1)/2,o-.045,Ge+.4+k*.72,x1-x0,.02,.03,A("#2d2016"));for(const q of[-3.1,-6])Tr(4.1,o-.05,q,1);for(const x of[2.75,5.45])for(const q of[-2.2,-4.6,-6.9])Qt.box(x,o-.055,q,.13,.02,.13,{c:[1,.97,.9],a:2});
  /* ширээ */Pt(3.75,e+.72,-4.5,1.5,.05,.72,W,R.plank);for(const k of[-.70,.70])Pt(3.75+k,e,-4.5,.05,.72,.66,W2,R.plank);Pt(3.75,e+.30,-4.19,1.36,.42,.03,W,R.plank);Pt(3.5,e+.77,-4.45,.30,.012,.21,[.95,.95,.94]);Pt(4.15,e+.77,-4.55,.10,.10,.10,A("#d8d2c0"));wn(3.75,e,-4.5,.76,.37,.8);B1(3.75,e,-5.15,0,_n);
  /* буйдан */Pt(4.95,e+.12,-6.95,1.75,.32,.80,BG,R.cloth);Pt(4.95,e+.40,-7.28,1.75,.50,.20,BG.map(v=>v*1.15),R.cloth);for(const k of[-.82,.82])Pt(4.95+k,e+.12,-6.95,.17,.52,.82,BG.map(v=>v*1.2),R.cloth);wn(4.95,e,-6.98,.9,.45,.7);
  /* хөргөгч */Pt(2.72,e,-7.33,.62,1.95,.62,A("#17181b"));Pt(2.72,e+.06,-7.01,.58,.92,.03,[.93,.94,.95]);Pt(2.72,e+1.02,-7.01,.58,.88,.03,[.93,.94,.95]);wn(2.72,e,-7.3,.33,.33,2);
  /* ургамлын тавиур */const pot=(x,y,q,h,c)=>{Qt.cyl(x,y,q,.075,.095,.15,10,{c,a:5+dc(x,y,q)});for(let k=0;k<7;k++){const a=k*.9;hi(x,y+.13,q,Math.cos(a)*.35,a,Math.sin(a)*.35,f=>f(0,0,0,.035,h*(.7+k%3*.18),.012,k%2?G:A("#5b9a48")))}};
  for(const[x,q]of[[2.62,-1.95],[3.52,-7.42]]){for(const y of[[-.16,.32],[.10,.66],[-.08,.98]])Pt(x+y[0]*.4,e+y[1],q,.46,.025,.26,W2,R.plank);for(const k of[-.2,.2])Pt(x+k,e,q,.03,1.0,.03,W2);pot(x-.1,e+.345,q,.22,A("#d9d9d2"));pot(x+.1,e+.685,q,.20,A("#6fae9c"));pot(x-.02,e+1.005,q,.50,A("#8a9a9a"));wn(x,e,q,.22,.14,1)}
  /* жаазтай зургууд */const PC=["#7fa9c9","#8fb07a","#c9b07f","#9aa7b8","#b98f7a","#6f94ad"],fr=(ax,x,y,q,k)=>{const c=k%3?[.05,.045,.04]:A("#a97f3c"),n=A(PC[k%6]);if(ax){Pt(x,y,q,.03,.27,.38,c);Pt(x-ax*.018,y+.03,q,.012,.21,.32,n);Pt(x-ax*.026,y+.03,q,.004,.08,.32,A("#55703f"))}else{Pt(x,y,q,.38,.27,.03,c);Pt(x,y+.03,q+.018,.32,.21,.012,n);Pt(x,y+.03,q+.026,.32,.08,.004,A("#55703f"))}};let c=0;
  for(let k=0;k<5;k++)for(let j=0;j<(k<2?1:2);j++)fr(0,3.35+k*.52,e+2.05-j*.42,Ge+.03,c++);for(let k=0;k<7;k++)for(let j=0;j<2;j++)k*2+j!==3&&fr(1,x1-.02,e+2.05-j*.42,-2.2-k*.62,c++);for(let k=0;k<4;k++)fr(-1,x0+.02,e+2.05-k%2*.42,-3.1-k*.62,c++);
  /* самбар: улбар шар, хөх */Pt(1.35,e+1.02,-1.40,1.05,1.15,.03,[.96,.96,.95]);Pt(1.35,e+2.03,-1.385,1.07,.14,.03,A("#e8552d"));Pt(1.62,e+2.0,-1.375,.53,.09,.02,A("#3a3fb0"));Pt(1.1,e+.99,-1.385,.56,.05,.03,A("#e8552d"));Pt(1.62,e+.99,-1.385,.52,.05,.03,A("#3a3fb0"));for(let k=0;k<8;k++)Pt(.99+k%4*.24,e+1.10+(k>3?.44:0),-1.382,.205,.38,.006,k===6?A("#bfe3d0"):[.86,.87,.88]);
  le=null;return 0};
 UP.artXZ=(x,q)=>[q+DX,fz(x)];

 /* Cut a box-shaped opening out of the axis-aligned quads of a mesh under construction. */
 UP.cut=(q,b)=>{const I=[],L=q.i,at=(arr,s,i)=>Array.from({length:s},(_,k)=>arr[i*s+k]);
  for(let j=0;j<L.length;j+=6){const a=L[j],six=L.slice(j,j+6);if(!(L[j+1]===a+1&&L[j+2]===a+2&&L[j+3]===a&&L[j+4]===a+2&&L[j+5]===a+3)){I.push(...six);continue}
   const P=[0,1,2,3].map(k=>at(q.p,3,a+k)),d1=P[1].map((v,k)=>v-P[0][k]),d2=P[3].map((v,k)=>v-P[0][k]),ax=d=>{let k=0;for(let m=1;m<3;m++)if(Math.abs(d[m])>Math.abs(d[k]))k=m;return d.every((v,m)=>m===k||Math.abs(v)<1e-3)&&Math.abs(d[k])>1e-4?k:-1},u=ax(d1),v=ax(d2);
   if(u<0||v<0||u===v||P[2].some((c,k)=>Math.abs(c-P[1][k]-d2[k])>1e-3)){I.push(...six);continue}
   const w=3-u-v,c=P[0][w];if(c<=b[w*2]||c>=b[w*2+1]){I.push(...six);continue}
   const rg=(k,d)=>{const s=(b[k*2]-P[0][k])/d[k],e=(b[k*2+1]-P[0][k])/d[k];return[Math.max(0,Math.min(s,e)),Math.min(1,Math.max(s,e))]},[s0,s1]=rg(u,d1),[t0,t1]=rg(v,d2);
   if(s1-s0<1e-4||t1-t0<1e-4){I.push(...six);continue}
   const put=(x0,x1,y0,y1)=>{if(x1-x0<1e-3||y1-y0<1e-3)return;const n=q.p.length/3;for(const[s,t]of[[x0,y0],[x1,y0],[x1,y1],[x0,y1]])for(const[arr,z0]of[[q.p,3],[q.n,3],[q.u,2],[q.c,3],[q.a,1]]){const A0=at(arr,z0,a),A1=at(arr,z0,a+1),A2=at(arr,z0,a+2),A3=at(arr,z0,a+3);for(let k=0;k<z0;k++)arr.push((A0[k]*(1-s)+A1[k]*s)*(1-t)+(A3[k]*(1-s)+A2[k]*s)*t)}I.push(n,n+1,n+2,n,n+2,n+3)};
   put(0,s0,0,1);put(s1,1,0,1);put(s0,s1,0,t0);put(s0,s1,t1,1)}
  q.i=I};

 const wh=[.93,.93,.92],pv=[1,.95,.86];
 UP.link=(s,t)=>{
  /* corridor end, before the steps */
  le={f:"pvc",b:.09,l:[[-22.7,3.1,0,1.2]]};un(le,"z",-1.42,-23.2,Xi,0,0,lo,1);un(le,"z",1.42,-23.2,Xi,0,0,lo,-1);Li(-23.25,Xi,-1.42,1.42,.02,R.marble,[1,1,1],1.2,1);ho(-23.2,Xi,-1.42,1.42,lo);
  Qt.box(-23.07,3.03,0,.05,.17,.42,{c:[.02,.6,.16],a:2});
  for(const k of[-1,1]){Ue(-22.8,k*1.52,.55,.1,-.38,lo)}
  jn(s,["СПОРТ ЗААЛ"],"#2f6ea8","#ffffff",.95,.2,t.x+10.5,s.sy+_t+2.28,t.z+Ge+.07,0);le=null;
  const i=s.sy;
  s.plat({x:t.x-24.8,z:t.z,r:0,hx:1.6,hz:1.4,hi:1,f:(p,q)=>{const x=p-24.8;return Math.abs(q)>1.25||x<-26.4||x>-23.45?-1e9:i+.02+Nt*It((-23.5-x)/2.6,0,1)}});
  /* floors of the art hall: lobby and stage high, hall lower, five steps between them */
  const h0=fz(1.8),xs=-17.4+DX;
  s.plat({x:t.x-33.4,z:t.z-4,r:0,hx:7.4,hz:6.4,hi:1,f:(p,q)=>{const x=p-33.4,Z=q-4;if(x<-40.7||x>-26||Z<-10.05||Z>2.15)return-1e9;if(Z>h0||x<xs)return i+Nt+.02;
   if(Math.abs(x+34.25)<.76&&Z>fz(.5))return i+Me+.02+(Nt-Me)*It((Z-fz(.55))/1.2,0,1);return i+Me+.02}});
 };
 UP.linkOut=(s,t)=>{le=null;const w=A("#e2d3cd"),d=A("#5a453f"),g=[.62,.62,.62],a=-25.9,b=-22.5,c=(a+b)/2,n=b-a;
  for(const k of[-1,1]){Qt.box(c,-.3,k*1.72,n,3.95,.12,{t:R.wall,c:w});for(const x of[a+.25,b-.25])Qt.box(x,-2.95,k*1.5,.34,2.6,.34,{t:R.concrete,c:[.8,.79,.76]});Ue(c,k*1.72,n/2,.1,-.38,3.7)}
  Qt.box(c,-.36,0,n,.32,3.5,{t:R.concrete,c:g});Qt.box(c,3.62,0,n,.16,3.9,{t:R.metal,c:A("#c3cbd0")});for(const k of[-1,1])Qt.box(c,3.5,k*1.9,n,.3,.12,{c:d});
  for(const k of[-1,1])Ot(Qt.push(c,0,0,0,k>0?0:Math.PI,0),-.75,.75,1.15,2.75,1.79,{n:2,h:.42,g:[.75,.95,.95]}),Qt.pop();
};

 /* west hall: opening for the passage, wall between the art hall and the small gym, closed front door */
 UP.hallCut=(e,x,m,g)=>{UP.cut(e,[7.7,8.2,2.42,4.47,11.38,13.62]);e.box(0,0,2.35,2*x-2*g,6.4,.2,{t:R.wall,c:[.98,.98,.94]});e.box(0,0,2.235,2*x-2*g,1.5,.012,{c:A("#8fb3c8")})};
 UP.hallCol=(v,x,g,m)=>{v(x-g/2,-1.7,g/2,13.05,-3,6.4);v(x-g/2,14.25,g/2,.55,-3,6.4);v(x-g/2,12.5,g/2,1.2,-3,2.3);v(x-g/2,12.5,g/2,1.2,4.45,6.4);v(0,2.35,x,.12,-3,6.4)};
 /* Old saves can stand inside rooms that are now closed: bring the player back to the corridor or the front steps. */
 const pre=UP.pre;UP.pre=()=>{pre();const S=M.world&&M.world.sy;if(S===void 0||M.state!=="play"||z.car)return;const x=z.x+2.4,q=z.z+36,y=z.y-S;
  if(x>-5.9&&x<6.5&&q>-22.2&&q<-8.2&&y>-.4&&y<3.4){z.x=-2.4;z.z=-36;z.y=S+.05}else if(x>-41.6&&x<-26.3&&q>-9.9&&q<2&&y<-.3&&y>-1.6){z.x=-35;z.z=-29;z.y=M.world.floor(-35,-29,S)}};
}
