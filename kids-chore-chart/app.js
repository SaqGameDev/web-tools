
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


function KC(){try{return JSON.parse(localStorage.getItem('wt_chores')||'[]');}catch(e){return [];}}
function addChore(){var child=document.getElementById('child').value.trim();
  var chore=document.getElementById('chore').value.trim();
  if(!child||!chore){alert('Enter a child and a chore.');return;}
  var a=KC(); a.push({child:child, chore:chore, done:false});
  localStorage.setItem('wt_chores', JSON.stringify(a));
  document.getElementById('child').value=''; document.getElementById('chore').value=''; renderChores();}
function clearChores(){if(confirm('Clear the chart?')){localStorage.removeItem('wt_chores'); renderChores();}}
function renderChores(){var a=KC();
  var done=a.filter(function(c){return c.done;}).length;
  document.getElementById('out').innerHTML='<h3>CHORE CHART — '+a.length+' chore(s), '+done+' done</h3>'
    +a.map(function(c,i){return '<p><input type="checkbox" '+(c.done?'checked':'')+' onchange="toggleChore('+i+')"> '+c.chore+' — '+c.child+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
function toggleChore(i){var a=KC(); a[i].done=!a[i].done; localStorage.setItem('wt_chores', JSON.stringify(a)); renderChores();}
renderChores();
