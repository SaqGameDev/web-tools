
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var KIT=['Torch and spare batteries','Bottled water (3 litres per person)','Non-perishable food for 3 days','First aid kit','Blankets','Phone charger / power bank','Important documents in a waterproof bag','Cash in small notes'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderKit(){
  var done=JSON.parse(localStorage.getItem('wt_kit')||'[]');
  document.getElementById('checks').innerHTML=KIT.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Emergency kit item: '+c+'" '+(on?'checked':'')+' onchange="toggleKit('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, KIT.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">EMERGENCY KIT — '+pct+'%</h3><p>'+done.length+' of '+KIT.length+' items packed.'+(pct===100?' Kit complete.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleKit(i){
  var done=JSON.parse(localStorage.getItem('wt_kit')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_kit', JSON.stringify(done));
  renderKit();
}
function resetKit(){localStorage.removeItem('wt_kit'); renderKit();}
renderKit();
