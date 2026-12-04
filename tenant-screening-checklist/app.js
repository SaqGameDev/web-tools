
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
  return '<label><input type="checkbox" class="ts" style="width:auto" aria-label="Screening check: '+c+'"> '+c+'</label>';}).join('');})();
function checkTenant(){
  var boxes=document.querySelectorAll('.ts'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' checks done ('+pct+'%)</p>'+(pct===100?'<p>Fully screened — decide on the facts.</p>':pct>=70?'<p>Mostly screened — finish the missing '+(boxes.length-done)+' check(s) before you decide.</p>':'<p>Too many checks skipped — do not accept this tenant until screening is complete.</p>');
  document.getElementById('out').style.display='block';
}
