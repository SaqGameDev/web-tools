
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convertRate(){
  var r=(+document.getElementById('rate').value||0)/100, n=+document.getElementById('freq').value;
  var dir=document.getElementById('dir').value, res;
  if(dir==='apr2apy'){res=(Math.pow(1+r/n,n)-1)*100;
    document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:4px 0">'+(+document.getElementById('rate').value)+'% APR compounded '+n+'x/yr = '+res.toFixed(3)+'% APY</p><span class="muted">APY is the true yearly rate once compounding is counted.</span>';}
  else {res=(n*(Math.pow(1+r,1/n)-1))*100;
    document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:4px 0">'+(+document.getElementById('rate').value)+'% APY = '+res.toFixed(3)+'% APR compounded '+n+'x/yr</p>';}
  document.getElementById('out').style.display='block';
}
