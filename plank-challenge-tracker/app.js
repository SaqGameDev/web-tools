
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


function plankTarget(day){return 20+(day-1)*10;}
function PL(){try{return JSON.parse(localStorage.getItem('wt_plank')||'{}');}catch(e){return {};}}
function logPlank(){var d=+document.getElementById('day').value||1, h=+document.getElementById('held').value||0;
  if(d<1||d>30||!h){alert('Enter a day from 1 to 30 and seconds held.');return;}
  var p=PL(); p[d]=h; localStorage.setItem('wt_plank', JSON.stringify(p)); renderPlank();}
function clearPlank(){if(confirm('Restart the 30-day challenge?')){localStorage.removeItem('wt_plank'); renderPlank();}}
function renderPlank(){var p=PL(), days=Object.keys(p).length;
  var done=Object.keys(p).filter(function(d){return p[d]>=plankTarget(+d);}).length;
  var d=+document.getElementById('day').value||1;
  document.getElementById('out').innerHTML='<h3>Day '+d+' target: <b>'+plankTarget(d)+' seconds</b></h3><p>Logged '+days+' day(s) — '+done+' on target.</p>'
    +Object.keys(p).sort(function(a,b){return a-b;}).map(function(x){return '<p>Day '+x+': '+p[x]+'s (target '+plankTarget(+x)+'s)</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPlank();
