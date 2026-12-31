import re,os,urllib.parse,subprocess,concurrent.futures as cf
V=[l.strip() for l in open('VSCO-2-CE.txt')];C=[l.strip() for l in open('VCSL.txt')]
P=[('VSCO-2-CE',V,r) for r in [r'^Strings/Cello Section/spic/.*_v2_',r'^Strings/Cello Section/susvib/.*_v3_',r'^Strings/Solo Violin/Arco Vib/.*_f\.wav',r'^Strings/Violin Section/Spic/.*_v2_rr1',r'^Strings/Violin Section/Trem/.*_v2',r'^Strings/Violin Section/susVib/.*',r'^Brass/F Horn/sus/.*',r'^Brass/F Horn/stac/.*(_v[23]|_f).*1\.wav',r'^Brass/Tenor Trombone/(stac|sus)/.*',r'^Brass/Tuba/(stac|sus)/.*']]
P+=[('VCSL',C,r) for r in [r'Bass Drum 3 - Legacy/(bdrum_f|bdrum_ff|bdrum_fff|bdrum3_fff|bdrum_muted_ff|bdrum_muted_fff)_rr\d\.wav',r'Bass Drum 2/bassdrum_(hit_ff|hit_f|cresc_short|cresc_med)\.wav',r'/Frame Drum/HDrum[LS]_(Hit|HitMuted)_v3_.*',r'/Tom 1/Mallet/TomH_HitM_v4.*',r'/Tom 2/Mallet/.*HitM_v4.*',r'/Snare Drum, Modern 1/Snare2_HitNS_v(5|6)_.*',r'/Snare Drum, Modern 1/Snare2_HitSN_v7_.*',r'/Hi-Hat Cymbal/HiHat_(HitC_v[234]|HitO)_.*',r'/Clash Cymbals 1/cymbal_crash1_(ff\d|short\d)\.wav',r'/Gong 1/gong_(fff|f)\.wav',r'/Claps/Clap_rr\d\.wav',r'/Anvil/Anvil_Hit\d_v3.*',r'/Suspended Cymbal 1/susCymb1_(cresc_1\.5s|cresc_2s|cresc_4s|hit_fff1)\.wav',r'/Timpani 2/Hit/.*_v[45]_.*rr1.*']]
J=[]
for repo,L,r in P:
    m=[f for f in L if re.search(r,f)];print(repo,r[:60],len(m))
    J+=[(repo,f) for f in m]
def g(j):
    repo,f=j;o='w/'+f.replace('/','__')
    if os.path.exists(o) and os.path.getsize(o)>1000:return 0
    c=subprocess.run(['curl','-s','-f','-m','90','-o',o,f'https://raw.githubusercontent.com/sgossner/{repo}/master/'+urllib.parse.quote(f)]).returncode
    return c
os.makedirs('w',exist_ok=True)
with cf.ThreadPoolExecutor(10) as e:r=list(e.map(g,J))
print(len(J),'files, failed',sum(1 for x in r if x));print(subprocess.run('du -sh w',shell=True,capture_output=True,text=True).stdout)
