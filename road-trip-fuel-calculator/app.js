
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fuelCost(distance, mpg, pricePerGallon){return Math.round(distance/mpg*pricePerGallon*100)/100;}
function calcFuel(){
  var distance=parseFloat(document.getElementById('distance').value);
  var mpg=parseFloat(document.getElementById('mpg').value);
  var price=parseFloat(document.getElementById('price').value);
  if(isNaN(distance)||isNaN(mpg)||mpg<=0||isNaN(price)){alert('Enter a distance, an mpg and a fuel price.');return;}
  var cost=fuelCost(distance, mpg, price);
  document.getElementById('out').innerHTML='<h3>FUEL COST</h3><p>'+distance+' miles at '+mpg+' mpg uses '+(Math.round(distance/mpg*100)/100)+' gallons.</p><p>Fuel cost: <b>'+cost+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
