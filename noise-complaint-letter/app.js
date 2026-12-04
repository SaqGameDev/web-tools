
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeNoise(){
  var name=document.getElementById('name').value.trim();
  var neighbour=document.getElementById('neighbour').value.trim();
  var issue=document.getElementById('issue').value.trim();
  if(!name||!neighbour||!issue){alert('Fill in your name, neighbour and issue.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">NOISE COMPLAINT LETTER (DRAFT)</h3><p>Dear '+neighbour+',</p><p>I, <b>'+name+'</b>, write about '+issue+'. Please keep noise down after 10pm.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
