# Single leaves cut out of ambientCG leaf photos (CC0), grey (the season gives the colour), stem at the left, tip at the right.
#   python3 leaf.py <src folder> <out.webp>
import sys,os,numpy as np
from PIL import Image
from scipy.ndimage import label,find_objects
S,O=sys.argv[1:3];W,H=192,128
def cut(n,want,stem):
    c=np.asarray(Image.open(f'{S}/{n}_Color.jpg').convert('RGB')).astype(np.float32)/255;a=np.asarray(Image.open(f'{S}/{n}_Opacity.jpg').convert('L')).astype(np.float32)/255;l,k=label(a>.5);r=[]
    for i,s in enumerate(find_objects(l)):
        m=l[s]==i+1
        if m.sum()<4000:continue
        g=(c[s]@np.array([.30,.59,.11]));A=a[s]*m;y,x=np.nonzero(m);p=np.stack([x-x.mean(),y-y.mean()]);w,v=np.linalg.eigh(p@p.T);d=v[:,1];ang=np.degrees(np.arctan2(d[1],d[0]))
        im=Image.fromarray(np.dstack([np.clip(g*255,0,255),np.clip(A*255,0,255)]).astype(np.uint8),'LA');im=im.rotate(ang,expand=True,resample=Image.BICUBIC);b=np.asarray(im)[...,1]>20;yy,xx=np.nonzero(b);im=im.crop((xx.min(),yy.min(),xx.max()+1,yy.max()+1));b=np.asarray(im)[...,1]>90;t=b.sum(0);w0=len(t)
        # the thin end is the stem or the tip: the wider half is next to the stem
        if (t[:w0//2].sum()<t[w0//2:].sum())!=(stem<0):im=im.transpose(Image.FLIP_LEFT_RIGHT)
        r.append((m.sum(),im))
    r.sort(key=lambda q:-q[0]);return [q[1] for q in r][:want]
rows=[cut('LeafSet004',5,1),cut('LeafSet024',5,1),cut('LeafSet020',5,-1)]
sh=Image.new('LA',(W*5,H*3),(120,0))
for j,L in enumerate(rows):
    for i in range(5):
        im=L[i%len(L)];k=min((W-8)/im.width,(H-8)/im.height);im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS);g=np.asarray(im).astype(np.float32);m=g[...,1]>128;g[...,0]=np.clip(g[...,0]/g[...,0][m].mean()*150,0,255);x,y=i*W+4,j*H+(H-im.height)//2;sh.paste(Image.fromarray(g.astype(np.uint8),'LA'),(x,y))
a=np.asarray(sh);Image.fromarray(np.dstack([a[...,0]]*3+[a[...,1]]),'RGBA').save(O,quality=84,method=6);print(O,sh.size,os.path.getsize(O)//1024,'KB');Image.fromarray(np.dstack([(a[...,0]*(a[...,1]/255.)+60*(1-a[...,1]/255.)).astype(np.uint8)]*3)).save('/tmp/leaf_v.png')
