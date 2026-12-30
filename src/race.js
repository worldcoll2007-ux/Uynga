/* ===== Уралдаан: найзууд, ботуудтайгаа нэг гараанаас. Байр, цаг, дрифтийн оноо.
   Хүн бүр өөрийнхөө хаалга, цаг, оноог тоолж бусдад мэдэгдэнэ; ботыг эзэн нь жолоодно. ===== */
{
 const G=UP.gm,W=UP.gw,N=()=>M.net,T3=UP.B5,cl=It,rnd=Math.random,TAU=Math.PI*2;
 const CAR=["sp1","sp2","sp3","sp4","gt","hyb","hyb2","hybw","cross","saloon","suv","sedan","jeep","van","truck","bus","moto"],HU=["#ffd24a","#3f9dff","#ff6a5a","#5fd38a","#c58bff","#ff9f43","#5fd6e8","#f2f2f2"];

 /* ---------- зам: сумын замаас зүсэж залгана ---------- */
 const dens=(p,s)=>{const o=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=Math.max(1,Math.ceil($hy(b[0]-a[0],b[1]-a[1])/s));for(let k=1;k<=n;k++)o.push([tt(a[0],b[0],k/n),tt(a[1],b[1],k/n)])}return o};
 let RD=null;const cut=(a,b)=>{RD||(RD=Zn.map(r=>({w:r.w,p:dens(r.p,3)})));let best=1e9,r=[];for(const e of RD){let d1=1e9,i=0,d2=1e9,j=0;e.p.forEach((q,k)=>{const u=$hy(q[0]-a[0],q[1]-a[1]),v=$hy(q[0]-b[0],q[1]-b[1]);if(u<d1){d1=u;i=k}if(v<d2){d2=v;j=k}});if(i!==j&&d1+d2<best){best=d1+d2;r=i<j?e.p.slice(i,j+1):e.p.slice(j,i+1).reverse()}}return r};
 const even=(p,s,loop)=>{const q=loop?[...p,p[0]]:p,o=[];let left=0;for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],l=$hy(b[0]-a[0],b[1]-a[1]);let t=left;while(t<l){o.push([tt(a[0],b[0],t/l),tt(a[1],b[1],t/l)]);t+=s}left=t-l}return o};
 const soft=(p,n,loop)=>{const L=p.length;for(let k=0;k<n;k++)p=p.map((e,i)=>{if(!loop&&(!i||i===L-1))return e;const a=p[(i+L-1)%L],b=p[(i+1)%L];return[(a[0]+e[0]*2+b[0])/4,(a[1]+e[1]*2+b[1])/4]});return p};
 const DS=4,ROUTE=[
  {n:"Сум тойрох",loop:1,g:120,w:7,s0:30,p:[[[115.1,68.8],[650.5,222]],[[647.9,233.7],[373,485.3]],[[373,485.3],[140.8,374]],[[141,374.5],[117,116]],[[117.2,115.7],[115.1,72]]]},
  {n:"Хангайн зам",g:105,w:7,s0:48,p:[[[2,73.5],[944,378.5]]]},
  {n:"Тал нутаг",g:260,w:9,s0:60,len:3900,p:[[[2327,940],[6400,900]]]}];
 const route=i=>{const r=ROUTE[i];if(r.P)return r;let p=[];for(const[a,b]of r.p)p=p.concat(cut(a,b));p=even(p.filter((e,i)=>!i||$hy(e[0]-p[i-1][0],e[1]-p[i-1][1])>.2),DS,r.loop);if(r.len)p=p.slice(0,Math.round(r.len/DS));p=soft(p,4,r.loop);const n=p.length,at=i=>r.loop?p[(i%n+n)%n]:p[cl(i,0,n-1)];
  r.P=p;r.L=n*DS;r.T=p.map((_,i)=>{const a=at(i-1),b=at(i+1),l=$hy(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});const tn=i=>r.loop?r.T[(i%n+n)%n]:r.T[cl(i,0,n-1)];
  r.K=p.map((_,i)=>{const a=tn(i-2),b=tn(i+2);return Math.asin(cl(a[0]*b[1]-a[1]*b[0],-1,1))/(4*DS)});r.V=r.K.map(k=>cl(Math.sqrt(6.4/Math.max(Math.abs(k),1e-4)),9,70));for(let t=0;t<2;t++)for(let i=n-1;i>=0;i--){const j=i+1<n?i+1:r.loop?0:i;r.V[i]=Math.min(r.V[i],Math.sqrt(r.V[j]**2+2*5.4*DS))}
  const run=r.loop?r.L:r.L-r.s0-24,m=Math.max(4,Math.round(run/r.g));r.gt=[];for(let i=0;i<=(r.loop?m-1:m);i++)r.gt.push(Math.round((r.s0+run*i/m)/DS));return r};
 const at=(r,s)=>{const n=r.P.length;let i=s/DS;if(r.loop)i=(i%n+n)%n;else i=cl(i,0,n-1.001);const a=i|0,b=r.loop?(a+1)%n:Math.min(n-1,a+1),t=i-a;return{x:tt(r.P[a][0],r.P[b][0],t),z:tt(r.P[a][1],r.P[b][1],t),tx:r.T[a][0],tz:r.T[a][1],i:a}};

 const S={r:null,gt:0,tot:0,nx:0,fin:0,t0:0,dr:0,db:0,dm:1,dt:0,di:0,end:0,first:0,al:null,wr:0,pl:1,tm:0,best:0};
 const laps=()=>S.r.loop?cl(G.op.lp|0,1,5):1,gateAt=k=>{const r=S.r,n=r.gt.length;return at(r,r.gt[r.loop?k%n:Math.min(k,n-1)]*DS)};
 const grid=i=>{const r=S.r,q=at(r,r.s0-9-(i>>1)*8.5-(i&1)*3.4),s=i&1?1:-1;return[q.x-q.tz*1.75*s,q.z+q.tx*1.75*s,Math.atan2(q.tx,q.tz)]};
 const hum=()=>[...(G.k?[G.me()]:[]),...G.peers().map(p=>p.i)].sort();
 const lock=()=>G.ph===1;

 /* ---------- ботууд ---------- */
 const LV=[.70,.86,1],fill=()=>{const h=hum().length,need=Math.max(0,Math.min(8-h,G.op.n|0));for(let i=W.bots.length;i>need;i--)W.drop(W.bots[i-1]);const PL=["#c8102e","#0a3fd0","#f2b600","#0f8a3c","#eef1f4","#6a12b4","#ff5a08","#0b0c0e"];while(W.bots.length<need){let n=0;while(W.bots.some(b=>b.n===n))n++;const p=grid(h+W.bots.length),b=W.bot(n,W.X4[(n*3+2)%4],...p,{o4:{b:PL[n%8],l:["#00C8FF","#FF1010","#FFE000","#00FF44"][n%4],w:"#d9dde2",p:1}});b.g=0;b.x=[0,0,0,0]}};
 const line=()=>{const h=hum();G.k&&W.go(...grid(Math.max(0,h.indexOf(G.me()))));if(G.host)W.bots.forEach((b,i)=>{W.set(b.v,...grid(h.length+i));b.ai={};b.x=[0,0,0,0];b.v.no=1})};
 const lead=()=>{let m=S.nx*1e3-S.di;for(const p of G.peers())if(p.rc)m=Math.max(m,p.rc[0]*1e3-p.rc[1]);return m};
 const steer=(b,s)=>{const v=b.v,a=b.ai,r=S.r,n=r.P.length,e={on:1,an:1,thr:0,brk:0,st:0,hb:0,nos:0},L=LV[cl(G.op.lv|0,0,2)];if(a.i===void 0){let d=1e9;r.P.forEach((p,i)=>{const q=$hy(p[0]-v.x,p[1]-v.z);if(q<d){d=q;a.i=i}});a.of=(b.n%3-1)*1.5;a.dr=0}
  const id=i=>r.loop?(i%n+n)%n:cl(i,0,n-1);for(let k=0;k<6;k++){const c=r.P[id(a.i)],q=r.P[id(a.i+1)];if($hy(q[0]-v.x,q[1]-v.z)<$hy(c[0]-v.x,c[1]-v.z))a.i=id(a.i+1);else break}
  if(b.x[2]){e.brk=v.vf>1?1:0;e.hb=1;return e}
  const sp=v.speed,la=Math.round((6.5+sp*.52)/DS),t=id(a.i+la),P=r.P[t],T=r.T[t];let of=a.of;/* өмнөх машиныг тойрно */
  for(const o of M.vehs){if(o===v||o.y===null)continue;const x=o.x-v.x,q=o.z-v.z;if(x*x+q*q>200)continue;const f=x*Math.sin(v.yaw)+q*Math.cos(v.yaw),c=x*Math.cos(v.yaw)-q*Math.sin(v.yaw);if(f>1&&f<13&&Math.abs(c)<2.1&&o.vf<sp+1){of+=c>0?2.4:-2.4;break}}
  of=cl(of,-2.9,2.9);const x=P[0]-T[1]*of-v.x,q=P[1]+T[0]*of-v.z,df=Ze(v.yaw,Math.atan2(x,q)),f=Math.abs(df);let vm=70;for(let k=1;k<=5;k++)vm=Math.min(vm,r.V[id(a.i+k)]+k*.6);
  /* хүнээс хэт тасрахгүй, хэт хоцрохгүй */
  const gap=(lead()-(b.x[0]*1e3-b.x[1]))/1e3,k=L*cl(1+gap*.055,.84,1.16);vm*=k;e.st=cl(-df*2.3,-1,1);
  if(a.rv>0){a.rv-=s;e.brk=1;e.st=cl(df*2,-1,1);return e}
  if(sp>vm+.8)e.brk=cl((sp-vm)/5,.1,1);else e.thr=cl((vm-sp)/2.5,.25,1)*(f>.8?.5:1);if(f>.85&&sp>10)e.hb=1;if(L>.8&&f<.10&&vm>sp+8&&v.no>.3)e.nos=1;
  a.sk=sp<1.2?(a.sk||0)+s:0;if(a.sk>1.1){a.sk=0;a.rs=(a.rs||0)+1;if(a.rs>1){a.rs=0;const c=at(r,a.i*DS);W.set(v,c.x,c.z,Math.atan2(c.tx,c.tz))}else a.rv=.9}
  const ku=Math.abs(r.K[a.i]);if(ku>1/60&&sp>8&&!v.air)a.dr+=sp*s*(4+14*L)*Math.min(1,ku*38);b.x[3]=Math.round(a.dr);return e};
 /* ботын хаалга */
 const pass=(v,k,w)=>{const g=gateAt(k),x=v.x-g.x,q=v.z-g.z,a=x*g.tx+q*g.tz,l=Math.abs(x*g.tz-q*g.tx);return[a>=0&&a<16&&l<w,$hy(x,q)]};

 const hostT=s=>{fill();if(!lock())for(const b of W.bots){W.drive(b,s,G.ph===3?{on:1,thr:0,brk:v5(b),st:0,hb:1}:steer(b,s));if(G.ph===2&&!b.x[2]){const[o,d]=pass(b.v,b.x[0],S.r.w/2+9);b.x[1]=Math.round(d);if(o&&++b.x[0]>=S.tot)b.x[2]=Math.round(S.tm*1e3)}}
  if(G.ph!==2)return;/* хэн нэг нь бариад ороход бусдад 40 секунд үлдэнэ */
  const H=[S.fin,...G.peers().map(p=>p.rc?p.rc[2]:0)],dn=H.filter(Boolean).length;if(dn&&!S.first)S.first=S.tm;if(dn&&(dn===H.length&&S.tm-Math.max(...H)/1e3>2.2||S.tm-S.first>40)||S.tm>900)G.over(0)};
 const v5=b=>b.v.vf>1?1:0;

 /* ---------- дрифт ---------- */
 const dEl=()=>mt("gdr"),drift=(s,v)=>{const sl=Math.abs(Math.atan2(-v.vx*Math.cos(v.yaw)+v.vz*Math.sin(v.yaw),Math.max(Math.abs(v.vf),2))),on=!v.air&&v.speed>7&&v.vf>0&&sl>.20&&sl<1.5;
  if(on){S.dt+=s;S.di5=.85;S.db+=v.speed*(sl-.12)*s*26;S.dm=S.dt>6?5:S.dt>4?4:S.dt>2.5?3:S.dt>1.2?2:1}else if((S.di5=(S.di5||0)-s)<0&&S.db>0){const q=Math.round(S.db*S.dm);if(q>30){S.dr+=q;S.dfl=[q,.9];sr(.08,.10,"sine",740,1180,0)}S.db=0;S.dt=0;S.dm=1}
  if(v.cr5&&v.cr5!==S.cr5){S.cr5=v.cr5;if(S.db>60)S.dfl=[0,.9];S.db=0;S.dt=0;S.dm=1}
  const e=dEl(),k=S.db>25?`${Math.round(S.db/5)*5} ×${S.dm}`:S.dfl&&S.dfl[1]>0?S.dfl[0]?`+${S.dfl[0]}`:"✕":"";if(S.dfl)S.dfl[1]-=s;if(k!==S.dk){S.dk=k;e.hidden=!k;e.firstChild.textContent=k;e.classList.toggle("ok",!!k&&k[0]==="+")}};

 /* ---------- явц ---------- */
 const rows=()=>{const l=[];if(G.k)l.push({id:G.me(),n:N().name||"Би",g:S.nx,d:S.di,f:S.fin,s:S.dr,me:1,v:W.v});for(const p of G.peers())l.push({id:p.i,n:p.name,g:p.rc?p.rc[0]:0,d:p.rc?p.rc[1]:0,f:p.rc?p.rc[2]:0,s:p.rc?p.rc[3]:0,v:p.car});for(const b of W.bots){const x=Array.isArray(b.x)?b.x:[0,0,0,0];l.push({id:b.id,n:b.name,g:x[0],d:x[1],f:x[2],s:x[3],v:b.v})}return l.sort((a,b)=>a.f&&b.f?a.f-b.f:a.f?-1:b.f?1:b.g-a.g||a.d-b.d)};
 const tms=t=>{const q=Math.floor(t/10);return`${Math.floor(q/6e3)}:${String(Math.floor(q/100)%60).padStart(2,"0")}.${String(q%100).padStart(2,"0")}`};
 const back=()=>{const v=W.v;if(!v||G.ph!==2||S.fin)return;const g=S.nx?gateAt(S.nx-1):at(S.r,S.r.s0-6);W.go(g.x,g.z,Math.atan2(g.tx,g.tz));v.ver++;Et.ui()};
 const done=()=>{S.fin=Math.max(1,Math.round(S.tm*1e3));const pl=rows().findIndex(r=>r.me)+1,k=`race_${G.op.rt|0}_${S.r.loop?laps():1}`,o=pn.get(k);S.best=!o||S.fin<o?1:0;if(S.best)pn.set(k,S.fin);Zs(`${pl}-р байр`,3);ne(`${tms(S.fin)}${S.best?"  •  Шинэ рекорд":`  •  Рекорд ${tms(o)}`}`,5);Et.quest()};
 const move=s=>{const v=W.v;if(!v||v!==z.car)return;if(G.ph===2&&!S.fin){const[o,d]=pass(v,S.nx,S.r.w/2+10);S.di=Math.round(d);if(o){S.nx++;if(S.nx>=S.tot)done();else{const n=S.r.gt.length;if(S.r.loop&&S.nx>1&&(S.nx-1)%n===0){const q=laps()-Math.floor((S.nx-1)/n);G.say(q===1?"Сүүлийн тойрог!":`${q} тойрог үлдлээ`,"#ffd24a");Et.ui()}else if(S.nx>1)sr(.09,.09,"sine",880,1320,0)}}drift(s,v);
   const g=gateAt(S.nx),t=at(S.r,near5(v)*DS);if(v.vx*t.tx+v.vz*t.tz<-4){if((S.wr+=s)>1.2){S.wr=0;G.say("Буруу тийш явж байна","#ff8a7a")}}else S.wr=0;G.arrow(g.x,wt(g.x,g.z)+2,g.z,"#79ffda")}else G.arrow(null)};
 let ni=0;const near5=v=>{const r=S.r,n=r.P.length;let b=1e9,k=ni;for(let i=-12;i<=12;i++){const j=r.loop?((ni+i)%n+n)%n:cl(ni+i,0,n-1),d=$hy(r.P[j][0]-v.x,r.P[j][1]-v.z);if(d<b){b=d;k=j}}if(b>40){r.P.forEach((p,j)=>{const d=$hy(p[0]-v.x,p[1]-v.z);if(d<b){b=d;k=j}})}return ni=k};
 const drv=(n,t)=>{if(S.fin){n.thr=0;n.brk=t.vf>2?.6:0;n.hb=t.speed<2?1:0;t.aiN=0;return}t.aiN=G.fire&&!ss?1:0};
 let hk=0;const tick=(s,w)=>{if(!S.r)return;if(G.k&&!w){if(W.v&&z.car!==W.v&&!z.dead)W.sit(W.v);if(G.ph===2)S.tm+=s;if(lock()){const h=hum().length;if(h!==S.hn){S.hn=h;G.host&&fill();line()}}if(G.host)hostT(s);if(!G.k||G.d!==DF)return;const l=rows();S.pl=l.findIndex(r=>r.me)+1;S.n=l.length}W.tick(s);show(s)};
 const out=()=>({v:W.v?W.v.id:0,p:[S.nx,S.di,S.fin,S.dr+(S.db>30?Math.round(S.db*S.dm):0)],t:G.host?W.botsOut():0,x:G.host?Math.round(S.tm*10):0});
 const inn=(p,d,q)=>{if(!d||typeof d!=="object")return;p.cv5=te(d.v,0,1e8)|0;if(p.car&&p.car.id===p.cv5)p.car.gs=1;if(Array.isArray(d.p))p.rc=[te(d.p[0],0,999)|0,te(d.p[1],0,9999)|0,te(d.p[2],0,1e7)|0,te(d.p[3],0,1e7)|0];
  if(q.h&&!G.host){W.botsIn(p,d.t);for(const b of W.bots)b.x=Array.isArray(b.x)?b.x.slice(0,4).map((v,i)=>te(v,0,1e7)|0):[0,0,0,0];const t=te(d.x,0,1e5)/10;if(G.ph===2&&t&&Math.abs(t-S.tm)>.25&&!S.fin)S.tm+=(t+.12-S.tm)*(Math.abs(t-S.tm)>1.5?1:.12)}};
 const gone=p=>{p.cv5&&UP.carDel(p.cv5);p.cv5=0;p.rc=null};
 const init=()=>{Object.assign(S,{nx:0,fin:0,dr:0,db:0,dm:1,dt:0,di:0,first:0,wr:0,tm:0,best:0,dfl:null,cr5:W.v&&W.v.cr5});S.tot=S.r.loop?S.r.gt.length*laps()+1:S.r.gt.length;for(const p of G.peers())p.rc=[0,0,0,0]};

 const IC='<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 30V4"/><path d="M7 5c6-3 11 3 20 0v14c-9 3-14-3-20 0"/><path d="M12 4.3v7.2h5V5.6M17 11.5v6.6M12 11.5H7M17 11.8c3 .5 6 .7 10-.4M22 6v6M22 12.2v6.4" stroke-width="1.7"/></svg>';
 const DF=UP.games.race={n:"Уралдаан",ic:IC,hue:350,car:1,d:"Найзуудтайгаа нэг гараанаас, дрифтийн оноотой",
  opts:[{k:"rt",l:"Зам",v:ROUTE.map((r,i)=>[i,r.n])},{k:"car",l:"Машин",wide:1,v:CAR.map((k,i)=>[i,wr[k].n])},{k:"lp",l:"Тойрог",s:"сум тойроход",v:[[1,"1"],[2,"2"],[3,"3"],[5,"5"]]},{k:"n",l:"Ботын тоо",v:[[0,"0"],[3,"3"],[5,"5"],[7,"7"]]},{k:"lv",l:"Бот",v:[[0,"Амархан"],[1,"Дунд"],[2,"Хэцүү"]]},{k:"w",l:"Хожих",v:[[0,"Түрүүлсэн нь"],[1,"Дрифтийн оноогоор"]]}],def:{rt:0,lp:2,n:5,lv:1,w:0,car:0,fr:0},
  hp:["Ногоон хаалгануудаар дараалан гар","Гулсах дарж эргэвэл дрифтийн оноо, удаан байх тусам олон дахин","N₂O: спорт машины нитро","↺: зам дээрээ буцах"],hk:["Ногоон хаалгануудаар дараалан гар","Space: гулсаж дрифтийн оноо цуглуул","Shift: нитро","R: зам дээрээ буцах"],
  lock,drv,move,tick,out,inn,gone,
  enter(){S.r=route(cl(G.op.rt|0,0,2));init();build();const k=CAR[cl((zt.gm&&zt.gm.race?zt.gm.race.car:0)|0,0,CAR.length-1)],i=Math.max(0,hum().indexOf(G.me())),p=grid(i),v=W.make(k,p[0],p[1],p[2],{c:rnd()*$m.length|0,o4:wr[k].x4?{...UP.opt4(k)}:0});W.sit(v);G.host&&fill();mt("grs").hidden=!1},
  leave(w){if(w!==1){W.out();mt("grs").hidden=!0;dEl().hidden=!0;S.dk=""}W.clear();G.arrow(null);clear();S.r=null;for(const p of N().P.values())p.rc=null},
  see(){S.r=route(cl(G.op.rt|0,0,2));init();build()},
  phase(p){if(p===1){if(!S.r||S.r!==route(cl(G.op.rt|0,0,2))){S.r=route(cl(G.op.rt|0,0,2));build()}init();G.host&&fill();line()}if(p===2){S.tm=0;G.k&&(Zs("ЯВ!",1),sr(.2,.35,"square",990,990,0))}if(p===3)dEl().hidden=!0},
  hud(){const n=S.r?S.r.gt.length:1,l=laps5();return[G.ph===2||G.ph===3?tms(S.fin||S.tm*1e3).slice(0,-1):S.r?S.r.n:"",`${S.pl}/${S.n||1} байр${S.r&&S.r.loop?`  ·  тойрог ${cl(1+Math.floor(Math.max(0,S.nx-1)/n),1,l)}/${l}`:""}  ·  дрифт ${S.dr}`]},
  sum(){const l=rows(),w=G.op.w|0;if(w)l.sort((a,b)=>b.s-a.s);const i=l.findIndex(r=>r.me);return{win:i===0,h:i===0?"Түрүүллээ!":`${i+1}-р байр`,p:`${S.r.n}${S.r.loop?`, ${laps()} тойрог`:""}${w?" · дрифтийн оноогоор":""}`,hd:1,rows:[["Тоглогч","Цаг","Дрифт"],...l.slice(0,8).map((r,j)=>Object.assign([`${j+1}. ${G.esc(r.n)}`,r.f?tms(r.f):"—",r.s],{c:r.me?"#ffd24a":"#fff"}))]}}};
 const laps5=()=>S.r?laps():1;
 {const t5=UP.tick;let h=0;UP.tick=s=>{t5(s);if(G.host&&!h&&G.k==="race")W.own();h=G.host}}

 /* ---------- замын чимэглэл: гараа, хаалга, эргэлтийн самбар ---------- */
 let ms=null;const clear=()=>{if(!ms)return;In.remove(ms.g);ms.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});ms=null};
 const ban=()=>{const c=document.createElement("canvas");c.width=1024;c.height=128;const x=c.getContext("2d");x.fillStyle="#10151f";x.fillRect(0,0,1024,128);for(const s of[0,832])for(let i=0;i<6;i++)for(let j=0;j<4;j++){x.fillStyle=i+j&1?"#0c0f14":"#f6f6f4";x.fillRect(s+i*32,j*32,32,32)}x.fillStyle="#ffd24a";x.font="900 74px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("УЯНГА РАЛЛИ",512,68,610);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=4;return t};
 const chev=()=>{const c=document.createElement("canvas");c.width=192;c.height=128;const x=c.getContext("2d");x.fillStyle="#f4f4f2";x.fillRect(0,0,192,128);x.fillStyle="#d21f26";x.fillRect(6,6,180,116);x.fillStyle="#fff";for(const o of[22,78,134]){x.beginPath();x.moveTo(o,18);x.lineTo(o+22,18);x.lineTo(o+48,64);x.lineTo(o+22,110);x.lineTo(o,110);x.lineTo(o+26,64);x.closePath();x.fill()}const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;return t};
 const glow=()=>new T3.ShaderMaterial({transparent:!0,depthWrite:!1,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:{t:{value:0},a:{value:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float t,a;void main(){float k=pow(1.-clamp(p.y/5.,0.,1.),1.4)*(.62+.38*sin(p.y*5.-t*6.));gl_FragColor=vec4(vec3(.35,1.9,1.45)*k*a,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const build=()=>{clear();const r=S.r,g=new T3.Group;ms={g,t:0,gk:[]};const add=(q,m,c)=>{const e=new T3.Mesh(q,m);e.castShadow=!!c;g.add(e);return e},w=r.w/2+1.7,lg=[.72,.74,.78],em=M.world.em.clone();em.onBeforeCompile=M.world.em.onBeforeCompile;
  /* гарааны, барианы хаалга */
  const bt=ban(),arch=q=>{const a=Math.atan2(q.tx,q.tz),y=wt(q.x,q.z),t=new ft,h=(u,v)=>wt(q.x+u*q.tz+v*q.tx,q.z-u*q.tx+v*q.tz)-y;for(const s of[-1,1]){const b=h(s*w,0);for(const[u,v]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])t.box(s*w+u,b-.3,v,.07,6.2-b,.07,{c:lg});for(let k=0;k<9;k++)t.box(s*w,b+.2+k*.62,0,.5,.05,.5,{c:lg});t.box(s*w,b-.25,0,1.1,.4,1.1,{c:[.2,.22,.26]})}t.box(0,5.75,0,w*2+.5,.09,.5,{c:lg});const o=add(t.build(),em,1);o.position.set(q.x,y,q.z);o.rotation.y=a;const m=new T3.MeshLambertMaterial({map:bt,emissive:0xffffff,emissiveMap:bt,emissiveIntensity:.22});for(const s of[0,1]){const p=add(new T3.PlaneGeometry(w*2,w*2/8),m);p.position.set(q.x-Math.sin(a)*(s?-.27:.27),y+5.05,q.z-Math.cos(a)*(s?-.27:.27));p.rotation.y=a+(s?0:Math.PI)}
   /* шалан зурвас */
   const p5=[],c5=[],i5=[],nx=16,W5=r.w/2+.5;for(let i=0;i<nx;i++)for(let j=0;j<3;j++){const k=p5.length/3,c=i+j&1?.03:.92;for(const[e,f]of[[0,0],[1,0],[1,1],[0,1]]){const u=-W5+2*W5*(i+e)/nx,v=-.9+.6*(j+f),X=q.x+u*q.tz+v*q.tx,Z=q.z-u*q.tx+v*q.tz;p5.push(X,wt(X,Z)+.14,Z);c5.push(c,c,c)}i5.push(k,k+1,k+2,k,k+2,k+3)}const l=new T3.BufferGeometry;l.setAttribute("position",new T3.Float32BufferAttribute(p5,3));l.setAttribute("color",new T3.Float32BufferAttribute(c5,3));l.setIndex(i5);l.computeVertexNormals();add(l,new T3.MeshLambertMaterial({vertexColors:!0,side:T3.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-24}))};
  arch(at(r,r.gt[0]*DS));r.loop||arch(at(r,r.gt[r.gt.length-1]*DS));
  /* огцом эргэлт бүрийн гадна талд сумтай самбар */
  {const L=[[],[]];let last=-99;r.K.forEach((k,i)=>{if(Math.abs(k)<1/48||i-last<2)return;last=i;const s=k>0?1:-1,p=r.P[i],t=r.T[i],o=r.w/2+2.3,X=p[0]+t[1]*o*s,Z=p[1]-t[0]*o*s,j=Math.max(0,i-3),b=r.T[r.loop?(i-3+r.P.length)%r.P.length:j];if(ri(X,Z).d<(ri(X,Z).w||0)/2+.6)return;const q={x:X,z:Z};if(M.world.resolve(q,.3,wt(X,Z)+.3,wt(X,Z)+1.2,q))return;L[s>0?1:0].push([X,Z,Math.atan2(-b[0],-b[1])])});
   const tx=chev(),bm=new T3.MeshLambertMaterial({map:tx,side:T3.DoubleSide,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.18}),X=new T3.Matrix4,pg=new T3.BoxGeometry(.06,1.5,.06).translate(0,.55,0),all=[...L[0],...L[1]];L.forEach((l,s)=>{if(!l.length)return;const q=new T3.PlaneGeometry(1.5,1).translate(0,1.35,.04);if(!s){const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i))}const m=new T3.InstancedMesh(q,bm,l.length);l.forEach((e,i)=>{X.makeRotationY(e[2]);X.setPosition(e[0],wt(e[0],e[1]),e[1]);m.setMatrixAt(i,X)});m.frustumCulled=!1;g.add(m)});if(all.length){const m=new T3.InstancedMesh(pg,new T3.MeshLambertMaterial({color:0x8a9098}),all.length);all.forEach((e,i)=>{X.makeRotationY(e[2]);X.setPosition(e[0],wt(e[0],e[1]),e[1]);m.setMatrixAt(i,X)});m.frustumCulled=!1;g.add(m)}}
  /* дараагийн хоёр хаалга */
  for(let i=0;i<2;i++){const m=glow(),q=new T3.Group;for(const s of[-1,1]){const c=new T3.Mesh(new T3.CylinderGeometry(.34,.34,5,14,1,!0).translate(0,2.5,0),m);c.position.x=s*(r.w/2+2.4);c.renderOrder=6;q.add(c)}const f=new T3.Mesh(new T3.PlaneGeometry(r.w+4.8,.5).translate(0,.4,0),m);f.renderOrder=6;q.add(f);
   const a=new T3.Shape;a.moveTo(-1.1,-.7);a.lineTo(0,.35);a.lineTo(1.1,-.7);a.lineTo(1.1,-.05);a.lineTo(0,1);a.lineTo(-1.1,-.05);const am=new T3.MeshBasicMaterial({color:0x79ffda,transparent:!0,opacity:.9,side:T3.DoubleSide,depthWrite:!1}),ar=new T3.Mesh(new T3.ShapeGeometry(a),am);ar.rotation.x=-Math.PI/2+.35;ar.position.y=4.2;ar.scale.setScalar(1.2);q.add(ar);q.visible=!1;g.add(q);ms.gk.push({q,m,ar,am})}
  In.add(g)};
 const show=s=>{if(!ms)return;ms.t+=s;for(let i=0;i<2;i++){const e=ms.gk[i],k=S.nx+i,on=G.k&&G.ph>0&&G.ph<3&&!S.fin&&k<S.tot;e.q.visible=!!on;if(!on)continue;const g=gateAt(k);e.q.position.set(g.x,wt(g.x,g.z),g.z);e.q.rotation.y=Math.atan2(g.tx,g.tz)+Math.PI;e.m.uniforms.t.value=ms.t;e.m.uniforms.a.value=i?.28:1;e.am.opacity=i?.22:.75+.2*Math.sin(ms.t*6);e.ar.position.y=4.2+Math.sin(ms.t*3)*.15}};
 {const m5=UP.mMap;UP.mMap=(s,i,w)=>{m5(s,i,w);if(!S.r||!G.vid||G.vk!=="race")return;s.strokeStyle="rgba(255,210,74,.9)";s.lineWidth=3*w;s.lineJoin="round";s.beginPath();S.r.P.forEach((p,j)=>{if(j%2)return;j?s.lineTo(i.X(p[0]),i.Z(p[1])):s.moveTo(i.X(p[0]),i.Z(p[1]))});S.r.loop&&s.closePath();s.stroke();rows().forEach((r,j)=>{if(!r.v||r.me)return;s.fillStyle=HU[(j+1)%8];s.strokeStyle="#14110d";s.lineWidth=1.5*w;s.beginPath();s.arc(i.X(r.v.x),i.Z(r.v.z),5.5*w,0,7);s.fill();s.stroke()});if(G.k&&!S.fin&&G.ph<3){const g=gateAt(S.nx);s.fillStyle="#79ffda";s.beginPath();s.arc(i.X(g.x),i.Z(g.z),5*w,0,7);s.fill()}}}

 /* ---------- дэлгэц ---------- */
 mt("hud").insertAdjacentHTML("beforeend",'<div id="gdr" hidden><b></b></div><button id="grs" hidden aria-label="Зам дээрээ буцах">↺</button>');mt("grs").addEventListener("click",e=>{e.stopPropagation();back()});addEventListener("keydown",e=>{if(e.code==="KeyR"&&!e.repeat&&G.k==="race"&&M.state==="play"&&!/INPUT|TEXTAREA/.test(e.target.tagName||""))back()});
 const st=document.createElement("style");st.textContent=`#gdr{position:absolute;left:50%;top:33%;transform:translateX(-50%);pointer-events:none;font-size:27px;font-weight:900;font-style:italic;color:#ffd24a;text-shadow:0 2px 10px #000,0 0 2px #000;font-variant-numeric:tabular-nums}#gdr[hidden]{display:none}#gdr.ok{color:#79ffda}#grs{position:absolute;top:calc(58px + var(--st));left:50%;transform:translateX(82px);pointer-events:auto;background:var(--gl);border:1px solid var(--line);border-radius:10px;font-size:17px;font-weight:700;padding:0 12px;height:30px}#grs[hidden]{display:none}
.gmo .seg.wd{overflow-x:auto;max-width:min(64vw,600px);scrollbar-width:none;justify-content:flex-start}.gmo .seg.wd::-webkit-scrollbar{display:none}.gmo .seg.wd button{flex:none;white-space:nowrap}
@media (max-height:480px) and (orientation:landscape){#grs{top:calc(48px + var(--st));height:27px}#gdr{font-size:22px;top:31%}}@media (max-width:480px){#grs{top:calc(178px + var(--st))}}`;document.head.append(st);
 G.RC={S,ROUTE,route,rows,steer,at,gateAt,back,done,laps};
}
