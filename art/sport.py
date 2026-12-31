"""Packs everything of the arena into assets/sport.bin: athlete meshes, heads, clips, pictures.
   python3 art/sport.py [quick]      needs the recordings in $MOCAP and /tmp/heads.json (heads taken from the game's own figures)"""
import sys,os,json,zlib,io,struct,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
import athlete as A,clips as K
from PIL import Image
OUT=os.path.join(H,'..','assets','sport.bin');blobs=[];size=0;head={}
def put(b):
    global size
    o=size;blobs.append(b);p=(-len(b))%8;blobs.append(b'\0'*p);size+=len(b)+p;return [o,len(b)]
LO=np.array([-1.,-.1,-.5]);SZ=np.array([2.,2.2,1.])
def geo(V,G,ao,W,mat,rg,t,e,F):
    n=len(V);bi,bw=A.pack4(W);d=np.zeros(n,dtype=[('p','<u2',4),('n','i1',4),('i','u1',4),('w','u1',4),('m','u1',4)])
    d['p'][:,:3]=np.clip((V-LO)/SZ*65535+.5,0,65535);d['n'][:,:3]=np.round(G*127);d['n'][:,3]=np.round(np.clip(ao,0,1)*127);d['i']=bi;d['w']=bw;d['m']=np.stack([mat*30,rg*50,np.clip(t,0,1)*255,np.clip(e,0,1)*255],1).round()
    # triangles in an order that the vertex cache likes: along the body
    return dict(v=put(d.tobytes()),i=put(F.astype('<u2').tobytes()),n=int(n),k=int(len(F)*3))
def meshes():
    cache='/tmp/athlete.npz.json';L=[]
    for q in(.66,.33,.13):
        o=A.body(q);L.append(geo(o['V'],o['G'],o['ao'],o['W'],o['mat'],o['rg'],o['t'],o['e'],o['F']));print('lod',q,L[-1]['n'],L[-1]['k']//3)
    head['lod']=L
HS=[('me',0),('sum',2),('gan',4),('sar',3)]
def edge(t):
    """the head is closed at the back and along the parting: no skin-coloured pixels at the borders of the picture"""
    t[:448,500:512]=t[:448,499:487:-1].copy();t[:165,0:9]=t[:165,17:8:-1].copy();return t
def heads():
    d=json.load(open('/tmp/heads.json'));sheet=Image.open(os.path.join(H,'..','src','people.webp')).convert('RGB');tex=Image.new('RGB',(1024,1024));out=[]
    for k,(nm,i) in enumerate(HS):
        cx,cy=(i%2)*1024,(i//2)*512;tex.paste(Image.fromarray(edge(np.array(sheet.crop((cx,cy,cx+512,cy+512))))),((k%2)*512,(k//2)*512));L=[]
        for l in range(3):
            q=d['L'][i*3+l];p=np.array(q['p']).reshape(-1,3);g=np.array(q['nn'],float).reshape(-1,4)[:,:3];u=np.array(q['u']).reshape(-1,2)/65535;F=np.array(q['i']).reshape(-1,3);b=np.array(q['b']).reshape(-1,4);w=np.array(q['w']).reshape(-1,4);mn=b[np.arange(len(p)),w[:,:3].argmax(1)]
            ok=((mn==2)|(p[:,1]>1.45))&(u[:,0]*2048-cx<519)&(p[:,1]>1.462);F=F[ok[F].all(1)];s,inv=np.unique(F,return_inverse=True);F=inv.reshape(-1,3);p,g,u=p[s],A.N(g[s]),u[s];g=K.nrm(g)
            S=.930;V=(p-[0,1.495,0])*[S*.985,S,S*.97]+A.BP['head']+[0,-.004,-.006];n=len(V)
            # what is left of the old figure's shoulders goes into the neck of the athlete
            m=(mn[s]!=2)&(V[:,1]<1.76);d1,G1=A.sdg(A.neck,V);V=V-G1*(np.maximum(d1-.002,0)*m*(1-A.ss(1.735,1.76,V[:,1])))[:,None];W=np.zeros((n,len(A.ALL)));c=A.ss(1.705,1.750,V[:,1]);W[:,A.JX['head']]=c;W[:,A.JX['neck']]=1-c
            uu=(u*[2048,2560]-[cx,cy])/512;U=(np.clip(uu,.006,.994)+[k%2,k//2])/2
            bi,bw=A.pack4(W);a=np.zeros(n,dtype=[('p','<u2',4),('n','i1',4),('i','u1',4),('w','u1',4),('u','<u2',2)]);a['p'][:,:3]=np.clip((V-LO)/SZ*65535+.5,0,65535);a['n'][:,:3]=np.round(g*127);a['n'][:,3]=127;a['i']=bi;a['w']=bw;a['u']=np.round(U*65535)
            L.append(dict(v=put(a.tobytes()),i=put(F.astype('<u2').tobytes()),n=n,k=int(F.size)))
        out.append(L)
        # the skin colour of the cheek and the neck, for the rest of the body
        t=np.asarray(sheet.crop((cx,cy,cx+512,cy+512)),float);sk=t[330:440,150:215].reshape(-1,3);head.setdefault('skin',[]).append([int(v) for v in np.median(sk,0)])
    head['heads']=out;b=io.BytesIO();tex.save(b,'WEBP',quality=88,method=6);head['headtex']=put(b.getvalue());print('head picture',len(b.getvalue()))
def clip(name,c):
    n=c.n;q=K.m2q(np.stack([(c.M[:,A.SK[j][1]].transpose(0,2,1)@c.M[:,j]) if A.SK[j][1]>=0 else c.M[:,0] for j in range(K.NB)],1))
    # smallest three, 32 bits
    k=np.abs(q).argmax(-1);s=np.sign(np.take_along_axis(q,k[...,None],-1));q=q*np.where(s==0,1,s);r=np.zeros(q.shape[:2]+(3,))
    for a in range(4):
        m=k==a;r[m]=q[m][:,[b for b in range(4) if b!=a]]
    v=np.clip(np.round((r/.70711*.5+.5)*1023),0,1023).astype(np.uint32);w=(k.astype(np.uint32)<<30)|(v[...,0]<<20)|(v[...,1]<<10)|v[...,2];d=np.zeros_like(w);d=w
    P=np.round(c.P*8000).clip(-32767,32767).astype('<i2');m=dict(c.meta);m.update(n=n,q=put(d.T.astype('<u4').tobytes()),p=put(P.T.tobytes()))
    if c.C is not None:m['c']=put((c.C*[4000,4000,8000]).round().clip(-32767,32767).astype('<i2').T.tobytes())
    head.setdefault('clips',{})[name]=m
def save():
    head['joints']=[[n,p,[round(float(v),5) for v in K.OFF[i]]] for i,(n,p,_) in enumerate(A.SK)];head['bones']=A.ALL;head['fps']=K.FPS;head['arm']=float(A.A0)
    head['bind']=[[round(float(v),5) for v in (A.BP.get({'delt':'uarm','twist':'farm'}.get(b[:-1],'')+b[-1]) if b[:-1] in('delt','twist') else A.BP[b] if b in A.BP else A.BP['hand'+b[-1]]+A.BR['hand'+b[-1]]@(np.array(dict(finA=(A.FJ['A'],0,0),finB=(A.FJ['B'],0,0),thumb=A.FJ['T'])[b[:-1]])*[1 if b[-1]=='L' else -1,1,1]))] for b in A.ALL]
    head['lo']=LO.tolist();head['sz']=SZ.tolist();j=json.dumps(head,separators=(',',':')).encode();j+=b' '*((-len(j)-4)%8);raw=struct.pack('<I',len(j))+j+b''.join(blobs);z=zlib.compress(raw,9)[2:-4];os.makedirs(os.path.dirname(OUT),exist_ok=True);open(OUT,'wb').write(z);print('sport.bin',len(raw),'->',len(z),'clips',len(head.get('clips',{})),sum(c['n'] for c in head.get('clips',{}).values()),'frames')
if __name__=='__main__':
    import moves
    meshes();heads()
    for n,c in moves.make():clip(n,c)
    head['tex']={k:put(open(os.path.join(H,'pics',k+'.webp'),'rb').read()) for k in('crowd','floor')}
    save()
