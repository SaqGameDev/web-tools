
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
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">After fees and costs: $'+m(net)+'/mo</p>Gross short-term income: <b>$'+m(gross)+'/mo</b> ('+(occ*100).toFixed(0)+'% of 30 nights)<br>Long-term rent: $'+m(ltr)+'/mo<br><b>'+(net>ltr?'Short-term wins by $'+m(net-ltr)+'/mo — but with more work and empty nights.':net<ltr?'Long-term wins by $'+m(ltr-net)+'/mo — and with far less work.':'Both pay about the same — pick the one with less hassle.')+'</b>';
  document.getElementById('out').style.display='block';
}
