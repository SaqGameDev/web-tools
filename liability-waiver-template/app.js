
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeWaiver(){
  var participant=document.getElementById('participant').value.trim();
  var organiser=document.getElementById('organiser').value.trim();
  var activity=document.getElementById('activity').value.trim();
  var date=document.getElementById('date').value;
  if(!participant||!organiser||!activity||!date){alert('Fill in participant, organiser, activity and date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LIABILITY WAIVER (DRAFT)</h3><p>I, <b>'+participant+'</b>, take part in '+activity+' run by '+organiser+' on '+date+' at my own risk.</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
