
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function abWinner(ctrA, ctrB){return ctrA>=ctrB?'A':'B';}
function planTest(){
  var a=document.getElementById('titleA').value.trim()||'Thumbnail A';
  var b=document.getElementById('titleB').value.trim()||'Thumbnail B';
  var ctrA=parseFloat(document.getElementById('ctrA').value);
  var ctrB=parseFloat(document.getElementById('ctrB').value);
  if(isNaN(ctrA)||isNaN(ctrB)){alert('Enter an expected CTR for both.');return;}
  var w=abWinner(ctrA, ctrB);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">A/B TEST PLAN</h3><p>A: '+a+' — '+ctrA+'%</p><p>B: '+b+' — '+ctrB+'%</p><p>Test Thumbnail '+w+' first — it has the higher expected CTR.</p>';
  document.getElementById('out').style.display='block';
}
