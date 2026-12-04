
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function braSize(band, bust){
  var diff=Math.round(bust-band);
  var cups=['AA','A','B','C','D','DD','E','F','G'];
  var cup=cups[diff] || 'D';
  return band+cup;
}
function showBraSize(){
  var band=parseFloat(document.getElementById('band').value);
  var bust=parseFloat(document.getElementById('bust').value);
  if(isNaN(band)||isNaN(bust)||bust<=band){alert('Enter band and bust — bust must be bigger than band.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BRA SIZE</h3><p>Your size is <b>'+braSize(band, bust)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
