import sys,glob
from PIL import Image,ImageDraw
d,names,cols=sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]) if len(sys.argv)>3 else 6
rows=[]
for n in names:
    f=sorted(glob.glob(f'{d}/{n}_*.jpg'));
    if f:rows.append((n,f))
w=300 if len(sys.argv)<5 else int(sys.argv[4]);ims=[]
for n,f in rows:
    a=[Image.open(x).convert('RGB') for x in f];h=int(a[0].height*w/a[0].width);a=[x.resize((w,h),Image.LANCZOS) for x in a]
    r=(len(a)+cols-1)//cols;g=Image.new('RGB',(w*cols,h*r))
    for i,x in enumerate(a):
        g.paste(x,(i%cols*w,i//cols*h));ImageDraw.Draw(g).text((i%cols*w+4,i//cols*h+3),n+' '+f[i].split('_')[-1][:-4],fill=(255,255,0))
    ims.append(g)
G=Image.new('RGB',(w*cols,sum(x.height for x in ims)));y=0
for x in ims:G.paste(x,(0,y));y+=x.height
G.save(d+'.jpg',quality=80);print(G.size)
