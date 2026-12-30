// COURT 27 • 3D motion library. Units are metres, radians and seconds.
// +Y is up, +X points to the hoop / through the net, +Z is the near sideline.
// Call Court.sample('B',0,seconds) or Court.sample('V',0,seconds) in a game loop.
// motion.js works both as a plain browser script and a CommonJS module.
const Court = (() => {
const labels = {
 B:[
 ['Кроссовер','CROSSOVER'],['Хамгаалагчийг нэвтлэх','DRIVE'],['Хажуугийн хамгаалалт','DEFENSIVE SLIDE'],
 ['Харалгүй дамжуулах','NO-LOOK PASS'],['Шаланд ойлгож дамжуулах','BOUNCE PASS'],['Үсэрч шидэх','JUMP SHOT'],
 ['Алхалттай шидэлт','LAYUP'],['Шидэлтийг хаах','SHOT BLOCK'],['Самбараас бөмбөг авах','REBOUND'],
 ['Ухарч шидэх','STEP BACK'],['Нэг гараар тохох','ONE-HAND DUNK'],['Хоёр гараар тохох','TWO-HAND DUNK']],
 V:[
 ['Дээрээс давуулах','FLOAT SERVE'],['Үсэрч давуулах','JUMP SERVE'],['Доороос хүлээн авах','FOREARM PASS'],
 ['Дээрээс дамжуулах','OVERHEAD SET'],['Үсэрч дамжуулах','JUMP SET'],['Довтолж цохих','SPIKE'],
 ['Зөөлөн хаях','TIP'],['Ганцаарчилсан хаалт','SOLO BLOCK'],['Давхар хаалт','DOUBLE BLOCK'],
 ['Гурвалсан хаалт','TRIPLE BLOCK'],['Нам бөмбөг хамгаалах','LOW DIG'],['Унаж бөмбөг аврах','DIVING SAVE']]
};
const {sin,cos,sqrt,PI,abs,max,min}=Math, U=[0,1,0], O=[0,0,0];
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),
 mul=(a,s)=>a.map(x=>x*s), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),
 norm=a=>sqrt(dot(a,a)),unit=a=>mul(a,1/max(.00001,norm(a))),
 mix=(a,b,x)=>add(mul(a,1-x),mul(b,x)),lerp=(a,b,x)=>a+(b-a)*x,
 clamp=x=>min(1,max(0,x)),sat=(a,b,x)=>clamp((x-a)/(b-a)),
 smooth=x=>x*x*(3-2*x),s=(a,b,x)=>smooth(sat(a,b,x)),pulse=(a,b,c,x)=>s(a,b,x)*(1-s(b,c,x)),
 parab=x=>4*clamp(x)*(1-clamp(x)),hump=(a,b,x)=>parab(sat(a,b,x)),
 polar=a=>[cos(a),0,sin(a)],offset=(p,x=0,y=0,z=0)=>add(p,[x,y,z]),
 arc=(a,b,t,h)=>offset(mix(a,b,t),0,4*h*t*(1-t)), path=(a,b,start,end,t,h)=>arc(a,b,sat(start,end,t),h);
function keys(t,...knots){
 if(t<=knots[0][0])return knots[0][1];
 for(let i=1;i<knots.length;i++)if(t<=knots[i][0]){
  let [a,p]=knots[i-1],[b,q]=knots[i];return (typeof p==='number'?lerp:mix)(p,q,s(a,b,t));
 }return knots.at(-1)[1];
}
// Two-bone inverse kinematics with a pole vector. The end effector is
// clamped to a feasible distance so elbows and knees stay articulated.
function ik(a,goal,pole,L,R){
 const delta=sub(goal,a), d=max(.025,min(L+R-.0002,norm(delta))), dir=unit(delta);
 const across=unit(sub(pole,mul(dir,dot(pole,dir)))),x=(L*L+d*d-R*R)/(2*d);
 return [add(a,add(mul(dir,x),mul(across,sqrt(max(0,L*L-x*x))))),add(a,mul(dir,d))];
}
function sample(sport,index,seconds){
 const v=sport==='V', i=index,t=clamp(seconds/5), players=[], scale=v?.954:1;
 let ball, camera, hoop=0, net=0,swish=0, spin=t*11, sounds=[];
 const cue=(kind,...times)=>times.forEach(x=>sounds.push([kind,x*5]));
 // Camera follows a target from an azimuth, elevation offset, field height and distance.
 function cam(x,y,z,angle,height,dist=7,rise=.25){camera=[x,y,z,angle,height,dist,rise];}
 function body(team,id,hip,angle,lean,feet,hands,opt={}){
  const k=opt.scale||scale,fw=polar(angle),side=polar(angle+PI/2),front=polar(angle+(opt.turn||0)),right=polar(angle+PI/2+(opt.turn||0));
  const up=add(mul(U,cos(lean)),mul(front,sin(lean))), chest=add(hip,mul(up,.59*k));
  const headDir=polar(angle+(opt.look??opt.turn??0)),chin=opt.chin||0;
  const gaze=add(mul(headDir,cos(chin)),mul(U,sin(chin)));
  const head=add(add(chest,mul(up,.11*k)),add(mul(U,.075*k),mul(gaze,.055*k)));
  let limbs=[];
  for(let j=0;j<2;j++){
   const sign=2*j-1,shoulder=add(chest,add(mul(right,(v?.183:.207)*k*sign),mul(U,k*(opt.lift?.[j]||0)))),
   thigh=add(hip,mul(side,sign*.104*k)),goal=hands[j];
   const [knee,ankle]=ik(thigh,feet[j],add(fw,mul(side,(opt.open??.33)*sign)),.475*k,.484*k);
   const pole=opt.poles?.[j]||add(add(mul(front,-.82),mul(right,sign*.58)),[0,-1,0]);
   const [elbow,palm]=ik(shoulder,goal,pole,.343*k,.399*k);
   let fingers=unit(opt.fingers?.[j]||sub(palm,elbow)),shoe=unit(opt.shoes?.[j]||add(fw,mul(side,sign*.14)));
   limbs.push({thigh,knee,ankle,shoe,shoulder,elbow,palm,fingers});
  }
  const p={team,id,scale:k,hip,chest,head,gaze,right,limbs}; players.push(p);return p;
 }
 // Left/right ground targets or airborne ankle positions.
 function stance(x,z,w=.23,lead=.075,y=.105){return [[x-lead,y,z-w],[x+lead,y,z+w]]}
 function runFeet(x,z,phase,amp=.38){
  return [-1,1].map(d=>[x+(d*sin(phase)>0?2*amp/PI*Math.asin(d*cos(phase)):d*amp*cos(phase)),.101+.23*max(0,-d*sin(phase)),z+d*.135]);
 }
 function jumpFeet(x,z,j,scissor=0){
  return [-1,1].map(d=>[x+.075*d+(scissor*d-.16)*j,.106+j*(1+max(0,d*scissor)*.42),z+d*.162]);
 }
 function guard(x,z,yaw,raise,wave,team=1,id=24){
  const f=polar(yaw),r=polar(yaw+PI/2),h=.79+.045*wave;
  const rel=(a,b,c)=>add([x,b,z],add(mul(f,a),mul(r,c)));
  body(team,id,[x,h,z],yaw,.32,[-1,1].map(d=>rel(.09*d,.1+.08*max(0,d*wave),.44*d)),
   [-1,1].map(d=>rel(.47,h+.34+raise*(.64+.17*d)+.085*wave*d,d*(.73-.36*raise))),{open:.65,look:.075*wave});
 }
 function catchBall(p,dx=0,dy=0,w=.119){return [-1,1].map(d=>offset(p,dx,dy,d*w))}
 function bounce(a,b,from,to,tm,top=.39){
  const u=sat(from,to,tm);return arc(a,b,u,top*(1-u*.46));
 }
 if(!v){
  const orange=.119;
  if(i===0||i===2){
   // Crossover drill and mirrored lateral defense.
   const solo=i===0, z=.56*cos(4*PI*t), bx=solo?-3.7:-4.38, az=solo?z*.50:z*1.16;
   const dr=abs(cos(4*PI*t)),h=.755+.11*dr, bHeight=.12+.79*(2*dr-dr*dr);
   ball=[bx+.55,bHeight,az+1.06*z];spin=27*t;
   let arms=[-1,1].map(d=>[bx+.44,.99+.14*dr,az+d*.67]);
   for(let j=0;j<2;j++){const d=2*j-1;arms[j]=mix(arms[j],offset(ball,-.04,.105,d*.04),s(-.08,.29,z*d));}
   body(0,7,[bx,h,az],.02,.52,[-1,1].map(d=>[bx+.13*d,.1+(solo?0:.12*max(0,d*sin(4*PI*t))),d*.47+az*(solo?.28:.86)]),arms,{turn:-.24*z,open:.67,look:.06,chin:-.08});
   if(!solo) guard(-2.9,.61*cos(4*PI*t-.48),PI,.3+.24*sin(PI*4*t),sin(4*PI*t-.48));
   if(solo)cam(bx+.22,1.04,0,1.32-.79*t,2.65,5,-.21);
   else cam(-3.56,.991,az*.34,-.60+.27*t,2.94,5.5,.46);
   cue('dribble',.125,.375,.625,.875);cue('step',.21,.46,.71,.96);
  }else if(i===1){
   let x=-5.8+3.6*t,z=.7*s(.11,.55,t)-.26*s(.58,1,t),phase=t*PI*6,dr=abs(cos(3*PI*t));
   ball=[x+.52,.12+.88*dr*(2-dr),z+.39];spin=24*t;
   body(0,7,[x,.867+.064*abs(cos(phase)),z],0,.44,runFeet(x,z,phase,.30),[[x+.29-.42*cos(phase),1.24,z-.42],offset(ball,-.055,.115)],{turn:.16*cos(phase)});
   guard(-4.12+1.04*s(.18,.9,t),-.43+.24*sin(PI*t),PI+.54*s(.28,.85,t),.4,cos(phase));
   cam(-5.04+2.66*t,1.14,z*.62,.59-.48*t,2.99,6,.06);
   cue('dribble',1/6,.5,5/6);cue('step',.11,.31,.54,.70,.89);
  }else if(i===3||i===4){
   const low=i===4, A=[-5.02,low?1.07:1.35,.12],B=[-2.13,1.23,.12],M=[-3.19,orange,.11];
   const f=s(.19,.37,t),recover=s(.39,.77,t),c=s(.74,.94,t),load=pulse(0,.2,.38,t);
   const P=offset(A,-.46*(1-f)-.14*load,-.11*load,.14*load),Q=offset(B,.28*c,-.17*c);
   ball=t<.37?P:t>.74?Q:!low?path(A,B,.37,.74,t,.21):t<.58?path(A,M,.37,.58,t,.1):path(M,B,.58,.74,t,.17);
   const pass=catchBall(offset(P,-.065,0),0,0,.09);
   body(0,7,[-6+.14*f,.93-.074*load,0],0,.14+.16*f,stance(-5.92,0,.203,.22),
    pass.map((p,j)=>mix(p,[-5.45,1.01,.39*(2*j-1)],recover)),{look:low?0:-1.07*(1-recover),turn:-.25*load});
   body(0,11,[-1.39+.11*c,.88+.074*c,.1],PI,.21,stance(-1.45,.1,-.26,-.13),
    catchBall(Q,.03,0,-.12).map((p,j)=>offset(p,0,0,(1-s(.57,.74,t))*(1-2*j)*.14)),{chin:-.29*pulse(.37,.58,.75,t)});
   cam(-3.69,1.1,.05,.27-.41*t,3.44,7,1.11);cue('tap',.37,.74);if(low)cue('dribble',.58);
  }else if(i===5||i===9){
   hoop=1;
   const step=i===9,hx=step?-3.92:-4.06,x=hx+(step?.89*(1-s(.1,.33,t)):0),j=.45*hump(.365,.605,t),bend=.205*pulse(.15,.31,.39,t)+.12*pulse(.53,.635,.74,t);
   const rise=step?.14*hump(.1,.32,t):0,H=1.02+j-bend+rise;
   const A=[hx+.48,2.59,.08],B=[0,3.055,0],load=[x+.49,H+.36,.12],p=keys(t,[0,load],[.23,load],[.38,[x+.39,H+.93,.09]],[.485,A]);
   ball=t<.485?p:t<.825?path(A,B,.485,.825,t,1.26):path(B,[.11,.13,.04],.825,1,t,.18);
   const down=s(.64,.92,t),follow=s(.476,.55,t);
   const hs=catchBall(p,-.045,-.035,.103).map((q,j)=>mix(mix(q,[x+.44,H+(j?.966:.745),j?.15:-.32],follow),[x+.29,H+.02,(2*j-1)*.31],down));
   const feet=jumpFeet(x,0,j+rise);
   body(0,7,[x,H,0],0,.07+.68*bend,feet,hs,{poles:[[.22,-1,-.47],[.34,-1,.14]],fingers:[[.52,.77,-.11],[.44,1-1.74*follow,0]],chin:.34,lift:[.04,.075]});
   if(step)guard(-1.97+.17*sin(6*t),-.34,PI,.86*pulse(.23,.48,.76,t),sin(12*t));
   cam(-1.91,2.08,0,step?-.42+.24*t:.19-.25*t,5.15,8.1,.46);swish=pulse(.82,.86,1,t);cue('tap',.48);cue('net',.835);cue('step',.324,.63);
  }else if(i===8){
   hoop=1;
   const j=.64*hump(.295,.63,t),load=pulse(.12,.26,.32,t),land=pulse(.57,.68,.84,t);
   const x=-1.01+.15*s(.18,.53,t), H=1.01+j-.21*load-.145*land;
   const A=[-.19,3.15,0], B=[-.69,2.86,.03],lift=s(.22,.43,t),bring=s(.485,.699,t);
   const C=[x+.32,H+.43,.05], P=mix(B,C,bring);
   ball=t<.26?path([-3.3,3.62,-.17],A,0,.26,t,.33):t<.477?path(A,B,.26,.477,t,.29):P;
   body(0,7,[x,H,0],0,.056+.21*(land+load),jumpFeet(x,0,j),catchBall(P,0,-.072).map((q,j)=>mix([x+.32,H+.26,.48*(2*j-1)],q,lift)),{chin:.49*(1-bring),lift:[.075,.075]});
   cam(-.83,1.95,0,-.31+.29*t,4.77,6,-.82);cue('rim',.26);cue('tap',.477);cue('step',.65);
  }else{
   // Finishes at the rim and a chase-down contest.
   const lay=i===6,block=i===7,double=i===11;hoop=1;
   const dest=block?-1.43:lay?-1:double?-.492:-.56,run=2.23, apex=block?.62:lay?.72:.993;
   const x=dest-run*(1-s(-.1,.72,t))+.19*s(.68,1,t),z=block?.12:0;
   const j=apex*hump(.359,.778,t),bend=pulse(.24,.34,.40,t)+.87*pulse(.734,.825,.95,t);
   const H=1.027+j-.162*bend, q=PI*6*t;
   const D=[x+.52,.12+.88*abs(cos(PI*t/.28))**.74,z+.33],carry=[x+.39,H+.34,z+.17];
   const A=lay||block?[dest+.38,block?2.81:2.94,z+.13]:[0,3.235,0],release=lay||block?.557:.596;
   const ready=keys(t,[0,D],[.28,D],[.353,carry],[.506,[x+.27,H+1.115,z+.165]],[release,A]);
   if(t<release)ball=ready;
   else if(block){const hit=offset(A,.205,.197,-.02);ball=t<.607?path(A,hit,.557,.607,t,.019):path(hit,[-2.74,.16,1.32],.607,1,t,.485);}
   else if(lay)ball=t<.77?path(A,[.008,3.06,0],release,.77,t,.426):path([.008,3.06,0],[.04,.14,0],.77,1,t,.21);
   else ball=t<.66?path(A,[.035,2.86,0],release,.66,t,.03):t<.875?path([.035,2.86,0],[.09,.12,.08],.66,.875,t,.25):path([.09,.12,.08],[.34,1.12,.15],.875,1,t,.27);
   const ft=runFeet(x,z,q,.34).map((p,k)=>mix(p,jumpFeet(x,z,j,double?0:.34)[k],s(.27,.38,t)));
   const hands=catchBall(ready,-.051,lay?-.092:.013,double?.113:.045);
   if(!double)hands[0]=mix([x+.22-.36*cos(q),H+.24,z-.42], [x-.16,H+.2,z-.62],s(.22,.52,t));
   hands[1]=mix(offset(D,-.061,.098),hands[1],s(.265,.339,t));
   const drop=s(release+.032,.84,t);
   body(0,7,[x,H,z],0,.1+.21*(1-s(.34,.51,t)),ft,hands.map((p,k)=>mix(p,[x+.24,H+.05,z+(2*k-1)*.38],drop)),
    {chin:.39*(1-drop),turn:double?0:-.18*(1-drop),lift:[.069,.091],poles:[[-1,-1,-.4],[-.54,-1,.52]]});
   if(block){
    const a=-.24-.15*s(.3,.6,t),b=.863*hump(.397,.82,t),Y=1+b-.22*pulse(.21,.366,.413,t)-.12*pulse(.77,.86,.97,t),r=s(.33,.594,t)*(1-s(.615,.845,t));
    body(1,24,[a,Y,-.19],PI,.12,jumpFeet(a,-.19,b,-.21),[mix([a-.32,Y+.33,.29],[-.743,3.05,.227],r),[a-.37,Y+.41+.42*r,-.68]],{lift:[.09,.04],chin:.28});
   }
   cam(lerp(-1.28,-.56,t)-(block?.56:0),block?1.74:1.89,.06,double?-.67+.35*t:block?.12-.47*t:lay?.56-.34*t:.92-.47*t,block?4.91:4.62,6.15,double?.23:-.54);
   const when=lay?.77:.62;swish=block?0:pulse(when,when+.061,when+.182,t);
   cue('dribble',.14);cue('step',.28,.8);
   if(block)cue('hit',.607);else{cue('net',when);if(!lay){cue('rim',.609);cue('dribble',.875)}}
  }
 }else{
  spin=t*8;
  if(i<2){
   const air=i===1,x=(air?-8.84:-9.235)+(air?1.43:0)*(s(-.11,.79,t)-.73),j=air?.68*hump(.379,.781,t):0;
   const load=pulse(.21,.35,.431,t),H=.971+j-.162*load-.112*pulse(.735,.829,.94,t),peak=air?2.91:2.25;
   const A=[-9.20,1.421,-.11],B=[air?-8.43:-8.832,peak,.04],toss=air?A:[x+.49,1.44,-.14];
   const p=mix([x+.49,H+.27,-.11],toss,s(0,.215,t));
   ball=t<.215?p:t<.577?path(toss,B,.215,.577,t,.77):path(B,[-4.55,peak+.19,-.37],.577,1,t,.31);
   const f=s(.223,.473,t),swing=s(.458,.58,t),d=s(.58,.77,t);
   const hand=keys(t,[0,[x+.34,H+.21,.32]],[.39,[x-.25,H+.94,.33]],[.47,[x-.21,H+1.12,.28]],[.577,offset(B,-.092,-.021,.048)],[.73,[x+.64,H+.27,-.14]],[.94,[x+.16,H+.04,.35]]);
   const guide=keys(t,[0,offset(p,0,-.096)],[.215,offset(toss,0,-.094)],[.362,[x+.38,H+1.02,-.18]],[.642,[x+.15,H+.06,-.4]]);
   body(0,12,[x,H,0],0,.06+.27*d-.11*f*(1-swing),air?runFeet(x,0,4*PI*t,.26).map((p,k)=>mix(p,jumpFeet(x,0,j,-.19)[k],s(.26,.4,t))):stance(x,0,.17,-.23),[guide,hand],
    {look:0,turn:.52*f-.80*swing+.28*d,lift:[.036,.073],chin:.43*(1-swing),poles:[[-1,-1,-.48],[-.4,.09,1]]});
   cam(x+.71+1.85*s(.57,1,t),air?1.71:1.43,0,.72-.55*t,air?4.06:3.52,6.2,-.19);
   cue('hit',.577);cue('step',.34,.804);
  }else if(i===2||i===10||i===11){
   const dive=i===11,low=i===10;
   const down=pulse(.026,.499,dive?1.62:.98,t), x=-5.28+(dive?1.94:.66)*s(.019,dive?.787:.65,t), z=.32-.42*s(.09,.68,t);
   const flat=s(.232,.67,t),lean=dive?.26+1.27*flat:.23+(low?.61:.32)*down;
   const H=dive?.888-.738*flat:.895-(low?.39:.188)*down;
   const h=[x,H,z],chest=offset(h,.565*sin(lean),.565*cos(lean));
   const touch=.509, a=dive?[-2.75,.20,-.04]:low?[-3.65,.433,-.04]:[-3.77,.904,-.04];
   const A=[-1.99,2.33,.38],B=dive?[-.79,1.75,-.56]:low?[-1.98,1.92,-1.04]:[-2.09,2.46,-.8];
   ball=t<touch?path(A,a,0,touch,t,.19):path(a,B,touch,1,t,.697);
   let ft=stance(x-.087,z,low?.434:.335,-.18);
   if(dive)ft=ft.map((p,k)=>mix(p,[x-.873,.165+.116*k+.18*sin(PI*flat),z+.18*(2*k-1)],flat));
   const join=s(.047,.39,t),follow=s(touch,.809,t),arms=[-1,1].map(d=>{
     const goal=offset(chest,.64,-.36,d*.04);
     return mix(offset(chest,.377,-.399,d*.5),mix(mix(goal,offset(a,.063,-.118,d*.045),s(.24,touch,t)),offset(chest,.689,dive?-.157:.078,d*.064),follow),join);
   });
   body(0,12,h,0,lean,ft,arms,{open:.73,chin:.137+.17*follow,poles:[[-1,.12,-.52],[-1,.12,.52]]});
   cam(dive?-3.86:-4.09,1.34-(dive?.13:0),0,dive?.36-.61*t:low?.44-.66*t:.97-.63*t,dive?3.43:3.43,6.46,dive?.42:.3);
   cue('tap',touch);cue('step',.34);if(dive)cue('slide',.58);
  }else if(i===3||i===4){
   const jump=i===4,x=-2.53+.31*s(.038,.46,t),j=jump?.46*hump(.324,.706,t):0;
   const dip=pulse(.102,.305,.42,t)+.65*pulse(.66,.747,.849,t),H=.953+j-.21*dip;
   const A=[-1.943,jump?2.504:2.085,0], B=[-1.19,jump?3.36:3.06,-1.4],time=.496;
   const P=[x+.279,H+1.107+.17*s(.47,.541,t),0], reach=s(.183,.48,t)*(1-s(.58,.88,t));
   ball=t<time?path([-4.214,2.83,.94],A,0,time,t,.364):t<.541?mix(A,P,s(time,.541,t)):path([-1.941,jump?2.657:2.228,0],B,.541,1,t,.92);
   const arms=[-1,1].map(d=>mix([x+.323,H+.32,d*.39],offset(P,-.036,-.057,d*.091),reach));
   body(0,12,[x,H,0],0,.045+.35*dip,jumpFeet(x,0,j),arms,{look:-.19,chin:.92*reach+.13,poles:[[-.07,-.41,-1],[-.07,-.41,1]],lift:[.047,.047]});
   cam(-2.28,jump?1.931:1.689,0,jump?.91-.37*t:.46-.77*t,jump?4.64:4.24,6.14,.14);cue('tap',.511);cue('step',.31,.72);
  }else{
   // Outside attack and three sizes of blocking wall.
   const tip=i===6,n=max(0,i-6),contact=.54,peak=tip?2.82:2.943;
   const A=[-.262,peak,.01],deflect=[-.013,2.772,n===2?.004:.225];net=1;
   if(t<contact)ball=path([-2.379,2.083,-1.28],A,0,contact,t,.916);
   else if(n)ball=t<.59?path(A,deflect,contact,.59,t,.005):path(deflect,[-1.788,.11,1.152],.59,1,t,.361);
   else ball=path(A,tip?[1.74,.121,.32]:[3.66,.11,-.72],contact,1,t,tip?.657:.18);
   const x=-.711-1.443*(1-s(-.13,.68,t)),z=.08,Hj=(tip?.668:.81)*hump(.315,.74,t),dip=pulse(.166,.29,.36,t)+pulse(.682,.815,.94,t);
   const H=.967+Hj-.153*dip, turn=.52*s(.183,.437,t)-.87*s(.449,.59,t)+.34*s(.67,.88,t);
   const arm=keys(t,[0,[x+.25,H+.22,.28]],[.226,[x-.463,H+.18,.38]],[.417,[x-.30,H+1.06,.39]],[.54,offset(A,-.087,-.021,.019)],[.66,[x+.63,H+(tip?.76:.413),-.103]],[.81,[x+.25,H+.13,.392]]);
   const left=keys(t,[0,[x+.33,H+.26,-.23]],[.202,[x-.424,H+.12,-.28]],[.387,[x+.34,H+1.01,-.19]],[.543,[x+.17,H+.26,-.51]],[.77,[x+.23,H+.07,-.38]]);
   body(n?1:0,n?8:12,[x,H,z],0,.089+.28*dip-.16*pulse(.26,.42,.555,t)+.29*pulse(.54,.67,.959,t),
    runFeet(x,z,t*5*PI,.25).map((p,k)=>mix(p,jumpFeet(x,z,Hj,-.164)[k],s(.17,.32,t))),[left,arm],
    {turn,look:.012,chin:.47-.55*s(.53,.74,t),poles:[[-1,-.37,-.28],[-.61,.23,1]],lift:[.055,.09]});
   for(let k=0;k<n;k++){
    const l=k-(n-1)/2,tt=t-.019*abs(l),zz=l*(.805+.53*(1-s(0,.34,t)));
    const j=.649*hump(.352,.775,tt),dip=pulse(.115,.308,.394,tt)+.8*pulse(.71,.826,.98,tt);
    const x=.53+.204*(1-s(.06,.407,t)),h=.973+j-.214*dip,high=s(.166,.464,tt)*(1-s(.662,.885,tt));
    body(0,[12,5,3][k],[x,h,zz],PI,.065+.23*dip,jumpFeet(x,zz,j).reverse(),[-1,1].map(d=>mix([x-.32,h+.61,zz-.27*d],[x-.479,h+1.22,zz-.324*d],high)),{lift:[.076,.076],chin:.25,open:.52,fingers:[[-.383,1,.09],[-.383,1,-.09]]});
   }
   let a=n?.47+.12*n-.19*t:tip?-.85+.17*t:-.42+.231*t;
   cam((n?-.13:-.16)+(n?-.31:tip?.81:1.58)*s(.53,1,t),1.65,0,a,4.46+(n>1?.35:0),7.63,n?.97:-.32);
   cue(tip?'tap':'hit',.54);if(n)cue('hit',.59);cue('step',.28,.797);cue('tap',.995);
  }
 }
 return {sport,index,time:t*5,label:labels[sport][i],camera,players,ball,spin,hoop,net,swish,sounds};
}
return {sample,labels};
})();
if(typeof module!=='undefined')module.exports=Court;
