
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function reminderDate(dateStr, days){var d=new Date(dateStr); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function makeReminder(){
  var invoice=document.getElementById('invoice').value.trim();
  var client=document.getElementById('client').value.trim();
  var due=document.getElementById('due').value;
  var days=parseInt(document.getElementById('days').value,10);
  if(!invoice||!client||!due||isNaN(days)){alert('Fill in invoice, client, due date and days.');return;}
  document.getElementById('out').innerHTML='<h3>INVOICE REMINDER</h3><p style="font-size:24px">Invoice '+invoice+' for '+client+' is due '+due+'. Remind on <b>'+reminderDate(due, days)+'</b> ('+days+' days after).</p>';
  document.getElementById('out').style.display='block';
}
