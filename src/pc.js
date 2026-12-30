/* ===== Computer: Ctrl crouches. A short tap stays down until the next one; held, it crouches for as long as it is held.
   In a browser Ctrl+W closes the tab, and Ctrl+S, D, R and the wheel have jobs of their own, all of them keys of this game.
   In full screen the keyboard belongs to the game; in a window the browser asks before it closes the tab. ===== */
{
 const typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||""),play=()=>M.state==="play",ctl=c=>c==="ControlLeft"||c==="ControlRight";
 /* times come from the events themselves: on a slow frame the handler may run late */
 let down=0,t1=0,mine=0,last=-1e9;
 addEventListener("keydown",e=>{if(!play()||typing(e))return;const c=e.code;
  if(ctl(c)){down=1;last=e.timeStamp;if(e.repeat||z.car||z.dead||UP.tr)return;mine=!Ct.cr;t1=last;N6();return}
  if(e.ctrlKey&&!/^F\d+$/.test(c)&&!(e.shiftKey&&/^Key[IJ]$/.test(c)))e.preventDefault()},!0);
 addEventListener("keyup",e=>{if(!ctl(e.code))return;down=0;last=e.timeStamp;mine&&Ct.cr&&last-t1>380&&play()&&!z.car&&N6();mine=0},!0);
 addEventListener("blur",()=>{down=mine=0});
 addEventListener("wheel",e=>{e.ctrlKey&&play()&&e.preventDefault()},{passive:!1,capture:!0});
 addEventListener("beforeunload",e=>{if(play()&&(down||performance.now()-last<400)){e.preventDefault();e.returnValue=!0}});

 const R=document.documentElement;if(!ss&&R.requestFullscreen){
  const KL=["Escape","Space",..."QWERTYUIOPASDFGHJKLZXCVBNM"].map(k=>k.length>1?k:"Key"+k).concat([..."0123456789"].map(d=>"Digit"+d));
  /* left by hand (Esc held down, F11), it stays a window until the next start */
  const full=()=>!!document.fullscreenElement;
  const own=()=>{const k=navigator.keyboard;k&&k.lock&&k.lock(KL).catch(()=>{})};
  const go=()=>{if(zt.fs5===0||full())return;try{const p=R.requestFullscreen({navigationUI:"hide"});p&&p.catch&&p.catch(()=>{})}catch{}};
  document.addEventListener("fullscreenchange",()=>{full()&&own()});
  const u0=U6;U6=()=>{u0();go()};
  document.addEventListener("click",e=>{const b=e.isTrusted&&e.target.closest&&e.target.closest("#nbody button.go");b&&/^(Нэгдэх|Тоглож эхлэх)$/.test(b.textContent)&&go()},!0);
  const menu0=UP.menu;UP.menu=()=>{menu0();if(i0!=="menu"||!mt("m1")||mt("mfs"))return;mt("pbody").insertAdjacentHTML("afterbegin",'<div class="row"><span>Бүтэн дэлгэц <small>Ctrl+W цонх хаахгүй</small></span><span class="seg" id="mfs"><button data-v="1">Тийм</button><button data-v="0">Үгүй</button></span></div>');
   Ys("mfs",full()?"1":"0",v=>{zt.fs5=+v;pn.set("cfg",zt);+v?go():full()&&document.exitFullscreen().catch(()=>{})})};
 }
}
