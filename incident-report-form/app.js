
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeIncidentReport(){
  var reporter=document.getElementById('reporter').value.trim();
  var workplace=document.getElementById('workplace').value.trim();
  var date=document.getElementById('date').value;
  var people=document.getElementById('people').value.trim();
  var description=document.getElementById('description').value.trim();
  if(!reporter||!workplace||!date||!people||!description){alert('Fill in all fields.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INCIDENT REPORT</h3><p>Reporter: <b>'+reporter+'</b>. Workplace: '+workplace+'. Date: '+date+'. People involved: '+people+'.</p><p>What happened: '+description+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
