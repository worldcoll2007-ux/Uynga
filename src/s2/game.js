/* ===== Арена: тамирчин. Алхаа, гүйлт, үйлдэл хооронд зөөлөн шилжилт, шаланд тогтох хөл, бөмбөгөнд хүрэх гар ===== */
{
 const S2=UP.S2,{D,Pose,Body,samp,path,mirror,mix,MASK}=S2,{qm,qn,ax4}=S2.q,PI=Math.PI,SI=Math.sin,CO=Math.cos,mi=Math.min,mx=Math.max,ab=Math.abs,hy=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,NJ=S2.NJ;
 const wr=S2.wr=a=>{a%=2*PI;return a>PI?a-2*PI:a<-PI?a+2*PI:a},ss=S2.ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},C=S2.C=k=>D.clips[k];
 const T1=new Pose,T2=new Pose,T3=new Pose,O1=[0,0,0],O2=[0,0,0],Q=new Float32Array(8),R=Math.random;
 /* давталтын зүүн хөл газарт буух мөч */const of=c=>{if(c.o===void 0){const s=(c.m.step||[]).find(e=>e[0]==="L");c.o=s?s[1]:0;c.L=hy(c.v[0],c.v[1])*c.T}return c.o};
 const lp=(k,ph,P,m)=>{const c=C(k),o=of(c);let f=(ph+o)%1;samp(c,f*c.T,P);if(m)mirror(P);return P};
 const LOW=Float32Array.from({length:NJ},(_,j)=>j===0?1:j===1?.6:j===2?.25:j>12?1:0);

 class Ath{constructor(o){Object.assign(this,{row:0,team:0,s:1,x:0,z:0,w:0,vx:0,vz:0,dx:0,dz:0,fw:null,max:5.4,ac:13,ph:R(),it:R()*2,st:"idle",ball:0,act:null,ov:null,wo:0,ot:1,oT:.2,sw:0,hw:0,lean:[0,0],lk:null,hot:0,sta:1,stun:0},o);this.P=new Pose;this.raw=new Pose;this.last=new Pose;this.off=new Float32Array(NJ*4);this.op=new Float32Array(3);this.b=new Body;this.ft=[{k:0,on:0,x:0,z:0,y:0},{k:0,on:0,x:0,z:0,y:0}];this.hd=[{k:0,t:0},{k:0,t:0}];this.o3=[0,0,0]}
  get sp(){return hy(this.vx,this.vz)}
  /* урагш ба зүүн чиг */fx(){return SI(this.w)}fz(){return CO(this.w)}
  /* биеийн цэгийг дэлхийд */loc(x,z,o=this.o3){const c=CO(this.w),s=SI(this.w);o[0]=this.x+x*c+z*s;o[1]=0;o[2]=this.z-x*s+z*c;return o}
  /* шилжилт: хуучин поз ба шинэ позын зөрүүг алгуур арилгана */
  blend(T=.2){this.sw=1;this.oT=T}
  /* үйлдэл. o: m толь, sp хурд, w1 төгсөх (te мөчийн) чиг, to [x,z] te мөчид очих цэг, te, jh нэмэлт өндөр, bl холилт, on {мөч:функц}, end, at эхлэх мөч, keep биеийн чиг хэвээр */
  play(k,o={}){this.an=((this.an||0)+1)%1e4;const c=C(k),e=c.m.ev||{};const a=this.act={k,c,t:o.at||0,sp:1,m:0,jh:0,on:{},e,...o};a.te=o.te??e.rel??e.hit??c.T;path(c,a.t,O1);const Y0=O1[2],sg=a.m?-1:1;path(c,a.te,O2);const dY=(O2[2]-Y0)*sg,now=this.w;a.yk=o.yk??1;if(o.w1!==void 0){const need=wr(o.w1-now);a.yk=o.yk??(ab(dY)>.12?cl(need/dY,0,1):1);const w0=o.w1-dY*a.yk;this.wo=wr(this.w+this.wo-w0);this.w=wr(w0)}a.Y=Y0;
   /* замыг зорилтот цэгт хүргэх нэмэлт хурд */a.ex=a.ez=0;if(o.to){let x=0,z=0,w=this.w,px=O1[0],pz=O1[1],py=O1[2];path(c,a.t,O1);px=O1[0];pz=O1[1];py=O1[2];const n=24;for(let i=1;i<=n;i++){path(c,a.t+(a.te-a.t)*i/n,O2);const d=this.lstep(O1,O2,sg,w);x+=d[0];z+=d[1];w+=(O2[2]-O1[2])*sg*a.yk;O1[0]=O2[0];O1[1]=O2[1];O1[2]=O2[2]}a.ex=o.to[0]-this.x-x;a.ez=o.to[1]-this.z-z;const l=hy(a.ex,a.ez),q=o.lim??9;if(l>q){a.ex*=q/l;a.ez*=q/l}}
   a.t0=a.t;this.blend(o.bl??.16);return a}
  lstep(p,q,sg,w){const dx=q[0]-p[0],dz=q[1]-p[1],c=CO(p[2]),s=SI(p[2]);let lx=dx*c-dz*s,lz=dx*s+dz*c;lx*=sg;const C1=CO(w),S1=SI(w);return[(lx*C1+lz*S1)*this.s,(-lx*S1+lz*C1)*this.s]}
  /* зөвхөн цээжний үйлдэл */
  over(k,o={}){this.ow5=((this.ow5||0)+1)%1e4;const c=C(k);this.ov={k,c,t:o.at||0,sp:1,m:0,on:{},e:c.m.ev||{},in:.10,out:.18,mask:MASK.up,w:0,...o};return this.ov}
  busy(){return!!(this.act&&!this.act.free)}

  /* гишгэлт: хурд ба чигээр холино */
  loco(dt,P){const w=this.w,c=CO(w),s=SI(w),sp=this.sp,lf=this.vx*s+this.vz*c,ls=this.vx*c-this.vz*s,b=this.ball,run=b?"drun":"run",v1=1.53,v2=3.05,v3=b?5.05:5.24;this.it+=dt;const f=sp>.01?lf/sp:1,l=sp>.01?ls/sp:0;let wF=f>0?f*f:0,wB=f<0?f*f:0,wS=l*l;if(this.st==="def"){}else if(f>.35){const k=wS;wS*=ss(.80,.97,ab(l));wF+=k-wS}
   const ph=this.ph,wI=1-ss(.12,.85,sp),e=sp/this.s;let k1="walk",k2="jog",m=cl((e-v1)/(v2-v1),0,1);if(e>v2){k1="jog";k2=run;m=cl((e-v2)/(v3-v2),0,1)}const Lf=(of(C(k1)),of(C(k2)),C(k1).L*(1-m)+C(k2).L*m),sd=b&&e<2.4?"sdrib":"slide",bk=b?"bdrib":"back";of(C(sd));of(C(bk));const L=(wF*Lf+wS*C(sd).L+wB*C(bk).L)/mx(.01,wF+wS+wB)*this.s;this.ph=(ph+cl(sp/mx(.4,L),0,2.6)*dt)%1;
   let any=0;if(wF>.01){lp(k1,ph,P);if(m>.01)mix(P,lp(k2,ph,T1),m);if(!b&&e<v2){/* бөмбөггүй алхаа: гар нь сул савна */lp("jog",ph,T1);mix(P,T1,(1-m)*.9,MASK.arms)}any=wF}
   if(wS>.01){const mr=sd==="slide"?ls>0:ls<0;lp(sd,ph,T2,mr);any?mix(P,T2,wS/(any+wS)):P.copy(T2);any+=wS}if(wB>.01){lp(bk,ph,T2);any?mix(P,T2,wB/(any+wB)):P.copy(T2);any+=wB}
   if(wI>.001||!any){const id=C(this.st);samp(id,this.it*(this.st==="def"?.8:1),T3);any?mix(P,T3,wI):P.copy(T3)}
   /* хамгаалалт: гар дэлгэсэн, доогуур */if(this.st==="def"&&wI<.99){samp(C("def"),this.it*.8,T3);mix(P,T3,(1-wI)*.85,MASK.up)}}

  /* хөдөлгөөн: хүссэн хурд руу хурдална */
  move(dt){if(this.pm){/* найзын тоглогч: ирсэн хурд, чигийг дагана */const k=1-Math.exp(-dt*16),ax=(this.dx-this.vx)*k,az=(this.dz-this.vz)*k;this.vx+=ax;this.vz+=az;this.x+=this.vx*dt;this.z+=this.vz*dt;const q=mi(1,dt*8),d=mx(dt,1e-3);this.lean[0]+=(cl(ax/d,-14,14)-this.lean[0])*q;this.lean[1]+=(cl(az/d,-14,14)-this.lean[1])*q;if(this.fw!==null&&this.fw!==void 0)this.w=wr(this.w+wr(this.fw-this.w)*(1-Math.exp(-dt*15)));return}
   const sp=hy(this.dx,this.dz),m=this.max*(this.stun>0?.35:1),k=sp>m?m/sp:1,tx=this.dx*k,tz=this.dz*k,ex=tx-this.vx,ez=tz-this.vz,l=hy(ex,ez),a=this.ac*dt*(sp<.1?1.25:1),q=l>a?a/l:1;const ax=ex*q/mx(dt,1e-3),az=ez*q/mx(dt,1e-3);this.vx+=ex*q;this.vz+=ez*q;this.x+=this.vx*dt;this.z+=this.vz*dt;this.lean[0]+=(ax-this.lean[0])*mi(1,dt*8);this.lean[1]+=(az-this.lean[1])*mi(1,dt*8);
   const v=this.sp;let t=this.fw;if(t===null||t===void 0)t=v>.5?Math.atan2(this.vx,this.vz):this.w;const d=wr(t-this.w),r=(v>3.5?8:11)*dt;this.w=wr(this.w+cl(d*mi(1,dt*12),-r,r))}

  step(dt){this.stun>0&&(this.stun-=dt);const P=this.P,raw=this.raw,a=this.act;if(a){const c=a.c,t0=a.t;a.t=mi(c.T,a.t+dt*a.sp);path(c,t0,O1);path(c,a.t,O2);const sg=a.m?-1:1,d=this.lstep(O1,O2,sg,this.w);let ex=0,ez=0;if((a.ex||a.ez)&&t0<a.te){const T=a.te-a.t0,f=t=>ss(0,1,(t-a.t0)/T),k=f(mi(a.te,a.t))-f(t0);ex=a.ex*k;ez=a.ez*k}
    const nx=d[0]+ex,nz=d[1]+ez;this.x+=nx;this.z+=nz;if(dt>0){const q=mi(1,dt*14);this.vx+=(nx/dt-this.vx)*q;this.vz+=(nz/dt-this.vz)*q}this.w=wr(this.w+(O2[2]-O1[2])*sg*(t0<a.te?a.yk:a.yk));if(a.tw!==void 0)this.w=wr(this.w+cl(wr(a.tw-this.w),-dt*a.tr,dt*a.tr));
    samp(c,a.t,raw);if(a.m)mirror(raw);if(a.jh){const o=a.e.off??0,l=a.e.land??c.T,u=cl((a.t-o)/(l-o),0,1);raw.p[1]+=a.jh*4*u*(1-u)/this.s}this.lean[0]*=1-mi(1,dt*8);this.lean[1]*=1-mi(1,dt*8);
    for(const k in a.on){const te=k==="t"?a.ta:a.e[k];if(te>=t0&&te<a.t||a.t>=c.T&&te>=t0&&te<=c.T){const f=a.on[k];delete a.on[k];f(this,a);if(this.act!==a)break}}
    if(this.act===a&&(a.t>=c.T||a.out!==void 0&&a.t>=a.out)){this.act=null;this.blend(a.bo??.24);a.end&&a.end(this,a)}}
   else{this.move(dt);this.loco(dt,raw)}
   if(a&&!this.act&&!this.sw){/* үйлдэл дууссан жаазанд алхаанаас үргэлжилнэ */}
   const v=this.ov;if(v){const t0=v.t;v.t+=dt*v.sp;const T=v.T??v.c.T;v.w=mi(1,v.t/v.in)*cl((T-v.t)/v.out,0,1);samp(v.c,mi(v.t,v.c.T),T1);if(v.m)mirror(T1);mix(raw,T1,ss(0,1,v.w),v.mask);for(const k in v.on){const te=v.e[k];if(te>=t0&&te<v.t){const f=v.on[k];delete v.on[k];f(this,v)}}if(v.t>=T&&this.ov===v){this.ov=null;v.end&&v.end(this)}}
   /* зөрүүг арилгах */if(this.sw){this.sw=0;this.ot=0;const L=this.last.q,q=raw.q,o=this.off;if(this.seen){for(let j=0;j<NJ;j++){const k=j*4;Q[0]=-q[k];Q[1]=-q[k+1];Q[2]=-q[k+2];Q[3]=q[k+3];qm(o,k,Q,0,L,k);if(o[k+3]<0)for(let e=0;e<4;e++)o[k+e]*=-1}for(let e=0;e<3;e++)this.op[e]=this.last.p[e]-raw.p[e]}else this.ot=1e3}
   this.ot+=dt;const u=cl(this.ot/this.oT,0,1);if(u<1){const k=(1-u)*(1-u)*(1+2*u);for(let j=0;j<NJ;j++){const i=j*4,o=this.off;Q[0]=o[i]*k;Q[1]=o[i+1]*k;Q[2]=o[i+2]*k;Q[3]=1-k+o[i+3]*k;qn(Q,0);qm(P.q,i,raw.q,i,Q,0)}for(let e=0;e<3;e++)P.p[e]=raw.p[e]+this.op[e]*k}else P.copy(raw);this.wo*=Math.exp(-dt*11);ab(this.wo)<.002&&(this.wo=0);this.seen=1;this.last.copy(P);this.rw=this.w+this.wo}
  /* ясыг тооцно: налалт, хөл, толгой, гар */
  bones(dt){const b=this.b,P=this.P;b.fk(P,this.x,0,this.z,this.rw,this.s);const lx=cl(this.lean[0]*.012,-.16,.16),lz=cl(this.lean[1]*.012,-.16,.16),ll=hy(lx,lz);if(ll>.01)b.bend(lz/ll,0,-lx/ll,ll);if(this.dip){/* доогуур суух */}
   /* шаланд тогтсон хөл */const X=b.X,sp=this.sp,s=this.s;for(const L of[1,0]){const f=this.ft[L?0:1],j=(L?15:19)*3,tj=(L?16:20)*3,ax=X[j],ay=X[j+1],az=X[j+2],h=mi(ay-.085*s,X[tj+1]-.035*s),on=h<.030&&(!this.act||this.act.lock!==0);if(on&&!f.on){f.on=1;f.x=ax;f.z=az;f.y=ay}else if(!on)f.on=0;const d=hy(f.x-ax,f.z-az);if(f.on&&d>(sp>3.6?.10:.24)){f.on=0;f.rel=1}if(f.rel&&!on)f.rel=0;const want=f.on&&!f.rel?1:0;f.k+=cl(want-f.k,-dt*7,dt*16);if(f.k>.01)b.foot(L,ax+(f.x-ax)*f.k,mx(ay,.07*s),az+(f.z-az)*f.k,1);else if(ay<.06*s)b.foot(L,ax,.07*s,az,1)}
   if(this.lk)b.look(this.lk[0],this.lk[1],this.lk[2],this.lkk??.8)}
  hands(dt){const b=this.b;for(const L of[1,0]){const h=this.hd[L?0:1];h.k+=cl((h.t||0)-h.k,-dt*(h.dn??6),dt*(h.up??11));if(h.k>.01&&h.x!==void 0){const e=ss(0,1,h.k);b.hand(L,h.x,h.y,h.z,e,h.nx,h.ny,h.nz,h.fx,h.fy,h.fz,h.ok??1,h.px||0,h.py||0,h.pz||0,h.pk||0)}const F=L?b.fl:b.fr,g=h.k>.01?(h.g??.35):.22;F[0]+=((h.k>.01?g:.20)-F[0])*mi(1,dt*14);F[1]+=((h.k>.01?g*1.1:.28)-F[1])*mi(1,dt*14);h.t=0}}
  /* гарт зорилт өгнө: алга хаашаа харах n, хуруу хаашаа f */
  reach(L,x,y,z,k,nx,ny,nz,fx,fy,fz,g=.35,ok=1){const h=this.hd[L?0:1];h.t=k;h.x=x;h.y=y;h.z=z;h.nx=nx;h.ny=ny;h.nz=nz;h.fx=fx;h.fy=fy;h.fz=fz;h.g=g;h.ok=ok;return h}
  /* гар чөлөөтэй байгаа цэг */palm(L,o,i=0){return this.b.palm(L,o,i)}
 }
 S2.Ath=Ath;

 /* ---------- сумны зам: v0-оос g таталттай ---------- */
 /* (x,y,z)-ээс (X,Y,Z)-д t секундэд хүрэх хурд */
 S2.aim=(x,y,z,X,Y,Z,t,g=9.81)=>[(X-x)/t,(Y-y)/t+.5*g*t,(Z-z)/t];
 /* дээд цэг нь H байх хугацаа */
 S2.arcT=(y,Y,H,g=9.81)=>Math.sqrt(2*mx(.01,H-y)/g)+Math.sqrt(2*mx(.01,H-Y)/g);

 /* ---------- камер: чиг, өндөр, зай нь зөөлөн дагана ---------- */
 class Cam{constructor(A){this.A=A;this.p=[0,5,-9];this.t=[0,1.5,0];this.f=38;this.sh=0;this.st=0;this.first=1}
  go(px,py,pz,tx,ty,tz,f,k,dt){const e=this.first?1:1-Math.exp(-k*dt);this.first=0;const a=[px,py,pz],b=[tx,ty,tz];for(let i=0;i<3;i++){this.p[i]+=(a[i]-this.p[i])*e;this.t[i]+=(b[i]-this.t[i])*e}this.f+=(f-this.f)*e;const c=this.A.cam;this.st+=dt;this.sh*=Math.exp(-dt*5);const s=this.sh,q=this.st*31;c.position.set(this.p[0]+SI(q*1.3)*s*.05,this.p[1]+SI(q*1.7+1)*s*.05,this.p[2]);c.up.set(0,1,0);c.lookAt(this.t[0]+SI(q)*s*.06,this.t[1]+SI(q*1.1+2)*s*.06,this.t[2]);const as=this.A.asp||c.aspect;c.aspect=as;c.fov=as<1?mi(74,this.f*1.55):as<1.45?this.f*1.12:this.f;c.updateProjectionMatrix()}}
 S2.Cam=Cam;
}
