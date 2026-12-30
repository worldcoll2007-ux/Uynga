// Shader changes that put the photos of src/photo.js on the ground, the roads, the walls and the sky. [old text, new text], every old text exists once.
module.exports=[
/* газар */
['Lu(f),I1(f),Object.assign(f.uniforms,a),','Lu(f),I1(f),Object.assign(f.uniforms,a),UP.PH.u(f.uniforms),'],
['${mg}varying vec3 vWN;varying vec4 vM;uniform sampler2D uTown,uD1,uD2,uNear;','${UP.PH.h}${mg}varying vec3 vWN;varying vec4 vM;uniform sampler2D uTown,uD1,uD2,uNear;'],
['if(nf>.004){vec4 a=texture2D(uD1,vLo/2.),a2=texture2D(uD1,vLo.yx/6.4+.37)',`vec3 pS=vec3(1.),pG=vec3(1.);
    if(uPh>.5){vec2 p=vWp.xz,p2=vec2(p.y,-p.x);float w=smoothstep(.30,.70,n1*.6+n2*.4);vec4 nS=texture(uPN,vec3(p/2.56,0.)),nG=texture(uPN,vec3(p/2.1,1.));
     pG=texture(uPA,vec3(p/2.1,1.)).rgb;pS=texture(uPA,vec3(p/2.56,0.)).rgb;if(uPh>.8){pG=mix(pG,texture(uPA,vec3(p2/5.3+.37,1.)).rgb,.28+.42*w);pS=mix(pS,texture(uPA,vec3(p2/8.1+.21,0.)).rgb,.22+.42*w);}pG/=.30;pS/=.30;
     k=mix(k,smoothstep(.34,.64,k+(nG.b-nS.b)*.55),nf);dn=mix((nS.rg-.5)*2.4,(nG.rg-.5)*2.,k)*nf;}
    else if(nf>.004){vec4 a=texture2D(uD1,vLo/2.),a2=texture2D(uD1,vLo.yx/6.4+.37)`],
['vec3 base=mix(so,gc,k)*al*(.80+n2*.24+n3*.16);','vec3 base=mix(so*pS,gc*pG,k)*al*(.80+n2*.24+n3*.16);'],
['base=mix(base,vec3(.80,.845,.91)*(.90+n1*.12)*mix(1.,.84+al*.16,nf),sn);dn*=1.-sn*.86;',`{vec3 sw=vec3(.80,.845,.91)*(.90+n1*.12);if(uPh>.5&&sn>.01){vec3 s5=texture(uPA,vec3(vWp.xz/3.7,3.)).rgb;if(uPh>.8)s5=mix(s5,texture(uPA,vec3(vWp.zx/11.3,3.)).rgb,.4);sw*=s5/.30;dn=mix(dn,(texture(uPN,vec3(vWp.xz/3.7,3.)).rg-.5)*1.7*nf,sn);}else{sw*=mix(1.,.84+al*.16,nf);dn*=1.-sn*.86;}base=mix(base,sw,sn);}`],
['{vec3 V=normalize(cameraPosition-vWp);\n     float bk=','{vec3 V=normalize(cameraPosition-vWp);if(uNn>.01)outgoingLight+=diffuseColor.rgb*lampL(vWp,normalize(vWN));\n     float bk='],
/* засмал зам */
['let l=oc();c.uniforms.uD1=l.uD1,','let l=oc();UP.PH.u(c.uniforms);c.uniforms.uD1=l.uD1,'],
['varying vec3 vWp;uniform sampler2D uG,uD1;uniform float uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc;\n${k1}`).replace("#include <color_fragment>",`float dist=length(vWp-cameraPosition),nf=1.-smoothstep(12.,60.,dist);','varying vec3 vWp;uniform sampler2D uG,uD1;uniform float uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc;\n${UP.PH.h}${k1}`).replace("#include <color_fragment>",`float dist=length(vWp-cameraPosition),nf=1.-smoothstep(12.,60.,dist);'],
['diffuseColor.rgb*=mix(1.,.55+a.b*.95,nf)*(.80+n2*.40);','if(uPh>.5){vec3 p5=texture(uPA,vec3(vWp.xz/2.7,2.)).rgb;if(uPh>.8)p5=mix(p5,texture(uPA,vec3(vWp.zx/8.3,2.)).rgb,.35);diffuseColor.rgb*=p5/.30*(.84+n2*.32);a=vec4(texture(uPN,vec3(vWp.xz/2.7,2.)).rg*1.3-.15,.5,.5);}else diffuseColor.rgb*=mix(1.,.55+a.b*.95,nf)*(.80+n2*.40);'],
['{vec3 V=normalize(cameraPosition-vWp);float rg=.10*nf*(1.-pud*.85);','{vec3 V=normalize(cameraPosition-vWp);if(uNn>.01)outgoingLight+=diffuseColor.rgb*lampL(vWp,vec3(0.,1.,0.));float rg=.10*nf*(1.-pud*.85);'],
/* шороон зам, замын хөвөө */
['let n=oc();e.uniforms.uD1=n.uD1,','let n=oc();UP.PH.u(e.uniforms);e.uniforms.uD1=n.uD1,'],
['varying float vA;varying vec3 vWp;uniform sampler2D uG,uD1;uniform vec3 cSoil;','${UP.PH.h}varying float vA;varying vec3 vWp;uniform sampler2D uG,uD1;uniform vec3 cSoil;'],
['diffuseColor.rgb=(cSoil*1.16+vec3(.035))*vColor*mix(1.,a.b*1.4+b.b*.62,nf)*(.78+n2*.44);','vec3 pR=vec3(mix(1.,a.b*1.4+b.b*.62,nf));if(uPh>.5){pR=texture(uPA,vec3(vWp.xz/2.3,0.)).rgb;if(uPh>.8)pR=mix(pR,texture(uPA,vec3(vWp.zx/7.1+.4,0.)).rgb,.35);pR/=.30;vec4 q=texture(uPN,vec3(vWp.xz/2.3,0.));a=vec4(q.rg*1.3-.15,.5,q.b);b=vec4(.5);}diffuseColor.rgb=(cSoil*1.16+vec3(.035))*vColor*pR*(.78+n2*.44);'],
['reflectedLight.directDiffuse*=cshade(vWp)*fshade(vWp);`)','reflectedLight.directDiffuse*=cshade(vWp)*fshade(vWp);if(uNn>.01)reflectedLight.indirectDiffuse+=diffuseColor.rgb*lampL(vWp,vec3(0.,1.,0.));`)'],
/* барилга: шил, шөнийн цонх, гудамжны гэрэл */
['i.uniforms.uSnow=gt.snow,i.uniforms.uWet=gt.wet,n&&(i.uniforms.uTint=n)','UP.PH.u(i.uniforms),i.uniforms.uSnow=gt.snow,i.uniforms.uWet=gt.wet,n&&(i.uniforms.uTint=n)'],
['varying float vTi;varying vec3 vWN;uniform float uSnow,uWet,uT,uBp;','varying float vTi;varying vec3 vWN;uniform float uPh;${UP.PH.lamp}uniform float uSnow,uWet,uT,uBp;'],
['float gm=smoothstep(.012,.05,sampledDiffuseColor.b-sampledDiffuseColor.r)','float gd5=sampledDiffuseColor.b-sampledDiffuseColor.r,gm=${s===M.atlas?"uPh>.5?smoothstep(.006,.018,gd5):":""}smoothstep(.012,.05,gd5)'],
['   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"env"+JSON.stringify([','   if(uNn>.01){vec3 wL=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xyz;outgoingLight+=diffuseColor.rgb*lampL(wL,normalize(vWN))*step(vTi,9.9);${s===M.atlas&&bm&&!t.paint?`\n   #ifdef USE_MAP\n   {float g3=step(2.5,vTi)*step(vTi,4.5),gw=max(smoothstep(.006,.018,sampledDiffuseColor.b-sampledDiffuseColor.r)*step(vTi,.45),g3)*step(.02,abs(vWN.x)+abs(vWN.z)),h5=fract(vTi*41.7),h6=fract(vTi*97.3);if(gw>.01&&h5<.40&&uPh>.5){float l5=mix(dot(sampledDiffuseColor.rgb,vec3(.333)),.11+.05*sin(vMapUv.x*310.)*h6,g3);vec3 wc=mix(vec3(1.,.60,.26),vec3(.86,.92,1.),step(.78,h6));outgoingLight=mix(outgoingLight,wc*(.20+l5*4.2)*(.55+.75*h6),gw*uNn);}}\n   #endif\n`:""}}\n   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"env"+JSON.stringify([s===M.atlas,'],
/* мод, бут: навч бүрийн өнгөний ялгаа */
['lc*=mix(vec3(.80,.92,1.),vec3(1.22,1.10,.86),vTr);','lc*=mix(vec3(.80,.92,1.),vec3(1.22,1.10,.86),vTr);if(uPh>.5)lc*=1.+vec3(.24,.05,-.26)*clamp((sampledDiffuseColor.r-sampledDiffuseColor.b)*62.,-1.,1.);'],
/* улирлын өнгө: бодит талын ногоо */
['summer:{dry:[.212,.202,.084],lush:[.122,.166,.054],fr:[.075,.112,.038]','summer:{dry:[.196,.190,.100],lush:[.106,.142,.060],fr:[.060,.086,.038]'],
['leaf:[.118,.192,.048],need:[.066,.125,.036]','leaf:[.088,.140,.044],need:[.054,.094,.038]'],
['autumn:{dry:[.365,.262,.115],lush:[.305,.226,.082],fr:[.245,.16,.052]','autumn:{dry:[.330,.258,.148],lush:[.268,.212,.108],fr:[.205,.145,.062]'],
['leaf:[.62,.36,.04],need:[.6,.33,.036]','leaf:[.50,.29,.050],need:[.48,.28,.045]'],
['spring:{dry:[.3,.238,.132],lush:[.215,.222,.082]','spring:{dry:[.285,.236,.150],lush:[.186,.196,.092]'],
['leaf:[.3,.47,.1],need:[.24,.4,.1]','leaf:[.20,.30,.082],need:[.16,.25,.080]'],
/* хуудсыг дахин зурах */
['let l=t||new B.CanvasTexture(e);return t&&(t.dispose()','UP.PH.draw(n,s);let l=t||new B.CanvasTexture(e);return t&&(t.dispose()'],
/* тэнгэр */
['uniforms:this.u,vertexShader:"varying vec3 d;','uniforms:Object.assign(this.u,{tK:UP.PH.k,uK:UP.PH.sky}),vertexShader:"varying vec3 d;'],
['uniform vec3 top,hor,sun,sc;uniform float cov,t,night,fl;','uniform vec3 top,hor,sun,sc;uniform float cov,t,night,fl,uK;uniform sampler2D tK;'],
['if(v.y>.015){vec2 p=v.xz/(v.y+.09)*1.25+vec2(t*.006,t*.003);',`if(uK>.5&&v.y>0.){float az=atan(v.z,v.x)/6.2831853+t*.00022,el=1.-asin(clamp(v.y,0.,1.))/1.5707963,ov=smoothstep(.46,.86,cov);vec3 uv=vec3(0.,1.,2.)/3.+clamp(el,.002,.998)/3.;
    float a=texture2D(tK,vec2(az,uv.x)).r,s1=texture2D(tK,vec2(az,uv.y)).r,s2=texture2D(tK,vec2(az*1.,uv.z)).r;float ed=a*(1.-a)*4.;if(ed>.03){vec2 q=v.xz/(v.y+.16)*7.+t*.004;a=clamp(a+(fb(q)-.47)*ed*.95,0.,1.);}
    a*=smoothstep(.0,.16,cov);float A=mix(a,1.,ov),s=mix(s1,s2*.93,ov);s*=s;float lo=smoothstep(.42,.04,sun.y)*smoothstep(-.12,.02,sun.y);
    vec3 wh=mix(hor,hr,.6)*(.72-.10*ov)+sc*(.62*(1.-ov*.78)+.30*lo)+sc*pow(sd,9.)*(1.-.72*a)*.75*(1.-ov*.6),dk=mix(hor,top,.40)*(.66-.08*ov);vec3 cl=mix(dk,wh,smoothstep(.04,.72,s))+fl*vec3(.8,.85,1.);
    c=mix(c,cl,A*smoothstep(.0,.11,v.y)*.97);}
   else if(v.y>.015){vec2 p=v.xz/(v.y+.09)*1.25+vec2(t*.006,t*.003);`],
/* эцсийн өнгө: зургийн аппарат шиг зөөлөн тод хэсэг (AgX муруй) */
['void main(){vec3 e=t(v);\n    #ifdef SS',`vec3 agx(vec3 c){c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*max(c,0.);c=clamp(((log2(max(c,1e-10))+12.47393)/16.5-.606)*1.30+.606,0.,1.);vec3 x=c*c,y=x*x;c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(vec3(l)+(c-l)*1.14,0.),vec3(1.06));c=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;return pow(clamp(c,0.,1.),vec3(2.2));}
   void main(){vec3 e=t(v);\n    #ifdef SS`],
['c*=uG.x*(1.-dot(q,q)*uH.y);c=aces(c);','c*=uG.x*(1.-dot(q,q)*uH.y);c=agx(c*1.20);'],
['tt(1,.86,t.sn>.3?gt.snow.value*(1-s):0),t0.sat=tt(1.10+.10*M.sky.cur.c,.96,s)','tt(1,.97,t.sn>.3?gt.snow.value*(1-s):0),t0.sat=tt(1.02+.06*M.sky.cur.c,.92,s)'],
['lerp(g.setRGB(.1,.26,.62),p)','lerp(g.setRGB(.078,.212,.53),p)'],
/* нар жаргахад нарны талд улбар, эсрэг талд хөхөвтөр */
['float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.55));','float y=max(v.y,0.);vec3 hr=hor;if(uK>.5){float lo=smoothstep(.45,.04,sun.y)*smoothstep(-.16,.0,sun.y),aw=.5-.5*dot(normalize(v.xz+1e-4),normalize(sun.xz+1e-4));float lm=dot(hor,vec3(.33));hr=mix(hor,vec3(.80,.94,1.26)*lm,lo*smoothstep(.12,.85,aw)*.80);hr=mix(hr,vec3(1.30,.86,.40)*lm,lo*smoothstep(.30,.0,aw)*.45);}vec3 c=mix(hr,top,pow(smoothstep(0.,.62,y),.55));'],
/* үдшийн тэнгэр: ягаан биш шар улбар, од жижиг олон, Тэнгэрийн заадас */
['x=Ye(.42,.02,Math.abs(u-.08))*Ye(-.16,-.02,u)','x=Ye(.33,.02,Math.abs(u-.08))*Ye(-.16,-.02,u)'],
['g.setRGB(1.02,.33,.30),x*(1-v*.55)*.86','g.setRGB(1.02,.42,.24),x*(1-v*.55)*.84'],
['g.setRGB(.40,.17,.42),x*(1-v*.6)*.62','g.setRGB(.29,.20,.40),x*x*(1-v*.6)*.45'],
['vec2 q=vec2(atan(v.z,v.x)*150.,v.y*170.);vec2 g=floor(q);float s=h(g);float st=smoothstep(.985,1.,s)*smoothstep(.45,.05,length(fract(q)-.5));c+=vec3(.8,.88,1.)*st*(night-.55)*1.7*(1.-cov)*smoothstep(0.02,.2,v.y)*1.6;','vec2 q=vec2(atan(v.z,v.x)*210.,v.y*250.),g=floor(q);float s=h(g),st=smoothstep(.968,1.,s);st*=st*st*smoothstep(.25,.02,length(fract(q)-.5-.3*vec2(h(g+7.)-.5,h(g+3.)-.5)));float sn=(night-.55)*(1.-cov)*smoothstep(.02,.2,v.y);c+=mix(vec3(.72,.84,1.),vec3(1.,.88,.72),h(g+11.))*st*sn*5.2;if(uK>.5){float mb=dot(v,vec3(.52,.40,-.755))*2.7,mw=exp(-mb*mb);if(mw>.03)c+=vec3(.105,.115,.165)*mw*pow(fb(v.xz*3.1+v.y*4.3),1.6)*sn*1.5;}'],
/* гэрэл зураг дээр гадаргын товгор сул */
['hx,-.35,.35)*k*r1+clamp(hy,-.35,.35)*k*r2);','hx,-.35,.35)*k*r1+clamp(hy,-.35,.35)*k*r2)*(uPh>.5?.42*(1.-smoothstep(6.,24.,dz)):1.);'],
];
