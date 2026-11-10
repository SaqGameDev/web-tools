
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
  var fee=b-c, pct=c>0?fee/c*100:0;
  document.getElementById('out').innerHTML='Assignment fee: <b>$'+fee.toLocaleString()+'</b> ('+pct.toFixed(1)+'% of your contract price)<br>'+(fee>0?'The end buyer pays $'+b.toLocaleString()+' and you keep $'+fee.toLocaleString()+'.':'<b>No fee — the end buyer price is at or below your contract price. Renegotiate.</b>');
  document.getElementById('out').style.display='block';
}
