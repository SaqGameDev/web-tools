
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


function CO(){try{return JSON.parse(localStorage.getItem('wt_crypto')||'[]');}catch(e){return [];}}
function addCoin(){var coin=document.getElementById('coin').value.trim().toUpperCase();
  var amt=+document.getElementById('camt').value||0, buy=+document.getElementById('cbuy').value||0, cur=+document.getElementById('ccur').value||0;
  if(!coin||!amt){alert('Enter a coin and amount.');return;}
  var c=CO(); c.push({coin:coin,amt:amt,buy:buy,cur:cur}); localStorage.setItem('wt_crypto', JSON.stringify(c));
  document.getElementById('coin').value=''; document.getElementById('camt').value=''; document.getElementById('cbuy').value=''; document.getElementById('ccur').value='';
  renderCoins();}
function clearCoins(){if(confirm('Delete the whole portfolio?')){localStorage.removeItem('wt_crypto'); renderCoins();}}
function renderCoins(){var c=CO();
  var val=c.reduce(function(s,x){return s+x.amt*x.cur;},0), cost=c.reduce(function(s,x){return s+x.amt*x.buy;},0);
  var gain=val-cost;
  document.getElementById('out').innerHTML='<h3>Portfolio value: <b>$'+val.toLocaleString(undefined,{maximumFractionDigits:2})+'</b></h3>'
    +c.map(function(x){var v=x.amt*x.cur, g=v-x.amt*x.buy; return '<p>'+x.coin+' — '+x.amt+' × $'+x.cur+' = $'+v.toFixed(2)+' ('+(g>=0?'+':'')+'$'+g.toFixed(2)+')</p>';}).join('')
    +'<p>Total gain/loss: <b>'+(gain>=0?'+':'')+'$'+gain.toFixed(2)+'</b></p>';
  document.getElementById('out').style.display='block';}
renderCoins();
