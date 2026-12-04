
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function dateToUnix(iso){return Math.floor(Date.parse(iso)/1000);}
function convertUnixTime(){
  var iso=document.getElementById('date').value;
  if(!iso){alert('Pick a date and time.');return;}
  document.getElementById('out').innerHTML='<h3>UNIX TIME</h3><p style="font-size:24px"><b>'+m(dateToUnix(iso),0)+'</b> seconds since 1 Jan 1970.</p>';
  document.getElementById('out').style.display='block';
}
