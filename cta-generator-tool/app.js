
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCta(){
  var action=document.getElementById('action').value.trim();
  var benefit=document.getElementById('benefit').value.trim();
  if(!action||!benefit){alert('Fill in action and benefit.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CALL TO ACTION</h3><p><b>'+action+'</b> — '+benefit+'.</p>';
  document.getElementById('out').style.display='block';
}
