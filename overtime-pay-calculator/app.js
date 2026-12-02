
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcOT(){
  var rate=+document.getElementById('rate').value||0, reg=+document.getElementById('reg').value||0;
  var ot=+document.getElementById('ot').value||0, mult=+document.getElementById('mult').value;
  if(rate<=0){alert('Enter your hourly rate.');return;}
  var regPay=reg*rate, otPay=ot*rate*mult;
  document.getElementById('out').innerHTML='Regular pay ('+reg+'h): $'+regPay.toFixed(2)+'<br>Overtime pay ('+ot+'h at '+mult+'x = $'+(rate*mult).toFixed(2)+'/h): $'+otPay.toFixed(2)+'<p style="font-size:24px;margin:12px 0 0">Total this week: <b>$'+(regPay+otPay).toFixed(2)+'</b></p>';
  document.getElementById('out').style.display='block';
}
