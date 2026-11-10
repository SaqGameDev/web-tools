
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


function patternCSS(type, c1, c2){
  if(type==='dots')return 'background-color:'+c2+';background-image:radial-gradient('+c1+' 2px, transparent 2px);background-size:20px 20px;';
  if(type==='stripes')return 'background:repeating-linear-gradient(45deg,'+c1+' 0 10px,'+c2+' 10px 20px);';
  if(type==='checker')return 'background:repeating-conic-gradient('+c1+' 0% 25%,'+c2+' 0% 50%);background-size:40px 40px;';
  return 'background:linear-gradient(135deg,'+c1+' 25%,transparent 25%) -10px 0,linear-gradient(225deg,'+c1+' 25%,transparent 25%) -10px 0,linear-gradient(315deg,'+c1+' 25%,transparent 25%),linear-gradient(45deg,'+c1+' 25%,transparent 25%);background-size:20px 20px;background-color:'+c2+';';
}
function genPattern(){
  var type=document.getElementById('pattern').value;
  var c1=document.getElementById('c1').value, c2=document.getElementById('c2').value;
  var css=patternCSS(type, c1, c2);
  document.getElementById('out').innerHTML='<h3>PATTERN — '+type+'</h3>'
    +'<div style="height:120px;border-radius:8px;'+css+'"></div>'
    +'<p><code>'+css.replace(/</g,'&lt;')+'</code></p>';
  document.getElementById('out').style.display='block';
}
