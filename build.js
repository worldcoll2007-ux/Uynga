// Уянга тоглоомын угсрагч: base/original.html + src/ -> public/index.html
const fs=require('fs');const path=require('path');process.chdir(__dirname);
let html=fs.readFileSync('base/original.html','utf8');const a0=html.indexOf('<script>')+8;let js=html.slice(a0,html.indexOf('</script>',a0));let bad=0;
const P=(a,b,n)=>{const c=js.split(a).length-1;if(c!==1){bad=1;console.log('MATCH',c,n||a.slice(0,90))}else js=js.split(a).join(b)};
P('(()=>{var vy=','(()=>{var UP={};var vy=');P('function ap(s){','function ap(s){if(UP.wantEnter(s))return;');
P('function c0(s){','function c0(s){let q=z.car;c00(s);q&&!z.car&&UP.left(q,s)}function c00(s){');
P('he.quaternion.copy(d).multiply(p)}he.updateMatrixWorld()}','he.quaternion.copy(d).multiply(p)}UP.cam(s,i);he.updateMatrixWorld()}');
P('if(M.cl){let S=M.cl;','if(UP.trans(s))return;if(M.cl){let S=M.cl;');
P('crash(t,e){this.hp-=','crash(t,e){UP.crash(this,t,e);this.hp-=');
P('let O=i.len/2-i.hw,Y=i.bike','this._ox=this.vx;this._oz=this.vz;this._in=e;let O=i.len/2-i.hw,Y=i.bike');
P('H.hp-=ct*ct*.5','H.hp-=ct*ct*.5,UP.hit(H,dt,ut,-ct)');
P('gloss:.8})','paint:1,dirt:this.du||(this.du={value:this.story?.25:xi(this.id,3)*.55})})');
P('unmesh(t){this.g&&','unmesh(t){UP.un(this);this.g&&');
P('t.add(this.g),this.place()}','t.add(this.g),UP.kit(this),this.place()}');
P('n.children[0].rotation.x=this.spin})}','n.children[0].rotation.x=this.spin});UP.place(this)}');
P('t.gloss,t.leaf])','t.gloss,t.leaf,t.paint])');
P('${t.leaf?"{vec3 V=normalize(vViewPosition);float b=pow(',`\${t.paint?\`if(vTi>.5&&vTi<1.5){vec3 V=normalize(vViewPosition),Nn=normalize(normal);float nv=clamp(dot(V,Nn),0.,1.),pm=/*PM*/1.,rf=(/*RF*/1.)*(1.-dtK*.85);vec3 Rf=inverseTransformDirection(reflect(-V,Nn),viewMatrix);float fr=.05+.95*pow(1.-nv,5.),az=atan(Rf.x,Rf.z),hz=.03+.07*gN(vec2(az*6.,1.))+.05*gN(vec2(az*19.,4.));
vec3 sk=mix(skH,skT,pow(smoothstep(0.,.7,Rf.y),.6));vec2 q=Rf.xz/(max(Rf.y,0.)+.25);float cc=gN(q*1.6+uT*.006)*.6+gN(q*4.3+uT*.01)*.4;sk=mix(sk,skH*1.35+uSc*.12,smoothstep(.45,.8,cc)*smoothstep(.05,.3,Rf.y)*.65);sk=mix(skH*vec3(.17,.155,.13),sk,smoothstep(hz-.012,hz+.022,Rf.y));
float sd=max(dot(Rf,uSn),0.);outgoingLight=mix(outgoingLight,outgoingLight*mix(1.08,.62,pow(1.-nv,1.6)),pm)*(1.-fr*rf)+rf*(sk*fr*1.15+uSc*(pow(sd,1400.)*10.+pow(sd,70.)*.16)*smoothstep(-.02,.06,uSn.y)*(1.-uSnow*.4));}\`:""}\${t.leaf?"{vec3 V=normalize(vViewPosition);float b=pow(`);
// bodywork: old painted-on boxes at front/rear give way to the sculpted panels
P('if(s==="suv"){for(let X of[-1,1])e.box(X*o*.76','let eR=e;t.old||(e=new ft);if(s==="suv"){for(let X of[-1,1])e.box(X*o*.76');
P('if(t.split&&n.quad(','e=eR;if(t.split&&t.old&&n.quad(');
P('.box(0,0,0,.17,.12,.075,{c:yt,a:1})','.ball(X*-.01,.055,.01,.1,.066,.06,yt,1,14,8)');
P('QR(s),Gb(s),$R(s);','QR(s),Gb(s),$R(s),UP.tick(s);');
P('M.cine.step(s),M.net.step(s);return','M.cine.step(s),M.net.step(s),UP.tick(s);return');
P('let n=_v(t);t.scale=e,','let n=_v(t);UP.pose(this,t,n);t.scale=e,');
P('throw:t.thr,tw:0}','throw:t.thr,tw:0,...UP.body(s)}');
// post pipeline
P('this.mAO=Nc(','this.mSh=Nc(`uniform sampler2D tD;uniform vec2 uS,uM;uniform vec4 uSu;out vec4 o;void main(){vec2 d=(uSu.xy-v)*(.92/20.),u=v+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float s=0.,w=1.;for(int i=0;i<20;i++){vec2 q=(u-uSu.xy)*vec2(uSu.z,1.);float k=step(.999995,texture(tD,min(max(u,0.)*uS,uM)).x)*step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);s+=k*w*exp(-dot(q,q)*5.);w*=.955;u+=d;}o=vec4(vec3(s/14.),1.);}`,{tD:sa(),uS:n,uM:i,uSu:Db()}),this.mAO=Nc(');
P('uniform sampler2D tC,tA,tB;uniform vec2 uS,uM,uE,uE2;uniform vec4 uG,uH;','uniform sampler2D tC,tA,tB,tS;uniform vec2 uS,uM,uE,uE2;uniform vec4 uG,uH,uSf;uniform float uMb;');
P('    #ifdef AO\n     c*=mix(vec3(.10','    if(uMb>.001){vec2 g=(v-.5)*uMb*smoothstep(.16,.62,length((v-vec2(.5,.45))*vec2(1.,1.15)));if(dot(g,g)>1e-7){vec3 m=c;for(int i=1;i<6;i++)m+=t(v-g*float(i)*.5);c=m/6.;}}\n    #ifdef AO\n     c*=mix(vec3(.10');
P('c+=texture(tB,v).rgb*uH.x;\n    #endif','c+=texture(tB,v).rgb*uH.x;\n    #endif\n    #ifdef SF\n     {vec2 e4=uE*4.;c+=uSf.rgb*(texture(tS,v+e4*vec2(.7,.3)).r+texture(tS,v+e4*vec2(-.3,.7)).r+texture(tS,v+e4*vec2(-.7,-.3)).r+texture(tS,v+e4*vec2(.3,-.7)).r)*.25;}\n    #endif');
P('uH:Db(),uTi:{value:0}}','uH:Db(),uTi:{value:0},tS:sa(),uSf:Db(),uMb:{value:0}}');
P('let a=this.mF,c={};n.ao&&(c.AO=1)','this.s0=n.ao?this.rtOf(t>>2,e>>2,o):null;let a=this.mF,c={};n.ao&&(c.AO=1,c.SF=1)');
P('for(let t of[this.rt,this.a0,this.a1,...this.b||[]','for(let t of[this.rt,this.a0,this.a1,this.s0,...this.b||[]');
P('for(let t of[this.a0,this.a1,...this.b,','for(let t of[this.a0,this.a1,this.s0,...this.b,');
P('let h=this.mF.uniforms;h.tC.value=o.texture','UP.shafts(this,r,a,o);let h=this.mF.uniforms;h.tC.value=o.texture');
P('cy=()=>{M.fp=M.fp?0:1,Et.ui()}','cy=()=>{}');P('Io("tcam",cy)','Io("tcam",()=>cy())');
P('i0=s||i0,M.state="pause"','i0=s||i0,setTimeout(()=>UP.menu()),M.state="pause"');
P('if(e.push(Z*(o-.2),t.r,X,0,0,Math.PI/2).rings([[-.17,h*.985,h*.985,bi],[.03,h*.985,h*.985,bi]],22,{cap:!1}).pop(),e.push(Z*(o-.37),t.r,X,0,0,Math.PI/2).rings([[-.01,h,h,bi],[.01,h,h,bi]],18).pop(),t.clad)','if(UP.liner(e,Z,o,t,X,h),t.clad)');
P('!t.round&&et>i-t.lamp&&','t.old&&!t.round&&et>i-t.lamp&&');P('!t.round&&!t.bed&&et<a+t.tail','t.old&&!t.round&&!t.bed&&et<a+t.tail');
P(':qE(t.r,t.w)',':sc[s]&&!sc[s].old?UP.wheel(t.r,t.w):qE(t.r,t.w)');
P('i.uniforms.uWd=gt.wind,','i.uniforms.uWd=gt.wind,i.uniforms.uBp=UP.bp,t.paint&&(i.uniforms.uDr=t.dirt||{value:0},i.uniforms.cSl=gt.soil),');
P('varying float vTi;varying vec3 vWN;uniform float uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc;\n   float gH','varying float vTi;varying vec3 vWN;uniform float uSnow,uWet,uT,uBp;uniform vec3 skT,skH,uSn,uSc;${t.paint?"uniform float uDr;uniform vec3 cSl;varying vec3 vLp;float dtK=0.;":""}\n   float gH');
P('attribute float aTint;varying float vTi;varying vec3 vWN;${n','attribute float aTint;varying float vTi;varying vec3 vWN;${t.paint?"varying vec3 vLp;":""}${n');
P('vColor=color;vTi=aTint;','${t.paint?"vLp=position;":""}vColor=color;vTi=aTint;');
P('e.onBeforeCompile=i=>{i.uniforms.uSnow=gt.snow,i.uniforms.uWet=gt.wet,n&&','e.onBeforeCompile=i=>{let bm=!t.leaf&&!t.sway&&!t.transparent;i.uniforms.uSnow=gt.snow,i.uniforms.uWet=gt.wet,n&&');
P('.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>\n   if(vTi>1.5','.replace("#include <normal_fragment_maps>",bm?`#include <normal_fragment_maps>\n#ifdef USE_MAP\n{vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float dz=length(vViewPosition);if(uBp>0.&&dz<46.*uBp&&(vTi<.45||vTi>.5&&vTi<1.5)&&max(length(ux),length(uy))<.02){const vec3 lw=vec3(.3,.59,.11);float h0=dot(sampledDiffuseColor.rgb,lw),hx=dot(texture2D(map,vMapUv+ux).rgb,lw)-h0,hy=dot(texture2D(map,vMapUv+uy).rgb,lw)-h0;float k=min(1.,uBp*2.)*(1.-smoothstep(18.*uBp,46.*uBp,dz))*.030;vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(clamp(hx,-.35,.35)*k*r1+clamp(hy,-.35,.35)*k*r2);normal=normalize(max(abs(dt),length(px)*length(py)*.12)*normal-gr);}}\n#endif`:"#include <normal_fragment_maps>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>\n   if(vTi>1.5');
P('diffuseColor.rgb*=1.-uWet*.28*step(vTi,4.5);`)','diffuseColor.rgb*=1.-uWet*.28*step(vTi,4.5);${t.paint?"{float n=gN(vLp.zy*vec2(3.1,5.))*.5+gN(vLp.zy*13.+vLp.x*7.)*.3+gN(vLp.xz*31.)*.2;dtK=clamp(uDr*1.5*(smoothstep(1.15,.12,vLp.y)*1.15+smoothstep(.6,.98,abs(vLp.z)/2.4)*.25+.10)-(1.-n)*.55,0.,1.)*step(vTi,1.6);diffuseColor.rgb=mix(diffuseColor.rgb,cSl*(.62+.5*n)*(1.-uWet*.35),dtK*.92);}":""}`)');
P('${t.paint?`if(vTi>.5&&vTi<1.5)','${bm&&!t.paint?`if(uBp>0.&&(vTi<.45||vTi>.5&&vTi<1.5)){vec3 V=normalize(vViewPosition),Nn=normalize(normal);vec3 Ls=normalize((viewMatrix*vec4(uSn,0.)).xyz),Hh=normalize(V+Ls);float sh=clamp(dot(reflectedLight.directDiffuse,vec3(.333))/max(dot(diffuseColor.rgb*uSc,vec3(.333))*.55,.002),0.,1.),lm=dot(diffuseColor.rgb,vec3(.333)),gl=mix(18.,90.,uWet);float fr=.035+.965*pow(1.-clamp(dot(V,Nn),0.,1.),5.);outgoingLight+=uSc*sh*pow(max(dot(Nn,Hh),0.),gl)*(gl+8.)*.0042*(.35+lm)*uBp+mix(skH*.5,skH,smoothstep(-.3,.6,vWN.y))*fr*(.10+.30*uWet)*uBp;}`:""}${t.paint?`if(vTi>.5&&vTi<1.5)');
// people: cloth and skin relief, two-lobe skin highlight, hair sheen
P('uSc*pow(max(dot(Rf,uSn),0.),18.)*mix(.02,.07,sk);}','uSc*pow(max(dot(Rf,uSn),0.),18.)*mix(.02,.05,sk);float lm=dot(diffuseColor.rgb,vec3(.333)),hr=1.-smoothstep(.012,.05,lm),wr=smoothstep(-.1,.25,nl);outgoingLight+=uSc*wr*sk*(1.-hr)*pow(max(dot(Rf,uSn),0.),60.)*.10+uSc*wr*hr*pow(max(dot(Rf,uSn),0.),9.)*.035+mix(skH*.35,skT,smoothstep(-.2,.7,Rf.y))*(.03+.5*pow(1.-nv,5.))*mix(.35,.8,sk);}');
P('.replace("#include <opaque_fragment>",`\n    {vec3 V=normalize(vViewPosition),n0=normalize(normal);float nv=max(dot(n0,V),0.),sk=','.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>\n#ifdef USE_MAP\n{vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float dz=length(vViewPosition);if(uBp>0.&&dz<16.&&max(length(ux),length(uy))<.02){const vec3 lw=vec3(.3,.59,.11);float cl=step(.5,vCl),wv=sin(vMapUv.x*7200.)*sin(vMapUv.y*7200.)*cl*(1.-smoothstep(1.,3.2,dz))*.02;float h0=dot(texture2D(map,vMapUv).rgb,lw),hx=dot(texture2D(map,vMapUv+ux).rgb,lw)-h0,hy=dot(texture2D(map,vMapUv+uy).rgb,lw)-h0;float k=min(1.,uBp*2.)*(1.-smoothstep(6.,16.,dz))*mix(.0040,.0095,cl);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(clamp(hx,-.25,.25)*k*r1+clamp(hy,-.25,.25)*k*r2);normal=normalize(max(abs(dt),length(px)*length(py)*.15)*normal-gr);normal=normalize(normal+wv);}}\n#endif`).replace("#include <opaque_fragment>",`\n    {vec3 V=normalize(vViewPosition),n0=normalize(normal);float nv=max(dot(n0,V),0.),sk=');
P('varying float vCl;varying vec3 vIt,vWN;uniform float uSnow,uWet;','varying float vCl;varying vec3 vIt,vWN;uniform float uSnow,uWet,uBp;');
P('l.uniforms.uB=i,l.uniforms.uSnow=','l.uniforms.uB=i,l.uniforms.uBp=UP.bp,l.uniforms.uSnow=');
P('vec4 bp=vec4(position,1.);vec3 transformed=vec3(dot(bM[0],bp),dot(bM[1],bp),dot(bM[2],bp));"),l.fragmentShader','vec4 bp=vec4(position,1.);vec3 transformed=vec3(dot(bM[0],bp),dot(bM[1],bp),dot(bM[2],bp));"),l.fragmentShader');
// cap sits on the head
P('c=a?.02:.014,l=a?-.052:-.064,h=a?1.075:1,','c=a?.036:.036,l=a?-.050:-.058,h=a?1.085:1.045,');
// terrain: stronger relief close up, richer rock and tonal range
P('if(nf>.004)normal=normalize(normal+(viewMatrix*vec4(dn.x,0.,dn.y,0.)).xyz*.62);','if(nf>.004)normal=normalize(normal+(viewMatrix*vec4(dn.x,0.,dn.y,0.)).xyz*.92);');
P('float sn=uSnow*smoothstep(.55,.85,wn.y)','{float mc=texture2D(uG,vWp.xz/97.).g*.5+texture2D(uG,vWp.zx/410.).g*.5;base*=.80+.42*smoothstep(.32,.68,mc);base=mix(base,base*vec3(1.16,1.02,.78),smoothstep(.40,.66,n4)*k*.55);float lm=dot(base,vec3(.3,.59,.11));base=mix(vec3(lm),base,1.08);}float sn=uSnow*smoothstep(.55,.85,wn.y)');
// clouds: lit edges, darker bases, warm low sun
P('vec3 cl=mix(hor*1.08+sc*.22,hor*.52,smoothstep(.35,.95,e)*(.45+.4*cov))','float lo=smoothstep(.42,.04,sun.y)*smoothstep(-.12,.02,sun.y);vec3 cl=mix(hor*1.12+sc*(.24+.55*pow(sd,10.)+.16*lo),mix(hor,top,.42)*mix(.60,.46,lo),smoothstep(.30,.86,e)*(.52+.36*cov))');
P('k=smoothstep(1.-cov*1.02-.02,1.28-cov*.72,f+.28)','k=smoothstep(1.-cov*1.02-.05,1.24-cov*.72,f+.30)');
// post: reflections, scattering, grade
P('this.mAO=Nc(','this.mRf=Nc(`uniform sampler2D tD,tC;uniform vec2 uS,uM;uniform vec4 uPj,uUp,uWx,uWz,uTm;out vec4 o;float lin(float d){return uPj.z*uPj.w/(uPj.w-d*(uPj.w-uPj.z));}float dz(vec2 u){return lin(texture(tD,min(u*uS,uM)).x);}vec3 pos(vec2 u){float z=dz(u);return vec3((u*2.-1.)*uPj.xy*z,z);}float h1(vec2 p){p=mod(p,2048.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}\nvoid main(){o=vec4(0.);vec3 p=pos(v);if(p.z>90.||p.z<.6)return;vec2 e=uTm.zw*1.5;vec3 a=pos(v+vec2(e.x,0.))-p,b=p-pos(v-vec2(e.x,0.)),c=pos(v+vec2(0.,e.y))-p,d=p-pos(v-vec2(0.,e.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d,n=normalize(cross(dy,dx));if(dot(n,p)>0.)n=-n;float fl=smoothstep(.955,.992,dot(n,uUp.xyz));if(fl<.01)return;\nvec3 s=texture(tC,min(v*uS,uM)).rgb;float mx=max(s.r,max(s.g,s.b)),st=(mx-min(s.r,min(s.g,s.b)))/max(mx,.001);float gy=1.-smoothstep(.22,.46,st);if(gy<.01)return;vec2 w=vec2(dot(uWx.xyz,p)+uWx.w,dot(uWz.xyz,p)+uWz.w);float pd=smoothstep(.40,.66,ns(w*.45)*.65+ns(w*1.7)*.35+uUp.w*.18);vec3 V=normalize(p);vec2 rp=(vec2(ns(w*7.+uTm.x*3.),ns(w*7.+9.-uTm.x*3.))-.5)*(.012+.05*uTm.y)*(1.-smoothstep(4.,30.,p.z));vec3 N=normalize(uUp.xyz+vec3(rp.x,0.,rp.y)+vec3(0.,0.,(1.-pd)*(h1(gl_FragCoord.xy)-.5)*.022));vec3 R=reflect(V,N);float fr=.05+.95*pow(1.-clamp(-dot(V,N),0.,1.),4.);\nfloat t=.25+.02*p.z,dt=t*.55,j=h1(gl_FragCoord.xy+7.);t+=dt*j;vec2 u=v;float ht=0.;for(int i=0;i<16;i++){vec3 q=p+R*t;if(q.z<.3)break;u=q.xy/(q.z*uPj.xy)*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float z=dz(u),g=q.z-z;if(g>.02&&g<dt*1.5+.12*q.z*.1+.25){float lo=t-dt,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;vec3 r=p+R*m;vec2 y=r.xy/(r.z*uPj.xy)*.5+.5;if(r.z>dz(y)+.01){hi=m;u=y;}else lo=m;}ht=1.;break;}dt*=1.38;t+=dt;}\nif(ht<.5)return;{float zz=dz(u),zq=p.z+R.z*t;if(zz>4000.||abs(zz-zq)>.35+zq*.12)return;}vec2 ed=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(0.),vec2(.09),1.-u);float m=ht*ed.x*ed.y*fl*gy*uUp.w*mix(.45,1.,pd)*clamp(fr*1.7+.16,0.,.94)*(1.-smoothstep(55.,90.,p.z));o=vec4(min(texture(tC,min(u*uS,uM)).rgb,vec3(2.2))*m,m);}`,{tD:sa(),tC:sa(),uS:ia(),uM:ia(),uPj:Db(),uUp:Db(),uWx:Db(),uWz:Db(),uTm:Db()}),this.mAO=Nc(');
P('UP.shafts(this,r,a,o);','UP.shafts(this,r,a,o);UP.post2(this,r,a,o);');
P('this.s0=n.ao?this.rtOf(t>>2,e>>2,o):null;','this.s0=n.ao?this.rtOf(t>>2,e>>2,o):null;this.r0=n.ao?this.rtOf(t>>1,e>>1,{format:B.RGBAFormat,type:B.HalfFloatType,internalFormat:null}):null;');
P('for(let t of[this.rt,this.a0,this.a1,this.s0,','for(let t of[this.rt,this.a0,this.a1,this.s0,this.r0,');
P('for(let t of[this.a0,this.a1,this.s0,...this.b,','for(let t of[this.a0,this.a1,this.s0,this.r0,...this.b,');
P('uniform vec4 uG,uH,uSf;uniform float uMb;','uniform vec4 uG,uH,uSf,uPj,uSv,uIc,uHz;uniform float uMb,uRf,uGd;uniform sampler2D tD,tR;');
P('uSf:Db(),uMb:{value:0}}','uSf:Db(),uMb:{value:0},uPj:Db(),uSv:Db(),uIc:Db(),uHz:Db(),uRf:{value:0},uGd:{value:0},tD:sa(),tR:sa()}');
P('    if(uMb>.001){','    #ifdef SF\n    {if(uRf>.5){vec2 e3=uE*1.6;vec4 rf=(texture(tR,v+vec2(e3.x,e3.y*.5))+texture(tR,v+vec2(-e3.x,-e3.y*.5))+texture(tR,v+vec2(0.,e3.y*2.))+texture(tR,v-vec2(0.,e3.y*2.)))*.25;c=c*(1.-rf.a)+rf.rgb;}float dp=texture(tD,min(v*uS,uM)).x;if(dp<.999995){float zz=uPj.z*uPj.w/(uPj.w-dp*(uPj.w-uPj.z));vec3 ry=vec3((v*2.-1.)*uPj.xy,1.);float ln=length(ry),D=zz*ln;ry/=ln;float cs=max(dot(ry,uSv.xyz),0.);float f=1.-exp(-max(D-6.,0.)*uIc.w);c+=uIc.rgb*f*(pow(cs,4.)*.55+pow(cs,22.)*.65)*uSv.w;c=mix(c,uHz.rgb*vec3(.86,.93,1.04),(1.-exp(-D*uHz.w))*.75);}}\n    #endif\n    if(uMb>.001){');
P('float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uG.y);','float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uG.y);c*=mix(vec3(1.),mix(vec3(.90,.95,1.10),vec3(1.09,1.005,.86),smoothstep(.06,.62,l)),uGd*.85);c=mix(c,c*vec3(.965,.99,1.03),(1.-uGd)*(1.-smoothstep(.0,.35,l))*.8);');
P('UP={};var vy=','UP={bp:{value:1},nd:32,fd:34,lp:{value:new Float32Array(24)}};var vy=');
P('sp(),await zR(),','UP.dress(),sp(),await zR(),');
P('oa("use",(ss?"":"E  ")+e0.t)','oa("use",e0.t)');
P('diffuseColor.rgb*=1.-uWet*.22;`).replace','diffuseColor.rgb*=1.-uWet*.22;if(vCl<.5){float q=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(q),diffuseColor.rgb,.84)*mix(1.,1.16,smoothstep(.06,.2,q));}`).replace');
P('outgoingLight+=mix(skH,skT,.5+.5*wn.y)*pow(1.-nv,4.)*.16;','outgoingLight+=mix(skH,skT,.5+.5*wn.y)*pow(1.-nv,4.)*.16+diffuseColor.rgb*mix(skH,skT,.35+.3*wn.y)*mix(.16,.30,sk);');
P('at:2,shadow:2048,sh:1,dist:1.1,grass:1,','at:2,shadow:2048,sh:1,dist:1.1,grass:1.4,');P('sh:1,dist:1.35,grass:1.5,','sh:1,dist:1.35,grass:2.1,');
P('i=iy(s,t,t,z.x,z.z,e,n,1),','i=UP.mini(s,t,e,n),');
P('s.strokeText("Х",c,l),s.fillText("Х",c,l)}','s.strokeText("Х",c,l),s.fillText("Х",c,l),s.restore()}');
P('UP.dress(),sp(),','UP.dress(),sp(),UP.warm(),');P('cI()}','UP.mq=1}');
P('let n=It(e,.001,.05);if(M.state==="pause"','let n=UP.dt(e);if(M.state==="pause"');
P('sat=tt(1.07,.96,s)','sat=tt(1.10+.10*M.sky.cur.c,.96,s)');P('t0.con=tt(.13,.06,s)','t0.con=tt(.13+.10*M.sky.cur.c,.06,s)');P('t0.ex=1.24*tt(1,1.25,s)','t0.ex=1.24*(1+.20*M.sky.cur.c*(1-s))*tt(1,1.25,s)');
P('diffuseColor.rgb*=1.-uWet*.28*step(vTi,4.5);${t.paint','if(vColor.r>1.25&&vColor.r<1.35&&vColor.b>1.1&&vWN.y>.97){vec3 wq=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xyz;float a=gN(wq.xz*.13),b=gN(wq.xz*.71+9.),c=gN(wq.xz*3.7),d=gN(wq.xz*17.),l=dot(diffuseColor.rgb,vec3(.333));vec3 gv=mix(vec3(.150,.147,.142),vec3(.245,.215,.170),smoothstep(.38,.70,a*.6+b*.4));gv*=(.72+.34*c+.30*d)*mix(.80,1.12,smoothstep(.25,.75,l));gv*=1.-.42*smoothstep(.66,.80,b*.55+c*.45);diffuseColor.rgb=gv;}diffuseColor.rgb*=1.-uWet*.28*step(vTi,4.5);${t.paint');
P('e.lod(n<(e.near.visible?38:32)||e===t,n)','e.lod(n<(e.near.visible?UP.nd+5:UP.nd)||e===t,n)');
P('a<34&&c<.02||this.t>0&&a<120','a<UP.fd&&c<.02||this.t>0&&a<140');
// сүүдэр: ойрын сүүдрийг кадр бүр шинэчилнэ (хөдөлгөөнтэй машин анивчиж, хүний сүүдэр хоцордог байсан)
P('yI++%(Ke.lv>1?3:2)||(dn.shadowMap.needsUpdate=!0)','dn.shadowMap.needsUpdate=!0');
// гүйлт, алхалт: src/gait.js
P('h+=p*1.1,f+=p*.72,u+=p*1.8,d+=p*1.55;','let rg=i>0&&!s.sit&&!s.crawl?UP.gait(a,c):null;if(rg){h=tt(h,rg.h,i);f=tt(f,rg.f,i);u=tt(u,rg.u,i);d=tt(d,rg.d,i)}h+=p*1.1,f+=p*.72,u+=p*1.8,d+=p*1.55;');
P('r=.4*o+.42*i,a=s.ph||0','r=.44*o,a=s.ph||0');P('Math.max(0,Math.cos(a))*(.66*o+.85*i)','Math.max(0,Math.cos(a))*.70*o');P('Math.max(0,-Math.cos(a))*(.66*o+.85*i)','Math.max(0,-Math.cos(a))*.70*o');
P('v=Math.max(b(h,u),b(f,d));s.sit&&','v=Math.max(b(h,u),b(f,d));rg&&(v=tt(v,rg.v,i*(1-p)));n>.02||p>.02?v=Math.max(v,UP.sole(h,u,rg?rg.pl*i:0),UP.sole(f,d,rg?rg.pr*i:0)):0;s.sit&&');
P('k=.42*o+.6*i,F=[-Math.sin(a)*k+E+.04,0,.1+.02*m],L=[Math.sin(a)*k+E+.04,0,-.1-.02*m],U=-.2-i*1.15-Math.max(0,Math.sin(a))*.18*o,N=-.2-i*1.15-Math.max(0,-Math.sin(a))*.18*o,','k=.40*o+.26*i,F=[Math.sin(a)*k+E+.04+i*.14,-.22*i,.1+.02*m+.04*i],L=[-Math.sin(a)*k+E+.04+i*.14,.22*i,-.1-.02*m-.04*i],U=-.2-i*1.04-Math.max(0,-Math.sin(a))*(.18*o+.08*i),N=-.2-i*1.04-Math.max(0,Math.sin(a))*(.18*o+.08*i),');
P('it((h-u)*.92),0,0),Fi(t.ftR,t.shR,0,-qm,-.012,it((f-d)*.92),0,0)','it((h-u)*.92+(rg?rg.pl*i:0)),0,0),Fi(t.ftR,t.shR,0,-qm,-.012,it((f-d)*.92+(rg?rg.pr*i:0)),0,0)');
// Поз: бүх үеийг байрлуулсны дараа солино
P('it((f-d)*.92+(rg?rg.pr*i:0)),0,0),t}var Sl=null','it((f-d)*.92+(rg?rg.pr*i:0)),0,0),s.ps&&UP.pz(t,s,e),t}var Sl=null');
js=js.split('?2.35:3.1').join('?2.62:3.1');
P('S=Math.floor(z.ph/Math.PI)','S=Math.floor(z.ph/Math.PI+.25)');P('It(v/2.6,.3,1),10,s)','(v<2.2?It(v/2.2,.3,1):Math.min(1.4,1+(v-2.2)*.42)),10,s)');
// 1-р сургууль: шалан дээр гэрлийн ойлт, гүн сүүдэртэй коридор, жижиг ширхэгтэй боржин, хаалганууд
P('n&&(i.uniforms.uTint=n),i.uniforms.skT=gt.skT','n&&(i.uniforms.uTint=n),i.uniforms.uLp=UP.lp,i.uniforms.skT=gt.skT');P('float gH(vec2 p){return fract(sin(dot(p,vec2(12.','uniform vec4 uLp[6];float gH(vec2 p){return fract(sin(dot(p,vec2(12.');
P('outgoingLight+=fract(vTi)*(.02+.55*f)*vec3(.93,.97,1.);}','outgoingLight=outgoingLight*.60+fract(vTi)*(.02+.42*f)*vec3(.93,.97,1.);vec3 wP=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xyz,wR=reflect(normalize(wP-cameraPosition),vec3(0.,1.,0.));wR.xz+=(vec2(gN(wP.xz*7.),gN(wP.zx*7.+3.))-.5)*.035;if(vWN.y>.9)for(int j=0;j<6;j++){vec4 L=uLp[j];if(L.w<.1)continue;float t=(L.y-wP.y)/max(wR.y,.02);vec2 q=wP.xz+wR.xz*t-L.xz;if(L.w<.75)q=q.yx;q.x=max(abs(q.x)-.6,0.);float s=.07+.035*t,e=dot(q,q)/(s*s);outgoingLight+=(exp(-e)*.62+exp(-e*.07)*.075)*(.45+1.1*f)*vec3(.95,.99,1.)*step(t,16.);}}');
P('Tr=(s,t,e,n)=>{$u.push([s,t-.35,e])','Tr=(s,t,e,n)=>{$u.push([s,t-.35,e,n])');P('s.lamps=$u.map(p=>c(p[0],p[2],p[1]))','s.lamps=$u.map(p=>{let q=c(p[0],p[2],p[1]);return[q[0],q[2],q[1],p[3]||0]})');
P('n+=i[3]*.62/(1+(o*o+r*r+a*a)*.42)}return n=1-Math.exp(-n*1.35)','n+=i[3]*.74/(1+(o*o+r*r+a*a)*.60)}return n=1-Math.exp(-n*1.22)');
P('a("#b59f8a");for(let h=0;h<5200;h++)','a("#a89a8c");for(let h=0;h<9000;h++)');P('let u=1.5+i()*4;n.fillRect(i()*kt,i()*kt,u,u*(.6+i()*.7))','let u=.7+i()*2.1;n.fillRect(i()*kt,i()*kt,u,u*(.6+i()*.7))');
P('totalEmissiveRadiance+=diffuseColor.rgb*fract(vTi)*vec3(1.02,1.,.95)','totalEmissiveRadiance+=diffuseColor.rgb*pow(fract(vTi),1.45)*vec3(.98,1.,.99)');P('pvc:[[0,.13,R.plank,[1.7,1.05,.72],1.6]','pvc:[[0,.13,R.plank,[1.75,1.28,.86],1.6]');P('t=6.5*Yt((6.5-r)/1.5)','t=3.6*Yt((6.5-r)/1.5)');P('lv=A("#eaa23a")','lv=A("#eab23a")');
P('Pt(-21.5,e+.95,-1.36,.6,.75,.14,A("#c2221c"))','UP.sch(av,Pt,A,e,n),Pt(-21.5,e+.95,-1.36,.6,.75,.14,A("#c2221c"))');
// замын мөрний зураглалыг Web Worker дээр зурна (src/perf.js)
P('paint(t,e,n){let i=this.g1,o=this.g2,','paint(t,e,n,R){let i=R?R[0]:this.g1,o=R?R[1]:this.g2,');
P('let u=i.getImageData(0,0,yi,yi).data,','if(R)return;let u=i.getImageData(0,0,yi,yi).data,');
P('for(;this.q.length&&(this.first||performance.now()-a<n);){let[,h,f,u]=this.q.pop()','if(!this.first&&UP.nearq&&UP.nearq(this));else for(;this.q.length&&(this.first||performance.now()-a<n);){let[,h,f,u]=this.q.pop()');
P('(h>9||this.dirty','(h>(z.car?16:9)||this.dirty');
// 1-р сургууль: src/school.js (урлагийн заал баруун барилгад, үүдний өрөө)
P('Qt=new ft,WC(s,t),o(1,Qt),o(1,mm)','Qt=new ft,UP.art(()=>WC(s,t)),o(1,Qt),Qt=new ft,UP.link(s,t),o(1,Qt),Qt=new ft,UP.linkOut(s,t),o(0,Qt),o(1,mm)');
P('jn(s,["ХАЛТИРХААС","БОЛГООМЖИЛ"],"#f4f2ea","#1a1a1a",.34,.12,t.x+4.1,s.sy+F+.085,t.z+L+.01,0,{b:"#e0a800"})','UP.artText(t,[s,["ХАЛТИРХААС","БОЛГООМЖИЛ"],"#f4f2ea","#1a1a1a",.34,.12,t.x+4.1,s.sy+F+.085,t.z+L+.01,0,{b:"#e0a800"}])');
P('jn(s,["MERRY","CHRISTMAS"],null,"#ffffff",1.75,.95,t.x-5.6,s.sy+Me+1.95,t.z-16.1,Math.PI/2,{wt:900})','UP.artText(t,[s,["MERRY","CHRISTMAS"],null,"#ffffff",1.75,.95,t.x-5.6,s.sy+Me+1.95,t.z-16.1,Math.PI/2,{wt:900}])');
P("un(c,\"x\",Xi,-1.42,1.42,e,0,i,1),","n&&un(c,\"x\",Xi,-1.42,1.42,e,0,i,1),");
P("Pt(Xi+.03,e,0,.06,2.35,1.15,[.93,.93,.93]),Qt.quad([Xi+.075,e+.95,.42],[Xi+.075,e+.95,-.42],[Xi+.075,e+2.2,-.42],[Xi+.075,e+2.2,.42],15,[.5,.62,.75],8),Pt(Xi+.09,e+.95,0,.03,1.25,.05,[.93,.93,.93]),Pt(Xi+.09,e+1.5,0,.03,.05,.84,[.93,.93,.93]),Pt(Xi+.09,e+.3,0,.03,.45,.8,[.86,.86,.86]),Qt.box(Xi+.06,e+2.62,.1,.05,.17,.42,{c:[.02,.6,.16],a:2}),","n&&(Pt(Xi+.03,e,0,.06,2.35,1.15,[.93,.93,.93]),Qt.quad([Xi+.075,e+.95,.42],[Xi+.075,e+.95,-.42],[Xi+.075,e+2.2,-.42],[Xi+.075,e+2.2,.42],15,[.5,.62,.75],8),Pt(Xi+.09,e+.95,0,.03,1.25,.05,[.93,.93,.93]),Pt(Xi+.09,e+1.5,0,.03,.05,.84,[.93,.93,.93]),Pt(Xi+.09,e+.3,0,.03,.45,.8,[.86,.86,.86]),Qt.box(Xi+.06,e+2.62,.1,.05,.17,.42,{c:[.02,.6,.16],a:2})),");
P(",ho(2.28,5.92,-4.9,-1.42,o),Tr(4.1,o,-3.2,1),n)",",n&&(ho(2.28,5.92,-4.9,-1.42,o),Tr(4.1,o,-3.2,1)),n||UP.room5(e,o,i,p))");P('else Pt(2.36,e,-4.2,.05,1.7,.05,[.75,.76,.78]),Pt(5.85,e,-4.4,.05,1,.05,A("#d0a818"));','');
P('Fn("x",2.2,Ge,-5,.08,e,i,null,h[2])','Fn("x",2.2,Ge,-5,.08,e,i,n?null:p,h[2])');P('Fn("x",6,Ge,-5,.08,e,i,f,null)','Fn("x",6,Ge,-5,.08,e,i,f,n?null:p)');P('f:"pvc",b:.1,l:[[4.1,o-.1,-3.2,1.3]]','f:n?"pvc":"bge",b:.12,l:n?[[4.1,o-.1,-3.2,1.3]]:[[4.1,o-.1,-3.1,1.25],[4.1,o-.1,-6,1.25]]');
P('d(10.3,-5,_t,"garage"),d(19.4,-7.1,_t,"house")','d(5.5,-5.7,0,"garage",-1.57),d(2.8,-5.7,0,"house",1.57)');
// Спорт заал: src/hall.js (шат → шар хонгил → хаалттай хаалга → заал, хар хаалга → урд гадаа)
P('OC(s,t),BC(s,t),','OC(s,t),UP.low5(s,t),');P('annex:()=>XC','annex:()=>UP.hall5');P('mn:"ЗҮҮН ЗААЛ",x:26.2,z:-49.7','mn:"ЗҮҮН ЗААЛ",x:26.2,z:-48.6,lift:-2.73');
P('var hm=(s,t)=>s>9.15&&s<22.4&&t>-7.95&&t<-4.35||s>20.2&&s<22.4&&t>-4.4&&t<1.78||s>17.1&&s<22.4&&t>0&&t<1.78','var hm=(s,t)=>s>17.1&&s<22.55&&t>0&&t<1.78');
P('gt.hA.value.set(t.x+9.1,t.x+22.4,t.z-7.95,t.z-4.28),gt.hB.value.set(t.x+17.08,t.x+22.4,t.z-4.4,t.z+1.85)','gt.hA.value.set(0,0,0,0),gt.hB.value.set(t.x+17.08,t.x+22.5,t.z-1.76,t.z+1.85)');
P('ins:(p,x)=>p-t.x<20.2,d:[c(21.1,-6.1,0),c(19,-6.1,0)],','ins:()=>!1,');P('c(21.4,.9,_t+.02),c(21.3,-2.6,_t+.02)]','c(21.4,.9,_t+.02),c(22.3,.5,_t+.02)]');P('[13,-6,_t+.02]','[13,0,.02]');
P('Ue(Cn+.14,-3,.14,5,_t-.4,-.13)','Ue(Cn+.14,-3.97,.14,4.03,_t-.4,-.13),Ue(Cn+.14,1.48,.14,.52,_t-.4,-.13),Ue(Cn+.14,.51,.14,.46,_t+2.05,-.13)');
P('R.plank,A("#e8bd3a").map(f=>f*2.1)','R.plank,[1.62,1.72,.42]');
// Шонхор GT (Хангай хувилбараас)
P('var sc={',`var sc={gt:{n:"Шонхор GT",L:2.325,W:.968,sill:.165,wz:[1.335,-1.31],r:.352,w:.268,top:[[-2.325,.86],[-2.26,.935],[-2.04,.995],[-1.43,1.015],[-1.05,.94],[-.38,.89],[.5,.873],[1.33,.89],[1.81,.783],[2.19,.67],[2.325,.565]],roof:[[-1.96,.991],[-1.52,1.124],[-.88,1.353],[-.46,1.415],[-.14,1.425],[.17,1.407],[.48,1.264],[1.096,.883]],win:[[-1.29,-.85],[-.766,.708]],lamp:.42,tail:.22,trunk:1,mass:1460,pow:269,top_:72,off:.42,hp:248,tank:65,cons:.87,seats:4},`);P('r<.86?"cross":"saloon"','r<.86?"cross":r<.94?"saloon":"gt"');P('if(s==="truck")return a;let c=i-','if(s==="truck")return a;if(s==="gt")return a.concat([[-n*r,i-.046,-.76],[n*r,i-.046,-.76]]);let c=i-');
P('NC={pvc:','NC={bge:[[0,.13,R.plank,[1.75,1.28,.86],1.6],[.13,9,R.wall,A("#d8c9a2"),1.5]],pvc:');
P('Io("wpn",()=>Vc())','Io("wpn",()=>UP.ww(1))');P('t==="KeyQ"&&Vc()','t==="KeyQ"&&UP.ww(2)');
P("e.ext=[[1.8,6.6,-22.3,-7.99,i+Nt+.02],[-6,1.81,-17.4,-7.99,i+Me+.02],[-6,1.81,-22.3,-17.39,i+Nt+.02]],","e.ext=[[-26.5,-22.4,-1.6,1.6,i+.02]],e.R2=Math.max(e.R2,750),");
P(",s.plat({x:t.x+4.05,z:t.z-6.6,r:0,hx:1.2,hz:1.5,hi:1,f:(p,x)=>{let m=x-6.6;return Math.abs(p)>1.15||m<-8.05||m>-5.25?-1e9:i+.02+Nt*It((-5.3-m)/2.6,0,1)}}),s.plat({x:t.x+1.2,z:t.z-16.05,r:0,hx:.8,hz:.8,hi:1,f:(p,x)=>{let m=p+1.2;return Math.abs(x)>.76||m<.5||m>1.86?-1e9:i+Me+.02+(Nt-Me)*It((m-.55)/1.2,0,1)}});",";");
P("[-2,-12,Me+.02],[4.2,-14.5,Nt+.02],[-2,-20.4,Nt+.02],","[...UP.artXZ(-2,-12),Me+.02],[...UP.artXZ(4.2,-14.5),Nt+.02],[...UP.artXZ(-2,-20.4),Nt+.02],");
P("d(-5.2,-8.9,Me,\"school\"),d(-2,-21.5,Nt,\"mil\"),d(2.7,-21.5,Nt,\"medic\")","d(...UP.artXZ(-5.2,-8.9),Me,\"school\",1.57),d(...UP.artXZ(-2,-21.5),Nt,\"mil\",1.57),d(...UP.artXZ(2.7,-21.5),Nt,\"medic\",1.57)");
P("x>-6&&x<1.9&&m>-22.3&&m<-8?\"Урлагийн заал\":x>1.9&&x<6.6&&m>-22.3&&m<-5?\"Урлагийн заалны хонгил\"","p.y>i-.5&&x>-40.8&&x<-26&&m>-10.1&&m<-2.2?\"Урлагийн заал\":p.y>i-.5&&x>-40.8&&x<-22.5&&m>-2.3&&m<2.2?\"Урлагийн заалны хонгил\"");
P("Ue(4.05,-7.86,1.2,a+.02,lo,r)","Ue(4.05,-7.86,1.2,a+.02,-.6,r)");
P("for(let i of[-5.3,0,5.3]){td(s,i,t/2);for(let o of[-1,1])s.box(i+o*1.14,","for(let i of[-5.3,0,5.3]){td(s,i,t/2,i?[.85,4.35]:[4.35]);for(let o of[-1,1])s.box(i+o*(i?1.14:1.95),");
P(":e.quad([-n/2,D,O],[-n/2,D,Y],[-n/2,G,Y],[-n/2,G,O],E,f))",":t.own&&D<1&&Math.abs(O+Y)<.1||e.quad([-n/2,D,O],[-n/2,D,Y],[-n/2,G,Y],[-n/2,G,O],E,f))");
P("let N=r+1;P(-n/2+c/2,0,c/2+.02,i/2,-.6,N),","let N=r+1;for(let O of[-1,1])P(-n/2+c/2,O*(i/4+.7),c/2+.02,i/4-.7,-.6,N);P(-n/2+c/2,0,c/2+.02,1.4,3.4,N),");
P("r:0,hx:x,hz:m,y:l,h:5.6,door:[d,m]","r:h&&!t.id?Math.PI:0,hx:x,hz:m,y:l,h:5.6,door:[h&&!t.id?-d:d,m]");
P("else if(h){for(let U=0;U<3;U++)","else if(h&&!t.id&&S>0&&E===T-1);else if(h){for(let U=0;U<3;U++)");
P("v(P-S*g/2,0,g/2,m,-3,a)","h&&!t.id&&S>0?UP.hallCol(v,x,g,m):v(P-S*g/2,0,g/2,m,-3,a)");
P("e.push(O,0,m+.02,0,N*1.9,0)","e.push(O,0,m+.02,0,h&&!t.id&&S>0?0:N*1.9,0)");
P("v(k,S*(m-g/2),p/2,g/2,2.55,a)","v(k,S*(m-g/2),p/2,g/2,h&&!t.id&&S>0?-3:2.55,a)");
P("K1(s,\"СПОРТ ЗААЛ\",\"#2f6ea8\",","K1(s,h&&!t.id&&S>0?\"УРЛАГИЙН ЗААЛ\":\"СПОРТ ЗААЛ\",\"#2f6ea8\",");
P("yl(s,e,t.x,l,t.z);for(let S of[-1,1])hl(","h&&!t.id&&UP.hallCut(e,x,m,g),yl(s,e,t.x,l,t.z);for(let S of h&&!t.id?[-1]:[-1,1])hl(");
P("n:\"Спорт заал\",mn:\"СПОРТ ЗААЛ\"","n:\"Урлагийн заал\",mn:\"УРЛАГИЙН ЗААЛ\"");
P("n:\"Зүүн спорт заал\",mn:\"ЗҮҮН ЗААЛ\"","n:\"Спорт заал\",mn:\"СПОРТ ЗААЛ\"");
// дүр, гар, жолоо, хаалга: src/gear.js
P('function Kv(s){let t=new ft,','function Kv(s){let G5=UP.kv&&UP.kv(s);if(G5)return G5;let t=new ft,');P('M.vmA=new B.Mesh(rg(),o),M.vm.add(M.vmA)','UP.fpv(o)');
P('e.push(et,Q+.42,ot-.13,-1.12,0,0);','UP.i5=e.i.length,e.push(et,Q+.42,ot-.13,-1.12,0,0);');P('e.pop(),e.box(0,T(k)-.1,k+.02,.2,.05,.015','e.pop(),UP.swCut(e,s,UP.i5,et,Q+.42,ot-.13),e.box(0,T(k)-.1,k+.02,.2,.05,.015');
P('arm:e?i.bike?"hold":"rest":"drive"','sw:e||i.bike||!i.st?0:UP.swAt(t,o),arm:e?i.bike?"hold":"rest":"drive"');P('s.gd&&Uz(t,s,e),S&&','s.sw&&UP.hold5(t,s,e,!!s.gd),s.gd&&Uz(t,s,e),S&&');
// тэнгэр: улаан ягаан жаргалт, зөөлөн үүлний сүүдэр, гялбаа зөвхөн цэлмэг өдөр
P('smoothstep(.485,.60,a)','smoothstep(.36,.74,a)');P('.lerp(g.setRGB(.95,.5,.24),x*(1-v*.8)*.62)','.lerp(g.setRGB(1.02,.33,.30),x*(1-v*.55)*.86)');P('.lerp(g.setRGB(1,.56,.27),x)','.lerp(g.setRGB(1,.42,.24),x)');
P('gt.sc.value.copy(this.u.sc.value).multiplyScalar(1-v*.9)','this.u.top.value.lerp(g.setRGB(.40,.17,.42),x*(1-v*.6)*.62),gt.skT.value.copy(this.u.top.value),gt.sc.value.copy(this.u.sc.value).multiplyScalar((1-v*.9)*(UP.sun5=Yt((.52-v)*5)*(1-gt.rain.value)*(1-Yt(gt.snow.value*3))*(1-l)))');
P('*.72*(1-l),gt.dust','*.60*(1-l),gt.dust');
// 5 vs 5: src/match.js
P('a:oR(this.h.npc())}','a:oR(this.h.npc()),m:UP.mOut&&UP.mOut()}');P('i.q=Array.isArray(e.q)','UP.mIn&&UP.mIn(i,e.m),i.q=Array.isArray(e.q)');P('event(t,e,n){','event(t,e,n){if(UP.mEv&&UP.mEv(t,e,n))return;');
P('s.hp&&Dz(t,s,e,!!s.gd),','s.fo&&(D==="low"||D==="aim")&&!s.reload&&!C&&!S&&UP.hold(t,s,e),s.hp&&Dz(t,s,e,!!s.gd),');P('reload:l.fl&8?.5:0,throw:m.thr,tw:0}','reload:l.fl&8?.5:0,throw:m.thr,tw:g&&UP.fore[l.w]?-.42:0,look:g&&UP.fore[l.w]?.4:0,fo:UP.fore[l.w]}');P('T=M.zom.pick(','T=UP.pick(');P('function vI(s){','function vI(s){if(UP.m5.on)return UP.m5.down(s);');
P('if(l.dead&&e(l.x,l.z,2.2))return{','if(l.dead&&e(l.x,l.z,2.2)&&UP.m5.can(l))return{');P('M.net.emit(l.i,"r"),Et.heal(),ne("Босголоо")','if(UP.m5.on)return UP.m5.revive(l);M.net.emit(l.i,"r"),Et.heal(),ne("Босголоо")');
P('if(M.rig.g.visible=!!i,','if(i=i&&!UP.m5.ghost(),M.rig.g.visible=!!i,');P('d=u<330;','d=u<330&&UP.m5.show(l);');P('let x=e.state==="play"&&','let x=UP.m5.tag(l)&&e.state==="play"&&');
P('p.style.color=l.dead?"#ff8a70":Xa[l.col]','p.style.color=l.dead?"#ff8a70":UP.m5.col(l)');P('m=A(Xa[l.col])','m=A(UP.m5.col(l))');P('l.rig=new Cs(e.sc,e.atlas,["me","und"','l.rig=UP.crg(e.sc,e.atlas,["me","und"');
P('this.tid.has(e)&&this.voice.play(e,n)','this.tid.has(e)&&UP.m5.hear(this.tid.get(e))&&this.voice.play(e,n)');
P('for(let h of M.net.P.values())r(h,Xa[h.col])','for(let h of M.net.P.values())UP.m5.tag(h)&&r(h,UP.m5.col(h))');P('for(let a of M.net.P.values())o(a.x,a.z,a.name,Xa[a.col],13)','{UP.mMap(n,i,e);for(let a of M.net.P.values())UP.m5.tag(a)&&o(a.x,a.z,a.name,UP.m5.col(a),13)}');
P('if(r(M.wp,"#fff"),_e())','if(UP.mMap(s,i,1),r(M.wp,"#fff"),_e())');
P('if(z.dead||M.state==="title")return;let{x:s','if(z.dead||M.state==="title"||UP.m5.on||UP.m5.want)return;let{x:s');
P('for(let g of M.zom.l){if(g.die)continue;let b=g.x-e.x','for(let g of UP.tgts(M.zom.l)){if(g.die)continue;let b=g.x-e.x');P('for(let e of M.zom.l){if(e.die)continue;let n=e.x-z.x','for(let e of UP.tgts(M.zom.l)){if(e.die)continue;let n=e.x-z.x');
P('dmg(t,e,n,i,o,r){if(t.die)return;','dmg(t,e,n,i,o,r){if(t.pvp)return UP.hitP(t.pvp,e,n,r);if(t.die)return;');P('for(let a of M.zom.l)!a.die&&$hy(a.x-n.x,a.z-n.z)<.7','for(let a of UP.tgts(M.zom.l))!a.die&&$hy(a.x-n.x,a.z-n.z)<.7');
P('t:7,net:1})','t:7,net:t.i})');
P('zo=["axe","bat","pistol","shotgun","ak","rifle","molotov"]','zo=["axe","bat","pistol","shotgun","ak","rifle","molotov","m4","smg","lmg","fist"]');
P('molotov:{n:"Молотов",i:"fire",thr:1,rate:.9,am:"molotov"}}','molotov:{n:"Молотов",i:"fire",thr:1,rate:.9,am:"molotov"},m4:{n:"Карбин",i:"gun",dmg:32,rate:.085,mag:30,am:"a762",auto:1,sp:.011,rec:.0105,r:260,rl:1.8,nz:105,len:.66},smg:{n:"Автомат гар буу",i:"gun",dmg:23,rate:.068,mag:32,am:"a9",auto:1,sp:.02,rec:.008,r:95,rl:1.6,nz:75,len:.42},lmg:{n:"Пулемёт",i:"gun",dmg:33,rate:.09,mag:75,am:"a762",auto:1,sp:.022,rec:.013,r:240,rl:3.4,nz:120,len:.78}}');
P('function og(s){','function og(s){const G5=UP.gun&&UP.gun(s);if(G5)return G5;');
// Хойд том шил дундуураа хүрээтэй: src/vehicles.js
P('ku(n,O,(X,Z)=>G(X,Z)?null:[R.glass,yt,0]);','ku(n,O,(X,Z)=>G(X,Z)?null:[R.glass,yt,0]);UP.spine(e,L,O,I,t,s);');
// Цагаан өнгийн хавтан бүр нэг цэгээс өнгөө авна: ирмэг дээрх цагаан цэгэн зураас арилна
P('uv(t,e,n){return[(t%Qo','uv(t,e,n){if(t===15)e=n=.5;return[(t%Qo');
// Дөрвөн спорт машин: src/cars4.js
P('static model(t){return ub[t]||(ub[t]=(()=>{let e=ag(t)','static model(t){return ub[t]||(ub[t]=(()=>{if(UP.C4[t])return UP.m4(t);let e=ag(t)');
P('let i=this.mat=ci(e,{tint:this.tint','let i=this.mat=this.V.x4?UP.mat4(this,e):ci(e,{tint:this.tint');
P('M.world.spots.push(Ob),M.vehs=','M.world.spots.push(Ob),UP.spots4(M.world.spots),M.vehs=');P('M.sv=M.vehs[M.vehs.length-1]','M.sv=M.vehs.find(t=>t.story)');
P('let at=i.pow*1e3/i.mass*(this.sh>0?.35:1);','let at=i.pow*1e3/i.mass*(this.sh>0?.35:1)*(this.pm||1);');P('b*(i.bike?6.4:6.9*(.62+.38*i.off))','b*(i.bike?6.4:6.9*(.62+.38*i.off)*(this.tm||1))');
P('dt=b*1.02,ut=b*(e.hb?.25:1.12)','dt=b*1.02*(this.fg||1),ut=b*(e.hb?.25:1.12)*(this.rg||1)');P('1-(E>0?E*E*.25:E*E*.16)','1-(E>0?E*E*(this.rw||.25):E*E*.16)');
P('a>4&&Math.abs(ot)>.05&&(Q+=It(ot*(e.hb?.55:.85),-.42,.42))','this.df>.12&&a>4?Q=tt(Q+It(ot*.85,-.42,.42),It(1.25*(ot+P*.62),-.62,.62),Math.min(1,this.df*1.4)):a>4&&Math.abs(ot)>.05&&(Q+=It(ot*(e.hb?.55:.85),-.42,.42))');
P('e.lod(n<(e.near.visible?UP.nd+5:UP.nd)||e===t,n)','e.lod(n<(e.near.visible?UP.nd+5:UP.nd)*(ss&&e.V.x4?.62:1)||e===t,n)');
P('di(n.ar||0)])','di(n.ar||0),UP.lkOut(n),UP.fxOut(n)])');P('this.kill(d,u[13]),i.car=d','this.kill(d,u[13]),UP.lkIn(d,u,i),i.car=d');
P('vx:te(u[8],-70,70),vz:te(u[9],-70,70)','vx:te(u[8],-140,140),vz:te(u[9],-140,140)');P('vx:te(r[12],-60,60),vz:te(r[13],-60,60)','vx:te(r[12],-140,140),vz:te(r[13],-140,140)');
P('M.fv=ce(M.fv||o,o,12,s)','M.fv=ce(M.fv||o,o+(UP.fov4||0),12,s)');P('for(let e of["car","moto","diesel"])for(let n of[0,1])s.push(["e"+e+n','for(let e of["car","moto","diesel","sport"])for(let n of[0,1])s.push(["e"+e+n');
P('l=s==="car"?[[92','l=s==="sport"?[[104,.017,.85],[212,.012,.92],[424,.0076,.80],[815,.0044,.62],[1480,.0025,.36]]:s==="car"?[[92');
// Галын булан: src/hall.js. Налуу газрын хашаа: багана, сараалж нь босоо хэвээр, төмөр нь газар дагана
P('Gt(s,i,22.6,n,-32.6),s.box(22.6,-32.6,0,1.35,.55,n-1,n+1.35),jn(s,"ГАЛЫН БУЛАН","#c2282a","#ffffff",1.5,.32,23,n+1.55,-32.02,0)','UP.fire5(s)');
P('i.push(p-o[0],v-r,x-o[1],0,u,0),i.push(0,0,0,0,0,Math.atan2(b-g,m));for(let C of e.pl?[.14,1.02]:[.12,.86,1.08])i.box(0,C,0,m,.035,.035,{c:n});let y=Math.round(m/.22);for(let C=0;C<y;C++)i.box(-m/2+m*(C+.5)/y,.02,0,.026,1.22+C%2*.04,.026,{c:n,f:"xXzZ"});','i.push(p-o[0],v-r,x-o[1],0,u,0);const th=Math.atan2(b-g,m),tn=(b-g)/m,cs=Math.cos(th);for(let C of e.pl?[.14,1.02]:[.12,.86,1.08])i.push(0,C,0,0,0,th).box(0,0,0,m/cs+.012,.035,.035,{c:n}).pop();let y=Math.round(m/.22);for(let C=0;C<y;C++){const X=-m/2+m*(C+.5)/y;i.box(X,.02+tn*X,0,.026,1.22+C%2*.04,.026,{c:n,f:"xXzZ"})}i.push(0,0,0,0,0,th);');
P('i.box(-m/2,-.3,0,.09,1.65,.09,{c:w}),d===f-1&&i.box(m/2,-.3,0,.09,1.65,.09,{c:w})','i.box(-m/2,-.42-(b-g)/2,0,.09,1.77,.09,{c:w}),d===f-1&&i.box(m/2,-.42+(b-g)/2,0,.09,1.77,.09,{c:w})');
// Хоосон гар: зэвсэггүй явах, цохих (src/hud.js тойргоос сонгоно)
P('nn={axe:{','nn={fist:{n:"Хоосон гар",i:"axe",melee:1,bare:1,dmg:15,r:1.6,rate:.36,st:2.5},axe:{');P('z.at=.001,z.am=0','z.at=.001,z.pn=(z.pn||0)+1,z.am=0');
P('arm:t.melee||t.thr?z.at||o?"melee":"swing":o?"aim":t.one?"swing":"low"','arm:t.bare?z.at?z.pn&1?"punchL":"punchR":"swing":t.melee||t.thr?z.at||o?"melee":"swing":o?"aim":t.one?"swing":"low"');
P('arm:m.melee||m.thr?l.ta||g?"melee":"swing"','arm:m.bare?l.ta?"punchR":"swing":m.melee||m.thr?l.ta||g?"melee":"swing"');
P('D==="talk"){let K=l*2.1;','D==="punchR"||D==="punchL"){let K=Math.sin(Math.min(1,G*1.5)*Math.PI),R=D==="punchR",q=[-1.02-K*.50,.30-K*.34,-.06],w5=[-1.05,.34,-.06];L=R?q:w5,N=R?-1.75+K*1.62:-1.85,F=R?[w5[0],-w5[1],.06]:[q[0],-q[1],.06],U=R?-1.85:-1.75+K*1.62}if(D==="talk"){let K=l*2.1;');
P('t.melee||t.thr?(r.position.set(','t.bare?(r.position.set(0,-.2+Math.abs(Math.sin(z.ph))*.011*c,-.36),r.rotation.set(0,0,0)):t.melee||t.thr?(r.position.set(');
P('i.thr?`×${z.inv.molotov||0}`:"Гар зэвсэг"','i.thr?`×${z.inv.molotov||0}`:i.bare?"Хоосон гар":"Гар зэвсэг"');P('oa("wn",i.n+','oa("wn",(i.bare?"Зэвсэггүй":i.n)+');
// Машины шал: хивсний хээний цэнхэр хэсэг шил мэт гялалзаж, зураас болж харагддаг байсан
P('t:R.carpet??15,','');
// Сургуулийн хашааны зүүн талын онгорхой хаалга: үргэлжилсэн төмөр хашаа
P('mv(s,[105.3,-59.9],[106.4,-52.6],1)','ea(s,[[105.3,-59.9],[106.4,-52.6]])');
// Онлайн: зомбигүй, гараашаас ямар ч машин хэдийг ч (src/online.js). Машиныг дугаараар нь олно: M.vehs дахь байраар биш
P('for(let[x,m]of[...this.tc].slice(-12)){let g=t.vehs[x];','for(let[x,m]of UP.tcOut(this.tc)){let g=UP.vid(x);');
P('d=u&&o.vehs[u[0]|0];','d=u&&UP.vid(u[0]|0,2);');P('i.vid>=0&&o.vehs[i.vid]||null','i.vid>=0&&UP.vid(i.vid)||null');
P('let g=o.vehs[e.u[m]|0],b=','let g=UP.vid(e.u[m]|0,1),b=');P('te(r[10],-1,9999)|0','te(r[10],-1,1e8)|0');
P('let e=M.world.spots[t.id];e&&$hy(e.x-t.x,e.z-t.z)>2&&(','let e=M.world.spots[t.id];(t.cld||e&&$hy(e.x-t.x,e.z-t.z)>2)&&(');
P('v:M.vehs.filter(l=>l.y!==null).map(','cv:UP.cvOut(),v:M.vehs.filter(l=>l.y!==null&&!l.cld).map(');P('ip(t.sv>4?t.v:null)','ip(t.sv>4?t.v:null),UP.cvIn(t.cv)');
P('H.awake=2,-ct>4','H.awake=2,(this.mv5||this===n.p.car&&!n.p.seat)&&(H.mv5=1),-ct>4');
P('if(Array.isArray(e.z)&&$hy(i.nx-o.p.x','if(!UP.nz()&&Array.isArray(e.z)&&$hy(i.nx-o.p.x');
P('else if(e==="h"){let a=te(n[0],0,60);','else if(e==="h"){if(UP.nz())return;let a=te(n[0],0,60);');
P('`${this.s.n} зомбинд хүрээлэгджээ. Очиж авар.`','`${this.s.n} ${UP.nz()?"тусламж хүсэж байна. Очиж ав.":"зомбинд хүрээлэгджээ. Очиж авар."}`');
P('i.say("Ногоон утаа руу оч. Зомби ч утааг хардаг.",5)','i.say(UP.nz()?"Ногоон утаа руу оч.":"Ногоон утаа руу оч. Зомби ч утааг хардаг.",5)');
// Тоглоомууд: алхахаас өмнөх товч (UP.gPre), биеийн гар (UP.hands), мэдээ (g), камерын зай
// Тавьсан талбай, зам дээр бут, чулуу ургахгүй
P('&&!this.inB(d,p,1.6)&&!(this.tw&&this.trod(d,p))','&&!this.inB(d,p,1.6)&&!Bg(d,p)&&!(this.tw&&this.trod(d,p))');P('if(ri(g,b).d<8)continue;let v=wt(g,b),y=.35','if(ri(g,b).d<8||Bg(g,b))continue;let v=wt(g,b),y=.35');
P('o(640,705,"Наадмын талбай")','o(640,705,"Наадмын талбай"),o(628,505,"Машинтай хөл бөмбөг")');P('if($hy(z.x-715,z.z-448)<60)return"Цэнгэлдэх"','if($hy(z.x-628,z.z-505)<50)return"Машинтай хөл бөмбөг";if($hy(z.x-715,z.z-448)<60)return"Цэнгэлдэх"');
// Машинтай тоглоомын талбай дээр дугуй сайн барина
P('x&&(b=Math.min(b,.26));let v=this.y>this.gy+.12','x&&(b=Math.min(b,.26)),b*=this.gk||1;let v=this.y>this.gy+.12');P('d=f.w===_r&&f.d<4.2;this.pave=d;','d=f.w===_r&&f.d<4.2;this.pave=d||this.gk>1;');
P('QR(s),Gb(s),$R(s),UP.tick(s);','UP.gPre(s)||QR(s),Gb(s),$R(s),UP.tick(s);');
P('s.gd&&Uz(t,s,e)','s.hd5&&UP.hands(t,s,e),s.gd&&Uz(t,s,e)');
P('fo:UP.fore[l.w]};f&&f.g?','fo:UP.fore[l.w],...UP.pBody(l)};f&&f.g?');
P('m:UP.mOut&&UP.mOut()}','m:UP.mOut&&UP.mOut(),g:UP.gOut(),p:UP.pOut()}');P('this.acc>(this.tr.gap||.082)','this.acc>(UP.AR&&UP.AR.on&&UP.gm.peers().length?UP.AR.gap(this.tr):this.tr.gap||.082)');P('UP.mIn&&UP.mIn(i,e.m),','UP.mIn&&UP.mIn(i,e.m),UP.gIn(i,e.g),UP.pIn(i,e.p),');
P('z.dead?4:Ct.aim?1.55:2.9','z.dead?4:Ct.aim?1.55:UP.cdt||2.9');P('a-.02+(Ct.aim?.02:.06)','a-.02+(Ct.aim?.02:.06)+(UP.cht||0)');
P('*tt(1,.5,z.cr)*','*tt(1,.5,z.cr)*(UP.mvk??1)*');P('o.pk&&(o.visible=!t.base||!!t.bike)','o.pk&&(o.visible=(!t.base||!!t.bike)&&!this.ng&&!(t.ps&&t.ps.np))');
// Private calls: the microphone goes to one friend only; the relay carries a named packet that everybody else drops.
P('e.tr&&e.tr.sender.replaceTrack(t).catch(()=>{})','e.tr&&e.tr.sender.replaceTrack(UP.to5(e.id)?t:null).catch(()=>{})');
P('t.tr=n,this.track&&await n.sender.replaceTrack(this.track)','t.tr=n,this.track&&UP.to5(t.id)&&await n.sender.replaceTrack(this.track)');P('t.tr=i,this.track&&await i.sender.replaceTrack(this.track)','t.tr=i,this.track&&UP.to5(t.id)&&await i.sender.replaceTrack(this.track)');
P('voice(t){if(!this.P.size)return;let e=this.cover();','voice(t){if(!this.P.size)return;let d5=UP.pv5();if(d5!==null){let p=this.P.get(d5);if(!p||p.up)return;let b=new Uint8Array(8+t.length);for(let i=0;i<8;i++)b[i]=d5.charCodeAt(i);b.set(t,8);this.out(8,b,this.cover([p]));return}let e=this.cover();');
P('else if(e.t===Ld)this.onmusic&&this.onmusic(t.id,e.b);','else if(e.t===8){if(String.fromCharCode(...e.b.subarray(0,8))!==this.id||e.c<=(t.vl||0))return;t.vl=e.c,this.onvoice&&this.onvoice(t.id,e.b.subarray(8))}else if(e.t===Ld)this.onmusic&&this.onmusic(t.id,e.b);');
P('let l=c[9]===126,h=Rc(','let l=c[9]===126||c[9]===125,h=Rc(');P('if(l){this.onmusic&&this.onmusic(h,c.subarray(10));return}this.onvoice','if(c[9]===125){String.fromCharCode(...c.subarray(10,24)).trim()===this.id&&this.onvoice&&this.onvoice(h,c.subarray(24));return}if(l){this.onmusic&&this.onmusic(h,c.subarray(10));return}this.onvoice');
P('voice(t){let e=new Uint8Array(10+t.length),n=this.id.padEnd(10);','voice(t){let d5=UP.pv5();if(d5==="")return;if(d5){let q=new Uint8Array(14+t.length),w=d5.padEnd(14);for(let i=0;i<14;i++)q[i]=w.charCodeAt(i);q.set(t,14);t=q}let e=new Uint8Array(10+t.length),n=d5?this.id.padEnd(9)+"}":this.id.padEnd(10);');
P('i.g.gain.value=this.vol*1.15,','i.g.gain.value=this.vol*1.15*UP.gn5(t),');P('n.volume=this.deaf?0:Math.min(1,this.vol);let i=n.play()','n.volume=this.deaf?0:Math.min(1,this.vol)*UP.gn5(t);let i=n.play()');
P('t.time-x.t<(x.o[2]==="s"?iR:sR)','t.time-x.t<(x.o[2]==="s"?iR:x.o[2]==="pi"?.55:sR)');
P('!(M.fp&&!z.dead)&&!M.scope&&M.cd>.75;','!(M.fp&&!z.dead&&!UP.lfp())&&!M.scope&&(M.fp||UP.sfi||M.cd>.75);');P('a.visible=!(e&&M.fp);let o=Ct.aim','a.visible=!((e||UP.lfp())&&M.fp&&!UP.sfi);let o=Ct.aim');P('r.visible=!!(M.fp&&!e&&!z.dead&&!M.scope)','r.visible=!!(M.fp&&!e&&!z.dead&&!M.scope&&!UP.lfp())');
P('CR().catch(',fs.readFileSync('src/vehicles.js','utf8')+'\n'+fs.readFileSync('src/world-ui.js','utf8')+'\n'+fs.readFileSync('src/gait.js','utf8')+'\n'+fs.readFileSync('src/school.js','utf8')+'\n'+fs.readFileSync('src/perf.js','utf8')+'\n'+fs.readFileSync('src/guns.js','utf8')+'\n'+fs.readFileSync('src/gear.js','utf8')+'\n'+fs.readFileSync('src/cars4.js','utf8')+'\n'+fs.readFileSync('src/places.js','utf8')+'\n'+fs.readFileSync('src/hall.js','utf8')+'\n'+fs.readFileSync('src/hud.js','utf8')+'\n'+fs.readFileSync('src/khangai.js','utf8')+'\n'+fs.readFileSync('src/match.js','utf8')+'\n'+fs.readFileSync('src/bots.js','utf8')+'\n'+fs.readFileSync('src/cross.js','utf8')+'\n'+fs.readFileSync('src/share.js','utf8')+'\n'+fs.readFileSync('src/online.js','utf8')+'\n'+fs.readFileSync('src/pc.js','utf8')+['party','ball','hoop','volley','wheels','carball','race','cops','look','pose','life','phone','s2/pose','s2/crew','s2/arena','s2/post','s2/game','s2/steps','s2/hoops','s2/hoops2','s2/ui','s2/show','s2/volley','s2/volley2','s2/life','s2/net','s2/club','photo','occ','fast','light','grass','play','full'].map(f=>'\n'+fs.readFileSync(`src/${f}.js`,'utf8')).join('')+'\nCR().catch(');
// Far cars: the simplifier averaged opposite faces of a wheel to an empty normal, which the shader turned into "not a number" and bloom into a white lamp.
P('let C=y[12],S=$hy(y[3],y[4],y[5])||1;for(let P=0;P<3;P++)x[w*3+P]','let C=y[12],S=$hy(y[3],y[4],y[5]);if(S<.03*C){const q=[0,0,0],e=j=>[h[j][0]/h[j][12],h[j][1]/h[j][12],h[j][2]/h[j][12]];for(let j=0;j<u.length;j+=3){if(u[j]!==w&&u[j+1]!==w&&u[j+2]!==w)continue;const a=e(u[j]),b=e(u[j+1]),c=e(u[j+2]),n=[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])],o=n[0]*y[0]+n[1]*(y[1]-.6*C)+n[2]*y[2]*.2<0?-1:1;for(let k=0;k<3;k++)q[k]+=n[k]*o}S=$hy(q[0],q[1],q[2]);if(S<1e-9){q[0]=0;q[1]=1;q[2]=0;S=1}y[3]=q[0];y[4]=q[1];y[5]=q[2]}for(let P=0;P<3;P++)x[w*3+P]');
P('vec3 c=min(texture(tC,min((v+d*uE)*uS,uM)).rgb,vec3(40.));float l=max(c.r,max(c.g,c.b));','vec3 c=texture(tC,min((v+d*uE)*uS,uM)).rgb;if(!(c.r+c.g+c.b>=0.))return vec3(0.);c=min(c,vec3(40.));float l=max(c.r,max(c.g,c.b));');
// Апп (Google Play) ба онлайны дүрэм: src/play.js
P('UP={bp:{value:1},nd:32,','UP={play:(()=>{try{const s=sessionStorage;if(/[?&]play=1\\b/.test(location.search)||/^android-app:\\/\\/mn\\.uyanga\\.game\\b/.test(document.referrer))s.setItem("play5","1");return s.getItem("play5")==="1"?1:0}catch{return /[?&]play=1\\b/.test(location.search)?1:0}})(),bp:{value:1},nd:32,');
P('location.href.split("#")[0]+"#"+l:""','location.href.split(UP.play?/[?#]/:"#")[0]+"#"+l:""');
P('e.urls||window.__brokers||rR','e.urls||window.__brokers||(UP.play?["wss://ub2030.ub2030.workers.dev/mq",...rR]:rR)');
P('K.innerHTML="",t.on?Y(K):S(K)','K.innerHTML="",t.on?Y(K):S(K),UP.pft(K)');
P('for(let $ of t.P.values())H($.name,$.col,Math.round($.hp)+"%"+O($));','for(let $ of t.P.values())H($.name,$.col,Math.round($.hp)+"%"+O($)),UP.prow(K.lastChild,$,v);UP.plog(K,v);');
P('Qe("bnet").onclick=()=>m()','Qe("bnet").onclick=()=>UP.rul(m)');P('{open:m,close:g,','{open:()=>UP.rul(m),close:g,');
P('event(t,e,n){if(UP.mEv&&UP.mEv(t,e,n))return;','event(t,e,n){if(UP.bev(t,e,n)||UP.mEv&&UP.mEv(t,e,n))return;');
P('i.name=Rc(e.n,14)||"Тоглогч"','i.name=UP.cw(Rc(e.n,14))||"Тоглогч"');
P('t.ontrack=(e,n)=>this.voice.track(e,n)','t.ontrack=(e,n)=>this.voice.track(e,n&&UP.blk(this.tid.get(e)||"")?null:n)');
P('UP.m5.hear(this.tid.get(e))&&','!UP.blk(this.tid.get(e)||"")&&UP.m5.hear(this.tid.get(e))&&');
// People: the picture sheet repainted by art/people.py.
/* даавууны хээ: нарийн нэхээс, зөөлөн атираа */
P('o(27,()=>{a("#fff");for(let h=0;h<128;h++)n.fillStyle=`rgba(0,0,0,${.03+i()*.07})`,n.fillRect(h*2,0,1,kt),n.fillStyle=`rgba(0,0,0,${.03+i()*.06})`,n.fillRect(0,h*2,kt,1);for(let h=0;h<26;h++){let f=i()*kt,u=i()*kt,d=30+i()*70,p=n.createLinearGradient(f-9,0,f+9,0);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,`rgba(0,0,0,${.05+i()*.12})`)','o(27,()=>{a("#fff");for(let h=0;h<256;h++)n.fillStyle=`rgba(0,0,0,${.012+i()*.034+(h%2)*.03})`,n.fillRect(h,0,.55,kt),n.fillStyle=`rgba(0,0,0,${.010+i()*.030+(h%2)*.03})`,n.fillRect(0,h,kt,.55);for(let h=0;h<14;h++){let f=i()*kt,u=i()*kt,d=60+i()*90,p=n.createLinearGradient(f-9,0,f+9,0);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.5,`rgba(0,0,0,${.015+i()*.04})`)');
{const k=/Qv="data:image\/webp;base64,[A-Za-z0-9+\/=]+"/,n=(js.match(new RegExp(k.source,'g'))||[]).length;if(n!==1){bad=1;console.log('MATCH people',n)}const w=fs.readFileSync('src/people.webp').toString('base64');js=js.replace(k,()=>`Qv="data:image/webp;base64,${w}"`)}
// Photos on the walls, the ground and in the sky.
for(const[x,y]of require('./src/photo.patch.js'))P(x,y);
for(const[x,y]of require('./src/fast.patch.js'))P(x,y);for(const[x,y]of require('./src/grass.patch.js'))P(x,y);
// Гэрлийн зураг 192 м өргөн, утсанд 384, компьютерт 512 цэг: 1, 3.5, 10 м-ийн дундаж хэдэд дэх жижигрүүлэлт вэ
for(const[x,y]of require('./src/light.patch.js'))P(x,y.split('${G5W}').join('192.').split('${G5A}').join('1.6').split('${G5B}').join('3.3').split('${G5C}').join('4.9').split('${G5X}').join('1.1').split('${G5Y}').join('3.6').split('${G5Z}').join('10.').split('${G5H}').join('.95,.42,.155'));
if(process.env.DBG)js=js.replace('CR().catch(','M.UP=UP;UP.Zn=()=>Zn;UP.ri=ri;UP.wt=wt;UP.zt=zt;UP.kz=kz;UP.dd=dd;UP.ft=ft;UP.Vn=Vn;UP.gt=gt;UP.R=R;UP.pi=()=>pi;UP.In=In;UP.he=he;Object.defineProperty(UP,"dn",{get:()=>dn});UP.T3=B;CR().catch(');
const H=(a,b)=>{const c=html.split(a).length-1;if(c!==1){bad=1;console.log('HTML',c,a)}else html=html.split(a).join(b)};
const a=html.indexOf('<script>')+8,b=html.indexOf('</script>',a);
let head=html.slice(0,a),tail=html.slice(b);html=head;
// iPhone-ийн дэлгэцэнд нэмэхэд: өөрийн дүрс, нэртэй, Safari-гийн мөргүй нээгдэнэ (src/full.js)
H('<meta name="mobile-web-app-capable" content="yes">','<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="УЯНГА"><link rel="apple-touch-icon" href="icon-180.png">');
H('</style></head>',`#tel{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:3px;line-height:1}#tel i{font-style:normal;font-size:15px;color:rgba(239,230,210,.25)}#tel i.on{color:#6fe07a;text-shadow:0 0 8px #3fd04d}#tel b{font-size:15px!important;min-width:14px;color:var(--ochre)}#dsl,#dsr{bottom:calc(135px + var(--sb));width:52px;height:34px;padding:0;font-size:17px}#dsl{left:calc(34px + var(--sl))}#dsr{left:calc(130px + var(--sl))}#dr .ab.sg{background:rgba(70,190,85,.85);color:#fff}#dr.pas #dsl,#dr.pas #dsr{display:none!important}#dwh:not([hidden])~#dsl{left:calc(172px + var(--sl));bottom:calc(66px + var(--sb))}#dwh:not([hidden])~#dsr{left:calc(172px + var(--sl));bottom:calc(22px + var(--sb))}\n${fs.readFileSync('src/hud.css','utf8')}\n</style></head>`);
H('<button class="ab dt" id="dgas"','<button class="ab dt" id="dsl" aria-label="Зүүн дохио">◀</button><button class="ab dt" id="dsr" aria-label="Баруун дохио">▶</button><button class="ab dt" id="dgas"');
H('<div id="speed"><div><b id="sv">0</b> км/ц</div>','<div id="speed"><svg id="spg" viewBox="0 0 200 200" fill="none"></svg><div class="sn"><b id="sv">0</b><em>км/ц</em></div><div id="gic"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M11 5c5 0 9 3 9 7s-4 7-9 7c1.500-4 1.500-10 0-14zM2 7h6M2 12h6M2 17h6"/></svg></i><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M3 6a11 11 0 0 0 0 12M21 6a11 11 0 0 1 0 12M12 9.500v3M12 15v.1"/></svg></i><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 20V5h8v15zM5 11h8M13 9l4 3v5a1.500 1.500 0 0 0 3 0V9l-3-3"/></svg></i><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 9h3l2-3h6v3h3l2 3v5h-3l-2 2H9l-3-3H4z"/></svg></i></div>');
H('<button data-t="map">Зураг</button>','<button data-t="cars">Машин</button><button data-t="me">Дүр</button><button data-t="map">Зураг</button>');
H('<div class="bars"><div class="bar" id="bh">','<div class="bars"><div class="bar" id="bh">');
H('C бөхийх','Ctrl (эсвэл C) суух');
H('Tab цүнх, M зураг','Tab цүнх, M зураг. Машинд: Z/C эргэх дохио, G аваарын дохио, B арагш харах, V 4 камер');
if(bad)process.exit(1);
new (require('vm').Script)(js);
js=js.replace('high:{px:1920,post:1,ms:4,','high:{px:1920,post:1,ms:matchMedia("(pointer:coarse)").matches?2:4,');{const z=fs.readFileSync('assets/sport.bin'),h=require('crypto').createHash('md5').update(z).digest('hex').slice(0,8);fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/sport.bin',z);js=js.replace('UP.sportUrl||"sport.bin"','UP.sportUrl||"sport.bin?v='+h+'"')}{const c=require('crypto').createHash('md5');fs.mkdirSync('public/photo',{recursive:true});for(const f of fs.readdirSync('assets/photo')){const z=fs.readFileSync('assets/photo/'+f);c.update(z);fs.writeFileSync('public/photo/'+f,z)}js=js.replace('"?v=PHV"','"?v='+c.digest('hex').slice(0,8)+'"')}for(const f of['index.html','uyanga-mongol.html'])fs.writeFileSync('public/'+f,html+js+tail);if(fs.existsSync('assets/web'))fs.cpSync('assets/web','public',{recursive:true});console.log('ok',(html+js+tail).length);
