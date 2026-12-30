/* ===== Машинтай тоглоомуудын хэрэгсэл.
   Тоглогч бүрт тухайн тоглоомд зориулж машин гаргаж, дуусахад нь алга болгоно.
   Ботын машиныг эзэн нь жинхэнэ хөдөлгөөний тооцоогоор жолоодож, бусад нь зөөлөн дагаж харна. ===== */
{
 const G=UP.gm,N=()=>M.net,LK=["sum","sar","gan","und","me"],BN=["Болд","Ганаа","Тулга","Эрдэнэ","Сүхээ","Отгоо","Мөнхөө","Баяраа"];
 const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1e3)/1e3,W=UP.gw={v:null,bots:[],X4:["sp1","sp2","sp3","sp4"],from:null,lock:0};

 W.set=(v,x,q,yaw)=>{v.x=x;v.z=q;v.yaw=yaw;v.vx=v.vz=v.vy=v.wr=v.si=v.st=v.tp=v.bp=v.skid=v.sl=v.ap=v.ar=v.apv=v.arv=0;v.df=0;v.awake=0;const t=v.settle();v.y=v.gy=t.y;v.pitch=t.p;v.roll=t.r;v.place()};
 W.make=(k,x,q,yaw,o={})=>{const v=UP.carNew(k,o.c|0,o.t|0);v.gs=1;if(o.o4&&v.V.x4)v.o4=o.o4;if(o.V)v.V=o.V;W.set(v,x,q,yaw);return v};
 /* өөрөө машинд сууна */
 W.sit=v=>{M.world.update(v.x,v.z,60,1);W.set(v,v.x,v.z,v.yaw);z.x=v.x;z.z=v.z;z.y=v.y;z.on=1;v.mesh(In,M.atlas);v.place();v.ver=1;v.ow=N().me;UP.tr=UP.cb=null;UP.go=1;try{ap(v)}finally{UP.go=0}M.yaw=z.yaw=v.yaw;M.pt=-.12;M.look=0;M.fp=0;W.v=v;return v};
 W.go=(x,q,yaw)=>{const v=W.v;if(!v)return;W.set(v,x,q,yaw);z.x=x;z.z=q;z.y=v.y;M.yaw=yaw;M.pt=-.12;M.look=0;M.cy=void 0};
 W.out=()=>{const v=W.v;W.v=null;if(z.car)c0(1);v&&UP.carDel(v.id,1)};
 W.full=v=>{v.hp=v.V.hp;v.fuel=v.V.tank;v.dead=0;v.burn=0};

 /* ---------- ботууд ---------- */
 const drop=b=>{b.rig&&b.rig.free();b.rig=null;UP.carDel(b.v.id);const i=W.bots.indexOf(b);i>=0&&W.bots.splice(i,1)};
 W.bot=(n,k,x,q,yaw,o)=>{const v=W.make(k,x,q,yaw,o);v.rem="~b";const b={n,id:"~"+n,name:BN[n%8],v,rig:null,ai:{},g:0};W.bots.push(b);return b};W.drop=drop;
 W.clear=()=>{while(W.bots.length)drop(W.bots[0]);W.from=null};
 W.own=()=>{for(const b of W.bots){b.K=null;b.ai={}}};
 W.drive=(b,s,e)=>{const v=b.v;W.full(v);v.aiN=e.nos?1:0;v.step(s,e,M);v.place()};
 W.botsOut=()=>W.bots.length?{t:r3(N().ck),l:W.bots.map(b=>{const v=b.v,sl=v.air?0:Math.min(1,Math.max(v.skid>.22?v.skid:0,(v.ws||0)>9?v.ws/26:0));return[b.n,v.id,r2(v.x),r2(v.y),r2(v.z),r3(v.yaw),r2(v.pitch),r2(v.roll),r2(v.vx),r2(v.vz),r2(v.st),r3(-(v.wr||0)),r2(Math.max(0,v.y-(v.gy??v.y))),(v.nx?1:0)|(v.bp>.3?2:0)|Math.round(sl*15)<<2,b.g|0,b.x||0]})}:0;
 W.botsIn=(p,d)=>{const see=new Set,l=d&&Array.isArray(d.l)?d.l:[],t=d?te(d.t,0,1e9):0;
  for(const e of l.slice(0,8)){if(!Array.isArray(e))continue;const f=(i,a,b)=>te(e[i],a,b),n=f(0,0,31)|0,id=f(1,0,1e8)|0;see.add(n);let b=W.bots.find(q=>q.n===n);if(b&&b.v.id!==id){drop(b);b=null}
   if(!b){const v=UP.vid(id,2);if(!v||v===z.car)continue;v.gs=1;W.set(v,f(2,-3e4,3e4),f(4,-3e4,3e4),f(5,-1e4,1e4));b={n,id:"~"+n,name:BN[n%8],v,rig:null,ai:{},g:0};W.bots.push(b)}
   const v=b.v,q=f(13,0,255)|0;v.rem="~b";b.g=f(14,0,9)|0;b.x=e[15];b.K||(b.K=new Rl);b.K.add({t,x:f(2,-3e4,3e4),y:f(3,-100,5e3),z:f(4,-3e4,3e4),yaw:f(5,-1e4,1e4),vx:f(8,-140,140),vz:f(9,-140,140),wr:f(11,-4,4),e:[f(12,0,30),f(6,-2,2),f(7,-2,2),f(10,-1,1)]},p.t);v.nx=q&1;v.rb=q&2?1:0;v.rsl=(q>>2&15)/15;v.rt5=M.time}
  for(const b of[...W.bots])see.has(b.n)||drop(b);W.from=p};
 const follow=(b,s)=>{const p=W.from,v=b.v,r=p&&b.K.at(p.t,s);if(!r)return;v.x=r.x;v.z=r.z;v.yaw=r.yaw;v.vx=r.vx;v.vz=r.vz;v.wr=-r.wr;const a=v.settle(),c=b.K.ex(0),l=Math.min(1,s*13),h=c>.18;v.y=a.y+c;v.gy=a.y;v.pitch+=((h?b.K.ex(1):a.p)-v.pitch)*l;v.roll+=((h?b.K.ex(2):a.r)-v.roll)*l;v.st=b.K.ex(3);v.ar+=(It(-v.speed*r.wr*.0098*v.V.h/1.6,-.1,.1)-v.ar)*Math.min(1,s*6);v.spin+=v.vf/v.V.r*s;v.place()};
 /* жолооч ботын бие, эзэн биш бол машиныг нь дагуулах */
 /* тоолж байх хооронд дутуу загваруудыг бэлдэнэ: тоглоомын дундуур зогсохгүй */
 let wm=0;W.tick=s=>{if(G.k&&G.ph===1&&(wm-=s)<0){wm=.45;UP.pre4()}for(const b of W.bots){const v=b.v;v.rem="~b";b.K&&follow(b,s);const d=$hy(v.x-he.position.x,v.z-he.position.z),on=!!(d<42&&v.g&&v.near.visible);if(on&&!b.rig){const k=Xv.me;Xv.me=[];try{b.rig=new Cs(In,M.atlas,LK[b.n%5],[.42,.44,.50])}finally{Xv.me=k}}if(b.rig){b.rig.g.visible=on;if(on){v.g.updateMatrixWorld(!0);Ha(b.rig,v,0,{t:M.time+b.n*3,look:0})}}}};

 /* ---------- тоглоомын машин эвдэрдэггүй, цохилтын чимээ нь зайнаас хамаарна ---------- */
 {const c5=UP.crash,h5=UP.hit;UP.crash=(v,t,e)=>{v.gs||c5(v,t,e)};UP.hit=(v,...a)=>{v.gs||h5(v,...a)};
  const k5=Tc.prototype.crash;Tc.prototype.crash=function(t,e){if(!this.gs)return k5.call(this,t,e);if(M.time-(this.cr5??-9)<.22)return;this.cr5=M.time;const my=this===z.car;Et.clang(Yt(t/18)*(my?.8:M.vol(this.x,this.z)*.7),my?0:M.panOf(this.x,this.z));if(my)M.shake=Math.max(M.shake,Yt(t/30));M.fx.dust(this.x+Math.sin(this.yaw)*2,this.y+.4,this.z+Math.cos(this.yaw)*2,3)}}

 /* ---------- жолоо: тоглоом нь өөрийн товчийг нэмж, гарааны өмнө түгжинэ ---------- */
 {const g5=GR;GR=(n,t,s)=>{g5(n,t,s);if(G.k&&G.d.car&&!z.seat&&t===W.v){W.full(t);G.d.drv&&G.d.drv(n,t,s)}};
  const b5=Gb;Gb=s=>{const v=W.v,l=G.k&&G.d.car&&v&&v===z.car&&G.d.lock&&G.d.lock(),p=l?[v.x,v.z,v.yaw]:0;b5(s);if(l){v.x=z.x=p[0];v.z=z.z=p[1];v.yaw=p[2];v.vx=v.vz=v.wr=0;z.vx=z.vz=0;v.place()}if(G.k&&G.d.car&&G.d.move)G.d.move(s)}}
 const st=document.createElement("style");st.textContent=`body.gmcar #dfire,body.gmcar #dexit,body.gmcar #dmus,body.gmcar #dlt,body.gmcar #dsl,body.gmcar #dsr,body.gmcar #dled,body.gmcar #use{display:none!important}
#djp{display:none;right:calc(200px + var(--sr));bottom:calc(36px + var(--sb));width:80px;height:80px;padding:0;border-radius:50%!important;font-weight:800;font-size:13px;background:linear-gradient(160deg,rgba(240,150,52,.86),rgba(196,84,20,.74))}body.gm-cb #djp{display:grid;place-items:center}body.pc #djp{display:none!important}
#gar{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}#gar[hidden]{display:none}#gar i{position:absolute;width:44px;height:44px;margin:-22px}#gar svg{width:44px;height:44px;filter:drop-shadow(0 2px 5px rgba(0,0,0,.7))}`;document.head.append(st);
 mt("dfire").insertAdjacentHTML("afterend",'<button class="ab dt" id="djp" aria-label="Үсрэх">Үсрэх</button>');la("djp",()=>G.pad.tj=1,()=>G.pad.tj=0);
 /* дэлгэцнээс гадуур байгаа зүйл рүү заах сум */
 mt("hud").insertAdjacentHTML("beforeend",'<div id="gar" hidden><i><svg viewBox="0 0 44 44"><path d="M22 4 37 33 22 26 7 33Z" fill="currentColor" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg></i></div>');
 const v3=new UP.B5.Vector3;G.arrow=(x,y,q,c)=>{const e=mt("gar");if(x===null){e.hidden=!0;return}v3.set(x,y,q).project(he);const back=v3.z>1;let X=v3.x*(back?-1:1),Y=v3.y*(back?-1:1);if(!back&&Math.abs(X)<.96&&Math.abs(Y)<.96){e.hidden=!0;return}e.hidden=!1;const w=innerWidth/2,h=innerHeight/2;X*=w;Y*=h;if(back&&Math.hypot(X,Y)<40)Y=-h;const k=Math.min((w-(ss?Math.min(150,w*.34):90))/Math.max(1,Math.abs(X)),(h-(ss?86:80))/Math.max(1,Math.abs(Y))),a=X*k,b=Math.min(-Y*k,ss?h*.12:h*.45);e.style.color=c;e.firstChild.style.transform=`translate(${a.toFixed(0)}px,${b.toFixed(0)}px) rotate(${Math.atan2(X,Y).toFixed(2)}rad)`};
}
