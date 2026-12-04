
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TEA={green:{temp:80, mins:2}, black:{temp:100, mins:4}, white:{temp:80, mins:3}, herbal:{temp:100, mins:5}, oolong:{temp:90, mins:3}};
function teaBrew(tea){return TEA[tea];}
function showTea(){
  var tea=document.getElementById('tea').value;
  var b=teaBrew(tea);
  document.getElementById('out').innerHTML='<h3>TEA — '+tea+'</h3><p style="font-size:24px">Water: <b>'+b.temp+'°C</b>.</p><p>Steep: <b>'+b.mins+' minute(s)</b>.</p>';
  document.getElementById('out').style.display='block';
}
