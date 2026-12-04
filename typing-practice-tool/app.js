
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function accuracy(typed, target){var n=0; for(var i=0;i<Math.min(typed.length, target.length);i++){if(typed[i]===target[i])n++;} return Math.round(n/target.length*100);}
function checkTyping(){
  var typed=document.getElementById('typed').value;
  var target='Practice makes perfect when the fingers know the way.';
  if(!typed){alert('Type the line first.');return;}
  var acc=accuracy(typed, target);
  document.getElementById('out').innerHTML='<h3>TYPING PRACTICE</h3><p style="font-size:26px">Accuracy: <b>'+acc+'%</b>.</p><p>'+(acc===100?'Perfect! Try a longer line.':acc>=90?'Nearly there — check the letters you missed.':'Keep practising — slow down and watch the keys.')+'</p>';
  document.getElementById('out').style.display='block';
}
