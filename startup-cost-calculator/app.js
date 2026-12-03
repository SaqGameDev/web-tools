
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcStartup(){
  var items=document.getElementById('once').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', a:+p[1]||0};});
  var monthly=+document.getElementById('monthly').value||0, runway=+document.getElementById('runway').value||0;
  var oneOff=items.reduce(function(s,x){return s+x.a;},0);
  var total=oneOff+monthly*runway;
  document.getElementById('out').innerHTML='<h3>One-time costs: $'+oneOff.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</h3>'
    +items.map(function(x){return '<p>'+x.n+' — $'+x.a.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>';}).join('')
    +'<p>Monthly costs: $'+monthly.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' × '+runway+' months = $'+(monthly*runway).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>'
    +'<p style="font-size:24px;margin:12px 0 0"><b>You need $'+total.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' to launch with '+runway+' months of runway.</b></p>';
  document.getElementById('out').style.display='block';
}
