
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CAPITALS={Pakistan:'Islamabad', France:'Paris', Japan:'Tokyo', Egypt:'Cairo', Brazil:'Brasilia', Canada:'Ottawa', Australia:'Canberra', India:'New Delhi', Turkey:'Ankara', Italy:'Rome'};
function capitalOf(country){return CAPITALS[country];}
function geoScore(answers){var correct=['Islamabad','Paris','Tokyo']; var n=0; answers.forEach(function(a,i){if(String(a).trim().toLowerCase()===correct[i].toLowerCase())n++;}); return n;}
function checkGeo(){
  var n=geoScore([document.getElementById('a1').value, document.getElementById('a2').value, document.getElementById('a3').value]);
  document.getElementById('out').innerHTML='<h3>GEOGRAPHY QUIZ</h3><p style="font-size:24px">You got <b>'+n+' of 3</b> right.</p><p>Answers: Pakistan = Islamabad, France = Paris, Japan = Tokyo.</p>';
  document.getElementById('out').style.display='block';
}
