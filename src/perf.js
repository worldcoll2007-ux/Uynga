/* ===== Гацалтгүй болгох хэсэг: нэг кадрт огцом ачаалал үүсгэхгүй ===== */
{
 /* Мини газрын зургийг нэг удаа зураад, дараа нь зөвхөн эргүүлж хөдөлгөнө */
 const S=560,mc=document.createElement("canvas");mc.width=mc.height=S;const mx=mc.getContext("2d");let cx=1e9,cz=1e9,ck=0,rm=0;
 UP.mini=(s,t,e,rot)=>{const dx=(z.x-cx)*e,dz=(z.z-cz)*e;if(ck!==e||rm!==M.rm||dx*dx+dz*dz>14400){cx=z.x;cz=z.z;ck=e;rm=M.rm;mx.setTransform(1,0,0,1,0,0);mx.fillStyle="#57492f";mx.fillRect(0,0,S,S);iy(mx,S,S,cx,cz,e,0,1);mx.restore()}
  s.save();s.translate(t/2,t/2);s.rotate(rot);s.drawImage(mc,-S/2-(z.x-cx)*e,-S/2-(z.z-cz)*e);return{X:p=>(p-z.x)*e,Z:p=>(p-z.z)*e,k:e}};
 /* Мини газрын зургийг HUD-ийн бусад ажлаас өөр кадрт зурна */
 const t2=UP.tick;let mt0=0;UP.tick=s=>{t2(s);if(UP.mq&&(mt0-=s)<0){UP.mq=0;mt0=.05;cI()}};

 /* Замын мөр, хашааны зураглал: зурах командыг бичиж аваад өөр цөм дээр зуруулна */
 {const src=`const O=[],X=[];let N=0;const P=[,"setTransform","fillRect","beginPath","moveTo","lineTo","closePath","fill","stroke","save","restore","clip","translate","rotate","arc","rect"],C=[0,6,4,0,2,2,0,0,0,0,0,0,2,1,5,4],S={20:"fillStyle",21:"strokeStyle",22:"globalCompositeOperation",25:"lineCap",26:"lineJoin",23:"lineWidth",24:"globalAlpha"};
onmessage=e=>{const{n,id,r}=e.data;if(N!==n){N=n;for(let i=0;i<2;i++){O[i]=new OffscreenCanvas(n,n);X[i]=O[i].getContext("2d",{willReadFrequently:true})}}const D=[];for(let q=0;q<2;q++){const x=X[q],a=r[q].a,s=r[q].s;for(let i=0;i<a.length;){const c=a[i++];if(c>=20){const v=a[i++];x[S[c]]=c===23||c===24?v:s[v]}else{const k=C[c];k===0?x[P[c]]():k===1?x[P[c]](a[i]):k===2?x[P[c]](a[i],a[i+1]):k===4?x[P[c]](a[i],a[i+1],a[i+2],a[i+3]):k===5?x[P[c]](a[i],a[i+1],a[i+2],a[i+3],a[i+4]):x[P[c]](a[i],a[i+1],a[i+2],a[i+3],a[i+4],a[i+5]);i+=k}}D[q]=x.getImageData(0,0,n,n).data}const u=D[0],d=D[1];for(let p=0;p<u.length;p+=4)u[p+3]=d[p];postMessage({id,b:u.buffer},[u.buffer])}`;
  class Rec{constructor(){this.a=[];this.s=[]}str(c,v){let i=this.s.indexOf(v);i<0&&(i=this.s.push(v)-1);this.a.push(c,i)}}
  ["setTransform","fillRect","beginPath","moveTo","lineTo","closePath","fill","stroke","save","restore","clip","translate","rotate","arc","rect"].forEach((n,i)=>Rec.prototype[n]=function(...v){this.a.push(i+1,...v)});
  for(const [n,c] of[["fillStyle",20],["strokeStyle",21],["globalCompositeOperation",22],["lineCap",25],["lineJoin",26]])Object.defineProperty(Rec.prototype,n,{set(v){this.str(c,v)},get(){return"round"}});
  for(const [n,c] of[["lineWidth",23],["globalAlpha",24]])Object.defineProperty(Rec.prototype,n,{set(v){this.a.push(c,v)}});
  let w=null,job=null,res=null,id=0,t0=0;try{if(typeof OffscreenCanvas==="function"&&new OffscreenCanvas(1,1).getContext("2d")){w=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));w.onmessage=e=>{job&&e.data.id===job.id&&(res=e.data.b)};w.onerror=()=>{w=null;job=null}}}catch(e){w=null}
  UP.nearq=T=>{if(!w)return!1;if(job&&performance.now()-t0>4000){w.terminate();w=null;job=null;return!1}
   if(res){const{h,f,u}=job,b=res;res=null;job=null;const qi=T.q.findIndex(q=>q[1]===h&&q[2]===f);if(qi>=0){T.q.splice(qi,1);const x=T.st.image.data,d=u%Bn,p=u/Bn|0;x.set(new Uint8Array(b));for(let m=0;m<yi;m++)T.d.set(x.subarray(m*yi*4,(m+1)*yi*4),((p*yi+m)*ro+d*yi)*4);T.key[u*2]=h;T.key[u*2+1]=f;T.st.needsUpdate=!0;T.v.set(d*yi,p*yi);T.ren.copyTextureToTexture(T.v,T.st,T.t)}return!0}
   if(!job&&T.q.length){const[,h,f,u]=T.q[T.q.length-1],R=[new Rec,new Rec];T.paint(h,f,null,R);job={h,f,u,id:++id};t0=performance.now();w.postMessage({n:yi,id,r:R.map(q=>({a:new Float64Array(q.a),s:q.s}))})}return!0};UP.nw=()=>!!w}

 /* Бүх шэйдэрийг ачаалах үед бэлдэнэ: бороо орох, чанар солигдох үед зогсохгүй */
 UP.warm=()=>{const P=M.post;if(!P||!P.ok)return;try{for(const k of["mSh","mRf","mAO","mBl","mBr","mDn","mUp"])P[k]&&P.prog(P[k]);const m=P.mF,d=m.defines;for(const v of[{AO:1,SF:1,BL:1},{BL:1},{AO:1,SF:1,BL:1,SS:1},{BL:1,SS:1}]){m.defines=v;P.prog(m)}m.defines=d;P.gl.useProgram(null);dn.resetState()}catch(e){console.warn(e)}};

 /* Утсан дээр: холын жижиг зүйлсийн зурах дуудлагыг цөөлнө */
 if(ss){UP.ph=1;UP.nd=24;UP.fd=75}UP.kd=ss?95:170;
 {const w0=UP.warm;UP.warm=()=>{w0();if(ss&&M.gra)for(const g of M.gra.set)(g.name==="flower"||g.name==="stone")&&(g.R*=.55)}}

 /* Кадрын хугацааны чичиргээг зөөллөнө */
 let sm=1/60,debt=0;UP.dt=e=>{if(e>.12){sm=1/60;debt=0;return .05}sm+=(e-sm)*.18;debt=Math.max(-.05,Math.min(.05,debt+e-sm));const c=debt*.12;debt-=c;return It(sm+c,.004,.05)};

 /* Ачаалал ихсэхэд эхлээд нүдэнд бага мэдэгдэх зүйлээ хөнгөлнө */
 const r1=M.render,B0=ss?.5:1;M.render=()=>{const p=M.pr||1;UP.bp.value=p<.62||zt.q==="low"?0:p<.75?B0*.6:B0;r1()};

 /* Спорт заалд цонх тунгалаг биш тул гадаа харагдахгүй: холын газар, нарны сүүдрийг дэмий зурахгүй */
 const r2=M.render;let far=0,sx=1e9,sz=0,sn=0;
 M.render=()=>{const c=UP.court,p=he.position,q=!!c&&Math.abs(p.x-c.x)<c.hu+.1&&Math.abs(p.z-c.z)<c.hw+.1&&p.y>c.y-.3&&p.y<c.y+6.2;
  if(q!==far>0){q?(far=he.far,he.far=160):(he.far=far,far=0,sx=1e9);he.updateProjectionMatrix()}
  if(q&&Math.abs(z.x-c.x)<c.hu+1&&Math.abs(z.z-c.z)<c.hw+1){if(sn>0&&Math.abs(z.x-sx)+Math.abs(z.z-sz)<6)sn--,dn.shadowMap.needsUpdate=!1;else sx=z.x,sz=z.z,sn=240}
  r2()};
}
