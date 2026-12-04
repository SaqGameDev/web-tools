
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPMFee(){
  var rent=+document.getElementById('rent').value||0, pct=(+document.getElementById('pct').value||0)/100;
  var lease=+document.getElementById('lease').value||0, tenants=+document.getElementById('tenants').value||0;
  var other=+document.getElementById('other').value||0;
  if(rent<=0){alert('Enter the monthly rent.');return;}
  var monthly=rent*pct, annual=monthly*12+lease*tenants+other;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Total cost of management: $'+Math.round(annual).toLocaleString()+'/year</p>Monthly management fee: <b>$'+m(monthly)+'</b> ('+((pct*100).toFixed(0))+'% of $'+Math.round(rent).toLocaleString()+')<br>Leasing fees: $'+Math.round(lease*tenants).toLocaleString()+'/yr<br>Other fees: $'+Math.round(other).toLocaleString()+'/yr<br>That is <b>'+(annual/(rent*12)*100).toFixed(1)+'%</b> of your yearly rent.';
  document.getElementById('out').style.display='block';
}
