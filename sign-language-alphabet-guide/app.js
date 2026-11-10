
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


var SIGNS={A:'Fist, thumb up along the fingers.', B:'Four fingers up, thumb across the palm.', C:'Hand curved like the letter C.', D:'Index finger up, thumb touching the middle finger.', E:'Fingers curled tight, thumb across.', F:'Index finger and thumb make a circle, other fingers up.', G:'Index finger pointing sideways.', H:'Index and middle fingers pointing sideways.', I:'Little finger up.', J:'Little finger up, then draw a J in the air.', K:'Index and middle fingers up, thumb between them.', L:'Thumb and index finger make an L.', M:'Thumb under three fingers.', N:'Thumb under two fingers.', O:'Fingers and thumb make an O.', P:'Like K, but pointing down.', Q:'Like G, but pointing down.', R:'Index and middle fingers crossed.', S:'Fist, thumb across the fingers.', T:'Fist, thumb between index and middle finger.', U:'Index and middle fingers up together.', V:'Index and middle fingers up in a V.', W:'Three fingers up in a W.', X:'Index finger hooked.', Y:'Thumb and little finger out.', Z:'Index finger draws a Z in the air.'};
function signDesc(letter){return SIGNS[letter];}
function showSign(){
  var letter=document.getElementById('letter').value;
  document.getElementById('out').innerHTML='<h3>SIGN — '+letter+'</h3><p>'+signDesc(letter)+'</p>';
  document.getElementById('out').style.display='block';
}
