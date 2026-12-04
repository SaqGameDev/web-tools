
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cookieText(name, email){
  return name+' uses cookies to keep you signed in and to count visits. You can accept or refuse non-essential cookies. Questions? Write to '+email+'.';
}
function makeCookieText(){
  var name=document.getElementById('name').value.trim();
  var email=document.getElementById('email').value.trim();
  if(!name||!email){alert('Fill in site name and contact email.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COOKIE CONSENT TEXT</h3><p>'+cookieText(name, email)+'</p>';
  document.getElementById('out').style.display='block';
}
