
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function findTime(){
  var t=document.getElementById('time').value||'15:00';
  var mine=+document.getElementById('mine').value||0, theirs=+document.getElementById('theirs').value||0;
  var parts=t.split(':'); var min=(+parts[0])*60+(+parts[1]);
  var theirMin=min+(theirs-mine)*60;
  function fmt(m){m=((m%1440)+1440)%1440; var h=Math.floor(m/60), mm=m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;}
  var theirTime=fmt(theirMin);
  var hour=Math.floor(((theirMin%1440)+1440)%1440/60);
  var verdict=hour>=9&&hour<17?'A good time for them.':hour>=7&&hour<22?'Workable, but not ideal.':'Too early or too late — pick another time.';
  document.getElementById('out').innerHTML='<p style="font-size:24px">Your '+t+' (UTC'+(mine>=0?'+':'')+mine+') is <b>'+theirTime+'</b> for them (UTC'+(theirs>=0?'+':'')+theirs+').</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
