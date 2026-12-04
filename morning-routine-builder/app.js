
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fmtNum(x,a,b){return x.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function buildMorning(){
  var wake=document.getElementById('wake').value||'06:00';
  var parts=wake.split(':'); var min=(+parts[0])*60+(+parts[1]);
  function fmt(m){var h=Math.floor(m/60), mm=m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;}
  var lines=document.getElementById('steps').value.split('\n').filter(function(x){return x.trim();});
  var rows='', total=0;
  lines.forEach(function(line){
    var m=line.match(/(\d+)\s*min/);
    var mins=m?+m[1]:0; total+=mins;
    rows+='<p><b>'+fmt(min)+'</b> — '+line.trim()+'</p>';
    min+=mins;
  });
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUR MORNING — '+fmtNum(total,0,0)+' minutes, done by '+fmt(min)+'</h3>'+rows;
  document.getElementById('out').style.display='block';
}
