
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
  var newRent=rent*(1+pct), gain=(newRent-rent)*12;
  document.getElementById('out').innerHTML='New rent: <b>$'+newRent.toFixed(2)+'/month</b><br>Extra income: <b>$'+gain.toFixed(2)+'/year</b><br>'+(market>0?(newRent>market?'<b>Above market rent ($'+market.toFixed(2)+') — a good tenant may leave. Consider a smaller increase.</b>':'Below market rent ($'+market.toFixed(2)+') — room to grow.'):'' );
  document.getElementById('out').style.display='block';
}
