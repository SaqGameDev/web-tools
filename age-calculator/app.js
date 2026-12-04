
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ageParts(birthStr, todayStr){
  var b=new Date(birthStr+'T00:00:00');
  var t=new Date(todayStr+'T00:00:00');
  var years=t.getFullYear()-b.getFullYear();
  var months=t.getMonth()-b.getMonth();
  var days=t.getDate()-b.getDate();
  if(days<0){
    months--;
    var prev=new Date(t.getFullYear(), t.getMonth(), 0);
    days+=prev.getDate();
  }
  if(months<0){years--; months+=12;}
  return {years: years, months: months, days: days};
}
function showAge(){
  var birth=document.getElementById('birth').value;
  if(!birth){alert('Pick a birth date.');return;}
  var today=new Date();
  var todayStr=today.getFullYear()+'-'+String(today.getMonth()+1).padStart(2,'0')+'-'+String(today.getDate()).padStart(2,'0');
  var a=ageParts(birth, todayStr);
  document.getElementById('out').innerHTML='<h3>YOUR AGE</h3><p style="font-size:24px"><b>'+a.years+' years, '+a.months+' months, '+a.days+' days</b>.</p>';
  document.getElementById('out').style.display='block';
}
