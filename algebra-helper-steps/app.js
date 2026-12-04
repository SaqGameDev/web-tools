
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function solveLinear(a, b, c){return Math.round((c-b)/a*100)/100;}
function solveAlgebra(){
  var a=parseFloat(document.getElementById('a').value);
  var b=parseFloat(document.getElementById('b').value);
  var c=parseFloat(document.getElementById('c').value);
  if(isNaN(a)||isNaN(b)||isNaN(c)||a===0){alert('Enter a, b and c — and a cannot be zero.');return;}
  var x=solveLinear(a, b, c);
  document.getElementById('out').innerHTML='<h3>ALGEBRA — STEPS</h3>'
    +'<p>Step 1: '+a+'x + '+b+' = '+c+'</p>'
    +'<p>Step 2: subtract '+b+' from both sides: '+a+'x = '+(c-b)+'</p>'
    +'<p style="font-size:24px">Step 3: divide both sides by '+a+': x = <b>'+x+'</b></p>'
    +'<p>Check: '+a+' x '+x+' + '+b+' = '+(a*x+b)+'.</p>';
  document.getElementById('out').style.display='block';
}
