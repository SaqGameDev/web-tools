
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildThanks(){
  var to=document.getElementById('to').value.trim()||'Friend';
  var what=document.getElementById('what').value.trim()||'your kindness';
  var detail=document.getElementById('detail').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">THANK YOU</h3>'
    +'<p>Dear '+to+',</p>'
    +'<p>Thank you so much for '+what+'. '+(detail?'I especially loved '+detail+'. ':'')+'It meant a lot to me.</p>'
    +'<p>With gratitude.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
