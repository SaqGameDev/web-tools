
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPack(){
  var items=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', a:+p[1]||0};});
  var orders=+document.getElementById('orders').value||0;
  var per=items.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Packaging per order: <b>$'+per.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>'
    +items.map(function(x){return '<p>'+x.n+': $'+x.a.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>';}).join('')
    +'<p>At '+orders+' orders a month, packaging costs <b>$'+(per*orders).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/month</b>.</p>';
  document.getElementById('out').style.display='block';
}
