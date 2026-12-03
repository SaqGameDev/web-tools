
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcBE(){
  var fixed=+document.getElementById('fixed').value||0, price=+document.getElementById('price').value||0;
  var vc=+document.getElementById('varc').value||0;
  var margin=price-vc;
  if(margin<=0){document.getElementById('out').innerHTML='Your price ($'+price+') does not cover the variable cost ($'+vc+') — every sale loses money. Raise the price or cut the cost first.';document.getElementById('out').style.display='block';return;}
  var units=Math.ceil(fixed/margin), revenue=units*price;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Break-even: <b>'+units.toLocaleString()+' units per month</b></p>Profit per unit: <b>$'+margin.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br>Break-even revenue: <b>$'+revenue.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/month</b> ('+(units/30).toFixed(1)+' a day)<br><span class="muted">Sell more than '+units+' a month and every extra sale is profit.</span>';
  document.getElementById('out').style.display='block';
}
