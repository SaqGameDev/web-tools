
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


var HIIT={t:null, left:0, round:1, phase:'work', totalRounds:0};
function hiitTotal(){var w=+document.getElementById('work').value||0, r=+document.getElementById('rest').value||0, n=+document.getElementById('rounds').value||0; return (w+r)*n;}
function startHIIT(){
  var w=+document.getElementById('work').value||0, r=+document.getElementById('rest').value||0, n=+document.getElementById('rounds').value||0;
  if(w<=0||n<=0){alert('Enter work seconds and rounds.');return;}
  HIIT.totalRounds=n; HIIT.round=1; HIIT.phase='work'; HIIT.left=w;
  document.getElementById('out').innerHTML='Total workout: <b>'+hiitTotal()+' seconds</b> ('+Math.floor(hiitTotal()/60)+' min '+hiitTotal()%60+' sec)';
  document.getElementById('out').style.display='block';
  document.getElementById('timer').style.display='block';
  showHIIT();
  clearInterval(HIIT.t); HIIT.t=setInterval(tickHIIT,1000);
}
function tickHIIT(){
  HIIT.left--;
  if(HIIT.left<=0){
    if(HIIT.phase==='work'){HIIT.phase='rest'; HIIT.left=+document.getElementById('rest').value||0;}
    else {HIIT.round++; if(HIIT.round>HIIT.totalRounds){stopHIIT(); document.getElementById('phase').innerText='Done — great work!'; return;} HIIT.phase='work'; HIIT.left=+document.getElementById('work').value||0;}
  }
  showHIIT();
}
function showHIIT(){
  document.getElementById('phase').innerText=HIIT.phase==='work'?'WORK':'REST';
  document.getElementById('clock').innerText=HIIT.left+'s';
  document.getElementById('round').innerText='Round '+HIIT.round+' of '+HIIT.totalRounds;
}
function stopHIIT(){clearInterval(HIIT.t); document.getElementById('phase').innerText='Stopped';}
