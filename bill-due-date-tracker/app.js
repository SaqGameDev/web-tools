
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


function BL(){try{return JSON.parse(localStorage.getItem('wt_bills')||'[]');}catch(e){return [];}}
function addBill(){var n=document.getElementById('bname').value.trim(), a=+document.getElementById('bamt').value||0;
  var d=+document.getElementById('bday').value||0;
  if(!n||!a||d<1||d>31){alert('Enter a name, amount and due day (1-31).');return;}
  var b=BL(); b.push({n:n,a:a,d:d}); localStorage.setItem('wt_bills', JSON.stringify(b));
  document.getElementById('bname').value=''; document.getElementById('bamt').value=''; renderBills();}
function clearBills(){if(confirm('Delete all bills?')){localStorage.removeItem('wt_bills'); renderBills();}}
function renderBills(){var b=BL().sort(function(x,y){return x.d-y.d;});
  var today=new Date().getDate();
  var total=b.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('out').innerHTML='<h3>Total bills: <b>$'+total.toFixed(2)+'/month</b></h3>'
    +b.map(function(x){var due=x.d>=today?x.d-today:x.d+30-today;
      return '<p>Day '+x.d+' — '+x.n+' — $'+x.a+(due<=3?' — <b>due in '+due+' day'+(due===1?'':'s')+'!</b>':' — due in '+due+' days')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBills();
