
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcAirbnb(){
  var rate=+document.getElementById('rate').value||0, occ=(+document.getElementById('occ').value||0)/100;
  var fees=(+document.getElementById('fees').value||0)/100, costs=+document.getElementById('costs').value||0;
  var ltr=+document.getElementById('ltr').value||0;
  if(rate<=0){alert('Enter a nightly rate.');return;}
  var gross=rate*30*occ, net=gross*(1-fees)-costs;
  document.getElementById('out').innerHTML='Gross short-term income: <b>$'+gross.toFixed(2)+'/mo</b> ('+(occ*100).toFixed(0)+'% of 30 nights)<br>After fees and costs: <b>$'+net.toFixed(2)+'/mo</b><br>Long-term rent: $'+ltr.toFixed(2)+'/mo<br><b>'+(net>ltr?'Short-term wins by $'+(net-ltr).toFixed(2)+'/mo — but with more work and empty nights.':net<ltr?'Long-term wins by $'+(ltr-net).toFixed(2)+'/mo — and with far less work.':'Both pay about the same — pick the one with less hassle.')+'</b>';
  document.getElementById('out').style.display='block';
}
