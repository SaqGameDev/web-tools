
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ogPreview(title, desc, image){
  return {title:title, desc:desc, image:image};
}
function showOgPreview(){
  var title=document.getElementById('title').value.trim();
  var desc=document.getElementById('desc').value.trim();
  var image=document.getElementById('image').value.trim();
  if(!title||!desc||!image){alert('Fill in title, description and image URL.');return;}
  var card=ogPreview(title, desc, image);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">OPEN GRAPH PREVIEW</h3><p><b>'+card.title+'</b></p><p>'+card.desc+'</p><p><img src="'+card.image+'" alt="Preview image" style="max-width:100%"></p>';
  document.getElementById('out').style.display='block';
}
