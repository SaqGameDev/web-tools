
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


var SW={t:null, start:0, elapsed:0, laps:[], running:false};
function fmtSW(ms){var s=Math.floor(ms/1000), t=Math.floor(ms%1000/100); return Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60+'.'+t;}
function startWatch(){
  if(SW.running)return;
  SW.running=true; SW.start=Date.now()-SW.elapsed;
  SW.t=setInterval(function(){SW.elapsed=Date.now()-SW.start; document.getElementById('clock').innerText=fmtSW(SW.elapsed);},100);
}
function lapWatch(){
  if(!SW.running){alert('Start the stopwatch first.');return;}
  SW.laps.push(SW.elapsed); renderLaps();
}
function stopWatch(){clearInterval(SW.t); SW.running=false;}
function resetWatch(){clearInterval(SW.t); SW.running=false; SW.elapsed=0; SW.laps=[]; document.getElementById('clock').innerText='0:00.0'; renderLaps();}
function renderLaps(){
  document.getElementById('out').innerHTML='<h3>'+SW.laps.length+' lap(s)</h3>'
    +SW.laps.map(function(l,i){return '<p>Lap '+(i+1)+': '+fmtSW(l)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
