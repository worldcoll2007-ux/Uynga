/* ===== Арена: гэрэл, тамирчдыг зурах (ясны хүснэгт, өмсгөл, арьс, сүүдэр, тусгал) ===== */
{
 const S2=UP.S2,{D,W,ROWS,NB}=S2,PR=96,G3=B.GLSL3;
 /* ---------- бүх материалд нийтлэг гэрэл ---------- */
 const L=S2.L={uKd:{value:new B.Vector3(.16,.95,.26).normalize()},uKc:{value:new B.Color(2.5,2.42,2.28)},uFd:{value:[new B.Vector3(-.72,.52,.46).normalize(),new B.Vector3(.74,.50,-.45).normalize(),new B.Vector3(.10,.55,-.83).normalize()]},uFc:{value:[new B.Color(.62,.68,.80),new B.Color(.78,.72,.62),new B.Color(.46,.52,.66)]},uAt:{value:new B.Color(.42,.45,.52)},uAb:{value:new B.Color(.40,.31,.21)},tSh:{value:null},uShM:{value:new B.Matrix4()},uShS:{value:1/2048},uEye:{value:new B.Vector3},uFlip:{value:0},uTm:{value:0},tNz:{value:null},uHz:{value:new B.Vector4(0,0,0,0)}};
 S2.GL=`precision highp float;precision highp sampler2DShadow;
 uniform vec3 uKd,uKc,uFd[3],uFc[3],uAt,uAb,uEye;uniform sampler2DShadow tSh;uniform mat4 uShM;uniform float uShS,uFlip,uTm;uniform sampler2D tNz;
 float shd(vec3 p,vec3 n,float r){vec4 q=uShM*vec4(p+n*.018,1.);vec3 c=q.xyz*.5+.5;if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>=1.)return 1.;c.z-=.0006;vec2 o=vec2(r*uShS,0.);float s=texture(tSh,vec3(c.xy+vec2(-.94,-.40)*o.x,c.z))+texture(tSh,vec3(c.xy+vec2(.94,.31)*o.x,c.z))+texture(tSh,vec3(c.xy+vec2(-.09,.93)*o.x,c.z))+texture(tSh,vec3(c.xy+vec2(.34,-.99)*o.x,c.z));return s*.25;}
 vec3 amb(vec3 n){return mix(uAb,uAt,n.y*.5+.5);}
 float ggx(vec3 n,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r,nh=max(dot(n,h),0.),nl=max(dot(n,l),0.),nv=max(dot(n,v),.05),d=nh*nh*(a*a-1.)+1.,k=(r+1.)*(r+1.)*.125,vh=max(dot(v,h),0.);return a*a/(3.1416*d*d)*nl/((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.)*(.04+.96*pow(1.-vh,5.));}
 `;
 /* шуугианы зураг: r зөөлөн үүл, g нарийн, b атираа, a цагаан шуугиан */
 S2.noise=()=>{if(L.tNz.value)return;const n=256,d=new Uint8Array(n*n*4),R=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})(),lay=p=>{const g=Float32Array.from({length:p*p},R);return(x,y)=>{const u=x*p/n,v=y*p/n,i=u|0,j=v|0,f=u-i,h=v-j,a=f*f*(3-2*f),b=h*h*(3-2*h),q=(I,J)=>g[(J%p)*p+I%p];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}},l=[4,8,16,32,64,128].map(lay),f=[5,11,23].map(lay);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k]=255*(l[0](x,y)*.42+l[1](x,y)*.27+l[2](x,y)*.17+l[3](x,y)*.09+l[4](x,y)*.05);d[k+1]=255*(l[4](x,y)*.5+l[5](x,y)*.5);const w=f[0](x,y)*.62+f[1](x,y)*.28+f[2](x,y)*.10;d[k+2]=255*(1-Math.abs(2*w-1));d[k+3]=255*R()}
  const t=new B.DataTexture(d,n,n);t.wrapS=t.wrapT=B.RepeatWrapping;t.magFilter=B.LinearFilter;t.minFilter=B.LinearMipmapLinearFilter;t.generateMipmaps=!0;t.anisotropy=4;t.needsUpdate=!0;L.tNz.value=t};

 /* ---------- ясаар хөдөлгөх оройн код ---------- */
 const SKV=`uniform highp sampler2D tB;in vec4 pa,aN,aI,aW;in float aR;uniform vec3 uLo,uSz;
 mat3x4 bn(int r){mat3x4 m=mat3x4(0.);for(int i=0;i<4;i++){float w=aW[i];if(w>0.){int b=int(aI[i]+.5)*3;m+=mat3x4(texelFetch(tB,ivec2(b,r),0),texelFetch(tB,ivec2(b+1,r),0),texelFetch(tB,ivec2(b+2,r),0))*w;}}return m;}`;
 const VS=`${SKV}in vec4 aM;uniform vec3 uEye;out vec3 vP,vN,vR;out vec4 vI;flat out vec4 vA,vB,vC,vS;
 void main(){int r=int(aR+.5);mat3x4 m=bn(r);vec3 p=pa.xyz*uSz+uLo;float mt=floor(aM.x*255./30.+.5);vec4 S=texelFetch(tB,ivec2(${PR},r),0);int fl=int(S.w+.5);if(mt>5.5&&(fl&16)==0)p=vec3(0.);
  vec4 q=vec4(p,1.);vP=q*m;vN=aN.xyz*mat3(m[0].xyz,m[1].xyz,m[2].xyz);vR=p;vI=vec4(mt,floor(aM.y*255./50.+.5),aM.zw);vS=S;
  int a=mt<.5?${PR}:mt<1.5?${PR+1}:mt<2.5?${PR+4}:mt<4.5?${PR+5}:mt<5.5?${PR+7}:${PR+8};vA=texelFetch(tB,ivec2(a,r),0);vB=texelFetch(tB,ivec2(mt<2.5?${PR+2}:mt<4.5?${PR+6}:${PR+3},r),0);vC=texelFetch(tB,ivec2(mt<.5?${PR+8}:${PR+3},r),0);
  vS.w=aN.w;vA.w=mt<.5?S.w:vA.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
 const FS=`${S2.GL}uniform sampler2D tNum;uniform float uDet;in vec3 vP,vN,vR;in vec4 vI;flat in vec4 vA,vB,vC,vS;out vec4 o;
 vec2 cell(float c,vec2 u){float i=floor(c+.5);return (vec2(mod(i,8.),floor(i/8.))+clamp(u,.01,.99))/vec2(8.,4.);}
 void main(){vec3 V=uEye-vP;float dz=length(V);V/=dz;bool ff=gl_FrontFacing!=(uFlip>.5);vec3 n=normalize(vN);if(!ff)n=-n;float mt=floor(vI.x+.5),rg=floor(vI.y+.5),t=vI.z,e=vI.w,ao=vS.w;vec3 c=vA.rgb;float ro=.8,sp=1.,sk=0.,wr=.12,sh=0.;vec3 p=vR;int fl=int(vA.w+.5);
  if(mt<.5){sk=1.;ro=.44;float ln=rg>2.5?.32:.0;bool on=rg==1.?(fl&1)!=0&&t>.24&&t<.955:rg==2.?(fl&2)!=0&&t>.24&&t<.955:rg==3.?(fl&4)!=0:rg==4.?(fl&8)!=0:false;bool wb=(rg==1.&&(fl&64)!=0||rg==2.&&(fl&128)!=0)&&t>.875&&t<.945;
   vec2 u=vec2(atan(p.z+.02,p.y-1.2)*.5+p.x,p.y*1.3+p.x*.7);vec3 z=texture(tNz,u*1.7).rgb;
   if(on||wb){c=vC.rgb;sk=0.;ro=.72;sh=.5;n=normalize(n+(z-.5)*.12);if(wb)n=normalize(n+vec3(0.,sin(t*900.)*.25,0.));}
   else{float f=texture(tNz,u*7.).g-.5;c*=1.+(z.r-.5)*.22+f*.10*uDet;c=mix(c,c*vec3(1.05,.86,.80),smoothstep(.62,.45,abs(t-.5)*0.+abs(z.b-.5))*.0);ro=.40+(z.r-.5)*.22+f*.18*uDet;if(rg>2.5&&t>.24&&t<.32)c*=vec3(1.02,.90,.86);if(e<.99&&t>.9){float q=e*.2;c*=mix(vec3(1.),vec3(1.06,.90,.86),smoothstep(.155,.19,q)*.7);}n=normalize(n+f*.05*uDet);}}
  else if(mt<1.5||mt<2.5){vec2 u=mt<1.5?vec2(p.x+p.z*.6*sign(p.x),p.y):vec2(p.z+abs(p.x)*.5,p.y);vec3 z=texture(tNz,u*vec2(2.1,1.25)).rgb,z2=texture(tNz,u*vec2(2.1,1.25)+vec2(.011,0.)).rgb,z3=texture(tNz,u*vec2(2.1,1.25)+vec2(0.,.011)).rgb;vec2 g=vec2(z.b-z2.b,z.b-z3.b)*(mt<1.5?1.05:1.5);vec3 tx=normalize(cross(vec3(0.,1.,0.),n)+1e-4);n=normalize(n+tx*g.x+vec3(0.,1.,0.)*g.y);ro=.62;sh=1.;ao*=.80+.30*z.b;
   float m=sin(u.x*1900.)*sin(p.y*1900.);c*=1.+m*.05*uDet;
   if(mt<1.5){float sd=smoothstep(.052,.049,abs(p.z+.004))*step(p.y,1.46);c=mix(c,vB.rgb,sd);float pi=smoothstep(.0035,.0018,abs(abs(p.z+.004)-.0525))*step(p.y,1.46);c=mix(c,vC.rgb,pi);if(e<.23)c=vB.rgb;if(e<.15)c=vC.rgb;if(e<.05)c=vB.rgb;
    bool bk=p.z<0.;vec2 q=bk?vec2(-p.x/.34+.5,(p.y-1.165)/.36):vec2(p.x/.30+.5,(p.y-1.205)/.30);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&sd<.5){vec4 k=texture(tNum,cell(bk?vA.w:vB.w,q));c=mix(c,vC.rgb,k.g);c=mix(c,mix(vB.rgb,vec3(.93),step(.5,vC.w)),k.r);ro=mix(ro,.42,k.r);}}
   else{float sd=smoothstep(.050,.047,abs(p.z-.002))*step(.10,abs(p.x));c=mix(c,vB.rgb,sd);c=mix(c,vC.rgb,smoothstep(.0035,.0018,abs(abs(p.z-.002)-.0505))*step(.10,abs(p.x)));if(p.y<.622)c=vB.rgb;if(p.y<.6135)c=vC.rgb;if(p.y>1.070){c=vB.rgb;n=normalize(n+vec3(0.,sin(p.y*1500.)*.35,0.));}
    if(p.x>.02&&p.z>0.){vec2 q=(vec2(p.x-.115,p.y-.70))/.036;float d=abs(q.x)*.9+abs(q.y)*.55;c=mix(c,vC.rgb,step(d,1.)*step(.62,d)+step(length(q+vec2(0.,.15)),.30));}}
   if(!ff){c*=.55;ao*=.6;}}
  else if(mt<3.5){vec2 f=vec2(abs(p.x)-.096,t);ro=.5;sh=.2;c=vA.rgb;if(t>.80)c=vB.rgb;if(t<.24&&p.y<.112)c=vB.rgb;float cv=abs(f.x);bool top=t>.36&&t<.68&&cv<.020&&p.y>.055;if(top){c=mix(vA.rgb*.8,vC.rgb,step(.5,fract(t*24.)));n=normalize(n+vec3(0.,0.,cos(t*24.*6.283)*.35));}
   float s=(p.y-.040)/.062,h=abs(s-.5);if(s>0.&&s<1.&&!top){float a=t-.40-h*.16;if(a>0.&&a<.055||a>.085&&a<.120)c=vC.rgb;}if(p.y<.046)c=mix(c,vec3(.92),.92);if(p.y>.152)c=vB.rgb;float z=texture(tNz,vec2(p.z*4.,p.y*5.+p.x*3.)).g;n=normalize(n+(z-.5)*.10*uDet);}
  else if(mt<4.5){c=mix(vec3(.90),vB.rgb,step(p.y,.012));ro=.55;}
  else if(mt<5.5){ro=.9;sh=.4;n=normalize(n+vec3(0.,sin(p.y*760.)*.16*uDet,0.));if(p.y>.262&&p.y<.274||p.y>.280&&p.y<.288)c=vC.rgb;}
  else{ro=.66;c*=.9;n=normalize(n+vec3(0.,sin(p.y*330.)*.10,0.));}
  float kl=dot(n,uKd),s0=shd(vP,n,1.6);vec3 dif=vec3(0.),spc=vec3(0.);
  if(sk>.5){vec3 w=vec3(.34,.16,.10);dif+=uKc*max(vec3(0.),(kl+w)/(1.+w))*mix(vec3(.10,.03,.02),vec3(1.),s0);}else dif+=uKc*max(0.,(kl+wr)/(1.+wr))*s0;spc+=uKc*ggx(n,V,uKd,ro)*s0;
  for(int i=0;i<3;i++){float d=dot(n,uFd[i]);dif+=uFc[i]*(sk>.5?max(vec3(0.),(d+vec3(.30,.15,.10))/1.2):vec3(max(0.,(d+.1)/1.1)));spc+=uFc[i]*ggx(n,V,uFd[i],ro);}
  float nv=max(dot(n,V),0.),fr=pow(1.-nv,4.);dif+=amb(n)*ao;vec3 col=c*dif*(.55+.45*ao)*.3183*1.35;col+=spc*(sk>.5?1.15:.55)*(.4+.6*ao);col+=amb(reflect(-V,n))*fr*(sk>.5?.16:.05+.12*sh)*ao*(sk>.5?vec3(1.):c+.15);
  o=vec4(col,1.);}`;
 const HV=`${SKV}in vec2 aU;uniform vec3 uEye;out vec3 vP,vN,vR;out vec2 vU;flat out vec4 vA,vC;out float vO;void main(){int r=int(aR+.5);mat3x4 m=bn(r);vec3 p=pa.xyz*uSz+uLo;vec4 q=vec4(p,1.);vP=q*m;vN=aN.xyz*mat3(m[0].xyz,m[1].xyz,m[2].xyz);vR=p;vU=aU;vA=texelFetch(tB,ivec2(${PR+9},r),0);vC=texelFetch(tB,ivec2(${PR+8},r),0);vO=texelFetch(tB,ivec2(${PR},r),0).w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
 const HF=`${S2.GL}uniform sampler2D tHd;uniform float uDet;in vec3 vP,vN,vR;in vec2 vU;flat in vec4 vA,vC;in float vO;out vec4 o;
 void main(){vec3 V=uEye-vP;float dz=length(V);V/=dz;vec3 n=normalize(vN);vec3 c=texture(tHd,vU).rgb;c=pow(c,vec3(2.2));vec2 dx=dFdx(vU),dy=dFdy(vU);float l0=dot(c,vec3(.3,.6,.1));
  float hr=1.-smoothstep(.020,.060,l0);hr*=step(1.765,vR.y+(-vR.z)*.35);vec3 px=dFdx(vP),py=dFdy(vP);float hx=dot(pow(texture(tHd,vU+dx).rgb,vec3(2.2)),vec3(.3,.6,.1))-l0,hy=dot(pow(texture(tHd,vU+dy).rgb,vec3(2.2)),vec3(.3,.6,.1))-l0;vec3 r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 g=sign(dt)*(clamp(hx,-.1,.1)*r1+clamp(hy,-.1,.1)*r2)*.008*uDet;n=normalize(max(abs(dt),1e-7)*n-g);
  c*=mix(vA.rgb,vec3(1.),hr);float y=vR.y-1.742;int fl=int(vO+.5);bool band=(fl&32)!=0&&y>.108-(vR.z-.03)*-.10&&y<.142-(vR.z-.03)*-.10;float ro=mix(.42,.55,hr),ao=smoothstep(-.10,.02,y)*.6+.4;ao*=mix(1.,.72,smoothstep(.02,-.02,vR.z)*smoothstep(.06,.0,y));if(band){c=vC.rgb;ro=.8;n=normalize(n+vec3(0.,sin(y*900.)*.12,0.));}
  float kl=dot(n,uKd),s0=shd(vP,n,1.4);vec3 w=mix(vec3(.34,.16,.10),vec3(.1),hr),dif=uKc*max(vec3(0.),(kl+w)/(1.+w))*mix(vec3(.10,.03,.02)*(1.-hr),vec3(1.),s0),spc=uKc*ggx(n,V,uKd,ro)*s0;for(int i=0;i<3;i++){float d=dot(n,uFd[i]);dif+=uFc[i]*max(vec3(0.),(d+vec3(.30,.15,.10))/1.2);spc+=uFc[i]*ggx(n,V,uFd[i],ro);}
  float fr=pow(1.-max(dot(n,V),0.),4.);dif+=amb(n)*ao;vec3 col=c*dif*(.55+.45*ao)*.3183*1.35+spc*mix(1.05,.7,hr)*(.4+.6*ao)+amb(reflect(-V,n))*fr*.14*ao;o=vec4(col,1.);}`;
 const DV=`${SKV}in vec4 aM;void main(){int r=int(aR+.5);mat3x4 m=bn(r);vec3 p=pa.xyz*uSz+uLo;gl_Position=projectionMatrix*viewMatrix*vec4(vec4(p,1.)*m,1.);}`;

 /* ---------- тоног: бүх тамирчныг нэг дор зурна ---------- */
 class Crew{constructor(){const h=D.h;S2.noise();this.a=new Float32Array(W*ROWS*4);const t=this.t=new B.DataTexture(this.a,W,ROWS,B.RGBAFormat,B.FloatType);t.minFilter=t.magFilter=B.NearestFilter;t.needsUpdate=!0;
   const cv=this.cv=document.createElement("canvas");cv.width=2048;cv.height=1024;this.x=cv.getContext("2d");const nt=this.nt=new B.CanvasTexture(cv);nt.flipY=!0;nt.anisotropy=8;nt.generateMipmaps=!0;nt.minFilter=B.LinearMipmapLinearFilter;
   const U={tB:{value:t},uLo:{value:new B.Vector3(...h.lo)},uSz:{value:new B.Vector3(...h.sz)},tNum:{value:nt},tHd:{value:null},uDet:{value:1},...L};this.U=U;const im=new Image;im.onload=()=>{const q=new B.Texture(im);q.flipY=!1;q.anisotropy=8;q.generateMipmaps=!0;q.minFilter=B.LinearMipmapLinearFilter;q.needsUpdate=!0;U.tHd.value=q};im.src=URL.createObjectURL(new Blob([D.at(Uint8Array,h.headtex)],{type:"image/webp"}));
   const mk=(v,f,o)=>new B.ShaderMaterial({glslVersion:G3,uniforms:U,vertexShader:v,fragmentShader:f,side:B.DoubleSide,...o});this.mb=mk(VS,FS);this.mh=mk(HV,HF,{side:B.FrontSide});this.mhr=mk(HV,HF,{side:B.BackSide});this.md=mk(DV,"precision highp float;out vec4 o;void main(){o=vec4(1.);}");
   const geo=(m,hd)=>{const g=new B.BufferGeometry,st=hd?24:24,b=D.at(Uint8Array,m.v),ib=(T,off,n,nr)=>{const e=T.BYTES_PER_ELEMENT,x=new B.InterleavedBuffer(new T(b.buffer,b.byteOffset,b.byteLength/e),st/e);return new B.InterleavedBufferAttribute(x,n,off/e,nr)};g.setAttribute("pa",ib(Uint16Array,0,4,!0));g.setAttribute("aN",ib(Int8Array,8,4,!0));g.setAttribute("aI",ib(Uint8Array,12,4,!1));g.setAttribute("aW",ib(Uint8Array,16,4,!0));hd?g.setAttribute("aU",ib(Uint16Array,20,2,!0)):g.setAttribute("aM",ib(Uint8Array,20,4,!0));g.setIndex(new B.BufferAttribute(D.at(Uint16Array,m.i),1));return g};
   this.gb=h.lod.map(m=>geo(m));this.gh=h.heads.map(l=>l.map(m=>geo(m,1)));this.sets={};this.n=0}
  /* зорилго бүрд (дэлгэц, сүүдэр, тусгал) өөрийн багц */
  set(k,scene,kind){const s={k,kind,L:[],H:[],g:new B.Group};const ins=(g,m)=>{const q=new B.InstancedBufferGeometry;for(const a in g.attributes)q.setAttribute(a,g.attributes[a]);q.setIndex(g.index);const r=new B.InstancedBufferAttribute(new Float32Array(ROWS),1);r.setUsage(B.DynamicDrawUsage);q.setAttribute("aR",r);q.instanceCount=0;const e=new B.Mesh(q,m);e.frustumCulled=!1;e.matrixAutoUpdate=!1;s.g.add(e);return{e,r,q,n:0}};
   for(const g of this.gb)s.L.push(ins(g,kind==="d"?this.md:this.mb));for(const l of this.gh)s.H.push(l.map(g=>ins(g,kind==="d"?this.md:kind==="r"?this.mhr:this.mh)));scene.add(s.g);return this.sets[k]=s}
  /* мөр r: өмсгөл */
  dress(r,o){const a=this.a,p=(i,c,w)=>{const k=(r*W+PR+i)*4,q=new B.Color(c);a[k]=q.r;a[k+1]=q.g;a[k+2]=q.b;a[k+3]=w};const sk=new B.Color(o.skin),hd=o.head||0,bs=D.h.skin[hd],b=new B.Color(`rgb(${bs.join()})`);p(0,sk,o.fl||0);p(1,o.c1,r*2);p(2,o.c2,r*2+1);p(3,o.c3,o.wn?1:0);p(4,o.c4||o.c1,0);p(5,o.s1||"#f2f2f2",0);p(6,o.s2||o.c1,0);p(7,o.so||"#f4f4f4",0);p(8,o.ac||"#f4f4f4",0);const k=(r*W+PR+9)*4;a[k]=Math.min(1.6,sk.r/b.r);a[k+1]=Math.min(1.6,sk.g/b.g);a[k+2]=Math.min(1.6,sk.b/b.b);a[k+3]=0;this.print(r,o);this.t.needsUpdate=!0;return o}
  print(r,o){const x=this.x,cell=(i,f)=>{x.save();x.translate((i%8)*256,(3-(i/8|0))*256);x.beginPath();x.rect(0,0,256,256);x.clip();x.fillStyle="#000";x.fillRect(0,0,256,256);x.textAlign="center";x.lineJoin="round";f();x.restore()},tx=(s,px,y,w,ow,sq=1)=>{x.save();x.translate(128,y);x.font=`900 ${px}px "Arial Narrow","Roboto Condensed",Impact,"Helvetica Neue",sans-serif`;const m=x.measureText(s).width,k=Math.min(sq,w/m);x.scale(k,1);x.lineWidth=ow;x.strokeStyle="#0f0";x.strokeText(s,0,0);x.globalCompositeOperation="lighter";x.fillStyle="#f00";x.fillText(s,0,0);x.restore()};
   cell(r*2,()=>{o.name&&tx(o.name.toUpperCase(),44,46,232,7);tx(String(o.num??0),196,226,210,13,1.05)});cell(r*2+1,()=>{o.team&&tx(o.team.toUpperCase(),62,82,240,8);tx(String(o.num??0),128,214,170,10,1.1)});this.nt.needsUpdate=!0}
  begin(){for(const k in this.sets){const s=this.sets[k];for(const q of s.L)q.n=0;for(const l of s.H)for(const q of l)q.n=0}}
  add(r,hd,lod){for(const k in lod){const s=this.sets[k],l=lod[k];if(!s||l<0)continue;const q=s.L[l];q.r.array[q.n++]=r;const p=s.H[hd][Math.min(2,l)];p.r.array[p.n++]=r}}
  end(){for(const k in this.sets){const s=this.sets[k],f=q=>{q.q.instanceCount=q.n;q.e.visible=q.n>0;if(q.n){q.r.clearUpdateRanges&&q.r.clearUpdateRanges();q.r.needsUpdate=!0}};s.L.forEach(f);s.H.forEach(l=>l.forEach(f))}this.t.needsUpdate=!0}
 }
 S2.Crew=Crew;
}
