
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeDailyPlan(){
  var date=document.getElementById('date').value;
  var apps=parseInt(document.getElementById('apps').value,10);
  var followups=parseInt(document.getElementById('followups').value,10);
  if(!date||isNaN(apps)||isNaN(followups)){alert('Fill in date, applications and follow-ups.');return;}
  document.getElementById('out').innerHTML='<h3>JOB SEARCH PLAN — '+date+'</h3><p>Send '+apps+' applications and do '+followups+' follow-ups today.</p><p style="font-size:24px">Total actions: <b>'+(apps+followups)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
