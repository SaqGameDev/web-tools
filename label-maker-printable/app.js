
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildLabels(){
  var text=document.getElementById('text').value.trim()||'Label';
  var count=parseInt(document.getElementById('count').value,10)||4;
  if(count<1)count=1; if(count>12)count=12;
  var cells='';
  for(var i=0;i<count;i++){cells+='<div style="border:1px solid #333;border-radius:4px;padding:12px;text-align:center;font-weight:bold">'+text+'</div>';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LABELS — '+count+' per sheet</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:360px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
