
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
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='Movers: $'+m(movers)+' ('+hours+'h × $'+m(rate)+')<br>Truck: $'+m(truck)+'<br>Boxes & packing: $'+m(boxes)+'<br>Deposits & fees: $'+m(dep)+'<br>Other: $'+m(other)+'<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Moving total: $'+m(total)+'</p>';
  document.getElementById('out').style.display='block';
}
