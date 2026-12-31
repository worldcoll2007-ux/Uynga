"""Rebuilds the athlete meshes and the heads (when /tmp/heads.json is there) inside assets/sport.bin; recordings and pictures stay as they are.
   python3 art/mesh_only.py [in.bin] [out.bin]"""
import sys,os,json,zlib,struct
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
I=sys.argv[1] if len(sys.argv)>1 else os.path.join(H,'..','assets','sport.bin');O=sys.argv[2] if len(sys.argv)>2 else I
raw=zlib.decompress(open(I,'rb').read(),-15);n=struct.unpack('<I',raw[:4])[0];head=json.loads(raw[4:4+n]);data=raw[4+n:]
import sport as S
def move(v):
    """every [offset,length] that points into the data is copied over, in its old order"""
    if isinstance(v,dict):
        for k,x in v.items():
            if k in('v','i','q','p','c','headtex','crowd','floor') and isinstance(x,list) and len(x)==2 and all(isinstance(a,int) for a in x):refs.append((v,k,x))
            else:move(x)
    elif isinstance(v,list):
        for x in v:move(x)
hd=os.path.exists('/tmp/heads.json')
for k in['lod']+['heads','headtex','skin']*hd:head.pop(k,0)
refs=[];move(head);S.meshes();hd and S.heads()
done={}
for d,k,(o,l) in sorted(refs,key=lambda r:r[2][0]):
    if (o,l) not in done:done[(o,l)]=S.put(data[o:o+l])
    d[k]=done[(o,l)]
new=dict(S.head);new.update(head)
j=json.dumps(new,separators=(',',':')).encode();j+=b' '*((-len(j)-4)%8);raw2=struct.pack('<I',len(j))+j+b''.join(S.blobs);z=zlib.compress(raw2,9)[2:-4];open(O,'wb').write(z)
print('refs',len(refs),'raw',len(raw),'->',len(raw2),'file',os.path.getsize(O))
