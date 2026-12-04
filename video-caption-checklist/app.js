
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CAPTION_CHECKS=['Captions turned on','Spelling checked','Names spelled right','Timing matches speech','No overlapping lines','Music marked as [music]'];
function captionProgress(done, total){return Math.round(done/total*100);}
function renderCaptionChecks(){
  var done=JSON.parse(localStorage.getItem('wt_captions')||'[]');
  document.getElementById('checks').innerHTML=CAPTION_CHECKS.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Caption check: '+c+'" '+(on?'checked':'')+' onchange="toggleCaptionCheck('+i+')"> '+c+'</label>';
  }).join('');
  var pct=captionProgress(done.length, CAPTION_CHECKS.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">CAPTION READINESS — '+pct+'%</h3><p>'+done.length+' of '+CAPTION_CHECKS.length+' checks done.'+(pct===100?' Captions are ready to publish.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleCaptionCheck(i){
  var done=JSON.parse(localStorage.getItem('wt_captions')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_captions', JSON.stringify(done));
  renderCaptionChecks();
}
function resetCaptionChecks(){localStorage.removeItem('wt_captions'); renderCaptionChecks();}
renderCaptionChecks();
