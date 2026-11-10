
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


function draftReminder(){
  var client=document.getElementById('client').value.trim()||'there';
  var inv=document.getElementById('inv').value.trim()||'—';
  var amt=(+document.getElementById('amt').value||0).toFixed(2);
  var days=+document.getElementById('days').value||0;
  var sender=document.getElementById('sender').value.trim();
  var tone=document.getElementById('tone').value;
  var open=tone==='polite'?'I hope you are well. I am writing with a friendly reminder about the invoice below.':tone==='firm'?'I am writing about the overdue invoice below, which is now '+days+' days past its due date. Please arrange payment as soon as possible.':'This is a final notice. The invoice below is '+days+' days overdue. Please pay within 7 days to avoid further action.';
  var close=tone==='polite'?'Thank you — please let me know if there is any problem with the invoice.':tone==='firm'?'Thank you for sorting this promptly.':'If payment is not received within 7 days, we will have to consider next steps.';
  document.getElementById('preview').innerHTML='<p>Dear '+client+',</p><p>'+open+'</p><p><b>Invoice:</b> '+inv+'<br><b>Amount:</b> $'+amt+'<br><b>Days overdue:</b> '+days+'</p><p>'+close+'</p><p>Kind regards,<br>'+sender+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('copyBtn').style.display='inline-block';
}
