
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadClients(){try{return JSON.parse(localStorage.getItem('wt_freelanceclients')||'[]');}catch(e){return [];}}
function countClients(){return loadClients().length;}
function addFreelanceClient(){
  var name=document.getElementById('name').value.trim();
  var followup=document.getElementById('followup').value;
  var notes=document.getElementById('notes').value.trim();
  if(!name||!followup){alert('Fill in client name and next follow-up date.');return;}
  var list=loadClients(); list.push({name:name, followup:followup, notes:notes});
  localStorage.setItem('wt_freelanceclients', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>FREELANCE CLIENTS</h3><p style="font-size:24px">'+list.length+' client(s) tracked.</p><p>Latest: '+name+' — follow up '+followup+'.</p>';
  document.getElementById('out').style.display='block';
}
