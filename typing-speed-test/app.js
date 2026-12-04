
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function wpm(chars, seconds){return Math.round(chars/5/(seconds/60));}
function calcWpm(){
  var typed=document.getElementById('typed').value;
  var seconds=parseFloat(document.getElementById('seconds').value);
  if(!typed||!seconds){alert('Type the passage and enter the seconds.');return;}
  var target='The quick brown fox jumps over the lazy dog near the river bank.';
  var correct=0;
  for(var i=0;i<Math.min(typed.length, target.length);i++){if(typed[i]===target[i])correct++;}
  var acc=Math.round(correct/target.length*100);
  document.getElementById('out').innerHTML='<h3>TYPING SPEED</h3><p style="font-size:24px">'+wpm(typed.length, seconds)+' words per minute.</p><p>Accuracy: '+acc+'%.</p>';
  document.getElementById('out').style.display='block';
}
