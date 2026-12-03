
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CLAUSES=['Scope of work — exactly what is included','Price and payment schedule','Payment due date and late fees','Number of revisions included','Delivery dates and milestones','Who owns the work (IP) and when','What happens if the client cancels','What happens if you cannot deliver','Confidentiality','Which law applies'];
(function(){document.getElementById('clauses').innerHTML=CLAUSES.map(function(c,i){
  return '<label><input type="checkbox" class="cc" style="width:auto"> '+c+'</label>';}).join('');})();
function checkContract(){
  var boxes=document.querySelectorAll('.cc'), done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var pct=Math.round(done/boxes.length*100);
  var msg=pct===100?'Contract covers everything on the list — good to go.':pct>=70?'Mostly covered — add the missing '+(boxes.length-done)+' clause(s) before you sign.':'Too many gaps — do not start work until the missing clauses are added.';
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px"><b>'+done+' of '+boxes.length+' clauses covered ('+pct+'%)</b></p>'+msg;
  document.getElementById('out').style.display='block';
}
