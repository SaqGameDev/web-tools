
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildEstimate(){
  var tasks=document.getElementById('tasks').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Task', h:+p[1]||0, r:+p[2]||0};});
  var mat=+document.getElementById('mat').value||0, cont=(+document.getElementById('cont').value||0)/100;
  var labour=tasks.reduce(function(s,t){return s+t.h*t.r;},0);
  var sub=labour+mat, buffer=sub*cont, total=sub+buffer;
  document.getElementById('out').innerHTML='<h3>Labour: $'+labour.toFixed(2)+'</h3>'
    +tasks.map(function(t){return '<p>'+t.n+' — '+t.h+'h × $'+t.r+' = $'+(t.h*t.r).toFixed(2)+'</p>';}).join('')
    +'<p>Materials: $'+mat.toFixed(2)+'</p><p>Contingency ('+((cont*100).toFixed(0))+'%): $'+buffer.toFixed(2)+'</p><p><b>Quote this job at: $'+total.toFixed(2)+'</b></p>';
  document.getElementById('out').style.display='block';
}
