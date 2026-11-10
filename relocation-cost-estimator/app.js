
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function relocationTotal(list){return Math.round(list.reduce(function(a,b){return a+b;},0)*100)/100;}
function makeRelocation(){
  var moving=parseFloat(document.getElementById('moving').value);
  var deposit=parseFloat(document.getElementById('deposit').value);
  var rent=parseFloat(document.getElementById('rent').value);
  var other=parseFloat(document.getElementById('other').value);
  if(isNaN(moving)||isNaN(deposit)||isNaN(rent)||isNaN(other)){alert('Fill in all four costs.');return;}
  document.getElementById('out').innerHTML='<h3>RELOCATION COST</h3><p>Moving: '+moving+'. Deposit: '+deposit+'. First month: '+rent+'. Other: '+other+'. Total: <b>'+relocationTotal([moving, deposit, rent, other])+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
