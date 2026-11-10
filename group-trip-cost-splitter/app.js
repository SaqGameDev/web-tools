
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


function GC(){try{return JSON.parse(localStorage.getItem('wt_groupcost')||'[]');}catch(e){return [];}}
function splitCost(amount, people){return Math.round(amount/people*100)/100;}
function groupTotal(costs){return costs.reduce(function(n,c){return n+c.amount;},0);}
function addGroupCost(){var item=document.getElementById('item').value.trim();
  var amount=parseFloat(document.getElementById('amount').value);
  if(!item||isNaN(amount)){alert('Enter a cost and an amount.');return;}
  var a=GC(); a.push({item:item, amount:amount});
  localStorage.setItem('wt_groupcost', JSON.stringify(a));
  document.getElementById('item').value=''; document.getElementById('amount').value=''; renderGroup();}
function clearGroupCosts(){if(confirm('Clear all costs?')){localStorage.removeItem('wt_groupcost'); renderGroup();}}
function renderGroup(){var a=GC();
  var people=parseInt(document.getElementById('people').value,10)||1;
  var total=groupTotal(a);
  document.getElementById('out').innerHTML='<h3>GROUP TRIP — total '+total+', '+splitCost(total, people)+' each across '+people+' people</h3>'
    +a.map(function(c){return '<p>'+c.item+' — '+c.amount+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGroup();
