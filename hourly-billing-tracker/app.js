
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


function HB(){try{return JSON.parse(localStorage.getItem('wt_hourly_bill')||'[]');}catch(e){return [];}}
function logBill(){var c=document.getElementById('client').value.trim(), t=document.getElementById('task').value.trim();
  var h=+document.getElementById('hours').value||0, r=+document.getElementById('rate').value||0;
  if(!c||!h||!r){alert('Enter a client, hours and rate.');return;}
  var b=HB(); b.push({c:c,t:t,h:h,r:r,d:new Date().toLocaleDateString()}); localStorage.setItem('wt_hourly_bill', JSON.stringify(b));
  document.getElementById('task').value=''; document.getElementById('hours').value=''; renderHB();}
function clearBill(){if(confirm('Clear all logged hours?')){localStorage.removeItem('wt_hourly_bill'); renderHB();}}
function renderHB(){var b=HB(), byClient={};
  b.forEach(function(x){byClient[x.c]=byClient[x.c]||{h:0,v:0}; byClient[x.c].h+=x.h; byClient[x.c].v+=x.h*x.r;});
  var total=Object.keys(byClient).reduce(function(s,c){return s+byClient[c].v;},0);
  document.getElementById('out').innerHTML='<h3>Unbilled total: <b>$'+total.toFixed(2)+'</b></h3>'
    +Object.keys(byClient).map(function(c){return '<p>'+c+': '+byClient[c].h+'h — $'+byClient[c].v.toFixed(2)+'</p>';}).join('')
    +'<hr>'+b.map(function(x){return '<p>'+x.d+' — '+x.c+' — '+x.t+' — '+x.h+'h × $'+x.r+' = $'+(x.h*x.r).toFixed(2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHB();
