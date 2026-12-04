
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SKI=['Skis or snowboard','Boots','Helmet','Goggles','Gloves','Thermal layers','Ski jacket and trousers','Sun cream and lip balm'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderSki(){
  var done=JSON.parse(localStorage.getItem('wt_ski')||'[]');
  document.getElementById('checks').innerHTML=SKI.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Ski trip item: '+c+'" '+(on?'checked':'')+' onchange="toggleSki('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, SKI.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">SKI TRIP — '+pct+'%</h3><p>'+done.length+' of '+SKI.length+' items packed.'+(pct===100?' Ski ready.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleSki(i){
  var done=JSON.parse(localStorage.getItem('wt_ski')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_ski', JSON.stringify(done));
  renderSki();
}
function resetSki(){localStorage.removeItem('wt_ski'); renderSki();}
renderSki();
