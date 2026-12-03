
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcVAT(){
  var amt=+document.getElementById('amt').value||0, rate=(+document.getElementById('rate').value||0)/100;
  var dir=document.getElementById('dir').value;
  var fmt=function(n){return n.toLocaleString([],{minimumFractionDigits:2,maximumFractionDigits:2});};
  if(amt<=0){alert('Enter an amount.');return;}
  if(dir==='add'){var vat=amt*rate;
    document.getElementById('out').innerHTML='VAT: <b>$'+fmt(vat)+'</b><p style="font-size:24px;margin:8px 0 0">Total with VAT: <b>$'+fmt(amt+vat)+'</b></p>';}
  else {var base=amt/(1+rate), vat2=amt-base;
    document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Price before VAT: <b>$'+fmt(base)+'</b></p>VAT included: <b>$'+fmt(vat2)+'</b>';}
  document.getElementById('out').style.display='block';
}
