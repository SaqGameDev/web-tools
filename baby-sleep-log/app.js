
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


function SL(){try{return JSON.parse(localStorage.getItem('wt_babysleep')||'[]');}catch(e){return [];}}
function sleepHours(start, end){var s=start.split(':'); var e=end.split(':'); var a=parseInt(s[0],10)*60+parseInt(s[1],10); var b=parseInt(e[0],10)*60+parseInt(e[1],10); if(b<=a)b+=1440; return Math.round((b-a)/60*10)/10;}
function addSleep(){var start=document.getElementById('start').value;
  var end=document.getElementById('end').value;
  if(!start||!end){alert('Enter bedtime and wake time.');return;}
  var a=SL(); a.push({start:start, end:end, hours:sleepHours(start, end)});
  localStorage.setItem('wt_babysleep', JSON.stringify(a)); renderSleep();}
function clearSleep(){if(confirm('Clear the log?')){localStorage.removeItem('wt_babysleep'); renderSleep();}}
function renderSleep(){var a=SL();
  var total=a.reduce(function(n,s){return n+s.hours;},0);
  var avg=a.length?Math.round(total/a.length*10)/10:0;
  document.getElementById('out').innerHTML='<h3>BABY SLEEP — '+a.length+' night(s), average '+avg+' hours</h3>'
    +a.map(function(s){return '<p>'+s.start+' to '+s.end+' — '+s.hours+' hours</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSleep();
