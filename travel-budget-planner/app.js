
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function travelTotal(flights, stays, food, fun){return flights+stays+food+fun;}
function calcTravelBudget(){
  var flights=parseFloat(document.getElementById('flights').value)||0;
  var stays=parseFloat(document.getElementById('stays').value)||0;
  var food=parseFloat(document.getElementById('food').value)||0;
  var fun=parseFloat(document.getElementById('fun').value)||0;
  var total=travelTotal(flights, stays, food, fun);
  document.getElementById('out').innerHTML='<h3>TRAVEL BUDGET</h3><p>Flights '+flights+' + stays '+stays+' + food '+food+' + fun '+fun+' = <b>'+total+'</b>.</p><p>With a 10% buffer: <b>'+Math.round(total*1.1*100)/100+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
