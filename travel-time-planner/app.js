
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function planTravel(){
  var dist=+document.getElementById('dist').value||0, speed=+document.getElementById('speed').value||0;
  var park=+document.getElementById('park').value||0, buffer=+document.getElementById('buffer').value||0;
  var arrive=document.getElementById('arrive').value||'09:00';
  if(!dist||!speed){alert('Enter distance and speed.');return;}
  var travel=Math.round(dist/speed*60);
  var total=travel+park+buffer;
  var parts=arrive.split(':'); var arriveMin=(+parts[0])*60+(+parts[1]);
  var leave=arriveMin-total;
  function fmt(m){m=((m%1440)+1440)%1440; var h=Math.floor(m/60), mm=m%60; return (h<10?'0':'')+h+':'+(mm<10?'0':'')+mm;}
  document.getElementById('out').innerHTML='<p>Travel: <b>'+travel+' min</b> + parking '+park+' min + buffer '+buffer+' min = <b>'+total+' min total</b>.</p><p style="font-size:24px">Leave by <b>'+fmt(leave)+'</b></p><p>To arrive by '+arrive+'.</p>';
  document.getElementById('out').style.display='block';
}
