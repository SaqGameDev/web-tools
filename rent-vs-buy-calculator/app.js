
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


function calcRvB(){
  var rent=+document.getElementById('rent').value||0, price=+document.getElementById('hprice').value||0;
  var down=+document.getElementById('hdown').value||0, r=(+document.getElementById('hrate').value||0)/100/12;
  var n=(+document.getElementById('hyears').value||0)*12, stay=+document.getElementById('stay').value||0;
  var P=price-down, m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var months=stay*12, rentTotal=rent*months;
  var ownMonthly=m + price*0.01/12 + 150; // P&I + ~1% tax + $150 upkeep/insurance
  var bal=P; for(var i=0;i<months;i++){bal-= (m-bal*r);}
  var equity=down+(P-bal), buyTotal=ownMonthly*months-equity;
  var verdict=buyTotal<rentTotal?'Buying wins by $'+(rentTotal-buyTotal).toFixed(0)+' over '+stay+' years.':'Renting wins by $'+(buyTotal-rentTotal).toFixed(0)+' over '+stay+' years.';
  document.getElementById('out').innerHTML='Renting total: <b>$'+rentTotal.toFixed(0)+'</b><br>Buying total cost (after equity built): <b>$'+buyTotal.toFixed(0)+'</b><br>Monthly owning cost: $'+ownMonthly.toFixed(0)+' vs rent $'+rent+'<br><br><b>'+verdict+'</b>';
  document.getElementById('out').style.display='block';
}
