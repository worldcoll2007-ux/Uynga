/* ===== Арена: эцсийн зураг. Гэрлийн туяа, өнгө, булангийн бараан, цохилтын бүдэг ===== */
{
 const S2=UP.S2,G3=B.GLSL3,V="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
 class Post{constructor(q=2){this.q=q;this.s=new B.Scene;this.c=new B.OrthographicCamera(-1,1,1,-1,0,1);this.m=new B.Mesh(new B.PlaneGeometry(2,2));this.m.frustumCulled=!1;this.s.add(this.m);const F="precision highp float;in vec2 v;out vec4 o;uniform sampler2D t;uniform vec2 d;",M=(f,u)=>new B.ShaderMaterial({glslVersion:G3,vertexShader:V,fragmentShader:F+f,uniforms:{t:{value:null},d:{value:new B.Vector2},...u},depthTest:!1,depthWrite:!1});
   this.md=M("uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 e=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*d;vec3 k=min(texture(t,v+e).rgb,vec3(14.));if(th>0.){float l=max(k.r,max(k.g,k.b));k*=max(0.,l-th)/max(l,1e-4);k/=1.+l*.10;}c+=k;}o=vec4(c*.25,1.);}",{th:{value:0}});
   this.mu=M("uniform sampler2D b;uniform float k;void main(){vec3 c=texture(t,v+vec2(d.x,0.)).rgb+texture(t,v-vec2(d.x,0.)).rgb+texture(t,v+vec2(0.,d.y)).rgb+texture(t,v-vec2(0.,d.y)).rgb;c=c*.125+(texture(t,v+d*.7).rgb+texture(t,v-d*.7).rgb+texture(t,v+vec2(d.x,-d.y)*.7).rgb+texture(t,v+vec2(-d.x,d.y)*.7).rgb)*.125;o=vec4(c*k+texture(b,v).rgb,1.);}",{b:{value:null},k:{value:1}});
   /* өнгөний муруй: гэрэлтэй хэсгийг зөөлөн дарна, өнгийг хадгална */
   this.mf=M(`uniform sampler2D bl;uniform float ex,vg,sa,bk,fl,gr,tm;uniform vec4 rd;uniform vec3 tn;
   vec3 neu(vec3 c){float x=min(c.r,min(c.g,c.b)),f=x<.08?x-6.25*x*x:.04;c-=f;float p=max(c.r,max(c.g,c.b));if(p<.72)return c;float e=.28,n=1.-e*e/(p+e-.72);c*=n/p;float g=1.-1./(.16*(p-n)+1.);return mix(c,vec3(n),g);}
   void main(){vec2 u=v;vec3 c;if(rd.z>.001){vec2 k=(rd.xy-v)*rd.z*.09;c=texture(t,u).rgb*.28+texture(t,u+k*.35).rgb*.24+texture(t,u+k*.8).rgb*.20+texture(t,u+k*1.3).rgb*.16+texture(t,u+k*1.9).rgb*.12;}else c=texture(t,u).rgb;
    c+=texture(bl,u).rgb*bk;c*=ex*tn;c=neu(c);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sa),0.);c=mix(c,c*c*(3.-2.*c),.22);
    vec2 q=(v-.5)*vec2(1.05,1.);float g=1.-vg*smoothstep(.16,.62,dot(q,q)*1.55);c*=g;c+=fl;c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+tm)*43758.5453)-.5)*gr;o=vec4(c,1.);}`,{bl:{value:null},ex:{value:.80},vg:{value:.42},sa:{value:1.07},bk:{value:.14},fl:{value:0},gr:{value:.012},tm:{value:0},rd:{value:new B.Vector4(.5,.5,0,0)},tn:{value:new B.Vector3(1,1,1)}});
   this.w=this.h=0;this.sc=1;this.ft=16;this.n=0}
  size(w,h){if(this.w===w&&this.h===h)return;this.w=w;this.h=h;const o={type:B.HalfFloatType,samples:this.q>1?4:this.q?2:0};if(!this.rt)this.rt=new B.WebGLRenderTarget(w,h,o);else this.rt.setSize(w,h);const n=this.q>1?5:4;this.lv||(this.lv=[]);for(let i=0;i<n;i++){const W=Math.max(2,w>>i+1),H=Math.max(2,h>>i+1);for(const k of[0,1]){const j=i*2+k;if(k&&i===n-1)continue;this.lv[j]?this.lv[j].setSize(W,H):this.lv[j]=new B.WebGLRenderTarget(W,H,{type:B.HalfFloatType,depthBuffer:!1})}}this.k=n}
  ps(dn,m,rt){this.m.material=m;dn.setRenderTarget(rt);dn.render(this.s,this.c)}
  /* жаазын хугацаагаар нягтралаа тааруулна */
  gov(dt,min=.55){const ms=Math.min(80,dt*1e3);this.ft+=(ms-this.ft)*.06;if(++this.n<50)return this.sc;const s=this.sc;if(this.ft>23)this.sc=Math.max(min,s*.9);else if(this.ft<17.6&&s<1)this.sc=Math.min(1,s*1.05);if(this.sc!==s)this.n=0;else this.n=30;return this.sc}
  end(dn,out){const f=this.mf.uniforms,L=this.lv,n=this.k,ac=dn.autoClear;dn.autoClear=!1;let s=this.rt.texture,W=this.w,H=this.h;for(let i=0;i<n;i++){const u=this.md.uniforms;u.t.value=s;u.d.value.set(.5/W*(i?1:1),.5/H);u.th.value=i?0:1.05;this.ps(dn,this.md,L[i*2]);s=L[i*2].texture;W=L[i*2].width;H=L[i*2].height}
   for(let i=n-2;i>=0;i--){const u=this.mu.uniforms;u.t.value=s;u.b.value=L[i*2].texture;u.d.value.set(1/W,1/H);u.k.value=1;this.ps(dn,this.mu,L[i*2+1]);s=L[i*2+1].texture;W=L[i*2].width;H=L[i*2].height}
   f.t.value=this.rt.texture;f.bl.value=s;f.tm.value=(f.tm.value+.37)%17;this.ps(dn,this.mf,out||null);dn.autoClear=ac}
  dispose(){this.rt&&this.rt.dispose();(this.lv||[]).forEach(r=>r&&r.dispose())}
 }
 S2.Post=Post;
}
