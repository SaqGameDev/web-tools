
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function theoryScore(answers){var correct=['4','1','E']; var n=0; answers.forEach(function(a,i){if(String(a).trim().toLowerCase()===correct[i].toLowerCase())n++;}); return n;}
function checkTheory(){
  var n=theoryScore([document.getElementById('a1').value, document.getElementById('a2').value, document.getElementById('a3').value]);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MUSIC THEORY QUIZ</h3><p>You got <b>'+n+' of 3</b> right.</p><p>Answers: 4/4 has 4 beats, G major has 1 sharp, first line of treble clef is E.</p>';
  document.getElementById('out').style.display='block';
}
