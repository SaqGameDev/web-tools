
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planSleep(){
  var w=document.getElementById('wake').value||'06:30';
  var parts=w.split(':'); var wakeMin=(+parts[0])*60+(+parts[1]);
  function fmt(min){min=((min%1440)+1440)%1440; var h=Math.floor(min/60), m=min%60; return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;}
  var rows='';
  [6,5,4].forEach(function(cycles){var bed=wakeMin-cycles*90-15; rows+='<p'+(cycles===6?' style="font-size:24px;font-weight:700;margin:12px 0 4px"':'')+'><b>'+fmt(bed)+'</b> — '+cycles+' cycles ('+(cycles*1.5).toFixed(1)+' hours of sleep)</p>';});
  document.getElementById('out').innerHTML='<h3>To wake at '+w+', go to bed at:</h3>'+rows+'<p class="muted">More cycles is better — 6 cycles (9 hours) is the gold standard.</p>';
  document.getElementById('out').style.display='block';
}
