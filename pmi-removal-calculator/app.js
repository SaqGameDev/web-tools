
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcPMI(){
  var value=+document.getElementById('value').value||0, bal=+document.getElementById('bal').value||0;
  var pmi=+document.getElementById('pmi').value||0;
  if(value<=0||bal<=0){alert('Enter home value and loan balance.');return;}
  var ltv=bal/value*100, target=value*0.8, need=Math.max(0,bal-target);
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:12px 0 4px">Loan-to-value: '+ltv.toFixed(1)+'%</p>'+(ltv<=80?'<b>You are at or below 80% — ask your servicer to remove PMI now and save $'+pmi.toFixed(2)+'/month ($'+(pmi*12).toFixed(2)+'/year).</b>':'You need to pay down <b>$'+m(need,2,2)+'</b> more to reach 80% LTV ($'+m(target,2,2)+' balance).<br>Once PMI drops you save <b>$'+pmi.toFixed(2)+'/month</b>.');
  document.getElementById('out').style.display='block';
}
