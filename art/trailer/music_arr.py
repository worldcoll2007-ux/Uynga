# the score of the film.  python3 arr.py <out.wav> [marks folder]
exec(open('/home/claude/music/song.py').read())
import os,glob
OUT=sys.argv[1];MK=sys.argv[2] if len(sys.argv)>2 else ''
ORD=[('aer',105),('hor',75),('wake',60),('night',90),('drift',90),('race',90),('cbg',120),('bal',210),('vol',210),('cop',120),('zom',90),('bat',120),('fri',60),('self',60),('dev',120),('logo',180)];AT={};q=0
for n,l in ORD:AT[n]=q/30;q+=l
def mark(sc,k,d):
    p=f'{MK}/{sc}.json'
    if MK and os.path.exists(p):
        for e in json.load(open(p)):
            if e[2]==k:return AT[sc]+e[1]
    return AT[sc]+d
SLAM=mark('bal','dunk',5.53);SPK=mark('vol','spike',5.8);FLR=mark('vol','floor',6.5);GOAL=mark('cbg','goal',1.7)
S=.125 # a sixteenth
# ================= morning: 0 – 6 =================
add('amb',np.stack([fl(noise(8.2),'band',[180,900])*(.5+.5*np.interp(T(8.2)%4,[0,1.6,4],[.3,1,.3])) for _ in(0,1)],1)*env(int(8.2*SR),1.2,1.)[:,None],0,.10)
for m,g in((38,.42),(45,.30),(50,.22)):play('str','cl',m,.1,5.7,g,R.uniform(-.4,.4),.9)
for m,g in((69,.10),(74,.09),(77,.07)):play('str','vt',m,2.0,4.6,g,R.uniform(-.5,.5),.6)
add('khm',khoomei(87.31,[(0,8),(.55,9),(.95,10),(1.55,12),(2.45,10),(2.8,9),(3.25,8),(4.0,9),(4.4,10),(4.8,12)],5.6,.20),.35)
t0,x=khuur([(1.0,62,.85),(1.9,65,.32),(2.25,67,.32),(2.6,69,1.35,3),(4.0,72,.36),(4.38,69,.32),(4.72,67,.34),(5.08,65,.3),(5.4,62,.75)],.62);add('lead',x,t0)
for t,g in((.5,.55),(2.0,.6),(2.25,.35),(3.5,.75),(3.75,.4),(5.0,.7),(5.25,.45),(5.5,.6),(5.75,.75)):dr('fl',t,g*.9,-.15);dr('bd',t,g*.5)
add('dr',D['sc'][1],1.6,.18)
# ================= the car wakes: 6 – 8 =================
t=T(1.95);rp=np.interp(t,[0,.10,.22,.45,.75,.95,1.12,1.35,1.5,1.72,1.95],[300,420,1500,950,900,2600,5200,3100,4200,6900,7400]);add('sfx',engine(rp,.62)*np.interp(t,[0,.03,1.80,1.86,1.95],[0,1,1,0,0]),AT['wake']+.62)
x=np.zeros(int(.6*SR));tt=T(.6);x=np.tanh(np.sin(sweep(95+18*np.sign(np.sin(2*np.pi*11*tt))))*3)*env(len(tt),.01,.05);add('sfx',fl(x,'band',[80,2500])*.20,AT['wake']+.10)
add('sfx',riser(1.86,.50),6.0);add('dr',D['sc'][0],7.86-len(D['sc'][0])/SR*.72,.55)
for m,g in((62,.22),(69,.2),(74,.18)):add('str',note('vt',m,1.8,.05)*np.interp(np.arange(len(note('vt',m,1.8,.05)))/SR,[0,1.8],[.2,1.])[:,None],6.05,g)
for i in range(15):dr('sx',6.0+i*S,.10+.30*(i/15)**2)
for i in range(8):dr('sx',7.375+i*S/2-.0,.30+.04*i)
for i,t in enumerate((6.0,6.5,7.0,7.25,7.5,7.625)):dr('t1',t,.4+.06*i);dr('bd',t,.4+.06*i)
# ================= the drive: 8 – 21 =================
hit(8.0,1.0,.55,[('tk',38),('tk',45),('uk',38),('hk',50),('ts',38)])
roots={8:38,10:41,12:34,14:36,16:38,18:41,20:36}
def bar(t,root,n=16,lv=1.,hats=1,fill=0,gal=1):
    K=[0,3,6,8,11,14];
    for i in K:
        if i<n:add('dr',kick(),t+i*S,.62*lv);dr('bm',t+i*S,.30*lv)
    for i in(4,12):
        if i<n:dr('sn',t+i*S,.62*lv);dr('cp',t+i*S,.38*lv,R.uniform(-.2,.2));dr('t2',t+i*S,.28*lv)
    if gal:
        for i in range(n):
            if i%4!=1:dr('fm' if i%4 else 'fs',t+i*S,(.52 if i%4==0 else .34 if i%4==2 else .26)*lv,.35 if i%2 else -.35)
    if hats:
        for i in range(0,n,1):dr('hh' if i%2==0 else 'h2',t+i*S,(.20 if i%4==2 else .10)*lv,.25)
        for i in(6,14):
            if i<n:add('dr',D['ho'][0][:int(.22*SR)]*env(int(.22*SR),.001,.05)[:,None],t+i*S,.13*lv,.25)
    if fill:
        for j,i in enumerate(range(n-4,n)):dr('t1' if j<2 else 't2',t+i*S,.6*lv,.4-.25*j)
def ost(t,root,n=16,g=1.):
    P=[0,0,12,0,7,0,12,0,0,0,12,0,10,7,5,3]
    for i in range(n):
        m=root+P[i%16];play('str','cs',m,t+i*S,.12,(.62 if i%4==0 else .40)*g,-.3,.06);play('str','cs',m+12,t+i*S,.12,(.40 if i%4==0 else .24)*g,.15,.06)
        if i%2==0:play('str','vs',m+24,t+i*S,.12,.22*g,.45,.06)
def bassl(t,root,n=16,g=1.):
    for i,l in((0,2.4),(3,2.4),(6,1.6),(8,2.4),(11,2.4),(14,1.6)):
        if i<n:add('bass',reese(root-12 if root>36 else root,l*S,.50*g),t+i*S)
def brs(t,root,g=1.):
    for i in(0,6,12):
        for I,m in(('tk',root),('tk',root+7),('uk',root-0),('hk',root+12)):play('br',I,m,t+i*S,.30,(.40 if i==0 else .28)*g,R.uniform(-.4,.4),.12)
for t,r in roots.items():
    n=16 if t<20 else 8;bar(t,r,n,1.,1,t in(14,20));ost(t,r,n);bassl(t,r,n);brs(t,r)
    if t in(12,16):dr('cc',t,.36)
RF=[(0,74,2),(2,74,1),(3,72,1),(4,74,2),(6,77,2),(8,79,3,2),(11,77,1),(12,74,2),(14,72,2),(16,69,3),(19,72,1),(20,74,2),(22,72,1),(23,69,1),(24,67,2),(26,69,2),(28,74,4,3)]
def riff(t,g=.62,tr=0,upto=32,b=0):
    q=[(t+a[0]*S,a[1]-12+tr,a[2]*S*.96)+tuple(a[3:]) for a in RF if b<=a[0]<upto];t0,x=khuur(q,g);add('lead',x,t0,1.,-.1)
    for a in RF:
        if b<=a[0]<upto:add('lead',lead(a[1]+tr,a[2]*S*.8,.10*g/.62),t+a[0]*S,1.,.3)
riff(8.0);riff(12.0,.62,0,32);riff(16.0,.66);riff(20.0,.60,0,8)
add('khm',khoomei(73.42,[(0,8),(1,9),(1.5,8),(2,12),(3,10),(3.5,9)],4.,.12,1),8.);add('khm',khoomei(73.42,[(0,12),(1,10),(1.5,9),(2,8),(3,9),(3.5,10)],4.,.11,1),16.)
# cars
t=T(3.05);rp=np.interp(t,[0,.55,.56,1.25,1.26,1.95,1.96,3.05],[3900,6900,4700,7100,5000,7200,5400,7300]);add('sfx',engine(rp,.30),8.0)
t=T(3.0);rp=5600+900*np.sin(2*np.pi*1.1*t)+500*np.sin(2*np.pi*2.7*t+1);add('sfx',engine(rp,.24),AT['drift']);add('sfx',screech(2.95,.40),AT['drift']+.02)
for a,p0 in((.62,-1),(.85,1),(1.08,-1),(1.42,1)):
    d=1.1;t=T(d);dop=1+.16*np.tanh(-(t-.5)*9);x=engine(6400*dop,.6,6 if a<1 else 8)*np.exp(-((t-.5)/.20)**2);add('sfx',x,AT['race']+a-.5,.55,p0*.6);add('sfx',whoosh(.5,400,3200,.35),AT['race']+a-.28,1,p0*.6)
t=T(1.6);add('sfx',engine(np.interp(t,[0,.7,.71,1.6],[4600,7100,5200,7200]),.24),AT['race']+1.42)
t=T(1.0);add('sfx',engine(np.interp(t,[0,1.],[4200,6800]),.28)*env(int(SR*1.),.02,.3),AT['cbg']);KCK=mark('cbg','kick',.80);add('sfx',boom(.55,1.2,46),KCK);add('sfx',smack(.8,.55),KCK)
hit(GOAL,.75,.2);add('sfx',horn5(1.5,.34),GOAL+.10);add('amb',crowd(4.2,[(0,.18),(GOAL-AT['cbg']-.05,.22),(GOAL-AT['cbg']+.25,1.),(4.2,.45)],.9),AT['cbg'])
# ================= the arena: 21 – 28 =================
a0=AT['bal'];rel=lambda x:x-a0
add('amb',crowd(7.2,[(0,.50),(3.2,.42),(rel(SLAM)-1.2,.30),(rel(SLAM)-.05,.38),(rel(SLAM)+.18,1.45),(7.2,.75)],.95),a0)
def hip(t,root,n=16,lv=1.):
    for i,g in((0,1.),(6,.8),(7,.45),(10,.9)):
        if i<n:add('dr',kick(1,.42,44),t+i*S,.72*g*lv)
    if n>8:dr('sn',t+8*S,.72*lv);dr('cp',t+8*S,.60*lv);dr('cp',t+8*S+.012,.35*lv,.4)
    for i in range(0,n):
        if i%2==0:dr('hh',t+i*S,.17*lv,.2)
    for j in range(3):
        if n>14:dr('h2',t+13*S+j*S*.667,.16*lv,.3)
    for i,l,m in((0,5.5,root),(6,3.5,root),(10,5.5,root+3 if root<36 else root-2)):
        if i<n:add('bass',sub(m-12+12*(m-12<24),l*S,.62*lv),t+i*S)
hip(21.,38);hip(23.,34)
for t,r in((21.,38),(23.,34)):
    for i,m in((0,0),(3,0),(6,3),(8,5),(11,3),(14,0)):
        for I,o in(('tk',12),('hk',12),('uk',0)):play('br',I,r+m+o,t+i*S,.22,.34,R.uniform(-.4,.4),.10)
    for i in range(16):play('str','cs',r+12+[0,12,7,12,3,12,7,12][i%8],t+i*S,.1,.30,-.2,.05)
q0=SLAM-1.62 # slow motion: the music goes under water
for k,t in enumerate(np.arange(q0+.02,SLAM-.10,.40)):add('sfx',boom(.42,.5,52),t);add('sfx',boom(.28,.4,50),t+.15)
add('sfx',riser(SLAM-q0-.02,.42),q0);add('dr',D['sc'][0],SLAM-len(D['sc'][0])/SR*.70,.42)
for m,g in((62,.16),(63,.10),(69,.15)):add('str',note('vt',m,SLAM-q0,.03),q0,g)
hit(SLAM,1.05,.35,[('tk',38),('tk',50),('uk',38),('hk',57),('ts',45)]);add('sfx',smack(.7,.4),SLAM);x=sum(np.sin(2*np.pi*f*T(1.2))*np.exp(-T(1.2)*d) for f,d in((410,9),(633,11),(1190,14)))*.12;add('sfx',x,SLAM+.01)
n0=np.ceil((SLAM+.02)/S)*S;bar(np.floor(SLAM*2)/2+.5,38,int(round((28-(np.floor(SLAM*2)/2+.5))/S)),.9,1,1)
b5=np.floor(SLAM*2)/2+.5;ost(b5,38,int(round((28-b5)/S)),.9);bassl(b5,38,int(round((28-b5)/S)))
# ================= volleyball: 28 – 35 =================
a0=AT['vol'];dr('cc',28.,.40);add('amb',crowd(7.2,[(0,.42),(SPK-a0-1.1,.40),(SPK-a0,.40),(FLR-a0-.02,.5),(FLR-a0+.2,1.5),(7.2,.8)],.95),a0)
def taiko(t,n=16,g=1.):
    for i in range(n):
        a={0:1.,3:.7,6:.85,8:.6,10:.9,12:.75,14:.8}.get(i%16,.0)
        if a:dr('bd' if i%2==0 else 'bm',t+i*S,.62*a*g,R.uniform(-.3,.3));dr('t2',t+i*S,.45*a*g,.2);add('dr',kick(1,.25),t+i*S,.34*a*g)
        else:dr('fm',t+i*S,.26*g,-.35)
        if i%8==4:dr('sn',t+i*S,.42*g);dr('cp',t+i*S,.34*g)
        dr('hh' if i%2 else 'h2',t+i*S,.10*g,.3)
AR={28:(34,[70,74,77,82,77,74]),30:(36,[72,76,79,84,79,76]),32:(38,[74,77,81,86,81,77])}
for t,(r,A) in AR.items():
    n=16 if t<32 else max(0,int(np.floor((SPK-1.22-t)/S)))
    taiko(t,n);bassl(t,r,n,.8)
    for i in range(n):play('str','vs',A[i%6],t+i*S,.12,.44 if i%3==0 else .28,.35,.06);play('str','cs',r+12+[0,0,7,0,12,0,7,0][i%8],t+i*S,.12,.42,-.35,.06)
    if n>8:
        for m,g in((r+12,.34),(r+19,.26),(A[1],.2)):play('str','cl' if m<78 else 'vl',m,t,min(1.9,n*S),g,R.uniform(-.4,.4),.3)
t0,x=khuur([(28.,65,.7),(28.75,67,.22),(29.,70,.9,2),(30.,72,.7),(30.75,70,.22),(31.,67,.45),(31.5,64,.45),(32.,69,.5)],.55);add('lead',x,t0)
q0=SPK-1.16
for t in np.arange(q0+.02,SPK-.10,.38):add('sfx',boom(.42,.5,52),t);add('sfx',boom(.28,.4,50),t+.14)
add('sfx',riser(SPK-q0,.42),q0)
for m,g in((69,.15),(74,.14),(81,.10)):add('str',note('vt',m,SPK-q0,.03),q0,g)
add('sfx',smack(1.,.9),SPK);hit(SPK,.60,.0);hit(FLR,.95,.30,[('tk',38),('tk',50),('uk',38),('hk',57)]);add('sfx',smack(.9,.55),FLR)
for t in(a0+1.40,a0+1.93+.35,a0+3.0):add('sfx',smack(.42,.8),t)
# ================= police: 35 – 39 =================
hit(35.,.55,.0);add('sfx',siren(4.1,.30),35.,1,-.25);add('sfx',siren(3.4,.17),35.7,1,.45)
for b,(t,r) in enumerate(((35.,38),(37.,39))):
    for i in range(16):
        play('str','cs',r+[0,0,1,0,0,3,1,0][i%8],t+i*S,.1,.62 if i%4==0 else .42,-.25,.05);play('str','cs',r+12+[0,0,1,0,0,3,1,0][i%8],t+i*S,.1,.34,.3,.05);dr('hh',t+i*S,.18 if i%2==0 else .10,.3)
    for i in range(0,16,2):add('bass',reese(r-12+(12 if r-12<26 else 0),1.6*S,.48,1300),t+i*S)
    for i in(0,4,8,12):add('dr',kick(),t+i*S,.62);dr('bm',t+i*S,.3)
    for i in(4,12):dr('sn',t+i*S,.58);dr('cp',t+i*S,.35)
    for i in(0,3,6,11):play('br','tk',r+12,t+i*S,.18,.36,-.2,.08);play('br','uk',r,t+i*S,.18,.36,.2,.08)
t=T(4.0);add('sfx',engine(np.interp(t,[0,.9,.91,1.9,1.91,3.,3.01,4.],[4600,7000,5000,7100,5200,7200,5400,7000]),.22),35.)
for i in range(4):dr('t2',38.5+i*S,.5+.1*i,.3-.2*i)
# ================= the dead: 39 – 42 =================
hit(39.,.8,.75,[('ts',38),('ts',39),('us',34),('hs',50),('hs',51)])
for m,g in((62,.20),(63,.20),(68,.17),(69,.15)):play('str','vt',m,39.,3.0,g,R.uniform(-.6,.6),.3)
for m,g in((38,.40),(39,.30)):play('str','cl',m,39.,2.9,g,0,.3)
for t in(39.75,40.,40.75,41.,41.75):add('sfx',boom(.45,.7,46),t)
for t,d,f,g,p in((39.35,1.3,92,.34,-.6),(40.1,1.5,74,.32,.5),(41.0,1.0,110,.26,-.2)):add('sfx',groan(d,f,g),t,1,p)
for t in np.concatenate([39.30+np.arange(4)*.10,40.02+np.arange(5)*.10,41.05+np.arange(6)*.10]):add('sfx',shot(.36,1.),t+R.normal(0,.004),1,.1)
for i in range(16):dr('sx',41.0+i*S/2,.10+.022*i)
# ================= five against five: 42 – 46 =================
hit(42.,.75,.2,[('tk',38),('uk',38),('hk',50)])
for b,(t,r) in enumerate(((42.,38),(44.,34))):
    for i in range(16):
        dr('sx',t+i*S,(.46 if i in(0,3,6,8,11,14) else .20),.1);play('str','cs',r+[0,0,12,0,7,0,12,7][i%8],t+i*S,.1,.50,-.3,.05);play('str','cs',r+12+[0,0,12,0,7,0,12,7][i%8],t+i*S,.1,.30,.3,.05)
    for i in(0,6,8,14):add('dr',kick(),t+i*S,.60);dr('bd',t+i*S,.42)
    for i in(4,12):dr('sn',t+i*S,.6)
    bassl(t,r,16,.9)
    for i,m in((0,0),(4,7),(8,12),(12,10)):
        for I,o in(('ts',12),('hs',12),('us',0)):play('br',I,r+m+o-(12 if m>7 else 0),t+i*S,.42,.30,R.uniform(-.4,.4),.12)
for t0,n,dt,p,pp in((42.25,4,.095,-.4,1.),(42.95,3,.11,.5,1.25),(43.45,6,.09,-.1,.9),(44.35,3,.12,.6,1.2),(44.85,5,.095,-.5,1.),(45.45,4,.1,.2,1.1)):
    for i in range(n):add('sfx',shot(.29,pp),t0+i*dt,1,p)
for i in range(8):dr('t1' if i<4 else 't2',45.5+i*S/2,.35+.05*i,.4-.1*i)
# ================= friends: 46 – 50, phone and computer: 50 – 54 =================
dr('cc',46.,.36);add('sfx',boom(.5,1.4,42),46.)
def dance(t,root,lv=1.,full=0):
    for i in(0,4,8,12):add('dr',kick(.9,.24),t+i*S,.52*lv)
    for i in(4,12):dr('cp',t+i*S,.62*lv,-.2);dr('cp',t+i*S+.01,.4*lv,.3);full and dr('sn',t+i*S,.42*lv)
    for i,g in((0,1),(2,.5),(3,.5),(4,.8),(6,.5),(7,.6),(8,1),(10,.5),(11,.5),(12,.8),(14,.7),(15,.5)):dr('fs' if g>.7 else 'fm',t+i*S,.46*g*lv,.25)
    for i in range(2,16,4):dr('hh',t+i*S,.22*lv,.3)
    for i in(0,3,6,8,11,14):play('str','cs',root+(12 if i%8==6 else 0),t+i*S,.16,.62*lv,-.2,.07);add('bass',sub(root-12+12*(root-12<26),.20,.40*lv),t+i*S)
    for i in(2,6,10,14):
        for m in(12,16 if root in(41,34,36) else 15,19):play('str','vs',root+m+12,t+i*S,.12,.22*lv,.3,.06)
for t,r in((46.,41),(48.,34),(50.,41),(52.,36)):dance(t,r,1.,t>=50)
DN=[(0,65,2),(2,69,1),(3,72,1),(4,74,2),(6,72,1),(7,69,1),(8,72,3,2),(11,69,1),(12,67,2),(14,65,2),(16,70,2),(18,74,1),(19,77,1),(20,79,2),(22,77,1),(23,74,1),(24,72,2),(26,74,1),(27,72,1),(28,69,2),(30,67,2)]
for b in(46.,50.):
    t0,x=khuur([(b+a[0]*S,a[1],a[2]*S*.94)+tuple(a[3:]) for a in DN if b<50 or a[0]<30],.62);add('lead',x,t0)
    if b>46:
        for a in DN:
            if a[0]<30:add('lead',lead(a[1]+12,a[2]*S*.7,.09),b+a[0]*S,1.,.3)
add('sfx',shutter(.8),AT['self']+1.25)
for t in(AT['dev']+.02,AT['dev']+.37):add('sfx',whoosh(.42,250,4200,.40),t)
add('sfx',riser(1.9,.50),52.05);add('dr',D['sc'][1],54-len(D['sc'][1])/SR*.72,.5)
for i in range(16):dr('sx',53.+i*S/2,.12+.030*i)
# ================= the name: 54 – 60 =================
hit(54.,1.1,.8,[('tk',34),('tk',46),('uk',34),('hk',58),('ts',46),('hs',53)])
def chord(t,d,L,C,H,g=1.):
    for m in L:play('br','us',m,t,d,.40*g,.1,.25);play('br','ts',m+12,t,d,.34*g,-.25,.25)
    for m in C:play('str','cl',m,t,d,.42*g,R.uniform(-.5,.1),.3);play('br','hs',m,t,d,.26*g,.3,.25)
    for m in H:play('str','vl',m,t,d,.34*g,R.uniform(-.1,.6),.3);play('str','vt',m,t,d,.16*g,R.uniform(-.6,.6),.3)
chord(54.,.96,[34],[46,53,58],[70,74,77]);chord(55.,.96,[36],[48,55,60],[72,76,79]);chord(56.,2.9,[38],[50,57,62,66],[74,78,81])
for t,n in((54.,16),):
    for i in range(n):
        a={0:1.,3:.6,4:.7,6:.7,8:1.,11:.6,12:.8,14:.8,15:.6}.get(i,.35);dr('bd' if a>.65 else 'fm',t+i*S,.50*a);add('dr',kick(),t+i*S,.42*a if a>.65 else 0);dr('t2',t+i*S,.32*a,.2)
hit(56.,1.0,.6);dr('cc',56.,.35)
for i in(0,3,6,8):dr('bd',56.5+i*S*1.,.55-.05*i,-.1);dr('t2',56.5+i*S,.35-.03*i,.2)
t0,x=khuur([(54.,70,.45),(54.5,74,.45),(55.,76,.45),(55.5,79,.46),(56.,81,2.3,3)],.60);add('lead',x,t0);t0,x=khuur([(54.,58,.95),(55.,60,.95),(56.,66,2.4)],.36);add('lead',x,t0,1.,.35)
add('khm',khoomei(146.83,[(0,6),(.6,8),(1.0,9),(1.4,10),(1.9,12),(2.5,10),(2.9,8)],3.4,.17),56.05)
hit(58.,.55,.65)
# whooshes at the cuts
for n in('night','drift','race','cbg','bal','vol','cop','zom','bat','fri','self','dev'):add('sfx',whoosh(.42,300,5200,.34),AT[n]-.24)
# ================= mix =================
def duck(b,pts):
    g=np.interp(np.arange(NS)/SR,[p[0] for p in pts],[p[1] for p in pts]);bus[b]*=g[:,None].astype(np.float32)
for b in('dr','bass','str','br','lead','khm'):duck(b,[(0,1),(7.88,1),(7.90,.0),(7.995,.0),(8.0,1),(LEN,1)])
n=int(2.6*SR);t=np.arange(n)/SR;ir=np.zeros((n,2))
for c in(0,1):
    x=R.standard_normal(n);ir[:,c]=(fl(x,'low',2600)*np.exp(-t*2.7)+fl(x,'high',2600)*np.exp(-t*5.2)*.6)*np.clip(t/.012,0,1)
    for d,g in((.011,.5),(.019,.42),(.027,.36),(.041,.3)):ir[int((d+.003*c)*SR),c]+=g*6
ir/=np.sqrt((ir**2).sum(0)).mean();rv=sum(bus[b]*send[b] for b in bus);rv=np.stack([fftconvolve(rv[:,c],ir[:,c])[:NS] for c in(0,1)],1);rv=fl(rv,'high',180)
GN=dict(dr=.95,bass=.54,str=1.15,br=.84,lead=1.34,khm=1.12,sfx=.74,amb=.70)
for b in('bass','str','br'): # the kick breathes
    pass
mix=sum(bus[b]*GN[b] for b in bus)+rv*.62
# under water in the two slow motions
lo=fl(mix,'low',420,2)
w=np.zeros(NS);tt=np.arange(NS)/SR
for a,b in((SLAM-1.62,SLAM),(SPK-1.16,SPK)):w=np.maximum(w,np.interp(tt,[a,a+.12,b-.015,b],[0,1,1,0]))
mix=mix*(1-.55*w[:,None])+lo*.55*w[:,None]
gz=np.interp(tt,[0,5.9,6.0,7.85,8.0,20.98,21.0,SLAM-1.7,SLAM-1.6,SLAM,28.0,28.02,SPK-1.2,SPK-1.1,SPK,35.0,35.02,45.98,46.0,53.9,54.0,60],[.60,.64,.60,.95,1.02,1.02,1.24,1.24,1.05,1.08,1.08,1.24,1.24,1.05,1.05,1.05,1.14,1.14,1.24,1.24,1.06,1.06]);mix=mix*gz[:,None];
mix=fl(mix,'high',30);mix=mix-.42*fl(mix,'low',62,1)+.75*fl(mix,'high',2800,1)+.55*fl(mix,'high',8000,1);mix/=np.percentile(np.abs(mix),99.7);mix=np.tanh(mix*1.05)*.93
f=int(1.7*SR);e=int(60.0*SR);mix=mix[:e];mix[-f:]*=np.linspace(1,0,f)[:,None]**1.3;mix[:int(.3*SR)]*=np.linspace(0,1,int(.3*SR))[:,None]
import pyloudnorm as P
m=P.Meter(SR);l=m.integrated_loudness(mix);g=10**((-13.0-l)/20);y=mix*g
# soft limiter
k=int(.004*SR);from scipy.ndimage import maximum_filter1d,uniform_filter1d
pk=maximum_filter1d(np.abs(y).max(1),2*k+1);gr=np.minimum(1,.89/np.maximum(pk,1e-6));gr=uniform_filter1d(gr,2*k+1);y=y*gr[:,None];y=np.clip(y,-.94,.94)
sf.write(OUT,y.astype(np.float32),SR,subtype='PCM_16');print('loudness before',round(l,1),'after',round(m.integrated_loudness(y),1),'peak',round(float(np.abs(y).max()),2))
if os.environ.get('STEM'):
    for b in bus:print(b,'rms',[round(20*np.log10(np.sqrt((bus[b][int(a*SR):int(c*SR)]**2).mean())+1e-9),1) for a,c in((0,6),(8,14),(21,24),(28,32),(35,39),(39,42),(42,46),(46,50),(54,58))])
