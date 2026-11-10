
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


var PHONICS={A:'ah (as in apple)', B:'buh (as in ball)', C:'kuh (as in cat)', D:'duh (as in dog)', E:'eh (as in egg)', F:'fff (as in fish)', G:'guh (as in goat)', H:'huh (as in hat)', I:'ih (as in ink)', J:'juh (as in jam)', K:'kuh (as in kite)', L:'lll (as in lion)', M:'mmm (as in moon)', N:'nnn (as in nest)', O:'oh (as in octopus)', P:'puh (as in pen)', Q:'kwuh (as in queen)', R:'rrr (as in rabbit)', S:'sss (as in sun)', T:'tuh (as in tap)', U:'uh (as in umbrella)', V:'vvv (as in van)', W:'wuh (as in web)', X:'ks (as in box)', Y:'yuh (as in yo-yo)', Z:'zzz (as in zebra)', CH:'chuh (as in chair)', SH:'shh (as in ship)', TH:'thuh (as in thumb)'};
function phonicsSound(letter){return PHONICS[letter];}
function showPhonic(){
  var letter=document.getElementById('letter').value;
  document.getElementById('out').innerHTML='<h3>PHONICS — '+letter+'</h3><p>'+phonicsSound(letter)+'</p>';
  document.getElementById('out').style.display='block';
}
