
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var EV=['Review the lease and local eviction law','Send the written notice to pay or leave','Keep a copy and proof of delivery','Wait out the notice period','File the eviction case in court','Serve the court papers properly','Attend the hearing with your evidence','Get the court order','Arrange the legal lockout with authorities','Recover the property and record the outcome'];
(function(){document.getElementById('items').innerHTML=EV.map(function(c){
  return '<label><input type="checkbox" class="ev" style="width:auto" aria-label="'+c+'"> '+c+'</label>';}).join('');})();
function checkEvict(){
  var boxes=document.querySelectorAll('.ev'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' steps done ('+pct+'%)</p>'+(pct===100?'Process complete — keep all records filed.':pct>=50?'Halfway — keep every notice and receipt.':'Early days — start with the law and the written notice.');
  document.getElementById('out').style.display='block';
}
