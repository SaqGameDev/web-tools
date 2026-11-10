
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


function svgCode(shape, color, size){
  var half=size/2;
  var inner={
   circle:'<circle cx="'+half+'" cy="'+half+'" r="'+half+'" fill="'+color+'"/>',
   rect:'<rect x="0" y="0" width="'+size+'" height="'+size+'" fill="'+color+'"/>',
   triangle:'<polygon points="'+half+',0 '+size+','+size+' 0,'+size+'" fill="'+color+'"/>',
   star:'<polygon points="'+half+',0 '+(half*1.18)+','+(half*0.76)+' '+size+','+(half*0.76)+' '+(half*1.38)+','+(half*1.24)+' '+(half*1.62)+','+size+' '+half+','+(half*1.52)+' '+(half*0.38)+','+size+' '+(half*0.62)+','+(half*1.24)+' 0,'+(half*0.76)+' '+(half*0.82)+','+(half*0.76)+'" fill="'+color+'"/>',
   hexagon:'<polygon points="'+half+',0 '+size+','+(half*0.5)+' '+size+','+(half*1.5)+' '+half+','+size+' 0,'+(half*1.5)+' 0,'+(half*0.5)+'" fill="'+color+'"/>'};
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg">'+inner[shape]+'</svg>';
}
function genSVG(){
  var shape=document.getElementById('shape').value;
  var color=document.getElementById('color').value;
  var size=parseInt(document.getElementById('size').value,10)||100;
  var code=svgCode(shape, color, size);
  document.getElementById('out').innerHTML='<h3>SVG — '+shape+'</h3>'+code+'<p><code>'+code.replace(/</g,'&lt;')+'</code></p>';
  document.getElementById('out').style.display='block';
}
