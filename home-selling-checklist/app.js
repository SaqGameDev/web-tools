
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SELL=['Fix what buyers will notice first','Declutter and deep clean','Price it from real sold comps','Professional photos','List on the main portals','Showings and open house','Review offers with your agent','Inspection and repairs negotiation','Appraisal','Close and hand over the keys'];
(function(){document.getElementById('items').innerHTML=SELL.map(function(c){
  return '<label><input type="checkbox" class="hs" style="width:auto" aria-label="'+c+'"> '+c+'</label>';}).join('');})();
function checkSell(){
  var boxes=document.querySelectorAll('.hs'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' steps done ('+pct+'%)</p>'+(pct===100?'Ready to close — well done.':pct>=50?'On track — keep going in order.':'Early days — start with repairs, cleaning and pricing.');
  document.getElementById('out').style.display='block';
}
