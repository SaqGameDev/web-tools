
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gdprLetter(company, name){
  return 'Dear '+company+',\n\nUnder the GDPR, I request a copy of the personal data you hold about me.\n\nMy name is '+name+'. Please send the data within one month.\n\nThank you,\n'+name;
}
function buildGdprLetter(){
  var company=document.getElementById('company').value.trim();
  var name=document.getElementById('name').value.trim();
  if(!company||!name){alert('Fill in the company and your name.');return;}
  var letter=gdprLetter(company, name);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GDPR REQUEST LETTER</h3><p>'+letter.replace(/\n/g, '<br>')+'</p>';
  document.getElementById('out').style.display='block';
}
