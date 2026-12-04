
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function parseLines(id){return document.getElementById(id).value.split('\n').filter(function(l){return l.trim();}).map(function(l){
  var p=l.split('|').map(function(x){return x.trim();});
  return {n:p[0]||'Item', a:+p[1]||0};});}
function buildPL(){
  var rev=parseLines('rev'), costs=parseLines('costs');
  var rTotal=rev.reduce(function(s,x){return s+x.a;},0), cTotal=costs.reduce(function(s,x){return s+x.a;},0);
  var profit=rTotal-cTotal, margin=rTotal>0?profit/rTotal*100:0;
  document.getElementById('preview').innerHTML='<h3>PROFIT & LOSS — '+new Date().toLocaleDateString([], {month:'long', year:'numeric'})+'</h3>'
    +'<p><b>Revenue: $'+rTotal.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p>'+rev.map(function(x){return '<p>'+x.n+': $'+x.a.toLocaleString(undefined,{maximumFractionDigits:0})+'</p>';}).join('')
    +'<p><b>Costs: $'+cTotal.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p>'+costs.map(function(x){return '<p>'+x.n+': $'+x.a.toLocaleString(undefined,{maximumFractionDigits:0})+'</p>';}).join('')
    +'<p style="font-size:24px;margin:12px 0 0"><b>Net '+(profit>=0?'profit':'loss')+': $'+profit.toLocaleString(undefined,{maximumFractionDigits:0})+' ('+margin.toFixed(1)+'% margin)</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
