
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
function countryOf(capital){var k=Object.keys(CAPITALS).find(function(c){return CAPITALS[c].toLowerCase()===capital.toLowerCase();}); return k||null;}
function checkCapital(){
  var country=document.getElementById('country').value;
  var answer=document.getElementById('answer').value.trim();
  if(!answer){alert('Enter a capital.');return;}
  var correct=capitalOf(country);
  document.getElementById('out').innerHTML='<h3>CAPITAL CITIES</h3><p style="font-size:24px">The capital of '+country+' is <b>'+correct+'</b>.</p><p>'+(answer.toLowerCase()===correct.toLowerCase()?'Correct! Well done.':'Not yet — the answer is '+correct+'.')+'</p>';
  document.getElementById('out').style.display='block';
}
