# Real clouds from Poly Haven sky photos (CC0): how much cloud and how bright, for a clear day and an overcast day.
#   python3 sky.py <folder with the 2k .hdr files> <out.webp>
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,minimum_filter1d,uniform_filter1d
def load(p):
    d=open(p,'rb').read();i=d.index(b'\n\n')+2;j=d.index(b'\n',i);h=d[i:j].split();H,W=int(h[1]),int(h[3]);b=d;k=j+1;o=np.empty((H,W,4),np.uint8)
    for y in range(H):
        k+=4
        for c in range(4):
            x=0
            while x<W:
                n=b[k];k+=1
                if n>128: o[y,x:x+n-128,c]=b[k];k+=1;x+=n-128
                else: o[y,x:x+n,c]=np.frombuffer(b,np.uint8,n,k);k+=n;x+=n
    return o[...,:3].astype(np.float32)*np.ldexp(1.,o[...,3].astype(int)-136).astype(np.float32)[...,None]
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def cloud(p,lo,hi,floor=0.):
    a=load(p);a=a[:a.shape[0]//2];r=a[...,0]/np.maximum(a[...,2],1e-6);l=a@np.array([.2126,.7152,.0722],np.float32)
    # clear sky colour of each height above the horizon
    q=np.percentile(r,8,axis=1);q=uniform_filter1d(minimum_filter1d(q,9),41)[:,None];k=(r-q)/np.maximum(.98-q,.12)
    al=np.maximum(ss(lo,hi,k),floor*ss(-.1,.25,k));m=np.percentile(l[al>.6],97);s=np.clip(l/m,0,1)**.5
    # behind thin cloud there is no shade of its own: take it from the thick neighbours
    w=al**2+1e-4;b=gaussian_filter(s*w,6,mode=('nearest','wrap'))/gaussian_filter(w,6,mode=('nearest','wrap'));s=s*al+b*(1-al);print(p.split('/')[-1],'cover %.2f'%al.mean(),'shade %.2f..%.2f'%tuple(np.percentile(s[al>.5],[5,95])));return al,s
D,out=sys.argv[1:3];A=[cloud(D+'/kloofendal_48d_partly_cloudy_puresky_2k.hdr',.16,.62),cloud(D+'/kloppenheim_07_puresky_2k.hdr',.05,.45,.55)]
# horizon at the bottom of every strip: cover and shade of the clear day, shade of the overcast day
im=np.concatenate([A[0][0],A[0][1],A[1][1]]);Image.fromarray((np.clip(im,0,1)*255+.5).astype(np.uint8)).save(out,quality=82,method=6)
import os;print(out,im.shape,os.path.getsize(out)//1024,'KB')
