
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


function compareCE(){
  var crate=+document.getElementById('crate').value||0, hrs=+document.getElementById('hrs').value||0;
  var sal=+document.getElementById('sal').value||0, on=(+document.getElementById('oncost').value||0)/100;
  var wks=+document.getElementById('weeks').value||0;
  if(crate<=0||sal<=0){alert('Enter contractor rate and employee salary.');return;}
  var conCost=crate*hrs*wks, empCost=sal*(1+on);
  document.getElementById('out').innerHTML='Contractor: <b>$'+conCost.toLocaleString()+'/yr</b> ($'+crate+'/hr × '+hrs+'h × '+wks+' wks)<br>Employee: <b>$'+empCost.toLocaleString()+'/yr</b> ($'+sal.toLocaleString()+' salary + '+(on*100).toFixed(0)+'% on-costs)<br><br><b>'+(conCost<empCost?'Contractor is cheaper by $'+(empCost-conCost).toLocaleString()+'/yr.':'Employee is cheaper by $'+(conCost-empCost).toLocaleString()+'/yr.')+'</b><br><span class="muted">Cost is not everything: employees bring loyalty and control, contractors bring flexibility and no long-term commitment. Misclassifying an employee as a contractor can bring fines — check your local rules.</span>';
  document.getElementById('out').style.display='block';
}
