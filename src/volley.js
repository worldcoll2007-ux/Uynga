/* ===== Волейбол: сервис, хүлээж авах, өргөх, довтлох, хаалт. Нэг талд гурван хүрэлт, нэг хүн дараалан хоёр хүрэхгүй.
   Цагираг тэмдэг нь бөмбөгт хүрэх газар; гаднах цагираг дотоодтойгоо нийлэх мөч нь цохих мөч. ===== */
{
 const G=UP.gm,Q=G.S5,{B,S,own,hold,fly,arc,flat,near,loc,act,jump,turn,aim,SN,dir,NET}=Q,R=Math.random,cl=It,pad=G.pad,C=()=>UP.court,sd=g=>-dir(g),g0=9.81;
 const LV=[{v:4.7,er:.95,sp:11.5,bl:.20,ms:.15},{v:5.5,er:.58,sp:14,bl:.36,ms:.07},{v:6.1,er:.34,sp:16.5,bl:.50,ms:.03}],lv=()=>LV[cl(G.op.lv|0,0,2)];
 const V=G.V={st:0,srv:0,sid:"",rs:"",kn:"",x:0,z:0,T:0,ord:[0,0],sq:-1,w:0,at:"",bk:{}};let st={},ch=0,pa=-9,pk="a",sj=null,sv=null,hlp=0;
 const POS={1:[[0,5]],2:[[-1.9,4.4],[1.9,4.4]],3:[[.7,1.9],[-2.4,5.6],[2.4,5.6]],4:[[.7,1.7],[-2.7,4.8],[2.7,4.8],[0,7.3]]};
 const stat=(p,k,n=1)=>{const o=st[p.id]||(st[p.id]={n:p.name,g:p.g,p:0,b:0,r:0});o.g=p.g;o.n=p.name;o[k]+=n};
 /* бөмбөг h өндөрт буух цаг, газар */
 const atH=h=>{const D=B.vy*B.vy+2*g0*(B.y-h);if(D<0)return null;const t=(B.vy+Math.sqrt(D))/g0;return t<0?null:{t,x:B.x+B.vx*t,z:B.z+B.vz*t,h}};
 const may=p=>G.ph===2&&V.st===1&&B.k===2&&!B.bn&&!(B.by===p.id&&B.kd!=="b")&&!(B.tg===p.g&&B.tc>=3);
 const touch=(p,kd,v,at)=>{const tc=kd==="b"?0:(B.tg===p.g?B.tc:0)+1,f=at||[B.x,B.y,B.z];fly(p,f,v);B.tg=p.g;B.tc=tc;B.kd=kd;B.nh=0;B.bn=0;SN.hit(kd==="k"?14:kd==="v"?9:3)};
 const jit=e=>{const a=R()*6.283,r=Math.sqrt(R())*e;return[Math.sin(a)*r,Math.cos(a)*r]};
 /* торыг давах хамгийн хурдан шууд цохилт */
 const over=(f,to,sp)=>{let v;for(let i=0;i<14;i++){v=flat(f,to,sp);const t=-f[2]/(v[2]||1e-6),y=f[1]+v[1]*t-.5*g0*t*t;if(t<0||y>NET+B.r+.07)break;sp*=.92}return v};
 const open=g=>{const s=sd(1-g),l=Q.PL.filter(p=>p.g!==g);let b=[0,s*6.5],m=-1;for(let i=0;i<9;i++){const x=(R()*2-1)*3.9,q=s*(2.6+R()*5.8),d=near(l,{x,z:q}).d+(q*s>5?.5:0);d>m&&(m=d,b=[x,q])}return b};
 const setSpot=g=>[.8,sd(g)*1.45],atk=p=>[cl(Math.abs(p.x)<.7?(R()<.5?-2.5:2.5):p.x,-3.2,3.2),sd(p.g)*1.0];
 /* өргөлтийг хэнд өгөх: хүн байвал түүнд илүү */
 const target=p=>{const l=Q.PL.filter(q=>q.g===p.g&&q!==p);let b=null,m=-9;for(const q of l){const s=(q.k<2?.9:0)+R()*.8-Math.abs(q.z)*.05;s>m&&(m=s,b=q)}return b};
 const doPass=(p,q,low)=>{const e=(1-q)*1.9+.12,j=jit(e),t=setSpot(p.g);touch(p,low?"r":"o",arc([B.x,B.y,B.z],[t[0]+j[0],2.05,t[1]+j[1]],Math.min(4.75,Math.max(3.9,B.y+1.2)+R()*.35)));stat(p,"r")};
 const doSet=(p,q,low,to)=>{const t=to||target(p),a=t?atk(t):[0,sd(p.g)*1.2],j=jit((1-q)*1.2+.08);touch(p,low?"r":"o",arc([B.x,B.y,B.z],[a[0]+j[0],2.95,a[1]+j[1]*.6],4.35+R()*.2));V.at=t?t.id:""};
 const doOver=(p,q,to,low)=>{const j=jit((1-q)*2+.2);touch(p,low?"r":"o",arc([B.x,B.y,B.z],[cl(to[0]+j[0],-4.9,4.9),B.r,to[1]+j[1]],Math.min(4.8,3.5+R()*.5+(low?.5:0))))};
 const doSpike=(p,q,to,sp)=>{const j=jit((1-q)*1.8+.1),f=[B.x,B.y,B.z];touch(p,"k",over(f,[to[0]+j[0],B.r,to[1]+j[1]],sp))};
 /* хаалт: тор давж буй бөмбөгийг гараараа буцаана */
 const block=p=>{if(B.kd!=="k"||B.tg===p.g||p.y<.30||Math.abs(p.z)>1.1||Math.abs(B.z)>.34||B.vz*sd(p.g)<0||p.bq===B.sq)return 0;if(Math.abs(B.x-p.x)>.50||B.y>p.y+2.45||B.y<NET-.15)return 0;p.bq=B.sq;const back=R()<.66,s=sd(p.g),at=[B.x,B.y,-s*.02+s*.16*(back?-1:1)];touch(p,"b",back?[B.vx*.3+(R()-.5)*2,-1-R()*2.5,-Math.abs(B.vz)*.42*s]:[(R()-.5)*2.4,3.6+R(),s*(.8+R()*1.2)],at);stat(p,"b");p.k||(G.say("Хаалт!","#7dd3fc"),SN.hit(12));return 1};
 S.sub=()=>{if(G.vk!=="vb"||V.st!==1||B.k!==2||B.kd!=="k"||Math.abs(B.z)>.4)return;for(const p of Q.PL)if(p.k===0&&G.k||p.k===2&&G.host)if(block(p))return};

 /* ---------- эзэн: хэн авахыг тооцно ---------- */
 const plan=()=>{V.sq=B.sq;V.rs="";V.kn="";const L=atH(B.r);if(!L)return;const g=L.z*sd(0)>0?0:1,tc=B.tg===g?B.tc:0,s=sd(g);if(tc>=3)return;V.out=Math.abs(L.x)>4.62||Math.abs(L.z)>9.12;const l=Q.PL.filter(p=>p.g===g&&!(p.id===B.by&&B.kd!=="b"));if(!l.length)return;
  let kn=tc===0?"r":tc===1?"o":"k",c=null;if(kn==="k"){c=atH(2.92);if(!c||Math.abs(c.z)>3.4||c.t<.35||c.z*s<.05)kn="o"}if(kn==="o"){c=atH(2.05);if(!c||c.t<.12||c.z*s<.02)kn="r"}if(kn==="r"){c=atH(.92)||L;if(c.z*s<.1)c.z=s*.35}
  let b=null,m=99;for(const p of l){let d=$hy(p.x-c.x,p.z-c.z);if(p.k<2)d=kn==="k"?d*.62:d*.86-.25;if(kn==="k"&&V.at===p.id)d-=1.6;d<m&&(m=d,b=p)}V.rs=b.id;V.kn=kn;V.x=c.x;V.z=c.z;V.T=c.t;V.h=c.h;V.g=g;b.off=0;
  /* эсрэг талын хаалт: довтолгоог урьдчилж харна */
  V.bk={};if(kn==="k"){const f=Q.BT.filter(q=>q.g!==g).sort((p,q)=>Math.abs(p.z)-Math.abs(q.z))[0];if(f&&team()>1)V.bk={id:f.id,go:R()<lv().bl+.25,x:c.x+(R()-.5)*(1.1-lv().bl)}}};
 const team=()=>cl(G.op.n|0,1,4);
 const bot=(b,s)=>{const L=lv(),sg=sd(b.g),me5=V.rs===b.id&&B.k===2&&V.st===1;let tx=b.x,tz=b.z,v=L.v,fx=B.x,fz=B.z;b.cr=ce(b.cr,0,6,s);
  const l=Q.PL.filter(p=>p.g===b.g),base=()=>{const P=(POS[l.length]||POS[4]).slice(),hum=l.filter(p=>p.k<2);for(const h of hum){let q=0,m=99;P.forEach((p,i)=>{const d=$hy(p[0]-h.x,sg*p[1]-h.z);d<m&&(m=d,q=i)});P.splice(q,1)}const bs=l.filter(p=>p.k===2),i=bs.indexOf(b);return P[i%P.length]||[0,5]};
  if(G.ph!==2||V.st!==1||B.k!==2){const p=base();tx=p[0];tz=sg*p[1];v=3.4;fx=0;fz=-sg*3;
   if(B.k===1&&B.o===b.id&&G.ph===2){tx=b.sx||0;tz=sg*9.45;fx=b.sx||0;fz=0;if(V.w>1.5&&!(b.ac==="v"&&M.time-b.at<2)){act(b,"v");b.sv=0}if(b.ac==="v"&&M.time-b.at<.9){tx=b.x;tz=b.z;if(M.time-b.at>.50&&!b.sv){b.sv=1;const e=L.er,s2=-sg,t=[(R()*2-1)*3.3,s2*(5.6+R()*2.6)],j=jit(e*.9),f=loc(b,-.1,2.32,.35),bad=R()<L.ms*.8;V.st=1;touch(b,"v",arc(f,[t[0]+j[0],B.r,t[1]+j[1]+(bad?s2*2.6:0)],3.25+R()*.7+(L.er>.8?.4:0)),f)}}}}
  else if(me5){const c=V,ct=V.T;v=L.v*1.12;
   if(V.kn==="r"){tx=c.x;tz=c.z+sg*.34;b.cr=ce(b.cr,ct<.5?.4:0,8,s);if(V.out&&B.tc===0&&B.tg!==b.g&&b.skip!==B.sq){b.skip=B.sq;b.lv=R()<.75}
    if(!(V.out&&b.lv&&b.skip===B.sq)){const d=$hy(B.x-b.x,B.z-b.z);if(B.vy<0&&B.y<1.02&&d<1.15){const sp=Math.hypot(B.vx,B.vy,B.vz),tc=B.tg===b.g?B.tc:0,q=cl(1-L.er*(.30+sp/34)-(d>.75?.3:0),0,1);act(b,"r");if(R()<L.ms*(sp>12?2.6:.6)){const j=jit(3.4);touch(b,"r",arc([B.x,B.y,B.z],[B.x+j[0],B.r,B.z+j[1]+sg],3+R()));return}tc===0?doPass(b,q,1):tc===1?doSet(b,q*.85,1):doOver(b,q,open(b.g),1)}}else{tx=b.x;tz=b.z}}
   else if(V.kn==="o"){tx=c.x;tz=c.z+sg*.12;const d=$hy(B.x-b.x,B.z-b.z);if(B.vy<0&&B.y<2.10&&d<.95){const tc=B.tg===b.g?B.tc:0,q=cl(1-L.er*.42-(d>.5?.2:0),0,1);act(b,"o");tc>=2?doOver(b,q,open(b.g)):tc===0?doPass(b,q):doSet(b,q)}}
   else{/* довтолгоо: гүйж ирээд үсэрнэ */const ap=c.z+sg*(ct>.62?1.9:.42);tx=c.x+.12*sg;tz=ap;if(ct<.40&&b.y<=0&&b.jq!==B.sq&&$hy(b.x-c.x,b.z-c.z)<2.2){b.jq=B.sq;jump(b,5.3);act(b,"k");b.at=M.time+Math.max(0,ct-.25)}if(b.y>.2){b.x=ce(b.x,c.x+.10,7,s);b.z=ce(b.z,c.z+sg*.34,7,s)}
    const h=loc(b,-.1,2.16,.3),d=Math.hypot(h[0]-B.x,h[1]-B.y,h[2]-B.z);if(b.y>.3&&d<.75&&B.vy<0&&B.y<3.02){const f=[B.x,B.y,B.z];R()<L.ms?touch(b,"k",flat(f,[B.x,1.2,0],L.sp)):doSpike(b,1-L.er*.5,open(b.g),L.sp*(.86+R()*.2))}else if(B.vy<0&&B.y<1.1&&$hy(B.x-b.x,B.z-b.z)<1.1){act(b,"r");doOver(b,.5,open(b.g),1)}}
   fx=V.kn==="r"||V.kn==="k"?B.x:b.x;fz=V.kn==="o"?0:B.z}
  else{const p=base();tx=p[0];tz=sg*p[1];if(V.g===b.g&&V.kn==="o"&&V.rs&&p[1]>3){tz=sg*(3.4);tx=p[0]*1.05}/* довтлох хүн ойртоно */if(V.bk.id===b.id){tx=cl(V.bk.x,-4.2,4.2);tz=sg*.46;v=L.v*1.1;if(V.bk.go&&V.T<.20&&V.T>-.2&&b.y<=0&&b.bj!==B.sq&&Math.abs(b.x-V.bk.x)<.9){b.bj=B.sq;jump(b,5.2);act(b,"b")}}else if(V.g!==b.g&&p[1]<2.5){tx=p[0]*.4+B.x*.45;tz=sg*.95}}
  if(B.k===2&&V.st===1&&tz*sg<.40)tz=sg*.40;Q.botMove(b,tx,tz,v,s);if(b.z*sg<.32)b.z=sg*.32;const sp=$hy(b.vx,b.vz);sp>3.6&&!(b.y>0)&&(V.kn!=="k"||!me5)?turn(b,Math.atan2(b.vx,b.vz),s,9):b.y>.05?turn(b,sg>0?Math.PI:0,s,10):aim(b,fx,fz,s,9)};
 const serveNext=()=>{const l=Q.PL.filter(p=>p.g===V.srv).sort((a,b)=>a.id<b.id?-1:1);if(!l.length)return;const p=l[V.ord[V.srv]%l.length];V.sid=p.id;V.st=0;V.w=0;V.rs="";V.kn="";V.sq=-1;V.bk={};hold(p);B.tg=-1;B.tc=0;B.kd="";p.sx=(R()*2-1)*2.6;B.bn=0};
 const host=s=>{Q.fill();if(S.end&&(S.end.t-=s)<0){const w=S.end.w;S.end=null;G.over(w);return}V.w+=s;V.T-=s;if(G.ph===2){if(V.st===0&&(B.k===0||V.sid&&!Q.who(V.sid)))serveNext();if(V.st===2&&V.w>2.1){serveNext();G.hud(1)}if(V.st===1&&B.k===2&&V.sq!==B.sq)plan();if(V.st===1&&B.k===2&&B.t>9)point(1-B.tg);if(V.st===0&&V.w>14&&B.k===1){V.srv=1-V.srv;serveNext()}}for(const b of Q.BT)bot(b,s)};
 const point=w=>{if(V.st!==1)return;V.st=2;V.w=0;V.rs="";if(w!==V.srv){V.srv=w;V.ord[w]++}G.sc[w]++;const p=Q.who(B.by);p&&p.g===w&&(B.kd==="k"||B.kd==="v"||B.kd==="b")&&stat(p,"p");G.tell("gW",w,B.by,B.kd);told(w,B.by,B.kd);G.hud(1);const[a,b]=G.sc,m=Math.max(a,b);if(m>=G.op.to&&(Math.abs(a-b)>1||m>=G.op.to+6))S.end={t:1.5,w:a>b?0:1}};
 const told=(w,by,kd)=>{SN.whistle();if(!G.k)return;if(w===G.g){G.say(by===G.me()&&kd==="k"?"ГОЁ ДОВТОЛГОО!":by===G.me()&&kd==="v"?"ЭЙС!":by===G.me()&&kd==="b"?"ХААЛТААР ОНОО!":"Оноо!","#4ade80");SN.point()}else{G.say("Оноо алдлаа","#fca5a5");SN.bad()}};
 const land=()=>{if(!G.host||V.st!==1||G.ph!==2||B.bn>0)return;const x=B.x,q=B.z,inn5=Math.abs(x)<=4.5+B.r&&Math.abs(q)<=9+B.r,g=q*sd(0)>0?0:1;point(inn5?1-g:1-B.tg)};

 /* ---------- би ---------- */
 const steer=()=>{const e=Ct.k;return[cl(Ct.mx+(e.KeyD?1:0)-(e.KeyA?1:0),-1,1),cl(Ct.mz+(e.KeyW?1:0)-(e.KeyS?1:0),-1,1)]};
 const aimAt=()=>{const s=-sd(G.g),[a,b]=steer();if(Math.abs(a)<.25&&Math.abs(b)<.25)return open(G.g);return[cl(-a*s*3.7,-3.9,3.9),s*(b>.3?7.9:b<-.3?3.2:6.2)]};
 const mine=s=>{const p=Q.PL[0],c=C(),sg=sd(G.g),zl=(z.z-c.z)*sg;if(zl<.40){z.z=c.z+sg*.40;z.vz*sg<0&&(z.vz=0)}UP.mvk=1;const m=mt("gms");
  if(G.ph!==2){ch=0;m.hidden=!0;G.lab([["Цохих",0],["Өргөх",0],["Хаалт",0]]);return}
  if($hy(z.vx,z.vz)<.6)z.yaw+=Ze(z.yaw,B.k?Math.atan2(c.x+B.x-z.x,c.z+B.z-z.z):sg>0?Math.PI:0)*Math.min(1,s*8);
  /* сервис: дарж байгаад тавина, зурвас нь хүч */
  if(B.k===1&&B.o===p.id){if(sv!==B.sq){sv=B.sq;ch=0;Q.go5(cl(p.x,-3,3),sg*9.45,sg>0?Math.PI:0);G.say("Чиний сервис","#fde047")}z.z=c.z+sg*cl((z.z-c.z)*sg,9.2,11.6);UP.mvk=ch?0:.6;if(!ch&&pad.a1){ch=.001;S.go=0}
   if(ch&&!S.go){ch=Math.min(1,ch+s/1.05);if(!pad.a||ch>=1){S.go=M.time;S.pw=ch<.14?.70:ch;G.act("v")}}
   if(S.go&&M.time-S.go>.50){const k=S.pw,D=1.6+k*8.9,yo=cl(Ze(sg>0?Math.PI:0,M.yaw),-.5,.5),f=loc(p,-.1,2.32,.35),x=cl(p.x+Math.sin(yo)*(D+9)*(sg>0?-1:1),-5.4,5.4),j=jit(.25);S.go=0;ch=0;V.st=1;touch(p,"v",arc(f,[x+j[0],B.r,-sg*D+j[1]],3.75-k*.55),f)}
   z.yaw=sg>0?Math.PI:0;m.hidden=!ch||!!S.go;if(ch){if(S.vm!==1){S.vm=1;m.children[1].style.cssText="bottom:52%;height:27%";m.children[0].style.cssText="bottom:34%;height:57%"}m.children[2].style.bottom=ch*100+"%"}G.lab([[ch?"Тавь!":"Сервис",1],null,null]);return}
  m.hidden=!0;if(pad.a1){pa=M.time;pk="a"}if(pad.b1){pa=M.time;pk="b"}if(pad.j1&&!sj)G.act("b");
  const tc=B.tg===p.g?B.tc:0,ok=may(p)&&B.z*sg>-.2,you=V.rs===p.id&&V.st===1&&B.k===2,f=M.time-pa<.62;
  G.lab([[tc===0?"Авах":"Довтлох",ok],[tc===0?"Авах":"Өргөх",ok],["Хаалт",1]]);
  /* зогсож байвал бөмбөгийн доор өөрөө бага зэрэг ойртоно */
  if(you&&V.kn!=="k"&&z.on){const[a,b]=steer(),X=V.x-p.x,Z=V.z+sg*.2-p.z,d=$hy(X,Z);if(Math.abs(a)+Math.abs(b)<.15&&d<1.6&&d>.1){const k=Math.min(2.7*s,d)/d;z.x+=X*k;z.z+=Z*k;z.mv=Math.max(z.mv,.5);z.ph+=s*7}}
  if(sj){const r=sj;if(!may(p)||r.q!==B.sq){sj=null}else{const X=c.x+r.x-z.x,Z=c.z+r.z+sg*.34-z.z,k=1-Math.exp(-s*(z.on?5:7));z.x+=X*k;z.z+=Z*k;z.yaw+=Ze(z.yaw,sg>0?Math.PI:0)*Math.min(1,s*12);if(z.on&&M.time>=r.j){z.vy=5.3;z.on=0;G.act("k");G.at=M.time+Math.max(0,r.a-M.time-.25)}}}
  if(!ok)return;const X=B.x-p.x,Z=B.z-p.z,d=$hy(X,Z),age=M.time-pa,q=cl((age<.36?1:1-(age-.36)*1.7)-Math.max(0,d-.45)*.45,0,1);
  if((f||sj)&&p.y>.28&&B.y>p.y+1.75){const h=loc(p,-.1,2.14,.3),D=Math.hypot(h[0]-B.x,(h[1]-B.y)*.9,h[2]-B.z);if(D<.85&&(B.vy<.5)){const k=sj?1:q;sj=null;pa=-9;if(G.an[0]!=="k"){G.act("k");G.at=M.time-.22}pk==="b"&&tc<2?doSet(p,k):doSpike(p,k,aimAt(),16.5);M.shake=.25;return}}
  if(f&&pk==="a"&&tc>=1&&!sj&&z.on){const a=atH(2.90);if(a&&a.t<.66&&a.t>.14&&a.z*sg>.05&&a.z*sg<3.2&&$hy(a.x-p.x,a.z-p.z)<2.1){sj={x:a.x,z:a.z,a:M.time+a.t,j:M.time+Math.max(0,a.t-.37),q:B.sq};return}}
  if(sj)return;const to=()=>pk==="b"||tc===0;
  if(f&&(tc>=1||pk==="b"||B.vy>-6&&Math.hypot(B.vx,B.vz)<5)&&B.vy<0&&B.y<2.25&&B.y>1.62&&d<.90&&p.y<.3){G.act("o");pa=-9;tc===0?doPass(p,q):to()&&tc<2?doSet(p,q):doOver(p,q,aimAt());q>.85&&G.say("Сайн!","#4ade80");return}
  if(f&&B.vy<0&&B.y<1.15&&B.y>.18&&d<1.25){G.act("r");pa=-9;const sp=Math.hypot(B.vx,B.vy,B.vz),k=cl(q-Math.max(0,sp-10)*.03,0,1);tc===0?doPass(p,k,1):to()&&tc<2?doSet(p,k,1):doOver(p,k,aimAt(),1);k>.8&&G.say("Сайн!","#4ade80")}};
 const mark=()=>{const m=Q.ms.mk;if(!B.k||B.k!==2||V.st!==1||B.bn){m.visible=!1;return}const sg=sd(G.k?G.g:0),L=atH(B.r);if(!L){m.visible=!1;return}const my=L.z*sg>0,you=V.rs===G.me(),tc=my&&B.tg===G.g?B.tc:0;let c=you&&V.kn?atH(V.kn==="k"?2.92:V.kn==="o"?2.05:.95)||L:my?atH(.95)||L:L;m.visible=!0;m.position.set(C().x+c.x,C().y+.03,C().z+c.z);const u=m.material.uniforms;u.k.value=cl(c.t/1.25,0,1);u.c.value.setRGB(...(you?[.18,1,.42]:my?[1,1,1]:[1,.34,.26]));if(you&&hlp!==B.sq){hlp=B.sq;G.say(V.kn==="k"?"Довтол!":V.kn==="o"?"Өргө!":"Чи ав!","#4ade80")}};
 UP.sp5x=()=>G.vk==="vb"?[V.st,V.srv,V.sid,V.rs,V.kn,Math.round(V.x*100)/100,Math.round(V.z*100)/100,V.sq]:0;
 UP.sp5i=x=>{if(!Array.isArray(x)||G.vk!=="vb")return;const s5=te(x[0],0,2)|0;if(s5!==V.st&&!(V.st===1&&s5===0&&B.sq>(x[7]|0)))V.st=s5;V.srv=te(x[1],0,1)|0;V.sid=String(x[2]).slice(0,14);V.rs=String(x[3]).slice(0,14);V.kn=String(x[4]).slice(0,1);V.x=te(x[5],-9,9);V.z=te(x[6],-14,14)};

 const IC='<svg viewBox="0 0 32 32" fill="none" stroke="#9ecbff" stroke-width="2"><circle cx="16" cy="16" r="12"/><path d="M16 16C12 9 13 6 15 4M16 16c8 0 10.500 2.500 11.500 5M16 16c-4 7-7 8-10 7.500M9.500 6c-1.500 6 1 11 6.500 10M27.500 13c-6-2-10 .5-11.500 3M13 27.500c4.500-4 5-8 3-11.500"/></svg>';
 UP.games.vb={n:"Волейбол",ic:IC,hue:212,d:"Заал. Сервис, өргөлт, довтолгоо, хаалт",teams:1,pad:1,def:{n:3,lv:1,to:15},opts:[{k:"n",l:"Баг",v:[[2,"2–2"],[3,"3–3"],[4,"4–4"]]},{k:"lv",l:"Бот",v:[[0,"Амархан"],[1,"Дунд"],[2,"Хэцүү"]]},{k:"to",l:"Оноо",v:[[7,"7 хүртэл"],[15,"15 хүртэл"],[25,"25 хүртэл"]]}],
  hp:["Ногоон цагираг: чи авах газар. Дээр нь очоод цагираг нийлэх үед дар","Авах: эхний хүрэлт. Өргөх: найздаа","Довтлох: торны ойр өөрөө үсэрч цохино","Хаалт: торны дэргэд, эсрэг тал цохих үед","Сервис: дарж байгаад ногоон дээр тавь"],hk:["Ногоон цагираг: чи авах газар. Цагираг нийлэх үед дар","Зүүн товч: авах, довтлох (торны ойр өөрөө үсэрнэ)","Баруун товч: найздаа өргөх","Space: хаалт","Сервис: зүүн товчийг дарж байгаад ногоон дээр тавь","A, D, W, S: цохих чиглэл"],
  enter(){st={};Q.begin(1);S.vm=0;V.st=0;V.sid="";V.rs="";V.srv=0;V.ord=[0,0];sj=null;sv=null;ch=0;pa=-9},leave(){Q.end5();S.vm=0;const m=mt("gms");m.children[0].style.cssText=m.children[1].style.cssText=""},see(){Q.see();V.st=0},gone(p){Q.gone(p)},
  phase(p){S.end=null;if(p===1){B.k=0;V.st=0;V.sid="";V.ord=[0,0];V.srv=R()<.5?0:1;st={};sj=null;const l=[G.me(),...G.peers().filter(q=>q.gx.g===G.g).map(q=>q.i)].sort(),i=l.indexOf(G.me()),P=POS[Math.max(2,Math.min(4,l.length))],q=P[(i+1)%P.length];G.k&&Q.go5(q[0],sd(G.g)*q[1],G.g?Math.PI:0)}if(p===2)SN.whistle();if(p===3){SN.whistle();G.win===G.g?Et.quest():SN.bad()}},
  swap(){Q.go5(0,sd(G.g)*5,G.g?Math.PI:0);if(B.k===1&&B.o===G.me()){own();B.k=2;B.o="";B.vy=1}},land,pose:o=>Q.pose(o),out:()=>Q.out(),inn:(p,d,q)=>Q.inn(p,d,q),pre:()=>{if(pad.j1&&sj)Ct.jump=0;return 0},
  ev(p,e,n){if(e==="gW"&&!G.host){const w=te(n[0],0,1)|0,b=String(n[1]).slice(0,14),k=String(n[2]).slice(0,1),q=Q.who(b);q&&q.g===w&&"kvb".includes(k)&&stat(q,"p");V.st=2;told(w,b,k)}},
  hud(){return[G.ph===1?"Бэлэн үү?":`${G.op.to} хүртэл`,G.ph===2?`${V.srv?"Улбар шар":"Хөх"} сервис`:""]},
  sum(){const w=G.win===G.g,l=Object.values(st).sort((a,b)=>b.p-a.p||b.r-a.r);return{win:w,h:w?"Хожлоо!":"Хожигдлоо",p:`${G.TN[0]} ${G.sc[0]} : ${G.sc[1]} ${G.TN[1]}`,hd:1,rows:[["Тоглогч","Оноо","Авалт","Хаалт"],...l.map(o=>Object.assign([G.esc(o.n),o.p,o.r,o.b],{c:G.TC[o.g]}))]}},
  tick(s,w){if(!C()||!Q.ms)return;Q.roster(w);if(!w&&G.k)mine(s);if(G.host&&!w)host(s);G.ballStep(s);if(!w&&G.k&&G.ph<3){const p=Q.PL[0],sg=sd(G.g),far=cl((Math.abs(p.z)-5)/3.2,0,1);/* ар талын шийдийн доогуур харна */UP.cdt=5-1.2*far;UP.cht=.55-.55*far;Q.cam5(s,p.x*.55+(B.k?B.x*.25:0),-sg*4.5,1.7)}mark();Q.draw(s,w)}};
}
