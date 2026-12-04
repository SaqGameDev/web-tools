
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPlan(){
  var rev=+document.getElementById('rev').value||0, cost=+document.getElementById('cost').value||0;
  var profit=rev-cost;
  document.getElementById('preview').innerHTML='<h3>ONE PAGE BUSINESS PLAN — '+document.getElementById('biz').value+'</h3>'
    +'<p><b>Problem:</b> '+document.getElementById('prob').value+'</p>'
    +'<p><b>Solution:</b> '+document.getElementById('sol').value+'</p>'
    +'<p><b>Customers:</b> '+document.getElementById('cust').value+'</p>'
    +'<p><b>Money:</b> $'+rev.toLocaleString(undefined,{maximumFractionDigits:2})+' revenue − $'+cost.toLocaleString(undefined,{maximumFractionDigits:2})+' costs</p>'
    +'<p style="font-size:24px;margin:0 0 8px"><b>$'+profit.toLocaleString(undefined,{maximumFractionDigits:2})+'/month profit</b></p>'
    +'<p><b>This year:</b> '+document.getElementById('goal').value+'</p>'
    +'<p class="muted">Review this plan every month. If the numbers change, update the plan.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
