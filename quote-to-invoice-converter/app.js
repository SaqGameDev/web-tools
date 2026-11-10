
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


function convertQI(){
  var rows=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', q:+p[1]||0, u:+p[2]||0};});
  var total=rows.reduce(function(s,r){return s+r.q*r.u;},0);
  var dueDate=new Date(); dueDate.setDate(dueDate.getDate()+(+document.getElementById('due').value||14));
  var invNo='INV-'+(document.getElementById('quote').value||'001').replace(/[^0-9]/g,'');
  document.getElementById('preview').innerHTML='<h3>INVOICE '+invNo+'</h3><p><b>From quote:</b> '+(document.getElementById('quote').value||'—')+'<br><b>To:</b> '+(document.getElementById('client').value||'—')+'<br><b>Invoice date:</b> '+new Date().toLocaleDateString()+'<br><b>Payment due:</b> '+dueDate.toLocaleDateString()+'</p><table><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th></tr>'
    +rows.map(function(r){return '<tr><td>'+r.n+'</td><td>'+r.q+'</td><td>$'+r.u.toFixed(2)+'</td><td>$'+(r.q*r.u).toFixed(2)+'</td></tr>';}).join('')
    +'</table><p><b>Total due: $'+total.toFixed(2)+'</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
