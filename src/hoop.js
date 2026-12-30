/* ===== Сагсан бөмбөг: цохиж явах, дамжуулах, шидэх, шургах, данк, булаах, хаалт. Ботууд, найзууд, чөлөөт шидэлт. ===== */
{
 const G=UP.gm,Q=G.S5,{B,S,own,hold,fly,arc,flat,near,loc,act,acOf,who,jump,turn,aim,SN,dir,ce2}=Q,R=Math.random,cl=It,pad=G.pad,C=()=>UP.court,KEY=.60;
 const LV=[{v:4.3,sh:.55,st:.10,bl:.25,it:.16},{v:5.1,sh:.74,st:.17,bl:.42,it:.30},{v:5.8,sh:.90,st:.26,bl:.60,it:.42}],lv=()=>LV[cl(G.op.lv|0,0,2)];
 let st={},ch=0,sdt=0,call=null,first=0,wait=0,tip=0;
 const hz=g=>dir(g)*C().ring[0],free=()=>!!G.op.fr;
 /* чөлөөт шидэлтэд урдаа байгаа шийд рүү */
 const goal=p=>free()?(p.k?(p.z>0?1:-1):(Math.cos(M.yaw)*1.4+p.z*.12>0?1:-1))*C().ring[0]:hz(p.g),dist=p=>$hy(p.x,goal(p)-p.z);
 const three=p=>{const d=goal(p)>0?1:-1,q=C().kz-p.z*d;return q>5.4||(p.x/4.3)**2+(q/5.4)**2>1};
 const chance=d=>d<2.4?.96:d<4.2?.88:d<6?.76:d<7.6?.62:d<9.5?.44:Math.max(.04,.32-.09*(d-9.5));
 const foes=p=>Q.PL.filter(q=>q.g!==p.g),press=p=>{if(free())return 0;const h=goal(p),l=foes(p);let m=0;for(const q of l){const dx=q.x-p.x,dz=q.z-p.z,d=$hy(dx,dz);if(d>1.7)continue;const L=$hy(p.x,h-p.z)||1,f=(dx*-p.x+dz*(h-p.z))/(d*L||1);m=Math.max(m,(1-d/1.7)*(f>.1?1:.35)*(q.y>.25?1.5:1))}return Math.min(1,m)};
 const stat=(p,k,n=1)=>{const o=st[p.id]||(st[p.id]={n:p.name,g:p.g,p:0,r:0,s:0,b:0,a:0});o.g=p.g;o.n=p.name;o[k]+=n};

 /* ---------- шидэлт ---------- */
 const shoot=(p,q,lay)=>{const h=goal(p),d=dist(p),pr=press(p),[,ry]=C().ring,s=loc(p,lay?-.12:-.04,lay?2.12:2.14,.30),pts=three(p)&&!lay?3:2;let k=chance(d)*(q>.9?1.22:.25+.85*q)*(1-.5*pr);if(p.k===2)k=chance(d)*lv().sh*(1-.45*pr);if(lay)k=(p.k===2?.70+.26*lv().sh:.97)*(1-.35*pr);
  let ex=0,ez=0;if(R()>Math.min(.985,k)){const a=R()*6.283,e=.24+R()*.26+(1-Math.min(1,q))*.30*R();ex=Math.sin(a)*e;ez=Math.cos(a)*e}
  const top=lay?ry+.50+Math.max(0,d-1)*.12:Math.min(C().H-.28,ry+.80+.12*d),v=arc(s,[ex,ry,h+ez],top);fly(p,s,v,{sh:{g:p.g,p:pts}});act(p,lay?"l":"s");SN.bounce(1.2);stat(p,"s")};
 const pass=(p,t)=>{act(p,"p");p.yaw=Math.atan2(t.x-p.x,t.z-p.z);if(!p.k)z.yaw=p.yaw;const s=loc(p,0,1.36,.55),d=$hy(t.x-p.x,t.z-p.z),T=d/11.5,x=cl(t.x+t.vx*T*.9,-5.3,5.3),q=cl(t.z+t.vz*T*.9,-12,12),v=d>8?arc(s,[x,1.35,q],1.36+.5+d*.07):flat(s,[x,1.30,q],11.5);fly(p,s,v,{to:t.id});SN.hit(3)};
 const knock=h=>{const a=R()*6.283;fly(h,loc(h,-.3,.8,.45),[h.vx*.5+Math.sin(a)*2.4,1.6+R(),h.vz*.5+Math.cos(a)*2.4]);B.g=-1};
 const steal=(p,h,k)=>{act(p,"t");if(R()<k){SN.hit(4);stat(p,"b");R()<.66?hold(p):knock(h);return 1}return 0};
 /* шидэлтийг агаарт хаах: гар нь бөмбөгний ойролцоо */
 const block=p=>{if(B.k!==2||!B.sh||B.sh.g===p.g||B.t>.42||p.y<.18||p.bk===B.sq)return;const h=loc(p,0,2.18,.22),d=Math.hypot(h[0]-B.x,(h[1]-B.y)*.8,h[2]-B.z);if(d>.62)return;p.bk=B.sq;const a=[B.x,B.y,B.z],v=[-B.vx*.30+(R()-.5)*2,1+R()*1.4,-B.vz*.30+(R()-.5)*2];fly(p,a,v);B.g=-1;SN.hit(9);stat(p,"b");p.k||G.say("Хаалт!","#7dd3fc")};
 const canTake=(p,r5=1)=>{if(B.k!==2||B.lk>=0&&B.lk!==p.g&&M.time<B.lu||p.id===B.by&&B.t<(B.sh?.7:.45)||B.t<.09)return 0;const dy=B.y-p.y;if(dy<-.2||dy>(p.y>.2?2.4:2.15))return 0;if(B.sh&&!B.rm&&!B.dn&&!B.bn&&B.y>1.9)return 0;const o=B.to&&B.to!==p.id&&(who(B.to)||{}).g!==p.g;return $hy(B.x-p.x,B.z-p.z)<(B.to===p.id?1.05:o?.52:.78)*r5};
 const take=p=>{const l=B.sh?"r":"";hold(p);if(l)stat(p,"r")};

 /* ---------- би ---------- */
 const mate=p=>{let b=null,m=-9;const fx=Math.sin(M.yaw),fz=Math.cos(M.yaw);for(const q of Q.PL){if(q===p||q.g!==p.g)continue;const dx=q.x-p.x,dz=q.z-p.z,d=$hy(dx,dz)||1,s=(dx*fx+dz*fz)/d*1.6-Math.max(0,d-9)*.1+Math.min(1.5,near(foes(p),q).d)*.3;s>m&&(m=s,b=q)}return b};
 const mine=s=>{const p=Q.PL[0],have=B.k===1&&B.o===p.id;UP.mvk=ch?.30:have?.90:1;const play=G.ph===2;
  if(!play){ch=0;mt("gms").hidden=!0;G.lab([["Шидэх",0],["Дамжуулах",0],["Үсрэх",0]]);return}
  if(have){const d=dist(p),hx=C().x,hq=C().z+goal(p);
   if(pad.a1&&!ch&&!S.dk){const sp=$hy(z.vx,z.vz),to=(z.vx*(hx-z.x)+z.vz*(hq-z.z))/((sp||1)*(d||1));
    if(d<3.3&&d>.7&&sp>4.2&&to>.72&&z.on&&!foes(p).some(q=>q.y>.3&&$hy(q.x-p.x,q.z-p.z)<1.2)){S.dk={t:0,x:z.x,z:z.z,y:z.y};G.act("d");tip=1}
    else if(d<2.7&&sp>1.2){z.yaw=Math.atan2(hx-z.x,hq-z.z);G.act("l");S.lay=.20;if(z.on){z.vy=4.2;z.on=0}ch=1e-3;S.am=1}
    else{ch=1e-3;S.am=0;S.tap=0;G.act("c")}}
   if(ch){ch+=s;z.yaw+=Ze(z.yaw,Math.atan2(hx-z.x,hq-z.z))*Math.min(1,s*15);
    if(S.am){if(ch>S.lay){ch=0;Q.roster();shoot(Q.PL[0],1,1)}}
    else{if(ch>.30&&ch-s<=.30&&z.on&&d>1.6){z.vy=3.5;z.on=0}if(pad.a0&&ch<.16)S.tap=1;const rel=S.tap?ch>.42:pad.a0||!pad.a||ch>.98;
     if(rel){const e=Math.abs(ch-KEY),q=S.tap?.45:e<.055?1:e<.13?.86:Math.max(0,.80-(e-.13)*2.4);ch=0;Q.roster();shoot(Q.PL[0],q);S.tap||G.say(q===1?"Төгс!":q>.8?"Сайн":e>0&&q<.5?"Цаг нь биш":"",q===1?"#4ade80":q>.8?"#fde047":"#fca5a5")}}
    const m=mt("gms");m.hidden=!ch||!!S.am||!!S.tap;if(ch){m.children[2].style.bottom=ch/.98*100+"%"}}
   else if(pad.b1){const t=mate(p);t?pass(p,t):free()||G.say("Дамжуулах хүн алга")}
   G.lab([[d<2.7?"Шургах":"Шидэх",1],free()&&!G.peers().length?null:["Дамжуулах",1],["Үсрэх",1]])}
  else{ch=0;mt("gms").hidden=!0;const h=B.k===1&&who(B.o),f=h&&h.g!==p.g?$hy(h.x-p.x,h.z-p.z):99;S.cd-=s;
   if(pad.a1&&S.cd<=0&&!free()){S.cd=.75;if(f<1.55){const back=Math.cos(Ze(h.yaw,Math.atan2(p.x-h.x,p.z-h.z)));z.yaw=Math.atan2(h.x-p.x,h.z-p.z);steal(p,h,(h.k===2?[.60,.46,.36][G.op.lv|0]:.42)*(back>.1?1:.55))||G.say("Амжсангүй","#cbd5e1")}else G.act("t")}
   if(pad.b1&&h&&h.g===p.g){call={id:p.id,t:M.time};G.tell("gC");G.say("Надад!")}
   if(pad.j1){G.act("b")}
   if(canTake(p,pad.a?1.35:1))take(p);G.lab(free()?[["Авах",1],null,["Үсрэх",1]]:h&&h.g===p.g?[["Булаах",0],["Надад!",1],["Үсрэх",1]]:[["Булаах",f<1.7],["Дуудах",0],["Хаалт",1]])}
  block(p)};
 /* данк: цагираг руу нисэж, дээрээс нь шааж оруулна */
 const pre=s=>{const D=S.dk;if(!D){return 0}D.t+=s;const c=C(),p=Q.PL[0]||{g:G.g,k:0,z:0},h=free()?(D.z>c.z?1:-1)*c.ring[0]:hz(G.g),sg=h>0?1:-1,tx=c.x+cl((D.x-c.x)*.25,-.30,.30),tz=c.z+h-sg*.46,k=Math.min(1,D.t/.44),e=k*k*(3-2*k);
  z.x=tt(D.x,tx,e);z.z=tt(D.z,tz,e);z.yaw+=Ze(z.yaw,Math.atan2(c.x-z.x,c.z+h-z.z))*Math.min(1,s*16);const top=1.12;z.y=c.y+(D.t<.44?Math.sin(k*1.571)*top:D.t<.80?top-.10*Math.sin((D.t-.44)/.36*3.14):Math.max(0,top-6.5*(D.t-.80)**2-1.2*(D.t-.80)));z.on=0;z.vx=z.vz=z.vy=0;z.mv=.2;z.ph+=s*2;M.cd=ce(M.cd,3.6,4,s);
  if(D.t>.46&&!D.d){D.d=1;if(B.k===1&&B.o===G.me()){fly(Q.PL[0],[0,c.ring[1]+.09,h],[0,-5.6,0],{sh:{g:G.g,p:2}});M.shake=.55;SN.rim(9);SN.board(6);G.say("ДАНК!","#ffb347")}}
  if(D.t>.80&&z.y<=c.y+.01){z.y=c.y;z.on=1;S.dk=null}Ct.jump=0;return 1};

 /* ---------- ботууд ---------- */
 const SPOT=[[0,6.6],[-3.7,4.4],[3.7,4.4],[-4.2,1.0],[4.2,1.0],[-2.0,1.6],[2.0,1.6]];
 const lane=(a,b,l)=>{const dx=b.x-a.x,dz=b.z-a.z,L=dx*dx+dz*dz||1;return l.some(q=>{const k=((q.x-a.x)*dx+(q.z-a.z)*dz)/L;return k>.08&&k<.94&&$hy(a.x+dx*k-q.x,a.z+dz*k-q.z)<.75})};
 const marks=()=>{for(const g of[0,1]){const f=Q.PL.filter(p=>p.g!==g),l=Q.BT.filter(b=>b.g===g),hum=Q.PL.filter(p=>p.g===g&&p.k<2);const left=[...f];for(const h of hum){if(left.length<=1)break;const n=near(left,h).p;n&&left.splice(left.indexOf(n),1)}for(const b of l){const n=near(left.length?left:f,b).p;b.mk=n?n.id:"";n&&left.length&&left.includes(n)&&left.splice(left.indexOf(n),1)}}};
 let mkT=0;
 const bot=(b,s,h)=>{const L=lv(),d=dir(b.g),gz=hz(b.g),D=$hy(b.x,gz-b.z),fo=foes(b);let tx=b.x,tz=b.z,v=L.v,fx=B.x,fz=B.z,fk=9;b.th-=s;b.cd-=s;b.cr=ce(b.cr,0,6,s);
  if(G.ph!==2){const i=Q.BT.filter(q=>q.g===b.g).indexOf(b);if(G.ph===1){tx=(i-.5)*2.4+(b.g?.6:-.6);tz=-d*(3.4+i%2*1.8)}v=3;fx=0;fz=0}
  else if(h===b){b.hd+=s;const n=near(fo,b);
   if(b.sh>0){b.sh-=s;v=0;fx=0;fz=gz;fk=15;if(b.sh<.14&&b.y<=0&&D>1.6)jump(b,3.4);if(b.sh<=0){b.sh=0;b.hd=0;Q.turn(b,Math.atan2(-b.x,gz-b.z),1);shoot(b,.8,b.ly)}}
   else{if(b.th<=0){b.th=.14+R()*.10;const op=n.d>2?1:n.d>1.2?.5:.14;let w=D<2.5?.8:D<6.6?.26*op*(chance(D)+.2):D<8.4?.11*op:0;if(b.hd>5)w+=.35;
     let q=null,m=.15;for(const p of Q.PL){if(p===b||p.g!==b.g)continue;const l=$hy(p.x-b.x,p.z-b.z);if(l<1.6||l>14)continue;const o=near(fo,p).d,asks=call&&call.id===p.id&&M.time-call.t<1.6;let k=(o>1.4?.8:.2)+(D-$hy(p.x,gz-p.z))*.09+(p.k<2?.45:0)+(asks?2:0);if(lane(b,p,fo))k-=.9;k>m&&(m=k,q=p)}
     const asks=q&&call&&call.id===q.id&&M.time-call.t<1.6;
     if(b.hd>.45&&R()<w){b.ly=D<2.6?1:0;b.sh=b.ly?.24:.46;act(b,b.ly?"l":"c");if(b.ly&&b.y<=0)jump(b,4.4)}else if(q&&b.hd>.4&&(asks||R()<(n.d<1.3?.24:.05)+(b.hd>3?.10:0))){b.hd=0;pass(b,q);if(asks)call=null}}
    /* хамгаалагчийг тойрч довтолно */
    if((b.sdT=(b.sdT||0)-s)<0){b.sdT=.7+R()*1.1;b.sd=R()<.5?-1:1;if(Math.abs(b.x)>3.6)b.sd=-Math.sign(b.x)*d}
    const ux=-b.x/(D||1),uz=(gz-b.z)/(D||1);let k=0;if(n.p){const X=n.p.x-b.x,Z=n.p.z-b.z,l=$hy(X,Z);if(l<2.3&&(X*ux+Z*uz)/l>.35)k=1.25*(1-l/2.6)+.3}tx=b.x+(ux+uz*k*b.sd)*3;tz=b.z+(uz-ux*k*b.sd)*3;v=L.v*(D<3?.95:.86);if(b.hd<.35)v*=.5;fx=tx;fz=tz}}
  else if(h&&h.g===b.g){/* бөмбөггүй довтолгоо: сул зай руу */const i=Q.BT.filter(q=>q.g===b.g&&q!==h).indexOf(b);if((b.spT=(b.spT||0)-s)<0){b.spT=1.8+R()*2.2;const us=Q.BT.filter(q=>q.g===b.g&&q!==b).map(q=>q.sp);let t=0;do b.sp=R()*7|0;while(us.includes(b.sp)&&t++<9)}const p=SPOT[b.sp%7];tx=p[0];tz=gz-d*p[1];if($hy(h.x-tx,h.z-tz)<1.8)tx+=tx>0?-2.4:2.4;v=L.v*.86}
  else if(h){/* хамгаалалт: өөрийн шийд, эсрэг тоглогч хоёрын дунд */const m=who(b.mk)||h,oz=-gz,on=m===h,X=-m.x,Z=oz-m.z,l=$hy(X,Z)||1,k=on?Math.min(1.0,l*.5):Math.min(2.1,l*.4);tx=m.x+m.vx*.16+X/l*k;tz=m.z+m.vz*.16+Z/l*k;if(!on){tx+=(h.x-tx)*.14;tz+=(h.z-tz)*.14}v=L.v*(on?1.0:.95);fx=on?h.x:(h.x+m.x)/2;fz=on?h.z:(h.z+m.z)/2;
   if(on){const w=$hy(h.x-b.x,h.z-b.z),[a,at]=acOf(h),up=a==="c"&&M.time-at<1.2;if(up&&w<1.7&&b.y<=0&&b.jq!==at){const t=M.time-at;if(t>.28){b.jq=at;if(R()<L.bl){jump(b,4.9);act(b,"b")}}}else if(w<1.25&&b.cd<=0&&!up){b.cd=1.0+R()*1.3;if(R()<.7)steal(b,h,L.st*(h.k<2?.8:1)*($hy(h.vx,h.vz)<.4&&B.t>2.5?2.6:1))}}}
  else{/* эзэнгүй бөмбөг */const T=Math.min(.7,$hy(B.x-b.x,B.z-b.z)/L.v),lx=B.x+B.vx*T,lz=B.z+B.vz*T,ok=!(B.lk>=0&&B.lk!==b.g&&M.time<B.lu),l=Q.BT.filter(q=>q.g===b.g).sort((p,q)=>$hy(p.x-lx,p.z-lz)-$hy(q.x-lx,q.z-lz)),i=l.indexOf(b);if(B.to===b.id||ok&&i<1&&(!B.to||(who(B.to)||{}).g!==b.g)){tx=lx;tz=lz}else if(B.sh&&!B.dn){const e=B.z>0?1:-1;tx=(i-.5)*2;tz=e*(C().ring[0]-1.4)}else{tx=(i-.8)*2.2;tz=ok&&B.lk===b.g?d*2:-d*5.5}if(B.sh&&B.rm&&B.y>2.2&&B.vy<0&&$hy(B.x-b.x,B.z-b.z)<1&&R()<s*6)jump(b,4.6)}
  Q.botMove(b,tx,tz,v,s);const sp=$hy(b.vx,b.vz);h===b&&!b.sh&&sp>1?turn(b,Math.atan2(b.vx,b.vz),s,10):sp>3.4&&h!==b&&!(h&&h.g!==b.g&&$hy(h.x-b.x,h.z-b.z)<3)?turn(b,Math.atan2(b.vx,b.vz),s,9):aim(b,fx,fz,s,fk);
  if(G.ph===2){block(b);if(canTake(b)){const o=B.to&&B.to!==b.id&&(who(B.to)||{}).g!==b.g;if(o){if(b.iq!==B.sq){b.iq=B.sq;b.ik=R()<L.it}if(b.ik)take(b)}else take(b);if(B.o===b.id)b.hd=0}}};

 /* ---------- эзний ажил ---------- */
 const host=s=>{Q.fill();if(S.end&&(S.end.t-=s)<0){const w=S.end.w;S.end=null;G.over(w);return}if((mkT-=s)<0){mkT=1.1;marks()}const h=B.k===1?who(B.o):null;for(const b of Q.BT)bot(b,s,h);if(G.ph!==2)return;
  if(B.k===0){own();B.k=2;B.o="";B.x=0;B.z=0;B.y=1.6;B.vx=0;B.vy=6.6;B.vz=0;B.t=0;B.sh=null;B.lk=-1;B.bn=0;B.dn=0;SN.whistle()}
  /* бөмбөг хүрэх газаргүй болсон бол голд нь буцаана */
  if(B.k===2&&B.t>9){B.k=0}};
 const basket=d=>{const h=G.host;if(free()){if(B.by===G.me()&&B.sh){S.in=(S.in||0)+1;G.say("Орлоо!","#4ade80");SN.point();hud5()}if(h){own();B.sh=null}return}const g=d>0?0:1,p=who(B.by),pts=B.sh&&B.sh.g===g?B.sh.p:2;if(B.by===G.me()&&g===G.g&&B.sh){G.say(pts===3?"3 ОНОО!":"+2","#4ade80");SN.point()}if(!h||G.ph!==2)return;
  if(p&&p.g===g)stat(p,"p",pts);G.sc[g]+=pts;own();B.lk=1-g;B.lu=M.time+4.5;B.sh=null;B.to="";G.hud(1);G.tell("gS",B.by,g,pts);if(G.sc[g]>=G.op.to&&!S.end)S.end={t:1.1,w:g}};
 const hud5=()=>G.hud(1);

 /* ---------- бүртгэл ---------- */
 const IC='<svg viewBox="0 0 32 32" fill="none" stroke="#ffb066" stroke-width="2"><circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4v24M7.500 7.500c5 4.500 5 12.500 0 17M24.500 7.500c-5 4.500-5 12.500 0 17"/></svg>';
 UP.games.bb={n:"Сагсан бөмбөг",ic:IC,hue:24,d:"Заал. Шидэх, дамжуулах, данк, хаалт",teams:1,pad:1,free:"Чөлөөт шидэх",def:{n:2,lv:1,to:21,fr:0},opts:[{k:"n",l:"Баг",v:[[1,"1–1"],[2,"2–2"],[3,"3–3"],[4,"4–4"]]},{k:"lv",l:"Бот",v:[[0,"Амархан"],[1,"Дунд"],[2,"Хэцүү"]]},{k:"to",l:"Оноо",v:[[11,"11 хүртэл"],[21,"21 хүртэл"]]}],
  hp:["Шидэх: дарж байгаад ногоон зурвас дээр тавь","Гүйж очоод ойроос «Шургах» дарвал данк","Дамжуулах: харж байгаа найз руу","Бөмбөггүй үед: Булаах, Хаалт","Шар нумын гаднаас 3 оноо"],hk:["Зүүн товч: дарж байгаад ногоон зурвас дээр тавьж шиднэ","Гүйж очоод ойроос шидвэл данк","Баруун товч: дамжуулах, бөмбөг нэхэх","Зүүн товч: ойрхон байвал булаана","Space: үсрэх, хаалт","Шар нумын гаднаас 3 оноо"],
  enter(){st={};ch=0;S.cd=0;S.in=0;S.dk=null;call=null;Q.begin(0);const m=mt("gms");m.children[1].style.cssText=`bottom:${(KEY-.055)/.98*100}%;height:${.11/.98*100}%`;m.children[0].style.cssText=`bottom:${(KEY-.13)/.98*100}%;height:${.26/.98*100}%`},
  leave(){Q.end5()},see(){Q.see()},gone(p){Q.gone(p)},
  phase(p){S.end=null;if(p===1){B.k=0;B.sh=null;ch=0;S.dk=null;st={};for(const o of Q.BT){o.sh=0;o.hd=0}if(!free()){const l=[G.me(),...G.peers().filter(q=>q.gx.g===G.g).map(q=>q.i)].sort(),i=l.indexOf(G.me());Q.go5((i-(l.length-1)/2)*2.4,-dir(G.g)*2.6,G.g?Math.PI:0)}else{G.t=-.01}}if(p===2){SN.whistle();if(free()){if(G.host){Q.roster();hold(Q.PL[0])}}}if(p===3){SN.whistle();G.win===G.g?Et.quest():SN.bad()}},
  swap(){B.k===1&&B.o===G.me()&&(own(),B.k=2,B.o="",B.vy=1);},
  pre,basket,pose:o=>Q.pose(o),out:()=>Q.out(),inn:(p,d,q)=>Q.inn(p,d,q),
  ev(p,e,n){if(e==="gC"){const q=who(p.i);if(q){call={id:p.i,t:M.time};if(B.k===1&&B.o===G.me()&&q.g===G.g)G.say(`${p.name}: Надад!`)}}else if(e==="gS"){const w=who(String(n[0]));w&&stat(w,"p",te(n[2],0,3)|0)}},
  hud(){if(free())return["Чөлөөт шидэлт",`Орсон ${S.in||0}`];const l=B.lk>=0&&M.time<B.lu?B.lk:B.k===1?B.g:-1;return[G.ph===1?"Бэлэн үү?":`${G.op.to} хүртэл`,G.ph===2&&l>=0?`${G.TN[l]}ийн бөмбөг`.replace("Улбар шарийн","Улбар шарын"):""]},
  sum(){const w=G.win===G.g,l=Object.values(st).sort((a,b)=>b.p-a.p);return{win:w,h:w?"Хожлоо!":"Хожигдлоо",p:`${G.TN[0]} ${G.sc[0]} : ${G.sc[1]} ${G.TN[1]}`,hd:1,rows:[["Тоглогч","Оноо","Самбар","Хаалт"],...l.map(o=>Object.assign([G.esc(o.n),o.p,o.r,o.b],{c:G.TC[o.g]}))]}},
  tick(s,w){if(!C())return;const m=Q.ms;Q.roster(w);if(!w&&G.k)mine(s);if(G.host&&!w)host(s);G.ballStep(s);if(!w&&G.k&&G.ph<3){const p=Q.PL[0],h=B.k===1?who(B.o):null,go=!h||h.g===G.g;!S.dk&&(h&&h.k===0||B.k===2||go?Q.cam5(s,0,goal(p),h&&h.k===0?1.5:.8):Q.cam5(s,h.x,h.z,1.3))}Q.draw(s,w)}};
}
