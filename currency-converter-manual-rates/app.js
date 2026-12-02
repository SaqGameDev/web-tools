
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convertCur(){
  var rate=+document.getElementById('rate').value||0, amt=+document.getElementById('amt').value||0;
  var f=document.getElementById('from').value.trim()||'FROM', t=document.getElementById('to').value.trim()||'TO';
  if(rate<=0||amt<=0){alert('Enter a rate and an amount.');return;}
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:4px 0">'+amt.toLocaleString(undefined,{maximumFractionDigits:2})+' '+f+' = '+(amt*rate).toLocaleString(undefined,{maximumFractionDigits:2})+' '+t+'</p><span class="muted">At your rate of 1 '+f+' = '+rate+' '+t+'.</span>';
  document.getElementById('out').style.display='block';
}
