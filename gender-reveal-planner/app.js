
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function showReveal(){
  var guests=parseInt(document.getElementById('guests').value,10);
  var method=document.getElementById('method').value;
  var date=document.getElementById('date').value;
  if(isNaN(guests)||!date){alert('Enter guests and a date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GENDER REVEAL — '+date+', '+guests+' guest(s)</h3><p>Reveal method: <b>'+method+'</b>.</p><p>Plan food for '+guests+' and one camera person to catch the moment.</p>';
  document.getElementById('out').style.display='block';
}
