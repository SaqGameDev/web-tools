
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadProjects(){try{return JSON.parse(localStorage.getItem('wt_freelanceprojects')||'[]');}catch(e){return [];}}
function countProjects(){return loadProjects().length;}
function addFreelanceProject(){
  var project=document.getElementById('project').value.trim();
  var client=document.getElementById('client').value.trim();
  var status=document.getElementById('status').value;
  if(!project||!client){alert('Fill in project and client.');return;}
  var list=loadProjects(); list.push({project:project, client:client, status:status});
  localStorage.setItem('wt_freelanceprojects', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>FREELANCE PROJECTS</h3><p style="font-size:24px">'+list.length+' project(s) tracked.</p><p>Latest: '+project+' for '+client+' ('+status+').</p>';
  document.getElementById('out').style.display='block';
}
