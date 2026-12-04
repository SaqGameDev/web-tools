
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function metaTags(title, desc, keywords){
  return '<title>'+title+'</title>\n<meta name="description" content="'+desc+'">\n<meta name="keywords" content="'+keywords+'">';
}
function makeMetaTags(){
  var title=document.getElementById('title').value.trim();
  var desc=document.getElementById('desc').value.trim();
  var keywords=document.getElementById('keywords').value.trim();
  if(!title||!desc||!keywords){alert('Fill in title, description and keywords.');return;}
  var tags=metaTags(title, desc, keywords);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">META TAGS</h3><pre>'+tags.replace(/</g,'&lt;')+'</pre>';
  document.getElementById('out').style.display='block';
}
