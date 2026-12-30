# Repaints the people's picture sheet: natural hair lines, beards, brows and skin instead of dots.
#   python3 art/people.py <old sheet.png> src/people.webp
import sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
rng=np.random.default_rng(7)
im=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)/255.
g=lambda a,s:nd.gaussian_filter(a,s,mode='nearest')
g3=lambda a,s:np.stack([g(a[...,k],s) for k in range(3)],-1)
def fill(a,ok,s=(3,7,16,40)):
    # colour of the good pixels flows into the holes
    o=a.copy();done=ok.astype(np.float32)
    for q in s:
        w=g(ok.astype(np.float32),q);c=g3(a*ok[...,None],q)/np.maximum(w,1e-4)[...,None]
        t=(done<.5)&(w>.04);o[t]=c[t];done[t]=1
    return o
def strokes(h,w,L,S=4):
    # L: x,y,angle,length,curve,width,alpha -> coverage picture, supersampled
    m=Image.new('L',(w*S,h*S),0);d=ImageDraw.Draw(m)
    acc=np.zeros((h,w),np.float32);n=0
    for x,y,a,l,c,wd,al in L:
        p=[(x*S,y*S)];k=6
        for i in range(k):
            a+=c/k;x+=np.cos(a)*l/k;y+=np.sin(a)*l/k;p.append((x*S,y*S))
        for i in range(k):
            d.line([p[i],p[i+1]],fill=int(255*al*(1-.75*i/k)),width=max(1,int(round(wd*S*(1-.55*i/k)))))
    return np.asarray(m.resize((w,h),Image.LANCZOS)).astype(np.float32)/255.
lum=lambda a:a@np.array([.3,.59,.11],np.float32)
KN={'und','ow'}   # knitted caps instead of hair
for i,k in enumerate(['me','und','sum','sar','gan','om','ow','yw']):
    X,Y=(i%2)*1024,(i//2)*512;H,W=440,510;c=im[Y+2:Y+2+H,X:X+W].copy();c[:,:8]=c[:,8:16][:,::-1];c[-6:]=c[-12:-6][::-1];old=c.copy();yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    skin=np.median(c[250:300,170:215].reshape(-1,3),0);L=lum(c);sl=lum(skin[None])[0]
    cap=k in KN
    ref=np.median(c[20:60,200:420].reshape(-1,3),0)
    # --- hair or cap: everything joined to the top that is nearer to its colour than to skin
    d1=np.linalg.norm(c-ref,axis=-1);d2=np.linalg.norm(c-skin,axis=-1);hm=(d1<d2)
    lab,n=nd.label(hm|((yy<30)));hm=lab==lab[5,250]
    hm=nd.binary_opening(nd.binary_closing(hm,iterations=3),iterations=2)
    sm=g(hm.astype(np.float32),8. if cap else 5.5);hm2=sm>.5
    ear=np.zeros((H,W),bool)
    okS=~nd.binary_dilation(hm|hm2,iterations=13 if cap else 5)&(d2<.55)
    S=fill(c,okS&(xx<W-4));band=nd.binary_dilation(hm2,iterations=16)
    HC=fill(c,nd.binary_erosion(hm,iterations=5)&(yy>4))
    dist=nd.distance_transform_edt(hm2)-nd.distance_transform_edt(~hm2)
    base=np.where((nd.binary_dilation(hm|hm2,iterations=12 if cap else 9)&~((xx>225)&(xx<300)&(yy>262)&(yy<372)&cap))[...,None],S,c)
    if cap:
        a=np.clip(dist/1.6+.5,0,1);sh=np.clip(1+dist/13,0,1)**1.4*(dist<1)
        c=base*(1-.52*sh[...,None]);c=c*(1-a[...,None])+HC*a[...,None]*(1-.25*np.clip(1-dist/6,0,1)[...,None])
    else:
        a=np.clip((dist-1.5+g(rng.standard_normal((H,W)),1.1)*6)/5+.5,0,1)
        sh=np.clip(1+dist/9,0,1)*(dist<0);c=base*(1-.16*sh[...,None])
        c=c*(1-a[...,None])+HC*a[...,None]
        gy,gx=np.gradient(g(sm,3));py,px=np.where(np.abs(dist)<5);q=rng.choice(len(px),min(len(px),2600),replace=False);l=[]
        for j in q:
            x,y=px[j],py[j];an=np.arctan2(-gy[y,x],-gx[y,x]);an=an+rng.normal(0,.38);bend=rng.normal(.0,.5)
            if x>250: an=an*.55+1.45*.45
            l.append((x,y,an,rng.uniform(4,12),bend,rng.uniform(.7,1.3),rng.uniform(.45,.95)))
        m=strokes(H,W,l);hc=ref*rng.uniform(.9,1.1);c=c*(1-m[...,None])+hc*m[...,None]
        # soft shine along the hair
        st=nd.gaussian_filter(rng.standard_normal((H,W)),(16,.8));st/=st.std();sh=np.exp(-((yy-(120+.18*xx))/60)**2)*.5+np.exp(-((yy-30)/40)**2)*.35
        hh=np.clip(dist/8,0,1);c+=((st*.022*(.6+sh))+sh*.040)[...,None]*hh[...,None]*np.array([1,.93,.85])
    # --- eyebrow: dark dots over the eye
    bx=(xx>14)&(xx<120)&(yy>222)&(yy<250);dk=bx&(lum(old)<sl*.62)
    if dk.sum()>40:
        sk=fill(c,~nd.binary_dilation(dk,iterations=3),(2,5,12));z5=nd.binary_dilation(dk,iterations=4);c[z5]=sk[z5]
        w5=g(dk.astype(np.float32),2.2);w5/=w5.max();xs=np.arange(18,118);l=[]
        for _ in range(230 if k!='yw' else 170):
            y,x=[v[0] for v in np.unravel_index(rng.choice(H*W,1,p=(w5*bx).ravel()/(w5*bx).sum()),(H,W))]
            u=(x-20)/96;an=-1.15+1.35*u+rng.normal(0,.16)+(.35 if y<236 else -.12);l.append((x-3*np.cos(an),y-3*np.sin(an)+1,an,rng.uniform(6,11),rng.uniform(.1,.5),rng.uniform(.8,1.3),rng.uniform(.45,.85)))
        m=strokes(H,W,l);hc=np.array([.10,.075,.06]) if k not in('om',) else np.array([.42,.40,.38]);c=c*(1-.22*np.clip(w5*1.3,0,1)[...,None]);c=c*(1-m[...,None])+hc*m[...,None]
    # --- beard and stubble
    lo=(yy>300)&(xx<230);lip=(old[...,0]-old[...,1]>.16)&(old[...,0]-old[...,2]>.15)&(xx<56)&(yy>352)&(yy<404)&(lum(old)>.18);lip=nd.binary_dilation(nd.binary_closing(nd.binary_opening(lip,iterations=1),iterations=4),iterations=2)
    if k in('gan','me','und','sar','om'):
        # how thick the beard is, from the spread of the old dots
        hp=np.abs(lum(old)-g(lum(old),5));dn=g(np.where(lo&~lip,hp,0),9);dn=np.clip(dn/np.percentile(dn[lo],93),0,1);dn[yy<346]*=np.clip((yy[yy<346]-334)/12,0,1);dn=dn*np.clip((236-xx)/60,0,1);dn[lip]=0
        dn=g(dn,2.5);z5=dn>.03
        clean=fill(np.where(lip[...,None],skin,old),lo&~nd.binary_dilation(lip,iterations=3)&(lum(old)>sl*.70),(6,14,30)) if k in('gan','om') else g3(old,4.0)
        t=np.clip(dn*3,0,1)[...,None]*(~lip)[...,None];c=c*(1-t)+clean*t
        full=k=='gan';gray=k=='om';hc=np.array([.095,.070,.055]) if not gray else np.array([.72,.70,.67]);dark=.46 if full else (.0 if gray else .13)
        c=c*(1-dark*np.clip(dn*1.15,0,1)[...,None]*np.array([.86,1,1.08]));n=(5200 if full else 2600 if gray else 3000);w5=np.clip(dn,0,1)**(.8 if full else 1);w5=np.where(lip|~lo,0,w5);ix=rng.choice(H*W,n,p=w5.ravel()/w5.sum());l=[]
        for j in ix:
            y,x=j//W,j%W;x=x+rng.random();y=y+rng.random();mus=y<372 and x<70
            an=(1.0 if mus else 1.75-.0022*x)+rng.normal(0,.30);l.append((x,y,an,rng.uniform(6,13) if full else rng.uniform(4,8) if gray else rng.uniform(1.6,3.6),rng.normal(0,.5),rng.uniform(.6,1.15) if full or gray else rng.uniform(.55,.8),rng.uniform(.35,.9) if full else rng.uniform(.2,.6) if gray else rng.uniform(.12,.42)))
        m=strokes(H,W,l);m[lip]*=.0;c=c*(1-m[...,None])+hc*m[...,None]
        if full:
            hi=strokes(H,W,[(x,y,a+rng.normal(0,.1),ln*.8,cv,.6,al*.35) for x,y,a,ln,cv,wd,al in l[:1300]]);hi[lip]=0;c=c*(1-hi[...,None])+np.array([.34,.25,.19])*hi[...,None]
    # --- skin: pores, mottling, soft hollows
    sk=np.clip(1-np.clip(dist/3+.5,0,1),0,1);n1=rng.standard_normal((H,W));po=g(rng.standard_normal((H,W)),.9);po/=po.std();mt=g(rng.standard_normal((H,W)),9);mt/=mt.std();m2=g(rng.standard_normal((H,W)),26);m2/=m2.std();rd=g(rng.standard_normal((H,W)),15);rd/=rd.std()
    sm5=.55 if k=='yw' else 1.
    v=1+sm5*(.012*mt+.014*m2-.030*np.clip(po-1.15,0,2)+.012*np.clip(po,-1,1))+.008*n1
    ey=np.exp(-(((xx-62)/44)**2+((yy-281)/17)**2));ns=np.exp(-(((xx-30)/13)**2+((yy-318)/34)**2));ch=np.exp(-(((xx-105)/48)**2+((yy-332)/26)**2));jw=np.clip((yy-385)/60,0,1)*(xx>110)
    v*=1-.13*ey-.10*ns-.10*jw;c2=c*v[...,None];c2[...,0]*=1+sm5*(.012*rd)+.035*ch;c2[...,1]*=1-.006*rd-.012*ch;c2[...,2]*=1-.010*rd-.02*ch
    c=c*(1-sk[...,None])+c2*sk[...,None]
    # lips: fine vertical lines and a soft light
    lp=g(lip.astype(np.float32),1.4);ln=nd.gaussian_filter(rng.standard_normal((H,W)),(3.2,.7));ln/=ln.std();c*=1+(.05*ln+.10*np.exp(-((yy-388)/5)**2))[...,None]*lp[...,None]
    # the painted lips stay as they were
    l0=(old[...,0]-old[...,1]>.16)&(old[...,0]-old[...,2]>.15)&(xx<56)&(yy>352)&(yy<404)&(lum(old)>.18);l0=nd.binary_closing(nd.binary_opening(l0,iterations=1),iterations=4);l0=nd.binary_fill_holes(l0);la=g(l0.astype(np.float32),1.6)[...,None]
    lc=g3(old,1.0)*(1+(.022*ln+.05*np.exp(-((yy-389)/6)**2)-.05*np.exp(-((yy-380)/2.2)**2))[...,None]);c=c*(1-la)+lc*la
    im[Y+2:Y+2+H,X:X+W]=np.clip(c,0,1)
    im[Y+2+H-1:Y+448,X:X+W]=np.clip(c[H-2:H-1],0,1)
# cloth: a fine weave, so that a sleeve is not a flat colour from close by
H,W=im.shape[:2]
for i in range(8):
    X,Y=(i%2)*1024+514,(i//2)*512+2;h,w=508,508;a=im[Y:Y+h,X:X+w];yy,xx=np.mgrid[0:h,0:w];wv=(np.sin(xx*2.1)*np.sin(yy*2.1))*.018+nd.gaussian_filter(rng.standard_normal((h,w)),(.6,2.2))*.05+nd.gaussian_filter(rng.standard_normal((h,w)),(2.2,.6))*.05
    im[Y:Y+h,X:X+w]=np.clip(a*(1+wv[...,None]),0,1)
Image.fromarray((np.clip(im,0,1)*255+.5).astype(np.uint8)).save(sys.argv[2],quality=80,method=6)
