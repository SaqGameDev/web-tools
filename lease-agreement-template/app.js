
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genLease(){
  var L=document.getElementById('landlord').value.trim()||'Landlord';
  var T=document.getElementById('tenant').value.trim()||'Tenant';
  document.getElementById('preview').innerHTML='<h3>RESIDENTIAL LEASE AGREEMENT</h3>'
    +'<p><b>Landlord:</b> '+L+'<br><b>Tenant:</b> '+T+'<br><b>Property:</b> '+(document.getElementById('prop').value||'—')+'</p>'
    +'<p><b>1. Term.</b> This lease runs for '+document.getElementById('term').value+' months from '+(document.getElementById('start').value||'the start date')+'.</p>'
    +'<p><b>2. Rent.</b> $'+(+document.getElementById('rent').value||0).toFixed(2)+' per month, due on the 1st of each month.</p>'
    +'<p><b>3. Deposit.</b> $'+(+document.getElementById('dep').value||0).toFixed(2)+' held as a security deposit, returned at the end of the tenancy less any lawful deductions.</p>'
    +'<p><b>4. Use.</b> The property is for residential use only. The tenant will keep it clean and report damage promptly.</p>'
    +'<p><b>5. End.</b> Either party may end the lease with written notice as required by local law.</p>'
    +'<p><br>Landlord signature: ______________________ &nbsp; Tenant signature: ______________________</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
