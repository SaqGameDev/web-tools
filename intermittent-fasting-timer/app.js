
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planFast(){
  var hours=+document.getElementById('plan').value||16;
  var s=document.getElementById('start').value||'20:00';
  var parts=s.split(':'); var startMin=(+parts[0])*60+(+parts[1]);
  function fmt(min){min=((min%1440)+1440)%1440; var h=Math.floor(min/60), m=min%60; return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;}
  var end=startMin+hours*60, eatEnd=end+(24-hours)*60;
  document.getElementById('out').innerHTML='<p style="font-size:24px">Fast from <b>'+s+'</b> to <b>'+fmt(end)+'</b> ('+hours+' hours)</p>Eating window: <b>'+fmt(end)+' to '+fmt(eatEnd)+'</b> ('+(24-hours)+' hours).<br><span class="muted">Drink water during the fast.</span>';
  document.getElementById('out').style.display='block';
}
