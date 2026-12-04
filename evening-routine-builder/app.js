
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildEvening(){
  var bed=document.getElementById('bed').value||'22:00';
  var parts=bed.split(':'); var bedMin=(+parts[0])*60+(+parts[1]);
  function fmt(m){m=((m%1440)+1440)%1440; var h=Math.floor(m/60), mm=m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;}
  var lines=document.getElementById('steps').value.split('\n').filter(function(x){return x.trim();});
  var total=0;
  lines.forEach(function(line){var m=line.match(/(\d+)\s*min/); if(m)total+=+m[1];});
  var start=bedMin-total, rows='';
  lines.forEach(function(line){
    var m=line.match(/(\d+)\s*min/);
    var mins=m?+m[1]:0;
    rows+='<p><b>'+fmt(start)+'</b> — '+line.trim()+'</p>';
    start+=mins;
  });
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUR EVENING — start at '+fmt(bedMin-total)+', in bed by '+bed+'</h3>'+rows;
  document.getElementById('out').style.display='block';
}
