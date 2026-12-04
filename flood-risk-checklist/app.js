
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FLOOD=['In a mapped flood zone','Near a river, lake or coast','Street has flooded before','House sits lower than the street','Basement or ground floor below street level','No flood insurance quoted yet','Neighbours mention water problems','Drainage around the house looks poor'];
(function(){document.getElementById('items').innerHTML=FLOOD.map(function(c){
  return '<label><input type="checkbox" class="fl" style="width:auto" aria-label="Flood risk item: '+c+'"> '+c+'</label>';}).join('');})();
function checkFlood(){
  var boxes=document.querySelectorAll('.fl'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var msg=done===0?'No risk signs ticked — still check the official flood map.':done<=2?'Low risk — a couple of signs to check.':done<=4?'Medium risk — get a flood insurance quote before you offer.':'High risk — expect expensive insurance and real flood danger. Think twice.';
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' risk signs</p>'+msg;
  document.getElementById('out').style.display='block';
}
