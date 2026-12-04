
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDue(){
  var v=document.getElementById('lmp').value;
  if(!v){alert('Enter the first day of your last period.');return;}
  function addDays(d,n){var x=new Date(d); x.setDate(x.getDate()+n); return x;}
  function fmt(d){return d.toISOString().slice(0,10);}
  var lmp=new Date(v);
  var due=addDays(lmp,280);
  var t2=addDays(lmp,91), t3=addDays(lmp,182);
  var now=new Date(); var weeks=Math.floor((now-lmp)/(1000*60*60*24*7));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Due date: <b>'+fmt(due)+'</b></h3>'
    +'<p>Second trimester starts around '+fmt(t2)+'</p>'
    +'<p>Third trimester starts around '+fmt(t3)+'</p>'
    +'<p>Today you are about '+Math.max(0,weeks)+' weeks pregnant.</p>';
  document.getElementById('out').style.display='block';
}
