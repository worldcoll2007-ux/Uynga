# The music and sounds of the film: real recordings of strings, brass and drums (VSCO 2 CE and VCSL, CC0) and home-made synthesis.
import numpy as np,pickle,json,sys,soundfile as sf
from scipy.signal import butter,sosfilt,lfilter,fftconvolve
SR=48000;LEN=60.6;NS=int(LEN*SR);R=np.random.default_rng(7);B,D=pickle.load(open('/home/claude/music/bank.pkl','rb'))
bus={k:np.zeros((NS,2),np.float32) for k in('dr','bass','str','br','lead','khm','sfx','amb')};send={k:0. for k in bus};send.update(dr=.13,str=.22,br=.20,lead=.26,khm=.40,sfx=.14,amb=.05,bass=.0)
def env(n,a=.005,r=.05):
    e=np.ones(n);A=min(n,int(a*SR));Q=min(n,int(r*SR));e[:A]*=np.linspace(0,1,A);e[-Q:]*=np.linspace(1,0,Q);return e
def add(b,x,t,g=1.,pan=0.):
    i=int(round(t*SR));
    if x.ndim==1:x=np.repeat(x[:,None],2,1)
    if i<0:x=x[-i:];i=0
    n=min(len(x),NS-i)
    if n>0:bus[b][i:i+n]+=(x[:n]*g*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.414).astype(np.float32)
def fl(x,k,f,o=2):
    s=butter(o,np.array(f)/(SR/2),k,output='sos');return sosfilt(s,x,axis=0)
PC={}
def shift(x,s):
    r=2**(s/12);n=int(len(x)/r);t=np.arange(n)*r;k=np.arange(len(x));return np.stack([np.interp(t,k,x[:,c]) for c in(0,1)],1)
def note(I,m,dur=None,rel=.10,rr=0,up=0):
    ks=list(B[I]);k=min(ks,key=lambda q:abs(q-(m+up)));l=B[I][k];x=l[rr%len(l)];key=(I,m,up,rr%len(l))
    if key not in PC:PC[key]=shift(x,m-k) if m!=k else x
    y=PC[key]
    if dur:
        n=min(len(y),int((dur+rel)*SR));y=y[:n]*env(n,.002,rel)[:,None]
    return y
rr=[0]
def play(b,I,m,t,dur=None,g=1.,pan=0.,rel=.10,up=0):
    rr[0]+=1;add(b,note(I,m,dur,rel,rr[0],up),t+R.normal(0,.0025),g*(1+R.normal(0,.05)),pan)
def dr(k,t,g=1.,pan=0.,s=0,rnd=1):
    l=D[k];x=l[R.integers(len(l))] if rnd else l[0];x=shift(x,s+R.normal(0,.12));add('dr',x,t,g*(1+R.normal(0,.05)),pan)
T=lambda n:np.arange(int(n*SR))/SR
noise=lambda n:R.standard_normal(int(n*SR))
def sweep(f):return np.cumsum(2*np.pi*f/SR)
# ---------- synthetic voices ----------
def kick(g=1.,dec=.32,f1=48):
    t=T(.5);f=f1+150*np.exp(-t*38)+420*np.exp(-t*210);x=np.sin(sweep(f))*np.exp(-t/dec*1.5);x+=fl(noise(.5),'high',2500)*np.exp(-t*320)*.35;return np.tanh(x*2.1)*.9*g
def sub(m,dur,g=1.,to=None):
    t=T(dur);f0=440*2**((m-69)/12);f=np.full(len(t),f0);
    if to:f=f0*(2**((to-m)/12))**np.clip((t-dur*.55)/(dur*.25),0,1)
    f=f*(1+.9*np.exp(-t*55));x=np.sin(sweep(f));x=np.tanh(x*2.4)*.72;return x*env(len(t),.003,min(.14,dur*.4))*g
def reese(m,dur,g=1.,cut=900):
    t=T(dur);f=440*2**((m-69)/12);x=np.zeros(len(t))
    for d in(-.11,-.04,.05,.12):ph=(f*2**(d/12)*t+R.random())%1;x+=2*ph-1
    y=fl(x/4,'low',cut,2);y=np.tanh(y*2.6);y=y*.55+.75*np.sin(2*np.pi*f*t);return y*env(len(t),.004,min(.06,dur*.4))*g
def khoomei(f0,seq,dur,g=1.,grow=0):
    """overtone singing: a buzzing drone and a whistle that walks on its harmonics. seq: (time, harmonic)"""
    n=int(dur*SR);t=np.arange(n)/SR;f=f0*(1+.004*np.sin(2*np.pi*5.3*t)+.0025*np.cumsum(R.standard_normal(n))/np.sqrt(SR)*.6);ph=sweep(f);h=np.zeros(n);cur=np.zeros(n)
    ti=[a for a,_ in seq]+[dur];v=float(seq[0][1]);K=np.zeros(n)
    for (a,k),b in zip(seq,ti[1:]):K[int(a*SR):int(b*SR)]=k
    K[K==0]=seq[0][1];c=np.exp(-1/(.028*SR));K=lfilter([1-c],[1,-c],K,zi=[K[0]*c])[0];x=np.zeros(n);N=int(5200/f0)
    for k in range(1,N):
        q=k*f0;a=1/k**.55*(1.6*np.exp(-((q-330)/170)**2)+.42*np.exp(-((q-(1050 if not grow else 700))/420)**2)+.16*np.exp(-((q-2900)/800)**2)+.05);w=np.exp(-((k-K)/.42)**2)*2.7;x+=np.sin(k*ph+k*.7)*(a+w*(q<3200))
    if grow:x*=1+.55*np.sin(ph*.5)
    x+=fl(R.standard_normal(n),'band',[1500,5200])*.05;tr=1+.10*np.sin(2*np.pi*5.1*t);return np.tanh(x*.5)*tr*env(n,.22,.35)*g
def khuur(seq,g=1.,sh=5):
    """horse-head fiddle: a solo violin tuned down, with slides, wide vibrato and the box of the instrument. seq: (t,midi,dur[,grace])"""
    t0=seq[0][0];end=max(a[0]+a[2] for a in seq)+.5;n=int((end-t0)*SR);out=np.zeros((n,2));pm=None
    for q in seq:
        a,m,d=q[:3];gr=q[3] if len(q)>3 else 0;ks=list(B['sv']);k=min(ks,key=lambda z:abs(z-(m+sh)));x=B['sv'][k][0];N1=int((d+.12)*SR);t=np.arange(N1)/SR;s=np.full(N1,float(m-k))
        if pm is not None and abs(pm-m)<8:s+=(pm-m)*np.exp(-t/.020)*(1 if d>.2 else .6)
        if gr:s+=gr*((t>.03)&(t<.095))
        s+=np.clip((t-.16)/.25,0,1)*.36*np.sin(2*np.pi*(5.4+.5*np.sin(t*2))*t)*(d>.35);st=.03 if pm is None else .055;p=st*SR+np.cumsum(2**(s/12));p=np.minimum(p,len(x)-2);i=p.astype(int);w=(p-i)[:,None];y=x[i]*(1-w)+x[i+1]*w;e=env(N1,.018 if d>.2 else .008,.12)*(.80+.20*np.clip(t/.1,0,1));j=int((a-t0)*SR);out[j:j+N1]+=(y*e[:,None])[:max(0,n-j)];pm=m
    b=out*.55+fl(out,'band',[380,620])*.9+fl(out,'band',[1100,1700])*.55+fl(np.tanh(out*3),'band',[2300,4200])*.22;return t0,np.tanh(b*1.25)*g
def lead(m,dur,g=1.):
    t=T(dur+.05);f=440*2**((m-69)/12)*(1+.004*np.sin(2*np.pi*5.8*t)*np.clip(t/.2-1,0,1));x=sum(2*((np.cumsum(f*2**(d/12))/SR+R.random())%1)-1 for d in(-.09,0,.08))/3;x=fl(x,'low',4200);x=np.tanh(x*1.8);return x*env(len(t),.004,.05)*g
def whoosh(d=.45,a=300,b=5200,g=1.):
    n=int(d*SR);x=R.standard_normal(n);t=np.linspace(0,1,n);o=np.zeros(n);k=8
    for i in range(k):
        c=a*(b/a)**(i/(k-1));w=np.exp(-((t-(i+.5)/k)*k*.85)**2);o+=fl(x,'band',[c*.7,min(c*1.45,20000)])*w
    return o/np.abs(o).max()*np.sin(np.pi*t)**.7*g
def riser(d,g=1.):
    n=int(d*SR);t=np.linspace(0,1,n);x=R.standard_normal(n);o=np.zeros(n)
    for i in range(10):
        c=250*(9000/250)**(i/9);o+=fl(x,'band',[c*.75,c*1.4])*np.exp(-((t-(i+.8)/10)*7)**2)
    f=180*(9)**t;y=sum(2*((np.cumsum(f*q)/SR)%1)-1 for q in(1,1.005,1.5))/3;return (o/np.abs(o).max()*.8+fl(y,'high',300)*.22)*t**1.8*g
def boom(g=1.,d=2.6,f1=34):
    t=T(d);f=f1+70*np.exp(-t*9);x=np.sin(sweep(f))*np.exp(-t*1.5);x+=fl(noise(d),'low',420)*np.exp(-t*4)*1.2;return np.tanh(x*1.9)*g
def hit(t,g=1.,gong=.5,brs=None):
    add('sfx',boom(),t,.95*g);dr('bd',t,1.1*g);dr('b2',t,.9*g);dr('cc',t,.42*g);add('dr',D['go'][1],t,gong*.5*g)
    if brs:
        for q,m in brs:play('br',q,m,t,.9,.55*g,R.uniform(-.4,.4),.5)
# ---------- sounds ----------
def engine(rpm,g=1.,cyl=6,rough=.25):
    n=len(rpm);f=rpm/60*cyl/2;ph=sweep(f);x=np.zeros(n)
    for k,a in((.5,.55),(1,1.),(1.5,.45),(2,.62),(2.5,.25),(3,.40),(4,.30),(5,.18),(6,.14),(8,.08)):x+=a*np.sin(ph*k+R.random()*6+.35*np.sin(ph*.5))
    x=x*(1+rough*np.sin(ph*.5))+R.standard_normal(n)*.20;x=np.tanh(x*1.5);y=fl(x,'low',2600)+.5*fl(x,'band',[2400,6500]);return y*.4*g
def screech(d,g=1.):
    n=int(d*SR);t=np.arange(n)/SR;f=1050*(1+.05*np.sin(2*np.pi*1.3*t+1)+.02*np.cumsum(R.standard_normal(n))/np.sqrt(SR));x=np.zeros(n)
    for q,a in((1,1.),(1.49,.6),(2.02,.45),(2.7,.25)):x+=a*np.sin(sweep(f*q)+2.2*fl(R.standard_normal(n),'low',90)*9)
    x=x*(.6+.4*np.abs(fl(R.standard_normal(n),'low',14)*22).clip(0,1.6))+fl(R.standard_normal(n),'band',[700,3500])*.9;return np.tanh(x*.7)*env(n,.12,.25)*g*.4
def crowd(d,lv,g=1.):
    """lv: list of (time,level)"""
    n=int(d*SR);t=np.arange(n)/SR;L=np.interp(t,[a for a,_ in lv],[b for _,b in lv]);o=np.zeros((n,2))
    for c in(0,1):
        x=R.standard_normal(n);y=fl(x,'band',[350,900])*1.0+fl(x,'band',[900,2100])*.75+fl(x,'band',[2100,5200])*.28*(.5+L)
        m=1+.35*fl(R.standard_normal(n),'low',5)*60/3;o[:,c]=y*np.clip(m,.4,1.8)
    return o*(L**1.3)[:,None]*env(n,.05,.4)[:,None]*g*.55
def smack(g=1.,p=1.):
    t=T(.35);x=fl(noise(.35),'band',[500*p,4200*p])*np.exp(-t*60)*1.6+np.sin(sweep(170*p+240*np.exp(-t*50)))*np.exp(-t*26);return np.tanh(x*1.6)*g
def bounce(g=1.):
    t=T(.35);x=np.sin(sweep(92+120*np.exp(-t*60)))*np.exp(-t*20)+np.sin(2*np.pi*640*t)*np.exp(-t*55)*.20+fl(noise(.35),'band',[300,1800])*np.exp(-t*90)*.6;return np.tanh(x*1.4)*g
def shot(g=1.,p=1.):
    d=.9;t=T(d);x=fl(noise(d),'band',[180*p,9000])*np.exp(-t*42)*2.2+fl(noise(d),'low',900)*np.exp(-t*15)*1.6+np.sin(sweep(60+190*np.exp(-t*60)))*np.exp(-t*18)*1.3+fl(noise(d),'band',[300,2600])*np.exp(-t*5.5)*.20;return np.tanh(x*1.5)*g*.8
def siren(d,g=1.):
    t=T(d);f=1050+430*np.sin(2*np.pi*3.1*t-np.pi/2);x=np.tanh(np.sin(sweep(f))*2.2)+.35*np.sin(2*sweep(f));return fl(x,'band',[500,4200])*env(len(t),.05,.5)*g*.35
def groan(d,f,g=1.):
    n=int(d*SR);t=np.arange(n)/SR;ff=f*(1+.12*np.sin(np.pi*t/d)+.05*np.sin(2*np.pi*3.3*t)+.10*np.cumsum(R.standard_normal(n))/np.sqrt(SR)*.5);x=2*((np.cumsum(ff)/SR)%1)-1;x=x*(1+.6*np.sin(sweep(ff*.5)))+R.standard_normal(n)*.25;y=fl(x,'band',[380,620])*1.4+fl(x,'band',[800,1150])*.9+fl(x,'band',[2100,2700])*.35;return np.tanh(y*1.3)*np.sin(np.pi*t/d)**.6*g
def horn5(d,g=1.):
    t=T(d);x=sum(2*((f*t)%1)-1 for f in(311,370,466,622))/4;return fl(np.tanh(x*2),'band',[250,5000])*env(len(t),.02,.25)*g*.5
def shutter(g=1.):
    x=np.zeros(int(.25*SR))
    for o,a in((0,1.),(.055,.7)):
        n=int(.02*SR);k=int(o*SR);x[k:k+n]+=fl(R.standard_normal(n),'band',[1800,9000])*np.exp(-np.arange(n)/n*5)*a*2
    return np.tanh(x)*g
