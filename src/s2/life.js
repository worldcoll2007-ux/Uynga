/* ===== Арена: зогсолт, баяр, урам хугарал. Тоглогч бүр үүрэг, цаг мөчдөө тохирсон өөр өөр байрлалтай;
   жингээ хөлөөс хөлд шилжүүлж, алга ташиж, өвдгөө тулж, сервисийн өмнө бөмбөгөө цохино. ===== */
{
 const S2=UP.S2,{Ath,Pose,Volley,samp,mix,MASK,ss,wr,C}=S2,{ax4}=S2.q,PI=Math.PI,SI=Math.sin,CO=Math.cos,mi=Math.min,mx=Math.max,ab=Math.abs,hy=Math.hypot,at=Math.atan2,cl=(v,a,b)=>v<a?a:v>b?b:v;
 const VB5=S2.VB.BR,A=Ath.prototype,V=Volley.prototype,T0=new Pose,U=new Float32Array(4),ALL=Array.from({length:21},(_,j)=>j);
 /* ---------- зогсолтууд: бичлэгийн тохирох мөчүүд ---------- */
 const ST=S2.ST={
  /* торны дэргэд, гар нь мөрний түвшинд бэлэн */net:(t,P)=>samp(C("vblock"),.06+.05*SI(t*1.7),P),
  /* хүлээж авах: доогуур, гараа урдаа */recv:(t,P)=>samp(C("vrecv"),.21+.05*SI(t*1.5),P),
  /* бэлэн */ready:(t,P)=>samp(C("idle"),t*.8,P),
  /* барьж авахад бэлэн */grab:(t,P)=>samp(C("catch"),.12+.06*SI(t*1.3),P),
  /* сул зогсоо: хөл мөрний өргөнтэй, гар унжсан */rest:(t,P)=>{samp(C("hold"),t*.5,P);samp(C("five"),.05+.03*SI(t*.8),T0);mix(P,T0,1,MASK.up)}};
 const UPH={recv:.095,net:.05,ready:.05,grab:.04,rest:0};
 A.stand=function(dt,P){const n=this.sn,q=this.r5??(this.r5=(this.i*.37+.13)%1),t=this.it+q*9;ST[n](t,P);
  if(n!==this.sB){if(this.sS&&this.sB){(this.sF||(this.sF=new Pose)).copy(this.sS);this.sk6=0}else this.sk6=1;this.sB=n}
  if(this.sk6<1){this.sk6=mi(1,this.sk6+dt/.40);const k=1-ss(0,1,this.sk6);k>0&&mix(P,this.sF,k)}(this.sS||(this.sS=new Pose)).copy(P);
  const e=1-Math.exp(-dt*6);this.tn5=(this.tn5??.3)+((this.tn??.3)-(this.tn5??.3))*e;this.sw6=(this.sw6||0)+((this.swk||0)-(this.sw6||0))*e;this.bd5=(this.bd5||0)+((this.bnd||0)-(this.bd5||0))*(1-Math.exp(-dt*7));
  P.p[1]+=UPH[n]*(1-this.tn5)+(q-.5)*.022;/* жингээ шилжүүлэх */const w=1.15+.75*q,s=SI(t*w);P.p[0]+=.042*s*this.sw6;P.p[1]-=.010*ab(s)*this.sw6;/* өлмий дээрээ хөнгөн дэвхцэх */if(this.tn5>.55)P.p[1]+=.011*(this.tn5-.5)*2*SI(this.it*(9.5+2*q));
  /* тонгойх */if(this.bd5>.01){P.p[1]-=.16*this.bd5;P.p[2]-=.16*this.bd5}};
 /* аарцаг, нурууны хазайлт: ясыг тооцсоны дараа, хөлийг тогтоохын өмнө */
 const feet0=A.feet;A.feet=function(dt){const k=this.act?0:(this.sw6||0)*(1-ss(.1,.7,this.sp)),b=this.b,w=this.rw,sw=SI(w),cw=CO(w);if(this.sn&&!this.act){if(k>.02){const s=SI((this.it+(this.r5||0)*9)*(1.15+.75*(this.r5||0)))*k;ax4(U,0,sw,0,cw,s*.055);b.turn(0,U[0],U[1],U[2],U[3],ALL);b.bend(sw,0,cw,-s*.075)}if(this.bd5>.01)b.bend(cw,0,-sw,this.bd5)}feet0.call(this,dt)};

 /* ---------- гарын хөдөлгөөн ---------- */
 A.arm5=function(dt,X,T){const m=this.am||"";if(m&&m!==this.aM){if((this.ak6||0)<.05||!this.aM){this.aM=m;this.at6=0}}const on=m&&m===this.aM&&!this.act;this.ak6=cl((this.ak6||0)+(on?dt*5:-dt*6),0,1);this.at6=(this.at6||0)+dt;const k=ss(0,1,this.ak6);if(k<.02||this.act){return}
  const w=this.rw,sw=SI(w),cw=CO(w),s1=this.s,t=this.at6,q=this.r5||0,M=this.aM;
  const P5=(L,j,sd,up,fw,nS,nU,nF,fS,fU,fF,g,pS,pU,pF,kk=k)=>{/* биеийн тэнхлэгээр: хажуу (гадагш +), дээш, урагш */const s=L?1:-1,h=this.reach(L,X[j*3]+(cw*s*sd+sw*fw)*s1,X[j*3+1]+up*s1,X[j*3+2]+(-sw*s*sd+cw*fw)*s1,kk,cw*s*nS+sw*nF,nU,-sw*s*nS+cw*nF,cw*s*fS+sw*fF,fU,-sw*s*fS+cw*fF,g);h.px=cw*s*pS+sw*pF;h.py=pU;h.pz=-sw*s*pS+cw*pF;h.pk=.9};
  if(M==="hips")for(const L of[1,0])P5(L,0,.165,.055,.045,-1,-.1,0,-.1,-.55,.85,.45,1,0,-.75);
  else if(M==="knees")for(const L of[1,0])P5(L,L?14:18,.015,.065,.045,0,-1,-.35,-.25,-.35,.9,.30,1,.3,-.1);
  else if(M==="head")for(const L of[1,0])P5(L,4,.060,.172,-.03,-.35,-1,0,-1,-.05,.1,.12,1,.15,.35);
  else if(M==="clap"){const c=.5+.5*CO(t*(17+3*q)),h=.02+.02*SI(t*2);for(const L of[1,0])P5(L,2,.035+.095*c,.05+h+.03*q,.36,-1,.05,.05,0,.75,.65,.06,.9,-.7,-.1)}
  else if(M==="pump"){const c=SI(t*11)*mx(0,1-t*.6);P5(0,10,.10,.10+.13*c,.23,-1,0,.2,-.05,1,.1,1.15,.7,-.8,0);P5(1,6,.10,-.30,.24,-1,.1,0,0,.5,.9,1.1,.8,-.5,-.4,k*.8)}
  else if(M==="up"){const c=.05*SI(t*9+q*6);for(const L of[1,0])P5(L,L?6:10,.15,.53+c,.12,0,.1,1,.12,1,0,.14,.9,.1,0)}
  else if(M==="fist"){for(const L of[1,0])P5(L,L?6:10,.13,.16+.05*SI(t*10+L),.20,-1,0,.15,0,1,.1,1.15,.9,-.7,0)}
  else if(M==="point"){const p=this.pt5,dx=p?p.x-this.x:sw,dz=p?p.z-this.z:cw,l=hy(dx,dz)||1,h=this.reach(0,X[30]+dx/l*.58*s1,X[31]+.06*s1,X[32]+dz/l*.58*s1,k,0,-1,0,dx/l,.05,dz/l,.25);h.px=-cw;h.py=-.6;h.pz=sw;h.pk=.8}
  /* сагс: бөмбөг нэхэх, дамжуулалтын зам хаах, бөмбөг дагуулж гараа сунгах */
  else if(M==="call"){const L=this.i%2;P5(L,L?6:10,.10,.50+.03*SI(t*7),.16,0,.15,1,.05,1,.05,.12,.8,.1,0)}
  else if((M==="deny"||M==="track")&&this.dn5){const p=this.dn5,L=this.dL?1:0,j=L?18:30,dx=p[0]-X[j],dy=p[1]-X[j+1],dz=p[2]-X[j+2],l=hy(dx,dy,dz)||1,m=mi(l,(M==="deny"?.60:.46)*s1)/l,h=this.reach(L,X[j]+dx*m,X[j+1]+dy*m,X[j+2]+dz*m,k*(M==="deny"?.95:.7),dx/l*.5,.1,dz/l*.5,dx/l,.55,dz/l,.10);h.px=cw*(L?1:-1);h.py=-.6;h.pz=-sw*(L?1:-1);h.pk=.6}
  else if(M==="slap"&&this.sl5){const p=this.sl5;const dx=p[0]-this.x,dz=p[2]-this.z,l=hy(dx,dz)||1,h=this.reach(0,p[0]-dx/l*.03,p[1],p[2]-dz/l*.03,k,dx/l,.05,dz/l,-dx/l*.15,1,-dz/l*.15,.10);h.px=-cw;h.py=-.5;h.pz=sw;h.pk=.7}};

 /* ---------- волейбол: хэн, хэзээ, яаж зогсох ---------- */
 V.mood=function(a,dt){const ph=this.ph,q=a.r5??(a.r5=(a.i*.37+.13)%1),F=this.isF(a),N=this.nx,m=a.i*5+this.sc[0]*3+this.sc[1]*7;let sn="ready",tn=.3,am="",bd=0,sk=.35;
  if(ph==="dead"){const T=this.t-this.dt0,w=a.team===this.won;sn="rest";tn=0;sk=.9;
   if(w){const k=this.lh5!==void 0?this.P[this.lh5]:null,c=k&&k.team===this.won?k:this.P[a.team*6];a.pt5=c;
    if(T>a.cel&&T<2.15){const near=a!==c&&hy(a.x-c.x,a.z-c.z)<1.55;am=a===c?(T<1.0?"fist":"slap"):["clap","up","pump","point","clap","fist"][m%6];/* гар цохилцох */if(near&&T>1.0&&a===this.sl6){am="slap"}
     if(T>1.0&&!this.sl6){let bd5=9;for(const o of this.team(a.team)){if(o===c||o.act)continue;const d=hy(o.x-c.x,o.z-c.z);if(d<bd5){bd5=d;this.sl6=o}}if(bd5>1.7)this.sl6=null}
     const o=this.sl6;if(o&&T>1.0){const p=[(o.x+c.x)/2,1.72*(o.s+c.s)/2,(o.z+c.z)/2],z=T>1.35&&T<1.5?0:.10*(1-mi(1,ab(T-1.42)/.4));if(a===c||a===o){a.sl5=p}else if(am==="slap")am="clap";if(T>1.75&&(a===c||a===o))am="clap"}else if(am==="slap")am="up"}
    /* баярлаж үсрэх */if(!a.act&&a.jd5!==this.dt0&&T>a.cel*.6&&T<.7&&(a===c||m%6===1||m%6===5)){a.jd5=this.dt0;a.play("vblock",{at:.24,sp:1.22,jh:.03*q,yk:0,bl:.12,bo:.26})}}
   else{const L=["hips","head","","clap","knees","hips"][m%6];if(T>.3+.4*q&&T<(L==="hips"?2.9:2.3)){am=L;if(L==="knees"&&a.sp<.5)bd=.62;else if(L==="knees")am="hips";if(L==="clap"&&T<.9)am=""}}}
  else{const srv=a.team===this.srv,T=this.t-this.pt;if(ph==="pre"||ph==="serve"){const go=ph==="serve"||T>1.5;
     if(a===this.sv&&!a.act){a.sn=null;a.am="";a.bnd=0;a.swk=.25;return}
     if(srv){sn=F?"net":"ready";tn=go?.6:.2}else{sn=F&&a.rl!=="O"?"ready":"recv";tn=go?.9:.25}
     if(ph==="pre"&&T<.6+.5*q){sn="rest";tn=0}if(ph==="pre"&&m%7===2&&T>.5&&T<1.4){am="clap"}else if(ph==="pre"&&m%7===4&&T<1.5&&a.sp<.6)am="hips"}
   else{const def=this.att!==a.team;if(def){sn=F?"net":"recv";tn=this.bk||N&&N.k==="hit"?1:.55}else{sn=N&&N.k==="recv"&&!F?"recv":"ready";tn=.6}sk=.2}}
  /* хүн бүр өөр цагт шилжинэ */if(a.sn!==sn){a.sW=(a.sW||0)+dt;if(!a.sn||a.sW>(ph==="rally"||ph==="serve"?.04+.10*q:.08+.35*q)){a.sn=sn;a.sW=0}}else a.sW=0;a.tn=tn;a.am=am;a.bnd=bd;a.swk=sk};
 /* алхам бүрийн өмнө */
 const think0=V.think;V.think=function(a,dt){think0.call(this,a,dt);if(!this.nt||1)this.mood(a,dt)};
 /* оноо орсны дараа: яллагч нь оноо авсан хүн рүүгээ, алдсан нь урагшаа харна. Газарт байгаа бөмбөг рүү толгойгоо гудайлгахгүй */
 const look0=V.look;V.look=function(a){look0.call(this,a);if(this.ph!=="dead"||a.act)return;const w=a.rw??a.w,l=a.lk,q=a.r5||0,c=a.team===this.won?a.pt5:null;if(c&&c!==a){l[0]=c.x;l[1]=1.62*c.s;l[2]=c.z;a.lkk=.7}else{l[0]=a.x+SI(w+(q-.5)*.8)*5;l[1]=c?1.75:.55+.9*q;l[2]=a.z+CO(w+(q-.5)*.8)*5;a.lkk=.55}};
 const pre0=V.pre;V.pre=function(...v){this.sl6=null;return pre0.apply(this,v)};
 const arms0=V.arms;V.arms=function(dt){for(const a of this.P){a.hup=0}arms0.call(this,dt);for(const a of this.P)a.arm5(dt,a.b.X)};

 /* ---------- сервисийн өмнө бөмбөгөө шаланд цохих ---------- */
 const ball0=V.ball,o5=[0,0,0];V.ball=function(dt){const b=this.b,s=this.sv;if(b.s==="held"&&this.ph==="pre"&&s&&b.by===s.i&&!s.act&&!this.sm&&!(this.nt&&this.nt.hold)){const h=this.home(s),ok=hy(h[0]-s.x,h[1]-s.z)<.5&&s.sp<.5,T=this.bt5=ok?(this.bt5||0)+dt:0,B5=.74,n=this.human(s)?T%4.4:T;if(ok&&n<B5*3+.25&&n>.25){const u=((n-.25)%B5)/B5,v=ab(1-2*u),h0=.96*s.s,y=VB5+(h0-VB5)*Math.pow(v,1.35);s.loc(-.17,.36,o5);const k=1-Math.exp(-dt*26);b.x+=(o5[0]-b.x)*k;b.z+=(o5[2]-b.z)*k;b.y+=(y-b.y)*(1-Math.exp(-dt*40));const w=s.rw,sw=SI(w),cw=CO(w),top=mx(b.y,h0-.20);s.reach(0,b.x,top+VB5+.02,b.z,1,0,-1,0,sw,-.1,cw,.22);if(u>.5&&!this.bf5){this.bf5=1;this.cb("floor",2.4)}else if(u<.5)this.bf5=0;b.wx=b.wz=0;b.fr=0;this.A.setBall(b.x,b.y,b.z,0,0,0,dt);this.A.trail(null,.6,[1,1,1]);return}}else this.bt5=0;ball0.call(this,dt)};

 /* ---------- сагс ---------- */
 const H=S2.Hoops.prototype;
 H.mood=function(a,dt){const b=this.b,q=a.r5??(a.r5=(a.i*.37+.13)%1),h=b.by>=0&&this.P[b.by].ball?this.P[b.by]:null,T=this.t-(this.tS??-9),m=a.i*5+this.sc[0]+this.sc[1]*3;let sn=null,tn=.3,am="",bd=0,sk=.4;
  if(a.ball||a.act||a.shx){a.sn=null;a.am="";a.bnd=0;a.swk=a.ball?.25:0;return}
  if(this.end){const w=this.sc[0]>this.sc[1]?0:1,E5=this.t-(this.endT??this.t);sn="rest";tn=0;sk=.9;if(E5>.3+.5*q){if(a.team===w){am=["up","fist","clap","pump"][m%4];if(a.jd5!==1&&m%2===0){a.jd5=1;a.play("vblock",{at:.24,sp:1.22,jh:.02,yk:0,bl:.12,bo:.26})}}else{am=["hips","head","knees","hips",""][m%5];if(am==="knees"&&a.sp<.5)bd=.62;else if(am==="knees")am=""}}}
  else if(T<1.9&&(this.dead>0||this.inb)){/* оноо орсон */sn="rest";tn=0;sk=.8;if(a.team===this.wS){if(a.i===this.bS)am=T>.25?["pump","fist","point","up"][m%4]:"";else if(m%3!==0&&T>.3+.4*q)am="clap";a.pt5=this.P[this.bS]||a}else if(a.sp<1.6&&T>.35&&m%4!==1)am=m%4===2?"head":"hips"}
  else if(this.dead>0){sn="rest";tn=0;sk=.8;if(a.sp<1.2&&m%3===0)am="hips"}
  else if(a.team===this.poss){/* довтолгоо: барьж авахад бэлэн, задгай бол гараа өргөнө */const d=h?hy(h.x-a.x,h.z-a.z):9;sn=d<9.5?"grab":"ready";tn=d<6?.6:.2;if(h&&d>2.2&&d<9.5&&a.sp<3.2&&!a.rc){const o=this.openness(a);a.op5=(a.op5??o)+(o-(a.op5??o))*mi(1,dt*3);if(a.op5>1.9&&(this.t*.35+q*3)%1<.55)am="call"}}
  else{/* хамгаалалт */const d=h?hy(h.x-a.x,h.z-a.z):9,p=this.P[a.man];if(d>7.2&&a.sp<2.5){sn="ready";tn=.4}if(h&&p&&!a.up5){if(p===h){if(d<2.3){a.dn5=[b.x,mx(.5,b.y),b.z];am="track"}}else if(d<8.5){const e=hy(p.x-a.x,p.z-a.z),g=hy(p.x-h.x,p.z-h.z);if(e<3.2&&g<8.5){const u=.32;a.dn5=[p.x+(h.x-p.x)*u,1.42*a.s,p.z+(h.z-p.z)*u];am="deny"}}if(am){const w=a.rw??a.w;const s5=(a.dn5[0]-a.x)*CO(w)-(a.dn5[2]-a.z)*SI(w);if(ab(s5)>.12)a.dL=s5>0?1:0}}sk=.15}
  if((a.sn||null)!==sn){a.sW=(a.sW||0)+dt;if(a.sW>.06+.16*q){a.sn=sn;a.sW=0}}else a.sW=0;a.tn=tn;a.am=am;a.bnd=bd;a.swk=sk};
 const step0=H.step;H.step=function(dt,inp){const q=this.sc[0]+this.sc[1];if(q!==this.q5){if(this.q5!==void 0&&q>this.q5){this.tS=this.t;this.wS=this.sc[0]>this.s05?0:1;const s=this.b.shot;this.bS=s?s.by:this.last}this.q5=q;this.s05=this.sc[0]}for(const a of this.P)this.mood(a,dt);step0.call(this,dt,inp)};
 const arh=H.arms;H.arms=function(dt){arh.call(this,dt);for(const a of this.P)if(!(a.poke>0)&&!(a.hup>.02)&&!(a.rc&&this.b.s==="pass"&&hy(this.b.x-a.x,this.b.z-a.z)<3.8))a.arm5(dt,a.b.X);else a.ak6=0};
}
