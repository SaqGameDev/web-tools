
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcMargin(){
  var cost=+document.getElementById('cost').value||0, price=+document.getElementById('price').value||0;
  if(price<=0){alert('Enter a selling price.');return;}
  var profit=price-cost, margin=profit/price*100, markup=cost>0?profit/cost*100:0;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Profit margin: <b>'+margin.toFixed(1)+'%</b></p>Profit per unit: <b>$'+profit.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br>Markup on cost: <b>'+markup.toFixed(1)+'%</b>';
  document.getElementById('out').style.display='block';
}
