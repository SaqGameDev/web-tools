
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadSickDays(){try{return JSON.parse(localStorage.getItem('wt_sickdays')||'[]');}catch(e){return [];}}
function countSickDays(){return loadSickDays().length;}
function addSickDay(){
  var date=document.getElementById('date').value;
  var reason=document.getElementById('reason').value.trim();
  if(!date||!reason){alert('Fill in date and reason.');return;}
  var list=loadSickDays(); list.push({date:date, reason:reason});
  localStorage.setItem('wt_sickdays', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SICK DAY LOG</h3><p>'+list.length+' sick day(s) logged.</p><p>Latest: '+date+' — '+reason+'.</p>';
  document.getElementById('out').style.display='block';
}
