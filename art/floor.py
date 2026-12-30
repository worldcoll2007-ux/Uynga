"""Maple strip floor of the arena: one seamless tile, 2.32 m wide (40 strips of 58 mm).   python3 art/floor.py"""
import numpy as np,os
from PIL import Image
import scipy.ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));N=1024;r=np.random.default_rng(27);P=40
def noise(sx,sy,s):
    a=r.normal(size=(N,N));a=nd.gaussian_filter(a,(sy,sx),mode='wrap');return a/a.std()*s
yy,xx=np.mgrid[0:N,0:N];w=N/P;col=np.floor(xx/w).astype(int);edge=np.minimum(xx%w,w-xx%w);tone=np.zeros((N,N));hue=np.zeros((N,N));sh=np.zeros((N,N),int);joint=np.full((N,N),9.)
for c in range(P):
    y=0;cuts=[];o=r.integers(0,N)
    while y<N-150:
        l=int(r.uniform(150,620));l=l if N-(y+l)>150 else N-y;cuts.append((y,l));y+=l
    if y<N:cuts.append((y,N-y))
    m=slice(int(round(c*w)),int(round((c+1)*w)))
    for y0,l in cuts:
        idx=(np.arange(y0,y0+l)+o)%N;tone[np.ix_(idx,np.arange(m.start,m.stop))]=r.normal(0,1)*.038+(-.05 if r.random()<.10 else 0);hue[np.ix_(idx,np.arange(m.start,m.stop))]=r.normal(0,1);sh[np.ix_(idx,np.arange(m.start,m.stop))]=r.integers(0,N)
        d=np.minimum(np.arange(l),l-1-np.arange(l));j=joint[np.ix_(idx,np.arange(m.start,m.stop))];joint[np.ix_(idx,np.arange(m.start,m.stop))]=np.minimum(j,d[:,None])
g1=noise(1.1,60,1);g2=noise(.7,18,1);g3=noise(3.2,120,1);warp=noise(14,70,1)
idx=(yy+sh)%N;take=lambda a:a[idx,(xx+(sh%37))%N]
grain=take(g1)*.020+take(g2)*.012+take(g3)*.026
rings=np.sin((take(warp)*2.2+xx/w*1.3)*3.2)*.012*(take(g3)>.2)
v=.80+tone+grain+rings;v*=1-.16*np.clip(1.2-edge,0,1)-.13*np.clip(1.4-joint,0,1)
base=np.stack([.905+.012*hue,.735+.004*hue,.520-.012*hue],-1);rgb=base*v[...,None]*1.17;rgb+=(noise(40,40,.006))[...,None]
Image.fromarray((np.clip(rgb,0,1)*255).astype(np.uint8)).save(H+'/pics/floor.webp',quality=82,method=6);Image.fromarray((np.clip(rgb,0,1)*255).astype(np.uint8)).save('/tmp/floor.jpg',quality=88);print(os.path.getsize(H+'/pics/floor.webp'))
