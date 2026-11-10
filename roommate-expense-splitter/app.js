
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function splitRoom(){
  var people=document.getElementById('people').value.split(',').map(function(x){return x.trim();}).filter(function(x){return x;});
  var exp=document.getElementById('exp').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {w:p[0]||'Expense', who:p[1]||'', a:+p[2]||0};});
  if(people.length<2){alert('Enter at least two roommates.');return;}
  var total=exp.reduce(function(s,x){return s+x.a;},0), share=total/people.length;
  var paid={}; people.forEach(function(p){paid[p]=0;});
  exp.forEach(function(x){if(paid[x.who]!==undefined)paid[x.who]+=x.a;});
  document.getElementById('out').innerHTML='<h3>Total: $'+total.toFixed(2)+' — fair share each: $'+share.toFixed(2)+'</h3>'
    +people.map(function(p){var bal=paid[p]-share;
      return '<p>'+p+' paid $'+paid[p].toFixed(2)+' — '+(bal>=0?'is owed $'+bal.toFixed(2):'owes $'+Math.abs(bal).toFixed(2))+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
