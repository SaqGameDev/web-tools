
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var INSURANCE=['Medical cover included','Trip cancellation covered','Baggage loss covered','Flight delay covered','Adventure activities covered','Pre-existing conditions declared','Emergency number saved','Policy documents packed'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderInsurance(){
  var done=JSON.parse(localStorage.getItem('wt_travelins')||'[]');
  document.getElementById('checks').innerHTML=INSURANCE.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Travel insurance item: '+c+'" '+(on?'checked':'')+' onchange="toggleInsurance('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, INSURANCE.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">TRAVEL INSURANCE — '+pct+'%</h3><p>'+done.length+' of '+INSURANCE.length+' checks done.'+(pct===100?' Cover checked.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleInsurance(i){
  var done=JSON.parse(localStorage.getItem('wt_travelins')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_travelins', JSON.stringify(done));
  renderInsurance();
}
function resetInsurance(){localStorage.removeItem('wt_travelins'); renderInsurance();}
renderInsurance();
