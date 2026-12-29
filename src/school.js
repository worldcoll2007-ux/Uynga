/* ---------- 1-р сургууль: урлагийн заал баруун талын барилгад, спорт заал доод давхартай холбогдсон ---------- */
{
 /* The art hall used to sit behind the school. Its builder is unchanged; the result is turned so that the steps
    start at the west end of the ground floor corridor and the hall fills the south part of the building next door. */
 const DX=-18.2,fz=x=>x<5.15?x-4.05:1.1+(x-5.15)*.68,V=0;
 const turn=q=>{const p=q.p,n=q.n;for(let i=0;i<p.length;i+=3){const x=p[i],z0=p[i+2];p[i]=z0+DX;p[i+2]=fz(x);const nx=n[i];n[i]=n[i+2];n[i+2]=nx}for(let i=0;i<q.i.length;i+=3){const a=q.i[i+1];q.i[i+1]=q.i[i+2];q.i[i+2]=a}};
 UP.art=f=>{const U0=Ue,k=$u.length;Ue=(x,z0,hx,hz,...r)=>{const a=fz(x-hx),b=fz(x+hx);return U0(z0+DX,(a+b)/2,hz,(b-a)/2,...r)};f();Ue=U0;turn(Qt);turn(mm);for(let i=k;i<$u.length;i++){const l=$u[i];$u[i]=[l[2]+DX,l[1],fz(l[0]),l[3]?0:1]}};
 UP.artText=(t,a)=>{const x=a[6]-t.x,q=a[8]-t.z;a[6]=t.x+q+DX;a[8]=t.z+fz(x);a[9]=Math.PI/2-a[9];return jn(...a)};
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

 /* Stairwell between the lower floor and the sports hall, in school coordinates. */
 const X0=22.76,X1=23.96,ZS=-4.38,ZH=-6.9,ZA=-6.4,ZN=-10,DA=-6.2,DB=-5,F0=_t+.02;
 UP.low3=(x,q)=>x>22.4&&x<X1+.1&&q>ZN&&q<ZS+.1;
 UP.gymBld=w=>{const X=l=>28.6-l,Z=h=>-13.7-h;w.ext=[];w.low=(l,h)=>UP.low3(X(l),Z(h));w.hole=(l,h)=>X(l)>X0-.05&&X(l)<X1+.05&&Z(h)>ZN&&Z(h)<ZH;w.lo=w.y+F0};
 /* colliders of the hall floor and posts, with the stairwell left out (hall coordinates) */
 UP.gymC=C=>(x,q,hx,hz,y0,y1,k=0)=>{const a=4.55,b=5.8,c=-9.4,d=-3.6;if(k===4||y1>-.1||x+hx<=a||x-hx>=b||q+hz<=c||q-hz>=d)return C(x,q,hx,hz,y0,y1,k);
  const l=x-hx,r=x+hx,n=q-hz,f=q+hz,p=(x0,x1,z0,z1)=>x1-x0>.02&&z1-z0>.02&&C((x0+x1)/2,(z0+z1)/2,(x1-x0)/2,(z1-z0)/2,y0,y1,k);p(l,a,n,f);p(b,r,n,f);p(Math.max(l,a),Math.min(r,b),n,c);p(Math.max(l,a),Math.min(r,b),d,f)};
 UP.gymCut=e=>{UP.cut(e,[4.64,5.84,-.9,.045,-6.8,-3.7]);UP.cut(e,[4.6,5.84,-3.7,-.61,-9.32,-3.7])};

 const wh=[.93,.93,.92],pv=[1,.95,.86];
 UP.link=(s,t)=>{
  /* corridor end, before the steps */
  le={f:"pvc",b:.09,l:[[-22.7,3.1,0,1.2]]};un(le,"z",-1.42,-23.2,Xi,0,0,lo,1);un(le,"z",1.42,-23.2,Xi,0,0,lo,-1);Li(-23.25,Xi,-1.42,1.42,.02,R.marble,[1,1,1],1.2,1);ho(-23.2,Xi,-1.42,1.42,lo);
  Qt.box(-23.07,3.03,0,.05,.17,.42,{c:[.02,.6,.16],a:2});
  for(const k of[-1,1]){Ue(-22.8,k*1.52,.55,.1,-.38,lo)}
  /* stairwell to the sports hall */
  const L=le={f:"yel",b:.12,l:[[23.35,-.75,-5.4,1.25],[23.35,2.2,-8.6,1.3],[23.35,.3,-7.4,.7]]},w=(ax,c,a,b,y0,y1,d)=>un(L,ax,c,a,b,_t,Math.max(0,y0-_t),y1-_t,d);
  zn("z",DA,22.21,X0,_t,_t+2.1,1,15,es,9);zn("z",DB,22.21,X0,_t,_t+2.1,-1,15,es,9);ho(22.21,X0,DA,DB,_t+2.1);Li(22.1,X0,DA,DB,F0,R.lam,[1,1,1],1.35,1);
  Li(X0,X1,ZA-.02,ZS,F0,R.lam,[1,1,1],1.35,1);ho(X0,X1,ZH,ZS,-.61);
  w("x",X0,ZN,ZH,_t,.03,1);w("x",X0,ZH,DA,_t,-.61,1);w("x",X0,DB,ZS,_t,-.61,1);w("x",X0,DA,DB,_t+2.1,-.61,1);w("x",X1,ZN,ZH,_t,.03,-1);w("x",X1,ZH,ZS,_t,-.61,-1);w("z",ZS,X0,X1,_t,-.61,-1);
  zn("z",ZH,X0,X1,-.61,.03,-1,15,wh,9);vl("z",ZA,ZN,X0,X1,F0,.03,16,R.steps,[1,1,1]);
  for(const y of[.03,.12])Pt(X1-.05,_t+y,(ZA+ZS)/2,.05,.06,ZS-ZA,[.9,.9,.88]);
  hi(X1-.06,(F0+.03)/2+.86,(ZA+ZN)/2,Math.atan2(.03-F0,ZA-ZN),0,0,f=>f(0,0,0,.045,.045,$hy(ZA-ZN,.03-F0),[.55,.54,.5]));
  for(const[a,b]of[[DA-.07,DA],[DB,DB+.07]])Pt(22.18,_t,(a+b)/2,.05,2.17,b-a,bl);Pt(22.18,_t+2.1,(DA+DB)/2,.05,.07,DB-DA,bl);Tr(23.35,-.61,-5.5,0);
  /* railing around the opening in the hall floor */
  const rail=(x0,z0,x1,z1)=>{const n=Math.round($hy(x1-x0,z1-z0)/.16),dx=Math.abs(x1-x0),dz=Math.abs(z1-z0);for(const y of[.98,.14])Pt((x0+x1)/2,y,(z0+z1)/2,dx+.05,.05,dz+.05,wh);for(let i=0;i<=n;i++){const k=i/n,e=i===0||i===n;Pt(tt(x0,x1,k),.02,tt(z0,z1,k),e?.06:.018,e?1:.96,e?.06:.018,wh)}};
  rail(X1+.04,ZN,X1+.04,ZH+.04);rail(X0+.03,ZH+.04,X1+.04,ZH+.04);le=null;
  jn(s,["СПОРТ ЗААЛ"],"#2f6ea8","#ffffff",.95,.2,t.x+22.12,s.sy+_t+2.36,t.z+(DA+DB)/2,-Math.PI/2);
  /* colliders */
  Ue(X1+.09,(ZN+ZH)/2,.06,(ZH-ZN)/2+.05,-3.4,1);Ue(X1+.09,(ZH+ZS)/2,.06,(ZS-ZH)/2+.1,-3.4,-.3);Ue((X0+X1)/2,ZH+.05,.66,.05,0,1);Ue((X0+X1)/2,ZS+.08,.7,.06,-3.4,-.3);Ue((X0+X1)/2,ZN-.08,.7,.06,-3.4,-.62);
  Ue(22.5,(ZN+DA)/2,.27,(DA-ZN)/2,-3.4,-.2);Ue(22.5,(DB+ZS)/2,.27,(ZS-DB)/2,-3.4,-.2);
  
  const i=s.sy;
  s.plat({x:t.x+23.35,z:t.z-8.2,r:0,hx:.8,hz:2,hi:1,f:(p,q)=>{const Q=q-8.2;return Math.abs(p)>.75||Q>ZA||Q<ZN-.02?-1e9:i+tt(F0,.03,It((ZA-Q)/(ZA-ZN),0,1))}});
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
  const cc=[.42,.42,.41];Qt.box(22.62,-3.2,-3.98,.26,2.7,.7,{t:R.wall,c:w});zn("x",X1+.12,ZN-.12,ZS+.12,-3,-.55,1,R.concrete,cc,2.4);zn("z",ZN-.12,X0-.1,X1+.12,-3,-.55,-1,R.concrete,cc,2.4);zn("z",ZS+.12,X0-.4,X1+.12,-3,-.55,1,R.concrete,cc,2.4)};

 /* west hall: opening for the passage, wall between the art hall and the small gym, closed front door */
 UP.hallCut=(e,x,m,g)=>{UP.cut(e,[7.7,8.2,2.42,4.47,11.38,13.62]);e.box(0,0,2.35,2*x-2*g,6.4,.2,{t:R.wall,c:[.98,.98,.94]});e.box(0,0,2.235,2*x-2*g,1.5,.012,{c:A("#8fb3c8")})};
 UP.hallCol=(v,x,g,m)=>{v(x-g/2,-1.7,g/2,13.05,-3,6.4);v(x-g/2,14.25,g/2,.55,-3,6.4);v(x-g/2,12.5,g/2,1.2,-3,2.3);v(x-g/2,12.5,g/2,1.2,4.45,6.4);v(0,2.35,x,.12,-3,6.4)};
 /* Old saves can stand inside rooms that are now closed: bring the player back to the corridor or the front steps. */
 const pre=UP.pre;UP.pre=()=>{pre();const S=M.world&&M.world.sy;if(S===void 0||M.state!=="play"||z.car)return;const x=z.x+2.4,q=z.z+36,y=z.y-S;
  if(x>-5.9&&x<6.5&&q>-22.2&&q<-8.2&&y>-.4&&y<3.4){z.x=-2.4;z.z=-36;z.y=S+.05}else if(x>-41.6&&x<-26.3&&q>-9.9&&q<2&&y<-.3&&y>-1.6){z.x=-35;z.z=-29;z.y=M.world.floor(-35,-29,S)}};
}
