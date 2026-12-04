
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PT={t:null};
function startPosture(){
  var mins=+document.getElementById('mins').value||30;
  if(mins<=0){alert('Enter minutes between reminders.');return;}
  document.getElementById('out').innerHTML='<p style="font-size:24px">Reminders on — every <b>'+mins+' minutes</b>: sit tall, shoulders down, jaw unclenched.</p>';
  document.getElementById('out').style.display='block';
  clearInterval(PT.t); PT.t=setInterval(function(){document.getElementById('out').innerHTML='<b>Posture check!</b> Feet flat, back against the chair, shoulders down, screen at eye level.';}, mins*60000);
}
function stopPosture(){clearInterval(PT.t); document.getElementById('out').innerHTML='Reminders stopped.';}
