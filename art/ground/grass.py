# Draws the short-grass layer of assets/photo/land.webp (colour) and landn.webp (slope + height).
#   python3 art/ground/grass.py        keeps the other three layers as they are
# One tile is 2.1 m wide. Blades are laid from the bottom up: the lower ones are dark, the upper ones light.
import numpy as np, os, sys
from PIL import Image
R=np.random.default_rng(11); N=1024; S=2; M=N*S
here=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(here,'../../assets/photo/')
H=np.zeros((M,M),np.float32); C=np.zeros((M,M,3),np.float32)
def noise(n,seed):
    r=np.random.default_rng(seed); a=r.random((n,n)).astype(np.float32); k=M//n
    x=np.arange(M)/k; i=np.floor(x).astype(int)%n; f=x-np.floor(x); f=f*f*(3-2*f); j=(i+1)%n
    top=a[np.ix_(i,i)]*(1-f)[None,:]+a[np.ix_(i,j)]*f[None,:]; bot=a[np.ix_(j,i)]*(1-f)[None,:]+a[np.ix_(j,j)]*f[None,:]
    return top*(1-f)[:,None]+bot*f[:,None]
clump=noise(8,1)*.45+noise(16,2)*.35+noise(32,3)*.2
clump=(clump-clump.min())/(clump.max()-clump.min())
# bare soil far below
C[:]=np.array([.085,.080,.058]); C*= (.7+.6*noise(128,4))[...,None]
K=52000
px=R.random(K)*M; py=R.random(K)*M
c0=clump[py.astype(int),px.astype(int)]
lvl=np.sort(R.random(K))                          # drawn from low to high
ang=R.random(K)*6.2832; ang=ang*.55+.45*(noise(8,7)[py.astype(int),px.astype(int)]*9)    # blades of one clump lean the same way
ln=(26+56*R.random(K))*(.65+.75*c0)*S/2*1.25; wd=(1.5+1.5*R.random(K))*S/2*1.5; cu=(R.random(K)-.5)*1.3
hue=R.random(K)
for q in range(K):
    L=ln[q]; n=max(6,int(L*1.1)); t=np.linspace(0,1,n); a=ang[q]+cu[q]*t
    x=px[q]+np.cumsum(np.cos(a))*L/n; y=py[q]+np.cumsum(np.sin(a))*L/n
    w=wd[q]*(1-t**2.2)+.25; m=int(np.ceil(w.max()*2+1)); o=np.linspace(-1,1,m)
    X=(x[:,None]-np.sin(a)[:,None]*w[:,None]*o[None,:]); Y=(y[:,None]+np.cos(a)[:,None]*w[:,None]*o[None,:])
    xi=np.floor(X).astype(int)%M; yi=np.floor(Y).astype(int)%M
    z=(lvl[q]*.62+.38*np.sin(np.clip(t*1.15,0,1)*np.pi*.5)*(.55+.45*c0[q]))[:,None]-.05*np.abs(o)[None,:]
    z=np.broadcast_to(z,X.shape); ok=z>H[yi,xi]
    s=(.34+.92*z)*(.90+.16*o[None,:])*(.86+.28*hue[q])
    h=hue[q]; col=np.array([.235,.262,.118]) if h<.78 else np.array([.330,.290,.165]) if h<.93 else np.array([.200,.262,.104])
    yy,xx=yi[ok],xi[ok]; H[yy,xx]=z[ok]; C[yy,xx]=(s[...,None]*col)[ok]
def down(a): return a.reshape(N,S,N,S,-1).mean(axis=(1,3))
H=down(H)[...,0]; C=down(C)
# occlusion in the gaps, from a blurred height
def blur(a,r):
    F=np.fft.rfft2(a); fy=np.fft.fftfreq(N)[:,None]; fx=np.fft.rfftfreq(N)[None,:]
    return np.fft.irfft2(F*np.exp(-2*(np.pi*r)**2*(fx*fx+fy*fy)),s=(N,N)).astype(np.float32)
ao=np.clip(1-.9*np.clip(blur(H,7)-H,0,1)*1.6,.45,1); C*=ao[...,None]
land=Image.open(D+'land.webp').convert('RGB'); old=np.asarray(land).astype(np.float32)/255
lin=lambda v:np.where(v<=.04045,v/12.92,((v+.055)/1.055)**2.4); srgb=lambda v:np.where(v<=.0031308,v*12.92,1.055*np.clip(v,0,None)**(1/2.4)-.055)
o=old[N:2*N]; print('old mean',o.mean((0,1)),'old std',o.std((0,1)),'linear mean',lin(o).mean((0,1)))
if '--look' in sys.argv: Image.fromarray((np.clip(srgb(C*3),0,1)*255).astype(np.uint8)).save('/tmp/g0/grass_look.png')
# the shader divides by .30: every channel must average .30 in the values the shader reads (they are stored as they are)
m=C.mean((0,1)); G=C/m; lum=G.mean(2,keepdims=True); G=lum+(G-lum)*.9; G=G/G.mean((0,1))
G=1+(G-1)*.80; out=np.clip(G*o.mean((0,1)).mean(),0,1)
new=old.copy(); new[N:2*N]=out; print('new mean',out.mean((0,1)),'std',out.std((0,1)))
Image.fromarray((np.clip(new,0,1)*255+.5).astype(np.uint8)).save(D+'land.webp',quality=86,method=6)
ln_=Image.open(D+'landn.webp').convert('RGB'); a=np.asarray(ln_).astype(np.float32)/255; n2=a.shape[1]
h=np.asarray(Image.fromarray(H).resize((n2,n2),Image.BOX)); h=blur_=h
gx=(np.roll(h,-1,1)-np.roll(h,1,1)); gy=(np.roll(h,-1,0)-np.roll(h,1,0)); k=.9
b=a[n2:2*n2]; print('old slope std',b[...,0].std(),b[...,1].std(),'height mean/std',b[...,2].mean(),b[...,2].std())
r=np.stack([.5-gx*k,.5-gy*k,np.clip(.5+(h-h.mean())*1.15,0,1)],2); f=b[...,0].std()/max(r[...,0].std(),1e-4)*.8; r[...,:2]=.5+(r[...,:2]-.5)*f
a=a.copy(); a[n2:2*n2]=np.clip(r,0,1); print('new slope std',r[...,0].std(),r[...,1].std(),'height',r[...,2].mean(),r[...,2].std())
Image.fromarray((a*255+.5).astype(np.uint8)).save(D+'landn.webp',quality=88,method=6)
