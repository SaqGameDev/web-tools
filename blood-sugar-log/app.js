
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


function BS(){try{return JSON.parse(localStorage.getItem('wt_bs')||'[]');}catch(e){return [];}}
function addBS(){var v=+document.getElementById('val').value||0;
  if(!v){alert('Enter a reading.');return;}
  var b=BS(); b.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), v:v, w:document.getElementById('when').value});
  localStorage.setItem('wt_bs', JSON.stringify(b));
  document.getElementById('val').value=''; renderBS();}
function clearBS(){if(confirm('Clear the whole blood sugar log?')){localStorage.removeItem('wt_bs'); renderBS();}}
function renderBS(){var b=BS();
  var avg=b.length?b.reduce(function(s,x){return s+x.v;},0)/b.length:0;
  var inRange=b.length?b.filter(function(x){return x.v>=70&&x.v<=180;}).length/b.length*100:0;
  document.getElementById('out').innerHTML='<h3>'+b.length+' reading(s) — average <b>'+avg.toFixed(0)+' mg/dL</b> — '+inRange.toFixed(0)+'% in range (70–180)</h3>'
    +b.map(function(x){return '<p>'+x.d+' — '+x.v+' mg/dL ('+x.w+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBS();
