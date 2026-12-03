
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcFI(){
  var exp=+document.getElementById('exp').value||0, saved=+document.getElementById('saved').value||0;
  var PMT=+document.getElementById('monthly').value||0, r=(+document.getElementById('ret').value||0)/100;
  if(exp<=0){alert('Enter your yearly expenses.');return;}
  var target=exp*25, bal=saved, months=0;
  while(bal<target && months<1200){bal=bal*(1+r/12)+PMT; months++;}
  var date=new Date(); date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<p style="font-size:26px;margin:0 0 8px">Your FI number: <b>$'+target.toLocaleString()+'</b></p>(25 × $'+exp.toLocaleString()+' yearly expenses)<br>At 4% withdrawal that pays <b>$'+(target*0.04/12).toLocaleString('en-US',{maximumFractionDigits:0})+'/month</b> — your expenses, covered.<br>'+(bal>=target?'You reach it in <b>'+months+' months ('+(months/12).toFixed(1)+' years)</b> — around <b>'+date.toLocaleDateString([], {month:'long', year:'numeric'})+'</b>.':'More than 100 years at this rate — raise the monthly investing or cut expenses.');
  document.getElementById('out').style.display='block';
}
