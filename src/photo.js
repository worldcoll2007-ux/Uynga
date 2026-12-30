/* ===== Жинхэнэ зураг: хана, дээвэр, газар, зам, цасны гэрэл зураг, тэнгэрийн жинхэнэ үүл (CC0: Poly Haven, ambientCG), шөнийн гэрэлтүүлэг.
   Тоглоом эхлээд зурсан дүрсээр ажиллаж, гэрэл зураг татагдаж дуусмагц солигдоно. Татагдахгүй бол хуучнаараа явна. ===== */
{
 const ph=matchMedia("(pointer:coarse)").matches,PH=UP.PH={on:{value:0},sky:{value:0},ready:0},V4=B.Vector4;
 const blank=(v,srgb)=>{const t=new B.DataArrayTexture(new Uint8Array([v,v,v,v].flatMap(x=>[x,x,x,255])),1,1,4);t.format=B.RGBAFormat;if(srgb)t.colorSpace=B.SRGBColorSpace;t.needsUpdate=!0;return t};
 PH.a={value:blank(149,1)};PH.n={value:blank(128)};PH.k={value:new B.DataTexture(new Uint8Array([0,0,0,255]),1,1)};PH.k.value.needsUpdate=!0;
 /* гудамжны гэрэл: хамгийн ойрын 8 */
 PH.l={value:Array.from({length:8},()=>new V4)};PH.nn={value:0};
 PH.u=u=>{u.uPA=PH.a;u.uPN=PH.n;u.uPh=PH.on;u.uNl=PH.l;u.uNn=PH.nn};
 PH.lamp="uniform vec4 uNl[8];uniform float uNn;vec3 lampL(vec3 p,vec3 n){float s=0.;for(int i=0;i<"+(ph?5:8)+";i++){vec4 L=uNl[i];if(L.w<=0.)continue;vec3 d=L.xyz-p;float q=dot(d,d);if(q>620.)continue;float l=sqrt(q),c=d.y/l;s+=L.w*(.12+.88*max(dot(n,d)/l,0.))/(1.+q*.075)*smoothstep(620.,140.,q)*smoothstep(-.1,.35,c);}return s*uNn*vec3(2.6,1.72,.88);}\n";
 PH.h="uniform highp sampler2DArray uPA,uPN;uniform float uPh;\n"+PH.lamp;
 /* эхлэх талбай: зургуудыг дэвсгэрт татна */
 const get=n=>fetch((UP.phUrl||"photo/")+n+"?v=PHV").then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>createImageBitmap(b,{colorSpaceConversion:"none",premultiplyAlpha:"none"}));
 const wait=t=>new Promise(r=>setTimeout(r,t));
 /* 4 давхаргат зураг: нэг дор дараалсан дөрвөлжнүүд */
 const layers=(im,srgb,max)=>{const s0=im.width,s=Math.min(s0,max),n=Math.round(im.height/s0),c=document.createElement("canvas");c.width=s;c.height=s*n;const x=c.getContext("2d",{willReadFrequently:!0});x.drawImage(im,0,0,s,s*n);const t=new B.DataArrayTexture(new Uint8Array(x.getImageData(0,0,s,s*n).data.buffer),s,s,n);t.format=B.RGBAFormat;t.type=B.UnsignedByteType;t.wrapS=t.wrapT=B.RepeatWrapping;t.minFilter=B.LinearMipmapLinearFilter;t.magFilter=B.LinearFilter;t.generateMipmaps=!0;t.anisotropy=Math.min(ph?4:8,dn.capabilities.getMaxAnisotropy());if(srgb)t.colorSpace=B.SRGBColorSpace;t.needsUpdate=!0;c.width=c.height=0;return t};
 /* татаж авах нь тоглоом ачаалж байх зуур эхэлнэ, тавих нь эхлэл дэлгэц гарсны дараа */
 const pre={};for(const n of["sky","land","landn","tree","tiles"]){pre[n]=get(n+".webp");pre[n].catch(()=>{})}
 PH.load=async()=>{if(PH.busy)return;PH.busy=1;try{const lo=zt.q==="low"||zt.q==="med";
   const k=new B.Texture(await pre.sky);k.flipY=!1;k.wrapS=B.RepeatWrapping;k.wrapT=B.ClampToEdgeWrapping;k.minFilter=k.magFilter=B.LinearFilter;k.generateMipmaps=!1;k.needsUpdate=!0;dn.initTexture(k);PH.k.value=k;PH.sky.value=1;await wait(60);
   const ta=layers(await pre.land,1,lo?512:1024);await wait(30);const tn=layers(await pre.landn,0,512);dn.initTexture(ta);await wait(30);dn.initTexture(tn);PH.a.value=ta;PH.n.value=tn;await wait(60);
   /* мод, бутны навч */{const m=W4(),k2=new B.Texture(await pre.tree),o=m.map;for(const q of["colorSpace","minFilter","magFilter","anisotropy"])k2[q]=o[q];k2.generateMipmaps=!0;k2.flipY=!1;k2.needsUpdate=!0;dn.initTexture(k2);m.map=k2;L1&&(L1.map=k2);o.dispose();await wait(60)}
   PH.tiles=await pre.tiles;PH.on.value=ph||lo?.7:1;sheet();PH.ready=1;for(const n in pre)delete pre[n]}catch(e){console.warn("photo",e)}};
 /* ханын хуудас: утсан дээр зурсны дараа том зургийг санах ойгоос чөлөөлнө */
 const sheet=()=>{N4(M.atS||M.q.at,M.atlas);ph&&setTimeout(()=>{PH.tiles&&PH.tiles.close();PH.tiles=null},4000)};
 /* навчнаас бусдыг гэрэл зургаар солино */
 PH.draw=(x,s)=>{const im=PH.tiles;if(!im){PH.ready&&!PH.re&&(PH.re=get("tiles.webp").then(i=>{PH.re=0;PH.tiles=i;sheet()},()=>{PH.re=0}));return}const T=im.width/Qo,q=kt*s;x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingQuality="high";for(let i=0;i<36;i++){if(i===R.leaf||i===R.white)continue;x.drawImage(im,i%Qo*T,(i/Qo|0)*T,T,T,i%Qo*q,(i/Qo|0)*q,q,q)}x.restore()};

 /* ---------- шөнийн гэрэл ---------- */
 const LP=[-211,-186,20184,-111,-186,20184,79,-186,20184,199,-186,20184,-255,-360,20186,232,-596,20185,232,-533,20185,232,-470,20185,232,-407,20185,292,-596,20185,292,-533,20185,292,-470,20185,292,-407,20185,-230,-101,20185,-230,290,20185,240,-101,20185,240,290,20185,2622,1571,20104,2775,416,20087,2775,476,20087,2845,416,20087,2845,476,20087,2980,393,20075,2980,455,20075,3048,393,20075,3048,455,20075,1640,744,20130,2770,539,20084,2915,540,20083,3000,537,20082,2351,-2123,20061,3043,-2284,20055,3091,-2240,20055,3405,-1953,20050,3452,-1911,20050,110,782,20185,340,784,20181,490,774,20173,898,770,20164,1130,764,20156,2102,2883,20126,1180,3152,20160,1180,3068,20160,1174,1598,20137,1174,1518,20137,84,-6239,20105,42,-6196,20105,138,-6188,20105,98,-6143,20105,192,-6136,20105,152,-6092,20105,248,-6084,20105,208,-6039,20105,800,-5167,20098,858,-5108,20098,1112,-4839,20094,1182,-4782,20092,1228,-4744,20092,1577,-4268,20085,1628,-4221,20085,1676,-4162,20084,1722,-4120,20084,1899,-3684,20080,1936,-3639,20080,2276,-3210,20070,2313,-3164,20070,2370,-3094,20069,2409,-3045,20069,2463,-2979,20067,2500,-2934,20067,3535,-1832,20049,1257,2400,20186,1297,2800,20186,1331,3320,20198,-461,693,20243,1382,806,20122,1570,804,20122,115,-5921,20144,653,-5179,20137,821,-5004,20136,1046,-4086,20134,1186,-4036,20133,865,-4086,20136,895,-4074,20136,1052,-3796,20135,1068,-3823,20135,1316,-3946,20131,1218,-3823,20134,1229,1330,20170,1249,2000,20180,-73,-6099,20144];const near=[];let lt=0;
 PH.step=s=>{const n=1-Yt((gt.sun.value.y+.10)/.17);PH.nn.value+=(n*(M.cl?.0:1)-PH.nn.value)*Math.min(1,s*2);if(PH.nn.value<.01||(lt-=s)>0)return;lt=.2;const c=he.position,m=he.matrixWorld.elements,q=$hy(m[8],m[10])||1,fx=-m[8]/q,fz=-m[10]/q;near.length=0;for(let i=0;i<LP.length;i+=3){const dx=LP[i]/10-c.x,dz=LP[i+1]/10-c.z,d=$hy(dx,dz);if(d>130)continue;const f=dx*fx+dz*fz;near.push([d-(f>0?f*.35:-8),i])}near.sort((a,b)=>a[0]-b[0]);const o=PH.l.value;for(let k=0;k<8;k++){const e=near[k];e?o[k].set(LP[e[1]]/10,LP[e[1]+2]/10,LP[e[1]+1]/10,1):(o[k].w=0)}};
 {const u=UP.tick;UP.tick=s=>{u(s);PH.step(s)}}
 /* эхлэл дэлгэц гармагц ард нь татаж эхэлнэ */{const v=setInterval(()=>{if(!M.ready)return;clearInterval(v);setTimeout(PH.load,250)},300)}
}
