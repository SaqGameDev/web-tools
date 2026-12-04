
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function daysUntil(dateStr, fromStr){
  var from=fromStr ? new Date(fromStr) : new Date();
  var to=new Date(dateStr);
  return Math.round((to-from)/86400000);
}
function showSubscription(){
  var name=document.getElementById('name').value.trim();
  var price=parseFloat(document.getElementById('price').value);
  var renewal=document.getElementById('renewal').value;
  if(!name||isNaN(price)||!renewal){alert('Fill in subscription, price and renewal date.');return;}
  var days=daysUntil(renewal);
  document.getElementById('out').innerHTML='<h3>SUBSCRIPTION — '+name+'</h3><p style="font-size:24px">Renews in <b>'+m(days,0)+' day(s)</b> on '+renewal+' at '+m(price,2)+'.</p><p>'+(days<7?'Renewing this week — decide now whether to keep it.':'You have time to decide.')+'</p>';
  document.getElementById('out').style.display='block';
}
