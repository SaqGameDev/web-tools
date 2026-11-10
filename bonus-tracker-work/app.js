
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function totalBonuses(list){return Math.round(list.reduce(function(a,b){return a+b;},0)*100)/100;}
function loadBonuses(){try{return JSON.parse(localStorage.getItem('wt_bonuses')||'[]');}catch(e){return [];}}
function addBonus(){
  var target=document.getElementById('target').value.trim();
  var payout=parseFloat(document.getElementById('payout').value);
  if(!target||isNaN(payout)){alert('Fill in target and payout.');return;}
  var list=loadBonuses(); list.push(payout);
  localStorage.setItem('wt_bonuses', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>BONUSES</h3><p>'+list.length+' bonus(es) — total '+totalBonuses(list)+'.</p><p>Latest: '+target+' ('+payout+').</p>';
  document.getElementById('out').style.display='block';
}
