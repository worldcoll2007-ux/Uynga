/* ===== Арена: нэг кадр. Тоглолт, камер, тэмдэг, дахин үзүүлэлт, зураг, дуу ===== */
{
 const S2=UP.S2,{ss,wr}=S2,PI=Math.PI,SI=Math.sin,CO=Math.cos,mi=Math.min,mx=Math.max,ab=Math.abs,hy=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.random;
 const snd=(k,v=1,x=0)=>S2.snd&&S2.snd(k,v,cl(x/9,-1,1)),FR=384;
 const mm=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;S2.mm=mm;
 class Show{constructor(o){Object.assign(this,o);const A=this.A,q=o.q??2;A.crew=this.crew;this.post=new S2.Post(q);this.cam=new S2.Cam(A);this.rep=null;this.buf=[];this.bi=0;this.rt=0;this.t=0;this.intro=0;this.fade=0}
  /* бичлэг: ясны хүснэгт ба бөмбөг */
  rec(dt){this.rt+=dt;if(this.rt<1/31)return;this.rt=0;const n=110,a=this.crew.a,W=S2.W*4,N=this.G.P.length;let f=this.buf[this.bi%n];if(!f)f=this.buf[this.bi%n]={m:new Float32Array(N*FR),b:new Float32Array(8),nt:[0,0]};for(let i=0;i<N;i++)f.m.set(a.subarray(this.G.P[i].row*W,this.G.P[i].row*W+FR),i*FR);const b=this.A.ball;f.b.set([b.position.x,b.position.y,b.position.z,b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w,1]);if(this.A.hp)f.nt=this.A.hp.map(h=>h.uN.value.x);this.bi++}
  /* дахин үзүүлэлт: сүүлийн s секундыг удаашруулж */
  replay(s,o){const n=mi(this.buf.length,Math.round(s*30));if(n<20)return;this.rep={i0:this.bi-n,n,t:0,sp:.42,...o};this.ui&&this.ui.show(0)}
  play(dt){const r=this.rep;r.t+=dt*30*(r.t>r.n*.35&&r.t<r.n*.8?r.sp*.75:r.sp);const N=this.buf.length,k=mi(r.t,r.n-1.01),i=Math.floor(k),w=k-i,a=this.buf[(r.i0+i)%N],b=this.buf[(r.i0+i+1)%N],T=this.crew.a,W=S2.W*4;for(let p=0;p<this.G.P.length;p++){const o=this.G.P[p].row*W,q=p*FR;for(let e=0;e<FR;e++)T[o+e]=a.m[q+e]*(1-w)+b.m[q+e]*w}const B1=this.A.ball,l=j=>a.b[j]*(1-w)+b.b[j]*w;B1.position.set(l(0),l(1),l(2));this.A.bs.position.copy(B1.position);B1.quaternion.set(b.b[3],b.b[4],b.b[5],b.b[6]);if(this.A.hp)this.A.hp.forEach((h,j)=>{h.uN.value.x=a.nt[j]*(1-w)+b.nt[j]*w});
   const c=this.A.cam,e=r.e,u=r.t/r.n,sd=r.side;c.up.set(0,1,0);if(r.vb){const o=r.vb.row*W,x=T[o+3],z=T[o+11];this.vx5=this.vx5===void 0||r.t<1?x:this.vx5+(x-this.vx5)*.08;c.position.set(this.vx5+sd*(3.4-u),1.9+.7*u,e*(-1.6+3.2*u)*1.0+z*.55);c.lookAt(this.vx5*.7+B1.position.x*.3,2.0+.2*(B1.position.y-2),B1.position.z*.35);c.fov=44}else{c.position.set(sd*(3.6-.9*u),1.15+.9*u,e*(8.4+1.5*u));c.lookAt(B1.position.x*.55,1.6+.45*(B1.position.y-1.2),e*11.6*.55+B1.position.z*.45);c.fov=34}c.aspect=this.A.asp;c.updateProjectionMatrix();this.A.foc.set(0,0,r.vb?0:e*11);if(r.t>=r.n-1.2)this.stop()}
  stop(){if(!this.rep)return;this.rep=null;this.ui&&this.ui.show(1);this.cam.first=1;if(this.A.hp)for(const h of this.A.hp)h.uN.value.x=9}
  /* нэг кадр */
  frame(dt,inp,w,h,out){this.sim(dt,inp);this.draw(w,h,out)}
  sim(dt,inp){const{G,A,ui}=this;this.t+=dt;this.dt=(this.dt||0)+dt;A.asp=innerWidth/innerHeight;const rp=this.rep;if(rp){if(inp&&(inp.sD||inp.pD||inp.mD)&&rp.t>8)this.stop();else this.play(dt)}
   if(!this.rep){if(this.hold){G.idle0?G.idle0(dt):G.step(0)}else{let left=mi(dt,.1);while(left>1e-5){const d=mi(left,1/40);G.step(d,this.inp(inp));left-=d;if(inp)inp.sD=inp.sU=inp.pD=inp.pU=inp.mD=inp.e=0}this.rec(dt)}
    if(this.intro>0){this.intro-=dt;this.fly(1-this.intro/this.iT)}else G.camera(this.cam,dt)}
   if(ui)ui.tick(dt);A.step(this.rep?dt*.4:dt)}
  draw(w,h,out){const{G,A,ui,crew}=this,dt=this.dt||0;this.dt=0;
   /* тэмдэг */const cm=A.cam;A.blob.n=A.ring.n=0;cm.updateMatrixWorld();for(const a of G.P){const X=a.b.X,s=a.s;if(this.rep)break;for(const j of[15,19]){const H=mx(0,X[j*3+1]-.09*s);A.put(A.blob,X[j*3],0,X[j*3+2],a.rw,.62*Math.exp(-H*9),.11+H*.2,.20+H*.2,.001)}A.put(A.blob,X[0],0,X[2],0,.30*Math.exp(-mx(0,X[1]-1)*1.2),.62,.62,0)}
   const b=A.ball.position,H=mx(0,b.y-A.br);A.put(A.blob,b.x,0,b.z,0,.6*Math.exp(-H*1.3),A.br*1.15+H*.04,A.br*1.15+H*.04,.002);
   if(ui){ui.begin(cm);if(!this.rep)G.hud(this,ui,dt);else{ui.x.font=`900 ${ui.h>560?26:17}px ${S2.font}`}}
   A.flush();crew.begin();const L0=this.q>1?6.5:3.2,L1=this.q>1?19:15;for(const a of G.P){const r=a.row*S2.W*4,x=crew.a[r+3],z=crew.a[r+11],d=hy(cm.position.x-x,cm.position.z-z)*(cm.fov/38);crew.add(a.row,a.head,{m:d<L0?0:d<L1?1:2,d:2,r:2})}for(const a of G.X||[])crew.add(a.row,a.head,{m:2,d:2,r:-1});crew.end();
   if(w){const s=this.post.gov(dt,this.q>1?.6:.5),W=Math.round(w*s/2)*2,Q=Math.round(h*s/2)*2;this.post.size(W,Q);A.render(this.dn,this.post.rt,W,Q);const u=this.post.mf.uniforms;this.look&&this.look(u,dt);this.post.end(this.dn,out)}}
  inp(i){return i?{[this.user]:i}:null}
  /* эхлэлийн нислэг */
  fly(u){const c=this.A.cam,e=u*u*(3-2*u),a=-1.9+1.9*e,r=15-5.6*e,y=9.5-5.2*e;c.position.set(SI(a)*r*.8,y,-CO(a)*r+0*e);c.up.set(0,1,0);c.lookAt(0,2.6-1.0*e,2+7*e);c.fov=52-13*e;c.aspect=this.A.asp;c.updateProjectionMatrix();this.A.foc.set(0,0,2+4*e);if(u>=1){this.cam.first=1}}
  dispose(){this.A.dispose();this.post.dispose();this.ui&&this.ui.dispose()}
 }
 S2.Show=Show;

 /* ---------- сагс: үйл явдал → самбар, дуу, үзэгчид ---------- */
 const GN={perf:["ТӨГС!","#35f06c"],ve:["ХЭТ ЭРТ","#ff5a4d"],e:["ЭРТ","#ffb03a"],l:["ОРОЙ","#ffb03a"],vl:["ХЭТ ОРОЙ","#ff5a4d"],ok:["БОЛОМЖИЙН","#fff"],ct:["ХААЛТТАЙ","#ff8a5a"]},O=S2.TC=["#2f6bff","#ff6a13"],Hp=S2.Hoops.prototype;
 S2.BBT=[{n:"ТЭНГЭР",ab:"ТНГ",c:"#1b4fc0",c2:"#0f3a9c",ic:"sky"},{n:"ГАЛ",ab:"ГАЛ",c:"#c94a06",c2:"#1a1310",ic:"fire"}];
 S2.bbOn=sh=>(k,d)=>{const G=sh.G,ui=sh.ui,A=sh.A,b=G&&G.b,x=b?b.x:0,me=G&&G.P[G.user];switch(k){
  case"bounce":snd("bounce",.55,x);break;case"floor":snd("bounce",mi(1,d*.16),x);break;case"rim":snd("rim",mi(1,d*.18),0);break;case"board":snd("board",mi(1,d*.16),0);break;case"catch":snd("catch",.5,x);break;case"pass":snd("pass",.4,x);break;case"move":snd("squeak",.55,x);R()<.5&&A.cheer(.26);break;case"jump":snd("squeak",.35,x);break;
  case"gather":snd("squeak",.4,x);break;
  case"shot":{A.cheer(.22);if(d.a.i===G.user&&ui){const g=GN[d.g]||GN.ok,dm=G.dr(d.a);sh.gt={t:g[0],c:g[1],T:1.25,a:d.a};const c=d.ct<.16?["ЧӨЛӨӨТЭЙ","#35f06c"]:d.ct<.45?["ОЙРХОН","#ffd23d"]:["ХААЛТТАЙ","#ff5a4d"];ui.feed([["ХАМГААЛАЛТ",c[0],c[1]],["ЗАЙ",dm.toFixed(1)+" м"]]);if(d.g==="perf")snd("perfect",.7)}break}
  case"dunk":snd("dunk",1);sh.cam.sh=1.4;sh.bump=1;sh.dk={t:G.t,a:d};break;
  case"ankle":ui&&ui.banner("ХӨЛИЙГ НЬ АВЛАА!",d.a.name,O[d.a.team],1.4);snd("ooh",1);break;
  case"block":ui&&ui.banner("ХААЛТ!",d.d.name,O[d.d.team],1.2);snd("ooh",.8);snd("hit",.8,x);sh.cam.sh=.7;break;
  case"steal":ui&&(d.a.i===G.user||d.h&&d.h.i===G.user||R()<.5)&&ui.banner("БУЛААЛАА!",d.a.name,O[d.a.team],1);snd("hit",.5,x);break;
  case"score":{const p=G.P[d.by],s=d.s;snd("swish",s&&s.dk?.5:1);snd("cheer",d.t===(G.ut)?1:.45);const n=G.st[d.by],big=d.pts===3||s&&(s.dk||s.k==="clutch"||s.k==="rev"||s.k==="euro");if(ui&&(big||d.by===G.user))ui.banner(s&&s.dk?"ДАНК!":d.pts===3?"3 ОНОО!":s&&s.k==="clutch"?"АГААРТ СОЛЬСОН!":s&&s.k==="rev"?"АР ТАЛААС!":s&&s.k==="euro"?"ЕВРО АЛХАМ!":"+2",`${p.name} · ${n.p} оноо`,O[d.t],1.5);if(sh.solo&&s&&(s.dk&&R()<.55||s.k==="clutch"&&R()<.4||G.buz&&d.pts===3))sh.rq={T:.75,e:d.t?-1:1,side:p.x>=0?-1:1};if(d.t===G.ut)sh.bump=.6;break}
  case"hot":if(ui)ui.banner("ГАЛ АВАЛЦЛАА!",d.name,"#ff3b1f",1.7);snd("fire",1);A.cheer(1);break;
  case"viol":ui&&ui.banner("24 СЕКУНД","Бөмбөг солигдоно","#ff3b30",1.4);snd("buzz",.7);break;case"out":snd("whistle",.6);break;
  case"buzzer":snd("buzz",1);if(A.hp)for(const h of A.hp){h.red=1;setTimeout(()=>h.red=0,1500)}if(d<G.np||G.sc[0]===G.sc[1])ui&&ui.banner(d>=G.np?"НЭМЭЛТ ЦАГ":"ХАГАС ДУУСЛАА",`${G.sc[0]} : ${G.sc[1]}`,"#fff",2.4);break;
  case"end":ui&&ui.banner(d===G.ut?"ЯЛАЛТ!":"ТОГЛОЛТ ДУУСЛАА",`${G.sc[0]} : ${G.sc[1]}`,O[d],3);A.cheer(1);A.eb=.75;snd("cheer",1);sh.over&&sh.over(d);break;
  case"rebound":snd("catch",.8,x);break}};
 const BL=(a,d,off,lk)=>a?[{k:"s",t:"ШИДЭХ",i:"shoot",h:"Space"},{k:"p",t:"ПАС",i:"pass",h:"E"},{k:"m",t:"МЭХ",i:"move",h:"F"},{k:"r",t:"ХУРД",i:"run",h:"Shift"}]:off?[{k:"s",t:"ҮСРЭХ",i:"up",h:"Space"},{k:"p",t:"НАДАД",i:"hand",h:"E"},{k:"m",t:"ХААЛТ",i:"swap",h:"F"},{k:"r",t:"ХУРД",i:"run",h:"Shift"}]:[{k:"s",t:"ХААХ",i:"up",h:"Space"},{k:"p",t:lk?"–":"СОЛИХ",i:"swap",h:"E"},{k:"m",t:"БУЛААХ",i:"hand",h:"F"},{k:"r",t:"ХУРД",i:"run",h:"Shift"}];
 S2.BBB=[{k:"s",p:"A",t:"ШИДЭХ",i:"shoot"},{k:"p",p:"B",t:"ПАС",i:"pass"},{k:"m",p:"C",t:"МЭХ",i:"move"},{k:"r",p:"D",t:"ХУРД",i:"run"}];
 const grade=s=>{const v=s.p*1+s.a*1.4+s.r*1.0+s.s*1.8+s.b*1.8-(s.fa-s.fg)*.5+4;const q=cl(v/26,0,1),L=[["A+",.88],["A",.76],["A-",.66],["B+",.56],["B",.46],["B-",.37],["C+",.28],["C",.19],["C-",0]];return[L.find(l=>q>=l[1])[0],mx(.08,q)]};
 Hp.hud=function(sh,ui,dt){const A=sh.A,u=this.P[this.user],b=this.b,s=mx(0,Math.ceil(this.sh-.01)),sx=this.dead>0||this.clk<this.sh?"":s;const ck=this.clk<60?(this.clk>=10?"0:"+String(Math.floor(this.clk)).padStart(2,"0"):this.clk.toFixed(1)):S2.mm(this.clk);ui.score(this.sc[0],this.sc[1],ck,this.per>this.np?"НЭМ":this.per+"-р хагас",sx,this.clk<59&&this.clk>10?null:null);
  const kk=Math.ceil(this.clk)+"|"+s+"|"+this.sc;if(kk!==this.ck5){this.ck5=kk;for(const h of A.hp)A.clock(h,this.clk<s?"":String(s),S2.mm(mx(0,Math.ceil(this.clk))));if(Math.ceil(this.clk)%(sh.q>1?1:3)===0||this.sc+""!==this.cs5){this.cs5=this.sc+"";A.board({a:{n:S2.BBT[0].n,c:"#1b4fc0",s:this.sc[0]},b:{n:S2.BBT[1].n,c:"#c94a06",s:this.sc[1]},clk:S2.mm(mx(0,Math.ceil(this.clk))),per:String(this.per),sh:s?String(s):""})}}
  if(sh.rq&&(sh.rq.T-=dt)<=0){const r=sh.rq;sh.rq=null;sh.replay(2.7,r)}
  /* цагираг */for(const a of this.P){if(!this.human(a)&&!(a.hot>0))continue;const me=a.i===this.user,y=a.b.X[1]>1.35*a.s?.45:1;A.put(A.ring,a.x,a.z,.50*a.s,a.hot>0?2:0,...(me?[1.4,.02,.02]:a.team?[1.4,.5,.06]:[.1,.45,1.5]),(a.hot>0?.95:1)*y)}
  if(!u){A.number(null);return}const st=this.st[u.i],[g,gp]=grade(st);ui.stat(g,gp,[[st.p,"ОНОО"],[st.r,"САМБАР"],[st.a,"ДАМЖУУЛАЛТ"],[st.fa?Math.round(st.fg/st.fa*100)+"%":"–","ОНОЛТ"]]);ui.labels(BL(u.ball,0,this.poss===u.team,this.lock));
  if(u.ball&&s<=9&&s>0&&this.clk>=s&&!this.dead){const c=CO(this.yaw||0),q=SI(this.yaw||0);A.number(":"+s,u.x-(.95)*c,u.z+(.95)*q,(this.yaw||0)+PI,s<=4?"#ff4a3d":"#fff")}else A.number(null);
  const big=ui.h>560,p=ui.at(u.x,0,u.z);for(const a of this.P){if(a===u||!this.human(a))continue;const e=ui.at(a.x,0,a.z);e&&ui.name(e[0],e[1]+(big?34:22),a.nick||a.name,{f:"#dfe6f2"})}if(p){const o=big?40:25;if(u.sta<.99)ui.bar(p[0],p[1]+o-(big?17:12),big?74:50,u.sta);ui.name(p[0],p[1]+o,u.nick||u.name,{star:1,c:u.hot>0?"#e0281a":"#111"})}
  {const c=this.nt&&this.nt.cl;if(c&&this.t-c.t<1.4){const X=c.a.b.X,q=ui.at(X[0],X[1]+.95,X[2]);q&&ui.tag(q[0]-24,q[1]-14,"НАДАД!","#35f06c")}}
  /* дамжуулах хүний сум */const m=u.ball&&sh.li&&hy(sh.li.x,sh.li.y)>.25?null:null;
  /* хэмжигч */const S=u.shx;let q=null;if(S&&S.hum&&S.ti<5){const v=(S.rl!==void 0?S.rl:this.t-S.t0)/S.ti,z=S.k==="layup"||S.ti<.35?.20:.15;q={v,z,st:S.rl!==void 0?(S.g?S.g==="perf"?"g":"b":""):v>1.18?"b":""};sh.mt={...q,T:.75,a:u};if(S.g)sh.mt.st=S.g==="perf"?"g":"b"}else if(sh.mt&&(sh.mt.T-=dt)>0)q=sh.mt;if(q){const X=u.b.X,c=ui.at(X[0],X[1]+.18,X[2]),e=ui.at(X[0],X[1]+1.0,X[2]);if(c&&e){const r=mx(big?56:36,ab(c[1]-e[1])*1.05);const lf=c[0]>ui.w*.75?0:0;ui.arc(c[0]-r*.10,c[1],r,q.v,q.z,q.st,lf);sh.mp=[c[0]-r*1.1,c[1]-r*.75]}}
  if(sh.gt&&(sh.gt.T-=dt)>0){const X=u.b.X,c=ui.at(X[0],X[1]+.9,X[2]);if(c)ui.tag(c[0]+(big?46:30),c[1]-(big?10:6),sh.gt.t,sh.gt.c,cl(sh.gt.T*3,0,1))}
  /* камерын гадна байгаа өөрийн тоглогч руу сум */if(!p||p[0]<8||p[0]>ui.w-8||p[1]>ui.h+20){const c=A.cam.position,dx=u.x-c.x,dz=u.z-c.z,yw=this.cy||0,rx=-dx*CO(yw)+dz*SI(yw);const x=rx>0?ui.w-26:26,y=ui.h*.6,X=ui.x;X.save();X.translate(x,y);X.scale(rx>0?1:-1,1);X.fillStyle="#ff3b30";X.beginPath();X.moveTo(12,0);X.lineTo(-6,-11);X.lineTo(-6,11);X.fill();X.restore()}
 };
}
