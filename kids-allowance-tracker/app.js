
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function allowanceBalance(allowance, spent){return Math.round((allowance-spent)*100)/100;}
function calcAllowance(){
  var allowance=parseFloat(document.getElementById('allowance').value);
  var spent=parseFloat(document.getElementById('spent').value)||0;
  if(isNaN(allowance)){alert('Enter a weekly allowance.');return;}
  var left=allowanceBalance(allowance, spent);
  document.getElementById('out').innerHTML='<h3>ALLOWANCE</h3><p>Allowance '+m(allowance,2)+', spent '+m(spent,2)+'.</p><p style="font-size:24px">'+(left>=0?'<b>'+m(left,2)+' left</b> this week.':'<b>Over by '+m(Math.abs(left),2)+'</b> — no more spending this week.')+'</p>';
  document.getElementById('out').style.display='block';
}
