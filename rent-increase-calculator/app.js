
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRentInc(){
  var rent=+document.getElementById('rent').value||0, pct=(+document.getElementById('pct').value||0)/100;
  var market=+document.getElementById('market').value||0;
  if(rent<=0){alert('Enter the current rent.');return;}
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  var newRent=rent*(1+pct), gain=(newRent-rent)*12;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">New rent: $'+m(newRent)+'/month</p><p>Extra income: <b>$'+m(gain)+'/year</b></p>'+(market>0?(newRent>market?'<p><b>Above market rent ($'+m(market)+') — a good tenant may leave. Consider a smaller increase.</b></p>':'<p>Below market rent ($'+m(market)+') — room to grow.</p>'):'' );
  document.getElementById('out').style.display='block';
}
