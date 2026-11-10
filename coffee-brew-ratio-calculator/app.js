
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function coffeeGrams(waterMl, ratio){return Math.round(waterMl/ratio*10)/10;}
function calcCoffee(){
  var water=parseFloat(document.getElementById('water').value);
  var ratio=parseFloat(document.getElementById('ratio').value);
  if(isNaN(water)||isNaN(ratio)||ratio<=0){alert('Enter water and a ratio.');return;}
  var grams=coffeeGrams(water, ratio);
  document.getElementById('out').innerHTML='<h3>COFFEE — 1:'+ratio+'</h3><p>'+water+' ml of water needs <b>'+grams+' g</b> of coffee.</p>';
  document.getElementById('out').style.display='block';
}
