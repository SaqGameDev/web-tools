
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function burnoutScore(done, total){return Math.round(done/total*100);}
function showBurnout(){
  var boxes=document.querySelectorAll('.bo');
  var done=0; boxes.forEach(function(b){if(b.checked)done++;});
  var total=boxes.length;
  var level=done<=2?'Low — keep an eye on it.':(done<=5?'Medium — take rest seriously.':'High — talk to someone and rest now.');
  document.getElementById('out').innerHTML='<h3>BURNOUT SELF CHECK</h3><p style="font-size:26px">'+done+' of '+total+' signs — '+burnoutScore(done, total)+'%.</p><p>'+level+'</p>';
  document.getElementById('out').style.display='block';
}
