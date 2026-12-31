"""Builds the athlete of the arena: a body sculpted as a distance field (muscles, jersey, shorts, shoes, hands),
turned into meshes, with skin weights, for the skeleton in SK. Output: a dict of arrays used by art/sport.py."""
import numpy as np, json
from skimage import measure
import fast_simplification as fs
N=np.array
# ---------- skeleton: name, parent, T-pose position (metres, facing +Z, left = +X) ----------
A0=np.radians(45)
SK=[('hips',-1,(0,1.085,0)),('spine',0,(0,1.165,-.012)),('chest',1,(0,1.320,-.018)),('neck',2,(0,1.630,-.026)),('head',3,(0,1.742,-.004))]
def _add(n,p,x):SK.append((n,p,x));return len(SK)-1
for s,S in((1,'L'),(-1,'R')):
    c=_add('clav'+S,2,(s*.022,1.572,.006));u=_add('uarm'+S,c,(s*.198,1.582,-.020));f=_add('farm'+S,u,(s*(.198+.305),1.582,-.020));_add('hand'+S,f,(s*(.198+.305+.262),1.582,-.020))
for s,S in((1,'L'),(-1,'R')):
    t=_add('thigh'+S,0,(s*.096,1.005,0));k=_add('shin'+S,t,(s*.096,.545,.004));a=_add('foot'+S,k,(s*.096,.088,-.012));_add('toe'+S,a,(s*.096,.030,.128))
IX={n:i for i,(n,_,_) in enumerate(SK)}
NB=len(SK) # 21 recorded joints; then helpers: deltoid swing, forearm twist, fingers, thumb
HELP=[]
for S in'LR':HELP+=[('delt'+S,IX['clav'+S]),('twist'+S,IX['farm'+S]),('finA'+S,IX['hand'+S]),('finB'+S,NB+len(HELP)+2),('thumb'+S,IX['hand'+S])]
ALL=[n for n,_,_ in SK]+[h[0] for h in HELP];JX={n:i for i,n in enumerate(ALL)}
def rotz(a):c,s=np.cos(a),np.sin(a);return N([[c,-s,0],[s,c,0],[0,0,1]])
# bind pose: arms lowered by 45 degrees
def bind():
    P={n:N(x,float) for n,_,x in SK};R={n:np.eye(3) for n in P}
    for s,S in((1,'L'),(-1,'R')):
        o=P['uarm'+S].copy();M=rotz(-s*A0)
        for n in('uarm','farm','hand'):P[n+S]=o+M@(P[n+S]-o);R[n+S]=M
    return P,R
BP,BR=bind()
# ---------- distance helpers ----------
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def cone(p,a,b,r1,r2):
    a,b=N(a,float),N(b,float);ba=b-a;l=ba@ba;t=np.clip(((p-a)@ba)/l,0,1);return np.linalg.norm(p-a-t[...,None]*ba,axis=-1)-(r1+(r2-r1)*t)
def ell(p,c,r,M=None):
    q=p-N(c,float)
    if M is not None:q=q@M
    r=N(r,float);k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/(r*r),axis=-1)+1e-9;return k0*(k0-1)/k1
def grid(lo,hi,h):
    ax=[np.arange(lo[i],hi[i]+h,h) for i in range(3)];return np.stack(np.meshgrid(*ax,indexing='ij'),-1),ax
def surf(f,lo,hi,h,n,agg=5):
    g,ax=grid(lo,hi,h);v=np.stack([f(g[i]) for i in range(g.shape[0])]);V,F,_,_=measure.marching_cubes(v,0,spacing=(h,h,h));V+=N(lo);F=F[:,::-1] if False else F
    if n and len(F)>n:V,F=fs.simplify(V.astype(np.float32),F.astype(np.int32),target_count=n,agg=agg)
    V=np.asarray(V,float);F=np.asarray(F,int)
    for _ in range(3):d,G=sdg(f,V);V-=G*d[:,None]*.9
    G=sdg(f,V)[1]
    # outward winding
    a=np.einsum('ij,ij->i',np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),G[F].mean(1));
    if (a<0).mean()>.5:F=F[:,::-1]
    return V,F,G
def sdg(f,V,e=.0015):
    d=f(V);G=np.stack([f(V+e*N(u))-f(V-e*N(u)) for u in((1,0,0),(0,1,0),(0,0,1))],-1)/(2*e);l=np.linalg.norm(G,axis=1,keepdims=True);return d/np.maximum(l[:,0],.3),G/np.maximum(l,1e-6)
def clip(V,F,G,g,extra=None):
    """keeps the part where g(v)>0 and cuts the triangles exactly on the line"""
    s=g(V);E={};V=list(V);G=list(G);out=[];S=list(s)
    def cut(a,b):
        k=(min(a,b),max(a,b))
        if k in E:return E[k]
        t=S[a]/(S[a]-S[b]);V.append(V[a]+(V[b]-V[a])*t);n=G[a]+(G[b]-G[a])*t;G.append(n/np.linalg.norm(n));S.append(0.);E[k]=len(V)-1;return E[k]
    for t in F:
        k=[S[i]>0 for i in t];c=sum(k)
        if c==3:out.append(tuple(t))
        elif c==0:continue
        else:
            i=k.index(c==1);a,b,d=t[i],t[(i+1)%3],t[(i+2)%3]
            if c==1:out.append((a,cut(a,b),cut(a,d)))
            else:p,q=cut(a,b),cut(a,d);out+=[(p,b,d),(p,d,q)]
    V,F,G=N(V),N(out),N(G);u,inv=np.unique(F,return_inverse=True);return V[u],inv.reshape(-1,3),G[u]
def mir(p):return p*N([-1,1,1])
# ---------- the body ----------
def arm(p,cloth=0):
    """left arm in its own frame: x along the bone from the shoulder, y up in the T pose, z forward"""
    q=(p-BP['uarmL'])@BR['uarmL'];U,W=.305,.262
    d=cone(q,(.02,0,0),(U,0,.002),.049,.0385)
    d=smin(d,ell(q,(.018,.006,.0),(.092,.063,.068)),.03)                 # deltoid
    d=smin(d,ell(q,(.075,.012,.004),(.075,.042,.050)),.03)
    d=smin(d,ell(q,(.178,.004,.020),(.096,.037,.038)),.028)              # biceps
    d=smin(d,ell(q,(.150,-.004,-.022),(.104,.037,.038)),.028)            # triceps, long head
    d=smin(d,ell(q,(.205,-.012,-.020),(.066,.026,.028)),.018)
    d=smin(d,cone(q,(U,0,0),(U+W-.01,0,0),.0365,.0270),.026)              # forearm
    d=smin(d,ell(q,(U+.076,.010,.010),(.092,.037,.036)),.024)
    d=smin(d,ell(q,(U+.086,-.009,-.006),(.096,.033,.035)),.024)
    d=smin(d,ell(q,(U-.004,-.002,-.028),(.018,.016,.012)),.014)          # elbow
    w=q-N([U+W,0,0]);d=smin(d,ell(w,(-.004,0,0),(.032,.0208,.0300)),.02)
    return d
def leg(p):
    """left leg"""
    h,k,a=BP['thighL'],BP['shinL'],BP['footL'];q=p-h
    d=cone(p,h+N([.004,-.01,-.004]),k+N([0,.02,0]),.083,.050)
    d=smin(d,ell(q,(.022,-.19,.026),(.058,.185,.054)),.03);d=smin(d,ell(q,(-.026,-.24,.024),(.044,.150,.046)),.03)  # quadriceps
    d=smin(d,ell(q,(-.034,-.345,.020),(.030,.070,.034)),.02);d=smin(d,ell(q,(.034,-.330,.024),(.028,.075,.032)),.02)
    d=smin(d,ell(q,(.0,-.22,-.030),(.058,.190,.052)),.03)                                                         # hamstrings
    r=p-k;d=smin(d,ell(r,(0,.004,.036),(.031,.038,.024)),.018);d=smin(d,cone(p,k,a+N([0,.03,0]),.045,.031),.03)
    d=smin(d,ell(r,(-.016,-.118,-.030),(.036,.108,.040)),.022);d=smin(d,ell(r,(.018,-.110,-.028),(.034,.100,.038)),.022)  # calf
    d=smin(d,ell(r,(.006,-.17,.020),(.026,.15,.022)),.02);return d
def torso(p):
    q=p.copy();q[...,0]=np.abs(q[...,0])
    d=ell(q,(0,1.425,-.004),(.158,.215,.112));d=smin(d,ell(q,(0,1.215,.0),(.136,.170,.098)),.05);d=smin(d,ell(q,(0,1.055,-.004),(.160,.125,.112)),.05)
    d=smin(d,ell(q,(.074,1.480,.066),(.086,.062,.046)),.03);d=smin(d,ell(q,(.118,1.43,-.040),(.058,.135,.062)),.04)  # chest, lats
    d=smin(d,ell(q,(.070,1.50,-.076),(.075,.090,.040)),.035);d=smin(d,cone(q,(.03,1.655,-.036),(.165,1.592,-.026),.046,.044),.035)
    d=smin(d,ell(q,(.072,1.000,-.066),(.080,.092,.074)),.035);return d
def neck(p):return smin(cone(p,(0,1.560,-.030),(0,1.690,-.012),.066,.055),cone(p,(0,1.69,-.012),(0,1.775,.004),.055,.056),.02)
def skin(p):
    q=p.copy();q[...,0]=np.abs(q[...,0]);d=smin(torso(p),neck(p),.035);d=smin(d,arm(q),.040);return smin(d,leg(q),.035)
def jersey(p):
    q=p.copy();q[...,0]=np.abs(q[...,0]);d=torso(p)-.012
    loose=ell(q,(0,1.235,.004),(.178,.205,.134));d=smin(d,loose,.06);d=smin(d,ell(q,(0,1.40,.0),(.186,.21,.132)),.05)
    d=smin(d,cone(q,(.045,1.642,-.040),(.150,1.600,-.026),.053,.054),.03);d=smin(d,ell(q,(0,1.590,-.066),(.075,.075,.040)),.04)
    # soft folds
    y=p[...,1];x=p[...,0];f=.0028*np.sin(y*46+x*9+1.3*np.sin(x*17))*np.clip((1.42-y)/.25,0,1)+.0022*np.sin(x*62+y*11+np.sin(y*21))*np.clip((1.36-y)/.2,0,1);k=ss(1.135,1.090,y);return d-f*(1-k)+.011*k
def armhole(p):
    q=p.copy();q[...,0]=np.abs(q[...,0]);return ell(q,(.236,1.540,-.008),(.121,.142,.112))
def neckhole(p):
    x,y,z=p[...,0],p[...,1],p[...,2];a=ell(p,(0,1.742,-.012),(.082,.105,.080));b=ell(p,(0,1.655,.085),(.070,.102,.090));return np.minimum(a,b)
CR=.872 # height of the crotch seam
def shorts(p,cut=.600):
    q=p.copy();q[...,0]=np.abs(q[...,0]);y=q[...,1]
    d=ell(q,(0,1.040,-.006),(.186,.130,.142));d=smin(d,ell(q,(.066,.985,-.070),(.104,.115,.096)),.05);t=np.clip((1.0-y)/.4,0,1);cx=.092+.022*t;cz=.004+.006*t
    rx=.098+.018*t;rz=.112+.012*t;e=np.sqrt(((q[...,0]-cx)/rx)**2+((q[...,2]-cz)/rz)**2);tube=np.maximum((e-1)*.105,y-1.01);d=smin(d,np.maximum(tube,(cut-.05)-y),.045)
    a=np.arctan2(q[...,2]-cz,q[...,0]-cx);f=(.0055*np.sin(a*5+1.0+y*5)+.0035*np.sin(a*9+y*14))*np.clip((.98-y)/.3,0,1)
    # two separate legs below the crotch: without the gap the cloth between the thighs stretches like a skirt
    d=d-f;k=ss(1.045,1.090,y);d=d*(1-k)+(jersey(p)-.0045)*k;xi=np.where(y<CR,.005+.013*np.clip((CR-y)/.26,0,1),.005-(y-CR)*1.6)-q[...,0];return -smin(-d,-xi,.012)
def foot(p):
    """left shoe: x sideways, z forward, ground at y=0"""
    q=p-N([BP['footL'][0],0,0]);x,y,z=q[...,0],q[...,1],q[...,2]
    def lerp(z,P):return np.interp(z,[a for a,_ in P],[b for _,b in P])
    w=lerp(z,[(-.09,.020),(-.08,.032),(-.05,.040),(0,.040),(.06,.042),(.12,.050),(.16,.050),(.19,.040),(.21,.024),(.216,.010)]);c=lerp(z,[(-.09,0),(.05,.002),(.13,.004),(.216,-.010)])
    h=lerp(z,[(-.09,.085),(-.07,.108),(-.03,.112),(.03,.104),(.08,.082),(.13,.062),(.18,.052),(.216,.034)])
    e=(np.abs((x-c)/w)**2.6+np.abs((y-.012)/np.maximum(h-.012,.01))**2.2*(y>.012))**(1/2.3);d=(e-1)*np.minimum(w,h)*.8
    ends=np.maximum(z-.214,-.088-z);d=np.maximum(d,ends)
    col=np.maximum(np.sqrt(((x)/.043)**2+((z+.018)/.052)**2)-1,0)*.045+np.minimum(np.sqrt((x/.043)**2+((z+.018)/.052)**2)-1,0)*.045;col=np.maximum(col,np.maximum(y-(.142+.10*(-z-.02)),.05-y));d=np.maximum(smin(d,col,.022),.010-y)
    # sole, a little wider, with a lip
    sw=w*1.07+.002;s=np.maximum((np.abs((x-c)/sw)**3-1)*sw*.4,np.maximum(y-(.024+.010*np.clip((-z)/.08,0,1)+.004*np.clip((z-.17)/.04,0,1)),np.maximum(z-.219,-.093-z)));s=np.maximum(s,.012*np.clip((z-.15)/.06,0,1)**2-y);return np.minimum(d,s-.001)
def sock(p):
    q=p-BP['footL'];y=p[...,1];return np.maximum(leg(p)-.0045-.0012*np.sin(y*420)*np.clip((.31-y)*30,0,1)*0,np.maximum(y-.300,.10-y))
def pad(p):
    r=p-BP['shinL'];y=r[...,1];d=leg(p)-.010-.004*np.cos(np.clip(y/.09,-1.5,1.5));d=smin(d,ell(r,(0,.0,.040),(.044,.060,.028)),.02);return np.maximum(d,np.abs(y+.004)-.088)
# ---------- the hand, wrist at the origin, fingers along +x, palm down (-y), thumb forward (+z) ----------
FJ=dict(A=.092,B=.128,T=(.030,-.004,.026))
def hand(p):
    d=ell(p,(.050,0,.0),(.058,.0145,.040));d=smin(d,cone(p,(-.030,0,0),(.03,0,0),.0150,.0205),.018)
    d=smin(d,ell(p,(.082,.001,.0),(.018,.0125,.040)),.012);d=smin(d,ell(p,(.040,-.010,.024),(.034,.014,.018)),.012);d=smin(d,ell(p,(.040,-.009,-.024),(.034,.011,.014)),.012)
    for z,sp,L,r in((.0310,.10,(.040,.026,.022),.0092),(.0105,.03,(.045,.030,.023),.0095),(-.0100,-.05,(.042,.028,.022),.0092),(-.0295,-.16,(.032,.021,.019),.0080)):
        a=N([.090-abs(z)*.18,.002,z]);u=N([np.cos(sp),-.05,np.sin(sp)]);l=sum(L);b=a+u*L[0];c=b+u*L[1]+N([0,-.004,0]);e=c+u*(L[2]-r)+N([0,-.006,0])
        for s,t,r1,r2 in((a,b,r*1.04,r*.98),(b,c,r*.98,r*.92),(c,e,r*.92,r*.80)):d=smin(d,cone(p,s,t,r1,r2),.004)
    a=N([.022,-.006,.026]);b=a+N([.030,-.004,.022]);c=b+N([.026,-.003,.014]);e=c+N([.018,-.002,.006])
    for s,t,r1,r2 in((a,b,.0135,.0118),(b,c,.0115,.0106),(c,e,.0104,.0085)):d=smin(d,cone(p,s,t,r1,r2),.006)
    return d
# ---------- putting it together: parts, weights, regions ----------
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def wtorso(V):
    """weights of the trunk: hips, spine, chest, collar bones, neck, head"""
    n=len(V);W=np.zeros((n,len(ALL)));y,x=V[:,1],np.abs(V[:,0]);s=np.where(V[:,0]>0,0,1)
    a=ss(1.06,1.22,y);b=ss(1.22,1.40,y);W[:,JX['hips']]=1-a;W[:,JX['spine']]=a*(1-b);W[:,JX['chest']]=a*b
    c=ss(.075,.165,x)*ss(1.42,1.56,y)*.85;W*=(1-c)[:,None]
    for i,S in enumerate('LR'):W[s==i,JX['clav'+S]]+=c[s==i]
    k=ss(1.600,1.690,y)*(1-ss(.055,.105,x));W*=(1-k)[:,None];h=ss(1.725,1.775,y);W[:,JX['neck']]+=k*(1-h);W[:,JX['head']]+=k*h;return W
def warm(V):
    """left arm: collar bone, swinging shoulder, upper arm, forearm, twist, hand"""
    q=(V-BP['uarmL'])@BR['uarmL'];x=q[:,0];U,L=.305,.262;W=np.zeros((len(V),len(ALL)))
    a=ss(-.075,.020,x)*(1-ss(.066,.098,-q[:,1]));b=ss(.03,.17,x);c=ss(U-.040,U+.040,x);d=ss(U+.01,U+L-.02,x);e=ss(U+L-.030,U+L+.004,x)
    T=wtorso(V);W+=T*(1-a)[:,None];W[:,JX['deltL']]+=a*(1-b);W[:,JX['uarmL']]+=a*b*(1-c);W[:,JX['farmL']]+=c*(1-d);W[:,JX['twistL']]+=c*d*(1-e);W[:,JX['handL']]+=c*e;return W
def wleg(V,sh=0):
    k,a=BP['shinL'],BP['footL'];y=V[:,1];W=np.zeros((len(V),len(ALL)));t=1-ss(.90,1.045,y-.10*np.clip(np.abs(V[:,0])-.10,0,.1));b=1-ss(k[1]-.050,k[1]+.050,y);c=1-ss(a[1]+.004,a[1]+.060,y)
    if sh:b=c=0*y;t=t*.94
    W[:,JX['hips']]=1-t;W[:,JX['thighL']]=t*(1-b);W[:,JX['shinL']]=b*(1-c);W[:,JX['footL']]=b*c;return W
def swap(W):
    o=[JX[n[:-1]+('R' if n[-1]=='L' else 'L')] if n[-1] in'LR' and n not in('hips',) else JX[n] for n in ALL];return W[:,o]
def part(V,F,G,W,mat,rg=0,t=None,edge=None):
    n=len(V);return dict(V=V,F=F,G=G,W=W,mat=np.full(n,mat),rg=np.full(n,rg),t=np.zeros(n) if t is None else np.clip(t,0,1),e=np.ones(n) if edge is None else np.clip(edge,0,1))
def flip(p,rg=None):
    q=dict(p);q['V']=p['V']*[-1,1,1];q['G']=p['G']*[-1,1,1];q['F']=p['F'][:,::-1];q['W']=swap(p['W']);
    if rg is not None:q['rg']=np.full(len(p['V']),rg)
    return q
def join(P):
    o=dict(F=[],**{k:[] for k in('V','G','W','mat','rg','t','e')});n=0
    for p in P:
        for k in('V','G','W','mat','rg','t','e'):o[k].append(p[k])
        o['F'].append(p['F']+n);n+=len(p['V'])
    return {k:np.concatenate(v) for k,v in o.items()}
MAT=dict(skin=0,jersey=1,shorts=2,shoe=3,sole=4,sock=5,pad=6)
def body(q=1.):
    """q: share of the full number of triangles"""
    P=[];n=lambda v:max(60,int(v*q));H=.010 if q>.5 else .014
    right=lambda p:p[:,0]
    # arms and shoulders: one piece from the neck to the wrist, without what the jersey hides
    V,F,G=surf(skin,(-.75,.03,-.20),(.75,1.785,.20),H,n(12500));up=V[F].mean(1)[:,1]>.98;x=V[F].mean(1)[:,0]
    def keep(m):f=F[m];u,i=np.unique(f,return_inverse=True);return V[u],i.reshape(-1,3),G[u]
    a=keep(up);vis=lambda p:np.maximum(np.maximum(-armhole(p),-neckhole(p))+.034,p[:,1]-1.70);a=clip(*a,lambda p:np.maximum(vis(p),np.abs(p[:,0])-.200))
    W=np.where((a[0][:,0]>0)[:,None],warm(a[0]),swap(warm(mir(a[0]))));s=np.abs(a[0][:,0]);qx=((np.stack([s,a[0][:,1],a[0][:,2]],1)-BP['uarmL'])@BR['uarmL'])[:,0]
    k=np.minimum(armhole(a[0]),neckhole(a[0]));a=(a[0]-a[2]*(.016*ss(-.004,.026,k))[:,None],a[1],a[2])
    p=part(*a,W,0);p['rg']=np.where(qx>.01,np.where(a[0][:,0]>0,1,2),0);p['t']=np.clip(qx/.567,0,1);P.append(p)
    l=clip(*keep(~up),lambda p:np.minimum(np.minimum(.700-p[:,1],p[:,1]-.115),p[:,0]));p=part(*l,wleg(l[0]),0,3,(.7-l[0][:,1])/.6);P+=[p,flip(p,4)]
    j=surf(jersey,(-.26,.95,-.20),(.26,1.73,.20),.008 if q>.5 else .012,n(5400));g=lambda p:np.minimum(np.minimum(armhole(p),neckhole(p)),p[:,1]-1.050);j=clip(*j,g)
    W=wtorso(j[0]);ed=np.minimum(armhole(j[0]),neckhole(j[0]));u=.45*(1-ss(0,.05,armhole(j[0])))*ss(1.50,1.60,j[0][:,1])
    for i,S in enumerate('LR'):m=(j[0][:,0]>0)==(i==0);W[m]*=(1-u[m])[:,None];W[m,JX['delt'+S]]+=u[m]
    P.append(part(*j,W,1,0,None,ed/.05))
    s=surf(shorts,(-.30,.52,-.22),(.30,1.20,.20),.009 if q>.5 else .013,n(5400));s=clip(*s,lambda p:np.minimum(p[:,1]-.600,1.105-p[:,1]))
    W=np.where((s[0][:,0]>0)[:,None],wleg(s[0],1),swap(wleg(mir(s[0]),1)));c=ss(.03,0,np.abs(s[0][:,0]))*.5*ss(CR-.030,CR+.012,s[0][:,1]);W=W*(1-c)[:,None]+swap(W)*c[:,None];P.append(part(*s,W,2,0,None,(s[0][:,1]-.6)/.05))
    f=surf(foot,(.0,-.006,-.12),(.2,.20,.25),.0045 if q>.5 else .007,n(1900));f=clip(*f,lambda p:.172-p[:,1]);W=np.zeros((len(f[0]),len(ALL)));t=ss(.105,.150,f[0][:,2]);k=ss(.115,.165,f[0][:,1]);W[:,JX['toeL']]=t;W[:,JX['footL']]=(1-t)*(1-k);W[:,JX['shinL']]=(1-t)*k
    p=part(*f,W,3,3,(f[0][:,2]+.1)/.32);p['mat']=np.where(f[0][:,1]<.030,4,3);P+=[p,flip(p,4)]
    c=surf(sock,(.02,.09,-.1),(.18,.32,.1),.006 if q>.5 else .009,n(620));c=clip(*c,lambda p:np.minimum(.297-p[:,1],p[:,1]-.125));p=part(*c,wleg(c[0]),5,3,(c[0][:,1]-.1)/.2);P+=[p,flip(p,4)]
    if q>.3:
        c=surf(pad,(.0,.42,-.1),(.2,.67,.12),.007 if q>.5 else .010,n(700));c=clip(*c,lambda p:.080-np.abs(p[:,1]-BP['shinL'][1]+.004));p=part(*c,wleg(c[0]),6,3,(c[0][:,1]-.45)/.2);P+=[p,flip(p,4)]
    h=surf(hand,(-.04,-.04,-.07),(.22,.045,.09),.0032 if q>.5 else .005,n(1500));h=clip(*h,lambda p:p[:,0]+.024);v=h[0];W=np.zeros((len(v),len(ALL)))
    th=ss(.0,.022,(v-N(FJ['T']))@N([.72,-.12,.68]))*ss(.028,.040,v[:,2])*(1-ss(.088,.100,v[:,0])*(1-ss(.046,.056,v[:,2])));a=ss(FJ['A']-.012,FJ['A']+.012,v[:,0])*(1-th);b=ss(FJ['B']-.009,FJ['B']+.009,v[:,0])*(1-th)
    tw=1-ss(-.030,.012,v[:,0]);W[:,JX['thumbL']]=th;W[:,JX['finBL']]=a*b;W[:,JX['finAL']]=a*(1-b);W[:,JX['handL']]=(1-th-a)*(1-tw);W[:,JX['twistL']]=(1-th-a)*tw
    B=BR['handL'];p=part(v@B.T+BP['handL'],h[1],h[2]@B.T,W,0,1,.97+0*v[:,0]);p['e']=np.clip(v[:,0]/.2,0,1);P+=[p,flip(p,2)]
    o=join(P)
    # shade between body parts: how open the space is around every point
    def solid(p):
        d=np.minimum(skin(p),np.minimum(np.maximum(jersey(p),1.04-p[:,1]),np.maximum(shorts(p),.60-p[:,1])));return d
    ao=np.zeros(len(o['V']))
    for h in(.02,.05,.10):ao+=np.clip(solid(o['V']+o['G']*h)/h,0,1)/3
    o['ao']=np.where(o['t']>=.965,1,np.clip(.25+.75*ao,0,1));o['ao'][(o['mat']==2)&(o['V'][:,1]<.66)]=np.maximum(o['ao'][(o['mat']==2)&(o['V'][:,1]<.66)],.8)
    m=(o['mat']==2)&(np.abs(o['V'][:,0])<.03)&(o['V'][:,1]<CR+.01);o['ao'][m]=np.maximum(o['ao'][m],.62)
    # neighbours share their shade, so that single triangles do not show
    E=np.concatenate([o['F'][:,[0,1]],o['F'][:,[1,2]],o['F'][:,[2,0]]]);n=len(o['V']);c=np.maximum(np.bincount(E.ravel(),minlength=n),1)
    for _ in range(6):a=o['ao'];o['ao']=.4*a+.6*(np.bincount(E[:,0],a[E[:,1]],n)+np.bincount(E[:,1],a[E[:,0]],n))/c
    return o
def pack4(W):
    i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);w/=w.sum(1,keepdims=True);b=np.floor(w*255+.5).astype(int);b[:,0]+=255-b.sum(1);return i.astype(np.uint8),b.astype(np.uint8)
