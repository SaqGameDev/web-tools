
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SCHOLARSHIPS=['List 10 scholarships to try','Check the eligibility rules','Write the personal statement','Ask a teacher for a reference','Gather transcripts and certificates','Submit before the deadline','Track every application'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderScholarships(){
  var done=JSON.parse(localStorage.getItem('wt_scholarships')||'[]');
  document.getElementById('checks').innerHTML=SCHOLARSHIPS.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" aria-label="Scholarship step: '+c+'" '+(on?'checked':'')+' onchange="toggleScholarship('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, SCHOLARSHIPS.length);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">SCHOLARSHIP SEARCH — '+pct+'%</h3><p>'+done.length+' of '+SCHOLARSHIPS.length+' steps done.'+(pct===100?' Every step done — good luck.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleScholarship(i){
  var done=JSON.parse(localStorage.getItem('wt_scholarships')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_scholarships', JSON.stringify(done));
  renderScholarships();
}
function resetScholarships(){localStorage.removeItem('wt_scholarships'); renderScholarships();}
renderScholarships();
