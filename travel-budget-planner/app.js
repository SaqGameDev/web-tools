
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function travelTotal(flights, stays, food, fun){return flights+stays+food+fun;}
function calcTravelBudget(){
  var flights=parseFloat(document.getElementById('flights').value)||0;
  var stays=parseFloat(document.getElementById('stays').value)||0;
  var food=parseFloat(document.getElementById('food').value)||0;
  var fun=parseFloat(document.getElementById('fun').value)||0;
  var total=travelTotal(flights, stays, food, fun);
  document.getElementById('out').innerHTML='<h3>TRAVEL BUDGET</h3><p>Flights '+m(flights,2)+' + stays '+m(stays,2)+' + food '+m(food,2)+' + fun '+m(fun,2)+' = <b>'+m(total,2)+'</b>.</p><p style="font-size:24px">With a 10% buffer: <b>'+m(Math.round(total*1.1*100)/100,2)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
