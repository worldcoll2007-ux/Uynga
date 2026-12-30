# The 6x6 sheet of wall, roof and floor pictures, made of real photos (Poly Haven, CC0). Every picture keeps the average colour of the drawn
# one, so the town keeps its colours. Window glass must be bluer than red (the game puts the sky on it); everything else must not be blue.
#   python3 tiles.py <src folder> <old sheet.png> <out.webp> [size]
import sys,os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter,zoom
S,OLD,OUT=sys.argv[1:4];T=int(sys.argv[4]) if len(sys.argv)>4 else 512;R=np.random.default_rng(5)
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4);srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
N="plank plaster metal door window felt gerdoor carpet concrete brick facade bark floor glass shelf white gfac granite redgr flag slab sfac s2f twin bbrick wall parq cloth leaf marble steps lam pvc log side wood".split()
old=Image.open(OLD).convert('RGB').resize((6*T,6*T),Image.LANCZOS);tile=lambda n:(lambda i:np.asarray(old.crop((i%6*T,i//6*T,i%6*T+T,i//6*T+T))).astype(np.float64)/255)(N.index(n))
W=np.array([.2126,.7152,.0722]);hx=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)])/255
def ph(f,to,sat=1.,con=1.,rot=0,size=None,flat=0,rep=1,off=0):
    """photo -> linear, average colour `to` (0..255), sat/contrast around it"""
    s=(size or T)//rep;a=Image.open(f'{S}/{f}.jpg').convert('RGB');a=a.rotate(90*rot,expand=True) if rot else a;a=lin(np.asarray(a.resize((s,s),Image.LANCZOS)).astype(np.float64)/255)
    if rep>1:a=np.tile(a,(rep,rep,1))
    if off:a=np.roll(a,(off,off*2),(0,1))
    if flat:b=gaussian_filter(a,(s*flat,s*flat,0),mode='wrap');a=a/b*a.mean((0,1))
    a=a/a.mean((0,1));l=(a@W)[...,None];a=l+(a-l)*sat;a=np.maximum(a,.004)**con;a/=a.mean((0,1));return a*lin(np.array(to,float)/255)
def nz(sx,sy,k=1.):
    n=gaussian_filter(R.standard_normal((T,T)),(sy*T/512,sx*T/512),mode='wrap');return n/n.std()*k
Y,X=np.mgrid[0:T,0:T]/T
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def rect(x0,y0,x1,y1,s=.0015):return ss(x0-s,x0+s,X)*(1-ss(x1-s,x1+s,X))*ss(y0-s,y0+s,Y)*(1-ss(y1-s,y1+s,Y))
def mul(a,m):return a*np.asarray(m)[...,None]
def over(a,c,m):return a*(1-m[...,None])+np.asarray(c)*m[...,None]
def soft(m,b,dx=0,dy=0):return gaussian_filter(np.roll(m,(round(dy*T),round(dx*T)),(0,1)),b*T)
def stain(a,k=.10):
    """rain streaks and splashes at the foot"""
    s=np.clip(nz(4,150)*.5+nz(14,90)*.5,-1.2,2.2)*k;foot=ss(.80,1.,Y)*(.8+.5*nz(20,6));return mul(a,np.clip(1-np.maximum(s,0)*ss(0,.5,Y)-foot*k*1.3,.3,1.2))
def window(a,x0,y0,x1,y1,bars,f=.036,sill=1,col=(.86,.86,.84),cur=1,seed=1,rev=.012):
    """a plastic window set into the wall: shadow of the opening, frame, dark room with curtains, glass, metal sill"""
    q=np.random.default_rng(seed);w=x1-x0;h=y1-y0;m=rect(x0,y0,x1,y1);a=mul(a,1-.42*soft(m,.010,.004,.010)*(1-m))
    # reveal
    a=over(a,lin(np.array([.55,.54,.51]))*np.ones(3),rect(x0,y0,x1,y1));a=mul(a,1-m*(.62*(1-ss(0,rev*2.6,Y-y0))+.40*(1-ss(0,rev*1.8,X-x0))))
    X0,Y0,X1,Y1=x0+rev,y0+rev,x1-rev,y1-rev*.4;F=rect(X0,Y0,X1,Y1);fr=lin(np.array(col))*np.ones((T,T,3));fr=mul(fr,1+.05*nz(1.2,1.2)*.3);panes=[]
    # panes: list of (x,y,w,h) in the inner frame, 0..1
    gx,gy,gw,gh=X0+f*.62,Y0+f*.62,X1-X0-f*1.24,Y1-Y0-f*1.24
    for bx,by,bw,bh in bars:panes.append((gx+bx*gw+(f*.40 if bx>0 else 0),gy+by*gh+(f*.40 if by>0 else 0),gx+(bx+bw)*gw-(f*.40 if bx+bw<.999 else 0),gy+(by+bh)*gh-(f*.40 if by+bh<.999 else 0)))
    G=np.zeros((T,T));edge=np.zeros((T,T))
    for p in panes:G=np.maximum(G,rect(*p,.001));edge=np.maximum(edge,rect(p[0]-.007,p[1]-.007,p[2]+.007,p[3]+.007,.001))
    b=F-edge*F;hi=gaussian_filter(F,.0022*T);fr=mul(fr,1+.16*(gaussian_filter(edge,.002*T,order=(1,0))+gaussian_filter(edge,.002*T,order=(0,1)))*T*.0045);fr=mul(fr,1-.30*(edge-G).clip(0,1));fr=mul(fr,1-.55*(1-ss(0,rev*3.2,Y-Y0))-.18*(1-ss(0,rev*2,X-X0)));a=a*(1-F[...,None])+fr*F[...,None]
    # room behind the glass
    v=(Y-gy)/gh;u=(X-gx)/gw;room=np.stack([.011+.008*v,.018+.012*v,.040+.016*v],-1)
    if cur:
        fold=.5+.5*np.sin(u*62+3*np.sin(u*9+seed)+.8*nz(6,60));k=[(-.05,.13+.10*q.random()),(1.05,.13+.12*q.random())];c=np.zeros((T,T))
        for cx,cw in k:c=np.maximum(c,1-ss(cw*.78,cw+.012*np.sin(9),np.abs(u-cx)-.05))
        c*=ss(-.02,.03,v)*(.55+.45*(1-v*.4));cc=np.stack([.120+.120*fold,.140+.130*fold,.160+.140*fold],-1);room=room*(1-c[...,None]*.88)+cc*c[...,None]*.88
        top=(1-ss(.10,.14,v+.02*np.sin(u*40)))*.55;room=room*(1-top[...,None])+cc*.8*top[...,None]
    sky=ss(1.15,-.25,v+(u-.5)*.55)*.5+.10*gaussian_filter(R.standard_normal((T,T)),T*.03,mode='wrap')*T*.10;room=room+np.stack([.022*sky,.036*sky,.052*sky],-1).clip(0)
    diag=ss(.0,.02,((u*.8+v*.5)%.62)-.40)*(1-ss(.10,.12,((u*.8+v*.5)%.62)-.40));room+=diag[...,None]*np.array([.010,.014,.019])
    sh=np.zeros((T,T))
    for p in panes:r=rect(*p,.001);sh=np.maximum(sh,r*(.65*(1-ss(0,.022,Y-p[1]))+.45*(1-ss(0,.012,X-p[0]))))
    room=mul(room,1-sh*.6);a=a*(1-G[...,None])+room*G[...,None]
    if sill:
        s=rect(x0-.018,y1-.002,x1+.018,y1+.020);a=mul(a,1-.50*soft(s,.012,.004,.022)*(1-s));a=over(a,lin(np.array([.74,.735,.72])),s);a=mul(a,1+s*(.22*(1-ss(0,.006,Y-y1))-.42*ss(.012,.020,Y-y1)));d=np.zeros((T,T))
        for ex in(x0-.01,x1+.01):d+=np.exp(-((X-ex)/.016)**2)*(Y>y1+.018)*np.exp(-(Y-y1-.018)/.16)
        a=mul(a,1-.26*(d*(.8+.3*nz(3,40))).clip(0,1))
    return a
def lines(a,xs,ys,w=.004,k=.55,hi=.10):
    m=np.zeros((T,T))
    for x in xs:m=np.maximum(m,1-ss(w*.5,w,np.abs((X-x+.5)%1-.5)))
    for y in ys:m=np.maximum(m,1-ss(w*.5,w,np.abs((Y-y+.5)%1-.5)))
    h=np.roll(m,(round(w*1.3*T),)*2,(0,1));return mul(a,(1-k*m)*(1+hi*h*(1-m)))
P={}
P['plank']=ph('brown_planks_09_diff',(132,103,72),.9,1.15);P['plank']=lines(P['plank'],[],[i/14 for i in range(14)],.004,.72,.16)
P['plaster']=stain(ph('grey_plaster_03_diff',(205,197,183),.55,.75,flat=.12),.12)
P['metal']=ph('corrugated_iron_02_diff',(184,183,180),.25,1.0);r=ph('worn_corrugated_iron_diff',(150,120,98),1,1);k=ss(.75,1.7,nz(14,46)*.7+nz(3,18)*.4)[...,None];P['metal']=P['metal']*(1-k*.55)+r*k*.55;P['metal']=lines(P['metal'],[],[.5],.005,.45,.14)
# doors
w=ph('rough_pine_door_diff',(104,68,42),.85,.95)
def panel(a,x0,y0,x1,y1,d=.018):
    m=rect(x0,y0,x1,y1,.002);i=rect(x0+d,y0+d,x1-d,y1-d,.002);e=(m-i).clip(0,1);tl=((X-x0<d)&(X-x0<=(Y-y0))|(Y-y0<d)&(Y-y0<(X-x0)));return mul(a,(1-e*np.where(tl,.50,-.22))*(1-.35*soft(i,.006,.004,.006)*(1-ss(.0,.03,np.minimum(X-x0-d,Y-y0-d)))*i))
d=ph('coated_pine_diff',(112,72,45),.45,.85,rot=1);d=lines(d,[.02,.98],[.02,.98],.010,.55,.1)
for q in((.155,.10,.845,.455),(.155,.545,.845,.915)):d=panel(d,*q)
kn=np.hypot(X-.868,(Y-.51));hm=1-ss(.030,.034,kn);d=mul(d,1-.5*soft(hm,.010,.006,.010)*(1-hm));d=over(d,lin(np.array([.78,.70,.52])),hm);d=mul(d,1+hm*(.5*np.exp(-(np.hypot(X-.860,Y-.500)/.010)**2)-.4*ss(.012,.034,np.hypot(X-.860,Y-.500))));P['door']=d
two=[(0,0,.5,1),(.5,0,.5,1)];four=[(0,0,.5,.33),(.5,0,.5,.33),(0,.33,.5,.67),(.5,.33,.5,.67)]
v=np.ones((T,T,3))*lin(np.array([.845,.85,.83]));P['window']=window(v,.005,.005,.995,.995,four,.085,0,cur=0,seed=3,rev=.02)
g=[(.44,.52),(.60,.60),(.66,.74),(.60,.80),(.52,.70)];im=Image.new('L',(T,T));ImageDraw.Draw(im).polygon([((.10+x*.9)*T,y*T) for x,y in g],fill=255);hole=np.asarray(im.filter(ImageFilter.GaussianBlur(.8)))/255.;P['window']=over(P['window'],(.004,.007,.028),hole);cr=np.zeros((T,T))
for ang in(.3,1.1,2.0,2.9,3.9,4.8,5.6):
    dx,dy=np.cos(ang),np.sin(ang);x_,y_=X-.60,Y-.69;t=x_*dx+y_*dy;n_=np.abs(-x_*dy+y_*dx+.006*np.sin(t*60+ang*5));cr=np.maximum(cr,(1-ss(.0010,.0030,n_))*(t>.06)*(1-ss(.10,.26,t)))
P['window']=P['window']+(cr*(X>.55)*(Y>.42)*(Y<.93)*(X<.93))[...,None]*np.array([.11,.14,.17])
c=ph('caban_diff',(236,230,216),.35,.8,flat=.1);c=stain(c,.09)
for y in(.17,.485,.80):
    b=rect(-1,y-.016,2,y+.016,.002);c=mul(c,1-.35*soft(b,.010,0,.014)*(1-b));tw=.75+.25*np.sin((X*3+Y*2.2)*T/512*170);c=over(c,lin(np.array([.52,.43,.31])),b*.92);c=mul(c,1-b*(1-tw)*.8-b*.35*np.abs((Y-y)/.016)**2)
P['felt']=c
def cloth(n,f,k,rep=1):
    a=lin(tile(n));l=ph(f,(188,188,188),0,k,rep=rep);return a*(l/l.mean())
P['gerdoor']=cloth('gerdoor','coated_pine_diff',1.3)*.96;P['carpet']=cloth('carpet','caban_diff',1.7,2)*.95
P['concrete']=ph('brushed_concrete_diff',(165,159,149),.6,.62)
P['brick']=ph('factory_brick_diff',(143,88,68),.95,1.05);P['bbrick']=ph('yellow_brick_diff',(164,129,72),1.,1.05)
red=ph('red_brick_diff',(150,92,72),.9,1.05);yel=ph('yellow_brick_diff',(178,140,84),1.05,1.05)
P['facade']=window(stain(ph('white_plaster_02_diff',(216,209,195),.35,.8,flat=.12),.09),.227,.172,.773,.758,[(0,0,.52,.36),(.52,0,.48,.36),(0,.36,.52,.64),(.52,.36,.48,.64)],.036,seed=4)
P['bark']=ph('bark_willow_diff',(89,69,54),.8,1.05)
P['floor']=ph('wood_floor_diff',(113,86,63),.8,1.2,rep=2);P['parq']=ph('wood_floor_diff',(183,136,84),.95,.95,off=90,rep=2)
P['glass']=np.stack([.026+.17*(1-Y)**3,.040+.22*(1-Y)**3,.068+.26*(1-Y)**3],-1)
# books
a=lin(np.array([.31,.22,.15]))*np.ones((T,T,3))*(ph('coated_pine_diff',(188,188,188),0,1.6)/.5)
pal=["#6b2f2a","#2f3f5e","#355041","#8a6a3a","#7c7466","#3b2e3e","#9a4a32","#2d5560","#c2b089","#4a4a4e","#7a2f3e","#5b6b3c"]
for s in range(4):
    y0=.03+s*.243;y1=y0+.196;m=rect(.03,y0,.97,y1);a=over(a,(.010,.007,.005),m);x=.036
    while x<.945:
        wd=.018+.030*R.random();ht=(.60+.36*R.random())*(y1-y0);x2=min(x+wd,.965)
        if R.random()<.10:x=x2;continue
        c=lin(hx(pal[R.integers(12)]))*(.7+.7*R.random());b=rect(x,y1-ht,x2,y1,.0008);sh=1-.55*np.abs((X-(x+x2)/2)/((x2-x)/2)).clip(0,1)**3;a=a*(1-b[...,None])+c*(sh*b)[...,None]
        for t in(.16,.24,.80):
            if R.random()<.7:l_=rect(x+.003,y1-ht*(1-t),x2-.003,y1-ht*(1-t)+.004+.012*(R.random()<.4),.0006);a=over(a,lin(np.array([.72,.62,.38])) if R.random()<.6 else c*2.2,l_*.8)
        x=x2+.0008
    a=mul(a,1-m*.70*(1-ss(0,.05,Y-y0)))
P['shelf']=a;P['white']=np.ones((T,T,3))
P['gfac']=window(stain(ph('white_stucco_diff',(99,99,99),0,.9,flat=.12)*np.array([1.,1.02,1.0]),.10),.273,.242,.727,.719,[(0,0,.62,1),(.62,0,.38,.34),(.62,.34,.38,.66)],.034,seed=9)
P['granite']=lines(ph('terrazzo_tiles_diff',(200,193,182),.2,.62),[0,.5],[0,.5],.004,.45,.12);P['redgr']=lines(ph('terrazzo_tiles_diff',(119,61,52),.5,.8,off=77),[0,.25,.5,.75],[.25,.75],.004,.6,.12)
P['flag']=ph('stone_pathway_diff',(147,136,117),.7,1.1);P['slab']=ph('concrete_pavement_02_diff',(136,133,129),.30,1.1)
s=ph('white_stucco_diff',(178,167,163),.4,.85,flat=.12,off=60);pil=1-rect(.080,-1,.920,2,.001);s=mul(s,1-.45*soft(pil,.010,.006,0)*(1-pil));s=over(s,lin(np.array([.315,.245,.235])),pil);s=mul(s,1+.10*nz(1.2,1.2)*.6*(.5+pil));P['sfac']=window(stain(s,.08),.257,.235,.743,.735,[(0,0,.62,1),(.62,0,.38,.32),(.62,.32,.38,.68)],.034,seed=12)
s=stain(ph('painted_plaster_wall_diff',(238,226,180),.35,.8,flat=.12),.08);b=rect(-1,.234,2,.711,.001);s=mul(s,1-.40*soft(b,.008,0,.010)*(1-b));s=s*(1-b[...,None])+yel*b[...,None];s=mul(s,1-.35*b*(1-ss(0,.012,Y-.234)));t=1-ss(.050,.052,Y);s=s*(1-t[...,None])+(lin(np.array([.52,.52,.50]))*np.ones(3)*(1-.4*ss(.03,.05,Y))[...,None])*t[...,None];P['s2f']=window(s,.250,.219,.750,.734,[(0,0,.34,1),(.34,0,.32,.36),(.34,.36,.32,.64),(.66,0,.34,1)],.034,seed=21)
P['s2f'][...,2]=np.where((Y<.05),P['s2f'][...,2]*1.0,P['s2f'][...,2])
s=mul(red,1-.10*ss(.8,1,Y));t=1-ss(.046,.048,Y);y_=(1-ss(.069,.071,Y))*(1-t);s=mul(s,1-.45*(1-ss(.07,.10,Y)));s=over(s,lin(np.array([.27,.36,.24])),t);s=over(s,lin(np.array([.80,.63,.24])),y_);P['twin']=window(s,.273,.226,.727,.742,four,.038,seed=30)
P['wall']=ph('white_plaster_02_diff',(238,235,228),.2,.35,flat=.1);P['cloth']=lin(tile('cloth'));P['leaf']=np.zeros((T,T,3))
m=lin(tile('marble'))[...,:3];m=mul(np.ones((T,T,3))*lin(np.array([.885,.885,.875])),1+.022*nz(14,14)+.010*nz(1,1));vein=np.zeros((T,T))
for i in range(7):
    a0=R.random()*.8+.3;c0=R.random();n_=np.abs(((X*np.cos(a0)+Y*np.sin(a0)+.03*nz(18,18))-c0+.5)%1-.5);vein=np.maximum(vein,(1-ss(.0,.010+.02*R.random(),n_))*(.2+.5*R.random())*ss(-.4,.8,nz(30,30)))
P['marble']=lines(mul(m,1-.10*gaussian_filter(vein,T*.004)),[0],[0,.5],.004,.62,.04)
P['steps']=ph('terrazzo_tiles_diff',(153,139,126),.7,1.1,off=33)
P['lam']=ph('laminate_floor_02_diff',(158,150,139),.35,1.3);b=np.floor(Y*14);tone=np.array([.86,1.05,.95,1.12,.90,1.02,1.10,.88,1.,1.08,.93,1.04,.90,1.06])[b.astype(int)%14];P['lam']=lines(mul(P['lam'],tone),[],[i/14 for i in range(14)],.002,.35,.05)
P['pvc']=lines(mul(np.ones((T,T,3))*lin(np.array([.905,.872,.815])),1+.010*nz(6,60)),[0,.25,.5,.75],[],.005,.45,.10)
q=(Y*9)%1;rb=np.sqrt(np.clip(1-((q-.46)/.54)**2,0,1));P['log']=mul(ph('weathered_plank_siding_diff',(150,113,79),.8,.9,flat=.05)*.5+ph('brown_planks_09_diff',(150,113,79),.8,1.)*.5,.18+1.02*rb*(1.08-.35*q));P['log']/=P['log'].mean((0,1))/lin(np.array([139,106,75])/255)
q=(Y*11)%1;P['side']=mul(ph('white_planks_clean_diff',(236,235,231),.1,.9,rot=1),(1-.62*(1-ss(0,.07,q)))*(1-.20*ss(.82,1,q))*(1+.03*nz(40,2)))
wd=lin(tile('wood'));P['wood']=wd*(ph('raw_plank_wall_diff',(188,188,188),0,1.4)/.5)*(1+.10*nz(1,1))[...,None]
S2=np.zeros((6*T,6*T,3))
for i,n in enumerate(N):
    a=np.clip(P[n],0,1)
    if n not in('window','facade','gfac','sfac','s2f','twin','glass','carpet','gerdoor','shelf','white','cloth'):a[...,2]=np.minimum(a[...,2],a[...,0])
    elif n in('facade','gfac','sfac','s2f','twin'):
        # only the glass stays blue
        g=a[...,2]-a[...,0]>.016;a[...,2]=np.where(g,a[...,2],np.minimum(a[...,2],a[...,0]+.004))
    S2[i//6*T:i//6*T+T,i%6*T:i%6*T+T]=a;print(n,(srgb(a.mean((0,1)))*255).round().astype(int),end=' ')
im=Image.fromarray((np.clip(srgb(S2),0,1)*255+.5).astype(np.uint8));im.save(OUT,quality=76,method=6);print();print(OUT,im.size,os.path.getsize(OUT)//1024,'KB')
