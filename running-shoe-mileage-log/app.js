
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


function RN(){try{return JSON.parse(localStorage.getItem('wt_runs')||'[]');}catch(e){return [];}}
function addRun(){var km=+document.getElementById('km').value||0, shoe=document.getElementById('shoe').value.trim();
  if(!km||!shoe){alert('Enter a shoe name and distance.');return;}
  var r=RN(); r.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), shoe:shoe, km:km});
  localStorage.setItem('wt_runs', JSON.stringify(r));
  document.getElementById('km').value=''; renderRN();}
function clearRuns(){if(confirm('Clear the whole run log?')){localStorage.removeItem('wt_runs'); renderRN();}}
function renderRN(){var r=RN();
  var byShoe={}; r.forEach(function(x){byShoe[x.shoe]=(byShoe[x.shoe]||0)+x.km;});
  var totals=Object.keys(byShoe).map(function(s){var warn=byShoe[s]>=500?' — RETIRE SOON (500km+)':byShoe[s]>=400?' — getting close to retirement':''; return '<p><b>'+s+': '+byShoe[s].toFixed(1)+' km</b>'+warn+'</p>';}).join('');
  document.getElementById('out').innerHTML='<h3>'+r.length+' run(s) logged</h3>'+totals
    +r.slice(-5).reverse().map(function(x){return '<p>'+x.d+' — '+x.shoe+' — '+x.km+' km</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRN();
