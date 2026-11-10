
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


function FE(){try{return JSON.parse(localStorage.getItem('wt_flightent')||'[]');}catch(e){return [];}}
function totalMinutes(items){return items.reduce(function(n,i){return n+i.minutes;},0);}
function addEntertainment(){var title=document.getElementById('title').value.trim();
  var minutes=parseInt(document.getElementById('minutes').value,10);
  if(!title||isNaN(minutes)){alert('Enter a title and a length.');return;}
  var a=FE(); a.push({type:document.getElementById('type').value, title:title, minutes:minutes});
  localStorage.setItem('wt_flightent', JSON.stringify(a));
  document.getElementById('title').value=''; renderEntertainment();}
function clearEntertainment(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_flightent'); renderEntertainment();}}
function renderEntertainment(){var a=FE();
  var flight=parseFloat(document.getElementById('flight').value)||0;
  var mins=totalMinutes(a);
  document.getElementById('out').innerHTML='<h3>FLIGHT ENTERTAINMENT — '+a.length+' item(s), '+mins+' minutes planned for a '+flight+'-hour flight</h3>'
    +a.map(function(i){return '<p>['+i.type+'] '+i.title+' — '+i.minutes+' min</p>';}).join('')
    +'<p>'+(mins>=flight*60?'Enough to fill the flight.':'Add more — you have '+(Math.round(flight*60-mins))+' minutes unfilled.')+'</p>';
  document.getElementById('out').style.display='block';}
renderEntertainment();
