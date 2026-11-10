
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


var TT={t:null, start:0, task:''};
function SS(){try{return JSON.parse(localStorage.getItem('wt_sessions')||'[]');}catch(e){return [];}}
function startWork(){
  var task=document.getElementById('task').value.trim();
  if(!task){alert('Enter what you are working on.');return;}
  TT.task=task; TT.start=Date.now();
  document.getElementById('timer').style.display='block';
  clearInterval(TT.t); TT.t=setInterval(function(){var s=Math.floor((Date.now()-TT.start)/1000); document.getElementById('clock').innerText=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;},1000);
}
function stopWork(){
  if(!TT.start){alert('Start the timer first.');return;}
  clearInterval(TT.t);
  var mins=Math.round((Date.now()-TT.start)/60000);
  var s=SS(); s.push({t:TT.task, mins:mins}); localStorage.setItem('wt_sessions', JSON.stringify(s));
  TT.start=0; renderSS();
}
function clearSessions(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_sessions'); renderSS();}}
function renderSS(){var s=SS();
  var total=s.reduce(function(a,x){return a+x.mins;},0);
  document.getElementById('out').innerHTML='<h3>'+s.length+' session(s) — total <b>'+total+' minutes ('+(total/60).toFixed(1)+' hours)</b></h3>'
    +s.map(function(x){return '<p>'+x.t+' — '+x.mins+' min</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSS();
