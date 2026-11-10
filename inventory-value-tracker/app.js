
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcInv(){
  var items=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', q:+p[1]||0, u:+p[2]||0};});
  var total=items.reduce(function(s,x){return s+x.q*x.u;},0);
  var units=items.reduce(function(s,x){return s+x.q;},0);
  var top=items.slice().sort(function(a,b){return b.q*b.u-a.q*a.u;})[0];
  document.getElementById('out').innerHTML='<h3>Stock value: $'+total.toLocaleString()+'</h3>'
    +items.map(function(x){return '<p>'+x.n+': '+x.q+' × $'+x.u.toFixed(2)+' = $'+(x.q*x.u).toLocaleString()+'</p>';}).join('')
    +'<p>Total units: <b>'+units+'</b></p><p>Most cash tied up in: <b>'+(top?top.n:'—')+' ($'+(top?top.q*top.u:0).toLocaleString()+')</b></p>';
  document.getElementById('out').style.display='block';
}
