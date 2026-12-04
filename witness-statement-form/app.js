
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeWitnessStatement(){
  var witness=document.getElementById('witness').value.trim();
  var date=document.getElementById('date').value;
  var location=document.getElementById('location').value.trim();
  var statement=document.getElementById('statement').value.trim();
  if(!witness||!date||!location||!statement){alert('Fill in witness, date, location and statement.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WITNESS STATEMENT</h3><p>I, <b>'+witness+'</b>, was at '+location+' on '+date+'.</p><p>What I saw: '+statement+'</p><p>This is my true statement.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
