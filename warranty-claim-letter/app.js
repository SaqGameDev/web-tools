
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeWarranty(){
  var name=document.getElementById('name').value.trim();
  var company=document.getElementById('company').value.trim();
  var product=document.getElementById('product').value.trim();
  var purchased=document.getElementById('purchased').value;
  var issue=document.getElementById('issue').value.trim();
  if(!name||!company||!product||!purchased||!issue){alert('Fill in all fields.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">WARRANTY CLAIM LETTER (DRAFT)</h3><p>Dear '+company+',</p><p>I, <b>'+name+'</b>, bought a '+product+' from you on '+purchased+'. It has this problem: '+issue+'.</p><p>Please repair or replace it under warranty within 14 days.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
