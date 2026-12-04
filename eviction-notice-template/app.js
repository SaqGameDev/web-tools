
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function noticeDate(dateStr, days){var d=new Date(dateStr); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function makeEviction(){
  var landlord=document.getElementById('landlord').value.trim();
  var tenant=document.getElementById('tenant').value.trim();
  var property=document.getElementById('property').value.trim();
  var days=parseInt(document.getElementById('days').value,10);
  var date=document.getElementById('date').value;
  if(!landlord||!tenant||!property||isNaN(days)||!date){alert('Fill in landlord, tenant, property, days and date.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px;font-weight:700;margin:12px 0 4px">EVICTION NOTICE (DRAFT)</h3><p>From <b>'+landlord+'</b> to <b>'+tenant+'</b>, for '+property+'.</p><p>You must vacate by <b>'+noticeDate(date, days)+'</b> ('+days+' days from '+date+').</p><p>Template only, not legal advice.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
