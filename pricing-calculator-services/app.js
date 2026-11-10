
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
  document.getElementById('out').innerHTML='True cost of the job: <b>$'+base.toFixed(2)+'</b> ($'+(cost*hours).toFixed(2)+' labour + $'+mat.toFixed(2)+' materials)<br>With '+((margin*100).toFixed(0))+'% profit: <b>charge $'+price.toFixed(2)+'</b><br>Profit on the job: <b>$'+(price-base).toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}
