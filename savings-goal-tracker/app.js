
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


function loadSaved(){try{return JSON.parse(localStorage.getItem('wt_savings_goal')||'null');}catch(e){return null;}}
function showGoal(){
  var goal=+document.getElementById('goal').value||0;
  var st=loadSaved();
  var saved=st && st.goal===goal ? st.saved : (+document.getElementById('saved').value||0);
  var monthly=+document.getElementById('monthly').value||0;
  if(goal<=0){alert('Enter a goal amount.');return;}
  renderGoal(goal, saved, monthly);
  document.getElementById('dep').style.display='block';
}
function renderGoal(goal, saved, monthly){
  var pct=Math.min(100, saved/goal*100), left=Math.max(0, goal-saved);
  var months=monthly>0 ? Math.ceil(left/monthly) : Infinity;
  var date=new Date(); if(isFinite(months)) date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<b>'+pct.toFixed(1)+'% there — $'+saved.toFixed(0)+' of $'+goal.toFixed(0)+'</b><br>Still to save: $'+left.toFixed(0)+'<br>'+(isFinite(months)?'At $'+monthly+'/mo you finish in <b>'+months+' months ('+date.toLocaleDateString([], {month:'long', year:'numeric'})+')</b>':'Enter a monthly amount to see your finish date.')+'<div style="background:#334155;border-radius:6px;margin-top:10px"><div style="width:'+pct+'%;background:#2563eb;height:14px;border-radius:6px"></div></div>';
  document.getElementById('out').style.display='block';
  localStorage.setItem('wt_savings_goal', JSON.stringify({goal:goal, saved:saved}));
}
function addDeposit(){
  var goal=+document.getElementById('goal').value||0, monthly=+document.getElementById('monthly').value||0;
  var st=loadSaved(); var saved=(st?st.saved: (+document.getElementById('saved').value||0)) + (+document.getElementById('depAmt').value||0);
  document.getElementById('depAmt').value=''; renderGoal(goal, saved, monthly);
}
