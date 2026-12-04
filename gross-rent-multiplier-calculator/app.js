
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcGRM(){
  var price=+document.getElementById('price').value||0, rent=+document.getElementById('rent').value||0;
  if(price<=0||rent<=0){alert('Enter price and monthly rent.');return;}
  var grm=price/(rent*12);
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">Gross rent multiplier: '+grm.toFixed(2)+'</p>The price is '+grm.toFixed(1)+'× one year of rent.<br>'+(grm<8?'<span class="muted">Low for a rental — worth a closer look.</span>':grm<12?'<span class="muted">Mid-range — run the full numbers before you decide.</span>':'<b>High — the rent barely covers the price. Check the cap rate and cash flow carefully.</b>');
  document.getElementById('out').style.display='block';
}
