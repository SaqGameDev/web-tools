
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BUSINESS=['Laptop and charger','Phone charger','Passport and ID','Meeting documents','Presentation ready','Hotel confirmation','Travel insurance','Business cards'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderBusiness(){
  var done=JSON.parse(localStorage.getItem('wt_business')||'[]');
  document.getElementById('checks').innerHTML=BUSINESS.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Business trip item: '+c+'" '+(on?'checked':'')+' onchange="toggleBusiness('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, BUSINESS.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">BUSINESS TRIP — '+pct+'%</h3><p>'+done.length+' of '+BUSINESS.length+' items ready.'+(pct===100?' Trip ready.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleBusiness(i){
  var done=JSON.parse(localStorage.getItem('wt_business')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_business', JSON.stringify(done));
  renderBusiness();
}
function resetBusiness(){localStorage.removeItem('wt_business'); renderBusiness();}
renderBusiness();
