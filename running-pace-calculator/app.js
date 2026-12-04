
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fmtPace(sec){var m=Math.floor(sec/60), s=Math.round(sec%60); return m+':'+(s<10?'0':'')+s;}
function calcPace(){
  var dist=+document.getElementById('dist').value||0, mins=+document.getElementById('mins').value||0;
  if(dist<=0||mins<=0){alert('Enter distance and target time.');return;}
  var perKm=mins*60/dist, perMile=perKm*1.60934;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">To run '+dist+' km in '+mins+' minutes you need <b>'+fmtPace(perKm)+' per km</b></p><p>('+fmtPace(perMile)+' per mile).</p>';
  document.getElementById('out').style.display='block';
}
function calcTime(){
  var dist=+document.getElementById('dist').value||0, pace=+document.getElementById('pace').value||0;
  if(dist<=0||pace<=0){alert('Enter distance and pace.');return;}
  var total=dist*pace;
  document.getElementById('out2').innerHTML='At '+pace+' min/km you finish '+dist+' km in <b>'+total.toFixed(1)+' minutes</b> ('+Math.floor(total/60)+'h '+Math.round(total%60)+'m).';
  document.getElementById('out2').style.display='block';
}
