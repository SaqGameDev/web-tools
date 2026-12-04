
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function moonPhase(dateStr){
  var known=new Date('2000-01-06T18:14:00');
  var d=new Date(dateStr+'T00:00:00');
  var days=(d-known)/86400000;
  var age=((days%29.53)+29.53)%29.53;
  if(age<1.84){return 'New Moon';}
  if(age<5.53){return 'Waxing Crescent';}
  if(age<9.22){return 'First Quarter';}
  if(age<12.91){return 'Waxing Gibbous';}
  if(age<16.61){return 'Full Moon';}
  if(age<20.30){return 'Waning Gibbous';}
  if(age<23.99){return 'Last Quarter';}
  if(age<27.68){return 'Waning Crescent';}
  return 'New Moon';
}
function showMoon(){
  var date=document.getElementById('date').value;
  if(!date){alert('Pick a date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MOON PHASE</h3><p>On '+date+' the moon is <b>'+moonPhase(date)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
