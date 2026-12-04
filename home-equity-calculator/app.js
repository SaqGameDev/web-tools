
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcEquity(){
  var value=+document.getElementById('value').value||0, bal=+document.getElementById('bal').value||0;
  if(value<=0){alert('Enter the home value.');return;}
  var eq=value-bal, pct=value>0?eq/value*100:0, borrow=Math.max(0,value*0.8-bal);
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Home equity: $'+m(eq,2,2)+'</p>You own <b>'+pct.toFixed(1)+'%</b> of your home.<br>At an 80% loan-to-value limit you could borrow up to <b>$'+m(borrow,2,2)+'</b> more against it.<br><span class="muted">Borrowing against your home puts it at risk — only do it for a clear purpose.</span>';
  document.getElementById('out').style.display='block';
}
