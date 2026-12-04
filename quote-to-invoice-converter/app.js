
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function convertQI(){
  var rows=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', q:+p[1]||0, u:+p[2]||0};});
  var total=rows.reduce(function(s,r){return s+r.q*r.u;},0);
  var dueDate=new Date(); dueDate.setDate(dueDate.getDate()+(+document.getElementById('due').value||14));
  var invNo='INV-'+(document.getElementById('quote').value||'001').replace(/[^0-9]/g,'');
  document.getElementById('preview').innerHTML='<h3>INVOICE '+invNo+'</h3><p><b>From quote:</b> '+(document.getElementById('quote').value||'—')+'<br><b>To:</b> '+(document.getElementById('client').value||'—')+'<br><b>Invoice date:</b> '+new Date().toLocaleDateString()+'<br><b>Payment due:</b> '+dueDate.toLocaleDateString()+'</p><table><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.n+'</td><td>'+r.q+'</td><td>$'+r.u.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td><td>$'+(r.q*r.u).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>';}).join('')
    +'</table><p style="font-size:24px;margin:12px 0 0"><b>Total due: $'+total.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
