
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcIRA(){
  var C=+document.getElementById('contrib').value||0, t=+document.getElementById('years').value||0;
  var tn=(+document.getElementById('taxNow').value||0)/100, tr=(+document.getElementById('taxRet').value||0)/100;
  var r=(+document.getElementById('ret').value||0)/100;
  if(t<=0||C<=0){alert('Enter a contribution and years.');return;}
  var f=r>0 ? (Math.pow(1+r,t)-1)/r : t;
  var trad=C*f*(1-tr);            // pre-tax in, taxed on withdrawal
  var roth=C*(1-tn)*f;            // taxed now, tax-free growth
  var win=trad>roth?'Traditional':'Roth';
  document.getElementById('out').innerHTML='Traditional (taxed at withdrawal): <b>$'+trad.toLocaleString('en-US',{maximumFractionDigits:0})+'</b> after tax<br>Roth (taxed now): <b>$'+roth.toLocaleString('en-US',{maximumFractionDigits:0})+'</b> after tax<p style="font-size:24px;margin:8px 0 0"><b>'+win+' wins by $'+Math.abs(trad-roth).toLocaleString('en-US',{maximumFractionDigits:0})+'.</b></p><span class="muted">Rule of thumb: if your tax rate will be lower in retirement, Traditional usually wins; if higher, Roth usually wins.</span>';
  document.getElementById('out').style.display='block';
}
