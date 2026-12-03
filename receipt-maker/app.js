
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeReceipt(){
  var rows=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {d:p[0]||'Item', q:+p[1]||0, pr:+p[2]||0};});
  var total=rows.reduce(function(s,r){return s+r.q*r.pr;},0);
  var no='R-'+Date.now().toString().slice(-6);
  document.getElementById('preview').innerHTML='<h3>RECEIPT '+no+'</h3><p><b>Seller:</b> '+document.getElementById('seller').value+'<br><b>Customer:</b> '+(document.getElementById('buyer').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'<br><b>Paid by:</b> '+document.getElementById('pm').value+'</p><table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.d+'</td><td>'+r.q+'</td><td>$'+r.pr.toFixed(2)+'</td><td>$'+(r.q*r.pr).toFixed(2)+'</td></tr>';}).join('')
    +'</table><p style="font-size:20px;margin:12px 0 0"><b>Total paid: $'+total.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p><p class="muted">Thank you for your purchase.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
