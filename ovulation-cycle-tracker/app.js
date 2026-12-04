
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCycle(){
  var v=document.getElementById('lmp').value, cycle=+document.getElementById('cycle').value||28;
  if(!v||cycle<21||cycle>35){alert('Enter a last period date and a cycle length between 21 and 35 days.');return;}
  function addDays(d,n){var x=new Date(d); x.setDate(x.getDate()+n); return x;}
  function fmt(d){return d.toISOString().slice(0,10);}
  var lmp=new Date(v);
  var ov=addDays(lmp,cycle-14), fertStart=addDays(ov,-5), fertEnd=addDays(ov,1), next=addDays(lmp,cycle);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Ovulation day: <b>'+fmt(ov)+'</b></h3>'
    +'<p>Fertile window: <b>'+fmt(fertStart)+' to '+fmt(fertEnd)+'</b></p>'
    +'<p>Next period expected: <b>'+fmt(next)+'</b></p>';
  document.getElementById('out').style.display='block';
}
