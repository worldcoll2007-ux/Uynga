# Ground photos (Poly Haven, ambientCG, all CC0) turned into detail layers: the colour is divided by its own average, so the game can give
# every season its colour and keep the real stones and blades.   python3 land.py <src folder> <out folder>
import sys,numpy as np,os
from PIL import Image
from scipy.ndimage import gaussian_filter
S,O=sys.argv[1:3];L=[('soil','grass_path_3_diff','grass_path_3_nor_gl','grass_path_3_disp',.75),('grass','Grass004_Color','Grass004_NormalGL','Grass004_Displacement',.9),('road','asphalt_04_diff','asphalt_04_nor_gl','asphalt_04_disp',.9),('snow','snow_02_diff','snow_02_nor_gl','snow_02_disp',.6)]
N,M=1024,512
op=lambda n,s:Image.open(f'{S}/{n}.jpg').convert('RGB').resize((s,s),Image.LANCZOS)
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4);srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
C=[];K=[]
for n,c,nn,d,sat in L:
    a=lin(np.asarray(op(c,N)).astype(np.float32)/255);
    # broad stains repeat visibly: flatten them
    b=np.stack([gaussian_filter(a[...,i],N/9,mode='wrap') for i in range(3)],-1);a=a/np.maximum(b,.004);l=a@np.array([.2126,.7152,.0722]);a=l[...,None]+(a-l[...,None])*sat;a/=a.mean((0,1));C.append(srgb(np.clip(a*.30,0,1)))
    h=np.asarray(op(d,M))[...,0].astype(np.float32);h=(h-h.mean())/(h.std()*5)+.5;q=np.asarray(op(nn,M)).astype(np.float32)/255;g=q[...,:2]-q[...,:2].mean((0,1))+.5;K.append(np.dstack([g[...,0],g[...,1],np.clip(h,0,1)]));print(n,'contrast %.2f'%l.std())
Image.fromarray((np.clip(np.concatenate(C),0,1)*255+.5).astype(np.uint8)).save(O+'/land.webp',quality=72,method=6);Image.fromarray((np.clip(np.concatenate(K),0,1)*255+.5).astype(np.uint8)).save(O+'/landn.webp',quality=78,method=6)
print([os.path.getsize(O+'/'+f)//1024 for f in('land.webp','landn.webp')],'KB')
