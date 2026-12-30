"""The list of clips: recordings of real players (CMU) and the moves of COURT 27 (made by the owner of the game).
   ev: moments in seconds that the game needs (hit, release, take-off, landing, hands)."""
import numpy as np,clips as K
IX=K.IX;ARMS=[IX[n] for n in('clavL','uarmL','farmL','handL','clavR','uarmR','farmR','handR')]
A=lambda f,a=0,b=None,**k:K.frame(K.plant(K.floor(K.take(f,a,b))),**k)
def ev(c,**k):c.meta['ev']={a:round(float(b),3) for a,b in k.items()};return c
def speed(c,s):
    """plays s times faster"""
    n=max(4,int(round((c.n-1)/s))+1);f=np.linspace(0,c.n-1,n);i=np.minimum(f.astype(int),c.n-2);w=f-i;q=K.m2q(c.M);d=K.Clip(K.q2m(np.stack([K.slerpq(q[i,j],q[i+1,j],w) for j in range(K.NB)],1)),c.P[i]*(1-w)[:,None]+c.P[i+1]*w[:,None],c.fps);d.meta=dict(c.meta)
    if c.C is not None:d.C=c.C[i]*(1-w)[:,None]+c.C[i+1]*w[:,None]
    return d
def air(c):
    X=c.fk();s=K.soles(c,X);return np.minimum.reduce([v[:,1] for S in'LR' for v in s[S]])
def hop(c,toe=.75,heel=.0,asym=0.):
    """feet of somebody in the air: the toes hang, the heels come back"""
    h=air(c);w=np.clip((h-.02)/.16,0,1);w=w*w*(3-2*w);w=K.smooth(w[:,None],1)[:,0]
    for S,sg in(('L',1),('R',-1)):
        a=toe*w;k=IX['shin'+S];f=IX['foot'+S];x=c.M[:,k]@np.array([1.,0,0]);hl=(heel+asym*sg)*w
        R=lambda ang:np.stack([turn(x[i],ang[i]) for i in range(c.n)]);c.M[:,k]=R(hl)@c.M[:,k];c.M[:,f]=R(hl+a)@c.M[:,f];c.M[:,IX['toe'+S]]=R(hl+a*1.25)@c.M[:,IX['toe'+S]]
    return c
def turn(u,a):
    K3=np.array([[0,-u[2],u[1]],[u[2],0,-u[0]],[-u[1],u[0],0]]);return np.eye(3)+np.sin(a)*K3+(1-np.cos(a))*K3@K3
def graft(c,o,tc,to,J=ARMS,T=None):
    """arms (or other joints) of clip o on the body of c: o's moment to meets c's moment tc; T: weight over time [(t,w),...]"""
    ch=IX['chest'];q=K.m2q(o.M[:,ch].transpose(0,2,1)[:,None]@o.M[:,J]);t=np.arange(c.n)/c.fps;f=np.clip((t-tc+to)*o.fps,0,o.n-1.001);i=f.astype(int);w=f-i;L=K.q2m(np.stack([K.slerpq(q[i,k],q[i+1,k],w) for k in range(len(J))],1));N=c.M[:,ch][:,None]@L
    W=np.ones(c.n) if T is None else np.interp(t,[a for a,_ in T],[b for _,b in T]);W=W*W*(3-2*W)
    for k,j in enumerate(J):c.M[:,j]=K.q2m(K.slerpq(K.m2q(c.M[:,j]),K.m2q(N[:,k]),W))
    return c
def lift(c,a,b,h):
    """jump between the seconds a and b becomes h metres higher (a parabola on top)"""
    t=np.arange(c.n)/c.fps;u=np.clip((t-a)/(b-a),0,1);c.P[:,1]+=4*h*u*(1-u);return c
def join(a,b,ov=6):
    """b goes on where a ends (both already split into path and body)"""
    n=a.n+b.n-ov;M=np.zeros((n,K.NB,3,3));P=np.zeros((n,3));C=np.zeros((n,3));M[:a.n]=a.M;P[:a.n]=a.P;C[:a.n]=a.C;e=a.C[-ov];c,s=np.cos(e[2]),np.sin(e[2])
    for i in range(b.n):
        k=a.n-ov+i;w=1 if i>=ov else (i+1)/(ov+1);w=w*w*(3-2*w);g=np.array([e[0]+c*b.C[i,0]+s*b.C[i,1],e[1]-s*b.C[i,0]+c*b.C[i,1],e[2]+b.C[i,2]])
        if i<ov:M[k]=K.q2m(K.slerpq(K.m2q(M[k]),K.m2q(b.M[i]),np.full(K.NB,w)));P[k]=P[k]*(1-w)+b.P[i]*w;C[k]=C[k]*(1-w)+g*w
        else:M[k]=b.M[i];P[k]=b.P[i];C[k]=g
    r=K.Clip(M,P,a.fps);r.C=C;r.meta=dict(a.meta);return r
def ct(k,s,pl=0,a=0.,b=1.,toe=.75,heel=.12,asym=0.,**e):
    c=K.court(k,s,pl,a,b);
    if toe:hop(c,toe,heel,asym)
    K.frame(c,sy=4);return ev(c,**{n:(v*5-a*5)/s for n,v in e.items()})
def arms(c,o):
    """the loop c with the arms of the loop o (played along, joined at the ends)"""
    ch=IX['chest'];q=K.m2q(o.M[:,ch].transpose(0,2,1)[:,None]@o.M[:,ARMS]);f=np.arange(c.n)/(c.n-1)*(o.n-1)*max(1,round((c.n-1)/(o.n-1)));f=f%(o.n-1+1e-9);i=np.minimum(f.astype(int),o.n-2);w=f-i;L=K.q2m(np.stack([K.slerpq(q[i,k],q[i+1,k],w) for k in range(len(ARMS))],1));c.M[:,ARMS]=c.M[:,ch][:,None]@L;return c
def make():
    L=K.loop
    # ---------- moving ----------
    yield 'idle',L('140_06',.5,None,1.6,3.4)
    yield 'walk',L('16_35',0,None,.6,.9,face=0) if 0 else L('06_02',1.3,5.4,1.0,2.2,face=0)
    yield 'jog',L('16_35',0,None,.6,.9,face=0)
    yield 'run',L('102_10',0,None,.5,.8,face=0)
    yield 'def',L('102_24',1.55,2.70,.5,1.1)
    yield 'slide',L('102_27',.2,1.4,.4,1.0)
    b=L('06_06',.6,3.3,.8,1.4,face=np.pi);d=L('102_24',1.55,2.70,.5,1.1);yield 'back',arms(b,d)
    # ---------- dribbling body: the ball itself is steered by the game ----------
    yield 'drib',L('06_13',15.1,16.1,.4,.95)
    yield 'bdrib',L('06_06',.6,3.3,.8,1.4,face=np.pi)
    yield 'sdrib',L('06_08',.9,2.85,.6,1.3)
    yield 'drun',L('102_05',0,None,.5,.8,face=0)
    yield 'drive',A('102_30',.30,1.60)
    yield 'behind',ev(A('06_13',20.05,21.30),take=.28,give=.62)
    yield 'thru',ev(A('06_13',27.80,28.85),take=.10,give=.45)
    # ---------- ball in hand ----------
    yield 'hold',L('102_20',.2,1.6,.6,1.3)
    yield 'spinL',ev(A('102_12',.08,1.40),free=.95)
    yield 'spinR',ev(A('102_15',.10,1.45),free=1.0)
    yield 'goR',A('102_13',.05,.95)
    yield 'goL',A('102_14',.28,1.25)
    yield 'hesR',A('102_18',.28,1.30)
    yield 'hesL',A('102_19',.28,1.35)
    yield 'crossL',A('06_13',22.75,23.55)
    yield 'fake',ev(A('102_20',1.72,3.0),up=.55)
    yield 'jump',ev(A('124_05',2.72,4.35),off=.42,rel=.80,land=1.12)
    yield 'set',ev(A('124_03',3.55,5.25),off=.40,rel=.75,land=1.0)
    lay=A('124_06',2.02,4.25);yield 'layup',ev(lay,off=.92,rel=1.42,land=1.88)
    # dunks: the run and the take-off of a real lay-up, the arms of COURT 27
    for n,k,rt in(('dunk1','B10',.596),('dunk2','B11',.596)):
        o=K.court(k,2.33);c=K.plant(K.floor(K.take('124_06',2.02,4.35)));lift(c,.92,1.90,.34);graft(c,o,1.38,rt*5/2.33,T=[(0,0),(.55,0),(.85,1),(1.75,1),(2.05,0)]);yield n,ev(K.frame(c),off=.92,rel=1.38,land=1.90)
    yield 'block',ct('B7',2.6,1,a=.18,b=.95,hit=.60,off=.40,land=.82)
    yield 'reb',ct('B8',2.32,0,a=.14,b=.88,hit=.477,off=.295,land=.63)
    yield 'pass',ct('B3',2.6,0,a=.06,b=.62,toe=0,rel=.37)
    yield 'catch',ct('B3',2.4,1,a=.45,b=.98,toe=0,hit=.74)
    yield 'bpass',ct('B4',2.6,0,a=.06,b=.62,toe=0,rel=.37)
    yield 'step',ct('B9',2.15,0,a=.05,b=.92,heel=.05,rel=.485,off=.365,land=.605)
    # ---------- falling, getting up, joy ----------
    yield 'fall',ev(speed(A('90_18',0,None),1.0),hit=1.0)
    yield 'upF',speed(A('140_01',1.0,4.4),2.1)
    yield 'upB',speed(A('140_08',.6,None),2.2)
    yield 'five',A('141_22',0,None)
    # ---------- volleyball ----------
    yield 'vserve',ct('V0',2.2,0,a=.04,b=.86,toe=0,hit=.577,toss=.215)
    yield 'vjserve',ct('V1',2.7,0,a=.0,b=.93,heel=.35,asym=.12,hit=.577,toss=.215,off=.379,land=.781)
    yield 'vrecv',ct('V2',2.6,0,a=.16,b=.90,toe=0,hit=.509)
    yield 'vdig',ct('V10',2.8,0,a=.16,b=.90,toe=0,hit=.509)
    yield 'vset',ct('V3',2.4,0,a=.14,b=.92,toe=.2,hit=.511)
    yield 'vjset',ct('V4',3.0,0,a=.10,b=.88,heel=.25,hit=.511,off=.324,land=.706)
    yield 'vspike',ct('V5',2.61,0,a=.02,b=.95,heel=.55,asym=.15,hit=.54,off=.315,land=.74)
    yield 'vtip',ct('V6',2.7,0,a=.02,b=.95,heel=.4,asym=.12,hit=.54,off=.315,land=.74)
    yield 'vblock',ct('V7',2.9,1,a=.10,b=.95,heel=.15,hit=.59,off=.352,land=.775)
    d=ct('V11',3.2,0,a=.10,b=.86,toe=0,hit=.509);u=speed(A('140_01',1.3,4.5),2.2);yield 'vdive',ev(join(d,u,9),hit=(.509*5-.5)/3.2,up=d.n/30)
    yield 'vroll',ev(A('127_23',.10,2.45),hit=.55)
