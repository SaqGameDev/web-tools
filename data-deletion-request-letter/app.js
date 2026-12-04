
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function deletionLetter(company, name){
  return 'Dear '+company+',\n\nI am writing to ask you to delete my personal data from your systems.\n\nMy name is '+name+'. Please confirm once the deletion is complete.\n\nThank you,\n'+name;
}
function buildDeletionLetter(){
  var company=document.getElementById('company').value.trim();
  var name=document.getElementById('name').value.trim();
  if(!company||!name){alert('Fill in the company and your name.');return;}
  var letter=deletionLetter(company, name);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DATA DELETION REQUEST</h3><p>'+letter.replace(/\n/g, '<br>')+'</p>';
  document.getElementById('out').style.display='block';
}
