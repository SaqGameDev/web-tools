
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcShip(){
  var w=+document.getElementById('weight').value||0, base=+document.getElementById('base').value||0;
  var rate=+document.getElementById('rate').value||0, zone=+document.getElementById('zone').value||1;
  var price=+document.getElementById('price').value||0;
  if(w<=0){alert('Enter the package weight.');return;}
  var cost=(base+w*rate)*zone;
  var left=price-cost;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Shipping cost: <b>$'+cost.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>Product price $'+price.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' − shipping $'+cost.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' = <b>$'+left.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+' left</b>'+(left<0?'<br><b>You lose money on free shipping at this price — raise the price or charge for delivery.</b>':'<br><span class="muted">Free shipping is safe at this price.</span>');
  document.getElementById('out').style.display='block';
}
