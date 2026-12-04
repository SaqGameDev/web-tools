
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildInvitation(){
  var p1=document.getElementById('p1').value.trim()||'Partner 1';
  var p2=document.getElementById('p2').value.trim()||'Partner 2';
  var date=document.getElementById('date').value||'';
  var venue=document.getElementById('venue').value.trim()||'';
  var color=document.getElementById('color').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEDDING INVITATION</h3>'
    +'<div style="border:4px double '+color+';border-radius:8px;padding:32px;max-width:420px;text-align:center">'
    +'<p>Together with their families</p>'
    +'<p style="font-size:26px;font-weight:bold;margin:8px 0">'+p1+' &amp; '+p2+'</p>'
    +'<p>request the honour of your presence at their wedding</p>'
    +(date?'<p><b>'+date+'</b></p>':'')
    +(venue?'<p>'+venue+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
