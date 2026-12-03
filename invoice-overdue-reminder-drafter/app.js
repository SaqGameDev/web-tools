
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function draftReminder(){
  var client=document.getElementById('client').value.trim()||'there';
  var inv=document.getElementById('inv').value.trim()||'—';
  var amt=(+document.getElementById('amt').value||0).toLocaleString([],{minimumFractionDigits:2,maximumFractionDigits:2});
  var days=+document.getElementById('days').value||0;
  var sender=document.getElementById('sender').value.trim();
  var tone=document.getElementById('tone').value;
  var open=tone==='polite'?'I hope you are well. I am writing with a friendly reminder about the invoice below.':tone==='firm'?'I am writing about the overdue invoice below, which is now '+days+' days past its due date. Please arrange payment as soon as possible.':'This is a final notice. The invoice below is '+days+' days overdue. Please pay within 7 days to avoid further action.';
  var close=tone==='polite'?'Thank you — please let me know if there is any problem with the invoice.':tone==='firm'?'Thank you for sorting this promptly.':'If payment is not received within 7 days, we will have to consider next steps.';
  document.getElementById('preview').innerHTML='<p>Dear '+client+',</p><p>'+open+'</p><p><b>Invoice:</b> '+inv+'<br><b>Amount:</b> <span style="font-size:20px"><b>$'+amt+'</b></span><br><b>Days overdue:</b> '+days+'</p><p>'+close+'</p><p>Kind regards,<br>'+sender+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
