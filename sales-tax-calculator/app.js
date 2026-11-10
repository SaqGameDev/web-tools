
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcTax2(){
  var amt=+document.getElementById('amt').value||0, rate=(+document.getElementById('rate').value||0)/100;
  var dir=document.getElementById('dir').value;
  if(amt<=0){alert('Enter an amount.');return;}
  if(dir==='add'){var tax=amt*rate;
    document.getElementById('out').innerHTML='Tax: <b>$'+tax.toFixed(2)+'</b><br>Total with tax: <b>$'+(amt+tax).toFixed(2)+'</b>';}
  else {var base=amt/(1+rate), tax2=amt-base;
    document.getElementById('out').innerHTML='Price before tax: <b>$'+base.toFixed(2)+'</b><br>Tax included: <b>$'+tax2.toFixed(2)+'</b>';}
  document.getElementById('out').style.display='block';
}
