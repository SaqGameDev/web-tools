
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


var TERMS={
 receipt:{d:'You are paid as soon as the invoice is sent. Best for cash flow.', w:0, days:0},
 net7:{d:'The client has 7 days to pay. Good — you wait about a week.', w:1, days:7},
 net14:{d:'The client has 14 days to pay. Reasonable for most small jobs.', w:1, days:14},
 net30:{d:'The client has 30 days to pay — the most common term. You fund a month of work before you see the money.', w:2, days:30},
 net60:{d:'The client has 60 days to pay. Two months of waiting — only accept this for big, reliable clients.', w:3, days:60},
 net90:{d:'The client has 90 days to pay. Three months. This can break a small business — push back or charge a late fee.', w:4, days:90},
 half:{d:'Half before you start, half on delivery. Good — you are never fully out of pocket.', w:1, days:0},
 cod:{d:'Paid when the work or goods are handed over. Best for one-off sales.', w:0, days:0}};
function explainTerms(){
  var t=TERMS[document.getElementById('term').value];
  var amt=+document.getElementById('amt').value||0;
  var date=new Date(); date.setDate(date.getDate()+t.days);
  var warn=t.w>=3?'<b>Warning: this term is risky for a small business.</b> ':t.w===2?'Acceptable, but watch your cash flow. ':'Good term — low risk. ';
  document.getElementById('out').innerHTML='<p>'+t.d+'</p><p>On a $'+amt.toLocaleString()+' invoice'+(t.days?' you would be paid around <b>'+date.toLocaleDateString([], {month:'long', day:'numeric', year:'numeric'})+'</b>':' you are paid straight away')+'.</p><p>'+warn+'If you must accept a long term, add a late-fee clause and a discount for early payment.</p>';
  document.getElementById('out').style.display='block';
}
