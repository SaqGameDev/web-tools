
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysUntil(dateStr, fromStr){
  var from=fromStr ? new Date(fromStr) : new Date();
  var to=new Date(dateStr);
  return Math.round((to-from)/86400000);
}
function showSslChecklist(){
  var domain=document.getElementById('domain').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!domain||!expiry){alert('Fill in domain and expiry date.');return;}
  var days=daysUntil(expiry);
  var verdict=days<0 ? 'EXPIRED — renew now.' : (days<30 ? 'Renew soon — under 30 days left.' : 'Fine for now — set a reminder 30 days before expiry.');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SSL — '+domain+'</h3><p><b>'+days+' day(s)</b> until expiry ('+expiry+').</p><p>'+verdict+'</p><p>Checklist: renew before expiry, test after renewal, set a calendar reminder.</p>';
  document.getElementById('out').style.display='block';
}
