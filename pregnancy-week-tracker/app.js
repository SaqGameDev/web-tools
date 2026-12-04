
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function weeksRemaining(today, dueDate){var days=Math.round((new Date(dueDate)-new Date(today))/86400000); return Math.round(days/7);}
function showPregnancy(){
  var due=document.getElementById('due').value;
  if(!due){alert('Enter a due date.');return;}
  var today=new Date().toISOString().slice(0,10);
  var left=weeksRemaining(today, due);
  var week=Math.max(1, 40-left);
  var size=week<12?'a poppy seed':week<20?'an avocado':week<28?'a cauliflower':week<36?'a watermelon':'a baby, nearly there';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PREGNANCY — week '+week+' of 40</h3><p>About <b>'+left+' week(s)</b> to the due date ('+due+').</p><p>About the size of '+size+'.</p>';
  document.getElementById('out').style.display='block';
}
