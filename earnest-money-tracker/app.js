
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


function EM(){try{return JSON.parse(localStorage.getItem('wt_earnest')||'[]');}catch(e){return [];}}
function addEarnest(){var p=document.getElementById('prop').value.trim(), a=+document.getElementById('amt').value||0;
  var d=document.getElementById('due').value;
  if(!p||!a||!d){alert('Enter property, amount and due date.');return;}
  var e=EM(); e.push({p:p,a:a,d:d,s:document.getElementById('status').value}); localStorage.setItem('wt_earnest', JSON.stringify(e));
  document.getElementById('prop').value=''; document.getElementById('amt').value=''; renderEM();}
function clearEarnest(){if(confirm('Clear the whole tracker?')){localStorage.removeItem('wt_earnest'); renderEM();}}
function renderEM(){var e=EM(), total=0, held=0, now=new Date();
  e.forEach(function(x){total+=x.a; if(x.s==='Paid')held+=x.a;});
  document.getElementById('out').innerHTML='<h3>Total earnest money: $'+total.toLocaleString()+' — held (paid): $'+held.toLocaleString()+'</h3>'
    +e.map(function(x){var days=Math.ceil((new Date(x.d)-now)/86400000);
      return '<p>'+x.p+': $'+x.a.toLocaleString()+' — '+x.s+' — due '+x.d+(x.s==='Due'?(days>=0?' ('+days+' days left)':' (OVERDUE by '+Math.abs(days)+' days)'):'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderEM();
