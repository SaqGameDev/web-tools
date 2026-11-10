
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcMove(){
  var hours=+document.getElementById('hours').value||0, rate=+document.getElementById('rate').value||0;
  var truck=+document.getElementById('truck').value||0, boxes=+document.getElementById('boxes').value||0;
  var dep=+document.getElementById('dep').value||0, other=+document.getElementById('other').value||0;
  var movers=hours*rate, total=movers+truck+boxes+dep+other;
  document.getElementById('out').innerHTML='Movers: $'+movers.toLocaleString()+' ('+hours+'h × $'+rate+')<br>Truck: $'+truck.toLocaleString()+'<br>Boxes & packing: $'+boxes.toLocaleString()+'<br>Deposits & fees: $'+dep.toLocaleString()+'<br>Other: $'+other.toLocaleString()+'<br><b>Moving total: $'+total.toLocaleString()+'</b>';
  document.getElementById('out').style.display='block';
}
