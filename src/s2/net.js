/* ===== Арена: найзуудтай онлайн. Хүн бүр өөрийн тоглогчоо өөрийн дэлгэц дээр шууд хөдөлгөж, байрлал, үйлдлээ бусдад илгээнэ.
   Эзний машин ботууд, цаг, оноог хариуцаж, бөмбөг хэнийх болохыг шийднэ. Бөмбөгний нислэг хаана ч адил тоологдоно. ===== */
{
 const S2=UP.S2,{wr,ss,C,path,BB}=S2,{RZ,RY,BR}=BB,PI=Math.PI,SI=Math.sin,CO=Math.cos,mi=Math.min,mx=Math.max,ab=Math.abs,hy=Math.hypot,at=Math.atan2,cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.random,rr=(a,b)=>a+R()*(b-a);
 const r2=v=>Math.round(v*100),nu=(v,a,b,d=0)=>typeof v==="number"&&v===v?cl(v,a,b):d,CK=()=>S2.CK||(S2.CK=Object.keys(S2.D.clips)),O1=[0,0,0],O2=[0,0,0],o1=[0,0,0];
 const ST=["idle","def","hold","drib"],MK=["cross","thru","behind","inout","spin"],SK=["jump","set","close","step","dunk0","float","dunk1","dunk2","euro","clutch","rev","layup"],GR=["ok","perf","ve","e","l","vl","ct"];

 /* ---------- тоглогчийн байдал: байрлал, хурд, чиг, үйлдэл ---------- */
 /* [дугаар, x, z, чиг, vx, vz, тэмдэг, үйлдэл|0, цээжний үйлдэл|0] */
 const act=(a,ty,p1,p2,p3)=>{const e=a.act;return[CK().indexOf(e.k),a.an,r2(e.t),r2(e.sp),e.m?1:0,r2(e.yk),Math.round(e.jh*1e3),r2(e.ex),r2(e.ez),r2(e.te),r2(e.t0),r2(e.out??0),ty,p1,p2,p3]};
 /* хаана байх ёстой вэ: илгээсэн мөчөөс миний одоогийн мөч хүртэлх замыг нэмнэ */
 const ahead=(a,A,n)=>{const e=a.act,c=e.c,sg=e.m?-1:1,t0=A[2]/100,t1=e.t;path(c,t0,O1);path(c,t1,O2);const d=a.lstep(O1,O2,sg,n.w);let ex=0,ez=0;if((e.ex||e.ez)&&t0<e.te&&e.te>e.t0){const T=e.te-e.t0,f=t=>ss(0,1,(mi(e.te,t)-e.t0)/T),k=f(t1)-f(t0);ex=e.ex*k;ez=e.ez*k}return[n.x+d[0]+ex,n.z+d[1]+ez,wr(n.w+(O2[2]-O1[2])*sg*e.yk)]};
 /* ирсэн тоог шалгаж хадгална */
 const take=(a,d,t)=>{const n=a.rx||(a.rx={});n.t=t;n.x=nu(d[1],-3e3,3e3)/100;n.z=nu(d[2],-3e3,3e3)/100;n.w=nu(d[3],-700,700)/100;n.vx=nu(d[4],-1500,1500)/100;n.vz=nu(d[5],-1500,1500)/100;n.f=nu(d[6],0,1e5)|0;n.A=Array.isArray(d[7])&&CK()[d[7][0]]?d[7].map(v=>nu(v,-1e5,1e5)):0;n.O=Array.isArray(d[8])&&CK()[d[8][0]]?d[8].map(v=>nu(v,-1e5,1e5)):0;n.nw=1;return n};
 const start=(a,A,o)=>{const e=a.play(CK()[A[0]],{at:mx(0,A[2]/100),sp:cl(A[3]/100,.1,4),m:A[4],yk:A[5]/100,jh:cl(A[6]/1e3,-.5,1.2),te:A[9]/100,bl:.13,bo:.22,net:1,...(A[11]?{out:A[11]/100}:{}),...o});e.ex=cl(A[7]/100,-9,9);e.ez=cl(A[8]/100,-9,9);e.t0=A[10]/100;return e};
 /* үйлдлийн цаг, байрлалын зөрүү */
 const sync=(a,n,t)=>{const A=n.A,e=a.act,net=e&&e.net,q=mi(.25,t-n.t);let tx,tz,tw=n.w;if(net&&A&&A[1]===a.nan){const w=A[2]/100,d=w-e.t;e.sp=cl(A[3]/100,.1,4);ab(d)>.28?(e.t=cl(w,0,e.c.T),a.blend(.12)):e.t=cl(e.t+d*.35,0,e.c.T);[tx,tz,tw]=ahead(a,A,n);a.ew5=wr(tw-a.w)}else{tx=n.x+n.vx*q;tz=n.z+n.vz*q;a.ew5=0}a.ex5=tx-a.x;a.ez5=tz-a.z;if(hy(a.ex5,a.ez5)>2.4){a.x=tx;a.z=tz;a.w=tw;a.vx=n.vx;a.vz=n.vz;a.ex5=a.ez5=a.ew5=0;for(const f of a.ft)f.on=0}};
 const ease=(a,dt)=>{const k=1-Math.exp(-dt*9);a.x+=(a.ex5||0)*k;a.z+=(a.ez5||0)*k;a.ex5=(a.ex5||0)*(1-k);a.ez5=(a.ez5||0)*(1-k);if(a.act){a.w=wr(a.w+(a.ew5||0)*k);a.ew5=(a.ew5||0)*(1-k)}};
 S2.N5={act,ahead,take,start,sync,ease,r2,nu,CK};

 /* ---------- сагс ---------- */
 class BN{constructor(H,o){this.H=H;H.nt=this;this.me=o.me;this.tell=o.tell;this.now=o.now||(()=>{});this.S=[];this.q=0;this.pd=null;this.n=-1;this.mn=o.mn||0;this.k=0;this.sT=-9;this.rn=-1;this.lr=null}
  /* эзэн: хэн аль тоглогчийг удирдахыг хуваарилна. L=[{id,g,nm,rdy}] */
  seat(L){const H=this.H;this.S=this.S.filter(s=>L.some(p=>p.id===s.id));for(const p of L){let s=this.S.find(q=>q.id===p.id);if(!s)this.S.push(s={id:p.id,g:p.g,u:-1,hd:0});if(s.g!==p.g){s.g=p.g;s.u=-1}s.nm=p.nm;s.r=p.rdy?1:0}
   for(const g of[0,1]){const T=this.S.filter(s=>s.g===g);T.forEach((s,i)=>{s.l=T.length>1||H.o.lock?1:0;if(s.id===this.me&&!s.l&&H.user>=0&&(H.user<5?0:1)===g)s.u=H.user;if(s.u<0||(s.u<5?0:1)!==g||T.some((q,j)=>j<i&&q.u===s.u)){const x=T.filter(q=>q!==s).map(q=>q.u);s.u=[0,1,2,4,3].map(i=>i+g*5).find(i=>!x.includes(i))??g*5}})}this.own()}
  own(){const H=this.H;for(const a of H.P){a.ow=null;a.hu=-1;a.nick=void 0}for(const s of this.S){const a=H.P[s.u];if(!a)continue;a.nick=s.nm;if(s.id===this.me){H.lock=s.l;if(H.user!==s.u){H.user=s.u;H.cb("user",s.u)}}else{a.hu=1;if(s.r)a.ow=s.id}}for(const a of H.P){const p=H.cli?a.i!==H.user:!!a.ow;if(!p&&a.pm){a.pm=0;a.ex5=a.ez5=0;a.dx=a.vx;a.dz=a.vz}else if(p&&!a.pm){a.pm=1;a.cut=a.fin=null}}}
  sw(i){const s=this.S.find(s=>s.id===this.me);if(s&&s.u!==i){s.u=i;this.own()}}
  /* бөмбөг авсан хүн рүү удирдлага шилжинэ (баг нь ганц хүнтэй үед) */
  got(a){if(this.H.cli||this.H.inb)return;const s=this.S.find(s=>!s.l&&s.id!==this.me&&s.r&&s.g===a.team);if(s&&s.u!==a.i){s.u=a.i;s.hd=this.H.t+.9;this.own()}}

  /* ---------- илгээх ---------- */
  one(a){const H=this.H,b=H.b,held=b.s==="held"&&b.by===a.i;const f=mx(0,ST.indexOf(a.st))|(a.dh?4:0)|(a.hup>.35?8:0)|(a.poke>0?16:0)|(a.hes?32:0)|(a.low>.6?64:0)|(held&&b.m==="hold"?128:0)|(a.hot>0?256:0);let A=0,O=0;const e=a.act;if(e){const m=a.mv,S=a.shx;A=m?act(a,1,MK.indexOf(m.k)*2+(m.h0?1:0),r2(m.t),0):S&&!S.end?act(a,2,SK.indexOf(S.k),r2(mi(9,S.ti||9)),r2(H.t-S.t0)):act(a,e.pas?3:e.blk?4:e.rbd?5:0,0,0,0)}if(a.ov)O=[CK().indexOf(a.ov.k),a.ow5,r2(a.ov.t),r2(a.ov.sp),a.ov.m?1:0,r2(a.ov.T??a.ov.c.T)];const r=[a.i,r2(a.x),r2(a.z),r2(a.w),r2(a.vx),r2(a.vz),f];if(A||O)r.push(A);if(O)r.push(O);return r}
  ball(){const H=this.H,b=H.b,S=b.shot,q=H.src||0;if(b.s==="held")return[H.bn,1,q,b.by,b.m==="hold"?1:0];const p=b.s==="pass",o=[H.bn,p?2:0,q,b.L,b.sn,H.last];return p?[...o,b.to,r2(b.pT),b.bp?1:0]:[...o,S?this.shotOut(S):0]}
  shotOut(S){return[S.by,S.pts,S.mk?1:0,S.ex?1:0,r2(S.T),r2(S.ct||0),SK.indexOf(S.k),S.dk?1:0,mx(0,GR.indexOf(S.g))]}
  shotIn(v,t){v=v.map(x=>nu(x,-1e4,1e4));const a=this.H.P[v[0]|0];return a?{by:a.i,team:a.team,pts:v[1]===3?3:2,mk:v[2],ex:v[3],t,T:v[4]/100,ct:v[5]/100,k:SK[v[6]]||"jump",dk:v[7],g:GR[v[8]]||"ok"}:null}
  out(){const H=this.H,U=H.P[H.user];if(H.cli)return{n:this.mn,r:1,u:H.user,a:U?[this.one(U)]:[]};const o={n:this.mn,r:1,u:H.user,a:H.P.filter(a=>!a.ow).map(a=>this.one(a)),b:this.ball(),s:[H.rn||0,Math.round(H.clk*10),Math.round(H.sh*10),Math.round(mx(0,H.dead)*10),H.per,H.poss,H.inb?H.inb.a:-1,H.sc[0],H.sc[1],H.end?1:0],w:this.S.flatMap(s=>[s.id,s.u,s.l])};if(++this.k%14===0)o.t=H.st.flatMap(s=>[s.p,s.a,s.r,s.s,s.b,s.fg,s.fa,s.t3]);return o}

  /* ---------- хүлээж авах ---------- */
  /* p: хэнээс, host: эзнээс ирсэн эсэх */
  inn(id,d,host){if(!d||typeof d!=="object")return;const H=this.H;
   if(!H.cli){const s=this.S.find(s=>s.id===id);if(!s||d.n!==this.mn||!d.r)return;const u=nu(d.u,-1,9,-1)|0;if(!s.l&&u>=0&&(u<5?0:1)===s.g&&u!==s.u&&H.t>s.hd&&!this.S.some(q=>q!==s&&q.u===u)){s.u=u;this.own()}else if(u===s.u)s.hd=0;if(Array.isArray(d.a))for(const v of d.a)if(Array.isArray(v)&&v[0]===s.u)take(H.P[s.u],v,H.t);return}
   if(!host){const s=this.S.find(s=>s.id===id);if(s&&d.n===this.mn&&Array.isArray(d.a))for(const v of d.a)if(Array.isArray(v)&&v[0]===s.u&&s.u!==H.user){const a=H.P[s.u];take(a,v,H.t).dir=H.t}return}
   if(!d.r||!Array.isArray(d.s)||!Array.isArray(d.b))return;if(d.n!==this.mn){this.mn=nu(d.n,0,1e9);this.n=-1;this.rn=-1;this.pd=null}
   if(Array.isArray(d.w)){const w=[];for(let i=0;i+2<d.w.length&&i<30;i+=3){const u=nu(d.w[i+1],0,9)|0;w.push({id:String(d.w[i]).slice(0,14),u,g:u<5?0:1,l:d.w[i+2]?1:0,r:1,nm:this.nm?this.nm(String(d.w[i])):""})}const m=w.find(s=>s.id===this.me);if(m&&!m.l&&H.user>=0&&(H.user<5?0:1)===m.g&&!w.some(s=>s!==m&&s.u===H.user))m.u=H.user;const k=JSON.stringify(w);if(k!==this.wk){this.wk=k;this.S=w;this.own()}}
   const s=d.s.map(v=>nu(v,-1e4,1e5));if(s[0]!==this.rn){this.rn=s[0];H.dead=0;H.inb=null;H.per=s[4];H.reset(s[5]?1:0,1);this.pd=null;this.n=-1;H.end=0}
   if(s[9]&&!H.end){H.end=1;H.endT=H.t}const c=s[1]/10;H.clk=ab(H.clk-c)>.4?c:H.clk+(c-H.clk)*.1;const q=s[2]/10;H.sh=ab(H.sh-q)>.4?q:H.sh+(q-H.sh)*.1;H.dead=s[3]/10;H.per=s[4];H.inb=s[6]>=0?{a:s[6]|0,t:s[6]<5?0:1,x:0,z:0,net:1}:null;if(!this.pd&&H.poss!==(s[5]?1:0)&&d.b[1]!==1)H.start(s[5]?1:0);if(H.t-this.sT>1.1)H.sc=[s[7],s[8]];
   if(Array.isArray(d.t)&&d.t.length===80&&H.t-this.sT>1.1)H.st.forEach((o,i)=>{const v=j=>nu(d.t[i*8+j],0,999)|0;o.p=v(0);o.a=v(1);o.r=v(2);o.s=v(3);o.b=v(4);o.fg=v(5);o.fa=v(6);o.t3=v(7)});
   if(Array.isArray(d.a))for(const v of d.a.slice(0,10))if(Array.isArray(v)){const a=H.P[v[0]|0];if(a&&(a.i!==H.user||H.inb&&H.inb.a===a.i)&&!(a.rx&&H.t-a.rx.dir<.4))take(a,v,H.t)}
   this.ballIn(d.b)}
  /* бөмбөгний мэдээ. pd: миний урьдчилж хийсэн, эзэн баталгаажуулаагүй байгаа зүйл */
  ballIn(R0){const H=this.H,n=nu(R0[0],0,1e9),q=R0[2],pd=this.pd,mine=q&&q[0]===this.me;this.lr=R0;let f=0;
   if(pd){const old=H.t-pd.t>1.2,held=R0[1]===1?R0[3]:-1;if(mine&&pd.q&&q[1]>=pd.q){this.pd=null;this.n=n;if(R0[1]===1&&!(H.b.s==="held"&&H.b.by===held))this.adopt(R0);return}
    if(pd.h!==void 0&&held===pd.h){this.pd=null;this.n=n;return}
    if(!old&&(n===pd.n||mine&&q[1]<pd.q||pd.q&&held===pd.i)){pd.n=n;return}
    this.pd=null;f=1}
   if(n!==this.n||f){this.n=n;this.adopt(R0)}}
  adopt(v){const H=this.H,b=H.b,x=b.x+(b.s==="held"?0:b.ox),y=b.y+(b.s==="held"?0:b.oy),z=b.z+(b.s==="held"?0:b.oz);if(v[1]===1){const a=H.P[v[3]|0];if(!a||b.s==="held"&&b.by===a.i)return;const was=b.s;b.x=x;b.y=y;b.z=z;H.give(a,v[4]?"hold":"drib");a.got=H.t;a.rc=0;a.fw=null;was==="pass"&&H.cb("catch",a);return}
   const L=v[3];if(!Array.isArray(L)||L.length<6)return;const l=L.map((q,i)=>nu(q,i<3?-20:-40,i<3?20:40)),ps=v[1]===2,S=!ps&&Array.isArray(v[6])?this.shotIn(v[6],H.t-nu(v[4],0,2e3)*.004):null;b.x=l[0];b.y=l[1];b.z=l[2];H.free(l[3],l[4],l[5],ps?"pass":"free");H.last=nu(v[5],0,9)|0;b.shot=S;b.done=0;b.lo=H.t;const by=H.P[H.last];b.wx=-CO(by.w)*8;b.wz=SI(by.w)*8;b.wy=0;
   if(ps){b.pt=0;b.to=nu(v[6],0,9)|0;b.pT=nu(v[7],5,400)/100;b.bp=v[8];const to=H.P[b.to];to.rc=1;to.fw=at(b.x-to.x,b.z-to.z);H.as={by:H.last,to:b.to,t:H.t};H.cb("pass",{a:by,to})}else if(S){if(by.shx)by.shx.rel=1;H.cb("shot",{a:by,g:S.g,ct:S.ct,ex:S.ex,mk:S.mk,three:S.pts===3,k:S.k});if(S.dk){H.A.shake(by.team?1:0,1);H.cb("dunk",by)}}
   /* эзний нислэг хаана явааг гүйцнэ */let k=nu(v[4],0,1500)|0;const c=H.cb,late=k>100;if(late){H.cb=()=>{};this.mute=1}while(k-->0&&b.s!=="held"){b.sn++;H.phys(.004)}if(late){H.cb=c;this.mute=0}b.ox=x-b.x;b.oy=y-b.y;b.oz=z-b.z;if(hy(b.ox,b.oy,b.oz)>3)b.ox=b.oy=b.oz=0}

  /* ---------- нэг алхам ---------- */
  pre(dt){}
  run(dt,inp){const H=this.H,b=H.b,U=H.P[H.user];if(H.dead>0)H.dead=mx(0,H.dead-dt);else if(!H.inb){H.clk=mx(0,H.clk-dt);if(b.s!=="free")H.sh=mx(0,H.sh-dt)}if(this.pd&&H.t-this.pd.t>1.4&&this.lr){this.pd=null;this.n=nu(this.lr[0],0,1e9);this.adopt(this.lr)}
   for(const a of H.P)a===U&&!(H.inb&&H.inb.a===a.i)?H.one(a,inp,dt,b.s==="free"&&!b.done&&!(H.dead>0)&&!inp):this.pup(a,dt)}
  pup(a,dt){const H=this.H,b=H.b,n=a.rx,held=b.s==="held"&&b.by===a.i;if(!n||H.t-n.t>1.5){a.dx=a.dz=0;a.fw=null;if(held&&b.m!=="hold"&&!a.act)b.m="hold";return}const A=n.A,q=H.t-n.t;
   if(n.nw){n.nw=0;if(A&&A[1]!==a.nan&&(!a.act||a.act.net||a.act.free)){a.nan=A[1];this.nact(a,A)}else if(!A&&a.act&&a.act.net&&a.act.c.T-a.act.t>.16&&!(a.act.out!==void 0&&a.act.out-a.act.t<.16)){a.act=null;a.mv=null;a.shx=null;a.blend(.18)}if(!a.act||a.act.net)sync(a,n,H.t);
    const O=n.O;if(O&&O[1]!==a.nao){a.nao=O[1];const v=a.over(CK()[O[0]],{at:O[2]/100,sp:cl(O[3]/100,.1,4),m:O[4],T:O[5]/100})}
    if(!a.mv)a.dh=n.f&4?1:0;a.hes=n.f&32?1:0;a.low=n.f&64?1:.35;if(n.f&16&&!(n.pf&16)&&!(a.poke>0))a.poke=.34;n.pf=n.f;if(n.f&256)a.hot=mx(a.hot,1);else if(a.hot>0&&H.cli)a.hot=0}
   if(!a.act||a.act.net)ease(a,dt);const s=q<.22?1:mx(0,1-(q-.22)*5);a.dx=n.vx*s;a.dz=n.vz*s;a.fw=n.w;a.st=ST[n.f&3];if(n.f&8)a.up5=1;
   if(held){const e=a.act;if(e&&(e.net&&a.shx&&!a.shx.rel||e.pas))b.m="act";else if(a.ov&&/pass/.test(a.ov.k))b.m="pass";else if(!a.mv){const h=n.f&128;if(h?b.m!=="hold":b.m!=="drib"){b.m=h?"hold":"drib";b.fresh=1;h||(a.dp=.02)}}}}
  /* үйлдлийг ижил бичлэг, ижил мөчөөс эхлүүлнэ */
  nact(a,A){const H=this.H,b=H.b,ty=A[12],held=b.s==="held"&&b.by===a.i,rz=H.rim(a.team),c=C(CK()[A[0]]),e=c.m.ev||{};a.mv=a.shx=null;const x=start(a,A,{end:()=>{a.shx=null}});
   if(ty===1){const k=MK[A[13]>>1],d=S2.MV[k];if(!d)return;const h0=A[13]&1;x.free=0;x.mvk=k;if(held){a.mv={k,d,t:A[14]/100,h0,h1:d.same?h0:1-h0};b.m="drib"}a.mvs=k;if(!H.cli)H.fool(a,(h0?1:-1)*(d.same?-1:1));H.cb("move",{a,k})}
   else if(ty===2){const k=SK[A[13]]||"jump",m=x.m,te=x.te;a.shx={k,t0:H.t-A[15]/100,ti:A[14]/100,rel:held?0:1,net:1};if(k==="float"){x.gd=t=>.5-.4*ss(.4,e.rel,t);x.gl=t=>1-ss(.45,.6,t);x.up=t=>ss(.25,.6,t)}else if(k[0]==="d")x.bp=(q,y,O)=>H.dunkBall(q,y,O,e.off,e.rel,rz,k==="dunk2"?2:1);else if(SK.indexOf(k)<4){x.gd=t=>.5-.34*ss(e.rel-.26,e.rel-.02,t);x.gl=t=>1-ss(e.rel-.02,e.rel+.05,t);x.up=t=>ss(e.off-.20,e.rel-.16,t)}else x.bp=(q,y,O)=>H.layBall(q,y,O,e.off,te,rz,m?0:1,k);if(held){b.m="act";H.cb("gather",a)}}
   else if(ty===3){x.pas=1;x.free=1;x.bp=(q,y,O)=>{H.handPos(q,O,.5);H.grip(q,O[0],O[1],O[2],1,1,.2)}}
   else if(ty===4){x.blk=1;H.cb("jump",a)}else if(ty===5){x.rbd=1;H.cb("jump",a)}}

  /* ---------- найзын машин: бөмбөгт хүрэх ---------- */
  touch(dt){const H=this.H,b=H.b,U=H.P[H.user];if(H.dead>0||b.s==="held")return;if(b.s==="pass"){const to=H.P[b.to];if(U&&U.team!==to.team&&!U.act&&!(U.stun>.2)&&U.pt!==H.as.t&&b.pt>.07){const d=hy(b.x-U.x,b.z-U.z);if(d<.62&&b.y<2.25*U.s){U.pt=H.as.t;if(R()<(.13+.30*(U.rd-.6))*2.2*(d<.4?1.4:.8)){to.rc=0;H.last=U.i;H.give(U,"hold");U.got=H.t;H.cb("steal",{a:U});this.ask("i",U);return}}}
    const d=hy(b.x-to.x,b.z-to.z);if(d<.50&&b.y<2.3||b.pt>=b.pT){if(d<1.6){to.rc=0;H.give(to,"hold");to.fw=null;to.got=H.t;this.pd={t:H.t,n:this.n,h:to.i};H.cb("catch",to)}else{H.free(b.vx,b.vy,b.vz);to.rc=0;b.lo=H.t}}return}
   if(!U||b.done||U.stun>.35||U.i===H.last&&H.t-(b.lo||-9)<.45)return;const up=b.shot&&H.t-b.shot.t<b.shot.T*.92&&!b.rim,A=U.act;let ok=0;if(A&&(A.blk||A.rbd)){if(ab(A.t-A.e.hit)>=.20)return;let d=9;for(const L of[0,1]){U.b.palm(L,o1);d=mi(d,hy(b.x-o1[0],b.y-o1[1],b.z-o1[2]))}if(up){if(A.blk&&d<.38&&H.t-b.shot.t<.34&&H.P[b.shot.by].team!==U.team)H.swat(U,H.P[b.shot.by]);return}ok=d<.57}else if(!up&&!A&&b.y<2.05*U.s)ok=hy(b.x-U.x,b.z-U.z)<.64;
   if(ok){const s=b.shot;H.last=U.i;s?H.cb("rebound",U):H.cb("pick",U);H.give(U,"hold");U.got=H.t;b.lo=0;this.ask("g",U)}}
  /* цагираг дундуур орлоо: дуу, гэрлийг шууд, оноог эзэн батална */
  basket(e){const H=this.H,b=H.b,s=b.shot,t=e?1:0,cz=e?-RZ:RZ;if(!s||this.mute)return;const S=H.st[s.by];if(this.sT!==H.t)this.sT=H.t;H.sc[t]+=s.pts;if((s.by<5)===(t===0)){S.p+=s.pts;S.fg++;s.pts===3&&S.t3++}if(s.ex){const c=s.dk?[2.4,1.0,.2]:[.16,2.3,.40];H.A.burst(0,RY-.05,cz,{n:s.dk?26:60,c,v:s.dk?2.2:2.9,s:.055,up:1.7,l:.7,w:.42,h:.10,g:8.5});s.dk||H.A.burst(0,RY,cz,{n:10,c,v:1.6,s:.17,k:1,up:1.2,l:.5,w:.35,h:.1,g:6})}H.A.cheer(s.dk||s.pts===3?1:.7);H.cb("score",{t,pts:s.pts,by:s.by,s,as:-1})}

  /* ---------- миний хийснийг эзэнд хэлэх ---------- */
  ask(k,a,...v){this.pd={t:this.H.t,n:this.n,q:++this.q,i:a.i};this.tell("b",k,this.q,a.i,...v);this.now()}
  shot(a,g){const b=this.H.b,S=b.shot;if(!S)return;S.g=g;this.ask("s",a,b.L,this.shotOut(S))}
  pass(a,to){const b=this.H.b;this.ask("p",a,b.L,to.i,r2(b.pT),b.bp?1:0)}
  steal(a,h){this.ask("t",a,this.H.b.L,h.i)}
  swat(d,a){this.ask("w",this.H.P[this.H.user]===a?a:d,this.H.b.L,d.i,a.i)}
  call(a){this.tell("c",a.i);this.now()}
  /* эзэн → нэг хүн: 1 тэнцвэр алдах, 2 унах, 3 бөмбөгөө алдах */
  hit(q,k,vx,vz){this.tell("h",q.i,k,r2(vx),r2(vz));this.now()}
  /* эзэн: бусдад сонсгох үйл явдал */
  news(k,d){const H=this.H;if(H.cli||!H.nt)return;const v={viol:()=>[d],out:()=>[d],buzzer:()=>[d],end:()=>[d],block:()=>[d.d.i,d.a.i],steal:()=>[d.a.i,d.h?d.h.i:-1],ankle:()=>[d.a.i,d.q.i],hot:()=>[d.i]}[k];if(v){this.tell("q",k,this.from||0,...v());k==="end"&&this.now()}}
  /* ирсэн үйл явдал */
  ev(id,k,v){const H=this.H,P=H.P,p=i=>P[nu(i,0,9)|0];if(k==="b"){H.cli||this.prop(id,v);return}
   if(k==="c"){const a=p(v[0]),h=H.H,s=this.S.find(s=>s.id===id);if(!s||s.u!==a.i||!h||h.team!==a.team||h===a)return;if(h.i===H.user||h.ow)this.cl={a,t:H.t};else if(!H.cli&&H.lane(h,a)>.35&&!(H.dead>0))H.pass(h,a);return}
   if(k==="h"){const a=p(v[0]),m=v[1];if(a.i!==H.user)return;if(m===3){a.stun=.35;return}if(a.act||H.b.by===a.i)return;if(m===2){a.play("fall",{sp:1.35,at:.25,bl:.2,end:s=>H.getup(s)});a.stun=2.6}else{a.stun=rr(.35,.7);a.vx+=nu(v[2],-300,300)/100;a.vz+=nu(v[3],-300,300)/100}return}
   if(k==="q"&&H.cli){if(v[1]===this.me)return;const e=String(v[0]),x=v.slice(2);if(e==="block")H.cb(e,{d:p(x[0]),a:p(x[1])}),H.A.cheer(.9);else if(e==="steal")H.cb(e,{a:p(x[0]),h:x[1]>=0?p(x[1]):null});else if(e==="ankle"){H.cb(e,{a:p(x[0]),q:p(x[1])});H.A.cheer(.95)}else if(e==="hot"){const a=p(x[0]);a.hot=22;H.cb(e,a)}else if(e==="viol"||e==="out"||e==="buzzer")H.cb(e,nu(x[0],0,9));else if(e==="end"&&!H.end){H.end=1;H.endT=H.t;H.cb(e,nu(x[0],0,1))}}}
  /* эзэн: найзын хийснийг шалгаад гүйцэтгэнэ */
  prop(id,m){const H=this.H,b=H.b,s=this.S.find(s=>s.id===id),k=m[0],q=nu(m[1],0,1e9),a=H.P[nu(m[2],0,9)|0];if(!s||a.team!==s.g||s.l&&s.u!==a.i||H.end)return;const L=Array.isArray(m[3])?m[3].map((v,i)=>nu(v,i<3?-20:-40,i<3?20:40)):null,held=b.s==="held"&&b.by===a.i;const x=b.x+(b.ox||0),y=b.y+(b.oy||0),z=b.z+(b.oz||0);this.from=id;
   const go=st=>{if(b.s==="held"){H.free(0,0,0)}b.x=L[0];b.y=L[1];b.z=L[2];H.free(L[3],L[4],L[5],st);b.ox=x-b.x;b.oy=y-b.y;b.oz=z-b.z;if(hy(b.ox,b.oy,b.oz)>2.5)b.ox=b.oy=b.oz=0;b.wx=-CO(a.w)*8;b.wz=SI(a.w)*8;b.wy=0};let ok=0;
   if(k==="s"&&held&&L&&Array.isArray(m[4])){const S=this.shotIn(m[4],H.t);if(S&&S.by===a.i){go("free");b.shot=S;b.done=0;H.last=a.i;H.reb=null;H.st[a.i].fa++;if(a.shx)a.shx.rel=1;H.cb("shot",{a,g:S.g,ct:S.ct,ex:S.ex,mk:S.mk,three:S.pts===3,k:S.k});if(S.dk){H.A.shake(a.team?1:0,1);H.cb("dunk",a)}ok=1}}
   else if(k==="p"&&held&&L){const to=H.P[nu(m[4],0,9)|0];if(to.team===a.team&&to!==a){go("pass");b.pt=0;b.pT=nu(m[5],5,400)/100;b.bp=m[6];b.to=to.i;b.shot=null;to.rc=1;to.fw=at(b.x-to.x,b.z-to.z);H.as={by:a.i,to:to.i,t:H.t};H.last=a.i;H.cb("pass",{a,to});ok=1}}
   else if(k==="g"){if(b.s==="free"&&!b.done&&!(H.dead>0)&&hy(b.x-a.x,b.z-a.z)<4.5){H.got(a);a.got=H.t;ok=1}}
   else if(k==="i"){if(b.s==="pass"&&H.P[b.to].team!==a.team){H.P[b.to].rc=0;H.last=a.i;H.st[a.i].s++;H.give(a,"hold");H.cb("steal",{a});ok=1}}
   else if(k==="t"&&L){const h=H.P[nu(m[4],0,9)|0];if(b.s==="held"&&b.by===h.i&&h.team!==a.team&&!(h.shx&&h.shx.rel)){go("free");b.shot=null;b.lo=H.t;b.done=0;H.last=a.i;if(h.ow)this.hit(h,3,0,0);else h.stun=.35;H.st[a.i].s++;H.cb("steal",{a,h});ok=1}}
   else if(k==="w"&&L){const d=H.P[nu(m[4],0,9)|0],o=H.P[nu(m[5],0,9)|0];if(d.team!==o.team&&(b.s==="held"&&b.by===o.i||b.s==="free"&&b.shot&&!b.done&&!b.rim&&b.shot.by===o.i)){go("free");b.shot=null;b.done=0;b.lo=H.t;H.last=d.i;H.reb=null;H.st[d.i].b++;H.cb("block",{d,a:o});H.A.cheer(.9);ok=1}}
   if(ok){H.src=[id,q];this.now()}this.from=0}

  /* ---------- эзэн солигдох ---------- */
  lead(on){const H=this.H,b=H.b;if(!!on===!H.cli)return;if(on){H.cli=0;H.bn=mx(this.n,0)+1;H.src=null;this.pd=null;H.rn=mx(0,this.rn);const h=H.H;for(const a of H.P){if(a.act&&a.act.net){a.act=null;a.mv=null;a.shx=null;a.blend(.2)}a.rx=null}if(h){b.m="hold";b.fresh=1;h.wait=.6}if(H.inb||H.dead>0){H.inb=null;H.dead=1;H.next={t:H.poss,k:"side"}}if(!this.S.some(s=>s.id===this.me))this.S.push({id:this.me,g:H.ut,u:H.user,l:0,hd:0,r:1});this.own()}else{H.cli=1;this.n=-1;this.rn=H.rn||0;H.reb=null;for(const a of H.P)a.cut=a.fin=null;this.own()}}
 }
 S2.BN=BN;

 /* ---------- волейбол: шийдвэр бүрийг (авах, өргөх, цохих, хаах, оноо) хүрсэн хүний машин гаргаж, бусад нь яг тэр байдлаас үргэлжлүүлнэ.
    Хариу хоцрох хугацаагаар бөмбөгийн нислэг үл мэдэг удааширдаг тул хүлээлт харагдахгүй ---------- */
 const r3=v=>Math.round(v*1e3),KD=["recv","save","set","over","hit","floor"],KI=["vrecv","vdig","dive"],SV=["l","q","r","p"],PH=["pre","serve","rally","dead"],WH=["ace","kill","block","out","net","err"],GK=["","perf","good","ok","e","l","no"],g5=g=>mx(0,GK.indexOf(g||""));
 const EV={recv:d=>[d.a.i,r2(d.q),g5(d.g),mx(0,KI.indexOf(d.k))],set:d=>[d.S.i,d.a.i,SV.indexOf(d.k),r2(d.q),g5(d.g)],spike:d=>[d.a.i,r2(d.pw),g5(d.g),SV.indexOf(d.k)],mark:d=>[r3(d.x),r3(d.z),d.inn?1:0],point:d=>[d.t,WH.indexOf(d.why),d.a?d.a.i:-1,d.so?1:0],end:t=>[t],serve:d=>[d.a.i,d.j?1:0,r2(d.pw)]};for(const k of["tip","stuff","soft","tool","free","shank","miss"])EV[k]=a=>[a.i];
 class VN{constructor(V,o){this.H=V;V.nt=this;this.me=o.me;this.tell=o.tell;this.now=o.now||(()=>{});this.host=o.host?1:0;this.hid="";this.S=[];this.n=-1;this.y="";this.mn=o.mn||0;this.D=null;this.T0=0;this.rt=0;this.rt0=0;this.q=null;this.hold=null;this.last=0;this.es=null;this.wl={};this.k=0;this.jq=[];this.fz=-1;this.ld=null;if(this.host){this.es=[];this.commit()}}
  /* хэн аль тоглогчийг хариуцах: багийнхаа хүмүүст ээлжлэн хуваана */
  seat(L){this.S=this.S.filter(s=>L.some(p=>p.id===s.id));for(const p of L){let s=this.S.find(q=>q.id===p.id);if(!s)this.S.push(s={id:p.id,g:p.g,u:-1});s.g=p.g;s.nm=p.nm;s.r=p.rdy?1:0}const k=this.S.map(s=>s.id+s.g+s.r+s.nm).join();if(k!==this.sk){this.sk=k;this.own()}}
  own(){const V=this.H,T=[0,1].map(g=>this.S.filter(s=>s.g===g));for(const a of V.P){const l=T[a.team],s=l.length?l[a.i%6%l.length]:null;a.hm=s&&s.id===this.me?1:0;a.ow=s&&!a.hm&&s.r?s.id:null;a.on=s&&(a.hm||s.r)?s.nm:void 0}const m=this.S.find(s=>s.id===this.me);if(m)V.ut=m.g;const N=V.nx;if(N&&N.a)N.u=!!N.a.hm;this.follow()}
  /* удирдах тоглогч: дараагийн хүрэлтийнх */
  follow(){const V=this.H,P=V.P,N=V.nx,ok=a=>a&&a.hm,go=a=>{if(ok(a)&&V.user!==a.i){V.user=a.i;V.cb("user",a)}return ok(a)};if(N&&go(N.a))return;if(V.bk){const m=V.bk.L.find(ok);if(m)return go(m)}if(V.ph==="pre"||V.ph==="serve"){if(go(V.sv))return;if(V.sv&&V.sv.team!==V.ut){const L=V.line(V.ut,0),m=[L[1],L[0],L[2]].find(ok);if(m)return go(m)}}if(!ok(P[V.user])){const m=P.find(ok);V.user=m?m.i:-1}}
  mine(a){return a.i===this.fz?1:a.ow?0:a.hm?1:this.host}
  /* ---------- шийдвэр гаргах ---------- */
  begin(){this.es=[]}
  note(k,d){if(this.es&&EV[k])this.es.push([k,...EV[k](d)])}
  commit(){const V=this.H,d=mx(0,V.t-this.T0),e=this.es||[];this.es=null;this.n++;this.y=this.me;this.last=1;this.fz=-1;this.hold=this.q=this.ld=null;this.D=this.enc(d,e);this.T0=V.t;this.rt0=this.rt;if(V.nx&&V.nx.a)V.nx.u=!!V.nx.a.hm;this.follow();this.now()}
  enc(d,e){const V=this.H,b=V.b,N=V.nx,t=v=>r3(v-V.t),nx=!N?0:N.k==="floor"?[5]:N.k==="recv"||N.k==="save"?[KD.indexOf(N.k),N.a.i,t(N.t),r3(N.x),r3(N.z),KI.indexOf(N.kind),N.ok?1:0,N.hard?1:0,r2(N.sl||0)]:N.k==="hit"?[4,N.a.i,t(N.t),r3(N.x),r3(N.y),r3(N.z),r2(N.q),SV.indexOf(N.sk),N.S.i]:[KD.indexOf(N.k),N.a.i,t(N.t),r3(N.x),r3(N.z),r2(N.q),N.jump?1:0,r3(N.h),(N.opt||[]).map(o=>[SV.indexOf(o.k),o.a.i,r2(o.r),r2(o.v),r2(o.T)])];
   return{n:this.n,y:this.me,d:r3(d),p:PH.indexOf(V.ph),v:V.srv,r:[...V.rot[0],...V.rot[1]],c:[V.sc[0],V.sc[1]],x:[V.tc|0,V.lt??-1,V.lh??-1,V.att??-1,V.side??-1,V.svd?1:0,V.rally|0,V.won??-1,V.end?1:0],b:[r3(b.x),r3(b.y),r3(b.z),r3(b.vx),r3(b.vy),r3(b.vz),r2(b.g),r2(b.spk||0),b.live?1:0],m:nx,o:V.opp?[V.opp.t,r2(V.opp.r),r2(V.opp.v),SV.indexOf(V.opp.k)]:0,s:V.set1?[V.set1.a.i,r3(V.set1.x),r3(V.set1.z),SV.indexOf(V.set1.k),t(V.set1.t),V.set1.S.i]:0,k:V.bk?[V.bk.t,t(V.bk.at),V.bk.L.map(a=>[a.i,r2(a.bl.r),a.bl.n|0,t(a.bl.tj)])]:0,j:V.svT&&V.svT.j?1:0,e}}
  /* ---------- бусдын шийдвэр ---------- */
  got(D){if(!D||typeof D!=="object"||!Array.isArray(D.b)||!Array.isArray(D.x)||!Array.isArray(D.r)||D.r.length!==12)return;const n=nu(D.n,-1,1e9,-1),hw=D.y===this.hid&&this.y!==this.hid&&n===this.n&&!this.host;if(n<this.n||n===this.n&&!hw||this.q&&this.q.n>=n)return;if(n===this.n+1){const E=this.rt-this.rt0-nu(D.d,0,2e4)/1e3,o=this.y+">"+D.y;/* хэнээс хэнд шилжсэнээр хоцролт өөр */if(E>-.6&&E<1.2)this.wl[o]=(this.wl[o]??0)+(cl(E,-.1,.6)-(this.wl[o]??0))*.35}if(hw)this.n=n-1;this.q=D}
  due(){const q=this.q,V=this.H;if(!q)return 0;if(q.n>this.n+1||V.t>=this.T0+nu(q.d,0,2e4)/1e3-.004){this.q=null;this.apply(q);return 1}return 0}
  apply(D){const V=this.H,b=V.b,P=V.P,T=V.t,far=D.n>this.n+1||this.n<0,u=(v,a=-1e5,c=1e5,d=0)=>nu(v,a,c,d),p=i=>P[u(i,0,11)|0],sv=(k,L,d)=>L[u(k,0,L.length-1)|0]||d;this.hold=this.ld=null;this.es=null;this.fz=-1;this.n=D.n;this.y=String(D.y);this.last=0;this.D=D;this.T0=T;this.rt0=this.rt;V.ts=mx(V.ts,.92);const ph=PH[u(D.p,0,3)|0],r=D.r.map(i=>u(i,0,11)|0);if(new Set(r).size===12){V.rot=[r.slice(0,6),r.slice(6)]}V.srv=D.v?1:0;V.sc=[u(D.c[0],0,99)|0,u(D.c[1],0,99)|0];
   if(ph==="pre"){V.pre(V.srv,far);this.follow();return}V.sv=P[V.rot[V.srv][0]];if(ph==="serve"){V.ph="pre";if(far)this.place();V.serve(V.sv,{j:D.j?1:0,pw:.7});this.follow();return}
   const x=D.x.map(v=>u(v,-1,999));V.ph=ph;V.tc=x[0];V.lt=x[1];V.lh=mx(0,x[2]);V.att=x[3];V.side=x[4];V.svd=x[5];V.rally=x[6];V.sm=null;V.xb=null;V.opp=Array.isArray(D.o)?{t:D.o[0]?1:0,r:u(D.o[1])/100,v:u(D.o[2])/100,k:sv(D.o[3],SV,"l")}:null;V.set1=Array.isArray(D.s)?{a:p(D.s[0]),x:u(D.s[1])/1e3,z:u(D.s[2])/1e3,k:sv(D.s[3],SV,"l"),t:T+u(D.s[4])/1e3,q:1,S:p(D.s[5])}:null;
   if(far)this.place();if(ph==="dead"){V.dt0=T;V.won=x[7]>0?1:0;V.nx=null;V.bk=null;for(const a of P)a.cel=a.team===V.won?rr(.1,.5):0;if(x[8])V.end=1}
   else{const l=D.b.map(v=>u(v)/1e3),h=hy(l[3],l[5])||1;b.x=l[0];b.y=l[1];b.z=l[2];b.vx=l[3];b.vy=l[4];b.vz=l[5];b.g=u(D.b[6],100,5e3)/100;b.spk=u(D.b[7],0,200)/100;b.live=D.b[8]?1:0;b.s="air";b.by=-1;b.t0=T;b.net=0;b.sk=1;const w=b.spk?34:5;b.wx=l[5]/h*w;b.wz=-l[3]/h*w;b.wy=0;
    const m=Array.isArray(D.m)?D.m:null;V.nx=null;V.bk=null;if(m){const k=KD[u(m[0],0,5)|0],a=p(m[1]),t=T+u(m[2])/1e3;if(k==="floor")V.nx={k};else if(k==="recv"||k==="save"){const N=V.nx={k,a,t,x:u(m[3])/1e3,z:u(m[4])/1e3,kind:sv(m[5],KI,"vrecv"),ok:m[6]?1:0,hard:m[7]?1:0,sl:u(m[8])/100,q:0,u:!!a.hm};V.tRecv(N);const S=V.setter(a.team,a);if(S)S.task=null}
     else if(k==="hit"){const M=V.nx={k,a,t,x:u(m[3])/1e3,y:u(m[4])/1e3,z:u(m[5])/1e3,q:u(m[6])/100,sk:sv(m[7],SV,"l"),S:p(m[8]),u:!!a.hm};V.tHit(M)}
     else{const N=V.nx={k,a,t,x:u(m[3])/1e3,z:u(m[4])/1e3,q:u(m[5])/100,jump:!!m[6],h:u(m[7],500,4e3)/1e3,u:!!a.hm&&k==="set",opt:(Array.isArray(m[8])?m[8]:[]).slice(0,6).map(o=>({k:sv(o[0],SV,"l"),a:p(o[1]),r:u(o[2])/100,v:u(o[3])/100,T:u(o[4],10,400)/100}))};V.tSet(N)}}
    if(Array.isArray(D.k)&&V.nx&&V.nx.k==="hit"){const B=V.bk={t:D.k[0]?1:0,at:T+u(D.k[1])/1e3,M:V.nx,L:[]};for(const q of(D.k[2]||[]).slice(0,3)){const a=p(q[0]);a.bl={r:u(q[1])/100,n:u(q[2])|0,u:a.hm,tj:T+u(q[3])/1e3};B.L.push(a)}}}
   for(const e of(D.e||[]).slice(0,6))this.play(e);const j=this.jq.filter(q=>q[1]===this.n);this.jq=[];for(const q of j)this.jump(...q);this.follow()}
  /* дуу, бичиг, статистик */
  play(e){const V=this.H,P=V.P,k=String(e[0]),v=e.slice(1).map(x=>nu(x,-1e5,1e5)),p=i=>P[cl(i,0,11)|0],s=V.st;if(!EV[k])return;let d;if(k==="recv"){d={a:p(v[0]),q:v[1]/100,g:"",k:KI[v[3]]};s[d.a.i].d++}else if(k==="set"){d={S:p(v[0]),a:p(v[1]),k:SV[v[2]],q:v[3]/100,g:""};s[d.S.i].a++}else if(k==="spike")d={a:p(v[0]),pw:v[1]/100,g:"",k:SV[v[3]]};else if(k==="mark")d={x:v[0]/1e3,z:v[1]/1e3,inn:v[2]};else if(k==="point"){const a=v[2]>=0?p(v[2]):null,w=WH[v[1]];d={t:v[0]?1:0,why:w,a,so:v[3]};if(a&&w!=="err"&&w!=="out"&&w!=="net"){const o=s[a.i];o.p++;w==="ace"?o.s++:w==="block"?o.b++:o.k++}}else if(k==="end")d=v[0]?1:0;else if(k==="serve")d={a:p(v[0]),j:v[1],pw:v[2]/100};else d=p(v[0]);V.cb(k,d)}
  place(){const V=this.H;for(const a of V.P){const h=V.home(a);a.x=h[0];a.z=h[1];a.w=V.fw(a.team);a.vx=a.vz=0;a.act=a.task=null;a.seen=0}}
  /* ---------- хүлээх, цагийн хурд ---------- */
  wait(x,y,z,a){const V=this.H;if(!this.hold)this.hold={x,y,z,t:this.rt,a};if(this.host&&this.rt-this.hold.t>(a.ow?1.1:0)){this.hold=null;this.fz=a.i;if(V.nx)V.nx.u=0;if(V.ph==="serve")V.dec(()=>V.srvHit(a))}}
  pace(w){const V=this.H,N=V.nx;if(this.hold)return .04;if(this.q)return 1.14;const a=N&&N.a||(V.ph==="serve"?V.sv:null);if(!a||V.ph==="dead"||this.mine(a))return w;const l=mx(0,(this.wl[this.y+">"+(a.ow||this.hid)]||0)+.015),T=N&&N.t?mx(.2,N.t-this.T0):.9;return cl(T/(T+l),.68,1)}
  pre(d0){const V=this.H;this.rt+=d0;if(this.ld&&this.host&&V.ph==="rally"&&this.rt-this.ld.t>1.1){const l=this.ld;this.ld=null;V.dec(()=>V.land5(l.x,l.z))}for(const a of V.P)a.vu=0;for(const s of this.S)if(s.id!==this.me&&s.r&&s.u>=0&&V.P[s.u]&&V.P[s.u].ow===s.id)V.P[s.u].vu=1;if(this.host&&this.last===0&&V.ph==="rally"&&V.nx===null&&this.rt-this.rt0>6)this.ld=this.ld||{x:V.b.x,z:V.b.z,t:this.rt}}
  land(x,z){const V=this.H;if(this.last)V.dec(()=>V.land5(x,z));else if(V.ph==="rally")this.ld={x,z,t:this.rt}}
  /* хаалтын үсрэлт: цохилтоос хэдэн секундын өмнө үсэрснээ илгээнэ */
  bj(a){const V=this.H;if(V.bk){this.tell("j",this.n,a.i,r3(V.bk.at-V.t),r2(a.bl.r));this.now()}}
  jump(id,n,i,jr,r){const V=this.H,a=V.P[nu(i,0,11)|0];if(!V.bk||!a.bl||a.ow!==id)return;const at=V.bk.at-nu(jr,-500,2e3)/1e3;a.bl.r=cl(r/100,-4.4,4.4);if(V.t<at){a.bl.tj=at;a.bl.go=1}else if(V.blockJump(a)&&a.act)a.act.t=mi(a.act.t+(V.t-at)*1.3,.80)}
  /* найзын удирдаж буй тоглогч саваагаар гүйж байвал түүний байрлалыг дагана */
  lead5(a){const n=a.rx;if(!n||!(n.f&1)||this.rt-n.t>.35)return 0;a.dx=n.vx+(n.x-a.x)*4;a.dz=n.vz+(n.z-a.z)*4;a.fw=n.w;a.st="def";return 1}

  out(){const V=this.H,a=V.P[V.user],o={n:this.mn,r:1,u:V.user};if(a&&a.hm)o.p=[a.i,r2(a.x),r2(a.z),r2(a.w),r2(a.vx),r2(a.vz),a.sk!==void 0&&V.t-a.sk<.12?1:0];if(this.D&&(this.last||this.host))o.d=this.D;if(this.host){o.w=this.S.flatMap(s=>[s.id,s.g,s.r]);if(++this.k%14===0)o.t=V.st.flatMap(s=>[s.p,s.k,s.b,s.a,s.d,s.s])}return o}
  inn(id,d,host){if(!d||typeof d!=="object"||!d.r)return;const V=this.H;if(host)this.hid=id;if(!this.host&&host){if(d.n!==this.mn){this.mn=nu(d.n,0,1e9);this.n=-1;this.y="";this.q=null;V.end=0}if(Array.isArray(d.w)){const w=[];for(let i=0;i+2<d.w.length&&i<36;i+=3){const s=String(d.w[i]).slice(0,14),o=this.S.find(q=>q.id===s);w.push({id:s,g:d.w[i+1]?1:0,r:d.w[i+2]?1:0,u:o?o.u:-1,nm:this.nm?this.nm(s):""})}const k=w.map(s=>s.id+s.g+s.r+s.nm).join();if(k!==this.sk){this.sk=k;this.S=w;this.own()}}
    if(Array.isArray(d.t)&&d.t.length===72&&V.ph!=="dead")V.st.forEach((o,i)=>{const v=j=>nu(d.t[i*6+j],0,999)|0;o.p=v(0);o.k=v(1);o.b=v(2);o.a=v(3);o.d=v(4);o.s=v(5)})}
   if(d.n!==this.mn)return;const s=this.S.find(s=>s.id===id);if(s){s.u=nu(d.u,-1,11,-1)|0;if(Array.isArray(d.p)){const a=V.P[nu(d.p[0],0,11)|0];if(a.ow===id)take(a,d.p,this.rt)}}if(d.d)this.got(d.d)}
  ev(id,k,v){if(k==="j"){if(v[0]===this.n)this.jump(id,v[0],v[1],v[2],v[3]);else if(v[0]>this.n&&this.jq.length<8)this.jq.push([id,v[0],v[1],v[2],v[3]])}}
  news(k,d){this.note(k,d)}
  lead(on){if(!!on===!!this.host)return;const V=this.H;this.host=on?1:0;if(on){this.hid=this.me;if(this.n<0){this.es=[];this.commit()}else this.hold=null}this.own()}}
 S2.VN=VN;
}
