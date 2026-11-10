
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


function genLease(){
  var L=document.getElementById('landlord').value.trim()||'Landlord';
  var T=document.getElementById('tenant').value.trim()||'Tenant';
  document.getElementById('preview').innerHTML='<h3>RESIDENTIAL LEASE AGREEMENT</h3>'
    +'<p><b>Landlord:</b> '+L+'<br><b>Tenant:</b> '+T+'<br><b>Property:</b> '+(document.getElementById('prop').value||'—')+'</p>'
    +'<p><b>1. Term.</b> This lease runs for '+document.getElementById('term').value+' months from '+(document.getElementById('start').value||'the start date')+'.</p>'
    +'<p><b>2. Rent.</b> $'+(+document.getElementById('rent').value||0).toFixed(2)+' per month, due on the 1st of each month.</p>'
    +'<p><b>3. Deposit.</b> $'+(+document.getElementById('dep').value||0).toFixed(2)+' held as a security deposit, returned at the end of the tenancy less any lawful deductions.</p>'
    +'<p><b>4. Use.</b> The property is for residential use only. The tenant will keep it clean and report damage promptly.</p>'
    +'<p><b>5. End.</b> Either party may end the lease with written notice as required by local law.</p>'
    +'<p><br>Landlord signature: ______________________ &nbsp; Tenant signature: ______________________</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
