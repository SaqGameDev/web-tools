
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ADDRESS=['Bank','Employer','Doctor and dentist','School','Driving licence','Car insurance','Phone and internet','Subscriptions and deliveries'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderAddress(){
  var done=JSON.parse(localStorage.getItem('wt_address')||'[]');
  document.getElementById('checks').innerHTML=ADDRESS.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Address change: '+c+'" '+(on?'checked':'')+' onchange="toggleAddress('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, ADDRESS.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">ADDRESS CHANGE — '+pct+'%</h3><p>'+done.length+' of '+ADDRESS.length+' places told.'+(pct===100?' Everyone told.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleAddress(i){
  var done=JSON.parse(localStorage.getItem('wt_address')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_address', JSON.stringify(done));
  renderAddress();
}
function resetAddress(){localStorage.removeItem('wt_address'); renderAddress();}
renderAddress();
