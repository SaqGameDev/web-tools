
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeFreeDay(){
  var day=document.getElementById('day').value;
  var hours=parseInt(document.getElementById('hours').value,10);
  if(!day||isNaN(hours)){alert('Pick a day and hours.');return;}
  document.getElementById('out').innerHTML='<h3>MEETING FREE DAY</h3><p style="font-size:24px"><b>'+day+'</b> is meeting-free. Protect '+hours+' hours for deep work.</p><p>Tell the team: no meetings on '+day+' unless it is urgent.</p>';
  document.getElementById('out').style.display='block';
}
