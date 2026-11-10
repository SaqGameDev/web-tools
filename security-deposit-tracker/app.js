
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDep(){
  var dep=+document.getElementById('dep').value||0;
  var ded=document.getElementById('ded').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Deduction', a:+p[1]||0};});
  var total=ded.reduce(function(s,x){return s+x.a;},0), refund=dep-total;
  document.getElementById('out').innerHTML='<p><b>Tenant:</b> '+(document.getElementById('tenant').value||'—')+'</p>'
    +'<p>Deposit held: $'+dep.toFixed(2)+'</p>'
    +ded.map(function(x){return '<p>− '+x.n+': $'+x.a.toFixed(2)+'</p>';}).join('')
    +'<p><b>Refund due: $'+refund.toFixed(2)+'</b></p>'+(refund<0?'<b>Deductions exceed the deposit by $'+Math.abs(refund).toFixed(2)+'.</b>':'');
  document.getElementById('out').style.display='block';
}
