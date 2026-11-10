
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcTax(){
  var inc=+document.getElementById('income').value||0, wh=+document.getElementById('withheld').value||0;
  var rate=(+document.getElementById('rate').value||0)/100, ded=+document.getElementById('ded').value||0;
  if(inc<=0){alert('Enter your yearly income.');return;}
  var owed=Math.max(0, inc*rate-ded), diff=wh-owed;
  document.getElementById('out').innerHTML='Estimated tax owed: <b>$'+owed.toFixed(2)+'</b><br>Already withheld: $'+wh.toFixed(2)+'<br>'+(diff>=0?'<b>Refund: $'+diff.toFixed(2)+'</b> — you overpaid.':'<b>You owe: $'+(-diff).toFixed(2)+'</b> — set it aside now.');
  document.getElementById('out').style.display='block';
}
