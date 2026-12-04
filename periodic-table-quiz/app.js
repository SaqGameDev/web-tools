
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function periodicScore(answers){var correct=['O','6','Au']; var n=0; answers.forEach(function(a,i){if(String(a).trim().toLowerCase()===String(correct[i]).toLowerCase())n++;}); return n;}
function checkPeriodic(){
  var a1=document.getElementById('a1').value, a2=document.getElementById('a2').value, a3=document.getElementById('a3').value;
  var n=periodicScore([a1, a2, a3]);
  document.getElementById('out').innerHTML='<h3>PERIODIC TABLE QUIZ</h3><p style="font-size:24px">You got <b>'+n+' of 3</b> right.</p><p>Answers: Oxygen = O, Carbon = 6, Gold = Au.</p>';
  document.getElementById('out').style.display='block';
}
