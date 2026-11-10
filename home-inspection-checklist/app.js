
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var INSP=['Roof — no missing tiles or leaks','Gutters and downspouts clear','Foundation — no big cracks','Damp or mould on walls and ceilings','Windows open, close and seal','Electrical panel and wiring look safe','Plumbing — taps, toilets, water pressure','Water heater age and condition','Heating and cooling work','Floors level, no soft spots'];
(function(){document.getElementById('items').innerHTML=INSP.map(function(c){
  return '<label><input type="checkbox" class="hi" style="width:auto"> '+c+'</label>';}).join('');})();
function checkInsp(){
  var boxes=document.querySelectorAll('.hi'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<b>'+done+' of '+boxes.length+' checks OK ('+pct+'%)</b><br>'+(pct===100?'Clean walkthrough — still get a professional inspection.':pct>=70?'Mostly fine — get the '+(boxes.length-done)+' unchecked item(s) looked at by a pro.':'Too many unchecked items — do not make an offer until a professional inspects it.');
  document.getElementById('out').style.display='block';
}
