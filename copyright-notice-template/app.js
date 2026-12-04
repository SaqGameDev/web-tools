
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCopyright(){
  var author=document.getElementById('author').value.trim();
  var year=document.getElementById('year').value;
  var title=document.getElementById('title').value.trim();
  if(!author||!year||!title){alert('Fill in author, year and title.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COPYRIGHT NOTICE</h3><p>Copyright (c) '+year+' '+author+'. All rights reserved. Work: '+title+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
