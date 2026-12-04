
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){var n=parseFloat(v);return isNaN(n)?v:n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function buildRental(){
  var name=document.getElementById('name').value.trim()||'Your Name';
  var property=document.getElementById('property').value.trim()||'the property';
  var income=document.getElementById('income').value||'';
  var date=document.getElementById('date').value||'';
  var refs=document.getElementById('refs').value.trim()||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">RENTAL APPLICATION LETTER</h3>'
    +'<p>Dear Landlord,</p>'
    +'<p>I am writing to apply to rent '+property+'.'+(date?' I would like to move in on '+date+'.':'')+'</p>'
    +(income?'<p>My monthly income is '+m(income,0)+'.</p>':'')
    +(refs?'<p><b>References:</b> '+refs+'</p>':'')
    +'<p>Thank you for considering my application.</p>'
    +'<p>Yours sincerely,<br>'+name+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
