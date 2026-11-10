
// ---- Shared paywall: 3 free uses, then one-time Paddle payment unlocks full access ----
(function(){
  var cfg = window.WT_PADDLE || {};
  var slug = cfg.toolSlug || 'tool';
  var usesKey = 'wt_uses_' + slug, unlockKey = 'wt_unlock_' + slug;
  var FREE_USES = 3;
  function uses(){ return parseInt(localStorage.getItem(usesKey) || '0', 10); }
  function unlocked(){ return localStorage.getItem(unlockKey) === 'yes'; }
  function showUses(){
    var el = document.getElementById('usesLeft');
    if (el) el.textContent = unlocked() ? 'Full access unlocked — thank you!'
      : (FREE_USES - uses()) + ' free uses left. One-time payment unlocks unlimited use.';
  }
  window.WT = {
    guard: function(fn){
      if (unlocked()) { fn(); showUses(); return; }
      if (uses() < FREE_USES) {
        localStorage.setItem(usesKey, String(uses() + 1)); fn(); showUses();
        if (uses() >= FREE_USES) setTimeout(showPaywall, 400);
        return;
      }
      showPaywall();
    },
    isUnlocked: unlocked
  };
  function showPaywall(){
    var w = document.getElementById('paywall'); if (w) w.style.display = 'flex';
  }
  window.WT_closePaywall = function(){
    var w = document.getElementById('paywall'); if (w) w.style.display = 'none';
  };
  window.WT_buy = function(){
    var note = document.getElementById('payNote');
    if (!cfg.clientToken || !window.Paddle) {
      if (note) note.textContent = 'Secure checkout is being connected for this tool. Please check back shortly — you will not be charged until checkout is live.';
      return;
    }
    window.Paddle.Checkout.open({ items: [{ priceId: cfg.priceId, quantity: 1 }] });
  };
  window.WT_restore = function(){
    var v = (document.getElementById('txnId') || {}).value || '';
    if (/^txn_[A-Za-z0-9]+$/.test(v.trim())) {
      localStorage.setItem(unlockKey, 'yes'); WT_closePaywall(); showUses();
      alert('Access restored on this device.');
    } else { alert('Enter a valid Paddle transaction ID (starts with txn_).'); }
  };
  document.addEventListener('DOMContentLoaded', function(){
    showUses();
    if (cfg.clientToken) {
      var s = document.createElement('script');
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.onload = function(){
        window.Paddle.Initialize({ token: cfg.clientToken,
          eventCallback: function(e){ if (e && e.name === 'checkout.completed') {
            localStorage.setItem(unlockKey, 'yes'); WT_closePaywall(); showUses(); } } });
      };
      document.head.appendChild(s);
    }
  });
})();


function addRow(d='',q=1,p=0){var d2=document.createElement('div');d2.className='row';
d2.innerHTML='<div><input class="d" placeholder="Description" value="'+d+'"></div><div style="display:flex;gap:8px"><input class="q" type="number" value="'+q+'" min="1"><input class="p" type="number" value="'+p+'" min="0" step="0.01"></div>';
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
