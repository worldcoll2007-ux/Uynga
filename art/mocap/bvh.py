"""Reads the BVH files of the CMU motion capture library (mocap.cs.cmu.edu, free to use; conversion by B. Hahne).
Frame 0 of every file is a T pose that faces +Z. Lengths come out in metres."""
import numpy as np
U=0.056444
class Bvh:pass
def load(path):
    t=open(path).read().split();i=0;names=[];par=[];off=[];chan=[];st=[];cur=-1;cc=0;ends={}
    while t[i]!='MOTION':
        w=t[i]
        if w in('ROOT','JOINT'):names.append(t[i+1]);par.append(cur);cur=len(names)-1;off.append(None);chan.append(None);i+=2
        elif w=='End':
            # End Site { OFFSET x y z }
            ends[cur]=[float(v) for v in t[i+4:i+7]];i+=8
        elif w=='{':st.append(cur);i+=1
        elif w=='}':
            st.pop();cur=par[cur] if cur>=0 else -1;i+=1
        elif w=='OFFSET':off[cur]=[float(v) for v in t[i+1:i+4]];i+=4
        elif w=='CHANNELS':
            n=int(t[i+1]);chan[cur]=(cc,t[i+2:i+2+n]);cc+=n;i+=2+n
        else:i+=1
    n=int(t[i+2]);dt=float(t[i+5]);d=np.array(t[i+6:i+6+n*cc],dtype=np.float64).reshape(n,cc)
    b=Bvh();b.names=names;b.par=par;b.off=np.array(off)*U;b.ends={k:np.array(v)*U for k,v in ends.items()};b.n=n;b.dt=dt
    b.root=d[:,:3]*U;R=np.zeros((n,len(names),3,3))
    for j,(c0,ch) in enumerate(chan):
        M=np.tile(np.eye(3),(n,1,1))
        for k,c in enumerate(ch):
            if c.endswith('rotation'):
                a=np.radians(d[:,c0+k]);c_,s_=np.cos(a),np.sin(a);X=np.tile(np.eye(3),(n,1,1));ax='XYZ'.index(c[0]);p,q=(ax+1)%3,(ax+2)%3
                X[:,p,p]=c_;X[:,q,q]=c_;X[:,p,q]=-s_;X[:,q,p]=s_;M=M@X
        R[:,j]=M
    b.R=R;fk(b);return b
def fk(b):
    n=b.n;J=len(b.names);G=np.zeros((n,J,3,3));P=np.zeros((n,J,3))
    for j in range(J):
        p=b.par[j]
        if p<0:G[:,j]=b.R[:,j];P[:,j]=b.root
        else:G[:,j]=G[:,p]@b.R[:,j];P[:,j]=P[:,p]+np.einsum('nij,j->ni',G[:,p],b.off[j])
    b.G=G;b.P=P;b.E={j:P[:,j]+np.einsum('nij,j->ni',G[:,j],o) for j,o in b.ends.items()}
