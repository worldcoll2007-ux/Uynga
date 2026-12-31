/* ===== Арена: гишгэлт. Шаланд хүрсэн хөл хөдлөхгүй тогтоно: алхам бүрийн буух цэгийг явж буй хурд, чигээс нь бодно.
   Аарцаг, хөл нь явж буй чиг рүүгээ, цээж нь бөмбөг рүүгээ харна. Зогсож байхдаа хөлөө зөөж эргэнэ. ===== */
{
 const S2=UP.S2,{D,Ath,Pose,Body,samp,path,mirror,mix,MASK,wr,ss,C}=S2,{qm,qn,ax4,ft4,qv}=S2.q,PI=Math.PI,SI=Math.sin,CO=Math.cos,mi=Math.min,mx=Math.max,ab=Math.abs,hy=Math.hypot,at=Math.atan2,sq=Math.sqrt,cl=(v,a,b)=>v<a?a:v>b?b:v;
 const A=Ath.prototype,LG=[[13,14,15,16],[17,18,19,20]],TY=.035,AY=.085,T1=new Pose,T2=new Pose,T3=new Pose,Q=new Float32Array(16),U=new Float32Array(4);
 const of=c=>{if(c.o===void 0){const s=(c.m.step||[]).find(e=>e[0]==="L");c.o=s?s[1]:0;c.L=hy(c.v[0],c.v[1])*c.T}return c.o},lp=(k,ph,P,m)=>{const c=C(k);samp(c,((ph+of(c))%1)*c.T,P);if(m)mirror(P);return P};
 /* бичлэгийн үйлдэлд хөл аль мөчид шаланд тогтож байгаа вэ */
 const con=S2.con=c=>{if(c.ct)return c.ct;const n=c.n,P=new Pose,b=new Body,o=[0,0,0],H=[[],[]];for(let i=0;i<n;i++){const t=i/D.fps;samp(c,t,P);path(c,t,o);b.fk(P,o[0],0,o[1],o[2],1);for(const L of[0,1]){const f=LG[L][2]*3,t5=LG[L][3]*3,X=b.X;H[L].push([X[f],X[f+1]-AY,X[f+2],X[t5],X[t5+1]-TY,X[t5+2]])}}
  return c.ct=H.map(h=>{const r=new Uint8Array(n);for(let i=0;i<n;i++){const a=h[mx(0,i-1)],e=h[mi(n-1,i+1)],dt=(mi(n-1,i+1)-mx(0,i-1))/D.fps||1,v=mi(hy(e[0]-a[0],e[2]-a[2]),hy(e[3]-a[3],e[5]-a[5]))/dt;r[i]=mi(h[i][1],h[i][4])<.05&&v<.95?1:0}
   for(const[v,m]of[[0,3],[1,3]])for(let i=1;i<n-1;){if(r[i]!==v){i++;continue}let j=i;while(j<n&&r[j]===v)j++;if(j<n&&j-i<m&&r[i-1]!==v)for(let k=i;k<j;k++)r[k]=1-v;i=j}return r})};

 /* аарцагийг a өнцгөөр эргүүлж, цээжийг буцааж харуулна */
 const yaw=(P,a)=>{if(ab(a)<.004)return;const q=P.q;ax4(U,0,0,1,0,a);qm(Q,0,U,0,q,0);for(let e=0;e<4;e++)q[e]=Q[e];const c=CO(a),s=SI(a),x=P.p[0],z=P.p[2];P.p[0]=x*c+z*s;P.p[2]=-x*s+z*c;
  /* 1, 2-р үе: дэлхийн босоо тэнхлэгээр буцаана */Q[8]=q[0];Q[9]=q[1];Q[10]=q[2];Q[11]=q[3];for(const[j,k]of[[1,.50],[2,.44]]){ax4(U,0,0,1,0,-a*k);/* inv(G)*Y*G*q */Q[0]=-Q[8];Q[1]=-Q[9];Q[2]=-Q[10];Q[3]=Q[11];qm(Q,4,Q,0,U,0);qm(Q,0,Q,4,Q,8);qm(Q,4,Q,0,q,j*4);for(let e=0;e<4;e++)q[j*4+e]=Q[4+e];qn(q,j*4);qm(Q,0,Q,8,q,j*4);Q[8]=Q[0];Q[9]=Q[1];Q[10]=Q[2];Q[11]=Q[3]}};

 /* гүйхэд гар савлах: аль нэг гарыг биеийн хажуугийн тэнхлэгээр a өнцгөөр (+ хойш) */
 const swing=(P,L,a)=>{if(ab(a)<.004)return;const q=P.q,k=L?5:9;qm(Q,0,q,0,q,4);qm(Q,4,Q,0,q,8);qm(Q,8,Q,4,q,k*4);ax4(U,0,1,0,0,a);Q[0]=-Q[8];Q[1]=-Q[9];Q[2]=-Q[10];Q[3]=Q[11];qm(Q,4,Q,0,U,0);qm(Q,0,Q,4,Q,8);qm(Q,4,Q,0,q,(k+1)*4);for(let e=0;e<4;e++)q[(k+1)*4+e]=Q[4+e];qn(q,(k+1)*4)};

 /* хурдан гүйхдээ явж буй чиг рүүгээ эргэнэ */
 const mv0=A.move;A.move=function(dt){if(this.pm)return mv0.call(this,dt);const f=this.fw,sp=this.sp;if(f===null||f===void 0||sp<.5)this.rn5=0;else{const a=ab(wr(at(this.vx,this.vz)-f)),df=this.st==="def";if(this.rn5){if(sp<2.3||a<1.25)this.rn5=0}else if(sp>(df?3.5:2.9)&&a>(df?1.9:1.6))this.rn5=1}if(this.rn5)this.fw=null;mv0.call(this,dt);this.fw=f};

 /* доод бие: аарцаг, хөл, нурууны хэсэг */const LOWM=Float32Array.from({length:21},(_,j)=>j===0?1:j===1?.55:j===2?.2:j>12?1:0);
 /* ---------- биеийн байрлал: алхаа, гүйлт, хажуу алхаа, ухралт ---------- */
 A.loco=function(dt,P){const w=this.w,c=CO(w),s=SI(w),S=this.s,sp=this.sp,e=sp/S,lf=this.vx*s+this.vz*c,ls=this.vx*c-this.vz*s,df=this.st==="def",ball=this.ball,dsp=hy(this.dx,this.dz);this.it+=dt;const dir=sp>.05?at(ls,lf):0,ad=ab(dir);
  if(this.bk5){if(ad<1.45)this.bk5=0}else if(ad>1.92&&sp>.2)this.bk5=1;const bk=this.bk5,rel=bk?wr(dir-PI):dir;
  const top=df?2.15:ball?1.8:1.3;let wS=ss(top+.7,top-.3,e)*ss(.42,1.0,ab(rel));const lim=bk?.90:1.10,hT=cl(rel,-lim,lim)*(1-wS)*ss(.12,.7,sp);const h0=this.hy5||0;this.hy5=h0+(hT-h0)*(1-Math.exp(-dt*9));const r2=rel-this.hy5;wS=mx(wS,ss(.40,1.25,ab(r2)));this.wS5=(this.wS5||0)+(wS-(this.wS5||0))*(1-Math.exp(-dt*12));wS=this.wS5;
  const run=ball?"drun":"run",v1=1.53,v2=3.05,v3=ball?5.05:5.24;let k1="walk",k2="jog",m=cl((e-v1)/(v2-v1),0,1);if(e>v2){k1="jog";k2=run;m=cl((e-v2)/(v3-v2),0,1)}of(C(k1));of(C(k2));const Lf=C(k1).L*(1-m)+C(k2).L*m;
  const wB=bk?1-wS:0,wF=bk?0:1-wS,rF=cl(e/mx(.5,Lf),.92,1.72),rB=cl(.92+.27*(e-1),.88,1.6),rS=cl(1.45+.46*e,1.45,2.45),rate=wF*rF+wB*rB+wS*rS,dF=.62-.34*ss(1.5,5.0,e),dB=.62-.18*ss(1.2,3.4,e),dS=.60-.10*ss(1,3,e);this.gr=rate;this.gd=wF*dF+wB*dB+wS*dS;this.gF=wF+wB;
  /* хөдөлж эхлэх: хоцорсон хөл нь урагшилна, хажуу тийш бол түрүүлсэн хөл нь */
  if(this.mv5){if(sp<.18&&dsp<.15)this.mv5=0}else if(sp>.34||dsp>.6){this.mv5=1;const g=this.gf;if(g){const X=sp>.2?this.vx:this.dx,Z=sp>.2?this.vz:this.dz,q=i=>(g[i].X-this.x)*X+(g[i].Z-this.z)*Z,i=(q(0)<q(1))===(wS<.5)?0:1;this.ph=i?(this.gd+.5)%1:this.gd}}
  if(this.mv5)this.ph=(this.ph+rate*dt)%1;const ph=this.ph;
  if(this.sn&&this.stand)this.stand(dt,T3);else samp(C(this.st),this.it*(df?.8:1),T3);this.hI=T3.p[1];
  if(bk)lp(ball?"bdrib":"back",ph,P);else{lp(k1,ph,P);if(m>.01)mix(P,lp(k2,ph,T1),m);if(!ball&&e<v2){lp("jog",ph,T1);mix(P,T1,(1-m)*.9*ss(1.2,2.2,e),MASK.arms)}if(!ball){const A5=(.13+.17*ss(1,2.8,e))*(1-ss(3.6,5,e))*ss(.3,1,e),g=ph*2*PI;swing(P,1,-A5*CO(g-1.7)-.10);swing(P,0,A5*CO(g-1.7)-.10)}}
  if(wS>.01){const sd=ball&&e<2.4?"sdrib":"slide",mr=sd==="slide"?ls>0:ls<0;lp(sd,ph,T2,mr);/* бага хурдад дүүлэхгүй */T2.p[1]+=(this.hI-T2.p[1])*.75*ss(2.8,1.2,e);mix(P,T2,wS,df||ball?void 0:LOWM)}
  const wI=1-ss(.10,.80,sp);const lo=this.lo5=(this.lo5??.3)+((this.lo??.35)-(this.lo5??.3))*(1-Math.exp(-dt*5));
  /* хүлээж зогсохдоо бага сууна, бөмбөг ойртоход доошилно */if(df){const u=.225*(1-lo);if(!this.sn)T3.p[1]+=u;P.p[1]+=u*.45*wS}
  if(wI>.001)mix(P,T3,wI);
  if(df&&wI<.99)mix(P,T3,(1-wI)*.85*ss(4.3,2.7,e),MASK.up);else if(ball&&wI<.99){/* дрибл: цээж нь урагш, доогуур */mix(P,T3,(1-wI)*.60*ss(4.6,2.4,e),MASK.up);P.p[1]-=.045*(1-wI)*ss(4.8,2.6,e)*(.5+.5*(this.low||0))}
  yaw(P,this.hy5*(1-wI))};

 /* ---------- хөл ---------- */
 const nf=()=>({on:0,x:0,z:0,w:0,X:0,Y:TY,Z:0,W:0,lx:0,lz:0,lw:0,s0:0,sw:0,st:0,t:0,T:.2,ox:0,oz:0,ow:0,ot:9,oT:.2,c:0,m:-1,er:0,fl:0,a:new Float32Array(3),d:new Float32Array(9)}),G0=new Float32Array(16),LD=[0,0];
 /* t секундын дараа буух цэг */
 A.land=function(t,i,o){const S=this.s,R1=this.gr,Dy=this.gd,ex=this.dx-this.vx,ez=this.dz-this.vz,l=hy(ex,ez),q=this.pm?0:l>.01?mi(1,this.ac*t/l):0,vx=this.vx+ex*q,vz=this.vz+ez*q,v=hy(vx,vz),e=v/S,half=mi(.60*S,v*Dy/R1*(.49-.155*ss(1.8,4.8,e))),y5=this.rw+(this.hy5||0),wS=this.wS5||0,F=this.gF||0,wd=(wS*(.225+.052*mi(2.6,e))+(1-wS)*(.13-.065*ss(1,3.6,e)))*S*(i?-1:1);
  o[0]=this.x+(this.vx+vx)*.5*t+CO(y5)*wd+(v>.05?vx/v*half:0)-this.lean[0]*.0060*S;o[1]=this.z+(this.vz+vz)*.5*t-SI(y5)*wd+(v>.05?vz/v*half:0)-this.lean[1]*.0060*S;return o};
 A.feet=function(dt){const b=this.b,X=b.X,Gq=b.G,S=this.s,a=this.act,g=this.gf||(this.gf=[nf(),nf()]),far=!this.gk||!(hy(this.x-this.gx,this.z-this.gz)<1.1);this.gk=1;this.gx=this.x;this.gz=this.z;let drop=0;
  /* аарцгийн чиглэл (зүүн, баруун түнхээр); хэвтээ биш бол их биеийнх */const hx=X[39]-X[51],hz=X[41]-X[53],hl=hy(hx,hz),R0=hl>.07*S?at(-hz,hx):this.rw,s0=SI(R0),c0=CO(R0);
  const cn=a?con(a.c):null,fi=a?mi(a.c.n-1,Math.round(a.t*D.fps)):0,mv=!a&&this.mv5,md=a?1e3+(this.an||0):mv?1:0,Dy=this.gd||.6,ph=this.ph,ML=(D.len.th+D.len.sh)*S*.992,e5=this.sp/S;
  for(let i=0;i<2;i++){const F=g[i],O=g[1-i],L=LG[i],h=L[0]*3,f=L[2]*3,t=L[3]*3,dx=X[t]-X[f],dy=X[t+1]-X[f+1],dz=X[t+2]-X[f+2],l=hy(dx,dy,dz)||.1,px=X[t],py=X[t+1],pz=X[t+2],yw=R0+Math.asin(cl((dx*c0-dz*s0)/l,-1,1)),p0=at(-dy,dx*s0+dz*c0);let x=px,y=py,z=pz,w=yw,fl=0,cw=0;
   if(far){F.on=F.sw=F.st=0;F.ot=9;F.X=px;F.Z=pz;F.W=yw;F.Y=py;F.c=0}
   if(F.m!==md){/* алхаа, үйлдэл солигдоход хөл байгаа газраасаа үргэлжилнэ */if(a){F.st=F.sw=0;if(!F.on){F.ox=F.X-px;F.oz=F.Z-pz;F.ow=wr(F.W-yw);F.ot=0;F.oT=cl(hy(F.ox,F.oz)*.6,.12,.24)}}else if(F.m>=1e3){F.sw=F.st=0}F.m=md}
   if(a){const k=cn[a.m?1-i:i][fi],d=hy(F.x-px,F.z-pz);if(F.on&&(!k||d>.40*S)){F.on=0;F.ox=F.x-px;F.oz=F.z-pz;F.ow=wr(F.w-yw);F.ot=0;F.oT=cl(d*.6,.12,.24)}if(!F.on){F.ot+=dt;const u=cl(F.ot/F.oT,0,1),q=1-u*u*(3-2*u),l5=hy(F.ox,F.oz);x=px+F.ox*q;z=pz+F.oz*q;w=yw+F.ow*q;y=mx(TY*S,py)+.09*S*SI(PI*u)*ss(.10,.40,l5);if(k&&(u>=1||l5*q<.26*S)&&py<(TY+.06)*S){F.on=1;F.x=x;F.z=z;F.w=w}}
     if(F.on){x=F.x;z=F.z;w=F.w;y=TY*S+mx(0,py-TY*S)*(1-F.c);cw=1;fl=ss(.12,.05,X[f+1]/S-AY)}}
   else if(mv){const q=(ph+(i?.5:0))%1;
     if(!F.st&&q<Dy){if(!F.on){F.on=1;F.sw=0;F.x=F.X;F.z=F.Z;F.w=F.W}/* хэт хоцорсон бол түргэн нэг алхам */const d=hy(F.x-X[h],F.z-X[h+2]);if(d>(.62+.10*ss(2,5,e5))*S||ab(wr(F.w-yw))>1.15){F.st=1;F.t=0;F.T=.17;F.on=0;F.lx=F.x;F.lz=F.z;F.lw=F.w}}
     if(F.st){F.t+=dt/F.T;const k=mi(1,F.t),e=k*k*(3-2*k);this.land((1-k)*F.T,i,LD);x=F.lx+(LD[0]-F.lx)*e;z=F.lz+(LD[1]-F.lz)*e;w=F.lw+wr(yw-F.lw)*e;y=TY*S+.09*S*SI(PI*k);fl=.8;if(k>=1){F.st=0;F.on=1;F.sw=0;F.x=x;F.z=z;F.w=w}}
     else if(q<Dy){x=F.x;z=F.z;w=F.w;y=TY*S;cw=1;const u=q/Dy;fl=mx(this.wS5||0,(.7+.3*ss(0,.2,u))*ss(.96,.55,u))}
     else{const s1=(q-Dy)/(1-Dy);if(!F.sw){F.sw=1;F.on=0;F.s0=mi(.7,s1);F.ox=F.X-px;F.oz=F.Z-pz;F.lw=F.W}const k=cl((s1-F.s0)/(1-F.s0),0,1),e=k*k*(3-2*k);this.land((1-s1)*(1-Dy)/this.gr,i,LD);{const u=1-ss(0,.62,k),q5=ss(.42,1,k);x=px+F.ox*u;z=pz+F.oz*u;x+=(LD[0]-x)*q5;z+=(LD[1]-z)*q5}w=F.lw+wr(yw-F.lw)*e;const hc=mx(0,py/S-TY)*(this.gF||0)*ss(1,.78,s1)*ss(0,.14,s1);y=TY*S+S*mx(hc,(.045+.020*e5)*SI(PI*s1));fl=ss(.72,1,s1)*.7}}
   else{/* зогсоо: байрнаасаа холдвол, эсвэл бие эргэвэл хөлөө зөөнө */if(F.sw&&!F.st){F.sw=0;F.on=0;F.st=1;F.t=0;F.T=.24;F.lx=F.X;F.lz=F.Z;F.lw=F.W}if(!F.on&&!F.st){F.on=1;F.x=F.X;F.z=F.Z;F.w=F.W}const er=hy(F.x-px,F.z-pz)/S,ey=ab(wr(F.w-yw));F.er=F.st?0:er+ey*.22;if(F.on&&!O.st&&!O.sw&&(er>.14||ey>.50)&&F.er>=O.er-.03){F.on=0;F.st=1;F.t=0;F.T=cl(.31-.12*er-.06*ey,.16,.30);F.lx=F.x;F.lz=F.z;F.lw=F.w;F.e0=er}
     if(F.st){F.t+=dt/F.T;const k=mi(1,F.t),e=k*k*(3-2*k);x=F.lx+(px-F.lx)*e;z=F.lz+(pz-F.lz)*e;w=F.lw+wr(yw-F.lw)*e;y=TY*S+S*(.035+.12*mi(.5,F.e0||.2))*SI(PI*k);if(k>=1){F.st=0;F.on=1;F.x=x;F.z=z;F.w=w}}else{x=F.x;z=F.z;w=F.w;y=TY*S;cw=1}fl=1}
   F.X=x;F.Y=y;F.Z=z;F.W=w;F.c+=cl(cw-F.c,-dt*14,dt*18);
   F.fl=far?fl:F.fl+(fl-F.fl)*mi(1,dt*20);const pf=Math.asin(cl((AY-TY)*S/l,-1,1)),p=p0+(pf-p0)*F.fl,cp=CO(p),tx=SI(w)*cp,ty=-SI(p),tz=CO(w)*cp;F.a[0]=x-tx*l;F.a[1]=mx(.072*S,y-ty*l);F.a[2]=z-tz*l;F.d[0]=dx/l;F.d[1]=dy/l;F.d[2]=dz/l;F.d[3]=tx;F.d[4]=ty;F.d[5]=tz;F.l=l;/* өсгий өргөгдөхөд хурууны хэсэг шаланд хавтгай үлдэнэ */const p2=p-mx(0,p-pf)*F.c,c2=CO(p2);F.d[6]=SI(w)*c2;F.d[7]=-SI(p2);F.d[8]=CO(w)*c2;
   if(F.c>.05){const dh=hy(X[h]-F.a[0],X[h+2]-F.a[2]),q=dh<ML*.97?F.a[1]+sq(ML*ML-dh*dh):F.a[1]+ML*.243;drop=mx(drop,(X[h+1]-q)*F.c)}}
  /* хөл хүрэхгүй бол аарцаг доошилно */const d0=this.dp5||0;drop=mi(drop,.30*S);this.dp5=d0+(drop-d0)*(1-Math.exp(-dt*(drop>d0?26:9)));if(this.dp5>.001)for(let j=0;j<21;j++)X[j*3+1]-=this.dp5;
  const y5=this.rw+(this.hy5||0);for(let i=0;i<2;i++){const F=g[i],L=LG[i],f=L[2],t=L[3];for(let e=0;e<4;e++){G0[e]=Gq[f*4+e];G0[4+e]=Gq[t*4+e]}b.limb(L[0],L[1],f,L,F.a[0],F.a[1],F.a[2],1,SI(y5),0,CO(y5),.12);ft4(U,F.d[0],F.d[1],F.d[2],F.d[3],F.d[4],F.d[5]);qm(Gq,f*4,U,0,G0,0);ft4(U,F.d[0],F.d[1],F.d[2],F.d[6],F.d[7],F.d[8]);qm(Gq,t*4,U,0,G0,4);for(let e=0;e<3;e++)X[t*3+e]=X[f*3+e]+F.d[3+e]*F.l}};
 const ALL=Array.from({length:21},(_,j)=>j);
 A.bones=function(dt){const b=this.b,P=this.P;b.fk(P,this.x,0,this.z,this.rw,this.s);const lx=cl(this.lean[0]*.0125,-.19,.19),lz=cl(this.lean[1]*.0125,-.19,.19),ll=hy(lx,lz);if(ll>.008){/* хурдсах, зогсох, эргэхдээ бүх биеэрээ нална */ax4(U,0,lz/ll,0,-lx/ll,ll*.55);b.turn(0,U[0],U[1],U[2],U[3],ALL);b.bend(lz/ll,0,-lx/ll,ll*.5)}this.feet(dt);if(this.lk)b.look(this.lk[0],this.lk[1],this.lk[2],this.lkk??.8)};
 /* ---------- гар ----------
    Нэг кадрт үсрэхгүй: цээжтэй харьцуулсан эргэлтийн хурдыг хязгаарлана (тохой эргэх, бөмбөг барих агшинд) */
 const hd0=A.hands,R5=new Float32Array(8),V5=new Float32Array(3);A.hands=function(dt){hd0.call(this,dt);const b=this.b,G=b.G,X=b.X,s=b.s,q=this.aq5||(this.aq5=new Float32Array(24)),far=!this.ak5||!(hy(this.x-this.ax5,this.z-this.az5)<1.1);this.ak5=1;this.ax5=this.x;this.az5=this.z;if(dt<=0)return;
  const lm=(this.act?.60:.29)*mi(3,dt*60),OF=D.off;for(const L of[1,0]){let ch=0;const u=L?6:10;for(let n=0;n<3;n++){const i=(u+n)*4,o=((L?0:3)+n)*4;Q[0]=-G[8];Q[1]=-G[9];Q[2]=-G[10];Q[3]=G[11];qm(R5,0,Q,0,G,i);if(!far){let d=R5[0]*q[o]+R5[1]*q[o+1]+R5[2]*q[o+2]+R5[3]*q[o+3];if(d<0){for(let e=0;e<4;e++)R5[e]*=-1;d=-d}const th=2*Math.acos(mi(1,d));if(th>lm){const k=lm/th,a=th*.5,z=SI(a),p=SI((1-k)*a)/z,r=SI(k*a)/z;for(let e=0;e<4;e++)R5[e]=q[o+e]*p+R5[e]*r;qn(R5,0);qm(Q,4,G,8,R5,0);for(let e=0;e<4;e++)G[i+e]=Q[4+e];ch=1}}for(let e=0;e<4;e++)q[o+e]=R5[e]}
   if(ch)for(const j of[u+1,u+2]){const p=j-1;qv(G,p*4,OF[j*3]*s,OF[j*3+1]*s,OF[j*3+2]*s,V5,0);for(let e=0;e<3;e++)X[j*3+e]=X[p*3+e]+V5[e]}}};
}
