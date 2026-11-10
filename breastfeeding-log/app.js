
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


function BF(){try{return JSON.parse(localStorage.getItem('wt_feeds')||'[]');}catch(e){return [];}}
function addFeed(){var minutes=parseFloat(document.getElementById('minutes').value);
  if(isNaN(minutes)){alert('Enter minutes.');return;}
  var a=BF(); a.push({side:document.getElementById('side').value, minutes:minutes, time:new Date().toISOString().slice(0,16).replace('T',' ')});
  localStorage.setItem('wt_feeds', JSON.stringify(a)); renderFeeds();}
function clearFeeds(){if(confirm('Clear the log?')){localStorage.removeItem('wt_feeds'); renderFeeds();}}
function renderFeeds(){var a=BF();
  var total=a.reduce(function(n,f){return n+f.minutes;},0);
  var last=a.length?a[a.length-1]:null;
  document.getElementById('out').innerHTML='<h3>BREASTFEEDING — '+a.length+' feed(s), '+total+' minutes total</h3>'
    +(last?'<p>Last feed: '+last.side+' side, '+last.minutes+' minutes ('+last.time+'). Next time, start on the '+(last.side==='Left'?'right':'left')+' side.</p>':'')
    +a.map(function(f){return '<p>'+f.side+' — '+f.minutes+' minutes ('+f.time+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFeeds();
