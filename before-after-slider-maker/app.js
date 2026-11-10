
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


function sliderClip(pos){return 'inset(0 '+(100-pos)+'% 0 0)';}
document.getElementById('pos').addEventListener('input', function(e){document.getElementById('posLabel').textContent=e.target.value+'%';});
function buildSlider(){
  var b=document.getElementById('before').files&&document.getElementById('before').files[0];
  var a=document.getElementById('after').files&&document.getElementById('after').files[0];
  if(!b||!a){alert('Choose both photos first.');return;}
  var pos=parseInt(document.getElementById('pos').value,10);
  var bu=URL.createObjectURL(b), au=URL.createObjectURL(a);
  document.getElementById('out').innerHTML='<h3>BEFORE / AFTER — '+pos+'%</h3>'
    +'<div style="position:relative;max-width:480px;aspect-ratio:4/3;overflow:hidden;border-radius:8px">'
    +'<img src="'+au+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'
    +'<img src="'+bu+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:'+sliderClip(pos)+'">'
    +'<div style="position:absolute;top:0;bottom:0;left:'+pos+'%;width:3px;background:#fff"></div></div>'
    +'<p>Before is on the left, after on the right.</p>';
  document.getElementById('out').style.display='block';
}
