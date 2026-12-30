/* ===== Машинтай хөл бөмбөг: цэнгэлдэхийн баруун талын талбай.
   Бөмбөгийг хамгийн сүүлд хүрсэн хүний тоглоом тооцож, бусдад мэдэгдэнэ. Гоол, цаг, ботыг эзэн нь хариуцна.
   Талбайн координат: u хөндлөн, w дагуу, y газраас дээш. 0-р баг +w тал руу довтолно. ===== */
{
 const G=UP.gm,W=UP.gw,N=()=>M.net,T3=UP.B5,cl=It,rnd=Math.random,TAU=Math.PI*2,TC=G.TC,BR=1.15,g0=8.6,H=1/120;
 const F={x:628,z:505,r:.665,W:24,L:38,C:7.5,GW:4.7,GH:3.6,GD:4.4},cs=Math.cos(F.r),sn=Math.sin(F.r),DG=Math.SQRT1_2;
 const loc=(x,q)=>{const a=x-F.x,b=q-F.z;return[a*cs-b*sn,a*sn+b*cs]},wld=(u,w)=>[F.x+u*cs+w*sn,F.z-u*sn+w*cs],gh=(u,w)=>{const p=wld(u,w);return wt(p[0],p[1])};
 /* энд өвс ургахгүй */
 for(const a of[-1,0])for(const b of[-1,0])Yu.push([[a,b],[a+1,b],[a+1,b+1],[a,b+1]].map(p=>wld(p[0]*(F.W+10),p[1]*(F.L+F.GD+2))));

 const O={u:0,y:BR,w:0,vu:0,vy:0,vw:0,ou:0,oy:0,ow:0,ru:0,rw:0,sq:0,au:"",by:"",lg:-1,ac:0,hit:-9,q:new T3.Quaternion};
 const S={st:0,t:0,tm:0,n:0,by:"",ot:0,pt:{},lt:[],end:0};
 const dir=g=>g?-1:1,snd=(v,u=O.u,w=O.w)=>{const p=wld(u,w),k=M.vol(p[0],p[1])*Yt(v/16),n=M.panOf(p[0],p[1]);if(k<.02)return;sr(.30*k,.16,"sine",150+v*3,62,n);zs(.16*k,.09,"lowpass",900,300,n,.7,.002)};

 /* ---------- бөмбөг ---------- */
 const hitW=(nu,nw,d,e)=>{O.u-=nu*d;O.w-=nw*d;const v=O.vu*nu+O.vw*nw;if(v>0){O.vu-=(1+e)*v*nu;O.vw-=(1+e)*v*nw;v>2.5&&snd(v)}};
 const sub=()=>{O.vy-=g0*H;const k=1-.05*H;O.vu*=k;O.vw*=k;O.vy*=k;O.u+=O.vu*H;O.y+=O.vy*H;O.w+=O.vw*H;
  if(O.y<BR){O.y=BR;if(O.vy<0){if(O.vy<-1.3){snd(-O.vy*.8);O.vy*=-.62}else O.vy=0}const f=1-.40*H;O.vu*=f;O.vw*=f;O.ru=O.vw/BR;O.rw=-O.vu/BR}
  if(O.y>9){O.y=9;O.vy=Math.min(0,O.vy)}
  const au=Math.abs(O.u),aw=Math.abs(O.w),su=O.u<0?-1:1,sw=O.w<0?-1:1;
  if(aw>=F.L){/* хаалган дотор */if(au+BR>F.GW)hitW(su,0,au+BR-F.GW,.25);if(aw+BR>F.L+F.GD)hitW(0,sw,aw+BR-F.L-F.GD,.12);if(O.y+BR>F.GH){O.y=F.GH-BR;O.vy>0&&(O.vy*=-.2)}O.vu*=1-1.2*H;O.vw*=1-1.2*H}
  else{if(au+BR>F.W)hitW(su,0,au+BR-F.W,.66);const d=(au+aw-(F.W+F.L-F.C))*DG+BR;if(d>0)hitW(su*DG,sw*DG,d,.66);
   if(aw+BR>F.L){if(au>=F.GW||O.y>=F.GH)hitW(0,sw,aw+BR-F.L,.66);else{/* шон, хөндлөвч */
    let a=O.u-su*F.GW,b=O.w-sw*F.L,l=$hy(a,b);if(l<BR+.12&&l>1e-3){const e=BR+.12-l;a/=l;b/=l;O.u+=a*e;O.w+=b*e;const v=O.vu*a+O.vw*b;if(v<0){O.vu-=1.7*v*a;O.vw-=1.7*v*b;v<-2&&(snd(-v),Et.clang(.25*M.vol(...wld(O.u,O.w)),0))}}
    a=O.y-F.GH;b=O.w-sw*F.L;l=$hy(a,b);if(l<BR+.12&&l>1e-3){const e=BR+.12-l;a/=l;b/=l;O.y+=a*e;O.w+=b*e;const v=O.vy*a+O.vw*b;if(v<0){O.vy-=1.7*v*a;O.vw-=1.7*v*b;v<-2&&snd(-v)}}}}}
  const q=O.vu*O.vu+O.vw*O.vw+O.vy*O.vy;if(q>1296){const m=36/Math.sqrt(q);O.vu*=m;O.vw*=m;O.vy*=m}};
 const rest=()=>{Object.assign(O,{u:0,w:0,y:BR,vu:0,vw:0,vy:0,ou:0,oy:0,ow:0,ru:0,rw:0})};
 const own=()=>{O.sq++;O.au=G.me()};

 /* машин бөмбөгт хүрэх: зөвхөн өөрийн машин, эзэн дээр бас ботынх */
 const touch=(v,id,g)=>{const p=loc(v.x,v.z),yw=v.yaw-F.r,s=Math.sin(yw),c=Math.cos(yw),du=O.u+O.ou-p[0],dw=O.w+O.ow-p[1],dy=O.y+O.oy-(v.y-wt(v.x,v.z)),a=du*s+dw*c,b=du*c-dw*s,hl=v.V.len/2,hw=v.V.hw,top=v.V.h*.78;
  if(Math.abs(a)>hl+BR||Math.abs(b)>hw+BR||dy>top+BR)return 0;
  const A5=cl(a,-hl,hl),B5=cl(b,-hw,hw),Y5=cl(dy,.16,top);let na=a-A5,nb=b-B5,ny=dy-Y5,l=Math.hypot(na,nb,ny);if(l>=BR)return 0;if(l<1e-3){na=0;nb=0;ny=1;l=.001}else{na/=l;nb/=l;ny/=l}
  const nu=na*s+nb*c,nw=na*c-nb*s,cu=v.vx*cs-v.vz*sn,cw=v.vx*sn+v.vz*cs,om=-(v.wr||0),pu=cu+om*(A5*c-B5*s),pw=cw+om*(-A5*s-B5*c),r=(pu-O.vu)*nu+(pw-O.vw)*nw+((v.vy||0)-O.vy)*ny;
  if(O.au!==G.me()||M.time-O.hit>.2||O.by!==id){O.u+=O.ou;O.w+=O.ow;O.y+=O.oy;O.ou=O.ow=O.oy=0;own();S.on&&S.on(id,g)}
  O.hit=M.time;O.by=id;O.lg=g;O.u+=nu*(BR-l);O.w+=nw*(BR-l);O.y=Math.max(BR,O.y+ny*(BR-l));
  if(r>0){const J=r*1.28;O.vu+=nu*J;O.vw+=nw*J;O.vy+=ny*J;const kl=Math.hypot(du,dw,.8)||1,K=Math.min(r,28)*.24;O.vu+=du/kl*K;O.vw+=dw/kl*K;O.vy+=K*.42+(dy>1.35?K*.25:0);const m=r*.11;v.vx-=(nu*cs+nw*sn)*m;v.vz-=(-nu*sn+nw*cs)*m;if(r>1.5){snd(r*1.5);if(v===z.car)M.shake=Math.max(M.shake,Yt(r/60))}}
  return 1};

 /* ---------- багууд ---------- */
 const PNT=[["#1c5fe0","#0b3c9e","#3f8dff","#0f7fc0"],["#ff7410","#ffa21c","#ff8a3c","#e87e0c"]],LED=["#2A8CFF","#FF7A00"],look=(g,i)=>({b:PNT[g][i%4],l:LED[g],w:i&1?"#0d0e10":"#d9dde2",p:1});
 const EV={},spec=k=>EV[k]||(EV[k]={...wr[k],pow:300,mass:1400,top:22,cam:(wr[k].cam||6)+1.1});
 const dress=(v,g,i)=>{v.V=spec(v.k);v.gk=1.32;v.o4=look(g,i);v.k4&&UP.look4()};
 const hum=g=>[...(G.k&&G.g===g?[G.me()]:[]),...G.peers().filter(p=>p.gx.g===g).map(p=>p.i)].sort();
 const SP=[[0,-19],[-10,-24],[10,-24],[0,-30]],spot=(g,i)=>{const[a,b]=SP[i%4],d=dir(g),p=wld(a*d,b*d);return[p[0],p[1],F.r+(g?Math.PI:0)]};
 const team=()=>cl(G.op.n|0,1,4),slot=b=>hum(b.g).length+W.bots.filter(q=>q.g===b.g).indexOf(b);
 const fill=()=>{for(const g of[0,1]){const h=hum(g).length,need=Math.max(0,team()-h),l=W.bots.filter(b=>b.g===g);for(let i=l.length;i>need;i--)W.drop(l[i-1]);for(let i=l.length;i<need;i++){let n=0;while(W.bots.some(b=>b.n===n))n++;const p=spot(g,h+i),b=W.bot(n,W.X4[(n*3+1)%4],...p,{o4:look(g,h+i)});b.g=g;b.x=h+i;dress(b.v,g,h+i)}}};
 const place=()=>{const i=hum(G.g).indexOf(G.me());W.go(...spot(G.g,Math.max(0,i)));W.v&&(W.v.no=1);if(G.host)for(const b of W.bots){W.set(b.v,...spot(b.g,slot(b)));b.v.no=.6;b.ai={}}};
 const roster=()=>{const l=[];if(G.k&&W.v)l.push({id:G.me(),g:G.g,v:W.v});for(const p of G.peers())p.car&&p.car.y!==null&&l.push({id:p.i,g:p.gx.g,v:p.car});for(const b of W.bots)l.push({id:b.id,g:b.g,v:b.v,b});for(const e of l)[e.u,e.w]=loc(e.v.x,e.v.z);return l};
 const nameOf=id=>id===G.me()?N().name||"Би":id[0]==="~"?(W.bots.find(b=>b.id===id)||{name:"Бот"}).name:(N().P.get(id)||{name:"Найз"}).name;

 /* ---------- ботын бодол ---------- */
 const LV=[{p:.70,re:.34,nos:0,er:4.5,ju:0},{p:.86,re:.18,nos:.5,er:3,ju:.4},{p:1,re:.08,nos:1,er:1.4,ju:1}];
 const think=(b,s,PL)=>{const v=b.v,a=b.ai,L=LV[cl(G.op.lv|0,0,2)],me=PL.find(p=>p.b===b),u=me.u,w=me.w,yw=v.yaw-F.r,d=dir(b.g),hl=v.V.len/2,e={on:1,an:1,thr:0,brk:0,st:0,hb:0,nos:0};
  if((a.t=(a.t||0)-s)<=0||!a.k){a.t=.10+rnd()*L.re;const ld=cl($hy(O.u-u,O.w-w)/(v.speed+10),0,1.25),pu=cl(O.u+O.vu*ld,1.5-F.W,F.W-1.5),pw=cl(O.w+O.vw*ld,1-F.L,F.L-1);
   const M5=PL.filter(p=>p.g===b.g),cost=p=>$hy(pu-p.u,pw-p.w)+((p.w-pw)*d>1?9:0)+(p.b?0:-2),rk=M5.map(p=>[cost(p),p]).sort((x,y)=>x[0]-y[0]).findIndex(q=>q[1]===me);
   if(!a.gu||rnd()<.05)a.gu=(rnd()-.5)*(F.GW*.9+L.er);
   let gu=a.gu-pu,gw=d*(F.L+2)-pw,l=$hy(gu,gw)||1;gu/=l;gw/=l;a.k=1;a.sl=0;
   /* бөмбөг өөрийн хаалга руу нисэж байвал замд нь орно */
   const tg=O.vw*d<-7?(-d*F.L-O.w)/O.vw:9,cx=O.u+O.vu*tg,th=tg>.25&&tg<2.6&&Math.abs(cx)<F.GW+1.4,back=th&&M5.reduce((x,p)=>{const c=$hy(cx-p.u,-d*(F.L-2)-p.w)-(p.b?0:-6);return c<x[0]?[c,p]:x},[1e9,null])[1]===me;
   if(back){a.at=0;a.go=0;a.sl=0;a.tu=cl(cx,1-F.GW,F.GW-1);a.tw=-d*(F.L-2.2);if($hy(a.tu-u,a.tw-w)<3){a.tu=O.u;a.tw=O.w}}
   else if(rk===0||G.op.n<2){let cu=pu-u,cw=pw-w;const cd=$hy(cu,cw)||1;cu/=cd;cw/=cd;const al=cu*gu+cw*gw;a.at=1;if(al>.50||cd<BR+hl+.4&&al>.1){a.tu=pu-gu*BR*.7;a.tw=pw-gw*BR*.7;a.go=1}else{const sd=cu*gw-cw*gu>0?-1:1;a.tu=pu-gu*7+gw*sd*4.6*-1;a.tw=pw-gw*7+gu*sd*4.6;a.go=0}
    a.tu=cl(a.tu,2-F.W,F.W-2);a.tw=cl(a.tw,1.5-F.L,F.L-1.5)}
   else{a.at=0;a.go=0;a.sl=1;if(rk===1){a.tu=cl(-pu*.45+(b.n%2?5:-5),-14,14);a.tw=cl(pw-d*15,4-F.L,F.L-4)}else{a.tu=cl(pu*.4,1-F.GW,F.GW-1);a.tw=-d*(F.L-5)}}}
  const du=a.tu-u,dw=a.tw-w,ds=$hy(du,dw),an=a.sl&&ds<4?Math.atan2(O.u-u,O.w-w):Math.atan2(du,dw),df=Ze(yw,an),f=Math.abs(df),sp=v.speed;
  if(a.rv>0){a.rv-=s;e.brk=1;e.st=cl(df*2,-1,1)}
  else if(f>2.2&&(ds<10||sp<2)&&v.vf<5){e.brk=1;e.st=cl(df*2,-1,1)}
  else{e.st=cl(-df*2.7,-1,1);e.thr=(f>1.2?.55:1)*L.p;if(f>1.05&&sp>9)e.hb=1;if(a.sl){if(ds<3.5){e.thr=f>.5?.3:0;e.brk=v.vf>2?.7:0}else if(ds<10)e.thr*=.7}if(a.at&&a.go&&f<.15&&ds>6&&v.no>.2&&L.nos>.3)e.nos=1}
  a.sk=sp<.8&&(e.thr>.4||e.brk>.4)?(a.sk||0)+s:0;if(a.sk>.8){a.sk=0;a.rv=a.rv>0?0:.9}
  if(a.at&&L.ju&&ds<4.6&&O.y>2.2&&O.y<4&&!v.air&&(a.j=(a.j||0)-s)<0){a.j=1.2;if(rnd()<L.ju)v.vy=5.4}
  return e};

 /* ---------- явц ---------- */
 const lock=()=>G.ph===1||G.ph===2&&S.st===2;
 const pads=[[-1,0],[1,0],[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]].map(([a,b])=>({u:a*(F.W-4.5),w:b*F.L,off:0}));
 const boom=g=>{const w=-dir(1-g)*(F.L+1.5),p=wld(cl(O.u,-3,3),-w*-1),c=new T3.Color(TC[g]),y=gh(0,w)+1.4,k=M.vol(p[0],p[1]);for(let i=0;i<(ss?70:130);i++){const a=rnd()*TAU,e=rnd()*1.4,v=5+rnd()*13;M.fx.emit(p[0],y,p[1],Math.cos(a)*Math.cos(e)*v,Math.sin(e)*v*.9+2,Math.sin(a)*Math.cos(e)*v,.7+rnd()*.9,.5,.08,c.r*3,c.g*3,c.b*3,1,5,.9,1)}M.shake=Math.max(M.shake,.7);Et.boom(.7*k+.1,0);S.ch=3.2;for(const[t,f]of[[0,620],[180,760],[420,900]])setTimeout(()=>zs(.16*k+.04,1.6,"bandpass",f,f*.7,0,.8,.12),t)};
 const goalFx=()=>{const g=S.lg;boom(g);Zs("ГООЛ!",1.8);const n=S.by?nameOf(S.by):"";G.say(S.own?`${n}: өөрийн хаалганд`:n,TC[g])};
 const step5=st=>{const was=S.st;S.st=st;if(st===1&&was!==1)goalFx();if(st===2&&was!==2){rest();S.cd=9;G.k&&place()}};
 const pt=id=>S.pt[id]||(S.pt[id]=[0,0,0]);
 /* эзэн: сүүлд хүрсэн хүмүүсийг цээжилнэ (гоол, дамжуулалт, хаалт) */
 S.on=(id,g)=>{if(!G.host)return;const l=S.lt[0],d=-dir(g),tw=(d*F.L-O.w)/(O.vw||1e-6);if(l&&l[1]!==g&&tw>0&&tw<1.3&&Math.abs(O.vw)>6&&Math.abs(O.u+O.vu*tw)<F.GW+1&&O.st===0)pt(id)[2]++;if(!l||l[0]!==id){S.lt.unshift([id,g,M.time]);S.lt.length=Math.min(5,S.lt.length)}else l[2]=M.time};
 const goal=g=>{G.sc[g]++;const l=S.lt.find(q=>q[1]===g&&M.time-q[2]<7)||S.lt[0];S.own=l&&l[1]!==g?1:0;S.by=l?l[0]:"";S.lg=g;if(l&&!S.own){pt(l[0])[0]++;const a=S.lt.find(q=>q[0]!==l[0]&&q[1]===g&&q[2]<=l[2]&&M.time-q[2]<9);a&&pt(a[0])[1]++}S.n++;S.t=2.8;step5(1);G.hud(1)};
 const hostT=s=>{fill();const act=G.ph===2&&S.st!==2;const PL=roster();for(const b of[...W.bots]){if(!lock()){W.drive(b,s,G.ph===3?{on:1,thr:0,brk:0,st:0,hb:1}:think(b,s,PL));act&&S.st===0&&touch(b.v,b.id,b.g)}for(const p of pads)if(p.off<M.time){const[u,w]=loc(b.v.x,b.v.z);if($hy(u-p.u,w-p.w)<2.2&&(b.v.no??1)<.8){p.off=M.time+7;b.v.no=Math.min(1,(b.v.no||0)+.6)}}}
  if(O.au!==G.me()&&!G.peers().some(p=>p.i===O.au))own();
  if(G.ph!==2)return;if(S.st===0){if(!S.ot&&(S.tm-=s)<=0){S.tm=0;if(G.sc[0]!==G.sc[1]){G.over(G.sc[0]>G.sc[1]?0:1);return}S.ot=1;Zs("Нэмэлт цаг: эхний гоол",3)}if(Math.abs(O.w)>F.L+BR*.55&&Math.abs(O.u)<F.GW)goal(O.w>0?0:1)}
  else if((S.t-=s)<=0){if(S.st===1){if(S.ot){G.over(G.sc[0]>G.sc[1]?0:1);return}S.t=3;S.lt=[];step5(2)}else step5(0)}};

 let lk=0;
 const cam=s=>{const v=W.v;if(!v||v!==z.car||M.fp||M.look>M.time&&M.look!==lk)return;const p=wld(O.u+O.ou,O.w+O.ow),x=p[0]-v.x,q=p[1]-v.z,ds=$hy(x,q),a=Ze(v.yaw,Math.atan2(x,q)),f=Math.abs(a),o=(f<1.5?a*.74:f<2.5?Math.sign(a)*1.11*(2.5-f):0)*Yt((ds-2.5)/5),sl=v.vf>3?cl(Math.atan2(-v.vx*Math.cos(v.yaw)+v.vz*Math.sin(v.yaw),v.vf),-.9,.9)*.4:0;M.yaw+=Ze(M.yaw,v.yaw+o-sl)*(1-Math.exp(-s*5));M.pt=ce(M.pt,-.15+Yt((O.y-1.4)/Math.max(7,ds))*.42,3,s);M.look=lk=M.time+5};

 const move=s=>{const v=W.v;if(v&&v===z.car){/* хаалга, хашааны гадна гарахгүй */
   const p=loc(v.x,v.z),mw=F.L+F.GD-1.2;if(Math.abs(p[0])>F.W-.4||Math.abs(p[1])>mw){const q=wld(cl(p[0],.4-F.W,F.W-.4),cl(p[1],-mw,mw));v.x=z.x=q[0];v.z=z.z=q[1];v.place()}
   if(G.pad.tj&&!S.j&&!v.air&&!lock()&&G.ph===2){v.vy=5.4;v.y+=.02;sr(.10,.12,"triangle",210,420,0)}S.j=G.pad.tj;
   if(G.ph===2&&S.st===0)touch(v,G.me(),G.g);
   if(G.ph===2)for(const q of pads)if(q.off<M.time&&(v.no??1)<.97){const[u,w]=loc(v.x,v.z);if($hy(u-q.u,w-q.w)<2.2){q.off=M.time+7;v.no=Math.min(1,(v.no||0)+.6);v.nl=0;sr(.10,.10,"sine",520,1040,0)}}}
  cam(s)};
 const drv=(n,t,s)=>{const k=Ct.k;n.hb=Ct.hb||k.ControlLeft||k.ControlRight||k.KeyC?1:0;if(!ss)G.pad.tj=k.Space?1:0;if(G.fire&&!ss)t.aiN=1;else t.aiN=0};

 const tick=(s,w)=>{if(!ms)return;if(G.k&&!w){if(W.v&&z.car!==W.v&&!z.dead)W.sit(W.v);G.host?hostT(s):0;if(!G.k||G.d!==DF)return}
  if(!G.host||w){if(S.st===2||S.st===1)S.t-=s;else if(G.ph===2&&!S.ot)S.tm=Math.max(0,S.tm-s)}
  if(G.k&&S.st===2&&G.ph===2){const c=Math.ceil(S.t);if(c!==S.cd&&c>0&&c<4){Zs(String(c),.8);sr(.16,.12,"square",660,660,0)}S.cd=c}
  if(G.ph===2&&S.st!==2){O.ac=Math.min(.2,O.ac+s);while(O.ac>=H){sub();O.ac-=H}}else if(G.ph===1||S.st===2)rest();
  const k=Math.exp(-11*s);O.ou*=k;O.oy*=k;O.ow*=k;W.tick(s);
  if(G.k&&G.ph!==3){const p=wld(O.u+O.ou,O.w+O.ow);G.arrow(p[0],gh(O.u,O.w)+O.y,p[1],"#ffd24a")}else G.arrow(null)};

 /* ---------- мэдээ ---------- */
 const r2=v=>Math.round(v*100)/100;
 const out=()=>({v:W.v?W.v.id:0,b:O.au===G.me()?[O.sq,O.by,O.lg,r2(O.u),r2(O.y),r2(O.w),r2(O.vu),r2(O.vy),r2(O.vw)]:0,t:G.host?W.botsOut():0,x:G.host?[S.st,Math.round(S.t*10),Math.round(S.tm*10),S.n,S.by,S.ot,S.lg|0,S.own|0,Object.entries(S.pt).slice(0,12)]:0});
 const inn=(p,d,q)=>{if(!d||typeof d!=="object")return;p.cv5=te(d.v,0,1e8)|0;if(p.car&&p.car.id===p.cv5&&!p.car.gs){p.car.gs=1;p.car.V=p.car.V.x4?spec(p.car.k):p.car.V}
  if(q.h&&!G.host){W.botsIn(p,d.t);for(const b of W.bots){const k=b.g+"_"+(b.x|0);if(b.dk!==k){b.dk=k;dress(b.v,b.g?1:0,Math.abs(b.x|0))}}const x=d.x;if(Array.isArray(x)){const f=(i,a,b)=>te(x[i],a,b);S.by=String(x[4]||"").slice(0,14);S.ot=f(5,0,1)|0;S.lg=f(6,0,1)|0;S.own=f(7,0,1)|0;S.n=f(3,0,999)|0;const t=f(1,-99,999)/10,m=f(2,0,9999)/10,st=f(0,0,2)|0;if(Math.abs(t-S.t)>.35||st!==S.st)S.t=t;if(Math.abs(m-S.tm)>.6)S.tm=m;if(st!==S.st)step5(st);if(Array.isArray(x[8])){S.pt={};for(const e of x[8].slice(0,12))if(Array.isArray(e)&&Array.isArray(e[1]))S.pt[String(e[0]).slice(0,14)]=e[1].slice(0,3).map(v=>te(v,0,99)|0)}}}
  const e=d.b;if(!Array.isArray(e))return;const f=(i,a,b)=>te(e[i],a,b),sq=f(0,0,1e9)|0;if(sq<O.sq||sq===O.sq&&O.au===G.me()&&G.me()<p.i)return;const X=O.u+O.ou,Y=O.y+O.oy,Q=O.w+O.ow,nw=sq!==O.sq||O.au!==p.i,by=String(e[1]).slice(0,14),lg=f(2,-1,1)|0;if(nw&&G.host&&by!==O.by)S.on(by,lg);
  O.sq=sq;O.au=p.i;O.by=by;O.lg=lg;O.u=f(3,-F.W,F.W);O.y=f(4,0,12);O.w=f(5,-F.L-F.GD,F.L+F.GD);O.vu=f(6,-40,40);O.vy=f(7,-40,40);O.vw=f(8,-40,40);if(G.ph===2&&S.st!==2)for(let i=0;i<11;i++)sub();O.ou=X-O.u;O.oy=Y-O.y;O.ow=Q-O.w;if(Math.hypot(O.ou,O.oy,O.ow)>9)O.ou=O.oy=O.ow=0};
 const gone=p=>{p.cv5&&UP.carDel(p.cv5);p.cv5=0};

 const IC='<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><circle cx="22" cy="11" r="7.4"/><path d="M22 7.4l3.3 2.4-1.2 3.9h-4.2l-1.2-3.9z" fill="currentColor" stroke-width="1"/><path d="M3 26v-4l3-1.5 3.4-4h7l4 4.4 5.6 1.4V26"/><circle cx="9" cy="26.5" r="2.7"/><circle cx="20.5" cy="26.5" r="2.7"/></svg>';
 const DF=UP.games.cb={n:"Машинтай хөл бөмбөг",ic:IC,hue:205,teams:1,car:1,d:"Машинаараа том бөмбөгийг хаалганд оруул",
  opts:[{k:"n",l:"Баг",v:[[1,"1–1"],[2,"2–2"],[3,"3–3"],[4,"4–4"]]},{k:"lv",l:"Бот",v:[[0,"Амархан"],[1,"Дунд"],[2,"Хэцүү"]]},{k:"tm",l:"Хугацаа",v:[[2,"2 мин"],[4,"4 мин"],[6,"6 мин"]]},{k:"car",l:"Машин",v:W.X4.map((k,i)=>[i,wr[k].n])}],def:{n:2,lv:1,tm:4,car:0,fr:0},
  hp:["Бөмбөгийг машинаараа мөргөж хаалганд оруул","Үсрэх: өндөр бөмбөгт хүрнэ","N₂O: хурдална. Шар тойрог дээгүүр гарвал цэнэглэнэ","Сум: бөмбөг хаана байгааг заана"],hk:["W, A, S, D: жолоодох","Space: үсрэх","Shift эсвэл зүүн товч: нитро","Ctrl: гулсах","Шар тойрог нитро цэнэглэнэ"],
  lock,drv,move,tick,out,inn,gone,
  enter(){if(!ms)make();S.pt={};S.lt=[];S.st=0;S.ot=0;S.n=0;S.tm=(G.op.tm||4)*60;rest();O.sq=0;O.au="";for(const p of pads)p.off=0;const k=W.X4[cl((zt.gm&&zt.gm.cb?zt.gm.cb.car:G.op.car)|0,0,3)],i=Math.max(0,hum(G.g).indexOf(G.me())),p=spot(G.g,i),v=W.make(k,p[0],p[1],p[2],{o4:look(G.g,i)});dress(v,G.g,i);W.sit(v);G.host&&(own(),fill());if(!ss){G.padOn(1);G.lab([["Нитро",1],0,["Үсрэх",1]])}},
  leave(w){if(w!==1)W.out();W.clear();G.arrow(null);M.look=0;lk=0;S.st=0;rest()},
  see(){if(!ms)make();S.st=0;rest();O.sq=0;O.au=""},
  phase(p){if(p===1){S.pt={};S.lt=[];S.st=0;S.ot=0;S.n=0;S.tm=(G.op.tm||4)*60;rest();if(G.host){own();fill()}G.k&&place()}if(p===2)S.st=0},
  swap(){const i=Math.max(0,hum(G.g).indexOf(G.me())),v=W.v;if(v){v.o4=look(G.g,i);v.lk=null;UP.look4()}place()},
  hud:()=>[S.ot?"+":G.clock(Math.ceil(S.tm)),S.ot?"Эхний гоол":""],
  sum(){const w=G.win,r=Object.entries(S.pt).sort((a,b)=>b[1][0]*3+b[1][1]*2+b[1][2]-a[1][0]*3-a[1][1]*2-a[1][2]).slice(0,8),gt5=id=>id===G.me()?G.g:id[0]==="~"?(W.bots.find(b=>b.id===id)||{g:0}).g:((N().P.get(id)||{}).gx||{g:0}).g;return{win:w===G.g,h:w===G.g?"Хожлоо!":"Хожигдлоо",p:`${G.TN[0]} ${G.sc[0]} : ${G.sc[1]} ${G.TN[1]}`,hd:1,rows:[["Тоглогч","Гоол","Дамж.","Хаалт"],...r.map(([id,q])=>Object.assign([G.esc(nameOf(id)),...q],{c:TC[gt5(id)]}))]}}};
 {const o0=W.own,t5=UP.tick;UP.tick=s=>{const h=G.host;t5(s);if(G.host&&!h&&G.k==="cb")o0();draw(s)}}
 {const m5=UP.mMap;UP.mMap=(s,i,w)=>{m5(s,i,w);if(G.vk!=="cb"||!G.k)return;const p=wld(O.u,O.w),k=Math.abs(i.X(1)-i.X(0));for(const e of roster()){s.fillStyle=TC[e.g];s.beginPath();s.arc(i.X(e.v.x),i.Z(e.v.z),5*w,0,7);s.fill()}s.fillStyle="#fff";s.strokeStyle="#14110d";s.lineWidth=2*w;s.beginPath();s.arc(i.X(p[0]),i.Z(p[1]),Math.max(6*w,BR*k),0,7);s.fill();s.stroke()}}
 const ey0=ey;ey=()=>{if(!z.car&&!G.k&&!z.dead&&ms&&$hy(z.x-F.x,z.z-F.z)<46&&G.ok()){const q=ey0();return q||{t:"Машинтай хөл бөмбөг тоглох",f:()=>G.open("cb")}}return ey0()};

 /* ---------- талбайн дүрс ---------- */
 let ms=null;const y0=wt(F.x,F.z);
 const lawn=()=>{const U=F.W+1.4,V=F.L+F.GD+1.4,c=document.createElement("canvas"),pw=ss?704:1088,ph=Math.round(pw*V/U);c.width=pw;c.height=ph;const x=c.getContext("2d"),k=pw/(2*U),X=u=>(u+U)*k,Y=w=>(w+V)*k;x.fillStyle="#5b7748";x.fillRect(0,0,pw,ph);const n=12,bh=2*F.L/n;for(let i=0;i<n;i++){x.fillStyle=i&1?"#526d40":"#677f4e";x.fillRect(0,Y(-F.L+i*bh),pw,bh*k+1)}
  for(let i=0;i<(ss?5e3:11e3);i++){x.fillStyle=rnd()<.5?"rgba(30,44,18,.13)":"rgba(196,206,140,.10)";x.fillRect(rnd()*pw,rnd()*ph,1+rnd()*2.2,1+rnd()*3.5)}
  for(const s of[-1,1]){const g=x.createLinearGradient(0,Y(s*F.L),0,Y(s*(F.L-17)));g.addColorStop(0,s<0?"rgba(40,92,200,.30)":"rgba(214,112,44,.30)");g.addColorStop(1,s<0?"rgba(24,92,230,0)":"rgba(244,110,20,0)");x.fillStyle=g;x.fillRect(0,Math.min(Y(s*F.L),Y(s*(F.L-17))),pw,17*k);x.fillStyle=s<0?"rgba(34,66,138,.62)":"rgba(156,78,34,.62)";x.fillRect(X(-F.GW),Math.min(Y(s*F.L),Y(s*(F.L+F.GD))),2*F.GW*k,F.GD*k)}
  const oct=e=>{const a=F.W-e,b=F.L-e,q=F.C-e*.41;return[[-a,-b+q],[-a+q,-b],[a-q,-b],[a,-b+q],[a,b-q],[a-q,b],[-a+q,b],[-a,b-q]]};x.save();x.globalCompositeOperation="destination-out";x.fillStyle="#000";x.beginPath();x.rect(0,0,pw,ph);oct(-.5).forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.closePath();for(const s of[-1,1])x.rect(X(-F.GW),Math.min(Y(s*F.L),Y(s*(F.L+F.GD))),2*F.GW*k,F.GD*k);x.fill("evenodd");x.restore();
  x.strokeStyle=x.fillStyle="rgba(255,255,255,.90)";x.lineWidth=.17*k;x.beginPath();oct(.55).forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.closePath();x.moveTo(X(-F.W+.55),Y(0));x.lineTo(X(F.W-.55),Y(0));x.stroke();x.beginPath();x.arc(X(0),Y(0),7*k,0,TAU);x.stroke();x.beginPath();x.arc(X(0),Y(0),.42*k,0,TAU);x.fill();
  for(const s of[-1,1]){x.beginPath();x.moveTo(X(-9.5),Y(s*(F.L-.55)));x.lineTo(X(-9.5),Y(s*(F.L-8)));x.lineTo(X(9.5),Y(s*(F.L-8)));x.lineTo(X(9.5),Y(s*(F.L-.55)));x.stroke();x.beginPath();x.arc(X(0),Y(s*(F.L-8)),3.6*k,s<0?0:Math.PI,s<0?Math.PI:TAU);x.stroke()}
  x.save();x.translate(X(0),Y(0));x.font=`900 ${3.1*k}px system-ui,sans-serif`;x.textAlign="center";x.textBaseline="middle";x.fillStyle="rgba(255,255,255,.20)";x.fillText("УЯНГА",0,3.4*k);x.rotate(Math.PI);x.fillText("УЯНГА",0,3.4*k);x.restore();
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=ss?4:8;t.flipY=!1;const nu=12,nw=20,p5=[],n5=[],v5=[],i5=[];for(let j=0;j<=nw;j++)for(let i=0;i<=nu;i++){const u=-U+2*U*i/nu,w=-V+2*V*j/nw;p5.push(u,gh(u,w)-y0+.055,w);n5.push(0,1,0);v5.push(i/nu,j/nw);if(i<nu&&j<nw){const a=j*(nu+1)+i,b=a+nu+1;i5.push(a,b,a+1,a+1,b,b+1)}}
  const g=new T3.BufferGeometry;g.setAttribute("position",new T3.Float32BufferAttribute(p5,3));g.setAttribute("normal",new T3.Float32BufferAttribute(n5,3));g.setAttribute("uv",new T3.Float32BufferAttribute(v5,2));g.setIndex(i5);const m=ms.lw=new T3.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:0,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-12});
  /* ойрхон өвсний ширхэг, тэгш бус өнгө */
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>","#include <begin_vertex>\nvG=position.xz;");s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec2 vG;float gh5(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float gn5(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh5(i),gh5(i+vec2(1.,0.)),f.x),mix(gh5(i+vec2(0.,1.)),gh5(i+1.),f.x),f.y);}").replace("#include <color_fragment>","#include <color_fragment>\n{float d=length(vViewPosition),k=1.-smoothstep(4.,26.,d),a=gn5(vG*vec2(31.,13.)),b=gn5(vG.yx*vec2(29.,9.)+7.),c=gn5(vG*.45)*.6+gn5(vG*1.7)*.4;float l=smoothstep(.55,.8,min(diffuseColor.r,diffuseColor.b));diffuseColor.rgb*=mix(1.+(c-.5)*.34+k*(a+b-1.)*.62,1.,l*.7);}")};
  const o=new T3.Mesh(g,m);o.receiveShadow=!0;return o};
 /* хашлага: зар, дээд гэрэл, багана, хаалганы хүрээ, тор */
 const path=s=>{const a=[[F.GW,-F.L],[F.W-F.C,-F.L],[F.W,-F.L+F.C],[F.W,F.L-F.C],[F.W-F.C,F.L],[F.GW,F.L]].map(p=>[p[0]*s,p[1]]);return s<0?a.reverse():a};
 const strip=(P,y1,y2,o,f)=>{/* зам дагуу босоо тууз; f(дундаж w) өнгө */const p5=[],v5=[],c5=[],i5=[];let L=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=$hy(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/4);for(let j=0;j<n;j++){const q=[j/n,(j+1)/n].map(t=>[tt(a[0],b[0],t),tt(a[1],b[1],t)]),nx=(b[1]-a[1])/l*o,nz=-(b[0]-a[0])/l*o,k=p5.length/3;for(const[e,t]of[[q[0],0],[q[1],1]]){const h=gh(e[0],e[1])-y0;for(const y of[y1,y2]){p5.push(e[0]+nx,h+y,e[1]+nz);v5.push((L+l*(j+t)/n)/(16*1.15),y===y2?1:0);const c=f?f(e[1]):[1,1,1];c5.push(...c)}}i5.push(k,k+2,k+1,k+1,k+2,k+3)}L+=l}const g=new T3.BufferGeometry;g.setAttribute("position",new T3.Float32BufferAttribute(p5,3));g.setAttribute("uv",new T3.Float32BufferAttribute(v5,2));g.setAttribute("color",new T3.Float32BufferAttribute(c5,3));g.setIndex(i5);g.computeVertexNormals();return g};
 const merge=l=>{let n=0,m=0;for(const g of l){n+=g.attributes.position.count;m+=g.index.count}const p=new Float32Array(n*3),q=new Float32Array(n*3),u=new Float32Array(n*2),c=new Float32Array(n*3),I=new Uint32Array(m);let a=0,b=0;for(const g of l){p.set(g.attributes.position.array,a*3);q.set(g.attributes.normal.array,a*3);u.set(g.attributes.uv.array,a*2);c.set(g.attributes.color.array,a*3);for(let i=0;i<g.index.count;i++)I[b+i]=g.index.array[i]+a;a+=g.attributes.position.count;b+=g.index.count;g.dispose()}const g=new T3.BufferGeometry;g.setAttribute("position",new T3.BufferAttribute(p,3));g.setAttribute("normal",new T3.BufferAttribute(q,3));g.setAttribute("uv",new T3.BufferAttribute(u,2));g.setAttribute("color",new T3.BufferAttribute(c,3));g.setIndex(new T3.BufferAttribute(I,1));return g};
 const ads=()=>{const c=document.createElement("canvas");c.width=2048;c.height=128;const x=c.getContext("2d"),l=[["УЯНГА GAME","#0f1a2e","#ffffff"],["МАШИНТАЙ ХӨЛ БӨМБӨГ","#1c5fe0","#ffffff"],["ХАНГАЙ","#f4f5f7","#14284a"],["НААДАМ","#ff6a10","#ffffff"]],w=[420,760,400,468];let a=0;x.textAlign="center";x.textBaseline="middle";l.forEach(([t,b,f],i)=>{x.fillStyle=b;x.fillRect(a,0,w[i],128);x.fillStyle="rgba(255,255,255,.12)";x.beginPath();x.moveTo(a,128);x.lineTo(a+70,0);x.lineTo(a+120,0);x.lineTo(a+50,128);x.fill();x.fillStyle=f;x.font="900 68px system-ui,sans-serif";x.fillText(t,a+w[i]/2,68,w[i]-50);a+=w[i]});const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.wrapS=T3.RepeatWrapping;t.anisotropy=4;return t};
 const BL=new T3.Color("#2f86ff"),OR=new T3.Color("#ff7a1c"),half=w=>{const c=w<0?BL:OR,k=Math.min(1,Math.abs(w)/3);return[tt(1,c.r,k),tt(1,c.g,k),tt(1,c.b,k)]};
 const tube=(t,a,b,r,o)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);t.push(a[0],a[1],a[2],Math.acos(cl(d[1]/l,-1,1)),Math.atan2(d[0],d[2]),0).cyl(0,0,0,r,r,l,8,o).pop()};
 /* бөмбөг: 12 хар, 20 цагаан нүүр; оёдлыг пиксел бүрт тооцно тул ойроос ч тод */
 const ballMat=()=>{const f=(1+Math.sqrt(5))/2,V=[],add=(a,k)=>{const l=Math.hypot(...a);V.push(a.map(v=>v/l*k))};for(const s of[1,-1])for(const t of[1,-1]){add([0,s,t*f],1/2.32744);add([s,t*f,0],1/2.32744);add([t*f,0,s],1/2.32744)}for(const a of[1,-1])for(const b of[1,-1]){for(const c of[1,-1])add([a,b,c],1/2.26728);add([0,a/f,b*f],1/2.26728);add([a/f,b*f,0],1/2.26728);add([b*f,0,a/f],1/2.26728)}
  const m=new T3.MeshLambertMaterial({color:0xffffff});m.onBeforeCompile=s=>{s.uniforms.uN=ms.nt;s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>","#include <begin_vertex>\nvO=position;");s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>\nvarying vec3 vO;uniform float uN;const vec3 FC[32]=vec3[32](${V.map(v=>`vec3(${v.map(q=>q.toFixed(5)).join()})`).join()});`).replace("#include <color_fragment>",`#include <color_fragment>\n{vec3 p=normalize(vO);float a=-1.,b=-1.;int k=0;for(int i=0;i<32;i++){float d=dot(p,FC[i]);if(d>a){b=a;a=d;k=i;}else if(d>b)b=d;}float e=(a-b)*2.3,w=fwidth(e)*1.2+.002,sm=smoothstep(.022-w,.022+w,e);vec3 c=k<12?vec3(.030,.045,.095):vec3(.93,.94,.96);diffuseColor.rgb=mix(vec3(.16,.17,.20),c,sm);}`).replace("#include <opaque_fragment>","{vec3 V5=normalize(vViewPosition);float f=pow(1.-clamp(dot(V5,normalize(normal)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*(.06+uN*.35)+vec3(.20,.24,.30)*f*.6;}\n#include <opaque_fragment>")};return m};
 const make=()=>{const g=new T3.Group,ad=(q,m,s)=>{const e=new T3.Mesh(q,m);e.castShadow=!!s;e.receiveShadow=!0;g.add(e);return e};ms={g,nt:{value:0},k:-1};g.position.set(F.x,y0,F.z);g.rotation.y=F.r;g.add(lawn());const em=M.world.em,t=new ft,P=[path(1),path(-1)],lg=[.70,.72,.75],dk=[.16,.18,.21];
  ms.ad=ads();ms.adm=new T3.MeshLambertMaterial({map:ms.ad,side:T3.DoubleSide,emissive:0xffffff,emissiveMap:ms.ad,emissiveIntensity:.08});ad(merge(P.map(p=>strip(p,.02,1.15,0))),ms.adm,1);
  ms.led=new T3.MeshBasicMaterial({vertexColors:!0,side:T3.DoubleSide,toneMapped:!1});ad(merge(P.flatMap(p=>[strip(p,1.15,1.27,-.01,half),strip(p,1.15,1.27,.11,half)])),ms.led);
  if(!ss){const gm=new T3.MeshBasicMaterial({color:0xcfe4ff,transparent:!0,opacity:.055,side:T3.DoubleSide,depthWrite:!1});const e=ad(merge(P.map(p=>strip(p,1.27,4.5,.05))),gm);e.renderOrder=6;e.receiveShadow=!1}
  /* багана, дээд хөндлөвч */
  for(const p of P)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=$hy(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/6.2)),nx=(b[1]-a[1])/l*.14,nz=-(b[0]-a[0])/l*.14,h=q=>gh(q[0],q[1])-y0;for(let j=0;j<=n;j++){if(j===n&&i<p.length-1)continue;const q=[tt(a[0],b[0],j/n)+nx,tt(a[1],b[1],j/n)+nz];t.box(q[0],h(q)-.1,q[1],.10,4.68,.10,{c:lg})}tube(t,[a[0]+nx,h(a)+4.55,a[1]+nz],[b[0]+nx,h(b)+4.55,b[1]+nz],.045,{c:lg,cap:!1})}
  /* хаалга */
  const gl=[new ft,new ft],ln=[];for(const s of[-1,1]){const w=s*F.L,w2=s*(F.L+F.GD),h=(u,q)=>gh(u,q)-y0,K=[-F.GW,F.GW],c=gl[s<0?0:1],E=[1,1,1];for(const u of K){tube(c,[u,h(u,w)-.1,w],[u,h(u,w)+F.GH,w],.12,{c:E});tube(t,[u,h(u,w2)-.1,w2],[u,h(u,w2)+F.GH*.86,w2],.07,{c:lg});tube(t,[u,h(u,w)+F.GH,w],[u,h(u,w2)+F.GH*.86,w2],.07,{c:lg});tube(t,[u,h(u,w)+.06,w],[u,h(u,w2)+.06,w2],.06,{c:lg})}tube(c,[-F.GW,h(-F.GW,w)+F.GH,w],[F.GW,h(F.GW,w)+F.GH,w],.12,{c:E});tube(t,[-F.GW,h(-F.GW,w2)+F.GH*.86,w2],[F.GW,h(F.GW,w2)+F.GH*.86,w2],.07,{c:lg});
   const pt5=(u,v,f)=>f===0?[u,h(u,w2)+v,w2]:f===1?[u,h(u,w)+F.GH*(1-.14*v/F.GD),w+s*v]:0,L5=(a,b)=>ln.push(...a,...b),st=.42;for(let u=-F.GW;u<=F.GW+.01;u+=st){L5(pt5(u,0,0),pt5(u,F.GH*.86,0));L5(pt5(u,0,1),pt5(u,F.GD,1))}for(let v=0;v<=F.GH*.86;v+=st)L5(pt5(-F.GW,v,0),pt5(F.GW,v,0));for(let v=0;v<=F.GD+.01;v+=st)L5(pt5(-F.GW,v,1),pt5(F.GW,v,1));
   for(const u of K){for(let v=0;v<=F.GD+.01;v+=st){const b=h(u,w+s*v);L5([u,b,w+s*v],[u,b+F.GH*(1-.14*v/F.GD),w+s*v])}for(let v=0;v<F.GH*.86;v+=st)L5([u,h(u,w)+v,w],[u,h(u,w2)+v,w2])}}
  const lgm=new T3.BufferGeometry;lgm.setAttribute("position",new T3.Float32BufferAttribute(ln,3));g.add(new T3.LineSegments(lgm,new T3.LineBasicMaterial({color:0xffffff,transparent:!0,opacity:.30})));
  ms.gl=[BL,OR].map((c,i)=>{const m=new T3.MeshBasicMaterial({color:c.clone().multiplyScalar(1.25),toneMapped:!1});ad(gl[i].build(),m);return m});
  /* суудал, гэрлийн шон */
  for(const s of[-1,1]){for(let i=0;i<3;i++){const u=s*(F.W+3.2+i*1.15);t.box(u,gh(u,0)-y0-.8,0,1.15,1.15+i*.46,40,{t:R.concrete,c:[1.05,1.05,1.02]});for(let j=0;j<10;j++)t.box(u,gh(u,0)-y0+.35+i*.46,-17.8+j*3.95,.52,.09,3.6,{c:j<5?[.10,.30,.78]:[.92,.36,.06]})}
   for(const e of[-1,1]){const u=s*(F.W+2.6),w=e*(F.L-1),h=gh(u,w)-y0;tube(t,[u,h-.4,w],[u,h+11.5,w],.15,{c:lg});t.push(u,h+11.6,w,.30*0,Math.atan2(-u,-w),0).push(0,0,0,.42,0,0).box(0,-.1,0,2.7,1.35,.16,{c:dk});for(let i=0;i<8;i++)t.box(-1+i%4*.667,.02+(i>>2)*.62,.09,.52,.48,.05,{c:[1,.98,.92],a:2.0001});t.pop().pop()}}
  ad(t.build(),em,1);
  /* үзэгчид */
  {const p=new ft,n=ms.cn=ss?78:150;const sk=[.62,.43,.32],pt=[.055,.065,.095],sh=[.045,.042,.045];
   p.rings([[-.06,.15,.12,pt,0,.02,0],[.03,.168,.125,pt,0,.02,0],[.035,.170,.128,yt,0,.02,1],[.16,.155,.112,yt,0,.01,1],[.32,.190,.122,yt,0,0,1],[.42,.196,.108,yt,0,-.005,1],[.485,.130,.080,yt,0,-.01,1],[.51,.058,.055,yt,0,-.005,1],[.512,.050,.052,sk,0,0,0],[.60,.046,.050,sk,0,.012,0]],10);
   for(const s of[-1,1]){p.push(s*.092,.035,.02,Math.PI/2+.04,0,-s*.06).rings([[0,.088,.082,pt],[.22,.080,.076,pt],[.42,.058,.060,pt]],7).pop();p.push(s*.112,-.425,.43,-.03,0,0).rings([[0,.044,.046,pt],[.24,.056,.058,pt],[.46,.056,.058,pt]],6).pop();p.ball(s*.112,-.44,.485,.045,.038,.115,sh,0,6,4);
    p.push(s*.190,.435,-.005,Math.PI+.10,0,-s*.24).rings([[0,.055,.055,yt,0,0,1],[.14,.050,.050,yt,0,0,1],[.27,.042,.044,yt,0,0,1]],6).pop();p.push(s*.252,.175,.02,Math.PI/2+.22,0,s*.42).rings([[0,.043,.043,yt,0,0,1],[.12,.038,.038,yt,0,0,1],[.125,.032,.032,sk],[.22,.026,.028,sk]],6).pop();p.ball(s*.148,.112,.262,.034,.028,.045,sk,0,6,4)}
   p.ball(0,.692,.012,.077,.112,.096,sk,0,10,8);p.ball(0,.735,-.012,.086,.088,.102,[.018,.016,.016],0,10,6);p.ball(0,.690,.106,.014,.024,.018,sk,0,5,3);for(const s of[-1,1])p.ball(s*.078,.690,.0,.012,.028,.020,sk,0,5,3);
   const m=ms.cr=new T3.InstancedMesh(p.build(),em,n);m.frustumCulled=!1;ms.cp=[];const c=new T3.Color,C5=["#7d2f33","#2c4672","#c9c4b8","#3b5a44","#b98a45","#4a3d66","#23262e","#8a5a6c","#5a6470","#6b5a48","#1f3d3a","#9a9da3"];for(let i=0;i<n;i++){const s=i&1?1:-1,r=i%3,w=(rnd()-.5)*38,u=s*(F.W+3.2+r*1.15);ms.cp.push([u+s*.06,gh(u,0)-y0+.44+r*.46,w,s>0?-Math.PI/2:Math.PI/2,rnd()*TAU,.92+rnd()*.16]);c.set(rnd()<.3?(w<0?"#2a5cb8":"#d0662a"):C5[rnd()*C5.length|0]);m.setColorAt(i,c)}g.add(m)}
  /* нитро цэнэглэгч: нэг дуудалтаар */
  {const q=new T3.CylinderGeometry(1.15,1.15,1,28,1,!0).translate(0,.5,0),b=new T3.CircleGeometry(1.5,28).rotateX(-Math.PI/2),m=ms.pk=new T3.InstancedBufferAttribute(new Float32Array(12),1);for(const e of[q,b])e.setAttribute("on",m);const f=(v,x)=>new T3.ShaderMaterial({transparent:!0,depthWrite:!1,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:ms.pu||(ms.pu={t:{value:0}}),vertexShader:"attribute float on;varying float o;varying vec3 p;uniform float t;void main(){o=on;p=position;vec4 q=modelViewMatrix*instanceMatrix*vec4(position*vec3(1.,mix(.12,1.,on),1.),1.);q.xyz*=.994;gl_Position=projectionMatrix*q;}",fragmentShader:x+"\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
   const a=new T3.InstancedMesh(q,f(0,"varying float o;varying vec3 p;uniform float t;void main(){float a=pow(1.-p.y,2.)*(.55+.45*sin(p.y*22.-t*7.))*mix(.10,.85,o);gl_FragColor=vec4(vec3(2.4,1.35,.18)*a,1.);"),6),c=new T3.InstancedMesh(b,f(1,"varying float o;varying vec3 p;uniform float t;void main(){float r=length(p.xz)/1.5,a=(smoothstep(.70,.78,r)*(1.-smoothstep(.86,.98,r))+.35*(1.-r)*(.7+.3*sin(t*5.)))*mix(.18,1.,o);gl_FragColor=vec4(vec3(2.2,1.2,.16)*a,1.);"),6),X=new T3.Matrix4;
   pads.forEach((p,i)=>{X.makeTranslation(p.u,gh(p.u,p.w)-y0+.08,p.w);a.setMatrixAt(i,X);c.setMatrixAt(i,X)});a.frustumCulled=c.frustumCulled=!1;a.renderOrder=c.renderOrder=5;g.add(a,c);ms.pd=[a,c]}
  /* бөмбөг, газар дээрх тэмдэг */
  ms.bl=ad(new T3.SphereGeometry(BR,ss?28:40,ss?18:26),ballMat(),1);ms.mk=ad(new T3.PlaneGeometry(4.4,4.4).rotateX(-Math.PI/2),new T3.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-30,uniforms:{h:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.992;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;uniform float h;void main(){float r=length(v),a=(1.-smoothstep(.0,.56,r))*.42*(1.-h*.7),k=smoothstep(.50,.54,r)*(1.-smoothstep(.60,.65,r))*h;gl_FragColor=vec4(vec3(k),max(a,k*.85));}"}));ms.mk.receiveShadow=!1;ms.mk.renderOrder=4;
  /* хатуу хана: хүн давж болно, машин болохгүй */
  const Q=M.world,wall=(a,b,h1,k,y=0)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],p=wld(m[0],m[1]),l=$hy(b[0]-a[0],b[1]-a[1]),h=wt(p[0],p[1]),o=Q.box(p[0],p[1],F.r+Math.atan2(-(b[1]-a[1]),b[0]-a[0]),l/2,.09,h-1+y,h+h1,k);return o};
  for(const s of[1,-1]){const p=path(s);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=$hy(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l*.09,nz=-(b[0]-a[0])/l*.09,a2=[a[0]+nx,a[1]+nz],b2=[b[0]+nx,b[1]+nz];wall(a2,b2,1.2,1);wall(a2,b2,9,4)}for(const u of[-1,1])wall([u*(F.GW+.09),s*F.L],[u*(F.GW+.09),s*(F.L+F.GD)],F.GH,3);wall([-F.GW,s*(F.L+F.GD+.09)],[F.GW,s*(F.L+F.GD+.09)],F.GH,3);const c=wld(s*(F.W+4.35),0);for(let i=0;i<3;i++){const e=wld(s*(F.W+3.2+i*1.15),0),h=wt(e[0],e[1]);Q.box(e[0],e[1],F.r,.57,20,h-1,h+.38+i*.46,3)}}
  for(const c of Q.cells.values())if(Math.abs(c.i*ae+ae/2-F.x)<100&&Math.abs(c.j*ae+ae/2-F.z)<100)c.keep=1;
  In.add(g)};
 const X4=new T3.Matrix4,E5=new T3.Euler,Q5=new T3.Quaternion,V5=new T3.Vector3,S5=new T3.Vector3,ax=new T3.Vector3;let ct=0;
 const draw=s=>{const d=$hy(z.x-F.x,z.z-F.z);if(!ms){if(d<330&&M.state==="play"&&M.world)make();return}const on=d<420||G.vk==="cb";ms.g.visible=on;if(!on)return;
  const nt=Yt((M.sky.night||0)*1.5);ms.nt.value=nt;ms.lw.emissiveIntensity=nt*.30;ms.adm.emissiveIntensity=.06+nt*.42;ms.pu.t.value=M.time%600;const live=G.vk==="cb";
  const u=O.u+O.ou,w=O.w+O.ow,y=O.y+O.oy,h=gh(u,w)-y0;ms.bl.position.set(u,h+y,w);const om=$hy(O.ru,O.rw);if(om>.02&&live&&G.ph===2){ax.set(O.ru/om,0,O.rw/om);ms.bl.quaternion.premultiply(Q5.setFromAxisAngle(ax,om*s))}ms.mk.position.set(u,h+.075,w);ms.mk.material.uniforms.h.value=Yt((y-BR-.25)/1.2);
  for(let i=0;i<6;i++)ms.pk.array[i]=live&&pads[i].off<M.time?1:live?0:.35;ms.pk.needsUpdate=!0;
  if(live&&O.lg>=0&&G.ph===2){const v=Math.hypot(O.vu,O.vw,O.vy);if(v>13&&rnd()<s*60){const p=wld(u,w),c=O.lg?OR:BL;M.fx.emit(p[0]+(rnd()-.5),ms.g.position.y+h+y+(rnd()-.5),p[1]+(rnd()-.5),0,.2,0,.42,1.0,.15,c.r*1.6,c.g*1.6,c.b*1.6,.5,0,0,1)}}
  /* үзэгчид: гоолын дараа босож уухайлна */
  S.ch=Math.max(0,(S.ch||0)-s);if((ct-=s)<0&&d<160){ct=S.ch>0?.016:.09;const k=Yt(S.ch);ms.cp.forEach((p,i)=>{const b=Math.abs(Math.sin(M.time*(S.ch>0?8.5:1.3)+p[4])),e=p[1]+b*(.02+k*.34);X4.compose(V5.set(p[0],e,p[2]),Q5.setFromEuler(E5.set(0,p[3]+Math.sin(M.time*.5+p[4])*.25,0)),S5.setScalar(p[5]));ms.cr.setMatrixAt(i,X4)});ms.cr.instanceMatrix.needsUpdate=!0}};
 G.CB={O,S,F,loc,wld,pads,think,rest,touch,sub,make,roster,get ms(){return ms}};
}
