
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


function RT(){try{return JSON.parse(localStorage.getItem('wt_retainer')||'[]');}catch(e){return [];}}
function logWork(){var h=+document.getElementById('whours').value||0;
  var t=document.getElementById('wtask').value.trim();
  if(!h||!t){alert('Enter a task and hours.');return;}
  var r=RT(); r.push({d:document.getElementById('wdate').value||new Date().toLocaleDateString(), t:t, h:h});
  localStorage.setItem('wt_retainer', JSON.stringify(r));
  document.getElementById('wtask').value=''; document.getElementById('whours').value=''; renderRT();}
function clearRet(){if(confirm('Reset the log for this month?')){localStorage.removeItem('wt_retainer'); renderRT();}}
function renderRT(){var r=RT(), used=r.reduce(function(s,x){return s+x.h;},0);
  var total=+document.getElementById('hours').value||0, rate=+document.getElementById('rate').value||0;
  var left=total-used, over=Math.max(0,used-total);
  document.getElementById('out').innerHTML='<h3>Used: <b>'+used+'h</b> of '+total+'h — Left: <b>'+left.toFixed(1)+'h</b></h3>'
    +r.map(function(x){return '<p>'+x.d+' — '+x.t+' — '+x.h+'h</p>';}).join('')
    +(over>0?'<p><b>Overage: '+over.toFixed(1)+'h — bill $'+(over*rate).toFixed(2)+' extra.</b></p>':'<p class="muted">Within retainer — no overage.</p>');
  document.getElementById('out').style.display='block';}
renderRT();
