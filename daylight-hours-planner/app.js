
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planDaylight(){
  function toMin(t){var p=t.split(':'); return (+p[0])*60+(+p[1]);}
  var rise=toMin(document.getElementById('rise').value||'06:30');
  var set=toMin(document.getElementById('set').value||'18:45');
  if(set<=rise){alert('Sunset must be after sunrise.');return;}
  var mins=set-rise;
  function fmt(m){var h=Math.floor(m/60), mm=m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;}
  document.getElementById('out').innerHTML='<p style="font-size:24px">Daylight: <b>'+Math.floor(mins/60)+'h '+mins%60+'m</b>.</p><p>Golden hour (best light): about <b>'+fmt(rise)+'–'+fmt(rise+60)+'</b> and <b>'+fmt(set-60)+'–'+fmt(set)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
