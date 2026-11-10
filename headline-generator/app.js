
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


function genHeadlines(){
  var topic=document.getElementById('topic').value.trim()||'Your Topic';
  var angle=document.getElementById('angle').value;
  var templates={
   'How-to':['How to '+topic+' in 30 Days','The Beginner Guide to '+topic,'How to '+topic+' Without the Stress','A Simple Plan for '+topic,'How to '+topic+' Step by Step'],
   'Mistakes':['7 Mistakes People Make With '+topic,'Stop Doing These 5 Things With '+topic,'The Biggest '+topic+' Mistake (and How to Fix It)','Why Your '+topic+' Is Not Working','5 '+topic+' Mistakes to Avoid'],
   'Secrets':['The Secret to '+topic+' Nobody Tells You','What the Pros Know About '+topic,'The Hidden Truth About '+topic,'7 '+topic+' Secrets That Actually Work','Inside the World of '+topic],
   'Numbers':['10 Ways to Improve Your '+topic,'5 Numbers That Explain '+topic,'7 '+topic+' Facts You Should Know','3 Steps to Better '+topic,'10 '+topic+' Ideas Worth Trying']};
  var list=templates[angle];
  document.getElementById('out').innerHTML='<h3>10 HEADLINES — '+topic+'</h3>'
    +list.concat(list.slice(0,5).map(function(h){return h.replace(topic, topic+' in 2026');})).map(function(h,i){return '<p>'+(i+1)+'. '+h+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
