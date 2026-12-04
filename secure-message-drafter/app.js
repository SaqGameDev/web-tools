
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function draftCheck(msg){
  var words=msg.trim().split(/\s+/).filter(function(w){return w.length>0;});
  var sensitive=/password|bank|account|card|pin|code|ssn|cnic/i.test(msg);
  return {words: words.length, sensitive: sensitive};
}
function checkDraft(){
  var msg=document.getElementById('msg').value.trim();
  if(!msg){alert('Type a message to check.');return;}
  var result=draftCheck(msg);
  var verdict=result.sensitive ? 'Contains sensitive words — remove them or send through a secure channel.' : 'No sensitive words spotted — still double-check before sending.';
  document.getElementById('out').innerHTML='<h3>MESSAGE DRAFT</h3><p style="font-size:24px">'+result.words+' word(s).</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
