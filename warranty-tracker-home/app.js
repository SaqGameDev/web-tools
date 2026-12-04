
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
function showWarranty(){
  var item=document.getElementById('item').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!item||!expiry){alert('Fill in appliance and warranty end date.');return;}
  var days=daysUntil(expiry);
  var verdict=days<0 ? 'EXPIRED — the warranty has run out.' : (days<30 ? 'Expiring soon — under 30 days left.' : 'Covered — plenty of warranty left.');
  document.getElementById('out').innerHTML='<h3>WARRANTY — '+item+'</h3><p style="font-size:24px"><b>'+m(days,0)+' day(s)</b> left until '+expiry+'.</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
