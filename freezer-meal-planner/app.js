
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


function FM(){try{return JSON.parse(localStorage.getItem('wt_freezermeals')||'[]');}catch(e){return [];}}
function useBy(frozenDate, days){var d=new Date(frozenDate); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10);}
function addFreezerMeal(){var meal=document.getElementById('meal').value.trim();
  var frozen=document.getElementById('frozen').value;
  var days=parseInt(document.getElementById('days').value,10);
  if(!meal||!frozen||isNaN(days)){alert('Enter a meal, a date and how many days it keeps.');return;}
  var a=FM(); a.push({meal:meal, frozen:frozen, days:days});
  localStorage.setItem('wt_freezermeals', JSON.stringify(a));
  document.getElementById('meal').value=''; renderFreezerMeals();}
function clearFreezerMeals(){if(confirm('Clear all meals?')){localStorage.removeItem('wt_freezermeals'); renderFreezerMeals();}}
function renderFreezerMeals(){var a=FM().sort(function(x,y){return useBy(x.frozen,x.days)<useBy(y.frozen,y.days)?-1:1;});
  document.getElementById('out').innerHTML='<h3>FREEZER MEALS — '+a.length+' meal(s), eat soonest first</h3>'
    +a.map(function(m){return '<p>'+m.meal+' — frozen '+m.frozen+', use by '+useBy(m.frozen, m.days)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFreezerMeals();
