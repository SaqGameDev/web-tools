
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcInf(){
  var amt=+document.getElementById('amt').value||0, inf=(+document.getElementById('inf').value||0)/100;
  var t=+document.getElementById('years').value||0;
  if(amt<=0||t<0){alert('Enter an amount and years.');return;}
  var future=amt*Math.pow(1+inf,t), buying=amt/Math.pow(1+inf,t);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Your $'+amt.toLocaleString()+' will only buy what <b>$'+Number(buying.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> buys today</p>In '+t+' years you will need <b>$'+Number(future.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> to buy what $'+amt.toLocaleString()+' buys today.<br>You lose <b>$'+Number((amt-buying).toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> of buying power.';
  document.getElementById('out').style.display='block';
}
