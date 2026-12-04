
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function subjectScore(s){
  var score=0;
  if(s.length>=10&&s.length<=50) score+=40;
  if(/\d/.test(s)) score+=20;
  if(!/free|!!!|100%|act now/i.test(s)) score+=20;
  if(/\b(new|how|why|best|top)\b/i.test(s)) score+=20;
  return score;
}
function testSubject(){
  var s=document.getElementById('subject').value.trim();
  if(!s){alert('Fill in the subject line.');return;}
  document.getElementById('out').innerHTML='<h3>SUBJECT LINE SCORE</h3><p>'+s+'</p><p style="font-size:26px">Score: <b>'+subjectScore(s)+'</b> / 100.</p>';
  document.getElementById('out').style.display='block';
}
