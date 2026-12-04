
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRental(){
  var rent=+document.getElementById('rent').value||0, vac=(+document.getElementById('vac').value||0)/100;
  var exp=+document.getElementById('exp').value||0, mort=+document.getElementById('mort').value||0;
  if(rent<=0){alert('Enter the monthly rent.');return;}
  var eff=rent*(1-vac), flow=eff-exp-mort;
  document.getElementById('out').innerHTML='Effective rent (after '+((vac*100).toFixed(0))+'% vacancy): <b>$'+eff.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/mo</b><br>Less expenses $'+exp.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' and mortgage $'+mort.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'<p style="font-size:24px;margin:12px 0 0"><b>Monthly cash flow: $'+flow.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> ($'+(flow*12).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/year)</p>'+(flow>0?'<span class="muted">Positive cash flow — the rental pays for itself and leaves profit.</span>':'<b>Negative cash flow — you pay out of pocket every month. Rework the price or the rent.</b>');
  document.getElementById('out').style.display='block';
}
