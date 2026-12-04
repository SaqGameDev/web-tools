
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildNewsletter(){
  var title=document.getElementById('title').value.trim()||'Newsletter';
  var news=document.getElementById('news').value.trim();
  var tip=document.getElementById('tip').value.trim();
  var event=document.getElementById('event').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">NEWSLETTER OUTLINE — '+title+'</h3>'
    +'<p><b>Opening:</b> greet readers and say what is inside.</p>'
    +(news?'<p><b>News:</b> '+news+'</p>':'')
    +(tip?'<p><b>Tip:</b> '+tip+'</p>':'')
    +(event?'<p><b>Event:</b> '+event+'</p>':'')
    +'<p><b>Close:</b> one clear next step for readers.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
