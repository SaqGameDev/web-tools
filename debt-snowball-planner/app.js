
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcSnowball(){
  var debts=document.getElementById('debts').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {name:p[0]||'Debt', bal:+p[1]||0, apr:(+p[2]||0)/100/12, min:+p[3]||0};});
  if(!debts.length){alert('Enter at least one debt.');return;}
  debts.sort(function(a,b){return a.bal-b.bal;});
  var extra=+document.getElementById('extra').value||0, totalInterest=0, months=0, order=[];
  var ds=debts.map(function(d){return {name:d.name,bal:d.bal,apr:d.apr,min:d.min};});
  while(ds.some(function(d){return d.bal>0.005;}) && months<600){
    months++;
    var alive=ds.filter(function(d){return d.bal>0.005;});
    var budget=extra+alive.reduce(function(s,d){return s+d.min;},0);
    alive.forEach(function(d){var intr=d.bal*d.apr; totalInterest+=intr; d.bal+=intr;});
    // minimums first (smallest debt first for the snowball order)
    var remaining=budget;
    alive.forEach(function(d){var p=Math.min(d.min, d.bal); d.bal-=p; remaining-=p;});
    // all leftover goes to the smallest remaining balance
    var target=ds.filter(function(d){return d.bal>0.005;}).sort(function(a,b){return a.bal-b.bal;})[0];
    if(target && remaining>0){var p2=Math.min(remaining, target.bal); target.bal-=p2; remaining-=p2;}
    ds.filter(function(d){return d.bal<=0.005 && order.indexOf(d.name)<0;}).forEach(function(d){order.push(d.name);});
  }
  document.getElementById('out').innerHTML='Pay off in this order: <b>'+order.join(' → ')+'</b><br><p style="font-size:24px;margin:8px 0">Debt-free in: <b>'+months+' months ('+(months/12).toFixed(1)+' years)</b></p>Total interest paid: <b>$'+totalInterest.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b><br><span class="muted">Snowball rule: minimums on everything, every spare dollar at the smallest balance.</span>';
  document.getElementById('out').style.display='block';
}
