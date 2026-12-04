
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeThankYou(){
  var name=document.getElementById('name').value.trim();
  var interviewer=document.getElementById('interviewer').value.trim();
  var company=document.getElementById('company').value.trim();
  var role=document.getElementById('role').value.trim();
  if(!name||!interviewer||!company||!role){alert('Fill in name, interviewer, company and role.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">THANK YOU NOTE (DRAFT)</h3><p>Dear '+interviewer+',</p><p>Thank you for interviewing me for the '+role+' role at '+company+'. I enjoyed our talk and I am keen to join your team.</p><p>Best wishes, '+name+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
