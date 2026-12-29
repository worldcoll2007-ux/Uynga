/* ===== Нэмсэн газрууд: цэнхэр модон жорлон, найзуудын дурсгал, спорт заалын хаалга ===== */
{
 const built={};
 const mesh=(f,x,y,q,r)=>{const m=new B.Mesh(f.build(),M.world.em);m.position.set(x,y,q);m.rotation.y=r;m.castShadow=m.receiveShadow=!0;In.add(m);return m};
 const toilet=()=>{const W=M.world,x=-84,q=-16,r=Math.PI/2,y=wt(x,q)+.10,f=new ft,C=A("#2f86cf").map((v,i)=>v*[1.3,1.9,2.6][i]),C2=A("#2470b2").map((v,i)=>v*[1.3,1.9,2.6][i]),IN=A("#b98f5e"),w=2.7,d=1.7,h=2.25,c=Math.cos(r),s=Math.sin(r),at=(a,b)=>[x+a*c+b*s,q-a*s+b*c],col=(a,b,ha,hb,y0,y1)=>{const p=at(a,b);W.box(p[0],p[1],r,ha,hb,y+y0,y+y1)};
  f.box(0,-1,0,w+.2,1,d+.2,{t:R.concrete});f.box(0,0,0,w-.05,.05,d-.05,{t:R.plank,c:IN});
  const wall=(cx,cz,len,ax,H,dir)=>{const n=Math.round(len/.15);for(let i=0;i<n;i++){const k=-len/2+(i+.5)*len/n,e=i%2;ax?f.box(cx,.05,cz+k,.045+e*.008,H(cz+k),len/n-.006,{t:R.plank,c:e?C:C2.map((v,j)=>(v+C[j])/2)}):f.box(cx+k,.05,cz,len/n-.006,H(cz),.045+e*.008,{t:R.plank,c:e?C:C2.map((v,j)=>(v+C[j])/2)})}};
  const H=b=>h+(b/d)*.34;wall(0,-d/2,w,0,H);wall(-w/2,0,d,1,H);wall(w/2,0,d,1,H);wall(0,0,d,1,H);
  for(const a of[-1,1]){const cx=a*w/4;/* хаалганы хоёр тал, дээд тал */for(const k of[-1,1])f.box(cx+k*.52,.05,d/2,.27,H(d/2),.05,{t:R.plank,c:C});f.box(cx,2.02,d/2,.80,H(d/2)-1.97,.05,{t:R.plank,c:C});for(const k of[-1,1])f.box(cx+k*.41,.05,d/2+.02,.06,2.0,.09,{c:[.93,.94,.95]});f.box(cx,2.02,d/2+.02,.88,.07,.09,{c:[.93,.94,.95]});
   /* онгорхой хаалга */f.push(cx-.38,.07,d/2+.03,0,a<0?-1.25:-.75,0);for(let i=0;i<5;i++)f.box(.075+i*.15,0,0,.144,1.92,.035,{t:R.plank,c:i%2?C2:C});for(const v of[.25,1.55])f.box(.38,v,-.03,.72,.10,.03,{t:R.plank,c:C2});f.box(.68,.95,.035,.03,.14,.04,{c:[.75,.77,.8]});f.pop();
   /* дотор: суултуур, нүх */f.box(cx,.05,-d/2+.36,w/2-.1,.42,.62,{t:R.plank,c:IN});f.box(cx,.475,-d/2+.36,.26,.008,.32,{c:[.015,.012,.01]});f.box(cx+.45,.6,-d/2+.1,.12,.12,.12,{c:[.92,.92,.9]});
   col(cx-.52,d/2,.14,.04,-1,2.2);col(cx+.52,d/2,.14,.04,-1,2.2);col(cx,-d/2+.36,w/4-.05,.31,-1,.45);
   const p=at(cx,d/2+.085);jn(W,[a<0?"ЭМ":"ЭР"],"#ffffff","#1d5c96",.34,.17,p[0],y+2.17,p[1],r)}
  col(0,-d/2,w/2,.04,-1,2.3);col(-w/2,0,.04,d/2,-1,2.3);col(w/2,0,.04,d/2,-1,2.3);col(0,0,.04,d/2,-1,2.3);
  const an=Math.atan2(.34,d);f.push(0,.05+h+.02,0,-an,0,0).box(0,0,.05,w+.45,.05,d+.62,{t:R.metal,c:A("#7f8d97")}).pop();for(const a of[-.62,.62])f.cyl(a*1.1,h-.1,-d/2-.09,.05,.05,.9,8,{c:[.7,.72,.74]});f.box(0,-.05,d/2+.45,w,.12,.75,{t:R.plank,c:IN});
  mesh(f,x,y,q,r)};
 /* Засаг даргын байрны доорх хана: долоон найзын нэр, хана бүрд нэг */
 const names=()=>{const W=M.world,b=Qi.find(k=>k.k==="gov"&&k.und!==0&&/тамгын/.test(k.n)),w=b&&b.b;if(!w)return;const N=["ЦОГТОО","СУМЪЯА","БОРОО","ЭНЭЭ","ДАМИДА","ТЭМКА","УНДРАХ"];N[1]="СУМЯА";const L=w.hx*2,D=w.hz*2,n=Math.round(L/4.4),f=new ft,by=w.y,col=["#1f5fa8","#a8322c","#2c7a46","#7a3f9a","#b8651c","#1f7f86","#8a2f5c"],zb=-(D/2-.32);
  const m=document.createElement("canvas");for(let i=0;i<7&&i<n;i++){const x0=tt(-L/2+.32,L/2-.32,i/n)+.25,x1=tt(-L/2+.32,L/2-.32,(i+1)/n)-.25,cx=(x0+x1)/2,g=ie.w(w,cx,zb),y0=wt(g[0],g[1])-.2,top=by-.62,h=top-y0;f.box(cx,y0-by,zb,x1-x0,h,.16,{t:R.concrete,c:[1.02,1.0,.96]});f.box(cx,top-.05-by,zb,x1-x0+.02,.05,.22,{c:[.72,.71,.68]});
   W.box(g[0],g[1],w.r,(x1-x0)/2,.09,y0-1,top);const p=ie.w(w,cx,zb+.095),tw=Math.min(2.5,x1-x0-.5);const q=jn(W,[N[i]],null,col[i],tw,tw*.30,p[0],top-.42-tw*.02,p[1],w.r,{wt:900});q&&q.material&&(q.castShadow=!1)}
  const o=mesh(f,w.x,by,w.z,w.r);o.castShadow=!1};
 const T0={};const gym=()=>{const W=M.world,S=W.sy,f=new ft,X=20.35,Z=-36.5;f.box(X+.03,S+.03,Z,.05,2.05,.92,{t:R.wall,c:A("#a5692a")});for(let i=0;i<5;i++)for(const k of[-1,1])f.box(X+.062,S+.14+i*.38,Z+k*.0,.012,.29,.68,{t:R.wall,c:A("#c98a3f")});for(const k of[-1,1])f.box(X+.03,S+.03,Z+k*.51,.07,2.12,.09,{t:R.wall,c:A("#8a5620")});f.box(X+.03,S+2.10,Z,.07,.09,1.11,{t:R.wall,c:A("#8a5620")});f.box(X+.085,S+1.0,Z+.36,.03,.13,.03,{c:_n});mesh(f,0,0,0,0);jn(W,["1-р СУРГУУЛЬ"],"#2f6ea8","#ffffff",.95,.2,X+.07,S+2.32,Z,Math.PI/2)};
 const w0=UP.warm;UP.warm=()=>{for(const[k,f]of[["toilet",toilet],["names",names],["gym",gym]])if(!built[k])try{built[k]=1;f()}catch(e){console.error("places",k,e)}w0()};
 /* хонгилын хаалга ↔ спорт заалын үүдний өрөө */
 const fd=document.createElement("div");fd.style.cssText="position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2;transition:opacity .16s";document.body.append(fd);let lock=0,go=null;
 const hop=(x,q,y,yaw)=>{lock=1;fd.style.opacity=1;Et.door(0,.4);go={t:.17,x,q,y,yaw}};
 const t0=UP.tick;UP.tick=s=>{t0(s);if(go){z.vx=z.vz=0;if((go.t-=s)<=0){const dx=go.x-z.x,dz=go.q-z.z,dy=go.y-z.y;for(const c of M.crew&&M.crew.on?M.crew.l:[])if($hy(c.x-z.x,c.z-z.z)<9&&!c.in&&!c.dn){c.x=go.x+(oe()-.5)*.8;c.z=go.q+(oe()-.5)*.8;c.y=go.y}z.x=go.x;z.z=go.q;z.y=go.y;z.yaw=go.yaw;M.yaw=go.yaw;M.world.update(z.x,z.z,10,1);go=null;setTimeout(()=>fd.style.opacity=0,60)}return}
  const S=M.world&&M.world.sy;if(S===void 0||z.car||z.dead||M.state!=="play")return;const X=z.x+2.4,Q=z.z+36,y=z.y-S,a=Math.abs(X-10.5)<.62&&Q<-7.05&&Q>-8&&y<-2&&y>-3.2,b=z.x<20.98&&z.x>20&&Math.abs(z.z+36.5)<.62&&Math.abs(y)<.6;
  if(!a&&!b){lock=0;return}if(lock)return;a?hop(21.5,-36.5,S+.03,Math.PI/2):hop(-2.4+10.5,-36-6.35,S-2.73,0)};
}
