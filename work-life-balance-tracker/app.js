
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function workShare(work, rest){return Math.round(work/(work+rest)*100);}
function showBalance(){
  var work=parseFloat(document.getElementById('work').value);
  var rest=parseFloat(document.getElementById('rest').value);
  if(isNaN(work)||isNaN(rest)||work+rest===0){alert('Fill in work and rest hours.');return;}
  document.getElementById('out').innerHTML='<h3>WORK LIFE BALANCE</h3><p style="font-size:26px">Work takes <b>'+workShare(work, rest)+'%</b> of your waking day ('+work+' work, '+rest+' rest).</p><p>Aim for under 50% work.</p>';
  document.getElementById('out').style.display='block';
}
