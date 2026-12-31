// Runs inside the game page: the film camera, the titles and the frame grabber
(()=>{const G=__G,UP=G.UP,c=document.getElementById('c'),PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
 const oE=t=>t>=1?1:1-Math.pow(2,-10*t),oB=t=>{const c1=1.70158,q=t-1;return 1+(c1+1)*q*q*q+c1*q*q},iE=t=>t<=0?0:Math.pow(2,10*t-10);
 const T=window.T={cl,L,ss,oE,oB,iE,PI,ev:[],hide:0,dir:null,S:{},sh:0};
 T.size=(W,H)=>{T.W=W;T.H=H;T.v=H>W;T.u=T.v?W/1080:H/1080;const o=T.o=document.createElement('canvas');o.width=W;o.height=H;T.x=o.getContext('2d',{alpha:false});T.x.imageSmoothingQuality='high'};
 T.fonts=async F=>{for(const[u,r]of F){const f=new FontFace('SX',`url(data:font/woff2;base64,${u})`,{weight:'900',style:'italic',unicodeRange:r});await f.load();document.fonts.add(f)}};
 const gh=UP.m5.ghost;UP.m5.ghost=()=>T.hide||gh();const tk=UP.tick;UP.tick=s=>{tk(s);T.dir&&T.dir(s)};
 /* camera: p from, t to, f vertical angle on a wide screen; on a tall one it is opened up; r tilt */
 T.cam=(p,t,f=50,r=0,C=G.cam)=>{const fv=T.v?2*Math.atan(Math.tan(f*PI/360)*(T.vk||1.62))*180/PI:f,q=T.sh;const w=performance&&T.n*1.7||0,sx=q?Math.sin(w*2.1)*q:0,sy=q?Math.sin(w*2.9+1)*q:0;C.position.set(p[0]+sx*.5,p[1]+sy*.5,p[2]);const dx=t[0]-p[0],dz=t[2]-p[2],h=Math.hypot(dx,dz)||1;C.up.set(-dz/h*Math.sin(r),Math.cos(r),dx/h*Math.sin(r));C.lookAt(t[0]+sx,t[1]+sy,t[2]);C.up.set(0,1,0);C.fov=fv;C.aspect=T.W/T.H;C.updateProjectionMatrix();C.updateMatrixWorld()};
 T.fl=(x,z,y)=>G.world.floor(x,z,y);
 /* step the game: n small steps of 1/60 */
 T.step=(n=2,k=1)=>{for(let i=0;i<n;i++)G.step(k/60);const p=G.p;if(!T.arena){G.world.update(p.x,p.z,30);const e=G.cam.position;G.ter.update(e.x,e.y,e.z,25)}};
 T.load=(x,z,s=1.2)=>{const p=G.p;p.car=null;p.x=x;p.z=z;p.vx=p.vz=0;G.world.update(x,z,400,1);p.y=G.world.floor(x,z);for(let i=0;i<Math.round(s*30);i++)G.step(1/30);G.world.update(x,z,400,1);for(let i=0;i<10;i++)G.ter.update(x,p.y+3,z,60)};
 T.sky=(t,w='clear',sea='summer')=>{if(UP.Vn.k!==sea){UP.Vn.set(sea,1);for(let i=0;i<60;i++)G.step(1/30)}G.sky.set(w,1e9);G.sky.t=t;T.tm=t};
 T.car=(k,x,z,yaw,c=[.6,.12,.1],o={})=>{const v=new G.Veh({k,x,z,r:yaw,fix:1,c},900+G.vehs.length);G.vehs.push(v);v.y=v.settle().y;v.fuel=v.V.tank;v.hp=v.V.hp;Object.assign(v,o);return v};
 T.key=(code,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code,bubbles:true}));
 /* ---------- titles ---------- */
 const X=()=>T.x;
 const fit=(s,mw,sz)=>{const x=X();x.font=`italic 900 ${sz}px SX`;const w=Math.max(...s.split('\n').map(l=>x.measureText(l).width));return w>mw?sz*mw/w:sz};
 /* big title: an orange blade passes and leaves the words behind it; letters settle with a small jump */
 T.title=(s,t,d,o={})=>{if(t<0||t>d)return;const x=X(),W=T.W,H=T.H,u=T.u,v=T.v;if(v&&o.vs)s=o.vs;const lines=s.split('\n');let sz=fit(s,(v?.86:o.mw||.80)*W,(o.sz||(v?250:190))*u);const lh=sz*.86,al=o.al||(v?'c':'l');const y0=(v?(o.vy||.20):(o.y||.76))*H-(lines.length-1)*lh*(v?0:1);const inn=oE(cl(t/.42)),out=cl((t-(d-.16))/.16);x.save();x.globalAlpha=1-out;
  lines.forEach((l,i)=>{x.font=`italic 900 ${sz}px SX`;x.textBaseline='alphabetic';const w=x.measureText(l).width,x0=al==='c'?(W-w)/2:W*.055,y=y0+i*lh,ti=t-i*.07;if(ti<0)return;const k=oE(cl(ti/.45)),sk=-.20;
   /* reveal */x.save();x.beginPath();const rx=x0-sz*.3+(w+sz*.6)*k;x.moveTo(x0-sz*.4,y+sz*.25);x.lineTo(rx,y+sz*.25);x.lineTo(rx+sz*.22,y-sz*.85);x.lineTo(x0-sz*.4,y-sz*.85);x.closePath();x.clip();
   x.fillStyle=o.c||'#fff';for(const ps of[0,1]){if(ps){x.shadowBlur=0;x.shadowOffsetY=0;x.shadowColor='rgba(0,0,0,0)'}else{x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=sz*.16;x.shadowOffsetY=sz*.02}let cx=x0;for(let j=0;j<l.length;j++){const cw=x.measureText(l.slice(0,j+1)).width-x.measureText(l.slice(0,j)).width,q=cl((ti-.02*j)/.30),e=oB(q);x.save();x.translate(cx+cw/2,y);x.scale(1,L(1.35,1,e));x.fillText(l[j],-cw/2,0);x.restore();cx+=cw}}x.restore();
   /* blade */const b=cl(ti/.45);if(b<1){const bw=sz*L(.9,.05,b);x.fillStyle=o.ac||'#ff8a1f';x.beginPath();x.moveTo(rx-bw,y+sz*.12);x.lineTo(rx,y+sz*.12);x.lineTo(rx+sz*.17,y-sz*.78);x.lineTo(rx-bw+sz*.17,y-sz*.78);x.closePath();x.fill()}});
  if(o.sub){const t2=t-.22,ssz=fit(o.sub,(v?.84:.8)*W,(v?62:50)*u);if(t2>0){const k=oE(cl(t2/.5));x.font=`italic 900 ${ssz}px SX`;const w=x.measureText(o.sub).width,x0=al==='c'?(W-w)/2:W*.057,y=y0+(lines.length-1)*lh+ssz*1.32;x.globalAlpha*=k;x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=ssz*.4;x.fillStyle=o.ac||'#ffb15a';x.fillText(o.sub,x0+(1-k)*40*u,y);x.shadowBlur=0}}x.restore()};
 /* quiet film text in the middle */
 T.calm=(s,t,d,o={})=>{if(t<0||t>d)return;const x=X(),W=T.W,H=T.H,u=T.u,v=T.v;const a=ss(0,.55,t)*(1-ss(d-.35,d,t)),lines=(v&&o.vs||s).split('\n');const sz=fit(lines.join('\n'),.84*W,(o.sz||(v?170:150))*u);x.save();x.globalAlpha=a;x.textAlign='center';x.textBaseline='alphabetic';x.font=`italic 900 ${sz}px SX`;x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=sz*.25;const k=1+.035*t;lines.forEach((l,i)=>{x.save();x.translate(W/2,(o.y||.54)*H+(i-(lines.length-1)/2)*sz*.95);x.scale(k,k);x.fillText(l,0,0);x.restore()});x.restore()};
 T.fill=(c,a)=>{if(a<=0)return;const x=X();x.save();x.globalAlpha=cl(a);x.fillStyle=c;x.fillRect(0,0,T.W,T.H);x.restore()};
 T.bars=k=>{if(k<=0||T.v)return;const x=X(),h=T.H*.115*k;x.fillStyle='#000';x.fillRect(0,0,T.W,h);x.fillRect(0,T.H-h,T.W,h)};
 T.shade=(a=.5)=>{const x=X(),g=x.createLinearGradient(0,T.v?0:T.H,0,T.v?T.H*.42:T.H*.45);g.addColorStop(0,`rgba(4,6,12,${a})`);g.addColorStop(1,'rgba(4,6,12,0)');x.fillStyle=g;x.fillRect(0,0,T.W,T.H)};
 /* one picture: the game, then the titles */
 T.shoot=(n,i,q=.94)=>{const s=T.S[n];T.n=i;T.i=i;const t=i/30;s.step(i,t);G.render();const x=T.x;const z=s.zoom?s.zoom(t):1;x.filter=s.fx||'none';if(z!==1){const w=T.W*z,h=T.H*z;x.drawImage(c,(T.W-w)/2,(T.H-h)/2,w,h)}else x.drawImage(c,0,0,T.W,T.H);x.filter='none';s.over&&s.over(t,s.len/30);return T.o.toDataURL('image/jpeg',q)};
 T.mark=(k,o)=>T.ev.push([T.cur,T.i/30,k,o]);
 document.getElementById('msg')&&(document.getElementById('msg').style.display='none');
 T.off=()=>{const p=G.p;p.w={};p.cur='fist';G.p.hp=100};T.off();
})();
