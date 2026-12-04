
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcReno(){
  var rooms=document.getElementById('rooms').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Room', a:+p[1]||0};});
  var cont=(+document.getElementById('cont').value||0)/100;
  var base=rooms.reduce(function(s,x){return s+x.a;},0), buffer=base*cont, total=base+buffer;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">Rooms total: $'+m(base)+'</h3>'
    +rooms.map(function(x){return '<p>'+x.n+': $'+m(x.a)+'</p>';}).join('')
    +'<p>Contingency ('+((cont*100).toFixed(0))+'%): $'+m(buffer)+'</p><p style="font-size:24px;font-weight:700;margin:12px 0 4px">Real budget to set aside: $'+m(total)+'</p>';
  document.getElementById('out').style.display='block';
}
