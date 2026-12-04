
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var REFI=['Check your credit score','Compare current rate with new rate','Work out the break-even month','Gather pay stubs and tax returns','Get quotes from 3 lenders','Pick a lender and lock the rate','Home appraisal','Review the closing disclosure','Sign and close','Confirm the old loan is paid off'];
(function(){document.getElementById('items').innerHTML=REFI.map(function(c){
  return '<label><input type="checkbox" class="rf" style="width:auto" aria-label="Refinance step: '+c+'"> '+c+'</label>';}).join('');})();
function checkRefi(){
  var boxes=document.querySelectorAll('.rf'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' steps done ('+pct+'%)</p>'+(pct===100?'Refinance complete — check the first new statement carefully.':pct>=50?'Halfway — keep going in order.':'Early days — start with your rate comparison and break-even.');
  document.getElementById('out').style.display='block';
}
