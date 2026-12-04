
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeHoa(){
  var homeowner=document.getElementById('homeowner').value.trim();
  var hoa=document.getElementById('hoa').value.trim();
  var issue=document.getElementById('issue').value.trim();
  if(!homeowner||!hoa||!issue){alert('Fill in homeowner, HOA and dispute.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">HOA DISPUTE LETTER (DRAFT)</h3><p>Dear '+hoa+',</p><p>I, <b>'+homeowner+'</b>, dispute '+issue+'. Please review it and reply in writing within 14 days.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
