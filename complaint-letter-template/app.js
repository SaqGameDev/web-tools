
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildComplaint(){
  var company=document.getElementById('company').value.trim()||'the company';
  var product=document.getElementById('product').value.trim()||'the product';
  var issue=document.getElementById('issue').value.trim()||'';
  var want=document.getElementById('want').value.trim()||'';
  var name=document.getElementById('name').value.trim()||'Your Name';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">COMPLAINT LETTER</h3>'
    +'<p>Dear '+company+' Customer Service,</p>'
    +'<p>I am writing about the '+product+' I purchased from you. '+(issue?issue+'.':'')+'</p>'
    +(want?'<p>I would like '+want+'. Please respond within 14 days.</p>':'')
    +'<p>Yours sincerely,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
