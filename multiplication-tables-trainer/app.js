
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function multiply(a, b){return a*b;}
function checkTimes(){
  var table=parseInt(document.getElementById('table').value,10);
  var by=parseInt(document.getElementById('by').value,10);
  var answer=parseInt(document.getElementById('answer').value,10);
  if(isNaN(by)||isNaN(answer)){alert('Enter a number to multiply by and your answer.');return;}
  var correct=multiply(table, by);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TIMES TABLES</h3><p>'+table+' x '+by+' = '+correct+'.</p><p>'+(answer===correct?'Correct! Well done.':'Not yet — the answer is '+correct+'. Try again.')+'</p>';
  document.getElementById('out').style.display='block';
}
