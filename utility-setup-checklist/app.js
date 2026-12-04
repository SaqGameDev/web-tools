
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var UTILITIES=['Electricity account opened','Gas account opened','Water account opened','Internet booked','Council tax registered','Meter readings taken','Bins and recycling arranged','TV licence updated'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderUtilities(){
  var done=JSON.parse(localStorage.getItem('wt_utilities')||'[]');
  document.getElementById('checks').innerHTML=UTILITIES.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Utility step: '+c+'" '+(on?'checked':'')+' onchange="toggleUtility('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, UTILITIES.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">UTILITY SETUP — '+pct+'%</h3><p>'+done.length+' of '+UTILITIES.length+' steps done.'+(pct===100?' All set up.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleUtility(i){
  var done=JSON.parse(localStorage.getItem('wt_utilities')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_utilities', JSON.stringify(done));
  renderUtilities();
}
function resetUtilities(){localStorage.removeItem('wt_utilities'); renderUtilities();}
renderUtilities();
