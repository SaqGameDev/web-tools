
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeComplaint(){
  var name=document.getElementById('name').value.trim();
  var company=document.getElementById('company').value.trim();
  var issue=document.getElementById('issue').value.trim();
  var amount=document.getElementById('amount').value;
  if(!name||!company||!issue||!amount){alert('Fill in name, company, issue and amount.');return;}
  document.getElementById('out').innerHTML='<h3>COMPLAINT LETTER (DRAFT)</h3><p>Dear '+company+',</p><p>I, <b>'+name+'</b>, complain about '+issue+'. I paid '+amount+' and ask for a full refund or a repair within 14 days.</p><p>If I hear nothing, I will take the matter further.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
