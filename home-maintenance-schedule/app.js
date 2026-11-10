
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


function HM(){try{return JSON.parse(localStorage.getItem('wt_maintenance')||'[]');}catch(e){return [];}}
function nextDue(lastDone, intervalMonths){var d=new Date(lastDone); d.setMonth(d.getMonth()+intervalMonths); return d.toISOString().slice(0,10);}
function addMaintenance(){var task=document.getElementById('task').value.trim();
  var interval=parseInt(document.getElementById('interval').value,10);
  var last=document.getElementById('last').value;
  if(!task||!interval||!last){alert('Enter a task, an interval and the last done date.');return;}
  var a=HM(); a.push({task:task, interval:interval, last:last});
  localStorage.setItem('wt_maintenance', JSON.stringify(a));
  document.getElementById('task').value=''; renderMaintenance();}
function clearMaintenance(){if(confirm('Clear all tasks?')){localStorage.removeItem('wt_maintenance'); renderMaintenance();}}
function renderMaintenance(){var a=HM();
  document.getElementById('out').innerHTML='<h3>HOME MAINTENANCE — '+a.length+' task(s)</h3>'
    +a.map(function(t){return '<p>'+t.task+' — every '+t.interval+' months, next due '+nextDue(t.last, t.interval)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMaintenance();
