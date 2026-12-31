// Opens the built game in a headless browser and hands it to a scenario file.
//   node play.js <index.html> <picture prefix> <scenario.js> [phone] [story]
//   phone   800x360 touch screen, the way he plays. Without it: 960x540 with keyboard and mouse.
//   story   a new story game with the opening film skipped. Without it: free mode, no enemies, alone.
//
// A scenario is a module: module.exports=async({ev,shot,ui,tap,wait,note,p})=>{ ... }
//   ev(fn,arg)      runs fn in the page and returns its result
//   shot(name)      saves the 3D picture as <prefix>_<name>.jpg
//   ui(name)        saves the whole screen, buttons included, as <prefix>_<name>.png
//   tap(id)         touches (or clicks) the element with that id
//   wait(ms)        real time; the game itself only moves when run() is called
//   note(ok,text)   prints PASS or FAIL; any FAIL makes the exit code 1
// Inside ev(), besides __G (the game object):
//   run(s,dt)       plays s seconds of game time at once
//   key(code[,down])            taps a key, or holds (true) and releases (false) it
//   car(kind,x,z,yaw[,color])   puts a vehicle in the world, fuelled and whole
//   go(x,z[,y])     moves the player there and loads the surroundings; y picks the storey
//   cam(px,py,pz,tx,ty,tz[,fov])   free camera for the next shot()
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist',...(process.env.MIC?['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--autoplay-policy=no-user-gesture-required']:[])];
const chrome=()=>{
 if(process.env.CHROME)return process.env.CHROME;
 for(const root of['/opt/pw-browsers',path.join(os.homedir(),'.cache/ms-playwright')]){
  if(!fs.existsSync(root))continue;
  for(const d of fs.readdirSync(root).filter(d=>/^chromium-\d+$/.test(d)).sort().reverse())
   for(const f of['chrome-linux64/chrome','chrome-linux/chrome']){const q=path.join(root,d,f);if(fs.existsSync(q))return q}
 }
 for(const q of['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome'])if(fs.existsSync(q))return q;
 throw new Error('No Chromium found. Run "npx playwright-core install chromium", or set CHROME to a browser.');
};
const serve=file=>http.createServer((q,r)=>{if(q.url.startsWith('/sport.bin')){r.setHeader('content-type','application/octet-stream');return r.end(fs.readFileSync('/home/claude/uynga/assets/sport.bin'))}const ph=q.url.match(/^\/photo\/([a-z]+\.webp)/);if(ph){if(process.env.NOPH){r.statusCode=404;return r.end()}r.setHeader('content-type','image/webp');return r.end(fs.readFileSync('/home/claude/uynga/assets/photo/'+ph[1]))}r.setHeader('content-type','text/html');r.end(fs.readFileSync(file))}).listen(0);
const watch=(p,tag,on)=>{
 p.on('pageerror',e=>{on();console.log('ERROR',tag,e.message,(e.stack||'').slice(0,400))});
 p.on('console',m=>{if(['error','warning'].includes(m.type())&&!/GPU stall|parallel_shader|AudioContext/.test(m.text())){on();console.log('CONSOLE',tag,m.type(),m.text().slice(0,700))}});
};
const ready=p=>p.waitForFunction(()=>!document.getElementById('tstart').hidden,null,{timeout:400000});
const helpers=()=>{
 const G=window.__G;
 window.run=(s,dt=1/30)=>{for(let i=0;i<Math.round(s/dt);i++)G.step(dt)};
 window.key=(code,down)=>{const f=d=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code,bubbles:true}));down===undefined?(f(1),f(0)):f(down)};
 window.car=(k,x,z,yaw=0,c=[.6,.12,.1])=>{const v=new G.Veh({k,x,z,r:yaw,fix:1,c},900+G.vehs.length);G.vehs.push(v);v.y=v.settle().y;v.fuel=v.V.tank;v.hp=v.V.hp;return v};
 window.go=(x,z,y)=>{const p=G.p;p.car=null;p.x=x;p.z=z;p.vx=p.vz=0;G.world.update(x,z,60,1);p.y=G.world.floor(x,z,y);run(.3)};
 window.cam=(px,py,pz,tx,ty,tz,fov=50)=>{G.cam.position.set(px,py,pz);G.cam.lookAt(tx,ty,tz);G.cam.fov=fov;G.cam.updateProjectionMatrix();G.cam.updateMatrixWorld()};
};
module.exports={ARGS,chrome,serve,watch,ready,helpers};

if(require.main===module)(async()=>{
 const [,,file,out,scen,...opt]=process.argv;
 if(!scen){console.log(fs.readFileSync(__filename,'utf8').split('\n').filter(l=>l.startsWith('//')).join('\n'));process.exit(2)}
 const {chromium}=require('playwright-core');
 const tall=opt.includes('tall'),phone=tall||opt.includes('phone'),story=opt.includes('story'),srv=serve(file);let errs=0,fails=0;
 const b=await chromium.launch({executablePath:chrome(),args:ARGS});
 const c=await b.newContext(phone?{viewport:tall?{width:384,height:800}:{width:800,height:360},hasTouch:true,isMobile:true}:{viewport:{width:+(process.env.VW||960),height:+(process.env.VH||540)}});
 const p=await c.newPage();watch(p,'',()=>errs++);
 await p.goto('http://localhost:'+srv.address().port+'/');await ready(p);
 const ev=(f,a)=>p.evaluate(f,a),wait=t=>new Promise(r=>setTimeout(r,t));
 const state=(s,t=120000)=>p.waitForFunction(s=>window.__G.state===s,s,{timeout:t});
 if(story){
  await ev(()=>{document.querySelector('#smode [data-v=story]').click();document.querySelector('#sq [data-v=low]').click();document.getElementById('bnew').click()});
  await state('cine');await wait(1500);await ev(()=>document.getElementById('ck').click());await state('play');
  await ev(()=>{__G.stop=true;__G.nocine=1});
 }else await ev(()=>{for(const[a,v]of[['smode','free'],['szn','0'],['smt','0'],['sq','high']])document.querySelector(`#${a} [data-v="${v}"]`).click();__G.nocine=1;document.getElementById('bnew').click();__G.stop=true});
 await ev(helpers);await ev(()=>run(.5));
 const shot=async n=>{const d=await ev(()=>{const c=document.getElementById('c');__G.render();return c.toDataURL('image/jpeg',.92)});fs.writeFileSync(`${out}_${n}.jpg`,Buffer.from(d.split(',')[1],'base64'))};
 const ui=async n=>{await ev(()=>__G.render());await p.screenshot({path:`${out}_${n}.png`,timeout:120000})};
 const tap=async id=>{const r=await ev(id=>{const e=document.getElementById(id),r=e&&e.getBoundingClientRect();return r&&r.width?[r.x+r.width/2,r.y+r.height/2]:null},id);if(!r)throw new Error('nothing to touch: #'+id);phone?await p.touchscreen.tap(...r):await p.mouse.click(...r)};
 const note=(ok,t)=>{ok||fails++;console.log(ok?'PASS':'FAIL',t)};
 await require(path.resolve(scen))({ev,shot,ui,tap,wait,note,p,phone});
 console.log(`errors ${errs}, failed checks ${fails}`);await b.close();srv.close();process.exit(errs||fails?1:0);
})().catch(e=>{console.log('STOPPED',e.message.slice(0,600));process.exit(1)});
