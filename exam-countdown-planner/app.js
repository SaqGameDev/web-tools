
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(n,mn,mx){return n.toLocaleString('en-US',{minimumFractionDigits:mn,maximumFractionDigits:mx});}
function planExam(){
  var exam=document.getElementById('exam').value.trim()||'Exam';
  var d=document.getElementById('date').value, hours=+document.getElementById('hours').value||0;
  if(!d||!hours){alert('Enter an exam date and study hours.');return;}
  var days=Math.ceil((new Date(d+'T00:00:00')-new Date())/86400000);
  if(days<=0){alert('Pick a future exam date.');return;}
  var perDay=(hours/days).toFixed(1);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+exam+' — '+days+' day(s) left</h3><p>Study <b>'+perDay+' hours a day</b> to cover '+m(hours,0,0)+' hours ('+Math.floor(hours/days)+'h '+(Math.round((hours/days%1)*60))+'m a day, roughly).</p>';
  document.getElementById('out').style.display='block';
}
