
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


function calcSnowball(){
  var debts=document.getElementById('debts').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {name:p[0]||'Debt', bal:+p[1]||0, apr:(+p[2]||0)/100/12, min:+p[3]||0};});
  if(!debts.length){alert('Enter at least one debt.');return;}
  debts.sort(function(a,b){return a.bal-b.bal;});
  var extra=+document.getElementById('extra').value||0, totalInterest=0, months=0, order=[];
  var ds=debts.map(function(d){return {name:d.name,bal:d.bal,apr:d.apr,min:d.min};});
  while(ds.some(function(d){return d.bal>0.005;}) && months<600){
    months++;
    var alive=ds.filter(function(d){return d.bal>0.005;});
    var budget=extra+alive.reduce(function(s,d){return s+d.min;},0);
    alive.forEach(function(d){var intr=d.bal*d.apr; totalInterest+=intr; d.bal+=intr;});
    // minimums first (smallest debt first for the snowball order)
    var remaining=budget;
    alive.forEach(function(d){var p=Math.min(d.min, d.bal); d.bal-=p; remaining-=p;});
    // all leftover goes to the smallest remaining balance
    var target=ds.filter(function(d){return d.bal>0.005;}).sort(function(a,b){return a.bal-b.bal;})[0];
    if(target && remaining>0){var p2=Math.min(remaining, target.bal); target.bal-=p2; remaining-=p2;}
    ds.filter(function(d){return d.bal<=0.005 && order.indexOf(d.name)<0;}).forEach(function(d){order.push(d.name);});
  }
  document.getElementById('out').innerHTML='Pay off in this order: <b>'+order.join(' → ')+'</b><br>Debt-free in: <b>'+months+' months ('+(months/12).toFixed(1)+' years)</b><br>Total interest paid: <b>$'+totalInterest.toFixed(2)+'</b><br><span class="muted">Snowball rule: minimums on everything, every spare dollar at the smallest balance.</span>';
  document.getElementById('out').style.display='block';
}
