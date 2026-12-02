
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDP(){
  var price=+document.getElementById('price').value||0, pct=(+document.getElementById('pct').value||0)/100;
  var saved=+document.getElementById('saved').value||0, months=+document.getElementById('months').value||0;
  if(price<=0||months<=0){alert('Enter a home price and months.');return;}
  var target=price*pct, left=Math.max(0,target-saved), monthly=left/months;
  var date=new Date(); date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Save <b>$'+Number(monthly.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/month</b> ($'+Number((monthly/4.33).toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/week)</p>Deposit target ('+((pct*100).toFixed(0))+'%): <b>$'+target.toLocaleString()+'</b><br>Still to save: <b>$'+left.toLocaleString()+'</b><br>That gets you there by <b>'+date.toLocaleDateString([], {month:'long', year:'numeric'})+'</b>.';
  document.getElementById('out').style.display='block';
}
