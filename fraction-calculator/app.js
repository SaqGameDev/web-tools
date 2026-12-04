
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gcd(x, y){return y===0 ? x : gcd(y, x%y);}
function addFractions(a, b, c, d){
  var num=a*d+c*b;
  var den=b*d;
  var g=gcd(Math.abs(num), Math.abs(den));
  num=num/g; den=den/g;
  if(den===1){return ''+num;}
  return num+'/'+den;
}
function showFraction(){
  var a=parseInt(document.getElementById('a').value,10);
  var b=parseInt(document.getElementById('b').value,10);
  var c=parseInt(document.getElementById('c').value,10);
  var d=parseInt(document.getElementById('d').value,10);
  if(isNaN(a)||isNaN(b)||isNaN(c)||isNaN(d)||b===0||d===0){alert('Enter two fractions with non-zero denominators.');return;}
  document.getElementById('out').innerHTML='<h3>FRACTION SUM</h3><p style="font-size:24px">'+a+'/'+b+' + '+c+'/'+d+' = <b>'+addFractions(a, b, c, d)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
