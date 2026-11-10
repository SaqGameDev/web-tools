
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


function calcMortgage(){
  var P=(+document.getElementById('price').value||0)-(+document.getElementById('down').value||0);
  var r=(+document.getElementById('rate').value||0)/100/12, n=(+document.getElementById('years').value||0)*12;
  if(P<=0||r<=0||n<=0){alert('Enter a price, rate and term.');return;}
  var m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var bal=P, rows='';
  for(var i=1;i<=Math.min(12,n);i++){var intr=bal*r, prin=m-intr; bal-=prin;
    rows+='<tr><td>'+i+'</td><td>$'+intr.toFixed(2)+'</td><td>$'+prin.toFixed(2)+'</td><td>$'+bal.toFixed(2)+'</td></tr>';}
  document.getElementById('out').innerHTML='Monthly payment: <b>$'+m.toFixed(2)+'</b><br>Total paid: <b>$'+(m*n).toFixed(2)+'</b><br>Total interest: <b>$'+(m*n-P).toFixed(2)+'</b><br><br><table><tr><th>Month</th><th>Interest</th><th>Principal</th><th>Balance</th></tr>'+rows+'</table>';
  document.getElementById('out').style.display='block';
}
