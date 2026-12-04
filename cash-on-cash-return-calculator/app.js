
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCoC(){
  var flow=+document.getElementById('flow').value||0, inv=+document.getElementById('invested').value||0;
  if(inv<=0){alert('Enter the total cash invested.');return;}
  var coc=flow/inv*100;
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">Cash-on-cash return: '+coc.toFixed(2)+'%</p>Every $1,000 of cash you put in earns <b>$'+(coc*10).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> a year.<br><span class="muted">Compare this with what the same cash earns elsewhere — a bank account, another property, or the stock market.</span>';
  document.getElementById('out').style.display='block';
}
