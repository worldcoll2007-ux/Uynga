"""Recorded motion → clips for the athlete: retarget, floor, feet that stay where they stand, loops, hand-made arms and trunk."""
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'mocap'))
from bvh import load
import athlete as A
RAW=os.environ.get('MOCAP','/home/claude/mocap/cmu/data');FPS=30
IX=A.IX;NB=A.NB;PAR=[p for _,p,_ in A.SK];T0=np.array([x for _,_,x in A.SK],float);OFF=np.array([T0[i]-(T0[p] if p>=0 else 0) for i,p in enumerate(PAR)])
SRC=dict(hips='Hips',spine='LowerBack',chest='Spine1',neck='Neck1',head='Head',clavL='LeftShoulder',uarmL='LeftArm',farmL='LeftForeArm',handL='LeftHand',clavR='RightShoulder',uarmR='RightArm',farmR='RightForeArm',handR='RightHand',
 thighL='LeftUpLeg',shinL='LeftLeg',footL='LeftFoot',toeL='LeftToeBase',thighR='RightUpLeg',shinR='RightLeg',footR='RightFoot',toeR='RightToeBase')
_c={}
def bvh(n):
    if n not in _c:_c[n]=load(f'{RAW}/{int(n.split("_")[0]):03d}/{n}.bvh')
    return _c[n]
# ---------- small maths ----------
def nrm(v):return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def m2q(M):
    M=np.asarray(M);t=np.stack([1+M[...,0,0]-M[...,1,1]-M[...,2,2],1-M[...,0,0]+M[...,1,1]-M[...,2,2],1-M[...,0,0]-M[...,1,1]+M[...,2,2],1+M[...,0,0]+M[...,1,1]+M[...,2,2]],-1);k=t.argmax(-1);q=np.zeros(M.shape[:-2]+(4,))
    a,b,c=M[...,2,1]-M[...,1,2],M[...,0,2]-M[...,2,0],M[...,1,0]-M[...,0,1];d,e,f=M[...,1,0]+M[...,0,1],M[...,0,2]+M[...,2,0],M[...,2,1]+M[...,1,2]
    alt=[(t[...,0],d,e,a),(d,t[...,1],f,b),(e,f,t[...,2],c),(a,b,c,t[...,3])]
    for i in range(4):
        m=k==i;Q=np.stack(alt[i],-1);q[m]=Q[m]
    return nrm(q)
def q2m(q):
    x,y,z,w=np.moveaxis(np.asarray(q),-1,0);return np.stack([np.stack([1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],-1),np.stack([2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],-1),np.stack([2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)],-1)],-2)
def rot(ax,a):
    a=np.asarray(a,float);c,s=np.cos(a),np.sin(a);o,z=np.ones_like(a),np.zeros_like(a);R={'x':[[o,z,z],[z,c,-s],[z,s,c]],'y':[[c,z,s],[z,o,z],[-s,z,c]],'z':[[c,-s,z],[s,c,z],[z,z,o]]}[ax];return np.stack([np.stack(r,-1) for r in R],-2)
def smooth(x,s):
    if s<=0:return x
    r=int(np.ceil(s*3));k=np.exp(-.5*(np.arange(-r,r+1)/s)**2);k/=k.sum();y=np.concatenate([np.repeat(x[:1],r,0),x,np.repeat(x[-1:],r,0)]);return np.apply_along_axis(lambda v:np.convolve(v,k,'valid'),0,y)
def slerpq(a,b,t):
    d=(a*b).sum(-1,keepdims=True);b=np.where(d<0,-b,b);return nrm(a+(b-a)*np.asarray(t)[...,None])
# ---------- a clip while it is being made ----------
class Clip:
    """M: global rotations [n,J,3,3] of the 21 joints, P: position of the hips [n,3], C: ground path x,z,yaw [n,3]"""
    def __init__(s,M,P,fps=FPS):s.M,s.P,s.fps,s.C,s.meta=M,P,fps,None,{}
    @property
    def n(s):return len(s.M)
    def fk(s):
        X=np.zeros((s.n,NB,3));X[:,0]=s.P
        for j in range(1,NB):X[:,j]=X[:,PAR[j]]+np.einsum('nij,j->ni',s.M[:,PAR[j]],OFF[j])
        return X
    def cut(s,a,b):c=Clip(s.M[a:b].copy(),s.P[a:b].copy(),s.fps);c.meta=dict(s.meta);return c
    def heading(s):
        f=s.M[:,0]@np.array([0,0,1.]);g=s.M[:,2]@np.array([0,0,1.]);v=f+g;return np.unwrap(np.arctan2(v[:,0],v[:,2]))
def take(name,t0=0,t1=None,sm=.6,fps=FPS):
    b=bvh(name);ix={k:i for i,k in enumerate(b.names)};a=max(1,int(round(t0/b.dt)));z=b.n-1 if t1 is None else min(b.n-1,int(round(t1/b.dt)));n=int(round((z-a)*b.dt*fps))+1;f=np.clip(a+np.arange(n)/fps/b.dt,1,b.n-1)
    i0=np.floor(f).astype(int);i1=np.minimum(i0+1,b.n-1);w=f-i0;M=np.zeros((n,NB,3,3))
    for j,(nm,_,_) in enumerate(A.SK):
        k=ix[SRC[nm]];Z=np.eye(3)
        if nm[:4] in('uarm','farm','hand'):
            c=ix['Left'+'Arm'] if nm[-1]=='L' else ix['RightArm'];e=ix['LeftForeArm'] if nm[-1]=='L' else ix['RightForeArm'];d=nrm(b.P[0,e]-b.P[0,c]);x=np.array([1.,0,0])*(1 if nm[-1]=='L' else -1);v=np.cross(x,d);s=np.linalg.norm(v)
            if s>1e-6:th=np.arctan2(s,x@d);u=v/s;K=np.array([[0,-u[2],u[1]],[u[2],0,-u[0]],[-u[1],u[0],0]]);Z=np.eye(3)+np.sin(th)*K+(1-np.cos(th))*K@K
        Cj=b.G[0,k].T@Z;q0=m2q(b.G[i0,k]@Cj);q1=m2q(b.G[i1,k]@Cj);M[:,j]=q2m(slerpq(q0,q1,w))
    g=lambda p,q:np.linalg.norm(b.P[0,ix[p]]-b.P[0,ix[q]]);src=g('LeftUpLeg','LeftLeg')+g('LeftLeg','LeftFoot')+.085;mine=1.005;sc=mine/src;P=(b.P[i0,0]*(1-w)[:,None]+b.P[i1,0]*w[:,None])*sc
    # the middle of the hip joints stays the middle of the hip joints
    h=(b.P[0,ix['LeftUpLeg']]+b.P[0,ix['RightUpLeg']])/2-b.P[0,0];hs=b.G[0,0].T@h*sc;my=(OFF[IX['thighL']]+OFF[IX['thighR']])/2;R0=b.G[i0,0];P=P+np.einsum('nij,j->ni',R0,hs)-np.einsum('nij,j->ni',M[:,0],my)
    c=Clip(M,P,fps);c.scale=sc
    if sm:c.P=smooth(c.P,sm)
    return c
# ---------- floor and feet ----------
FOOT=dict(heel=np.array([0,-.088,-.075]),ball=np.array([0,-.088,.140]),tip=np.array([0,-.030,.085]))
def soles(c,X=None):
    X=c.fk() if X is None else X;o={}
    for S in'LR':
        f,t=IX['foot'+S],IX['toe'+S];a=X[:,f]+np.einsum('nij,j->ni',c.M[:,f],FOOT['heel']);b=X[:,f]+np.einsum('nij,j->ni',c.M[:,f],FOOT['ball']);e=X[:,t]+np.einsum('nij,j->ni',c.M[:,t],FOOT['tip']);o[S]=(a,b,e)
    return o
def floor(c,q=6):
    s=soles(c);m=np.minimum.reduce([v[:,1] for S in'LR' for v in s[S]]);c.P[:,1]-=np.percentile(m,q);return c
def ik2(root,mid,end,goal,l1,l2,pole):
    """positions of the middle and end joint of a two bone limb that reaches the goal"""
    v=goal-root;d=np.linalg.norm(v,axis=-1,keepdims=True);d=np.maximum(d,1e-6);x=v/d;g=np.clip(d,abs(l1-l2)+1e-3,(l1+l2)*.9985);h=(l1*l1-l2*l2+g*g)/(2*g);y=np.sqrt(np.maximum(0,l1*l1-h*h));c=pole-(pole*x).sum(-1,keepdims=True)*x;c=nrm(c);return root+x*h+c*y,root+x*g
def align(M,d0,d1):
    """smallest turn that brings direction d0 onto d1, applied to M"""
    v=np.cross(d0,d1);c=(d0*d1).sum(-1);k=1/np.maximum(1+c,1e-6);K=np.zeros(v.shape[:-1]+(3,3));K[...,0,1]=-v[...,2];K[...,0,2]=v[...,1];K[...,1,0]=v[...,2];K[...,1,2]=-v[...,0];K[...,2,0]=-v[...,1];K[...,2,1]=v[...,0]
    return (np.eye(3)+K+(K@K)*k[...,None,None])@M
def legs(c,goal,X=None):
    """goal {S:[n,3] ankle positions}: thigh and shin turn so that the ankle gets there"""
    X=c.fk() if X is None else X
    for S,g in goal.items():
        t,k,f=IX['thigh'+S],IX['shin'+S],IX['foot'+S];l1=np.linalg.norm(OFF[k]);l2=np.linalg.norm(OFF[f]);kn=X[:,k];pole=kn-(X[:,t]+X[:,f])/2;fw=np.einsum('nij,j->ni',c.M[:,t],np.array([0,0,1.]));pole=nrm(pole)*np.minimum(np.linalg.norm(pole,axis=1,keepdims=True),.2)+fw*.04
        m,e=ik2(X[:,t],kn,X[:,f],g,l1,l2,pole);c.M[:,t]=align(c.M[:,t],nrm(kn-X[:,t]),nrm(m-X[:,t]));c.M[:,k]=align(c.M[:,k],nrm(X[:,f]-kn),nrm(e-m))
    return c
def plant(c,v=.42,h=.045,ease=4,yv=.6):
    """feet that carry weight do not slide"""
    X=c.fk();s=soles(c,X);G={};con={}
    for S in'LR':
        f=IX['foot'+S];a,b,e=s[S];low=np.minimum(a[:,1],b[:,1]);p=(a+b)/2;sp=np.linalg.norm(np.gradient(b[:,[0,2]],1/c.fps,axis=0),axis=1);sp=np.minimum(sp,np.linalg.norm(np.gradient(a[:,[0,2]],1/c.fps,axis=0),axis=1));on=(sp<v)&(np.minimum(low,e[:,1])<h)
        g=X[:,f].copy();n=c.n;w=np.zeros(n);T=np.zeros((n,3));i=0;cs=[]
        while i<n:
            if on[i]:
                j=i
                while j<n and on[j]:j+=1
                if j-i>=2:
                    m=np.median(X[i:j,f][:,[0,2]],0);cs.append((i,j))
                    for t in range(max(0,i-ease),min(n,j+ease)):
                        k=1 if i<=t<j else 1-(i-t if t<i else t-j+1)/(ease+1);k=k*k*(3-2*k)
                        if k>w[t]:w[t]=k;T[t]=[m[0],0,m[1]]
                i=j
            else:i+=1
        g[:,0]+=(T[:,0]-g[:,0])*w;g[:,2]+=(T[:,2]-g[:,2])*w
        lift=np.minimum.reduce([a[:,1],b[:,1],e[:,1]]);g[:,1]-=np.where(lift<0,lift,np.where(w>0,lift*w*(lift<h*1.3),0));G[S]=g;con[S]=cs
    legs(c,G,X);c.con=con;return c
# ---------- ground path ----------
def frame(c,yaw0=0.,sy=5,sp=3,still=False):
    """splits the motion into a path on the ground and a body that moves around it"""
    h=smooth(c.heading()[:,None],sy)[:,0];p=smooth(c.P[:,[0,2]],sp)
    if still:h=np.full(c.n,h.mean() if yaw0 is None else h[0]);p=np.repeat(p.mean(0)[None],c.n,0)
    rel(c,p,h);return c
def rel(c,p,h,home=True):
    R=rot('y',-h);c.M=R[:,None]@c.M;q=c.P-np.stack([p[:,0],0*h,p[:,1]],1);c.P=np.einsum('nij,nj->ni',R,q)
    if home:R0=rot('y',-h[0]);d=np.stack([p[:,0]-p[0,0],0*h,p[:,1]-p[0,1]],1)@R0.T;c.C=np.stack([d[:,0],d[:,2],h-h[0]],1)
    return c
def loop(name,t0,t1,lo=None,hi=None,face=None,v=None,fade=5,sm=.6,lean=0):
    """a cycle: the two moments that look most alike are found and joined; the path becomes a steady speed"""
    c=floor(take(name,t0,t1,sm));X=c.fk();h=c.heading();R=rot('y',-h);Y=np.einsum('nij,nkj->nki',R,X-X[:,:1]*[1,0,1]);V=np.gradient(Y,1/c.fps,axis=0);n=c.n;lo=int((lo or .5)*c.fps);hi=int(min(hi or 1.6,(n-2)/c.fps)*c.fps);best=None
    for a in range(1,n-lo-1):
        for b in range(a+lo,min(n-1,a+hi)+1):
            e=np.sqrt(((Y[a]-Y[b])**2).sum(-1)).mean()+.055*np.sqrt(((V[a]-V[b])**2).sum(-1)).mean()+.02*abs(h[a]-h[b])
            if best is None or e<best[0]:best=(e,a,b)
    e,a,b=best;c=c.cut(a,b+1);h=c.heading();d=c.P[-1]-c.P[0];T=(c.n-1)/c.fps;dirv=np.arctan2(d[0],d[2]);sp=np.hypot(d[0],d[2])/T;hm=np.arctan2(np.sin(h).mean(),np.cos(h).mean()) if face is None else dirv-face
    k=np.linspace(0,1,c.n);p=c.P[0,[0,2]]+np.outer(k,d[[0,2]]);ctr=(c.P[:,[0,2]]-p).mean(0);rel(c,p+ctr,np.full(c.n,hm)-0*k,False);turn=h[-1]-h[0]
    # spread what is left of the difference over the whole cycle
    q=m2q(c.M);c.M=rot('y',-turn*k)[:,None]@c.M;q=m2q(c.M);dq=q[0]*np.sign((q[0]*q[-1]).sum(-1,keepdims=True));w=k[:,None]
    for j in range(NB):c.M[:,j]=q2m(slerpq(q[:,j],nrm(q[:,j]+(dq[j]-q[-1,j])),k**1.5))
    c.P=c.P+np.outer(k,c.P[0]-c.P[-1]);c=c.cut(0,c.n-1) if False else c;c.C=None;u=dirv-hm;c.meta=dict(loop=1,v=[float(np.sin(u)*sp),float(np.cos(u)*sp)],T=T,err=round(float(e),3),src=f'{name}@{t0+a/c.fps:.2f}-{t0+b/c.fps:.2f}');cycplant(c);return c
def cycplant(c,v=.55,h=.05):
    """feet of a cycle: on the ground they go back exactly as fast as the body goes forward"""
    X=c.fk();s=soles(c,X);G={};vx,vz=c.meta['v'];n=c.n-1;ph=[]
    for S in'LR':
        f=IX['foot'+S];a,b,e=[q[:n] for q in s[S]];low=np.minimum.reduce([a[:,1],b[:,1],e[:,1]]);vel=(np.roll(b,-1,0)-np.roll(b,1,0))[:,[0,2]]*c.fps/2+[vx,vz];va=(np.roll(a,-1,0)-np.roll(a,1,0))[:,[0,2]]*c.fps/2+[vx,vz];sp=np.minimum(np.linalg.norm(vel,axis=1),np.linalg.norm(va,axis=1));on=(low<h)&(sp<max(v,.33*np.hypot(vx,vz)));p=X[:n,f].copy()
        if on.all() or not on.any():
            g=p.copy()
            if on.all() and np.hypot(vx,vz)<.12:g[:,[0,2]]=p[:,[0,2]].mean(0)
            g[:,1]-=np.where(low<0,low,0);G[S]=np.concatenate([g,g[:1]]);continue
        st=next(i for i in range(n) if on[i] and not on[i-1]);o=np.roll(on,-st);P5=np.roll(p,-st,0);w=np.zeros(n);T=np.zeros((n,2));i=0
        while i<n:
            if o[i]:
                j=i
                while j<n and o[j]:j+=1
                if j-i>=2:
                    t=np.arange(i,j)/c.fps;base=np.median(P5[i:j][:,[0,2]]+np.outer(t,[vx,vz]),0)
                    for q in range(i-4,j+4):
                        k=1 if i<=q<j else 1-(i-q if q<i else q-j+1)/5;k=k*k*(3-2*k);r=q%n
                        if k>w[r]:w[r]=k;T[r]=base-np.array([vx,vz])*(q/c.fps)
                    ph.append((S,((i+st)%n)/n,((j+st)%n)/n))
                i=j
            else:i+=1
        g=P5.copy();g[:,0]+=(T[:,0]-g[:,0])*w;g[:,2]+=(T[:,1]-g[:,2])*w;lw=np.roll(low,-st);g[:,1]-=np.where(lw<0,lw,np.where(lw<h,lw*w,0));g=np.roll(g,st,0);G[S]=np.concatenate([g,g[:1]])
    legs(c,G,X);c.meta['step']=[[S,round(a,3),round(b,3)] for S,a,b in ph];return c

# ---------- COURT 27: the 24 moves the owner of the game made (art/court27) ----------
_ct={}
def court(key,speed,pl=0,t0=0.,t1=1.,fps=FPS,face=None):
    """key 'B5', speed: how many times faster than the slow motion of the package. Returns a Clip and the ball in its frame"""
    import json
    if not _ct:_ct.update(json.load(open(os.environ.get('COURT','/tmp/court.json'))))
    F=_ct[key]['f'];N=len(F)-1;T=5.*(t1-t0)/speed;n=int(round(T*fps))+1;f=(t0+(t1-t0)*np.arange(n)/(n-1))*N;i0=np.floor(f).astype(int);i1=np.minimum(i0+1,N);w=(f-i0)[:,None]
    Z=lambda v:np.stack([-v[:,2],v[:,1],v[:,0]],1)  # +x to the hoop -> +z forward, +z near side -> -x (right)
    g=lambda fn:Z(np.array([fn(F[i]) for i in i0],float)*(1-w)+np.array([fn(F[i]) for i in i1],float)*w)
    P=lambda k:g(lambda a:a['p'][pl][k]);ball=g(lambda a:a['b']);sc=F[0]['p'][pl][2]
    hip,chest,head,gaze,right=P(3),P(4),P(5),P(6),P(7);L=[[P(8+8*j+k) for k in range(8)] for j in(0,1)]  # 0 left, 1 right: thigh knee ankle shoe shoulder elbow palm fingers
    M=np.zeros((n,NB,3,3));cr=np.cross;B3=lambda x,y,z:np.stack([x,y,z],-1);orth=lambda v,a:nrm(v-(v*a).sum(-1,keepdims=True)*a)
    up=nrm(chest-hip);lf=nrm(L[0][0]-L[1][0]);px=lf;py=orth(nrm(up+np.array([0,.9,0])),px);M[:,0]=B3(px,py,cr(px,py))
    cx=nrm(L[0][4]-L[1][4]);cx=orth(cx,up);M[:,2]=B3(cx,up,cr(cx,up));q0,q2=m2q(M[:,0]),m2q(M[:,2]);M[:,1]=q2m(slerpq(q0,q2,np.full(n,.5)))
    hz=nrm(gaze);hy=orth(np.tile([0,1.,0],(n,1)),hz);M[:,4]=B3(cr(hy,hz),hy,hz);M[:,3]=q2m(slerpq(q2,m2q(M[:,4]),np.full(n,.5)))
    for j,S in enumerate('LR'):
        s=1 if j==0 else -1;th,kn,an,sh,so,el,pa,fi=L[j];u=nrm(el-so);fo=nrm(pa-el);fl=fo-(fo*u).sum(-1,keepdims=True)*u;k=np.linalg.norm(fl,axis=1,keepdims=True);alt=orth(cr(cx,up)+np.array([0,.25,0]),u);z=nrm(fl/np.maximum(k,1e-6)*np.clip(k/.25,0,1)+alt*(1-np.clip(k/.25,0,1)));y=cr(z,u*s)
        M[:,IX['clav'+S]]=M[:,2]@rot('z',s*np.clip((so[:,1]-chest[:,1])*2.2,0,.35)+s*np.clip((pa[:,1]-so[:,1])*.45,0,.32));M[:,IX['uarm'+S]]=B3(u*s,y,cr(u*s,y));z2=cr(fo*s,y);M[:,IX['farm'+S]]=B3(fo*s,y,z2);h=align(M[:,IX['farm'+S]],fo,nrm(fi));M[:,IX['hand'+S]]=h
        d=nrm(kn-th);e=nrm(an-kn);fl=e-(e*d).sum(-1,keepdims=True)*d;k=np.linalg.norm(fl,axis=1,keepdims=True);alt=orth(-cr(px,py),d);b=nrm(fl/np.maximum(k,1e-6)*np.clip(k/.2,0,1)+alt*(1-np.clip(k/.2,0,1)));z=-b;y=-d;x=cr(y,z);M[:,IX['thigh'+S]]=B3(x,y,z);y2=-e;M[:,IX['shin'+S]]=B3(x,y2,cr(x,y2))
        fz=nrm(sh);fy=orth(np.tile([0,1.,0],(n,1)),fz);M[:,IX['foot'+S]]=B3(cr(fy,fz),fy,fz);M[:,IX['toe'+S]]=M[:,IX['foot'+S]]
    k=.917/(.959*sc);an0=.088;mid=(L[0][0]+L[1][0])/2;P0=mid*k;P0[:,1]=(mid[:,1]-.105)*k+an0;my=(OFF[IX['thighL']]+OFF[IX['thighR']])/2;c=Clip(M,P0-np.einsum('nij,j->ni',M[:,0],my),fps);c.scale=k
    G={S:np.stack([L[j][2][:,0]*k,(L[j][2][:,1]-.105)*k+an0,L[j][2][:,2]*k],1) for j,S in enumerate('LR')};legs(c,G);c.ball=ball*k;c.ball[:,1]=ball[:,1]*1.0;c.meta=dict(src=key);return c
