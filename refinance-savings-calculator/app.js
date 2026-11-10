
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


function pay(P,r,n){return P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function calcRefi(){
  var bal=+document.getElementById('bal').value||0;
  var cr=(+document.getElementById('crate').value||0)/100/12, cn=(+document.getElementById('cyears').value||0)*12;
  var nr=(+document.getElementById('nrate').value||0)/100/12, nn=(+document.getElementById('nyears').value||0)*12;
  var costs=+document.getElementById('costs').value||0;
  if(bal<=0||cn<=0||nn<=0){alert('Enter balance and terms.');return;}
  var mOld=pay(bal,cr,cn), mNew=pay(bal,nr,nn);
  var saveMo=mOld-mNew, breakEven=saveMo>0?costs/saveMo:Infinity;
  var totOld=mOld*cn, totNew=mNew*nn+costs;
  document.getElementById('out').innerHTML='Current payment: <b>$'+mOld.toFixed(2)+'/mo</b> — total remaining <b>$'+totOld.toFixed(0)+'</b><br>New payment: <b>$'+mNew.toFixed(2)+'/mo</b> — total with costs <b>$'+totNew.toFixed(0)+'</b><br>Monthly saving: <b>$'+saveMo.toFixed(2)+'</b><br>'
    +(saveMo>0?('Break-even on closing costs: <b>'+breakEven.toFixed(1)+' months</b><br>'+(totNew<totOld?'<b>Refinancing saves $'+(totOld-totNew).toFixed(0)+' overall.</b>':'<b>Lower payment, but you pay $'+(totNew-totOld).toFixed(0)+' MORE overall</b> — the longer term restarts the interest clock.')):'<b>The new payment is higher — refinancing does not help at this rate.</b>');
  document.getElementById('out').style.display='block';
}
