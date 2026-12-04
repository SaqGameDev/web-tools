
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pizzaDough(pizzas, gramsEach){var total=pizzas*gramsEach; return {flour:Math.round(total*0.6), water:Math.round(total*0.6*0.6), yeast:Math.round(total*0.6*0.01*10)/10};}
function calcPizzaDough(){
  var pizzas=parseInt(document.getElementById('pizzas').value,10);
  var perPizza=parseFloat(document.getElementById('perPizza').value);
  if(isNaN(pizzas)||isNaN(perPizza)){alert('Enter pizzas and dough per pizza.');return;}
  var d=pizzaDough(pizzas, perPizza);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PIZZA DOUGH — '+pizzas+' pizza(s)</h3><p>Flour: <b>'+d.flour+' g</b>.</p><p>Water: <b>'+d.water+' g</b>.</p><p>Yeast: <b>'+d.yeast+' g</b>. Salt: about '+(Math.round(d.flour*0.02))+' g.</p>';
  document.getElementById('out').style.display='block';
}
