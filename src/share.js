/* ===== What friends see of a car: its colours and kit belong to whoever drove it last; lamps, signals, nitro and smoke go with the driver ===== */
{
 const N=()=>M.net,HX=/^[0-9a-f]{6}$/;
 /* a short text that describes how a car looks: body, LED, wheels, LED level; for ordinary cars paint number and kit */
 const code=v=>{if(v.V.x4){const o=v.o4||UP.opt4(v.k),h=s=>String(s).slice(1).toLowerCase();return h(o.b)+h(o.l)+h(o.w)+Math.round((o.p??1)*2)}const i=$m.indexOf(v.col);return i<0?"":i+"."+(v.trim??"")};
 const paint=v=>{if(v.V.x4){UP.look4();return}v.dead||v.tint&&v.tint.value.setRGB(...v.col)};
 const wear=(v,c)=>{v.lk=c;if(v.V.x4){const b=c.slice(0,6),l=c.slice(6,12),w=c.slice(12,18);if(!HX.test(b)||!HX.test(l)||!HX.test(w))return;v.o4={b:"#"+b,l:"#"+l,w:"#"+w,p:It(+c[18]||0,0,2)/2};paint(v);return}
  const q=/^(\d{1,2})\.(\d?)$/.exec(c),col=q&&$m[+q[1]];if(!col)return;const t=q[2]===""?void 0:+q[2];if(col!==v.col){v.col=col;paint(v)}if(t!==v.trim){v.trim=t;v!==z.car&&v.unmesh(In)}};
 /* sent with the car ten times a second */
 UP.lkOut=code;
 UP.fxOut=v=>{const s=v.V.x4&&!v.air?Math.max(v.skid>.22?Math.min(1,v.skid*1.15):0,(v.ws||0)>9?Math.min(1,v.ws/26):0):0;return(v.nx?1:0)|(v.pop>0?2:0)|(UP.sig&3)<<2|((v.lb||0)>.5?16:0)|((v.lr||0)>.5?32:0)|Math.round(s*15)<<6};
 UP.lkIn=(v,u,p)=>{v.ow=p.i;const c=typeof u[18]==="string"?u[18].slice(0,20):"";c&&c!==v.lk&&wear(v,c);const f=te(u[19],0,1023)|0;v.nx=f&1;if(f&2&&!(v.pop>0))v.pop=.16;v.rs=f>>2&3;v.rb=f&16?1:0;v.rr=f&32?1:0;v.rsl=(f>>6&15)/15;v.rt5=M.time};
 /* the looks of the cars I drove last, for friends who come later or stand beside a parked one */
 let tm=2,due=0,ci=0,np=0;const people=()=>[...N().P.values()].some(p=>!p.bot);
 const tell=()=>{const l=[],me=N().me,lead=N().lead&&N().lead();for(const v of M.vehs)if(v.ow&&(v.ow===me||lead&&!N().P.has(v.ow))){const c=code(v);c&&c!==v.c0&&l.push([v.id,c])}
  const n=l.length;if(!n)return 0;const o=[];for(let i=0;i<n&&i<16;i++)o.push(...l[(ci+i)%n]);ci=n>16?(ci+16)%n:0;N().emit("*","lk",o);return n>16};
 const e0=UP.mEv;UP.mEv=(p,e,n)=>{if(e!=="lk")return e0?e0(p,e,n):0;const l=Array.isArray(n[0])?n[0]:[];for(let i=0;i+1<l.length&&i<32;i+=2){const v=UP.vid(l[i]|0),c=String(l[i+1]).slice(0,20);if(!v||v===z.car&&!z.seat||v.rem&&v.rem!==p.i)continue;v.ow=p.i;c!==v.lk&&wear(v,c)}return 1};
 /* a car called from the garage keeps its own look whoever drives it; painting changes the one you sit in */
 const s0=UP.set4;UP.set4=(k,o)=>{const c=z.car;if(c&&c.cld&&c.k===k&&!z.seat)c.o4=Object.assign({},c.o4||UP.opt4(k),o);s0(k,o);due=.25};
 const t0=UP.tick;UP.tick=s=>{t0(s);const n=N(),c=z.car;if(c&&!z.seat){if(c.ow!==n.me){c.ow=n.me;c.lk=null;if(c.o4&&!c.cld){c.o4=null;UP.look4()}}c.rs=c.rsl=c.rb=c.rr=0}
  if(!n.on)return;for(const v of M.vehs)if(v.rt5!==void 0&&v!==c&&M.time-v.rt5>.7){v.rt5=void 0;v.nx=v.rs=v.rb=v.rr=v.rsl=0}
  if(due>0&&(due-=s)<=0)tm=0;const q=n.P.size;if(q>np)due=.8;np=q;if((tm-=s)<0){tm=6;people()&&tell()&&(tm=1.5)}};
}
