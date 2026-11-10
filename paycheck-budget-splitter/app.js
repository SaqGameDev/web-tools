
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function splitPay(){
  var pay=+document.getElementById('pay').value||0;
  var parts=[['Needs',+document.getElementById('needs').value||0],['Wants',+document.getElementById('wants').value||0],['Savings',+document.getElementById('save').value||0],['Extra debt payoff',+document.getElementById('debt').value||0]];
  var total=parts.reduce(function(s,p){return s+p[1];},0);
  if(pay<=0){alert('Enter a paycheck amount.');return;}
  if(total!==100){document.getElementById('out').innerHTML='Your percentages add to '+total+'% — they must add to 100%. Adjust them and try again.';document.getElementById('out').style.display='block';return;}
  document.getElementById('out').innerHTML=parts.map(function(p){return p[0]+': <b>$'+(pay*p[1]/100).toFixed(2)+'</b> ('+p[1]+'%)';}).join('<br>');
  document.getElementById('out').style.display='block';
}
