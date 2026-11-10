
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SCR=['Application form completed','ID checked','Income verified — at least 3× the rent','Credit check done','Previous landlord reference','Employer reference','Eviction history checked','Rental history checked','Right to rent / legal status checked','All adults on the application'];
(function(){document.getElementById('items').innerHTML=SCR.map(function(c){
  return '<label><input type="checkbox" class="ts" style="width:auto"> '+c+'</label>';}).join('');})();
function checkTenant(){
  var boxes=document.querySelectorAll('.ts'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<b>'+done+' of '+boxes.length+' checks done ('+pct+'%)</b><br>'+(pct===100?'Fully screened — decide on the facts.':pct>=70?'Mostly screened — finish the missing '+(boxes.length-done)+' check(s) before you decide.':'Too many checks skipped — do not accept this tenant until screening is complete.');
  document.getElementById('out').style.display='block';
}
