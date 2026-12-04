
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadApps(){try{return JSON.parse(localStorage.getItem('wt_jobapps')||'[]');}catch(e){return [];}}
function countApps(){return loadApps().length;}
function addApplication(){
  var company=document.getElementById('company').value.trim();
  var role=document.getElementById('role').value.trim();
  var status=document.getElementById('status').value;
  if(!company||!role){alert('Fill in company and role.');return;}
  var apps=loadApps(); apps.push({company:company, role:role, status:status});
  localStorage.setItem('wt_jobapps', JSON.stringify(apps));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">APPLICATIONS</h3><p>'+apps.length+' application(s) tracked.</p><p>Latest: '+company+' — '+role+' ('+status+').</p>';
  document.getElementById('out').style.display='block';
}
