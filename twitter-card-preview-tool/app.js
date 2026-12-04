
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function twitterCard(title, desc, handle){
  return {title:title, desc:desc, handle:handle};
}
function showTwitterCard(){
  var title=document.getElementById('title').value.trim();
  var desc=document.getElementById('desc').value.trim();
  var handle=document.getElementById('handle').value.trim();
  if(!title||!desc||!handle){alert('Fill in title, description and handle.');return;}
  var card=twitterCard(title, desc, handle);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">X CARD PREVIEW</h3><p><b>'+card.title+'</b> — '+card.handle+'</p><p>'+card.desc+'</p>';
  document.getElementById('out').style.display='block';
}
