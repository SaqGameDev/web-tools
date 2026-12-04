
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planGoal(){
  var goal=document.getElementById('goal').value.trim()||'Your goal';
  var s=document.getElementById('start').value;
  if(!s){alert('Enter a start date.');return;}
  function addDays(d,n){var x=new Date(d); x.setDate(x.getDate()+n); return x;}
  function fmt(d){return d.toISOString().slice(0,10);}
  var start=new Date(s), end=addDays(start,90);
  var rows='';
  for(var w=1;w<=12;w++){rows+='<p>Week '+w+' (by '+fmt(addDays(start,w*7))+'): checkpoint '+(w*8.33).toFixed(0)+'% done</p>';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+goal+' — '+fmt(start)+' to '+fmt(end)+'</h3>'+rows;
  document.getElementById('out').style.display='block';
}
