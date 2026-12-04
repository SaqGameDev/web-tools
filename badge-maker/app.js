
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildBadge(){
  var name=document.getElementById('name').value.trim()||'Name';
  var role=document.getElementById('role').value.trim()||'';
  var event=document.getElementById('event').value.trim()||'';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BADGE</h3>'
    +'<div style="border:2px solid #3355ff;border-radius:10px;padding:20px;max-width:280px;text-align:center">'
    +'<p style="font-size:22px;font-weight:bold;margin:0">'+name+'</p>'
    +(role?'<p style="margin:4px 0">'+role+'</p>':'')
    +(event?'<p style="margin:4px 0;color:var(--muted)">'+event+'</p>':'')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
