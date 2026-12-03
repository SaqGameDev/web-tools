
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function priceService(){
  var cost=+document.getElementById('cost').value||0, hours=+document.getElementById('hours').value||0;
  var mat=+document.getElementById('mat').value||0, margin=(+document.getElementById('margin').value||0)/100;
  if(cost<=0||hours<=0){alert('Enter your hourly cost and hours.');return;}
  var base=cost*hours+mat, price=base*(1+margin);
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='True cost of the job: <b>$'+m(base)+'</b> ($'+m(cost*hours)+' labour + $'+m(mat)+' materials)<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">With '+((margin*100).toFixed(0))+'% profit: charge $'+m(price)+'</p>Profit on the job: <b>$'+m(price-base)+'</b>';
  document.getElementById('out').style.display='block';
}
