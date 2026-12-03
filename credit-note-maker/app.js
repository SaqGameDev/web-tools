
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCN(){
  var rows=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', q:+p[1]||0, u:+p[2]||0};});
  var total=rows.reduce(function(s,r){return s+r.q*r.u;},0);
  document.getElementById('preview').innerHTML='<h3>CREDIT NOTE '+(document.getElementById('cn').value||'')+'</h3><p><b>Customer:</b> '+(document.getElementById('cust').value||'—')+'<br><b>Against invoice:</b> '+(document.getElementById('inv').value||'—')+'<br><b>Reason:</b> '+document.getElementById('reason').value+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.n+'</td><td>'+r.q+'</td><td>$'+r.u.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td><td>-$'+(r.q*r.u).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>';}).join('')
    +'</table><p style="font-size:24px;font-weight:700">Credit total: -$'+total.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
