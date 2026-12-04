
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
function showSourdough(){
  var start=document.getElementById('start').value;
  if(!start){alert('Enter a start time.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SOURDOUGH SCHEDULE — feed at '+start+'</h3>'
    +'<p>Feed starter: '+start+'</p>'
    +'<p>Mix dough: '+addMinutes(start, 240)+' (4 hours later)</p>'
    +'<p>Fold: '+addMinutes(start, 270)+' and '+addMinutes(start, 330)+'</p>'
    +'<p>Shape: '+addMinutes(start, 420)+' (7 hours later)</p>'
    +'<p>Cold proof overnight, bake next morning.</p>';
  document.getElementById('out').style.display='block';
}
