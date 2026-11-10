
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


function estARV(){
  var comps=document.getElementById('comps').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Comp', price:+p[1]||0, sqft:+p[2]||0};});
  var sqft=+document.getElementById('sqft').value||0;
  if(comps.length===0||sqft<=0){alert('Enter comps and your home size.');return;}
  var rates=comps.map(function(c){return c.sqft>0?c.price/c.sqft:0;});
  var avg=rates.reduce(function(s,x){return s+x;},0)/rates.length;
  var low=Math.min.apply(null,rates)*sqft, high=Math.max.apply(null,rates)*sqft;
  var est=avg*sqft;
  document.getElementById('out').innerHTML='<h3>Average renovated price: $'+avg.toFixed(2)+' per sq ft</h3>'
    +comps.map(function(c){return '<p>'+c.n+': $'+c.price.toLocaleString()+' / '+c.sqft+' sq ft = $'+(c.sqft>0?(c.price/c.sqft).toFixed(2):'—')+'/sq ft</p>';}).join('')
    +'<p><b>ARV estimate: $'+Math.round(est).toLocaleString()+'</b> (range $'+Math.round(low).toLocaleString()+' – $'+Math.round(high).toLocaleString()+')</p>';
  document.getElementById('out').style.display='block';
}
