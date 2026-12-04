
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FIRE=['Smoke alarm on every floor','Alarms tested this month','Escape plan known by everyone','Exits never blocked','Fire extinguisher or blanket in the kitchen','Electricals not overloaded','Candles never left unattended','Chimney or heater serviced this year'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderFire(){
  var done=JSON.parse(localStorage.getItem('wt_fire')||'[]');
  document.getElementById('checks').innerHTML=FIRE.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Fire safety check: '+c+'" '+(on?'checked':'')+' onchange="toggleFire('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, FIRE.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">FIRE SAFETY — '+pct+'%</h3><p>'+done.length+' of '+FIRE.length+' checks done.'+(pct===100?' Fire safety complete.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleFire(i){
  var done=JSON.parse(localStorage.getItem('wt_fire')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_fire', JSON.stringify(done));
  renderFire();
}
function resetFire(){localStorage.removeItem('wt_fire'); renderFire();}
renderFire();
