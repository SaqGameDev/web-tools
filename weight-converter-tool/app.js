
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function weightConvert(kg){
  return Math.round(kg*2.20462*10)/10;
}
function showWeight(){
  var kg=parseFloat(document.getElementById('kg').value);
  if(isNaN(kg)){alert('Enter a weight in kg.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEIGHT</h3><p>'+kg+' kg = <b>'+weightConvert(kg)+' lb</b>.</p>';
  document.getElementById('out').style.display='block';
}
