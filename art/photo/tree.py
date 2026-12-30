# The sheet of tree.js, half size, with the colour of the leaves (or of the wood) also where it is see-through, first row = bottom, as the game wants it.
#   python3 tree.py <in.png> <out.webp> [quality]
import sys,os,numpy as np
from PIL import Image
a=np.asarray(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32)/255;h,w=a.shape[0]//2,a.shape[1]//2
al=a[...,3:];p=(a[...,:3]*al).reshape(h,2,w,2,3).mean((1,3));al=al.reshape(h,2,w,2,1).mean((1,3))
bg=np.full((h,w,3),118/255,np.float32);bg[h//2:]=np.array([84,62,44])/255;bg[h//2+256:h//2+512,768:]=118/255;bg[h//2+512:h//2+768,512:768]=118/255
rgb=p+bg*(1-al);o=np.dstack([rgb,al])[::-1];im=Image.fromarray(np.clip(o*255+.5,0,255).astype(np.uint8),'RGBA')
im.save(sys.argv[2],quality=int(sys.argv[3]) if len(sys.argv)>3 else 80,method=6,exact=True,alpha_quality=80);print(sys.argv[2],im.size,os.path.getsize(sys.argv[2])//1024,'KB')
v=Image.open(sys.argv[2]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);b=Image.new('RGB',v.size,(130,160,200));q=np.asarray(v).astype(np.float32);A=q[...,3:]/255;L=q[...,:3]/255
g=np.abs(L[...,0]-L[...,2])<.14;col=np.where(g[...,None],np.clip((L**2.2*1.75+.25)*np.array([.085,.135,.045]),0,1)**(1/2.2),L);o=(col*255*(A>.35)+np.array([130,160,200])*(A<=.35)).astype(np.uint8);Image.fromarray(o).save('/tmp/tree_v.jpg',quality=88)
