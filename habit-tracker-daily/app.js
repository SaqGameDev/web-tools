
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


function HB2(){try{return JSON.parse(localStorage.getItem('wt_habits_daily')||'[]');}catch(e){return [];}}
function todayStr(){return new Date().toISOString().slice(0,10);}
function addHabit(){var h=document.getElementById('habit').value.trim();
  if(!h){alert('Enter a habit.');return;}
  var b=HB2(); b.push({h:h, days:[]}); localStorage.setItem('wt_habits_daily', JSON.stringify(b));
  document.getElementById('habit').value=''; renderHB2();}
function clearHabits(){if(confirm('Clear all habits?')){localStorage.removeItem('wt_habits_daily'); renderHB2();}}
function streak(days){var s=0, d=new Date();
  while(days.indexOf(d.toISOString().slice(0,10))>=0){s++; d.setDate(d.getDate()-1);}
  return s;}
function renderHB2(){var b=HB2(), today=todayStr();
  document.getElementById('out').innerHTML='<h3>'+b.length+' habit(s) — tick off today</h3>'
    +b.map(function(x,i){var done=x.days.indexOf(today)>=0;
      return '<p><label><input type="checkbox" class="hbc" data-i="'+i+'" style="width:auto" '+(done?'checked':'')+'> '+x.h+' — '+x.days.length+' day(s) total, '+streak(x.days)+'-day streak</label></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.querySelectorAll('.hbc').forEach(function(box){box.addEventListener('change',function(){var bb=HB2(); var idx=+box.getAttribute('data-i'); var d=bb[idx].days; var t=todayStr(); if(box.checked){if(d.indexOf(t)<0)d.push(t);}else{d=d.filter(function(x){return x!==t;});} bb[idx].days=d; localStorage.setItem('wt_habits_daily', JSON.stringify(bb)); renderHB2();});});
}
renderHB2();
