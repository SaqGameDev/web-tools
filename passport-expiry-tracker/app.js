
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


function PP(){try{return JSON.parse(localStorage.getItem('wt_passports')||'[]');}catch(e){return [];}}
function monthsUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000/30.44);}
function addPassport(){var holder=document.getElementById('holder').value.trim();
  var expiry=document.getElementById('expiry').value;
  if(!holder||!expiry){alert('Enter a holder and an expiry date.');return;}
  var a=PP(); a.push({holder:holder, expiry:expiry});
  localStorage.setItem('wt_passports', JSON.stringify(a));
  document.getElementById('holder').value=''; renderPassports();}
function clearPassports(){if(confirm('Clear all passports?')){localStorage.removeItem('wt_passports'); renderPassports();}}
function renderPassports(){var a=PP();
  document.getElementById('out').innerHTML='<h3>PASSPORTS — '+a.length+' tracked</h3>'
    +a.map(function(p){var m=monthsUntil(p.expiry); return '<p>'+p.holder+' — expires '+p.expiry+' (about '+m+' month(s) left)'+(m<6?' — <b>renew soon</b>':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPassports();
