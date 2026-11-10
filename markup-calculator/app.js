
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
  document.getElementById('out').innerHTML='Selling price: <b>$'+price.toFixed(2)+'</b><br>Profit per sale: <b>$'+(price-cost).toFixed(2)+'</b>';
  document.getElementById('out').style.display='block';
}
