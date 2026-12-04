
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function parseLines2(id){return document.getElementById(id).value.split('\n').filter(function(l){return l.trim();}).map(function(l){
  var p=l.split('|').map(function(x){return x.trim();});
  return {n:p[0]||'Item', a:+p[1]||0};});}
function buildBS(){
  var a=parseLines2('assets'), l=parseLines2('liab');
  var aTotal=a.reduce(function(s,x){return s+x.a;},0), lTotal=l.reduce(function(s,x){return s+x.a;},0);
  var equity=aTotal-lTotal;
  document.getElementById('out').innerHTML='<h3>Total assets: $'+aTotal.toLocaleString(undefined,{maximumFractionDigits:0})+'</h3>'
    +a.map(function(x){return '<p>'+x.n+': $'+x.a.toLocaleString(undefined,{maximumFractionDigits:0})+'</p>';}).join('')
    +'<p><b>Total liabilities: $'+lTotal.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p>'+l.map(function(x){return '<p>'+x.n+': $'+x.a.toLocaleString(undefined,{maximumFractionDigits:0})+'</p>';}).join('')
    +'<p style="font-size:24px;margin:12px 0 0"><b>Owner equity (assets − liabilities): $'+equity.toLocaleString(undefined,{maximumFractionDigits:0})+'</b></p>';
  document.getElementById('out').style.display='block';
}
