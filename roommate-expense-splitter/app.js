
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
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  var total=exp.reduce(function(s,x){return s+x.a;},0), share=total/people.length;
  var paid={}; people.forEach(function(p){paid[p]=0;});
  exp.forEach(function(x){if(paid[x.who]!==undefined)paid[x.who]+=x.a;});
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Fair share each: $'+m(share)+'</p><p>Total: $'+m(total)+'</p>'
    +people.map(function(p){var bal=paid[p]-share;
      return '<p>'+p+' paid $'+m(paid[p])+' — '+(bal>=0?'is owed $'+m(bal):'owes $'+m(Math.abs(bal)))+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
