
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DEEP_CLEAN=['Kitchen: clean the oven','Kitchen: empty and wipe the fridge','Bathroom: scrub tiles and grout','Bathroom: wash the shower curtain','Bedroom: wash all bedding','Bedroom: clean under the bed','Living room: wash curtains','Living room: clean behind furniture','Whole home: dust light fittings','Whole home: wash windows inside'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderDeepClean(){
  var done=JSON.parse(localStorage.getItem('wt_deepclean')||'[]');
  document.getElementById('checks').innerHTML=DEEP_CLEAN.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Deep clean task: '+c+'" '+(on?'checked':'')+' onchange="toggleDeepClean('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, DEEP_CLEAN.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">DEEP CLEAN — '+pct+'%</h3><p>'+done.length+' of '+DEEP_CLEAN.length+' tasks done.'+(pct===100?' Deep clean complete.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleDeepClean(i){
  var done=JSON.parse(localStorage.getItem('wt_deepclean')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_deepclean', JSON.stringify(done));
  renderDeepClean();
}
function resetDeepClean(){localStorage.removeItem('wt_deepclean'); renderDeepClean();}
renderDeepClean();
