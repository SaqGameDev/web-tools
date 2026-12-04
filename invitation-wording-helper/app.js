
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildInvite(){
  var event=document.getElementById('event').value.trim()||'an event';
  var host=document.getElementById('host').value.trim()||'us';
  var date=document.getElementById('date').value||'';
  var venue=document.getElementById('venue').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">INVITATION — '+event+'</h3>'
    +'<p>You are warmly invited to '+event+'.</p>'
    +'<p>Hosted by '+host+(date?', on '+date:'')+(venue?', at '+venue:'')+'.</p>'
    +'<p>We would love to see you there. Please let us know if you can come.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
