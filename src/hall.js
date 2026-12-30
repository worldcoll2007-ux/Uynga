/* ===== Спорт заал. Шатаар буугаад шар хонгил, хаалттай хаалга нь шууд заал, хар хаалга нь урд гадаа.
   Координат: сургуулийн төвөөс (дэлхийн x+2.4, z+36), өндөр нь сургуулийн шалнаас. ===== */
{
 const y=_t,F=y+.02,H=2.95,HH=5.9,Z0=-1.15,ZH=-1.45,Z1=1.72,X0=22.62,X1=31.6,XA=31.9,W0=22.78,W1=34.42,ZN=-26.92,OX0=22.5,OX1=34.7,OZ0=-27.2,OZ1=2,
  ST=[.06,.96],LD=[27,27.95],ED=[-.28,.62],BF=10.3,SD=[29.85,30.85],ND=[23.95,25.25],NH=2.3,SILL=.36,dh=2.05,leafs=[];
 const YEL=A("#f2c21c"),PIPE=[.93,.92,.88],PARQ=[1,1,1];

 UP.low5=(s,t)=>{
  NC.yl5=[[0,.09,15,[.9,.9,.88],9],[.09,2.06,R.wall,YEL,1.5],[2.06,9,R.wall,es,1.5]];
  NC.gy5=[[0,.1,R.plank,[1.5,.8,.45],1.6],[.1,1.4,R.wall,A("#8fb3c8"),1.6],[1.4,9,R.wall,[.98,.98,.94],1.9]];
  const e={f:"pvc",b:.10,l:[[21.6,-.55,.9,1.25]]},n={f:"yl5",b:.12,l:[[24.9,y+H-.12,.3,1.5],[28.6,y+H-.12,.3,1.5]]},g={f:"gy5",b:.22,l:[]};
  for(const x of[25.6,31.6])for(let k=0;k<4;k++)g.l.push([x,y+HH-.7,-23.6+k*6.3,3.1]);const T={f:"crm",b:.14,l:[[33.15,y+H-.15,.25,1.5]]};
  /* шатны доод хэсэг: чулуун шал, зүүн талд шар банзан хана, хаалганы хажууд хоолой */
  UP.cut(Qt,[Cn-.05,Cn+.05,y-.1,y+dh,ST[0],ST[1]]);le=e;
  Li(Nn,Cn,0,1.72,F,R.marble,[1,1,1],1.2,1);zn("z",0,Nn,Cn,y,1.6,1,R.plank,[1.62,1.72,.42],1.4);Ue((Nn+Cn)/2,-.05,(Cn-Nn)/2,.05,y-.3,1.6);
  Pt(Cn-.07,y,1.42,.06,1.1,.06,[.5,.51,.53]);Pt(Cn-.07,y+1.08,1.55,.06,.06,.32,[.5,.51,.53]);
  Li(Cn,X0,ST[0],ST[1],F,R.plank,[.52,.40,.32],1.2);zn("z",ST[0],Cn,X0,y,y+dh,1,15,bl,9);zn("z",ST[1],Cn,X0,y,y+dh,-1,15,bl,9);Gs([Cn,y+dh,ST[0]],[X0,y+dh,ST[0]],[X0,y+dh,ST[1]],[Cn,y+dh,ST[1]],15,bl);
  for(const x of[Cn-.02,X0+.02]){le=x<X0?e:n;for(const q of[ST[0]-.04,ST[1]+.04])Pt(x,y,q,.05,dh+.04,.09,bl);Pt(x,y+dh,(ST[0]+ST[1])/2,.05,.09,ST[1]-ST[0]+.17,bl)}
  /* шар хонгил */
  un(n,"x",X0,Z0,ST[0],y,0,H,1);un(n,"x",X0,ST[1],Z1,y,0,H,1);un(n,"x",X0,ST[0],ST[1],y,dh,H,1);
  Fn("z",(Z0+ZH)/2,X0,XA,.15,y,H,n,null,[{a:LD[0],b:LD[1],h:dh,fc:bl,c:es}],.3);
  Fn("x",(X1+XA)/2,Z0,Z1,.15,y,H,null,n,[{a:ED[0],b:ED[1],h:dh,fc:bl,c:bl}],.3);
  un(n,"z",Z1,X0,SD[0],y,0,H,-1);un(n,"z",Z1,SD[1],X1,y,0,H,-1);un(n,"z",Z1,SD[0],SD[1],y,SILL+1.98,H,-1);le=n;
  for(const k of[0,1])zn("x",SD[k],Z1,OZ1,y+SILL,y+SILL+1.98,k?-1:1,15,es,9);Gs([SD[0],y+SILL+1.98,Z1],[SD[1],y+SILL+1.98,Z1],[SD[1],y+SILL+1.98,OZ1],[SD[0],y+SILL+1.98,OZ1],15,es);
  Li(X0,X1,Z0,Z1,F,R.lam,[1.22,1.18,1.10],1.35,1);ho(X0,X1,Z0,Z1,y+H);for(const l of n.l)Tr(l[0],y+H,l[2],1);
  _o("z",Z1,-1,26.5,28.1,y+1.02,y+2.45,{lat:1,n:2,rad:1});
  /* гадагш гарах хоёр гишгүүр */
  const c=(SD[0]+SD[1])/2,w=SD[1]-SD[0];Pt(c,y,1.34,w+.08,SILL/2,.40,[.78,.70,.62],R.lam);Pt(c,y,1.62,w+.08,SILL,.22,[.80,.72,.64],R.lam);Pt(c,y,(Z1+OZ1)/2,w,SILL,OZ1-Z1,[.82,.74,.66],R.lam);
  /* хоолой, унтраалга, хивс */
  Pt((X0+26.85)/2,y+.05,Z0+.07,26.85-X0-.1,.075,.075,PIPE);Pt(26.82,y+.05,Z0+.1,.075,.075,.14,PIPE);Pt((X0+SD[0])/2+.1,y+.05,Z1-.07,SD[0]-X0-.4,.075,.075,PIPE);Pt((X0+26.9)/2,y+2.05,Z0+.05,26.9-X0,.065,.065,PIPE);Pt(24.6,y+H-.07,Z0+.03,3.8,.03,.03,PIPE);
  Pt(X1-.02,y+1.72,-.72,.03,.11,.32,[.92,.90,.86]);for(const k of[-.09,0,.09])Pt(X1-.04,y+1.745,-.72+k,.02,.06,.05,[.35,.33,.31]);
  hi(27.75,F+.004,Z0+.52,0,.06,0,o=>{o(0,0,0,1.05,.014,.62,[.05,.045,.04]);o(0,.012,0,.90,.006,.48,[.085,.075,.065])});
  /* заал: шал, хана, тааз */
  un(g,"x",W0,ZN,ZH,y,0,HH,1);un(g,"x",W1,ZN,ZH,y,0,HH,-1);un(g,"z",ZN,W0,ND[0],y,0,HH,1);un(g,"z",ZN,ND[1],W1,y,0,HH,1);un(g,"z",ZN,ND[0],ND[1],y,NH,HH,1);
  un(g,"z",ZH,W0,LD[0],y,0,HH,-1);un(g,"z",ZH,LD[1],W1,y,0,HH,-1);un(g,"z",ZH,LD[0],LD[1],y,dh,HH,-1);
  Ue((X0+W1)/2,(Z0+ZH)/2,(W1-X0)/2,.16,y+H,y+HH);Ue((XA+W1)/2,(Z0+ZH)/2,(W1-XA)/2,.16,y-.3,y+HH);le=g;
  for(const k of[0,1])zn("x",ND[k],OZ0,ZN,y,y+NH,k?-1:1,15,es,9);Gs([ND[0],y+NH,OZ0],[ND[1],y+NH,OZ0],[ND[1],y+NH,ZN],[ND[0],y+NH,ZN],15,es);Li(ND[0],ND[1],OZ0,ZN,F,R.concrete,[.9,.9,.88],1.2);
  for(const x of[ND[0]-.05,ND[1]+.05])Pt(x,y,ZN+.02,.10,NH+.05,.05,A("#8a6236"));Pt((ND[0]+ND[1])/2,y+NH,ZN+.02,ND[1]-ND[0]+.2,.10,.05,A("#8a6236"));
  Li(W0,W1,ZN,ZH,F,R.parq,PARQ,3.9,1);ho(W0,W1,ZN,ZH,y+HH-.02);
  for(let k=1;k<7;k++)Pt((W0+W1)/2,y+HH-.5,tt(ZN,ZH,k/7),W1-W0,.48,.25,[.9,.9,.88]);
  for(const l of g.l)if(l[1]>y+4)for(const k of[-.17,.17])Tr(l[0],y+HH-.1,l[2]+k,1);
  /* хаалганы хүрээ, заалны талаас */
  for(const x of[LD[0]-.05,LD[1]+.05])Pt(x,y,ZH-.02,.10,dh+.05,.05,bl);Pt((LD[0]+LD[1])/2,y+dh,ZH-.02,LD[1]-LD[0]+.2,.10,.05,bl);
  /* талбай: сагсны бүс, шугам; волейболын шугам нь хөх */
  const CX=(W0+W1)/2,CZ=(ZN+ZH)/2,wt5=[1.02,1.02,1],yl=A("#e8c62a"),bv=A("#3f78c8"),ln5=(a,b,p,q,col=wt5,w=.06,up=.010)=>{const l=$hy(p-a,q-b);hi(CX+(a+p)/2,F+up-.006,CZ+(b+q)/2,0,Math.atan2(p-a,q-b),0,o=>o(0,0,0,w,.006,l+w*.8,col))},kx=4.7,kz=11.1;
  const zone=(x0,x1,z0,z1,c)=>Li(CX+x0,CX+x1,CZ+z0,CZ+z1,F+.004,R.parq,c,3.9,1);for(const d of[-1,1])zone(-1.7,1.7,Math.min(d*kz,d*(kz-4.6)),Math.max(d*kz,d*(kz-4.6)),[.50,.62,.92]);
  ln5(-kx,-kz,kx,-kz);ln5(-kx,kz,kx,kz);ln5(-kx,-kz,-kx,kz);ln5(kx,-kz,kx,kz);ln5(-kx,0,kx,0);
  for(let k=0;k<40;k++){const a=k/40*6.2832,b=(k+1)/40*6.2832;ln5(Math.sin(a)*1.7,Math.cos(a)*1.7,Math.sin(b)*1.7,Math.cos(b)*1.7)}
  for(const d of[-1,1]){ln5(-1.7,d*kz,-1.7,d*(kz-4.6));ln5(1.7,d*kz,1.7,d*(kz-4.6));ln5(-1.7,d*(kz-4.6),1.7,d*(kz-4.6));for(let k=0;k<30;k++){const a=k/30*Math.PI,b=(k+1)/30*Math.PI;ln5(Math.cos(a)*4.3,d*(kz-Math.sin(a)*5.4),Math.cos(b)*4.3,d*(kz-Math.sin(b)*5.4),yl);k<20&&ln5(Math.cos(k/20*Math.PI)*1.7,d*(kz-4.6-Math.sin(k/20*Math.PI)*1.7),Math.cos((k+1)/20*Math.PI)*1.7,d*(kz-4.6-Math.sin((k+1)/20*Math.PI)*1.7))}}
  for(const a of[-4.5,4.5])ln5(a,-9,a,9,bv,.05,.013);for(const b of[-9,-3,3,9])ln5(-4.5,b,4.5,b,bv,.05,.013);
  /* сагсны шийд: хананаас гарсан төмөр хийц, самбар, цагираг. Цагираг нь талбай руугаа харна; тор нь тусдаа, хөдөлдөг */
  const tb=(p,q,r,c,a,n=8)=>{const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d);Qt.push(p[0],p[1],p[2],Math.acos(d[1]/l),Math.atan2(d[0],d[2]),0).cyl(0,0,0,r,r,l,n,{c,a,cap:!1}).pop()};
  for(const d of[-1,1])hi(CX,F,CZ+d*BF,0,d>0?Math.PI:0,0,(o,a)=>{const L=(ZH-ZN)/2-BF,ST5=A("#27489c"),WH=[.97,.97,.95],RD=A("#c42b24"),BK=[.05,.05,.055],X=[-.62,.62];a=Math.max(a,5.62);const bx=(x,y0,q,w,h,d5,c)=>Qt.box(x,y0,q,w,h,d5,{c,a});
   bx(0,2.90,-.022,1.80,1.05,.040,WH);for(const y0 of[2.90,3.90])bx(0,y0,.001,1.80,.05,.008,BK);for(const x of[-.875,.875])bx(x,2.90,.001,.05,1.05,.008,BK);
   for(const y0 of[3.05,3.45])bx(0,y0,.001,.61,.05,.008,RD);for(const x of[-.28,.28])bx(x,3.05,.001,.05,.45,.008,RD);
   bx(0,2.855,-.020,1.86,.075,.085,RD);for(const x of[-.905,.905])bx(x,2.855,-.020,.075,.40,.085,RD);
   for(const x of X)bx(x,2.95,-.085,.06,.95,.06,ST5);for(const y0 of[2.98,3.40,3.82])bx(0,y0,-.085,1.40,.05,.05,ST5);
   for(const x of X){const w=x*1.75;tb([x,3.80,-.10],[w,3.80,-L],.034,ST5,a);tb([x,3.02,-.10],[w,2.62,-L],.030,ST5,a);tb([x,3.78,-.62],[w*.86,2.80,-L*.70],.020,ST5,a);tb([x*1.3,3.80,-L*.42],[w*.88,2.76,-L*.72],.018,ST5,a);tb([x,3.80,-.10],[w,4.70,-L],.020,ST5,a);bx(w,2.45,-L+.012,.16,.36,.024,ST5);bx(w,3.62,-L+.012,.16,.36,.024,ST5);bx(w,4.55,-L+.012,.14,.28,.024,ST5)}
   tb([X[0],3.80,-.12],[X[1]*1.75,3.80,-L],.016,ST5,a);tb([X[1],3.80,-.12],[X[0]*1.75,3.80,-L],.016,ST5,a);tb([X[0]*1.4,3.80,-L*.55],[X[1]*1.4,3.80,-L*.55],.022,ST5,a);
   /* цагираг, түүний суурь */
   const OR=A("#ef5a14"),N=28,rr=.2286+.010,Z5=.375;bx(0,2.955,.012,.20,.14,.022,OR);for(const x of[-.075,.075]){tb([x,3.05,.02],[x*1.35,3.05,Z5-rr*.93],.009,OR,a);tb([x,2.975,.02],[x*1.35,3.043,Z5-rr*.93],.007,OR,a)}
   for(let k=0;k<N;k++){const p=k/N*6.2832,q=(k+1)/N*6.2832;tb([Math.sin(p)*rr,3.05,Z5+Math.cos(p)*rr],[Math.sin(q)*rr,3.05,Z5+Math.cos(q)*rr],.0098,OR,a);if(k%2)bx(Math.sin(p)*rr,3.028,Z5+Math.cos(p)*rr,.010,.018,.010,OR)}});
  /* шведийн хана, урт сандал, бөмбөг */
  for(const q of[-22.5,-18.6,-14.7,-10.8]){for(let k=0;k<12;k++)Pt(W0+.13,y+.25+k*.2,q,.045,.045,2.4,A("#c89a5a"));for(const k of[-1.2,0,1.2])Pt(W0+.08,y,q+k,.10,2.6,.06,A("#a87a42"));Ue(W0+.08,q,.09,1.25,y-.3,y+2.6,3)}
  for(const q of[-20.6,-14.2,-7.8]){Pt(W1-.34,y+.42,q,.34,.06,3.2,A("#c89a5a"));for(const k of[-1.3,1.3])Pt(W1-.34,y,q+k,.28,.42,.06,A("#8a6236"));Ue(W1-.34,q,.18,1.6,y-.3,y+.48,3)}
  for(const[a,b,k]of[[-5.45,12.35,"#d8702a"],[-5.15,12.48,"#e8e4da"],[5.5,-12.4,"#d8702a"]])Qt.ball(CX+a,F+.125,CZ+b,.125,.125,.125,A(k),5+dc(CX+a,F,CZ+b),12,8);
  for(let k=0;k<6;k++)_o("x",W1,-1,-24.9+k*3.9,-23.4+k*3.9,y+1.6,y+4.4,{n:2,h:.5});for(let k=0;k<3;k++)_o("x",W0,1,-25.3+k*3.9+2,-23.8+k*3.9+2,y+3.1,y+4.6,{n:2});
  Pt(CX+3.1,y+3.4,ZN+.05,2.4,1,.06,A("#1c2a24"));
  /* тамирын багшийн өрөө: ширээ, бөмбөгний тавиур, шүүгээ, цом, цагираг, дэвсгэр */
  un(T,"x",XA,Z0,ED[0],y,0,H,1);un(T,"x",XA,ED[1],Z1,y,0,H,1);un(T,"x",XA,ED[0],ED[1],y,dh,H,1);un(T,"z",Z0,XA,W1,y,0,H,1);un(T,"x",W1,Z0,Z1,y,0,H,-1);un(T,"z",Z1,XA,W1,y,0,H,-1);le=T;
  Li(XA,W1,Z0,Z1,F,R.floor,[2.3,1.75,1.25],2);ho(XA,W1,Z0,Z1,y+H);Tr(33.15,y+H,.25,0);_o("x",W1,-1,-.15,1.15,y+1.0,y+2.4,{n:2,h:.42});
  for(const q of[ED[0]-.05,ED[1]+.05])Pt(XA+.02,y,q,.05,dh+.05,.10,bl);Pt(XA+.02,y+dh,(ED[0]+ED[1])/2,.05,.10,ED[1]-ED[0]+.2,bl);
  {const W5=A("#b98a52"),D5=A("#8a6236"),IR=[.42,.44,.47],BO=A("#d8702a"),BW=A("#eceae2"),BK=A("#2f6fb0");
   Pt(33.35,F+.70,1.38,1.30,.05,.62,W5,R.plank);for(const k of[-.58,.58])Pt(33.35+k,F,1.38,.05,.70,.56,D5,R.plank);Pt(33.35,F+.30,1.62,1.12,.36,.03,D5,R.plank);B1(33.35,F,.80,0,A("#2f5f9e"));wn(33.35,F,1.40,.66,.30,.76);
   Pt(33.55,F+.75,1.46,.34,.02,.24,_n);hi(33.55,F+.77,1.57,-.18,0,0,o=>o(0,0,0,.34,.22,.012,_n));Pt(32.98,F+.75,1.42,.22,.012,.30,[.95,.95,.94]);Pt(33.0,F+.762,1.40,.20,.010,.28,A("#c23b32"));Pt(33.88,F+.75,1.34,.07,.09,.07,A("#d8d2c0"));
   for(const k of[-.80,.80])for(const q of[-.13,.13])Pt(32.95+k,F,-.94+q,.035,1.62,.035,IR);for(let j=0;j<3;j++){const h=F+.24+j*.50;for(const q of[-.10,.10])Pt(32.95,h,-.94+q,1.62,.03,.03,IR);for(let k=0;k<6;k++){const c=(k*5+j*3)%4;Qt.ball(32.27+k*.272,h+.135,-.94,.122,.122,.122,c<2?BO:c===2?BW:BK,5+dc(32.27+k*.272,h,-.94),12,8)}}wn(32.95,F,-.94,.84,.19,1.7);
   Pt(34.13,F,-.88,.52,1.85,.46,A("#cfd3d6"));Pt(34.13,F+.06,-.645,.010,1.72,.012,[.3,.31,.33]);for(const k of[-.05,.05])Pt(34.13+k,F+.92,-.63,.02,.14,.03,_n);wn(34.13,F,-.88,.27,.24,1.9);
   for(const[x,h]of[[33.98,.24],[34.13,.32],[34.27,.20]]){Pt(x,F+1.85,-.88,.10,.05,.10,A("#3a2418"));Pt(x,F+1.90,-.88,.025,h*.4,.025,A("#d8a428"));Qt.ball(x,F+1.90+h*.62,-.88,.055,h*.30,.055,A("#e2b030"),5.8,10,7)}
   for(let k=0;k<5;k++)Pt(32.28,F+k*.085,1.40,.62,.075,.52,k%2?A("#2f6fb0"):A("#a8322c"),R.cloth);wn(32.28,F,1.40,.32,.27,.45);
   for(const[c,rr,q]of[["#e83a3a",.40,1.36],["#e8c62a",.36,1.42]])for(let k=0;k<18;k++){const a=k/18*6.2832;hi(W1-.05-(q-1.36)*.5,F+1.95+Math.cos(a)*rr*.62,-.62+Math.sin(a)*rr*.62,-a,0,0,o=>o(0,0,0,.022,.022,rr*.24,A(c)))}
   Pt(XA+.02,F+1.35,1.18,.02,.55,.78,[.95,.95,.93]);for(let j=0;j<4;j++)for(let k=0;k<4;k++)Pt(XA+.034,F+1.40+j*.12,.92+k*.17,.006,.09,.13,(j+k)%3?[.80,.86,.92]:[.92,.82,.66])}
  le=null;
 };

 /* гадна тал: хана, дээвэр, мөргөлдөх хайрцгууд, барилгын бүртгэл */
 /* хаалганы тавцан, хана дагасан шат, хашлага, мөргөлдөх хайрцгууд. d: урагш +1, хойш -1; q: шат аль зүг буух */
 const stair=(s,e,o,B0,{x,zf,d,q,pl,dp,run,top,bot,n,conc,col})=>{const h=top-bot,x0=x+q*pl/2,zc=zf+d*dp/2,zo=zf+d*(dp-.04),C5=conc?{t:R.concrete,c:[.86,.85,.82]}:{c:col};
  if(conc){e.box(x,bot-.5,zc,pl,h+.5,dp,C5);for(let k=0;k<n;k++){const y1=top-(k+1)*h/(n+1);e.box(x0+q*run*(k+.5)/n,bot-.5,zc,run/n+.004,y1-bot+.5,dp,C5)}}
  else{e.box(x,top-.09,zc,pl,.09,dp,C5);for(let k=0;k<n;k++)e.box(x0+q*run*(k+.5)/n,top-(k+1)*h/(n+1)-.05,zc,run/n-.02,.05,dp-.08,{t:R.metal,c:[.62,.66,.66]});
   for(const z5 of[zf+d*.08,zo])e.push(x0+q*run/2,top-h/2-.06,z5,0,0,-q*Math.atan2(h,run)).box(0,-.10,0,$hy(run,h),.20,.05,C5).pop();for(const a of[x-q*(pl/2-.06),x0-q*.05])for(const z5 of[zf+d*.10,zo])e.box(a,bot-.5,z5,.09,h+.5,.09,C5)}
  Pn(e,x-q*pl/2,zo,top,x0,zo,top,col);Pn(e,x-q*(pl/2-.03),zf+d*.05,top,x-q*(pl/2-.03),zo,top,col);Pn(e,x0,zo,top,x0+q*run,zo,bot+h/(n+1),col);
  o(x,zo+d*.05,pl/2,.05,bot-1,top+1);o(x-q*(pl/2-.02),zc,.05,dp/2,bot-1,top+1);for(let k=0;k<6;k++)o(x0+q*run*(k+.5)/6,zo+d*.05,run/12,.05,bot-1,top-h*(k+.5)/6+.95);
  const X=x+q*run/2,L=(pl+run)/2;s.plat({x:B0.x+X,z:B0.z+zc,r:0,hx:L,hz:dp/2+.03,f:(p,w)=>{if(Math.abs(w)>dp/2+.03)return-1e9;const u=(p+X-x0)*q;return u<-pl-.02||u>run+.06?-1e9:B0.y+(u<0?top:top-Math.min(1,u/run)*h)}})};
 /* галын булан: тэгш суурин дээр, заалны цонхны доор */
 UP.fire5=s=>{const sc=Qi.find(k=>k.own),x=sc.x+27.72,q=sc.z+3.0,y=wt(x,q)+.10,f=new ft,RD=A("#b8241f"),R2=A("#8f1c18"),BK=[.03,.03,.034],WD=A("#b98a52"),IR=[.55,.57,.6];
  f.box(0,-1.2,0,2.95,1.2,1.30,{t:R.concrete,c:[.86,.85,.82]});
  for(const a of[-1.30,1.30]){f.box(a,0,.48,.075,2.06,.075,{c:RD});f.box(a,0,-.48,.075,1.86,.075,{c:RD});for(const h of[.10,.95,1.72])f.box(a,h,0,.045,.045,.96,{c:RD})}
  for(const h of[.08,.98,1.80])f.box(0,h,-.48,2.6,.05,.05,{c:RD});f.box(0,1.98,.48,2.6,.06,.06,{c:RD});f.box(0,.08,.48,2.6,.05,.05,{c:RD});
  for(let k=0;k<13;k++)f.box(-1.2+k*.2,.14,-.445,.192,1.66,.025,{t:R.plank,c:k%2?RD:R2.map(v=>v*1.25)});
  for(const a of[-1,1])for(let k=1;k<6;k++)f.box(a*1.30,.12,-.48+k*.16,.018,1.60,.018,{c:RD});
  f.push(0,2.03,0,-.205,0,0).box(0,-.01,0,3.05,.045,1.42,{t:R.metal,c:A("#a8302a")});for(let k=0;k<11;k++)f.box(-1.45+k*.29,.03,0,.05,.03,1.42,{c:A("#8f231e")});f.pop();
  /* гал унтраагуур гурав */
  for(const a of[-1.03,-.70,-.37]){f.cyl(a,.62,-.30,.088,.088,.50,16,{c:A("#d8201c")});f.cyl(a,1.12,-.30,.088,.034,.07,16,{c:A("#d8201c")});f.cyl(a,1.19,-.30,.026,.026,.06,10,{c:BK});f.box(a+.03,1.24,-.30,.13,.022,.03,{c:BK});f.box(a,.80,-.208,.11,.15,.006,{c:[.93,.92,.86]});f.cyl(a+.10,.70,-.28,.014,.014,.50,8,{c:BK});f.cyl(a+.10,.60,-.28,.030,.018,.11,10,{c:BK});f.box(a,.58,-.36,.16,.04,.14,{c:R2})}
  /* элстэй хайрцаг, хүрз, дэгээ, сүх, шовгор хувин */
  f.box(.86,.02,-.02,.78,.46,.62,{t:R.plank,c:A("#e2b23a")});f.push(.86,.50,-.33,-.16,0,0).box(0,0,.33,.84,.035,.70,{t:R.plank,c:RD}).pop();f.box(.86,.40,.305,.12,.05,.02,{c:BK});
  f.push(.16,.10,-.36,.05,0,.03).cyl(0,.30,0,.017,.017,1.20,8,{c:WD}).box(0,0,.005,.21,.31,.014,{c:RD}).box(0,1.48,0,.13,.03,.03,{c:WD}).pop();f.push(-.06,.10,-.36,.05,0,-.03).cyl(0,0,0,.015,.015,1.50,8,{c:RD}).box(0,1.48,0,.022,.13,.022,{c:IR}).push(.045,1.52,0,0,0,-.9).box(0,0,0,.02,.11,.02,{c:IR}).pop().pop();
  f.push(.62,1.36,-.40,0,0,1.45).cyl(0,-.28,0,.015,.015,.56,8,{c:WD}).box(.055,.20,0,.13,.10,.022,{c:RD}).box(.125,.185,0,.03,.13,.010,{c:IR}).pop();
  for(const a of[.78,1.06]){f.cyl(a,1.02,-.30,.010,.125,.30,14,{c:RD});f.cyl(a,1.315,-.30,.128,.128,.02,14,{c:R2,cap:!1});f.box(a,1.40,-.36,.02,.02,.12,{c:BK})}
  Gt(s,f,x,y,q);s.box(x,q,0,1.36,.52,y-1.2,y+2.05);s.box(x,q,0,1.47,.65,y-1.2,y);jn(s,"ГАЛЫН БУЛАН","#c2282a","#ffffff",1.75,.33,x,y+2.24,q+.735,0)};
 UP.hall5=(s,t)=>{
  const sc=Qi.find(k=>k.own),S=sc.y+sc.up,ox=sc.x,oz=sc.z,cx=(OX0+OX1)/2,cz=(OZ0+OZ1)/2,fy=S+F,c5=fy-t.y,e=new ft,P=uv,K=mc,top=HH+.6,hz=(OZ1-OZ0)/2,hx=(OX1-OX0)/2,u=x=>x-cx,GR=A("#2f7a5a"),
   w=s.addBld({x:ox+cx,z:oz+cz,r:0,hx:hx+.02,hz,y:fy-.03,h:5.4,door:[(SD[0]+SD[1])/2-cx,OZ1-cz],kind:"gym",id:"hall3",big:1,und:1,up:c5,sw:-9,ex:[hx+1.8,1.06]});
  t.b=w;s.marks.push(t);(s.unds||(s.unds=[])).push(w);UP.h5=w;
  const C=(x0,x1,z0,z1,a,b,k=0)=>s.box(ox+(x0+x1)/2,oz+(z0+z1)/2,0,(x1-x0)/2,(z1-z0)/2,fy+a,fy+b,k),o=(x,z0,a,b,y0,y1,k=0)=>s.box(ox+cx+x,oz+cz+z0,0,a,b,fy+y0,fy+y1,k),lo5=-.6;
  C(OX0,W0,OZ0,ST[0],lo5,top);C(OX0,W0,ST[1],OZ1,lo5,top);C(OX0,W0,ST[0],ST[1],dh,top);C(W1,OX1,OZ0,OZ1,lo5,top);
  C(OX0,ND[0],OZ0,ZN,lo5,top);C(ND[1],OX1,OZ0,ZN,lo5,top);C(ND[0],ND[1],OZ0,ZN,NH,top);
  C(OX0,SD[0],Z1,OZ1,lo5,top);C(SD[1],OX1,Z1,OZ1,lo5,top);C(SD[0],SD[1],Z1,OZ1,SILL+1.98,top);
  /* баганан хөл, доогуур нь багтах зай */
  j4(e,2*hx,2*hz,c5,P,o,.6,0);
  const wall=(rot,a,b,d,ya,yb)=>{e.push(0,0,0,0,rot,0);Ut(e,a,b,ya,yb,d,R.wall,P,3.2);e.pop()};
  wall(0,-hx,u(SD[0]),hz,0,top);wall(0,u(SD[1]),hx,hz,0,top);wall(0,u(SD[0]),u(SD[1]),hz,SILL+1.98,top);wall(0,u(SD[0]),u(SD[1]),hz,0,SILL);
  wall(Math.PI,-hx,-u(ND[1]),hz,0,top);wall(Math.PI,-u(ND[0]),hx,hz,0,top);wall(Math.PI,-u(ND[1]),-u(ND[0]),hz,NH,top);
  wall(Math.PI/2,-hz,hz,hx,0,top);wall(-Math.PI/2,-hz,-4.2-cz,hx,0,top);wall(-Math.PI/2,-4.2-cz,hz,hx,2.72,top);
  /* наран гэрэл хана нэвтлэхгүй: хана, таазны дотор битүү зузаан */
  const G5={c:[.5,.5,.5]},bx=(x0,x1,z0,z1,a,b)=>e.box(u((x0+x1)/2),a,(z0+z1)/2-cz,x1-x0,b-a,z1-z0,G5);
  bx(OX0+.02,OX1-.02,OZ0+.02,OZ1-.02,HH+.02,HH+.16);bx(W1+.05,OX1-.03,OZ0+.03,OZ1-.03,.05,HH);bx(OX0+.03,W0-.05,OZ0+.03,ST[0]-.05,.05,HH);bx(OX0+.03,W0-.05,ST[1]+.05,OZ1-.03,.05,HH);bx(OX0+.03,W0-.05,ST[0]-.05,ST[1]+.05,dh+.08,HH);
  bx(OX0+.03,ND[0]-.05,OZ0+.03,ZN-.05,.05,HH);bx(ND[1]+.05,OX1-.03,OZ0+.03,ZN-.05,.05,HH);bx(ND[0]-.05,ND[1]+.05,OZ0+.03,ZN-.05,NH+.08,HH);
  bx(OX0+.03,SD[0]-.05,Z1+.05,OZ1-.03,.05,HH);bx(SD[1]+.05,OX1-.03,Z1+.05,OZ1-.03,.05,HH);bx(SD[0]-.05,SD[1]+.05,Z1+.05,OZ1-.03,SILL+2.06,HH);
  Ot(e,u(26.5),u(28.1),1.02,2.45,hz,{n:2,gr:1,g:[.75,.95,.95],sur:K});
  /* урд хар хаалга: хүрээ, саравч, төмөр шат */
  const mx=(SD[0]+SD[1])/2,nx=(ND[0]+ND[1])/2,BL={c:[.07,.07,.075]};
  for(const x of[SD[0]-.06,SD[1]+.06])e.box(u(x),SILL-.02,hz+.03,.12,2.08,.12,BL);e.box(u(mx),SILL+1.98,hz+.03,1.24,.12,.12,BL);e.box(u(mx),SILL+2.26,hz+.62,2.0,.09,1.25,{c:K});for(const k of[-.85,.85])e.push(u(mx)+k,SILL+2.05,hz+.35,.75,0,0).box(0,0,0,.05,.05,.85,{c:K}).pop();
  stair(s,e,o,{x:ox+cx,y:fy,z:oz+cz},{x:u(mx),zf:hz,d:1,q:1,pl:1.7,dp:1.25,run:3.3,top:SILL,bot:-c5,n:12,col:A("#4c4644")});
  /* хойд хаалга: хүрээ, саравч, ногоон төмөр шат */
  for(const x of[ND[0]-.07,ND[1]+.07])e.box(u(x),0,-hz-.03,.14,NH+.12,.10,{c:K});e.box(u(nx),NH,-hz-.03,ND[1]-ND[0]+.26,.14,.10,{c:K});e.box(u(nx),NH+.32,-hz-.60,2.1,.09,1.2,{c:K});
  stair(s,e,o,{x:ox+cx,y:fy,z:oz+cz},{x:u(nx),zf:-hz,d:-1,q:1,pl:1.8,dp:1.25,run:3.05,top:0,bot:-c5,n:10,col:GR});
  e.box(u(31),-c5+.3,-hz-.03,1.6,1.05,.05,{c:A("#8a8a90")});
  for(const[rot,n,z0]of[[Math.PI/2,6,1],[-Math.PI/2,3,0]]){e.push(0,0,0,0,rot,0);for(let k=0;k<n;k++){const q=z0?-(-24.15+k*3.9-cz):(-22.55+k*3.9-cz),a=z0?1.6:3.1,b=z0?4.4:4.6;Ot(e,q-.75,q+.75,a,b,hx,{n:2,h:.5,g:[.7,.78,.8],sur:K});if(z0)dv(e,q-.72,q+.72,a,b,hx+.16,[.32,.33,.35],6)}if(z0){const q=-(.5-cz);Ot(e,q-.65,q+.65,1.0,2.4,hx,{n:2,h:.42,g:[.7,.78,.8],sur:K});dv(e,q-.62,q+.62,1.0,2.4,hx+.16,[.32,.33,.35],5)}e.pop()}
  qa(e,2*hx,2*hz,top-.28,.32,P,K);for(let k=1;k<5;k++)e.box(0,top-.10,-hz+2*hz*k/5,2*hx-.3,.05,.12,{c:[.45,.45,.46]});
  /* сургуулийн зүүн үзүүр: газар налсан тул баганын доод хэсэг, шатны хайрцгийн гадна хана */
  {const CO={t:R.concrete,c:[.8,.79,.76]},d=-4.9-F;for(const q of[2.56,7.68])e.box(u(22.18),d,q-cz,.47,4.2,.47,CO);const L5=(x0,x1,z0,z1)=>e.box(u((x0+x1)/2),d,(z0+z1)/2-cz,x1-x0,4.4,z1-z0,{t:R.concrete,c:[.42,.42,.41]});L5(17.1,22.46,1.80,1.90);L5(17.1,22.46,-7.98,-7.88);L5(22.40,22.48,-7.98,-.04);L5(22.40,22.48,1.06,1.90);e.box(u(22.44),d,.51-cz,.08,4.9+_t-.02,1.1,{t:R.concrete,c:[.42,.42,.41]})}
  Gt(s,e,ox+cx,fy,oz+cz,0);
  /* тоглоомын модулиудад: талбайн төв, шал, хэмжээ. ring: төвөөс цагираг хүртэл, өндөр, радиус */
  UP.court={x:ox+(W0+W1)/2,z:oz+(ZN+ZH)/2,y:fy,hu:(W1-W0)/2,hw:(ZH-ZN)/2,H:HH-.52,bf:BF,ring:[BF-.375,3.05,.2286],kx:4.7,kz:11.1};
  jn(s,["СПОРТ ЗААЛ"],"#1c2a24","#ffd23a",2.3,.8,ox+(W0+W1)/2+3.1,fy+3.9,oz+ZN+.095,0);
  for(const[x,z0,k,i]of[[24.1,-3.2,"school","A"],[33.4,-25.6,"medic","B"],[34.0,1.28,"house","C"]])s.loot(ox+x,fy,oz+z0,i==="C"?1.57:0,k,"hall3"+i,1);
  s.plat({x:ox+mx,z:oz+1.62,r:0,hx:.56,hz:.55,hi:1,f:(p,q)=>Math.abs(p)>.55||q<-.52||q>.44?-1e9:fy+SILL*It((q+.52)/.42,0,1)});
  const sch=s.sch;s.sch=p=>{const x=p.x-ox,q=p.z-oz,h=p.y-fy;return x>XA&&x<OX1&&q>ZH&&q<OZ1&&h>-.6&&h<3?"Тамирын багшийн өрөө":x>OX0&&x<OX1&&q>OZ0&&q<OZ1&&h>-.6&&h<7?"Зүүн спорт заал":sch?sch(p):void 0};
  /* хаалганы хавтас: ойртоход өөрөө онгойно */
  const leaf=(x,z,yb,wd,ht,kind,shut,open)=>leafs.push(()=>{const f=new ft;if(kind==="wood"){gm((a,b,c,d,h,l,col,tx)=>f.box(a,b,c,d,h,l,{c:col,t:tx,a:5.58}),wd,ht,"wood",0);for(const k of[-1,1])f.box(wd-.09,.98,k*.045,.035,.17,.05,{c:[.05,.05,.055],a:5.5}),f.box(wd-.14,1.07,k*.07,.12,.022,.022,{c:[.05,.05,.055],a:5.5})}
   else{const oc=kind==="och",c0=oc?A("#c08f22"):[.030,.030,.034],c1=oc?A("#d8a428"):[.050,.050,.056];f.box(wd/2,0,0,wd,ht,.055,{c:c0,a:oc?5.5:0});for(const k of[-1,1]){for(const[a,b]of[[.12,.72],[1.02,ht-1.17]])f.box(wd/2,a,k*.03,wd-.22,b,.012,{c:c1,a:oc?5.5:0});f.box(wd-.10,.95,k*.06,.03,.22,.05,{c:[.62,.62,.64]})}}
   const m=new B.Mesh(f.build(),s.em);m.position.set(ox+x,yb,oz+z);m.rotation.y=shut;m.castShadow=kind!=="wood";m.receiveShadow=!0;In.add(m);return{m,shut,open,k:0,x:ox+x+Math.cos(shut)*wd/2,z:oz+z-Math.sin(shut)*wd/2,y:yb}});
  leaf(LD[0]+.01,ZH+.03,fy,LD[1]-LD[0]-.02,dh-.02,"wood",0,1.75);leaf(XA-.03,ED[1]-.01,fy,ED[1]-ED[0]-.02,dh-.02,"wood",Math.PI/2,-.15);leaf(SD[1]-.01,OZ1-.03,fy+SILL+.01,SD[1]-SD[0]-.02,1.95,"iron",Math.PI,Math.PI+1.5);leaf(ND[0]+.02,ZN-.03,fy+.01,ND[1]-ND[0]-.04,NH-.03,"och",0,-1.65);
 };
 const near=(d,x,q,h)=>Math.abs(h-d.y)<1.6&&(x-d.x)*(x-d.x)+(q-d.z)*(q-d.z)<2.4;
 /* дэлхийн хөдөлгөөнгүй биетүүд нэгтгэгдсэний дараа хавтсыг нэмнэ */
 const w0=UP.warm;UP.warm=()=>{for(let i=0;i<leafs.length;i++)if(typeof leafs[i]==="function")leafs[i]=leafs[i]();w0()};
 const t0=UP.tick;UP.tick=s=>{t0(s);if(!leafs.length||!leafs[0].m||$hy(z.x-leafs[0].x,z.z-leafs[0].z)>60)return;
  for(const d of leafs){let o=!z.car&&near(d,z.x,z.z,z.y);if(!o)for(const c of M.crew&&M.crew.l||[])if(!c.in&&near(d,c.x,c.z,c.y)){o=!0;break}if(!o&&M.net&&M.net.on)for(const c of M.net.P.values())if(!c.car&&near(d,c.x,c.z,c.y)){o=!0;break}if(!o)for(const c of M.zom.l)if(!c.die&&near(d,c.x,c.z,c.y)){o=!0;break}
   if(o&&!d.o){d.o=1;Et.door(0,.4*M.vol(d.x,d.z))}else if(!o&&d.o&&d.k<.02)d.o=0;const k=ce(d.k,o?1:0,o?7:3.2,s);if(Math.abs(k-d.k)>1e-4){d.k=k<.004?0:k;d.m.rotation.y=tt(d.shut,d.open,d.k)}}};
 UP.leafs=leafs;
 /* хуучин хадгалалт: хаагдсан хонгил, хуучин өндөр шалан дээр байсан тоглогчийг шинэ газарт нь тавина */
 const pre=UP.pre;UP.pre=()=>{pre();const S=M.world&&M.world.sy;if(S===void 0||M.state!=="play"||z.car)return;const x=z.x+2.4,q=z.z+36,h=z.y-S;
  if(Math.abs(h+2.73)<.12&&(x>9.2&&x<20.2&&q>-7.9&&q<-4.4||x>20.2&&x<22.3&&q>-7.9&&q<-.1)){z.x=-2.4+21.6;z.z=-36+.8;z.y=S+F}else if(x>OX0+.1&&x<OX1&&q>OZ0&&q<OZ1-.1&&h>F+2.4&&h<1.2)z.y=S+F};
}
