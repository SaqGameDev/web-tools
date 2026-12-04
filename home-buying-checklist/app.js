
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BUY=['Check your credit and budget','Get pre-approved for a mortgage','Find an agent you trust','Tour homes and shortlist','Make an offer','Home inspection','Appraisal','Review the title and insurance','Final walkthrough','Sign at closing and get the keys'];
(function(){document.getElementById('items').innerHTML=BUY.map(function(c){
  return '<label><input type="checkbox" class="hb" style="width:auto" aria-label="'+c+'"> '+c+'</label>';}).join('');})();
function checkBuy(){
  var boxes=document.querySelectorAll('.hb'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' steps done ('+pct+'%)</p>'+(pct===100?'You are ready to close — congratulations.':pct>=50?'Halfway there — keep going in order.':'Early days — start with budget and pre-approval.');
  document.getElementById('out').style.display='block';
}
