const TypingEngine=(()=>{
  const esc=s=>s.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
  function pickLine(level,exclude=""){const p=LINE_BANK[level]||LINE_BANK.easy;let n=p[Math.floor(Math.random()*p.length)];if(p.length>1)while(n===exclude)n=p[Math.floor(Math.random()*p.length)];return n;}
  function renderActive(target,typed){return target.split("").map((ch,i)=>{let c="pending";if(i<typed.length)c=typed[i]===ch?"correct":"incorrect";else if(i===typed.length)c="cursor";return `<span class="char ${c}">${esc(ch===" "?"\u00a0":ch)}</span>`;}).join("");}
  function countMatches(target,typed){let correct=0,errors=0;for(let i=0;i<typed.length;i++){if(i<target.length&&typed[i]===target[i])correct++;else errors++;}return {correct,errors,total:typed.length};}
  function computeMetrics({totalChars,correctChars,errors,elapsedSec}){const minutes=Math.max(elapsedSec/60,1/60),gross=(totalChars/5)/minutes,net=Math.max(0,Math.round(gross-errors/minutes)),accuracy=totalChars?Math.round(correctChars/totalChars*100):100;return {netWpm:net,accuracy};}
  return {pickLine,renderActive,countMatches,computeMetrics};
})();