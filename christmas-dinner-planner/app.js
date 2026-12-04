
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function startTime(serveTime, cookMinutes){var parts=serveTime.split(':'); var d=new Date(2000,0,1,parseInt(parts[0],10),parseInt(parts[1],10)-cookMinutes); return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
function calcChristmas(){
  var serve=document.getElementById('serve').value;
  var cook=parseFloat(document.getElementById('cook').value);
  if(!serve||isNaN(cook)){alert('Enter a serving time and a cook time.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHRISTMAS DINNER — serve at '+serve+'</h3><p>Start the longest dish at <b>'+startTime(serve, cook)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
