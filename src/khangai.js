/* ===== Хангай: ChatGPT-ээр хийлгэсэн хувилбараас авсан зүйлс (мөрний хамгаалалт, машины тоноглол, замын шон, уралдаан) ===== */
{
 const st=document.createElement("style");st.textContent=`:root{--mint:#79e5cf}
#rally{left:calc(14px + var(--sl));top:calc(178px + var(--st));width:190px;background:var(--gl);padding:7px 11px;border-left:3px solid var(--mint);border-radius:8px}
#rally strong{font-size:14px;letter-spacing:.04em;color:#9df4de}#rally small{display:block;margin-top:2px;font-size:12px;color:#d9e6e8}#rally b{float:right;font-size:16px;font-variant-numeric:tabular-nums}#rally i{display:block;height:3px;background:#79e5cf;margin-top:6px;transform-origin:left}
#rally:not([hidden])~#quest{display:none}
#bearing{display:flex;align-items:center;gap:8px;top:calc(10px + var(--st));left:50%;transform:translateX(-50%);background:var(--gl);padding:5px 12px;border-radius:12px;font-weight:700;font-size:14px}#bearing svg{width:18px;height:18px;color:var(--ochre)}body.m5 #bearing,#boss:not([hidden])~#bearing{display:none}
.gv #gimg{touch-action:pan-y;cursor:grab}#turncar{position:absolute;right:10px;top:10px;display:flex;gap:5px}#turncar button{width:42px;height:38px;background:rgba(7,19,22,.68);border:1px solid var(--line);border-radius:9px;font-size:22px}
.gn{pointer-events:none;max-width:calc(100% - 110px);text-shadow:0 1px 5px #000}.g2b{display:flex;gap:6px;margin-top:6px}.g2b button{flex:1;min-width:0;padding:9px 6px!important;font-size:13px!important}#trial{border-color:#73d9cd;color:#9eecdf}#trim{color:#ffc37d;border-color:rgba(255,195,125,.5)}
@media(max-height:480px) and (orientation:landscape){.g2b button{padding:7px 4px!important;font-size:12px!important}.g2b{margin-top:5px}#rally{top:calc(47px + var(--st));left:50%;transform:translateX(-50%);width:170px;padding:4px 10px}#rally strong{display:none}#rally small{margin:2px 0 0}.gs .sbar{margin-bottom:3px}}`;document.head.append(st);
 mt("hud").insertAdjacentHTML("beforeend",'<div id="rally" hidden><b></b><strong>ХАНГАЙН ЗАМ</strong><small></small><i></i></div><div id="bearing" hidden><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 20 21 12 17 4 21Z"/></svg><span></span></div>');
 // One shared atlas and geometry per attachment. Each piece follows the same
 // final blended bone transform as the skinned body.
 const carbon=A("#232a2d"),rubber=A("#141a1c"),steel=A("#90969a"),orange=A("#ef7133"),ivory=A("#e8e2c9"),pine=A("#385055"),tan=A("#9b744b"),glass=A("#244554");
 const gear=(key,side)=>{
   const g=new ft,box=(x,y,z,w,h,d,c)=>g.box(x,y-h/2,z,w,h,d,{c}),tube=(x,y,z,r,h,c)=>g.cyl(x,y,z,r,r,h,10,{c});
   if(key==="shell"){
     g.rings([[.394,.125,.093,pine,0,-.012],[.419,.177,.135,carbon,0,-.02],[.45,.185,.14,orange,0,-.02],[.47,.183,.141,orange,0,-.02],[.493,.157,.128,tan,0,-.017],[.51,.135,.116,orange,0,-.005],[.535,.115,.102,carbon,0,.005],[.55,.104,.096,rubber,0,.006]],28,{t:R.cloth});
     for(const s of [-1,1]){
       box(.067*s,.41,.122,.006,.104,.009,ivory);
       box(.067*s,.352,.124,.011,.023,.012,steel);
       box(.166*s,.034,0,.067,.083,.168,carbon);
       box(.197*s,.05,0,.012,.029,.135,rubber);
       box(.203*s,.045,.015,.007,.023,.035,tan);
     }
     box(0,.021,.133,.214,.041,.024,rubber);box(0,.02,.151,.055,.042,.018,steel);
     box(0,.02,.163,.036,.023,.006,carbon);
   }
   if(key==="guard"){
    for(const y of [-.075,-.156])g.rings([[y-.014,.081,.08,carbon],[y+.015,.081,.08,rubber]],14);
    g.ball(0,-.083,.061,.066,.105,.036,carbon,0,12,9);
    g.ball(0,-.073,.083,.052,.073,.022,pine,0,10,8);
    for(let i=-1;i<2;i++)box(0,-.075+i*.022,.104,.067,.005,.004,rubber);
    box(side*.055,-.055,.08,.008,.035,.008,orange)
   }
   if(key==="yoke"){/* хар куртикийн мөрний нөхөөс */
   for(const s of [-1,1])g.ball(.120*s,.536,-.016,.056,.030,.058,A("#14161c"),R.cloth,14,8);
  }
  return g.build()
 };
 const dress=UP.dress;
 UP.dress=()=>{
  dress();const r=M.rig;if(!r)return;
  if(!r.extras)r.extras=[["torso","shell","armor"],["shL","guard","armor",1],["shR","guard","armor",-1],["torso","yoke","yoke"]].map(([bone,key,option,side])=>{
   const m=new B.Mesh(gear(key,side),r.em);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;m.frustumCulled=false;
   (r.p[bone]||(r.p[bone]=[])).push(m);return {m,option}
  });
  const f=Object.assign({l:"me",armor:0},zt.fit);f.yoke=f.l==="gan"&&!f.armor;
  for(const {m,option} of r.extras)if(f[option]){if(!m.parent)r.g.add(m)}else m.removeFromParent();
 };
 // One draw call per visible body kit, shared between the road and garage.
 const extras=new Map;
 const hardware=(k,kit)=>{
   const id=k+kit;if(extras.has(id))return extras.get(id);
   const t=sc[k],v=wr[k],g=new ft;
   const box=(x,y,z,w,h,d,c)=>g.box(x,y-h/2,z,w,h,d,{c});
   const W=v.hw,L=v.len/2,H=v.h;
   if(k==="moto"){
    for(const s of [-1,1]){box(.262*s,.67,-.51,.19,.29,.39,pine);box(.262*s,.825,-.51,.204,.042,.41,carbon);box(.262*s,.703,-.71,.132,.038,.012,orange)}
   }else if(kit===1){
    const Z=k==="truck"?1.45:k==="van"||k==="bus"?-.33:-.53,D=k==="truck"?.72:1.46;
    const h=Math.max(...t.roof.map(p=>p[1]))+.1;
    for(const s of [-1,1]){
      const x=s*W*.645;
      box(x,h,Z,.055,.054,D+.13,carbon);box(x,h+.11,Z,.035,.03,D+.13,steel);
      for(const u of [-1,1]){box(x,h-.074,Z+D*.33*u,.065,.176,.073,rubber);box(x,h+.062,Z+D*.49*u,.028,.12,.028,carbon)}
      box(s*(W+.016),t.sill+.022,0,.14,.055,v.wb*.63,rubber);
      box(s*(W+.084),t.sill+.023,0,.01,.025,v.wb*.63,steel);
      for(let j=0;j<6;j++)box(s*(W+.032),t.sill+.054,(j-2.5)*.21,.082,.009,.04,carbon)
    }
    for(let j=0;j<7;j++)box(0,h,Z+D*(j/6-.5),W*1.25,.034,.048,carbon);
    for(let j of [-1,1]){
      const x=j*W*.303;
      box(x,h+.158,Z-.055,W*.54,.251,D*.67,j===1?pine:tan);
      box(x,h+.298,Z-.055,W*.565,.039,D*.69,carbon);
      for(const s of [-1,1])box(x+s*.132,h+.177,Z-.055,.032,.298,D*.7,rubber);
      box(x,h+.18,Z-D*.335-.061,.103,.037,.018,steel);
    }
    box(0,h+.07,Z+D*.51,1.09,.108,.071,carbon);
    for(let j=-6;j<=6;j++)box(j*.079,h+.07,Z+D*.51+.041,.065,.061,.014,ivory);
    for(let s of [-1,1]){
      box(s*.396,t.sill+.195,L+.037,.062,.39,.072,carbon);
      box(s*.28,t.sill+.01,L+.046,.05,.074,.08,orange)
    }
    box(0,t.sill+.38,L+.045,.855,.045,.067,rubber);
    box(0,t.sill+.035,L+.045,1.18,.058,.065,steel)
   }else{
    const z0=-L+.18,h=Zx(t.top,z0,.07);
    for(const s of [-1,1]){
      box(s*W*.57,h+.07,z0,.041,.235,.155,carbon);
      box(s*W*.89,h+.175,z0,.032,.143,.31,carbon);
      box(s*W*.907,h+.189,z0,.008,.022,.267,orange);
      box(s*W,t.sill+.015,.01,.096,.086,v.wb*.64,carbon);
      box(s*(W+.05),t.sill+.012,.01,.012,.021,v.wb*.64,orange);
      for(const offset of [0,.114]){
        const x=s*(W*.68-offset);
        g.cyl(x,t.sill+.103,-L+.095,.057,.061,.19,16,{rx:-Math.PI/2,c:steel});
        g.cyl(x,t.sill+.103,-L+.096,.049,.049,.197,16,{rx:-Math.PI/2,c:carbon})
      }
    }
    g.push(0,h+.173,z0,-.09,0,0).box(0,0,0,W*1.81,.039,.224,{c:carbon}).pop();
    box(0,t.sill+.006,L-.028,1.78*W,.062,.23,carbon);
    box(0,t.sill-.023,L+.084,1.69*W,.014,.017,orange);
    for(let j=-3;j<=3;j++)box(.116*j,t.sill+.009,-L+.025,.018,.108,.173,carbon)
   }
   const geom=g.build();extras.set(id,geom);return geom
 };
 UP.kitType=k=>["gt","saloon","sedan","hyb","hyb2"].includes(k)?2:1;
 const kit=UP.kit;
 UP.kit=v=>{kit(v);const q=v.V.x4?0:v.trim??(v.id%4===1?UP.kitType(v.k):0);
  if(q&&!v.dead&&v.k!=="amb"){const m=new B.Mesh(hardware(v.k,q),v.mat);m.receiveShadow=m.castShadow=true;m.name="equipment";v.b.add(m)}
 };
 UP.hardware=hardware;
 // Permanent roadside detail along the paved sections. The batched geometry
 // uses the same height field as the road. Avoid side streets and driveways.
 let sidePosts,glints;
 const roadDetails=()=>{
  const g=new ft,refs=[];
  for(const way of Zn.filter(w=>w.pv)){
   let travel=0;
   for(let i=1;i<way.p.length-1;i++){
    const [x,z0]=way.p[i],[px,pz]=way.p[i-1],len=$hy(x-px,z0-pz);
    travel+=len;if(len<.01||travel<37)continue;travel=0;
    for(const side of [-1,1]){
     const a=x+(z0-pz)/len*4.64*side,b=z0-(x-px)/len*4.64*side;
     if(ri(a,b).d<4||M.world.bld(a,b)||Ho(a,b,.25))continue;
     const y=wt(a,b);
     g.push(a,y,b,0,Math.atan2(x-px,z0-pz),0);
     g.box(0,-.18,0,.115,.92,.115,{c:ivory}).box(0,.74,0,.118,.23,.12,{c:carbon}).box(0,.97,0,.117,.056,.116,{c:ivory});
     g.box(0,.79,0,.077,.115,.125,{c:orange});g.pop();refs.push(a,y+.85,b)
    }
   }
  }
  if(!refs.length)return;
  sidePosts=new B.Mesh(g.build(),new B.MeshLambertMaterial({vertexColors:true}));
  sidePosts.receiveShadow=true;In.add(sidePosts);
  const geo=new B.BufferGeometry;geo.setAttribute('position',new B.Float32BufferAttribute(refs,3));
  glints=new B.Points(geo,new B.PointsMaterial({color:0xffb362,size:.25,transparent:true,opacity:.55,depthWrite:false,blending:B.AdditiveBlending}));In.add(glints)
 };
 // Windborne seeds in the near field. Alpha fades out at both ends.
 const dustGeo=new B.BufferGeometry(),pts=new Float32Array(240*3);
 for(let i=0;i<pts.length;i++)pts[i]=xi(i,77);
 dustGeo.setAttribute("position",new B.BufferAttribute(pts,3));
 const motes=new B.Points(dustGeo,new B.ShaderMaterial({
   transparent:true,depthWrite:false,blending:B.AdditiveBlending,
   uniforms:{clock:gt.time,amount:{value:0},tone:gt.sc},
   vertexShader:`uniform float clock,amount;varying float opacity;
    void main(){vec3 origin=cameraPosition;origin.y-=1.;
    vec3 drift=vec3(clock*.43+sin(clock*.6+position.z*50.)*.42,sin(clock*.7+position.x*44.)*.45,clock*.2);
    vec3 span=vec3(25.,8.,25.);
    vec3 p=mod(position*span+drift-origin,span)-span*.5;
    vec4 u=viewMatrix*vec4(origin+p,1.);
    float d=length(p);
    opacity=amount*smoothstep(.65,2.5,d)*(1.-smoothstep(6.,12.,d))*smoothstep(.8,3.9,4.-abs(p.y))*(.3+.7*position.z);
    gl_PointSize=clamp((7.+position.x*6.)/max(1.,-u.z),1.,5.);
    gl_Position=projectionMatrix*u;}`,
   fragmentShader:`uniform vec3 tone;varying float opacity;
    void main(){float a=1.-smoothstep(.02,.5,length(gl_PointCoord-.5));
    gl_FragColor=vec4(min(vec3(1.45),tone*.35+vec3(.4,.33,.23)),opacity*a);}`
 }));motes.frustumCulled=false;motes.visible=false;In.add(motes);
 // Split times on the main road, in the original game's coordinates.
 const course=[2,5,8,10,13,15,18,21,24].map(i=>{
   const [x,z]=bu[i],[a,b]=bu[i-1];return {x,z,angle:Math.atan2(x-a,z-b)}
 });
 let trial=null,gate=null;const timeSplit=()=>{if(trial)trial.last=0};document.addEventListener("visibilitychange",timeSplit);
 const timer=ms=>{const t=Math.floor(ms/100);return Math.floor(t/600)+":"+String(Math.floor(t/10)%60).padStart(2,'0')+"."+t%10};
 const rally=mt('rally'),nav=mt("bearing");
 const nextGate=()=>{
   if(!gate){
    gate=new B.Group;
    const arch=new B.MeshBasicMaterial({color:0x79ffda,transparent:true,opacity:.85,depthWrite:false});
    const light=new B.MeshBasicMaterial({color:0x74ffe4,transparent:true,opacity:.12,depthWrite:false,side:B.DoubleSide,blending:B.AdditiveBlending});
    const beam=(x,y,w,h,m)=>{const o=new B.Mesh(new B.BoxGeometry(w,h,.13),m);o.position.set(x,y,0);gate.add(o)};
    for(const s of [-1,1]){
      beam(s*4.3,1.9,.125,4.9,arch);beam(s*4.3,1.9,.52,4.95,light);
      for(let i=0;i<3;i++){
        const m=new B.Mesh(new B.BoxGeometry(.22,.94,.14),arch);
        m.rotation.z=s*.90;m.position.set(.35*s,5.3+i*.54,0);gate.add(m)
      }
    }
    beam(0,4.31,8.72,.1,arch);beam(0,2,8.6,4.5,light);In.add(gate)
   }
   const p=course[trial.index];gate.position.set(p.x,wt(p.x,p.z),p.z);gate.rotation.y=p.angle;gate.visible=true;
   M.wp=p;
 };
 const finish=win=>{
   if(!trial)return;
   if(win){
    const t=trial.ms,old=pn.get("rally_"+trial.car.k),best=!old||t<old;
    if(best)pn.set("rally_"+trial.car.k,t);
    Zs((best?"Шинэ рекорд":"Барианд орлоо")+" · "+timer(t),4);
    ne("Хангайн зам  •  "+trial.car.V.n+"  /  "+timer(Math.min(old||t,t)),6);Et.quest()
   }
   if(course.includes(M.wp))M.wp=trial.prev;
   trial=null;rally.hidden=true;gate.visible=false;nav.hidden=true
 };
 UP.abort=()=>finish(false);
 UP.record=k=>{const t=pn.get("rally_"+k);return t?" · "+timer(t):""};
 UP.racing=()=>!!trial;
 UP.race=(k,col,trim)=>{
   if(trial){finish(false);Wc();ne("Уралдааныг зогсоолоо",3);return}
   if(!M.free||M.net.on||z.dead)return;
   if(z.car){ne("Эхлээд машинаасаа бууна уу",3);Wc();return}
   const v=UP.call(k,col,trim,1);
   if(typeof v==="string"){Wc();ne(v==="space"?"Задгай газар очоод дахин оролдоно уу":"Унаа олдсонгүй",4);return}
   const p=course[0];
   // Approach the starting gate from the west. Keep parked vehicles clear.
   for(let i=0;i<7;i++){
    const x=p.x-16-i*5,b=p.z+(p.x-x)*.044;
    if(M.vehs.some(o=>o!==v&&$hy(o.x-x,o.z-b)<5.6)||Ho(x,b,1.5))continue;
    v.x=x;v.z=b;v.yaw=p.angle;const a=v.settle();v.y=v.gy=a.y;v.pitch=a.p;v.roll=a.r;break
   }
   Wc();UP.tr=UP.cb=null;z.x=v.x;z.z=v.z;z.y=v.y;M.yaw=z.yaw=v.yaw;M.pt=-.12;M.look=0;M.fp=0;
   v.mesh(In,M.atlas);v.place();UP.go=1;try{ap(v)}finally{UP.go=0}
   trial={car:v,prev:M.wp,index:0,ms:0,last:0};nextGate();rally.hidden=false;
   ne("Ногоон хаалгаар гарахад цаг эхэлнэ.",4)
 };
 const tick=UP.tick;
 UP.tick=dt=>{
  tick(dt);
  if(M.state!=="play"){motes.visible=false;return}
  if(!UP.posts){UP.posts=1;roadDetails()}
  if(sidePosts){sidePosts.visible=Math.abs(z.x-520)<1200&&Math.abs(z.z)<1050;glints.visible=sidePosts.visible&&M.sky.night>.28}
  motes.visible=zt.q!=="low"&&Ke.lv<2&&M.sky.night<.7&&gt.rain.value<.2&&gt.snow.value<.2&&!M.world.bld(z.x,z.z)&&!M.scope;
  if(motes.visible)motes.material.uniforms.amount.value=.48*(1-M.sky.night);
  if(trial){
    const q=trial,c=z.car;
    if(z.dead||q.car!==c||c.dead){finish(false);ne("Уралдаан дууслаа",3)}
    else{
      const now=performance.now();if(q.index&&q.last)q.ms+=now-q.last;q.last=now;
      const p=course[q.index],dx=c.x-p.x,dz=c.z-p.z;
      const along=dx*Math.sin(p.angle)+dz*Math.cos(p.angle);
      if(Math.abs(along)<2.7&&Math.abs(dx*Math.cos(p.angle)-dz*Math.sin(p.angle))<5.2){
       q.index++;if(q.index===course.length)finish(true);
       else{nextGate();Et.ui();if(q.index===1)Zs("Гараа",1)}
      }
      if(trial){rally.children[0].textContent=timer(q.ms);rally.children[2].textContent=q.index?"Хаалга "+q.index+" / "+(course.length-1):"Гараанд очих";rally.children[3].style.transform="scaleX("+(q.index/course.length)+")"}
    }
  }
  const tar=trial?course[trial.index]:M.wp;
  nav.hidden=!tar||z.dead||M.scope||UP.wo&&UP.wo();
  if(!nav.hidden){
   const x=tar.x-z.x,y=tar.z-z.z,d=$hy(x,y);
   nav.firstElementChild.style.transform="rotate("+(M.yaw-Math.atan2(x,y))+"rad)";
   nav.lastElementChild.textContent=d>999?(d/1000).toFixed(1)+" км":Math.round(d)+" м"
  }
 };
 const closeGame=Wc;
 Wc=()=>{timeSplit();closeGame()};
 addEventListener("keydown",e=>{
   if(e.repeat||M.state!=="play"||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||"")||e.ctrlKey||e.metaKey||e.altKey||zt.keys&&Object.values(zt.keys).includes(e.code))return;
   if(e.code==="KeyJ"||e.code==="KeyK"){e.preventDefault();ca(e.code==="KeyJ"?"cars":"me")}
 });
}
