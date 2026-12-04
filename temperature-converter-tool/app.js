
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cToF(c){return Math.round((c*9/5+32)*10)/10;}
function showTemp(){
  var c=parseFloat(document.getElementById('c').value);
  if(isNaN(c)){alert('Enter a temperature in Celsius.');return;}
  document.getElementById('out').innerHTML='<h3>TEMPERATURE</h3><p style="font-size:24px">'+c+' C = <b>'+cToF(c)+' F</b>.</p>';
  document.getElementById('out').style.display='block';
}
