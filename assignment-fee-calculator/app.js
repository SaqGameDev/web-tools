
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcFee(){
  var c=+document.getElementById('contract').value||0, b=+document.getElementById('buyer').value||0;
  if(c<=0||b<=0){alert('Enter both prices.');return;}
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  var fee=b-c, pct=c>0?fee/c*100:0;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Assignment fee: $'+m(fee)+'</p><p>('+pct.toFixed(1)+'% of your contract price)</p>'+(fee>0?'<p>The end buyer pays $'+m(b)+' and you keep $'+m(fee)+'.</p>':'<p><b>No fee — the end buyer price is at or below your contract price. Renegotiate.</b></p>');
  document.getElementById('out').style.display='block';
}
