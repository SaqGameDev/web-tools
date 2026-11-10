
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


function LE(){try{return JSON.parse(localStorage.getItem('wt_landlord_exp')||'[]');}catch(e){return [];}}
function addLExp(){var p=document.getElementById('prop').value.trim(), a=+document.getElementById('amt').value||0;
  if(!p||!a){alert('Enter a property and amount.');return;}
  var e=LE(); e.push({p:p,c:document.getElementById('cat').value,a:a,d:document.getElementById('date').value||new Date().toLocaleDateString()});
  localStorage.setItem('wt_landlord_exp', JSON.stringify(e));
  document.getElementById('amt').value=''; renderLE();}
function clearLExp(){if(confirm('Clear all landlord expenses?')){localStorage.removeItem('wt_landlord_exp'); renderLE();}}
function renderLE(){var e=LE(), byCat={}, total=0;
  e.forEach(function(x){byCat[x.c]=(byCat[x.c]||0)+x.a; total+=x.a;});
  document.getElementById('out').innerHTML='<h3>Total expenses: <b>$'+total.toFixed(2)+'</b></h3>'
    +Object.keys(byCat).map(function(c){return '<p>'+c+': $'+byCat[c].toFixed(2)+'</p>';}).join('')
    +e.map(function(x){return '<p>'+x.d+' — '+x.p+' — '+x.c+' — $'+x.a.toFixed(2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLE();
