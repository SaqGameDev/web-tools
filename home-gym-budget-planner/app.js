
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


var GEAR=[
 {n:'Adjustable dumbbells', p:200, e:true},
 {n:'Resistance bands set', p:30, e:true},
 {n:'Exercise mat', p:25, e:true},
 {n:'Pull-up bar', p:40, e:true},
 {n:'Adjustable bench', p:150, e:false},
 {n:'Kettlebell 16kg', p:60, e:false},
 {n:'Squat rack', p:300, e:false},
 {n:'Barbell + plates', p:350, e:false}];
function planGym(){
  var budget=+document.getElementById('budget').value||0;
  if(budget<=0){alert('Enter a budget.');return;}
  var rows='', total=0, remaining=budget;
  GEAR.forEach(function(g){
    if(g.p<=remaining){rows+='<p>BUY: '+g.n+' — $'+g.p+'</p>'; total+=g.p; remaining-=g.p;}
    else {rows+='<p class="muted">Later: '+g.n+' — $'+g.p+'</p>';}
  });
  document.getElementById('out').innerHTML='<h3>Budget $'+budget+' — spend $'+total+', keep $'+remaining+' in pocket</h3>'+rows+'<p class="muted">Essentials first: dumbbells, bands, mat and pull-up bar cover most workouts.</p>';
  document.getElementById('out').style.display='block';
}
