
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


function calcLB(){
  var price=+document.getElementById('price').value||0, down=+document.getElementById('down').value||0;
  var r=(+document.getElementById('lrate').value||0)/100/12, n=(+document.getElementById('lyears').value||0)*12;
  var lease=+document.getElementById('lease').value||0, ly=(+document.getElementById('leaseYears').value||0);
  var resid=+document.getElementById('resid').value||0;
  if(price<=0||n<=0||ly<=0){alert('Enter car price, loan term and lease term.');return;}
  var P=price-down, m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var buyCost=down+m*n-resid;
  var years=n/12, leaseCost=lease*12*years;
  document.getElementById('out').innerHTML='Buying over '+years+' years: down $'+down.toLocaleString()+' + payments $'+(m*n).toFixed(0)+' − car still worth $'+resid.toLocaleString()+' = <b>$'+buyCost.toFixed(0)+'</b><br>Leasing over the same '+years+' years: <b>$'+leaseCost.toFixed(0)+'</b> (and you own nothing at the end)<br><br><b>'+(buyCost<leaseCost?'Buying wins by $'+(leaseCost-buyCost).toFixed(0)+'.':'Leasing wins by $'+(buyCost-leaseCost).toFixed(0)+'.')+'</b>';
  document.getElementById('out').style.display='block';
}
