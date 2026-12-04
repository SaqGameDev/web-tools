
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function paintLitres(area, coats, coverage){return Math.ceil(area*coats/coverage*10)/10;}
function calcPaint(){
  var area=parseFloat(document.getElementById('area').value);
  var coats=parseFloat(document.getElementById('coats').value);
  var coverage=parseFloat(document.getElementById('coverage').value);
  if(isNaN(area)||isNaN(coats)||isNaN(coverage)||coverage<=0){alert('Enter an area, coats and coverage.');return;}
  var litres=paintLitres(area, coats, coverage);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PAINT QUANTITY</h3><p>'+area+' m², '+coats+' coats at '+coverage+' m² per litre = <b>'+litres+' litres</b>.</p>';
  document.getElementById('out').style.display='block';
}
