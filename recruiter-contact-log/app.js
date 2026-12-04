
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadRecruiters(){try{return JSON.parse(localStorage.getItem('wt_recruiters')||'[]');}catch(e){return [];}}
function countRecruiters(){return loadRecruiters().length;}
function addRecruiter(){
  var recruiter=document.getElementById('recruiter').value.trim();
  var company=document.getElementById('company').value.trim();
  var note=document.getElementById('note').value.trim();
  if(!recruiter||!company){alert('Fill in recruiter and company.');return;}
  var list=loadRecruiters(); list.push({recruiter:recruiter, company:company, note:note});
  localStorage.setItem('wt_recruiters', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>RECRUITER LOG</h3><p style="font-size:24px">'+list.length+' contact(s) logged.</p><p>Latest: '+recruiter+' at '+company+'.</p>';
  document.getElementById('out').style.display='block';
}
