
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareGyms(){
  function cost(prefix){var m=+document.getElementById(prefix+'Month').value||0, j=+document.getElementById(prefix+'Join').value||0, n=+document.getElementById(prefix+'Months').value||0; return {name:document.getElementById(prefix+'Name').value, total:j+m*n, perMonth:(j+m*n)/Math.max(1,n)};}
  var a=cost('a'), b=cost('b');
  var cheaper=a.total<b.total?a:b;
  document.getElementById('out').innerHTML='<h3>'+a.name+': $'+a.total.toLocaleString()+' total ($'+a.perMonth.toFixed(2)+'/month effective)</h3>'
    +'<h3>'+b.name+': $'+b.total.toLocaleString()+' total ($'+b.perMonth.toFixed(2)+'/month effective)</h3>'
    +'<p><b>'+cheaper.name+' is cheaper by $'+Math.abs(a.total-b.total).toLocaleString()+'.</b></p>';
  document.getElementById('out').style.display='block';
}
