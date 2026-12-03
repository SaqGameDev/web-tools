
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function explainPay(){
  var gross=+document.getElementById('gross').value||0;
  var deds=document.getElementById('deds').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Deduction', a:+p[1]||0};});
  if(gross<=0){alert('Enter your gross pay.');return;}
  var total=deds.reduce(function(s,d){return s+d.a;},0), net=gross-total;
  document.getElementById('out').innerHTML='<p>Gross: <b>$'+gross.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>'
    +deds.map(function(d){return '<p>'+d.n+': $'+d.a.toFixed(2)+' ('+(d.a/gross*100).toFixed(1)+'% of gross)</p>';}).join('')
    +'<p>Total deductions: <b>$'+total.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' ('+(total/gross*100).toFixed(1)+'%)</b></p><p style="font-size:24px;margin:12px 0 0">Take-home pay: <b>$'+net.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>';
  document.getElementById('out').style.display='block';
}
