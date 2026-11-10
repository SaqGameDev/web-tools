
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


function calc401k(){
  var sal=+document.getElementById('sal').value||0, mine=(+document.getElementById('mine').value||0)/100;
  var match=(+document.getElementById('match').value||0)/100, cap=(+document.getElementById('cap').value||0)/100;
  var yrs=+document.getElementById('years').value||0, r=(+document.getElementById('ret').value||0)/100;
  if(sal<=0||yrs<=0){alert('Enter a salary and years.');return;}
  var myYear=sal*mine, matchYear=sal*Math.min(mine,cap)*match;
  var missed=sal*Math.max(0,cap-mine)*match;
  var yearly=myYear+matchYear, n=12, f=Math.pow(1+r/n,n*yrs);
  var fv=r>0 ? yearly/12*(f-1)/(r/n) : yearly*yrs;
  document.getElementById('out').innerHTML='You put in: <b>$'+myYear.toFixed(0)+'/yr</b><br>Employer adds: <b>$'+matchYear.toFixed(0)+'/yr</b><br>Total in per year: <b>$'+yearly.toFixed(0)+'</b><br>Projected at retirement: <b>$'+fv.toFixed(0)+'</b>'
    +(missed>0?'<br><br><b>You are leaving $'+missed.toFixed(0)+'/yr of free match money behind.</b> Raising your contribution to '+((cap*100).toFixed(0))+'% gets all of it.':'<br><br><b>You get the full employer match. Nothing left on the table.</b>');
  document.getElementById('out').style.display='block';
}
