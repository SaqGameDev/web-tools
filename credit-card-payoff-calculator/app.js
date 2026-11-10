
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


function payoff(bal, r, pay){var b=bal, m=0, intr=0;
  while(b>0.005 && m<1200){var i=b*r; intr+=i; var p=Math.min(pay, b+i); b=b+i-p; m++;}
  return {months:m, interest:intr};}
function calcCC(){
  var bal=+document.getElementById('bal').value||0, r=(+document.getElementById('apr').value||0)/100/12;
  var pay=+document.getElementById('pay').value||0;
  if(bal<=0||pay<=0){alert('Enter a balance and a payment.');return;}
  if(r>0 && pay<=bal*r){document.getElementById('out').innerHTML='Payment $'+pay+' does not cover monthly interest ($'+(bal*r).toFixed(2)+') — the balance grows. Raise the payment.';document.getElementById('out').style.display='block';return;}
  var fixed=payoff(bal, r, pay);
  var minPay=Math.max(25, bal*0.02), mins=payoff(bal, r, minPay);
  document.getElementById('out').innerHTML='With $'+pay+'/mo: <b>'+fixed.months+' months</b>, interest <b>$'+fixed.interest.toFixed(2)+'</b><br>With minimum payments (~$'+minPay.toFixed(0)+'/mo): <b>'+mins.months+' months</b>, interest <b>$'+mins.interest.toFixed(2)+'</b><br><b>You save $'+(mins.interest-fixed.interest).toFixed(2)+' and '+(mins.months-fixed.months)+' months by paying $'+pay+' fixed.</b>';
  document.getElementById('out').style.display='block';
}
