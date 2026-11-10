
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


var DEEP_CLEAN=['Kitchen: clean the oven','Kitchen: empty and wipe the fridge','Bathroom: scrub tiles and grout','Bathroom: wash the shower curtain','Bedroom: wash all bedding','Bedroom: clean under the bed','Living room: wash curtains','Living room: clean behind furniture','Whole home: dust light fittings','Whole home: wash windows inside'];
function checkProgress(done, total){return Math.round(done/total*100);}
function renderDeepClean(){
  var done=JSON.parse(localStorage.getItem('wt_deepclean')||'[]');
  document.getElementById('checks').innerHTML=DEEP_CLEAN.map(function(c,i){
    var on=done.indexOf(i)>=0;
    return '<label style="display:block;padding:6px"><input type="checkbox" '+(on?'checked':'')+' onchange="toggleDeepClean('+i+')"> '+c+'</label>';
  }).join('');
  var pct=checkProgress(done.length, DEEP_CLEAN.length);
  document.getElementById('out').innerHTML='<h3>DEEP CLEAN — '+pct+'%</h3><p>'+done.length+' of '+DEEP_CLEAN.length+' tasks done.'+(pct===100?' Deep clean complete.':'')+'</p>';
  document.getElementById('out').style.display='block';
}
function toggleDeepClean(i){
  var done=JSON.parse(localStorage.getItem('wt_deepclean')||'[]');
  var at=done.indexOf(i);
  if(at>=0)done.splice(at,1); else done.push(i);
  localStorage.setItem('wt_deepclean', JSON.stringify(done));
  renderDeepClean();
}
function resetDeepClean(){localStorage.removeItem('wt_deepclean'); renderDeepClean();}
renderDeepClean();
