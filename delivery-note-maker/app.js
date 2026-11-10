
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildDN(){
  var rows=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', q:+p[1]||0};});
  document.getElementById('preview').innerHTML='<h3>DELIVERY NOTE '+(document.getElementById('dn').value||'')+'</h3><p><b>Customer:</b> '+(document.getElementById('cust').value||'—')+'<br><b>Address:</b> '+(document.getElementById('addr').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Item</th><th>Qty</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.n+'</td><td>'+r.q+'</td></tr>';}).join('')
    +'</table><p><br>Received by: ______________________ &nbsp; Signature: ______________________</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
