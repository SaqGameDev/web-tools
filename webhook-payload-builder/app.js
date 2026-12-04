
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildWebhookPayload(event, id, email){
  return JSON.stringify({event:event, id:id, email:email}, null, 2);
}
function buildWebhookUI(){
  var event=document.getElementById('event').value.trim();
  var id=document.getElementById('id').value.trim();
  var email=document.getElementById('email').value.trim();
  if(!event||!id||!email){alert('Fill in event, record ID and email.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEBHOOK PAYLOAD</h3><pre>'+buildWebhookPayload(event, id, email)+'</pre>';
  document.getElementById('out').style.display='block';
}
