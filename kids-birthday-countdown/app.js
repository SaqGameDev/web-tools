
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysBetween(fromDate, toDate){return Math.round((new Date(toDate)-new Date(fromDate))/86400000);}
function showCountdown(){
  var birthday=document.getElementById('birthday').value;
  var child=document.getElementById('child').value.trim();
  if(!birthday){alert('Enter a birthday date.');return;}
  var today=new Date().toISOString().slice(0,10);
  var left=daysBetween(today, birthday);
  document.getElementById('out').innerHTML='<h3>BIRTHDAY COUNTDOWN'+(child?' — '+child:'')+'</h3><p style="font-size:24px">'+(left<0?'The birthday has passed.':left===0?'Happy birthday — it is today!':left+' day(s) until the birthday ('+birthday+').')+'</p>';
  document.getElementById('out').style.display='block';
}
