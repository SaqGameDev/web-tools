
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


function calcFlip(){
  var buy=+document.getElementById('buy').value||0, rehab=+document.getElementById('rehab').value||0;
  var hold=+document.getElementById('hold').value||0, sellPct=(+document.getElementById('sellpct').value||0)/100;
  var arv=+document.getElementById('arv').value||0;
  if(buy<=0||arv<=0){alert('Enter purchase price and ARV.');return;}
  var sellCost=arv*sellPct, totalCost=buy+rehab+hold+sellCost, profit=arv-totalCost;
  var roi=totalCost>0?profit/totalCost*100:0;
  document.getElementById('out').innerHTML='All-in cost: <b>$'+totalCost.toLocaleString()+'</b> (buy $'+buy.toLocaleString()+' + rehab $'+rehab.toLocaleString()+' + holding $'+hold.toLocaleString()+' + selling $'+sellCost.toLocaleString()+')<br>Sale price (ARV): $'+arv.toLocaleString()+'<br><b>Profit: $'+profit.toLocaleString()+' — ROI '+roi.toFixed(1)+'%</b><br>'+(profit>0?'<span class="muted">The flip makes money on these numbers. Double-check the ARV and rehab budget before you commit.</span>':'<b>This flip loses money on these numbers — walk away or renegotiate the price.</b>');
  document.getElementById('out').style.display='block';
}
