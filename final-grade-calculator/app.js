
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function neededScore(current, weight, target){return Math.round(((target-current*(1-weight/100))/(weight/100))*100)/100;}
function calcFinal(){
  var current=parseFloat(document.getElementById('current').value);
  var weight=parseFloat(document.getElementById('weight').value);
  var desired=parseFloat(document.getElementById('desired').value);
  if(isNaN(current)||isNaN(weight)||isNaN(desired)||weight<=0||weight>=100){alert('Enter a current grade, a final weight under 100 and a desired grade.');return;}
  var need=neededScore(current, weight, desired);
  document.getElementById('out').innerHTML='<h3>FINAL GRADE</h3><p style="font-size:26px">To reach '+desired+'% with the final worth '+weight+'%, you need <b>'+need+'%</b> on the final.</p><p>'+(need>100?'That is over 100% — the target is not reachable on the final alone.':need<0?'You have already passed — the final cannot pull you below the target.':'Go for it.')+'</p>';
  document.getElementById('out').style.display='block';
}
