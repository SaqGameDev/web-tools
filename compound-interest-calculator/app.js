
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


function calcCI(){
  var P=+document.getElementById('principal').value||0, PMT=+document.getElementById('contrib').value||0;
  var r=(+document.getElementById('rate').value||0)/100, t=+document.getElementById('years').value||0;
  if(t<=0){alert('Enter a number of years.');return;}
  var n=12, f=Math.pow(1+r/n, n*t), fv=P*f + (r>0 ? PMT*(f-1)/(r/n) : PMT*n*t);
  var paid=P+PMT*n*t;
  var rows=''; for(var y=1;y<=Math.min(t,10);y++){var fy=Math.pow(1+r/n,n*y);var v=P*fy+(r>0?PMT*(fy-1)/(r/n):PMT*n*y);rows+='<tr><td>Year '+y+'</td><td>$'+v.toFixed(0)+'</td></tr>';}
  document.getElementById('out').innerHTML='Future value: <b>$'+fv.toFixed(2)+'</b><br>You put in: $'+paid.toFixed(2)+'<br>Interest earned: <b>$'+(fv-paid).toFixed(2)+'</b><br><br><table><tr><th></th><th>Balance</th></tr>'+rows+'</table>'+(t>10?'<p class="muted">First 10 years shown.</p>':'');
  document.getElementById('out').style.display='block';
}
