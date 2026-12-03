
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcMarkup(){
  var cost=+document.getElementById('cost').value||0, mk=(+document.getElementById('markup').value||0)/100;
  if(cost<=0){alert('Enter a cost.');return;}
  var price=cost*(1+mk);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Selling price: <b>$'+price.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>Profit per sale: <b>$'+(price-cost).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b>';
  document.getElementById('out').style.display='block';
}
