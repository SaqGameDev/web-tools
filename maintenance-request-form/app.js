
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMaint(){
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">MAINTENANCE REQUEST — '+new Date().toLocaleDateString()+'</h3>'
    +'<p><b>Tenant:</b> '+(document.getElementById('tenant').value||'—')+'<br><b>Unit:</b> '+(document.getElementById('unit').value||'—')+'<br><b>Issue:</b> '+document.getElementById('issue').value+'<br><b>Priority:</b> '+document.getElementById('prio').value+'</p>'
    +'<p><b>Description:</b> '+document.getElementById('desc').value+'</p>'
    +'<p class="muted">Please confirm receipt and an expected repair date.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
