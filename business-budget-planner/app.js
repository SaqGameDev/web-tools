
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcBizBudget(){
  var rev=+document.getElementById('rev').value||0;
  var costs=document.getElementById('costs').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Cost', a:+p[1]||0};});
  var total=costs.reduce(function(s,c){return s+c.a;},0), profit=rev-total;
  document.getElementById('out').innerHTML='<h3>Revenue: $'+rev.toLocaleString()+' — Costs: $'+total.toLocaleString()+'</h3>'
    +costs.map(function(c){return '<p>'+c.n+': $'+c.a.toLocaleString()+' ('+(total>0?(c.a/total*100).toFixed(1):0)+'% of costs)</p>';}).join('')
    +'<p><b>Monthly '+(profit>=0?'profit':'loss')+': $'+profit.toLocaleString()+'</b></p>'
    +(profit<0?'<p><b>You are losing money — cut costs or raise revenue before this becomes a crisis.</b></p>':'<p class="muted">Healthy month. Consider moving some profit to a cash reserve.</p>');
  document.getElementById('out').style.display='block';
}
