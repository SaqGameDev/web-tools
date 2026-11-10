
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


var CONFUSABLES=[
 {w:'there', note:'there = a place (here/there)'},
 {w:'their', note:'their = belonging to them'},
 {w:'theyre', note:'theyre = they are (write they are)'},
 {w:'your', note:'your = belonging to you'},
 {w:'youre', note:'youre = you are (write you are)'},
 {w:'its', note:'its = belonging to it (no apostrophe)'},
 {w:'then', note:'then = time order (first, then)'},
 {w:'than', note:'than = comparison (bigger than)'},
 {w:'affect', note:'affect = usually a verb (it affects you)'},
 {w:'effect', note:'effect = usually a noun (the effect)'},
 {w:'lose', note:'lose = misplace (do not lose it)'},
 {w:'loose', note:'loose = not tight'},
 {w:'seperate', note:'seperate is a misspelling — write separate'},
 {w:'recieve', note:'recieve is a misspelling — write receive'},
 {w:'occured', note:'occured is a misspelling — write occurred'}];
function checkSpelling(){
  var text=document.getElementById('text').value.toLowerCase();
  var found=CONFUSABLES.filter(function(c){return new RegExp('\\b'+c.w+'\\b').test(text);});
  var line=found.length?found.map(function(c){return '<p><b>'+c.w+'</b> — '+c.note+'</p>';}).join(''):'<p>No tricky words from the list found.</p>';
  document.getElementById('out').innerHTML='<h3>'+found.length+' tricky word(s) found</h3>'+line;
  document.getElementById('out').style.display='block';
}
