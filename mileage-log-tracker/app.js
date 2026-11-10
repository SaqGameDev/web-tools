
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


function ML(){try{return JSON.parse(localStorage.getItem('wt_mileage')||'[]');}catch(e){return [];}}
function addTrip(){var mi=+document.getElementById('tmiles').value||0;
  var f=document.getElementById('tfrom').value.trim(), t=document.getElementById('tto').value.trim();
  if(!mi||!f||!t){alert('Enter from, to and miles.');return;}
  var m=ML(); m.push({d:document.getElementById('tdate').value||new Date().toLocaleDateString(), f:f, t:t, mi:mi, p:document.getElementById('tpurp').value.trim()});
  localStorage.setItem('wt_mileage', JSON.stringify(m));
  document.getElementById('tfrom').value=''; document.getElementById('tto').value=''; document.getElementById('tmiles').value=''; document.getElementById('tpurp').value='';
  renderML();}
function clearTrips(){if(confirm('Delete the whole mileage log?')){localStorage.removeItem('wt_mileage'); renderML();}}
function renderML(){var m=ML(), rate=+document.getElementById('rate').value||0;
  var total=m.reduce(function(s,x){return s+x.mi;},0);
  document.getElementById('out').innerHTML='<h3>Total business miles: <b>'+total.toFixed(1)+'</b></h3><p>At $'+rate+'/mile, deduction value: <b>$'+(total*rate).toFixed(2)+'</b></p>'
    +m.map(function(x){return '<p>'+x.d+' — '+x.f+' → '+x.t+' — '+x.mi+' mi ('+x.p+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderML();
