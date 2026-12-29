/* ===== Спорт заал. Шатаар буугаад шар хонгил, хаалттай хаалга нь шууд заал, хар хаалга нь урд гадаа.
   Координат: сургуулийн төвөөс (дэлхийн x+2.4, z+36), өндөр нь сургуулийн шалнаас. ===== */
{
 const y=_t,F=y+.02,H=2.95,HH=5.9,Z0=-1.15,ZH=-1.45,Z1=1.72,X0=22.62,X1=31.6,XA=31.9,W0=22.78,W1=34.42,ZN=-26.92,OX0=22.5,OX1=34.7,OZ0=-27.2,OZ1=2,
  ST=[.06,.96],LD=[27,27.95],ED=[-.28,.62],SD=[29.85,30.85],SILL=.63,dh=2.05,leafs=[];
 const YEL=A("#f2c21c"),PIPE=[.93,.92,.88],PARQ=[1,1,1];

 UP.low5=(s,t)=>{
  NC.yl5=[[0,.09,15,[.9,.9,.88],9],[.09,2.06,R.wall,YEL,1.5],[2.06,9,R.wall,es,1.5]];
  NC.gy5=[[0,.1,R.plank,[1.5,.8,.45],1.6],[.1,1.4,R.wall,A("#8fb3c8"),1.6],[1.4,9,R.wall,[.98,.98,.94],1.9]];
  const e={f:"pvc",b:.10,l:[[21.6,-.55,.9,1.25]]},n={f:"yl5",b:.12,l:[[24.9,y+H-.12,.3,1.5],[28.6,y+H-.12,.3,1.5]]},g={f:"gy5",b:.22,l:[]};
  for(const x of[25.6,31.6])for(let k=0;k<4;k++)g.l.push([x,y+HH-.7,-23.6+k*6.3,3.1]);g.l.push([33.2,y+3.4,.3,1.2]);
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
  /* гадагш гарах гурван гишгүүр */
  const c=(SD[0]+SD[1])/2,w=SD[1]-SD[0];Pt(c,y,1.31,w+.06,SILL/3,.28,[.78,.70,.62],R.lam);Pt(c,y,1.585,w+.06,SILL*2/3,.27,[.80,.72,.64],R.lam);Pt(c,y,(Z1+OZ1)/2,w,SILL,OZ1-Z1,[.82,.74,.66],R.lam);
  /* хоолой, унтраалга, хивс */
  Pt((X0+26.85)/2,y+.05,Z0+.07,26.85-X0-.1,.075,.075,PIPE);Pt(26.82,y+.05,Z0+.1,.075,.075,.14,PIPE);Pt((X0+SD[0])/2+.1,y+.05,Z1-.07,SD[0]-X0-.4,.075,.075,PIPE);Pt((X0+26.9)/2,y+2.05,Z0+.05,26.9-X0,.065,.065,PIPE);Pt(24.6,y+H-.07,Z0+.03,3.8,.03,.03,PIPE);
  Pt(X1-.02,y+1.72,-.72,.03,.11,.32,[.92,.90,.86]);for(const k of[-.09,0,.09])Pt(X1-.04,y+1.745,-.72+k,.02,.06,.05,[.35,.33,.31]);
  hi(27.75,F+.004,Z0+.52,0,.06,0,o=>{o(0,0,0,1.05,.014,.62,[.05,.045,.04]);o(0,.012,0,.90,.006,.48,[.085,.075,.065])});
  /* заал: шал, хана, тааз */
  un(g,"x",W0,ZN,ZH,y,0,HH,1);un(g,"x",W1,ZN,Z1,y,0,HH,-1);un(g,"z",ZN,W0,W1,y,0,HH,1);
  un(g,"z",ZH,W0,LD[0],y,0,HH,-1);un(g,"z",ZH,LD[1],XA,y,0,HH,-1);un(g,"z",ZH,LD[0],LD[1],y,dh,HH,-1);
  un(g,"x",XA,ZH,ED[0],y,0,HH,1);un(g,"x",XA,ED[1],Z1,y,0,HH,1);un(g,"x",XA,ED[0],ED[1],y,dh,HH,1);un(g,"z",Z1,XA,W1,y,0,HH,-1);
  Ue((X0+XA)/2,(Z0+ZH)/2,(XA-X0)/2,.16,y+H,y+HH);le=g;
  Li(W0,W1,ZN,ZH,F,R.parq,PARQ,3.9,1);Li(XA,W1,ZH,Z1,F,R.parq,PARQ,3.2,1);ho(W0,W1,ZN,ZH,y+HH-.02);ho(XA,W1,ZH,Z1,y+HH-.02);
  for(let k=1;k<7;k++)Pt((W0+W1)/2,y+HH-.5,tt(ZN,ZH,k/7),W1-W0,.48,.25,[.9,.9,.88]);
  for(const l of g.l)if(l[1]>y+4)for(const k of[-.17,.17])Tr(l[0],y+HH-.1,l[2]+k,1);Tr(33.2,y+HH-.1,.2,0);
  /* хаалганы хүрээ, заалны талаас */
  for(const x of[LD[0]-.05,LD[1]+.05])Pt(x,y,ZH-.02,.10,dh+.05,.05,bl);Pt((LD[0]+LD[1])/2,y+dh,ZH-.02,LD[1]-LD[0]+.2,.10,.05,bl);
  for(const q of[ED[0]-.05,ED[1]+.05])Pt(XA+.02,y,q,.05,dh+.05,.10,bl);Pt(XA+.02,y+dh,(ED[0]+ED[1])/2,.05,.10,ED[1]-ED[0]+.2,bl);
  /* талбайн шугам */
  const CX=(W0+W1)/2,CZ=(ZN+ZH)/2,wt5=[1.02,1.02,1],yl=A("#e8c62a"),ln5=(a,b,p,q,col=wt5)=>{const l=$hy(p-a,q-b);hi(CX+(a+p)/2,F+.006,CZ+(b+q)/2,0,Math.atan2(p-a,q-b),0,o=>o(0,0,0,.07,.006,l+.06,col))},kx=4.7,kz=11.1;
  ln5(-kx,-kz,kx,-kz);ln5(-kx,kz,kx,kz);ln5(-kx,-kz,-kx,kz);ln5(kx,-kz,kx,kz);ln5(-kx,0,kx,0);
  for(let k=0;k<20;k++){const a=k/20*6.2832,b=(k+1)/20*6.2832;ln5(Math.sin(a)*1.7,Math.cos(a)*1.7,Math.sin(b)*1.7,Math.cos(b)*1.7)}
  for(const d of[-1,1]){ln5(-1.7,d*kz,-1.7,d*(kz-4.6));ln5(1.7,d*kz,1.7,d*(kz-4.6));ln5(-1.7,d*(kz-4.6),1.7,d*(kz-4.6));for(let k=0;k<14;k++){const a=k/14*Math.PI,b=(k+1)/14*Math.PI;ln5(Math.cos(a)*4.3,d*(kz-Math.sin(a)*5.4),Math.cos(b)*4.3,d*(kz-Math.sin(b)*5.4),yl)}}
  /* шведийн хана, урт сандал, бөмбөг */
  for(const q of[-22.5,-18.6,-14.7,-10.8]){for(let k=0;k<12;k++)Pt(W0+.13,y+.25+k*.2,q,.045,.045,2.4,A("#c89a5a"));for(const k of[-1.2,0,1.2])Pt(W0+.08,y,q+k,.10,2.6,.06,A("#a87a42"));Ue(W0+.08,q,.09,1.25,y-.3,y+2.6,3)}
  for(const q of[-20.6,-14.2,-7.8]){Pt(W1-.34,y+.42,q,.34,.06,3.2,A("#c89a5a"));for(const k of[-1.3,1.3])Pt(W1-.34,y,q+k,.28,.42,.06,A("#8a6236"));Ue(W1-.34,q,.18,1.6,y-.3,y+.48,3)}
  for(const[a,b,k]of[[-2.6,-6.4,"#d8702a"],[1.4,3.1,"#d8702a"],[3.4,-9.8,"#e8e4da"],[-4.4,10.9,"#d8702a"]])Qt.ball(CX+a,F+.125,CZ+b,.125,.125,.125,A(k),5+dc(CX+a,F,CZ+b),12,8);
  for(let k=0;k<6;k++)_o("x",W1,-1,-24.9+k*3.9,-23.4+k*3.9,y+1.6,y+4.4,{n:2,h:.5});for(let k=0;k<3;k++)_o("x",W0,1,-25.3+k*3.9+2,-23.8+k*3.9+2,y+3.1,y+4.6,{n:2});
  Pt(CX,y+3.4,ZN+.05,2.4,1,.06,A("#1c2a24"));le=null;
 };

 /* гадна тал: хана, дээвэр, мөргөлдөх хайрцгууд, барилгын бүртгэл */
 UP.hall5=(s,t)=>{
  const sc=Qi.find(k=>k.own),S=sc.y+sc.up,ox=sc.x,oz=sc.z,cx=(OX0+OX1)/2,cz=(OZ0+OZ1)/2,fy=S+F,gu=t.y-fy,e=new ft,P=uv,K=mc,top=HH+.6,
   w=s.addBld({x:ox+cx,z:oz+cz,r:0,hx:(OX1-OX0)/2+.02,hz:(OZ1-OZ0)/2,y:fy-.03,h:5.4,door:[(SD[0]+SD[1])/2-cx,OZ1-cz],kind:"gym",id:"hall3",big:1});
  t.b=w;s.marks.push(t);
  const C=(x0,x1,z0,z1,a,b,k=0)=>s.box(ox+(x0+x1)/2,oz+(z0+z1)/2,0,(x1-x0)/2,(z1-z0)/2,fy+a,fy+b,k),lo5=-1.2;
  C(OX0,W0,OZ0,ST[0],lo5,top);C(OX0,W0,ST[1],OZ1,lo5,top);C(OX0,W0,ST[0],ST[1],dh,top);C(W1,OX1,OZ0,OZ1,lo5,top);C(OX0,OX1,OZ0,ZN,lo5,top);
  C(OX0,SD[0],Z1,OZ1,lo5,top);C(SD[1],OX1,Z1,OZ1,lo5,top);C(SD[0],SD[1],Z1,OZ1,SILL+1.98,top);
  const g0=gu-.5,wall=(rot,a,b,d,ya,yb)=>{e.push(0,0,0,0,rot,0);Ut(e,a,b,ya,yb,d,R.wall,P,3.2);e.pop()},hz=(OZ1-OZ0)/2,hx=(OX1-OX0)/2,u=x=>x-cx;
  wall(0,-hx,u(SD[0]),hz,g0,top);wall(0,u(SD[1]),hx,hz,g0,top);wall(0,u(SD[0]),u(SD[1]),hz,SILL+1.98,top);wall(0,u(SD[0]),u(SD[1]),hz,g0,SILL);
  wall(Math.PI,-hx,hx,hz,g0,top);wall(Math.PI/2,-hz,hz,hx,g0,top);wall(-Math.PI/2,-hz,-4.2-cz,hx,g0,top);wall(-Math.PI/2,-4.2-cz,hz,hx,2.72,top);
  Ot(e,u(26.5),u(28.1),1.02,2.45,hz,{n:2,gr:1,g:[.75,.95,.95],sur:K});
  /* хар төмөр хаалганы хүрээ, саравч, гишгүүр */
  for(const x of[SD[0]-.06,SD[1]+.06])e.box(u(x),SILL-.02,hz+.03,.12,2.08,.12,{c:[.07,.07,.075]});e.box(u((SD[0]+SD[1])/2),SILL+1.98,hz+.03,1.24,.12,.12,{c:[.07,.07,.075]});
  e.box(u((SD[0]+SD[1])/2),SILL+2.22,hz+.55,1.9,.09,1.1,{c:K});e.box(u((SD[0]+SD[1])/2),gu-.35,hz+.62,1.9,SILL-gu+.36,1.2,{t:R.concrete,c:[.8,.8,.78]});
  for(const[rot,n,z0]of[[Math.PI/2,6,1],[-Math.PI/2,3,0]]){e.push(0,0,0,0,rot,0);for(let k=0;k<n;k++){const q=z0?-(-24.15+k*3.9-cz):(-22.55+k*3.9-cz),a=z0?1.6:3.1,b=z0?4.4:4.6;Ot(e,q-.75,q+.75,a,b,hx,{n:2,h:.5,g:[.7,.78,.8],sur:K});if(z0)dv(e,q-.72,q+.72,a,b,hx+.16,[.32,.33,.35],6)}e.pop()}
  qa(e,OX1-OX0,OZ1-OZ0,top-.28,.32,P,K);for(let k=1;k<5;k++)e.box(0,top-.10,-hz+2*hz*k/5,2*hx-.3,.05,.12,{c:[.45,.45,.46]});
  const m=Gt(s,e,ox+cx,fy-F+F,oz+cz,0);UP.h5=m;
  for(const d of[-1,1])hl(s,ox+(W0+W1)/2,oz+(ZN+ZH)/2+d*10.75,d>0?0:Math.PI,fy);
  {const q=jn(s,["СПОРТ ЗААЛ"],"#1c2a24","#ffd23a",2.3,.8,ox+(W0+W1)/2,fy+3.9,oz+ZN+.095,0)}
  for(const[x,z0,k,i]of[[24.1,-3.2,"school","A"],[33.4,-25.6,"medic","B"],[33.3,.9,"house","C"]])s.loot(ox+x,fy,oz+z0,0,k,"hall3"+i,1);
  const mx=(SD[0]+SD[1])/2;s.plat({x:ox+mx,z:oz+1.62,r:0,hx:.55,hz:.55,hi:1,f:(p,q)=>Math.abs(p)>.54||q<-.46||q>.40?-1e9:fy+SILL*It((q+.46)/.55,0,1)});
  s.plat({x:ox+mx,z:oz+OZ1+.62,r:0,hx:.95,hz:.6,y0:fy+SILL,y1:fy+SILL});
  /* хаалганы хавтас: ойртоход өөрөө онгойно */
  const leaf=(x,z,yb,wd,ht,kind,shut,open)=>leafs.push(()=>{const f=new ft;if(kind==="wood"){gm((a,b,c,d,h,l,col,tx)=>f.box(a,b,c,d,h,l,{c:col,t:tx,a:5.58}),wd,ht,"wood",0);for(const k of[-1,1])f.box(wd-.09,.98,k*.045,.035,.17,.05,{c:[.05,.05,.055],a:5.5}),f.box(wd-.14,1.07,k*.07,.12,.022,.022,{c:[.05,.05,.055],a:5.5})}
   else{f.box(wd/2,0,0,wd,ht,.055,{c:[.030,.030,.034],a:0});for(const k of[-1,1]){for(const[a,b]of[[.12,.72],[1.02,.78]])f.box(wd/2,a,k*.03,wd-.22,b,.012,{c:[.050,.050,.056]});f.box(wd-.10,.95,k*.06,.03,.22,.05,{c:[.62,.62,.64]})}}
   const m=new B.Mesh(f.build(),s.em);m.position.set(ox+x,yb,oz+z);m.rotation.y=shut;m.castShadow=kind!=="wood";m.receiveShadow=!0;In.add(m);return{m,shut,open,k:0,x:ox+x+Math.cos(shut)*wd/2,z:oz+z-Math.sin(shut)*wd/2,y:yb}});
  leaf(LD[0]+.01,ZH+.03,fy,LD[1]-LD[0]-.02,dh-.02,"wood",0,1.75);leaf(XA-.03,ED[1]-.01,fy,ED[1]-ED[0]-.02,dh-.02,"wood",Math.PI/2,-.15);leaf(SD[1]-.01,OZ1-.03,fy+SILL+.01,SD[1]-SD[0]-.02,1.95,"iron",Math.PI,Math.PI+1.85);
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
  if(h<-1&&x>9&&x<22.4&&q>-8&&q<-.02&&h>-3.4){z.x=-2.4+21.6;z.z=-36+.8;z.y=S+F}else if(x>OX0+.1&&x<OX1&&q>OZ0&&q<OZ1-.1&&h>F+2.4&&h<1.2)z.y=S+F};
}
