
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gcd(a, b){return b?gcd(b, a%b):a;}
function simplify(num, den){var g=gcd(Math.abs(num), Math.abs(den)); return (num/g)+'/'+(den/g);}
function parseFrac(s){var p=s.split('/'); return {n:parseInt(p[0],10), d:parseInt(p[1],10)||1};}
function addFrac(f1, f2){var a=parseFrac(f1), b=parseFrac(f2); var n=a.n*b.d+b.n*a.d, d=a.d*b.d; return simplify(n, d);}
function simplifyFraction(){
  var num=parseInt(document.getElementById('num').value,10), den=parseInt(document.getElementById('den').value,10);
  if(!den){alert('The denominator cannot be zero.');return;}
  document.getElementById('out').innerHTML='<h3>FRACTIONS</h3><p style="font-size:24px">'+num+'/'+den+' simplifies to <b>'+simplify(num, den)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
function addFractionsUI(){
  var f1=document.getElementById('f1').value.trim(), f2=document.getElementById('f2').value.trim();
  document.getElementById('out').innerHTML='<h3>FRACTIONS</h3><p style="font-size:24px">'+f1+' + '+f2+' = <b>'+addFrac(f1, f2)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
