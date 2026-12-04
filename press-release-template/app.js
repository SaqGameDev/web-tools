
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildPress(){
  var company=document.getElementById('company').value.trim()||'Company';
  var city=document.getElementById('city').value.trim()||'';
  var headline=document.getElementById('headline').value.trim()||'Announcement';
  var news=document.getElementById('news').value.trim()||'';
  var quote=document.getElementById('quote').value.trim()||'';
  var contact=document.getElementById('contact').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">FOR IMMEDIATE RELEASE</h3>'
    +'<h3>'+headline+'</h3>'
    +'<p>'+city+' — '+company+'</p>'
    +(news?'<p>'+news+'</p>':'')
    +(quote?'<p>"'+quote+'"</p>':'')
    +'<p><b>About '+company+':</b> [add one line about the company]</p>'
    +(contact?'<p><b>Contact:</b> '+contact+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
