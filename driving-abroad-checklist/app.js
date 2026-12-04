
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DRIVING=['Driving licence valid','International permit if needed','Insurance covers driving abroad','Local speed limits known','Which side of the road','Alcohol limit known','Emergency number saved','Rental terms read'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderDriving(){
  var done=JSON.parse(localStorage.getItem('wt_driving')||'[]');
  document.getElementById('checks').innerHTML=DRIVING.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Driving abroad item: '+c+'" '+(on?'checked':'')+' onchange="toggleDriving('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, DRIVING.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">DRIVING ABROAD — '+pct+'%</h3><p>'+done.length+' of '+DRIVING.length+' checks done.'+(pct===100?' Ready to drive.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleDriving(i){
  var done=JSON.parse(localStorage.getItem('wt_driving')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_driving', JSON.stringify(done));
  renderDriving();
}
function resetDriving(){localStorage.removeItem('wt_driving'); renderDriving();}
renderDriving();
