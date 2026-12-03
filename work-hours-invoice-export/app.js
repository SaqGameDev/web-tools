
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WHROWS=[];
function buildWHInv(){
  WHROWS=document.getElementById('entries').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {d:p[0]||'', h:+p[1]||0, r:+p[2]||0, n:p[3]||''};});
  var total=WHROWS.reduce(function(s,r){return s+r.h*r.r;},0);
  var hours=WHROWS.reduce(function(s,r){return s+r.h;},0);
  document.getElementById('preview').innerHTML='<h3>INVOICE — WORKED HOURS</h3><p><b>From:</b> '+document.getElementById('biz').value+'<br><b>To:</b> '+(document.getElementById('client').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Date</th><th>Hours</th><th>Rate</th><th>Note</th><th>Amount</th></tr>'
    +WHROWS.map(function(r){return '<tr><td>'+r.d+'</td><td>'+r.h+'</td><td>$'+r.r.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td><td>'+r.n+'</td><td>$'+(r.h*r.r).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>';}).join('')
    +'</table><p>Total hours: <b>'+hours+'</b></p><p style="font-size:24px;font-weight:700;margin:8px 0">Total due: $'+total.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
  document.getElementById('csvBtn').style.display='inline-block';
}
function exportCSV(){
  var csv='Date,Hours,Rate,Note,Amount\n'+WHROWS.map(function(r){return r.d+','+r.h+','+r.r.toFixed(2)+','+r.n.replace(/,/g,' ')+','+(r.h*r.r).toFixed(2);}).join('\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='work-hours-invoice.csv'; a.click();
}
