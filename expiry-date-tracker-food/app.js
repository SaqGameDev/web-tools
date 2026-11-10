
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


function EX(){try{return JSON.parse(localStorage.getItem('wt_expiryfood')||'[]');}catch(e){return [];}}
function daysBetween(fromDate, toDate){return Math.round((new Date(toDate)-new Date(fromDate))/86400000);}
function addExpiry(){var food=document.getElementById('food').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!food||!expiry){alert('Enter a food and an expiry date.');return;}
  var a=EX(); a.push({food:food, expiry:expiry});
  localStorage.setItem('wt_expiryfood', JSON.stringify(a));
  document.getElementById('food').value=''; renderExpiry();}
function clearExpiry(){if(confirm('Clear the list?')){localStorage.removeItem('wt_expiryfood'); renderExpiry();}}
function renderExpiry(){var a=EX().sort(function(x,y){return x.expiry<y.expiry?-1:1;});
  var today=new Date().toISOString().slice(0,10);
  document.getElementById('out').innerHTML='<h3>EXPIRY DATES — '+a.length+' item(s), soonest first</h3>'
    +a.map(function(i){var left=daysBetween(today, i.expiry); return '<p>'+i.food+' — '+i.expiry+' ('+(left<0?'expired '+Math.abs(left)+' day(s) ago':left===0?'expires today':left+' day(s) left')+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderExpiry();
