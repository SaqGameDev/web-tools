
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


function EX(){try{return JSON.parse(localStorage.getItem('wt_expenses')||'[]');}catch(e){return [];}}
function addExp(){var n=document.getElementById('ename').value.trim(), a=+document.getElementById('eamt').value||0;
  if(!n||!a){alert('Enter what and how much.');return;}
  var e=EX(); e.push({n:n,a:a,c:document.getElementById('ecat').value,d:new Date().toLocaleDateString()});
  localStorage.setItem('wt_expenses', JSON.stringify(e));
  document.getElementById('ename').value=''; document.getElementById('eamt').value=''; renderExp();}
function clearExp(){if(confirm('Delete all logged expenses?')){localStorage.removeItem('wt_expenses'); renderExp();}}
function renderExp(){var e=EX(), tot={};
  e.forEach(function(x){tot[x.c]=(tot[x.c]||0)+x.a;});
  var sum=e.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('list').innerHTML='<h3>Total spent: <b>$'+sum.toFixed(2)+'</b></h3>'
    +Object.keys(tot).map(function(c){return '<p>'+c+': $'+tot[c].toFixed(2)+'</p>';}).join('')
    +'<hr>'+e.map(function(x){return '<p>'+x.d+' — '+x.n+' — $'+x.a+' ('+x.c+')</p>';}).join('');
  document.getElementById('list').style.display='block';}
renderExp();
