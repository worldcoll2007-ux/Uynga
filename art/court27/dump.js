// samples the 24 moves of COURT 27 (motion.js, made by the owner of the game) for art/clips.py:  node dump.js out.json [frames per second of the slow motion]
const fs=require('fs'),C=require('./motion.js'),fps=+(process.argv[3]||24),o={};
for(const s of['B','V'])C.labels[s].forEach((l,i)=>{const f=[];for(let k=0;k<=5*fps;k++){const a=C.sample(s,i,k/fps);f.push({b:a.ball,p:a.players.map(p=>[p.team,p.id,p.scale,p.hip,p.chest,p.head,p.gaze,p.right,...p.limbs.flatMap(q=>[q.thigh,q.knee,q.ankle,q.shoe,q.shoulder,q.elbow,q.palm,q.fingers])])})}o[s+i]={n:l,f,s:C.sample(s,i,0).sounds}});
fs.writeFileSync(process.argv[2],JSON.stringify(o));console.log(Object.keys(o).length,'moves');
