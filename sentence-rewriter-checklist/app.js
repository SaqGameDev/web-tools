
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


function checkSentence(){
  var text=document.getElementById('text').value;
  var issues=[];
  var sentences=text.split(/[.!?]+/).filter(function(s){return s.trim();});
  sentences.forEach(function(s){
    var words=s.trim().split(/\s+/).length;
    if(words>25)issues.push('Long sentence ('+words+' words) — split it in two.');
    if(/\b(was|were|is|are|been|being)\s+(\w+ed|thrown|written|broken|taken|given|made|done|seen|known|built|sent|left|kept|brought|caught|taught|bought|sold|found|heard|held|meant|paid|read|said|set|shut|spent|spoken|stolen|told|thought|understood|won|worn|chosen|driven|eaten|fallen|forgotten|frozen|hidden|proven|risen|shaken|shown|sung|torn|woken|beaten|bitten|blown|drawn|grown|flown)\b/i.test(s))issues.push('Possible passive voice — try an active verb.');
  });
  ['very','really','just','actually'].forEach(function(w){
    if(new RegExp('\\b'+w+'\\b','i').test(text))issues.push('Weak word found: "'+w+'" — cut it or strengthen the verb.');
  });
  if(!issues.length)issues.push('No stiffness found — clear and direct.');
  document.getElementById('out').innerHTML='<h3>'+issues.length+' note(s)</h3>'+issues.map(function(x){return '<p>• '+x+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
