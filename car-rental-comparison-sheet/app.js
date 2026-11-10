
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


function CR(){try{return JSON.parse(localStorage.getItem('wt_carrental')||'[]');}catch(e){return [];}}
function rentalTotal(daily, days, insurance){return daily*days+insurance;}
function addRental(){var company=document.getElementById('company').value.trim();
  var daily=parseFloat(document.getElementById('daily').value);
  var days=parseInt(document.getElementById('days').value,10);
  var insurance=parseFloat(document.getElementById('insurance').value)||0;
  if(!company||isNaN(daily)||isNaN(days)){alert('Enter a company, a daily rate and days.');return;}
  var a=CR(); a.push({company:company, daily:daily, days:days, insurance:insurance});
  localStorage.setItem('wt_carrental', JSON.stringify(a));
  document.getElementById('company').value=''; renderRentals();}
function clearRentals(){if(confirm('Clear all rentals?')){localStorage.removeItem('wt_carrental'); renderRentals();}}
function renderRentals(){var a=CR().sort(function(x,y){return rentalTotal(x.daily,x.days,x.insurance)-rentalTotal(y.daily,y.days,y.insurance);});
  document.getElementById('out').innerHTML='<h3>CAR RENTALS — cheapest first, '+a.length+' compared</h3>'
    +a.map(function(r){return '<p>'+r.company+' — '+r.daily+' x '+r.days+' days + '+r.insurance+' insurance = <b>'+rentalTotal(r.daily, r.days, r.insurance)+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRentals();
