/* ===== Арена: тамирчны яс, бичсэн хөдөлгөөн, гар хөлийн байрлал.
   Хөдөлгөөн нь CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu) бичлэгээс гаралтай. ===== */
{
 const S2=UP.S2={},mi=Math.min,mx=Math.max,PI=Math.PI,SI=Math.sin,CO=Math.cos,cl=(v,a,b)=>v<a?a:v>b?b:v,sq=Math.sqrt;
 const NJ=21,NB=31,W=128,ROWS=40;S2.NJ=NJ;S2.NB=NB;S2.W=W;S2.ROWS=ROWS;
 const D=S2.D={ready:0,clips:{}};
 /* ---------- файл: нэг удаа татаж задална ---------- */
 let ld=null;S2.load=(url)=>ld||(ld=(async()=>{const r=await fetch(url||UP.sportUrl||"sport.bin");if(!r.ok)throw Error("sport "+r.status);const z=await r.arrayBuffer();let b;if(typeof DecompressionStream==="function"){b=await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()}else{b=S2.inflate(new Uint8Array(z)).slice().buffer}
  const n=new DataView(b).getUint32(0,!0),h=D.h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n;D.at=(T,q)=>new T(b,o+q[0],q[1]/T.BYTES_PER_ELEMENT);D.J=h.joints;D.par=h.joints.map(j=>j[1]);D.off=new Float32Array(h.joints.flatMap(j=>j[2]));D.IX={};h.bones.forEach((k,i)=>D.IX[k]=i);D.fps=h.fps;
  const k=h.lo;D.len={ua:Math.abs(D.off[D.IX.farmL*3]),fa:Math.abs(D.off[D.IX.handL*3]),th:Math.hypot(...h.joints[D.IX.shinL][2]),sh:Math.hypot(...h.joints[D.IX.footL][2])};for(const c in h.clips){const m=h.clips[c];D.clips[c]={k:c,n:m.n,loop:m.loop||0,v:m.v||[0,0],T:(m.n-1)/h.fps,q:D.at(Uint32Array,m.q),p:D.at(Int16Array,m.p),c:m.c?D.at(Int16Array,m.c):null,m}}
  D.ready=1;return D})().catch(e=>{ld=null;throw e}));

 /* ---------- кватернион ---------- */
 const qm=(o,i,a,j,b,k)=>{const x=a[j],y=a[j+1],z=a[j+2],w=a[j+3],X=b[k],Y=b[k+1],Z=b[k+2],Q=b[k+3];o[i]=w*X+x*Q+y*Z-z*Y;o[i+1]=w*Y-x*Z+y*Q+z*X;o[i+2]=w*Z+x*Y-y*X+z*Q;o[i+3]=w*Q-x*X-y*Y-z*Z},qn=(o,i)=>{const l=1/(sq(o[i]*o[i]+o[i+1]*o[i+1]+o[i+2]*o[i+2]+o[i+3]*o[i+3])||1);o[i]*=l;o[i+1]*=l;o[i+2]*=l;o[i+3]*=l};
 const qv=(q,i,x,y,z,o,k)=>{const a=q[i],b=q[i+1],c=q[i+2],w=q[i+3],X=2*(b*z-c*y),Y=2*(c*x-a*z),Z=2*(a*y-b*x);o[k]=x+w*X+b*Z-c*Y;o[k+1]=y+w*Y+c*X-a*Z;o[k+2]=z+w*Z+a*Y-b*X};
 const ax4=(o,i,x,y,z,a)=>{const s=SI(a/2);o[i]=x*s;o[i+1]=y*s;o[i+2]=z*s;o[i+3]=CO(a/2)};
 /* a чигийг b чиг рүү эргүүлэх хамгийн богино эргэлт */
 const ft4=(o,ax,ay,az,bx,by,bz)=>{const la=1/(Math.hypot(ax,ay,az)||1),lb=1/(Math.hypot(bx,by,bz)||1);ax*=la;ay*=la;az*=la;bx*=lb;by*=lb;bz*=lb;const c=ax*bx+ay*by+az*bz;if(c<-.9999){o[0]=0;o[1]=1;o[2]=0;o[3]=0;return}o[0]=ay*bz-az*by;o[1]=az*bx-ax*bz;o[2]=ax*by-ay*bx;o[3]=1+c;qn(o,0)};
 S2.q={qm,qn,qv,ax4,ft4};

 /* ---------- поз: q 21 үений орчуулсан эргэлт, p аарцаг ---------- */
 class Pose{constructor(){this.q=new Float32Array(NJ*4);this.p=new Float32Array(3)}copy(a){this.q.set(a.q);this.p.set(a.p);return this}}
 S2.Pose=Pose;
 const S7=.70711*2/1023,un=(w,o,i)=>{const k=w>>>30,a=(w>>>20&1023)*S7-.70711,b=(w>>>10&1023)*S7-.70711,c=(w&1023)*S7-.70711,d=sq(mx(0,1-a*a-b*b-c*c));k===0?(o[i]=d,o[i+1]=a,o[i+2]=b,o[i+3]=c):k===1?(o[i]=a,o[i+1]=d,o[i+2]=b,o[i+3]=c):k===2?(o[i]=a,o[i+1]=b,o[i+2]=d,o[i+3]=c):(o[i]=a,o[i+1]=b,o[i+2]=c,o[i+3]=d)};
 const U0=new Float32Array(4),U1=new Float32Array(4);
 /* агшны поз; давтагддаг хөдөлгөөн тойрно */
 S2.samp=(c,t,o)=>{let f=t*D.fps;const N=c.n-1;if(c.loop){f%=N;f<0&&(f+=N)}else f=cl(f,0,N-1e-4);const i=mi(N-1,f|0),w=f-i,n=c.n,q=o.q;for(let j=0;j<NJ;j++){un(c.q[j*n+i],U0,0);un(c.q[j*n+i+1],U1,0);const s=U0[0]*U1[0]+U0[1]*U1[1]+U0[2]*U1[2]+U0[3]*U1[3]<0?-w:w,k=j*4;for(let e=0;e<4;e++)q[k+e]=U0[e]*(1-w)+U1[e]*s;qn(q,k)}for(let e=0;e<3;e++)o.p[e]=(c.p[e*n+i]*(1-w)+c.p[e*n+i+1]*w)/8000;return o};
 /* газар дээрх зам: x, z, эргэлт */
 S2.path=(c,t,o)=>{const f=cl(t*D.fps,0,c.n-1.001),i=f|0,w=f-i,n=c.n,p=c.c;if(!p){o[0]=c.v[0]*t;o[1]=c.v[1]*t;o[2]=0;return o}for(let e=0;e<3;e++)o[e]=(p[e*n+i]*(1-w)+p[e*n+i+1]*w)/(e<2?4000:8000);return o};
 const PR=[0,1,2,3,4,9,10,11,12,5,6,7,8,17,18,19,20,13,14,15,16],TM=new Float32Array(NJ*4);
 S2.mirror=o=>{const q=o.q;TM.set(q);for(let j=0;j<NJ;j++){const a=PR[j]*4,k=j*4;q[k]=TM[a];q[k+1]=-TM[a+1];q[k+2]=-TM[a+2];q[k+3]=TM[a+3]}o.p[0]=-o.p[0];return o};
 /* b-г w жингээр нэмнэ; m: үе бүрийн жин */
 S2.mix=(a,b,w,m)=>{if(w<=0)return a;const q=a.q,r=b.q;for(let j=0;j<NJ;j++){const v=m?w*m[j]:w;if(v<=0)continue;const k=j*4,s=q[k]*r[k]+q[k+1]*r[k+1]+q[k+2]*r[k+2]+q[k+3]*r[k+3]<0?-v:v,u=1-v;for(let e=0;e<4;e++)q[k+e]=q[k+e]*u+r[k+e]*s;qn(q,k)}const v=m?w*m[0]:w;for(let e=0;e<3;e++)a.p[e]+=(b.p[e]-a.p[e])*v;return a};
 S2.MASK={up:Float32Array.from({length:NJ},(_,j)=>j===0?0:j===1?.35:j===2?.7:j<13?1:0),arms:Float32Array.from({length:NJ},(_,j)=>j>=5&&j<13?1:0),aR:Float32Array.from({length:NJ},(_,j)=>j>=9&&j<13?1:0),aL:Float32Array.from({length:NJ},(_,j)=>j>=5&&j<9?1:0),legs:Float32Array.from({length:NJ},(_,j)=>j===0||j>12?1:0)};

 /* ---------- тооцсон бие: G дэлхийн эргэлт, X байрлал; дараа нь гар, хөл, толгойг зүйл рүү нь хүргэнэ ---------- */
 const Q=new Float32Array(8),V=new Float32Array(9);
 class Body{constructor(){this.G=new Float32Array(NJ*4);this.X=new Float32Array(NJ*3);this.fl=[.18,.18];this.fr=[.18,.18];this.s=1;this.th=[0,0]}
  /* x,y,z газар дээрх цэг, w эргэлт, s өндрийн харьцаа */
  fk(o,x,y,z,w,s=1){const{G,X}=this,par=D.par,off=D.off,q=o.q;this.s=s;ax4(Q,0,0,1,0,w);qm(G,0,Q,0,q,0);const c=CO(w),n=SI(w),p=o.p;X[0]=x+(c*p[0]+n*p[2])*s;X[1]=y+p[1]*s;X[2]=z+(-n*p[0]+c*p[2])*s;for(let j=1;j<NJ;j++){const a=par[j];qm(G,j*4,G,a*4,q,j*4);qv(G,a*4,off[j*3]*s,off[j*3+1]*s,off[j*3+2]*s,V,0);X[j*3]=X[a*3]+V[0];X[j*3+1]=X[a*3+1]+V[1];X[j*3+2]=X[a*3+2]+V[2]}return this}
  /* j үеэс доошхийг эргүүлнэ: q дэлхийн эргэлт */
  turn(j,qx,qy,qz,qw,sub){const{G,X}=this,x=X[j*3],y=X[j*3+1],z=X[j*3+2];U0[0]=qx;U0[1]=qy;U0[2]=qz;U0[3]=qw;for(const k of sub){qm(Q,0,U0,0,G,k*4);G[k*4]=Q[0];G[k*4+1]=Q[1];G[k*4+2]=Q[2];G[k*4+3]=Q[3];if(k===j)continue;qv(U0,0,X[k*3]-x,X[k*3+1]-y,X[k*3+2]-z,V,0);X[k*3]=x+V[0];X[k*3+1]=y+V[1];X[k*3+2]=z+V[2]}}
  /* хоёр яст мөч: үзүүрийг нь зорилтот цэгт хүргэнэ. k 0..1 */
  limb(a,b,c,sub,tx,ty,tz,k=1,px=0,py=0,pz=0,pk=0){const X=this.X,A=a*3,E=b*3,C=c*3,ax=X[A],ay=X[A+1],az=X[A+2];if(k<1){tx=X[C]+(tx-X[C])*k;ty=X[C+1]+(ty-X[C+1])*k;tz=X[C+2]+(tz-X[C+2])*k}
   const l1=Math.hypot(X[E]-ax,X[E+1]-ay,X[E+2]-az),l2=Math.hypot(X[C]-X[E],X[C+1]-X[E+1],X[C+2]-X[E+2]);let dx=tx-ax,dy=ty-ay,dz=tz-az,d=Math.hypot(dx,dy,dz)||1e-4;dx/=d;dy/=d;dz/=d;const g=cl(d,Math.abs(l1-l2)+.01,(l1+l2)*.998),h=(l1*l1-l2*l2+g*g)/(2*g),r=sq(mx(0,l1*l1-h*h));
   let ex=X[E]-ax,ey=X[E+1]-ay,ez=X[E+2]-az;const mxl=Math.hypot(X[C]-ax,X[C+1]-ay,X[C+2]-az)||1,t=((X[C]-ax)*ex+(X[C+1]-ay)*ey+(X[C+2]-az)*ez)/mxl;ex-=(X[C]-ax)/mxl*t;ey-=(X[C+1]-ay)/mxl*t;ez-=(X[C+2]-az)/mxl*t;ex+=px*pk;ey+=py*pk;ez+=pz*pk;let q=ex*dx+ey*dy+ez*dz;ex-=q*dx;ey-=q*dy;ez-=q*dz;q=Math.hypot(ex,ey,ez);if(q<1e-4){ex=-dz;ey=0;ez=dx;q=Math.hypot(ex,ey,ez)||1}ex/=q;ey/=q;ez/=q;
   const mX=ax+dx*h+ex*r,mY=ay+dy*h+ey*r,mZ=az+dz*h+ez*r;ft4(U1,X[E]-ax,X[E+1]-ay,X[E+2]-az,mX-ax,mY-ay,mZ-az);this.turn(a,U1[0],U1[1],U1[2],U1[3],sub);ft4(U1,X[C]-X[E],X[C+1]-X[E+1],X[C+2]-X[E+2],ax+dx*g-X[E],ay+dy*g-X[E+1],az+dz*g-X[E+2]);this.turn(b,U1[0],U1[1],U1[2],U1[3],sub.slice(1))}
  /* алганы төв, алганы чиг */
  palm(L,o,i=0,d=.095,h=.022){const j=L?8:12,s=this.s;qv(this.G,j*4,(L?d:-d)*s,-h*s,0,o,i);o[i]+=this.X[j*3];o[i+1]+=this.X[j*3+1];o[i+2]+=this.X[j*3+2];return o}
  /* алгыг цэгт хүргэнэ; (nx,ny,nz) алганы харах чиг, (fx,fy,fz) хурууны чиг */
  hand(L,x,y,z,k,nx,ny,nz,fx,fy,fz,ok=1,px=0,py=0,pz=0,pk=0){const j=L?8:12,G=this.G,X=this.X,s=this.s;
   if(nx!==void 0&&ok>0){let l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;let q=fx*nx+fy*ny+fz*nz;fx-=q*nx;fy-=q*ny;fz-=q*nz;l=Math.hypot(fx,fy,fz)||1;fx/=l;fy/=l;fz/=l;/* гарын тэнхлэг: x хуруу (баруунд -x), y алганы ар тал */const Xx=L?fx:-fx,Xy=L?fy:-fy,Xz=L?fz:-fz,Yx=-nx,Yy=-ny,Yz=-nz,Zx=Xy*Yz-Xz*Yy,Zy=Xz*Yx-Xx*Yz,Zz=Xx*Yy-Xy*Yx;m2q(U0,Xx,Yx,Zx,Xy,Yy,Zy,Xz,Yz,Zz);const w=ok*k,i=j*4,sg=G[i]*U0[0]+G[i+1]*U0[1]+G[i+2]*U0[2]+G[i+3]*U0[3]<0?-w:w;for(let e=0;e<4;e++)G[i+e]=G[i+e]*(1-w)+U0[e]*sg;qn(G,i)}
   this.palm(L,V,3);const wx=X[j*3]+x-V[3],wy=X[j*3+1]+y-V[4],wz=X[j*3+2]+z-V[5],g0=[G[j*4],G[j*4+1],G[j*4+2],G[j*4+3]];L?this.limb(6,7,8,[6,7,8],wx,wy,wz,k,px,py,pz,pk):this.limb(10,11,12,[10,11,12],wx,wy,wz,k,px,py,pz,pk);G.set(g0,j*4)}
  foot(L,x,y,z,k){L?this.limb(13,14,15,[13,14,15,16],x,y,z,k):this.limb(17,18,19,[17,18,19,20],x,y,z,k)}
  /* толгой, хүзүүг цэг рүү харуулна */
  look(x,y,z,k=.8,lim=1.15){const X=this.X,G=this.G;let dx=x-X[12],dy=y-X[13]-.08,dz=z-X[14];/* доошоо 27°, дээшээ 65°-аас илүү бөхийхгүй */{const h=Math.hypot(dx,dz);dy=cl(dy,-.51*h-.02,2.1*h+.05)}qv(G,8,0,0,1,V,0);const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const c=V[0]*dx+V[1]*dy+V[2]*dz,a=Math.acos(cl(c,-1,1)),w=a>lim?mx(0,1-(a-lim)*1.1)*lim/a:1;qv(G,16,0,0,1,V,0);const tx=V[0]+(dx-V[0])*k*w,ty=V[1]+(dy-V[1])*k*w,tz=V[2]+(dz-V[2])*k*w;ft4(U1,V[0],V[1],V[2],tx,ty,tz);const h=[...U1];U1[0]*=.45;U1[1]*=.45;U1[2]*=.45;U1[3]=1+(U1[3]-1)*.45;qn(U1,0);this.turn(3,U1[0],U1[1],U1[2],U1[3],[3,4]);qv(G,16,0,0,1,V,0);ft4(U1,V[0],V[1],V[2],tx,ty,tz);this.turn(4,U1[0],U1[1],U1[2],U1[3],[4])}
  /* нурууг нэмж бөхийлгөнө, эргүүлнэ: дэлхийн тэнхлэгээр */
  bend(x,y,z,a){ax4(U1,0,x,y,z,a*.5);const q=[...U1];this.turn(1,q[0],q[1],q[2],q[3],UPB);this.turn(2,q[0],q[1],q[2],q[3],UPC)}
  /* ясны матрицыг зургийн картын хүснэгтэд бичнэ */
  put(A,r){const{G,X,s}=this,B5=D.h.bind,IX=D.IX;let o=r*W*4;const ca=CO(D.h.arm/2),sa=SI(D.h.arm/2);
   const wr=(b,qa,qi,x,y,z,arm)=>{/* зүүн гар A маягаар суусан: буцааж эргүүлнэ */let i=qi,q=qa;if(arm){U0[0]=0;U0[1]=0;U0[2]=arm*sa;U0[3]=ca;qm(Q,4,qa,qi,U0,0);q=Q;i=4}const a=q[i],c=q[i+1],d=q[i+2],w=q[i+3],m0=(1-2*(c*c+d*d))*s,m1=2*(a*c-d*w)*s,m2=2*(a*d+c*w)*s,m3=2*(a*c+d*w)*s,m4=(1-2*(a*a+d*d))*s,m5=2*(c*d-a*w)*s,m6=2*(a*d-c*w)*s,m7=2*(c*d+a*w)*s,m8=(1-2*(a*a+c*c))*s,p=B5[b],k=o+b*12;A[k]=m0;A[k+1]=m1;A[k+2]=m2;A[k+3]=x-m0*p[0]-m1*p[1]-m2*p[2];A[k+4]=m3;A[k+5]=m4;A[k+6]=m5;A[k+7]=y-m3*p[0]-m4*p[1]-m5*p[2];A[k+8]=m6;A[k+9]=m7;A[k+10]=m8;A[k+11]=z-m6*p[0]-m7*p[1]-m8*p[2]};
   for(let j=0;j<NJ;j++)wr(j,G,j*4,X[j*3],X[j*3+1],X[j*3+2],j>=6&&j<9?1:j>=10&&j<13?-1:0);
   for(const L of[1,0]){const cv=L?5:9,u=cv+1,f=cv+2,h=cv+3,ar=L?1:-1,S=L?0:5;
    /* мөр: савалтыг авна, тэнхлэгээ тойрсон эргэлтийг бага */cj(U0,G,cv*4);qm(Q,0,U0,0,G,u*4);tw(Q,U1,.22);qm(Q,0,G,cv*4,U1,0);const q1=[Q[0],Q[1],Q[2],Q[3]];wr(NJ+S,q1,0,X[u*3],X[u*3+1],X[u*3+2],ar);
    /* шуу: бугуйн эргэлтийн ихэнхийг авна */cj(U0,G,f*4);qm(Q,0,U0,0,G,h*4);tw(Q,U1,1);let a=2*Math.atan2(Q[0],Q[3]);a>PI&&(a-=2*PI);a<-PI&&(a+=2*PI);a=cl(a,-2.6,2.6);ax4(U1,0,1,0,0,a*.30);qm(Q,0,G,f*4,U1,0);const q0=[Q[0],Q[1],Q[2],Q[3]];wr(f,q0,0,X[f*3],X[f*3+1],X[f*3+2],ar);ax4(U1,0,1,0,0,a*.68);qm(Q,0,G,f*4,U1,0);const q2=[Q[0],Q[1],Q[2],Q[3]];wr(NJ+S+1,q2,0,X[f*3],X[f*3+1],X[f*3+2],ar);
    /* хуруу */const F=L?this.fl:this.fr,sg=L?-1:1,Z=D.h.bind,T5=(b,p,qa,ang,th)=>{const d=[Z[b][0]-Z[p][0],Z[b][1]-Z[p][1],Z[b][2]-Z[p][2]],k=o+p*12;const x=A[k]*Z[b][0]+A[k+1]*Z[b][1]+A[k+2]*Z[b][2]+A[k+3],y=A[k+4]*Z[b][0]+A[k+5]*Z[b][1]+A[k+6]*Z[b][2]+A[k+7],z=A[k+8]*Z[b][0]+A[k+9]*Z[b][1]+A[k+10]*Z[b][2]+A[k+11];th?ax4(U1,0,...th,ang):ax4(U1,0,0,0,1,sg*ang);qm(Q,0,qa,0,U1,0);const q=[Q[0],Q[1],Q[2],Q[3]];wr(b,q,0,x,y,z,ar);return q},gh=[G[h*4],G[h*4+1],G[h*4+2],G[h*4+3]],qa=T5(NJ+S+2,h,gh,F[0]);T5(NJ+S+3,NJ+S+2,qa,F[1]);T5(NJ+S+4,h,gh,.25+this.th[L?0:1],[0,sg*.78,sg*.62])}}
 }
 const UPB=[1,2,3,4,5,6,7,8,9,10,11,12],UPC=UPB.slice(1),cj=(o,a,i)=>{o[0]=-a[i];o[1]=-a[i+1];o[2]=-a[i+2];o[3]=a[i+3]};
 /* савалт ба тэнхлэгийн эргэлтэд салгаж, эргэлтийн k хувийг үлдээнэ (x тэнхлэг) */
 const tw=(q,o,k)=>{const l=1/(Math.hypot(q[0],q[3])||1),x=q[0]*l,w=q[3]*l,sx=q[0]*w-q[3]*x,sy=q[1]*w-q[2]*x*-1*-1,X=[-x,0,0,w],s=new Float32Array(4);qm(s,0,q,0,X,0);let a=2*Math.atan2(x,w);a>PI&&(a-=2*PI);a<-PI&&(a+=2*PI);const t=new Float32Array(4);ax4(t,0,1,0,0,a*k);qm(o,0,s,0,t,0)};
 const m2q=(o,a,b,c,d,e,f,g,h,i)=>{const t=a+e+i;if(t>0){const s=.5/sq(t+1);o[3]=.25/s;o[0]=(h-f)*s;o[1]=(c-g)*s;o[2]=(d-b)*s}else if(a>e&&a>i){const s=2*sq(1+a-e-i);o[3]=(h-f)/s;o[0]=.25*s;o[1]=(b+d)/s;o[2]=(c+g)/s}else if(e>i){const s=2*sq(1+e-a-i);o[3]=(c-g)/s;o[0]=(b+d)/s;o[1]=.25*s;o[2]=(f+h)/s}else{const s=2*sq(1+i-a-e);o[3]=(d-b)/s;o[0]=(c+g)/s;o[1]=(f+h)/s;o[2]=.25*s}};
 S2.Body=Body;S2.m2q=m2q;
}
