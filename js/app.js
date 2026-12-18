(() => {
  const views={home:"homeView",typing:"typingView",quiz:"quizView",stats:"statsView"};
  function go(mode){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));document.getElementById(views[mode]||views.home).classList.add("active");document.querySelectorAll(".mode-tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));if(mode==="stats")refreshDashboard();window.scrollTo({top:0,behavior:"smooth"});}
  document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.mode)));
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
  window.refreshDashboard=function(){const d=StorageStore.get(),bestQuiz=d.bestQuiz+"%",avg=d.quizAttempts?Math.round(d.quizCorrect/(d.quizAttempts*10)*100)+"%":"—";document.getElementById("playerName").textContent=d.player||"Guest";
    [["homeBestWpm",d.bestWpm],["homeBestQuiz",bestQuiz],["homeGames",d.games],["homeQuizAcc",avg],["recordBestWpm",d.bestWpm],["recordBestQuiz",bestQuiz],["recordGames",d.games],["recordAvgQuiz",avg]].forEach(([id,val])=>document.getElementById(id).textContent=val);
    const history=document.getElementById("historyList");history.innerHTML=d.history.length?d.history.map(h=>`<div class="history-item"><div><span class="history-kind">${h.mode.toUpperCase()}</span><div>${h.detail}</div></div><div style="text-align:right"><strong>${h.score}</strong><div style="color:#64748b;font-size:9px">${new Date(h.date).toLocaleDateString()}</div></div></div>`).join(""):'<p class="empty-state">No games recorded yet. Enter the arena and set your first record.</p>';
  };
  document.getElementById("nameBtn").addEventListener("click",()=>{const current=StorageStore.get().player||"Guest";const name=prompt("Enter your player name:",current);if(name&&name.trim())StorageStore.setPlayer(name.trim().slice(0,20));refreshDashboard();});
  document.getElementById("clearRecordsBtn").addEventListener("click",()=>{if(confirm("Reset all saved records and player name?")){StorageStore.clear();refreshDashboard();}});
  document.getElementById("year").textContent=new Date().getFullYear();refreshDashboard();
})();