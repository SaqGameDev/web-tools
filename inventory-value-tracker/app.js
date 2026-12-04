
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
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Stock value: <b>$'+total.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p>'
    +items.map(function(x){return '<p>'+x.n+': '+x.q.toLocaleString(undefined,{maximumFractionDigits:0})+' × $'+x.u.toFixed(2)+' = $'+(x.q*x.u).toLocaleString(undefined,{maximumFractionDigits:0})+'</p>';}).join('')
    +'<p>Total units: <b>'+units.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p><p>Most cash tied up in: <b>'+(top?top.n:'—')+' ($'+(top?top.q*top.u:0).toLocaleString(undefined,{maximumFractionDigits:0})+')</b></p>';
  document.getElementById('out').style.display='block';
}
