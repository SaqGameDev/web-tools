
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildLesson(){
  var subject=document.getElementById('subject').value.trim()||'Subject';
  var grade=document.getElementById('grade').value.trim()||'';
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var objective=document.getElementById('objective').value.trim()||'';
  var a1=document.getElementById('a1').value.trim(), a2=document.getElementById('a2').value.trim();
  var check=document.getElementById('check').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">LESSON PLAN — '+subject+' '+grade+': '+topic+'</h3>'
    +(objective?'<p><b>Objective:</b> '+objective+'</p>':'')
    +(a1?'<p><b>Activity 1:</b> '+a1+'</p>':'')
    +(a2?'<p><b>Activity 2:</b> '+a2+'</p>':'')
    +(check?'<p><b>Check understanding:</b> '+check+'</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
