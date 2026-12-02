
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function addRow(d='',q=1,p=0){var d2=document.createElement('div');d2.className='row';
d2.innerHTML='<div><input class="d" aria-label="Item description" placeholder="Description" value="'+d+'"></div><div style="display:flex;gap:8px"><input class="q" aria-label="Quantity" type="number" value="'+q+'" min="1"><input class="p" aria-label="Price" type="number" value="'+p+'" min="0" step="0.01"></div>';
document.getElementById('items').appendChild(d2);}
addRow('Design work',1,50);addRow('Revisions',2,25);
function money(n){return '$'+n.toFixed(2);}
function makeInvoice(){
  var rows=[...document.querySelectorAll('#items .row')].map(function(r){return{
    d:r.querySelector('.d').value||'Item',q:+r.querySelector('.q').value||0,p:+r.querySelector('.p').value||0};});
  var sub=rows.reduce(function(s,r){return s+r.q*r.p;},0);
  var tax=sub*(+document.getElementById('tax').value||0)/100, total=sub+tax;
  var html='<h3>INVOICE '+document.getElementById('invno').value+'</h3><p><b>From:</b> '+document.getElementById('biz').value+'<br><b>To:</b> '+(document.getElementById('client').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.d+'</td><td>'+r.q+'</td><td>'+money(r.p)+'</td><td>'+money(r.q*r.p)+'</td></tr>';}).join('')
    +'</table><p>Subtotal: '+money(sub)+'<br>Tax: '+money(tax)+'<br><b>Total due: '+money(total)+'</b></p>';
  var pv=document.getElementById('preview'); pv.innerHTML=html; pv.style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
