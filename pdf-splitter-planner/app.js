
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function splitPlan(total, per){
  var parts=[];
  for(var start=1;start<=total;start+=per){
    var end=Math.min(start+per-1, total);
    parts.push(start+'-'+end);
  }
  return parts;
}
function makeSplitPlan(){
  var total=parseInt(document.getElementById('total').value,10);
  var per=parseInt(document.getElementById('per').value,10);
  if(isNaN(total)||isNaN(per)||total<1||per<1){alert('Fill in total pages and pages per part.');return;}
  var parts=splitPlan(total, per);
  document.getElementById('out').innerHTML='<h3>SPLIT PLAN</h3><p style="font-size:24px">'+parts.length+' part(s): '+parts.join(', ')+'.</p>';
  document.getElementById('out').style.display='block';
}
