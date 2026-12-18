const Warp3DEngine = (() => {
  const canvas=document.getElementById("warpCanvas"); if(!canvas)return {registerKeystroke(){},setState(){},reset(){}};
  const ctx=canvas.getContext("2d"),pulse=document.getElementById("livePulse"),status=document.getElementById("bgStatus");
  const stars=Array.from({length:115},(_,i)=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.95+.05,rose:i%4===0}));
  let stamps=[],warp=.6,burst=0,active=false,done=false;
  function resize(){const r=canvas.parentElement.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,r.width*d);canvas.height=Math.max(1,r.height*d);ctx.setTransform(d,0,0,d,0,0);}
  function registerKeystroke(completed=false){stamps.push(performance.now());burst=completed?1:Math.min(1,burst+.14);}
  function setState(s){active=!!s.started;done=!!s.finished;}
  function reset(){stamps=[];warp=.6;burst=0;active=false;done=false;}
  function frame(now){const w=canvas.clientWidth||1,h=canvas.clientHeight||1,cx=w/2,cy=h/2;stamps=stamps.filter(t=>now-t<2000);const cps=stamps.length/2,target=done?.45:Math.min(9.5,.6+cps*.68+burst*2.4);warp+=(target-warp)*.08;burst=Math.max(0,burst-.025);
    if(pulse)pulse.textContent=`${cps.toFixed(1)} CPS · ${warp.toFixed(1)}x Warp`;
    if(status)status.textContent=warp>4.5?"3D Tunnel: Hyperdrive — high-speed neon flow":active?"3D Tunnel: Cruise — keep the rhythm":"3D Tunnel: Idle — start typing to accelerate";
    ctx.fillStyle="rgba(5,8,17,.34)";ctx.fillRect(0,0,w,h);
    for(let r=1;r<=4;r++){const radius=((now*.04*warp+r*95)%Math.max(w,h)*.65)+20;ctx.strokeStyle=r%2?"rgba(255,46,147,.11)":"rgba(56,189,248,.11)";ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.stroke();}
    for(const s of stars){const z0=s.z;s.z-=.0065*warp;if(s.z<=.05){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;continue;}const f=Math.min(w,h)*.62,x=cx+s.x/s.z*f,y=cy+s.y/s.z*f,px=cx+s.x/z0*f,py=cy+s.y/z0*f,a=Math.min(.95,(1-s.z)*(.65+warp*.08));ctx.strokeStyle=s.rose?`rgba(255,46,147,${a})`:`rgba(56,189,248,${a})`;ctx.lineWidth=Math.max(1,(1-s.z)*3.2);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();}
    requestAnimationFrame(frame);
  }
  addEventListener("resize",resize);resize();requestAnimationFrame(frame);return {registerKeystroke,setState,reset};
})();