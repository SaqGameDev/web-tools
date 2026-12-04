
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCoverLetter(){
  var name=document.getElementById('name').value.trim();
  var role=document.getElementById('role').value.trim();
  var company=document.getElementById('company').value.trim();
  var skill=document.getElementById('skill').value.trim();
  if(!name||!role||!company||!skill){alert('Fill in name, role, company and key skill.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COVER LETTER (DRAFT)</h3><p>Dear '+company+' hiring team,</p><p>I, <b>'+name+'</b>, apply for the '+role+' role. My key skill is '+skill+', and I want to bring it to your team.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
