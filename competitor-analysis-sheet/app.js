
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCompetitorSheet(){
  var yours=document.getElementById('yours').value.trim();
  var competitor=document.getElementById('competitor').value.trim();
  var strength=document.getElementById('strength').value.trim();
  var weakness=document.getElementById('weakness').value.trim();
  if(!yours||!competitor||!strength||!weakness){alert('Fill in all fields.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COMPETITOR ANALYSIS</h3><p><b>'+yours+'</b> vs <b>'+competitor+'</b>.</p><p>Their strength: '+strength+'. Their weakness: '+weakness+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
