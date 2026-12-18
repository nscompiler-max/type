const TypingApp=(()=>{
  let duration=60,level="easy",timeLeft=60,timer=null,started=false,finished=false,prev="—",current="",next="",lines=0,total=0,correct=0,errors=0;
  const $=id=>document.getElementById(id),box=$("typeBox");
  function metrics(){const c=TypingEngine.countMatches(current,box.value),elapsed=Math.max(1,duration-timeLeft);return TypingEngine.computeMetrics({totalChars:total+c.total,correctChars:correct+c.correct,errors:errors+c.errors,elapsedSec:elapsed});}
  function hud(){const m=metrics();$("statTime").textContent=timeLeft+"s";$("statWpm").textContent=started?m.netWpm:0;$("statAcc").textContent=m.accuracy+"%";$("statLines").textContent=lines;$("statBest").textContent=StorageStore.get().bestWpm;}
  function render(){$("prevLineText").textContent=prev;$("nextLineText").textContent=next;$("activeLineChars").innerHTML=TypingEngine.renderActive(current,box.value);}
  function load(){prev="—";current=TypingEngine.pickLine(level);next=TypingEngine.pickLine(level,current);box.value="";render();hud();}
  function start(){if(finished)return;box.focus();if(started)return;started=true;Warp3DEngine.setState({started:true,finished:false});timer=setInterval(()=>{timeLeft--;hud();if(timeLeft<=0)finish();},1000);}
  function advance(){if(finished)return;const c=TypingEngine.countMatches(current,box.value);total+=c.total;correct+=c.correct;errors+=c.errors;lines++;prev=current;current=next;next=TypingEngine.pickLine(level,current);box.value="";Warp3DEngine.registerKeystroke(true);render();hud();}
  function finish(){if(finished)return;finished=true;clearInterval(timer);const c=TypingEngine.countMatches(current,box.value);total+=c.total;correct+=c.correct;errors+=c.errors;box.disabled=true;Warp3DEngine.setState({started,finished:true});const m=TypingEngine.computeMetrics({totalChars:total,correctChars:correct,errors,elapsedSec:duration});StorageStore.saveTyping(m.netWpm,m.accuracy,lines);$("summaryText").innerHTML=`Session complete — <strong>${m.netWpm} Net WPM</strong> · <strong>${m.accuracy}% Accuracy</strong> · <strong>${lines} completed lines</strong>`;$("typingSummary").classList.add("show");hud();window.refreshDashboard?.();}
  function restart(){clearInterval(timer);timeLeft=duration;started=false;finished=false;lines=total=correct=errors=0;box.disabled=false;box.value="";$("typingSummary").classList.remove("show");Warp3DEngine.reset();load();}
  box.addEventListener("input",()=>{if(finished)return;start();Warp3DEngine.registerKeystroke();render();hud();if(box.value===current)advance();});
  box.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();if(box.value.trim().length)advance();}});
  $("startTypingBtn").addEventListener("click",start);$("restartBtn").addEventListener("click",restart);$("playAgainBtn").addEventListener("click",restart);
  $("skipLineBtn").addEventListener("click",()=>{if(!finished){start();advance();}});
  $("timeChips").addEventListener("click",e=>{const b=e.target.closest("[data-sec]");if(!b)return;duration=Number(b.dataset.sec);$("timeChips").querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));restart();});
  $("levelChips").addEventListener("click",e=>{const b=e.target.closest("[data-lvl]");if(!b)return;level=b.dataset.lvl;$("levelChips").querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));restart();});
  load();return {restart};
})();