const StorageStore = (() => {
  const KEY = "neon_warp_arena_records_v1";
  const empty = () => ({player:"Guest",bestWpm:0,bestQuiz:0,quizAttempts:0,quizCorrect:0,games:0,history:[]});
  function read(){try{return {...empty(),...JSON.parse(localStorage.getItem(KEY)||"{}")};}catch{return empty();}}
  function write(data){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){console.warn("Could not save records",e);}}
  function get(){return read();}
  function setPlayer(name){const d=read();d.player=name;write(d);return d;}
  function saveTyping(wpm,accuracy,lines){const d=read();d.bestWpm=Math.max(d.bestWpm,Number(wpm)||0);d.games++;d.history.unshift({mode:"Typing",score:`${wpm} WPM`,detail:`${accuracy}% accuracy · ${lines} lines`,date:new Date().toISOString()});d.history=d.history.slice(0,30);write(d);return d;}
  function saveQuiz(score,total,correct){const d=read();d.bestQuiz=Math.max(d.bestQuiz,Math.round(score/Math.max(total,1)*100));d.quizAttempts++;d.quizCorrect+=correct;d.games++;d.history.unshift({mode:"Quiz",score:`${Math.round(score/Math.max(total,1)*100)}%`,detail:`${correct}/${total} correct`,date:new Date().toISOString()});d.history=d.history.slice(0,30);write(d);return d;}
  function clear(){write(empty());}
  return {get,setPlayer,saveTyping,saveQuiz,clear};
})();