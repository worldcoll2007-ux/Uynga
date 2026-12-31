import glob,re,numpy as np,soundfile as sf,pickle,os
from scipy.signal import resample_poly
SR=48000;N={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
def load(p,trim=True,mx=None):
    x,r=sf.read(p,dtype='float32',always_2d=True)
    if r!=SR:
        from math import gcd
        g=gcd(r,SR);x=resample_poly(x,SR//g,r//g,axis=0).astype(np.float32)
    if x.shape[1]==1:x=np.repeat(x,2,1)
    x=x[:,:2]
    if trim:
        m=np.abs(x).max(1);k=np.argmax(m>m.max()*.03);x=x[max(0,k-int(.004*SR)):]
    if mx:x=x[:int(mx*SR)].copy();f=min(len(x),int(.05*SR));x[-f:]*=np.linspace(1,0,f)[:,None]
    return x/np.abs(x).max()
def f0(x):
    y=x[int(.05*SR):int(.05*SR)+16384].mean(1);y=y-y.mean();n=len(y)
    if n<4096:return 0
    y=y*np.hanning(n);S=np.fft.rfft(y,2*n);r=np.fft.irfft(np.abs(S)**2)[:n];lo,hi=int(SR/1800),min(n-1,int(SR/28));d=r/r[0]/(1-np.arange(n)/n+1e-3);k=lo+np.argmax(d[lo:hi]);
    for m in(2,3):
        if k//m>lo and d[k//m-2:k//m+3].max()>.93*d[k]:k=k//m
    return SR/k
def midi(n,o):return 12*(o+1)+N[n]
B={}
def group(name,pat,mx=3.0):
    g={}
    for p in sorted(glob.glob('w/'+pat)):
        m=re.search(r'[_ ]([A-G]#?)(-?\d)(?=[_. ])',os.path.basename(p))
        if not m:continue
        x=load(p,mx=mx);n=midi(m[1],int(m[2]));f=f0(x);real=69+12*np.log2(f/440) if f else n
        g.setdefault(n,[]).append((x,real))
    # the names may be an octave off: take the usual difference
    d=np.array([r-n for n,l in g.items() for _,r in l]);oc=12*round(float(np.median(d))/12);B[name]={n+oc:[x for x,_ in l] for n,l in g.items()};print(name,len(g),'octave shift',oc,'notes',sorted(B[name]))
if __name__=='__main__':
    group('cs','Strings__Cello Section__spic__*',1.0);group('cl','Strings__Cello Section__susvib__*',6);group('sv','Strings__Solo Violin__Arco Vib__*',5);group('vs','Strings__Violin Section__Spic__*',.9);group('vt','Strings__Violin Section__Trem__*',5);group('vl','Strings__Violin Section__susVib__*',6)
    group('hs','Brass__F Horn__sus__*',4);group('hk','Brass__F Horn__stac__*',1.2);group('tk','Brass__Tenor Trombone__stac__*',1.2);group('ts','Brass__Tenor Trombone__sus__*',4);group('uk','Brass__Tuba__stac__*',1.2);group('us','Brass__Tuba__sus__*',4)
    D={};
    for k,p,mx in[('bd','*Bass Drum 3*bdrum_fff*',3),('bd3','*Bass Drum 3*bdrum3_fff*',3),('bf','*Bass Drum 3*bdrum_ff_*',3),('bm','*Bass Drum 3*muted_f*',1),('b2','*bassdrum_hit_ff*',3),('cr','*bassdrum_cresc_*',6),('fl','*HDrumL_Hit_*',1.6),('fs','*HDrumS_Hit_*',1.6),('fm','*HDrum*_HitMuted_*',.8),('t1','*TomH_HitM*',1.6),('t2','*Tom 2*HitM*',1.8),('sn','*Snare2_HitSN*',.9),('sx','*Snare2_HitNS*',.8),('hh','*HiHat_HitC_v[34]*',.35),('h2','*HiHat_HitC_v2*',.3),('ho','*HiHat_HitO*',1.2),('cc','*cymbal_crash1_ff*',5),('ck','*cymbal_crash1_short*',1),('go','*gong_*',8),('cp','*Clap_rr*',.6),('an','*Anvil*',1.6),('sc','*susCymb1_cresc*',5),('sh','*susCymb1_hit_fff1*',4),('tm','*Timpani 2__Hit*',2.5)]:
        D[k]=[load(q,trim=k not in('sc','cr'),mx=mx) for q in sorted(glob.glob('w/'+p))];print(k,len(D[k]),end=' ')
    pickle.dump((B,D),open('bank.pkl','wb'))
