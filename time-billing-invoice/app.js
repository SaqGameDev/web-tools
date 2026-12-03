
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function billTime(){
  var fmt=function(n){return n.toLocaleString([],{minimumFractionDigits:2,maximumFractionDigits:2});};
  var rows=document.getElementById('entries').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {d:p[0]||'', t:p[1]||'Work', h:+p[2]||0, r:+p[3]||0};});
  var total=rows.reduce(function(s,r){return s+r.h*r.r;},0);
  var hours=rows.reduce(function(s,r){return s+r.h;},0);
  document.getElementById('preview').innerHTML='<h3>INVOICE — TIME BILLING</h3><p><b>From:</b> '+document.getElementById('biz').value+'<br><b>To:</b> '+(document.getElementById('client').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Date</th><th>Task</th><th>Hours</th><th>Rate</th><th>Amount</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.d+'</td><td>'+r.t+'</td><td>'+r.h+'</td><td>$'+fmt(r.r)+'</td><td>$'+fmt(r.h*r.r)+'</td></tr>';}).join('')
    +'</table><p>Total hours: <b>'+hours+'</b></p><p style="font-size:24px;margin:8px 0 0"><b>Total due: $'+fmt(total)+'</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
