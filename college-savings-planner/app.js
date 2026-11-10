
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


function calcCollege(){
  var cost=+document.getElementById('cost').value||0, yrs=+document.getElementById('years').value||0;
  var inf=(+document.getElementById('inf').value||0)/100, cy=+document.getElementById('cyears').value||0;
  var saved=+document.getElementById('saved').value||0, r=(+document.getElementById('ret').value||0)/100;
  if(cost<=0||yrs<=0){alert('Enter a cost and years.');return;}
  var futureYearCost=cost*Math.pow(1+inf,yrs);
  var total=0; for(var i=0;i<cy;i++){total+=futureYearCost*Math.pow(1+inf,i);}
  var grown=saved*Math.pow(1+r,yrs);
  var need=Math.max(0,total-grown);
  var n=12, f=Math.pow(1+r/n,n*yrs), monthly=r>0 ? need/((f-1)/(r/n)) : need/(n*yrs);
  document.getElementById('out').innerHTML='Cost when college starts: <b>$'+futureYearCost.toFixed(0)+'/year</b><br>Total for '+cy+' years: <b>$'+total.toFixed(0)+'</b><br>Your savings grow to: $'+grown.toFixed(0)+'<br>Still to fund: <b>$'+need.toFixed(0)+'</b><br>Save <b>$'+monthly.toFixed(2)+'/month</b> from now.';
  document.getElementById('out').style.display='block';
}
