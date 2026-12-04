
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DPA=['Check if you are a first-time buyer','Check income limits for your area','Search state down-payment programs','Search city and county programs','Ask your lender about grants','Gather tax returns and pay stubs','Complete a homebuyer education course','Apply before you make an offer','Get the approval letter in writing','Confirm the funds at closing'];
(function(){document.getElementById('items').innerHTML=DPA.map(function(c){
  return '<label><input type="checkbox" class="dp" style="width:auto" aria-label="Down payment step: '+c+'"> '+c+'</label>';}).join('');})();
function checkDPA(){
  var boxes=document.querySelectorAll('.dp'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">'+done+' of '+boxes.length+' steps done ('+pct+'%)</p><p>'+(pct===100?'All set — assistance secured before you offer.':pct>=50?'Halfway — keep going before you make an offer.':'Start with eligibility and the local program search.')+'</p>';
  document.getElementById('out').style.display='block';
}
