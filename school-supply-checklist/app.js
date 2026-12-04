
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SUPPLIES=['School bag','Notebooks','Pens and pencils','Eraser and sharpener','Ruler','Water bottle','Lunch box','Uniform and shoes'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderSupplies(){
  var done=JSON.parse(localStorage.getItem('wt_supplies')||'[]');
  document.getElementById('checks').innerHTML=SUPPLIES.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="School supply: '+c+'" '+(on?'checked':'')+' onchange="toggleSupply('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, SUPPLIES.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">SCHOOL SUPPLIES — '+pct+'%</h3><p>'+done.length+' of '+SUPPLIES.length+' items bought.'+(pct===100?' All set for the first day.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleSupply(i){
  var done=JSON.parse(localStorage.getItem('wt_supplies')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_supplies', JSON.stringify(done));
  renderSupplies();
}
function resetSupplies(){localStorage.removeItem('wt_supplies'); renderSupplies();}
renderSupplies();
