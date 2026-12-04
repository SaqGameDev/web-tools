
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var STREAM_CHECKS=['Microphone on and tested','Camera framing checked','Lighting looks good','Internet speed tested','Stream title set','Backup recording on','Water nearby','Do not disturb on'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderChecks(){
  var done=JSON.parse(localStorage.getItem('wt_stream')||'[]');
  document.getElementById('checks').innerHTML=STREAM_CHECKS.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Stream check: '+c+'" data-i="'+i+'" '+(on?'checked':'')+' onchange="toggleCheck('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, STREAM_CHECKS.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">STREAM READINESS — '+pct+'%</h3><p>'+done.length+' of '+STREAM_CHECKS.length+' checks done.'+(pct===100?' You are ready to go live.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleCheck(i){
  var done=JSON.parse(localStorage.getItem('wt_stream')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_stream', JSON.stringify(done));
  renderChecks();
}
function resetChecks(){localStorage.removeItem('wt_stream'); renderChecks();}
renderChecks();
