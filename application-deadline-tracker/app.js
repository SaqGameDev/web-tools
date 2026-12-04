
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysUntil(todayStr, dateStr){return Math.round((new Date(dateStr)-new Date(todayStr))/86400000);}
function loadDeadlines(){try{return JSON.parse(localStorage.getItem('wt_deadlines')||'[]');}catch(e){return [];}}
function countDeadlines(){return loadDeadlines().length;}
function addDeadline(){
  var company=document.getElementById('company').value.trim();
  var role=document.getElementById('role').value.trim();
  var deadline=document.getElementById('deadline').value;
  if(!company||!role||!deadline){alert('Fill in company, role and deadline.');return;}
  var list=loadDeadlines(); list.push({company:company, role:role, deadline:deadline});
  localStorage.setItem('wt_deadlines', JSON.stringify(list));
  var today=new Date().toISOString().slice(0,10);
  document.getElementById('out').innerHTML='<h3>APPLICATION DEADLINES</h3><p style="font-size:24px">'+list.length+' deadline(s) tracked.</p><p>Latest: '+company+' — '+role+', due '+deadline+' ('+daysUntil(today, deadline)+' days left).</p>';
  document.getElementById('out').style.display='block';
}
