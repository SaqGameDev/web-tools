
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeReviewReply(){
  var business=document.getElementById('business').value.trim();
  var reviewer=document.getElementById('reviewer').value.trim();
  var type=document.getElementById('type').value;
  if(!business||!reviewer){alert('Fill in business and reviewer.');return;}
  var text=type==='positive'
   ? 'Hi '+reviewer+', thank you for the kind review of '+business+'. We are glad you enjoyed it.'
   : 'Hi '+reviewer+', thank you for telling us. We are sorry about your experience with '+business+' and we would like to make it right — please contact us.';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">REVIEW REPLY (DRAFT)</h3><p>'+text+'</p>';
  document.getElementById('out').style.display='block';
}
