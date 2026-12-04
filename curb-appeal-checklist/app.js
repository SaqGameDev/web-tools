
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CURB=['Mow and edge the lawn','Trim bushes and trees','Pressure wash driveway and walkway','Repaint or clean the front door','New house numbers and mailbox','Fix cracked walkway or steps','Plant flowers by the entrance','Clean windows outside','Remove clutter from the yard','Outdoor lighting works'];
(function(){document.getElementById('items').innerHTML=CURB.map(function(c){
  return '<label><input type="checkbox" class="ca" style="width:auto" aria-label="Curb appeal item: '+c+'"> '+c+'</label>';}).join('');})();
function checkCurb(){
  var boxes=document.querySelectorAll('.ca'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' fixes done ('+pct+'%)</p><p>'+(pct===100?'Front door ready — first impressions sorted.':pct>=70?'Nearly there — finish the last few.':'Start with the lawn, door and walkway — they matter most.')+'</p>';
  document.getElementById('out').style.display='block';
}
