
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildWeddingSpeech(){
  var role=document.getElementById('role').value;
  var couple=document.getElementById('couple').value.trim()||'the couple';
  var memory=document.getElementById('memory').value.trim();
  var quality=document.getElementById('quality').value.trim();
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">WEDDING SPEECH — '+role+'</h3>'
    +'<p>Good evening, everyone. As the '+role.toLowerCase()+', I am honoured to speak about '+couple+'.</p>'
    +(memory?'<p>I will never forget '+memory+'.</p>':'')
    +(quality?'<p>What I admire most about them is '+quality+'.</p>':'')
    +'<p>So please raise your glasses to '+couple+' — may your life together be as wonderful as today.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
