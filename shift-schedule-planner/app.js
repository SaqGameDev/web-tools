
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildShifts(){
  var staff=document.getElementById('staff').value.split('\n').filter(function(x){return x.trim();});
  var shifts=+document.getElementById('shifts').value||2;
  if(!staff.length){alert('Enter staff names.');return;}
  var days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  var rows=days.map(function(d,di){
    var on=[];
    for(var s=0;s<shifts;s++){on.push(staff[(di*shifts+s)%staff.length].trim());}
    return '<p><b>'+d+':</b> '+on.join(' + ')+'</p>';
  }).join('');
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">THIS WEEK — '+staff.length+' staff, '+shifts+' shift(s) a day</h3>'+rows;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
