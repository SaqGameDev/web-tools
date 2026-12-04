
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeLivingWill(){
  var name=document.getElementById('name').value.trim();
  var agent=document.getElementById('agent').value.trim();
  var wishes=document.getElementById('wishes').value.trim();
  if(!name||!agent||!wishes){alert('Fill in your name, health agent and wishes.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LIVING WILL (DRAFT GUIDE)</h3><p>I, <b>'+name+'</b>, name <b>'+agent+'</b> as my health agent.</p><p>My wishes: '+wishes+'</p><p>Guide only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
