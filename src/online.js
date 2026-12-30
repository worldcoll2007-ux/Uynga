/* ===== Online: no zombies on any device, and any car of the garage as often as you like.
   A called car is a new one, and its number says what it is (kind, paint, kit). A friend's game that hears a number it does not know
   builds that very car: from the driver's message, or from the list of parked cars that every player keeps repeating for those who come later. ===== */
{
 const N=()=>M.net,on=UP.nz=()=>!!(M.net&&M.net.on);

 /* ---------- zombies: each device used to make its own, by its own setting ---------- */
 const sp0=Sd.prototype.spawn,up0=Sd.prototype.update,end0=Rd.prototype.end;
 Sd.prototype.spawn=function(...a){const q=sp0.apply(this,a);if(on()){const i=this.l.lastIndexOf(q);i>=0&&this.l.splice(i,1);this.boss===q&&(this.boss=null)}return q};
 Sd.prototype.update=function(s){if(on()){this.G.diff.n=0;this.l.length&&(this.l=[]);this.acid.length&&(this.acid=[]);this.boss=null}return up0.call(this,s)};
 Rd.prototype.end=function(){const was=this.on;end0.call(this);was&&M.diff&&R6()};
 const menu0=UP.menu;UP.menu=()=>{menu0();const s=on()&&i0==="menu"&&mt("mzn");s&&(s.outerHTML='<small id="mzn">Онлайнд гарахгүй</small>')};

 /* ---------- numbers of called cars. KO is part of the number: new kinds go at the end ---------- */
 const KO=["sp1","sp2","sp3","sp4","gt","hyb","hyb2","hybw","cross","saloon","suv","sedan","jeep","van","truck","bus","moto"],B0=1e4,MAX=60;
 const gone=new Set,find=id=>{const a=M.vehs,v=a[id];if(v&&v.id===id)return v;for(let i=a.length-1;i>=0;i--)if(a[i].id===id)return a[i]};
 const read=id=>{const n=id-B0;if(!(n>=0&&n<8388608))return null;const k=KO[n&31];return k?{k,c:$m[(n>>5&15)%$m.length],t:n>>9&3}:null};
 const number=(k,c,t)=>{const i=KO.indexOf(k);let id;do id=B0+i+32*(c+16*(t+4*(Math.random()*4096|0)));while(find(id)||gone.has(id));return id};
 const build=id=>{const q=read(id);if(!q)return;const v=new Tc({k:q.k,x:0,z:0,r:0,fix:1,c:q.c},id);v.trim=q.t;v.du={value:0};v.hp=v.V.hp;v.fuel=v.V.tank;v.ver=-1;v.cld=1;v.c0=v.V.x4?"":$m.indexOf(v.col)+"."+v.trim;v.born=M.time;M.vehs.push(v);return v};
 const called=()=>M.vehs.filter(v=>v.cld);

 /* a car by its number; mk 1: somebody parked it here, mk 2: somebody is driving it now */
 UP.vid=(id,mk)=>{const v=find(id);if(v||!mk||id<B0)return v;if(mk<2&&(gone.has(id)||called().length>=MAX+30))return;gone.delete(id);return build(id)};
 /* the last cars used, and a few of the older ones in turn */
 let ro=0;UP.tcOut=tc=>{const l=[...tc];if(l.length<=12)return l;const r=l.slice(0,-8),o=l.slice(-8);for(let i=0;i<4;i++)o.push(r[(ro+i)%r.length]);ro=(ro+4)%r.length;return o};

 /* ---------- so many cars stay in the world; the oldest one nobody uses makes room for the next ---------- */
 const drop=id=>{const v=find(id);if(!v||!v.cld||v===z.car)return;gone.add(id);v.unmesh(In);M.vehs.splice(M.vehs.indexOf(v),1);N().tc.delete(id)};
 const room=()=>{const l=called();if(l.length<MAX)return;const P=[...N().P.values()],use=new Set(P.map(p=>p.vid)),far=v=>P.every(p=>$hy(v.x-p.x,v.z-p.z)>60)&&$hy(v.x-z.x,v.z-z.z)>60?1:0;
  const c=l.filter(v=>v!==z.car&&!v.rem&&!use.has(v.id)&&!(UP.tr&&UP.tr.v===v)).sort((a,b)=>b.dead-a.dead||far(b)-far(a)||a.born-b.born)[0];if(c){drop(c.id);N().emit("*","rm",c.id)}};
 const ev0=UP.mEv;UP.mEv=(p,e,n)=>{if(e!=="rm")return ev0?ev0(p,e,n):0;const v=find(te(n[0],0,1e8)|0);v&&(v.rem||[...N().P.values()].some(q=>q!==p&&q.vid===v.id)||drop(v.id));return 1};

 /* ---------- cars of the party games: made for one round, gone when it is over ---------- */
 UP.carNew=(k,c=0,t=0)=>build(number(k,c,t));UP.callNew=(k,c,t)=>{room();return build(number(k,c||0,wr[k].x4?0:t||0))};
 /* ганцаараа тоглохдоо гаргасан машинууд хадгалалтад үлдэнэ */
 UP.cvOut=()=>on()||!M.free?void 0:called().filter(v=>v.y!==null&&!v.dead).slice(-14).map(v=>[...v.ser(),$m.indexOf(v.col),v.trim|0]);
 UP.cvIn=l=>{if(on()||!M.free||!Array.isArray(l))return;for(const a of l.slice(0,14)){if(!Array.isArray(a)||find(a[0]))continue;const v=build(a[0]);if(!v)continue;[v.x,v.z,v.yaw]=[+a[1]||0,+a[2]||0,+a[3]||0];v.hp=Math.max(20,+a[4]||v.V.hp);v.fuel=te(+a[5]||0,0,v.V.tank);!v.V.x4&&$m[a[7]]&&(v.col=$m[a[7]]);v.trim=a[8]|0;v.parked=1}};
 UP.carDel=(id,say)=>{const v=find(id);if(!v||!v.cld)return;if(v===z.car)c00(1);gone.add(id);v.unmesh(In);const i=M.vehs.indexOf(v);i>=0&&M.vehs.splice(i,1);const n=N();if(n){n.tc.delete(id);n.lc===v&&(n.lc=null);say&&on()&&n.emit("*","rm",id)}};

 /* ---------- the garage's button while online ---------- */
 UP.callOk=()=>on()&&!UP.m5.on;
 UP.callOn=(k,col,kit,spot)=>{if(!UP.callOk())return"no";const p=spot({V:wr[k]},34);if(!p)return"space";room();const v=build(number(k,col||0,wr[k].x4?0:kit||0)),n=N();
  v.x=p[0];v.z=p[1];v.yaw=M.yaw;const t=v.settle();v.y=v.gy=t.y;v.pitch=t.p;v.roll=t.r;v.parked=1;v.ver=1;v.ow=n.me;if(v.V.x4)v.o4={...UP.opt4(k)};n.touch(v);n.emit("*","lk",[v.id,UP.lkOut(v)]);return v};
 /* a car I left rolling, or pushed: once it stands still its place is told again, or it would stand elsewhere for the others */
 let mine=null;const t0=UP.tick;UP.tick=s=>{t0(s);const c=z.car,d=c&&!z.seat?c:null;if(mine&&mine!==d)mine.mv5=1;mine=d;c&&c.cld&&!M.vehs.includes(c)&&M.vehs.push(c);
  for(const v of M.vehs)if(v.mv5){if(!on()||v.rem||v===c)v.mv5=0;else if(!(v.awake>0)&&v.speed<.05){v.mv5=0;v.ver++;N().touch(v)}}};
}
