
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function showCard(){
  var child=document.getElementById('child').value.trim();
  var phone=document.getElementById('phone').value.trim();
  if(!child||!phone){alert('Enter a child name and a parent phone.');return;}
  var medical=document.getElementById('medical').value.trim();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EMERGENCY CONTACT CARD</h3><p>Child: <b>'+child+'</b>.</p><p>Parent phone: <b>'+phone+'</b>.</p><p>Medical notes: '+(medical||'none')+'.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
