
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function addMinutes(timeStr, mins){var parts=timeStr.split(':'); var d=new Date(2000,0,1,parseInt(parts[0],10),parseInt(parts[1],10)+mins); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
function showBreadSchedule(){
  var start=document.getElementById('start').value;
  if(!start){alert('Enter a start time.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BREAD SCHEDULE — start '+start+'</h3>'
    +'<p>Mix and knead: '+start+'</p>'
    +'<p>First rise: '+addMinutes(start, 60)+' (1 hour)</p>'
    +'<p>Shape: '+addMinutes(start, 90)+'</p>'
    +'<p>Second rise: '+addMinutes(start, 150)+' (1 hour)</p>'
    +'<p>Bake: '+addMinutes(start, 180)+' (30-40 minutes)</p>';
  document.getElementById('out').style.display='block';
}
