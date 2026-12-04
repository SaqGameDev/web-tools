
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
  return '<label><input type="checkbox" class="hi" style="width:auto" aria-label="Inspection item: '+c+'"> '+c+'</label>';}).join('');})();
function checkInsp(){
  var boxes=document.querySelectorAll('.hi'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' checks OK ('+pct+'%)</p>'+(pct===100?'<p>Clean walkthrough — still get a professional inspection.</p>':pct>=70?'<p>Mostly fine — get the '+(boxes.length-done)+' unchecked item(s) looked at by a pro.</p>':'<p>Too many unchecked items — do not make an offer until a professional inspects it.</p>');
  document.getElementById('out').style.display='block';
}
