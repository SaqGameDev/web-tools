
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FRENCH={cat:'chat', house:'maison', water:'eau', dog:'chien', book:'livre', school:'école', friend:'ami', sun:'soleil', bread:'pain', mother:'mère'};
function translateFr(en){return FRENCH[en.toLowerCase()];}
function frenchScore(answers){var correct=['chat','maison','eau']; var n=0; answers.forEach(function(a,i){if(String(a).trim().toLowerCase()===correct[i])n++;}); return n;}
function checkFrench(){
  var n=frenchScore([document.getElementById('a1').value, document.getElementById('a2').value, document.getElementById('a3').value]);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FRENCH VOCAB</h3><p>You got <b>'+n+' of 3</b> right.</p><p>Answers: cat = chat, house = maison, water = eau.</p>';
  document.getElementById('out').style.display='block';
}
