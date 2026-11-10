
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function marinadeFor(weightG){return {acid:Math.round(weightG*0.12), oil:Math.round(weightG*0.24)};}
function buildMarinade(){
  var weight=parseFloat(document.getElementById('weight').value);
  if(isNaN(weight)||weight<=0){alert('Enter a meat weight.');return;}
  var m=marinadeFor(weight);
  document.getElementById('out').innerHTML='<h3>MARINADE — '+weight+' g meat</h3><p>Acid (lemon juice or vinegar): <b>'+m.acid+' ml</b>.</p><p>Oil: <b>'+m.oil+' ml</b>.</p><p>Plus salt, garlic and your spices — marinate 2 to 4 hours.</p>';
  document.getElementById('out').style.display='block';
}
