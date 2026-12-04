
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SAFETY=['Someone knows my plans','Copies of documents kept separate','Valuables split across bags','Local emergency number saved','Travel insurance active','Hotel safe used','No valuables on show','Water and food safety checked'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderSafety(){
  var done=JSON.parse(localStorage.getItem('wt_safety')||'[]');
  document.getElementById('checks').innerHTML=SAFETY.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Travel safety check: '+c+'" '+(on?'checked':'')+' onchange="toggleSafety('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, SAFETY.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">TRAVEL SAFETY — '+pct+'%</h3><p>'+done.length+' of '+SAFETY.length+' checks done.'+(pct===100?' Travel safe.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleSafety(i){
  var done=JSON.parse(localStorage.getItem('wt_safety')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_safety', JSON.stringify(done));
  renderSafety();
}
function resetSafety(){localStorage.removeItem('wt_safety'); renderSafety();}
renderSafety();
