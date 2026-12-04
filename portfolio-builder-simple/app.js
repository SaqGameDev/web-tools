
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadProjects(){try{return JSON.parse(localStorage.getItem('wt_portfolio')||'[]');}catch(e){return [];}}
function countProjects(){return loadProjects().length;}
function addProject(){
  var title=document.getElementById('title').value.trim();
  var link=document.getElementById('link').value.trim();
  var description=document.getElementById('description').value.trim();
  if(!title||!link){alert('Fill in project title and link.');return;}
  var list=loadProjects(); list.push({title:title, link:link, description:description});
  localStorage.setItem('wt_portfolio', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>PORTFOLIO</h3><p style="font-size:24px">'+list.length+' project(s) in your portfolio.</p><p>Latest: '+title+' — '+description+'.</p>';
  document.getElementById('out').style.display='block';
}
