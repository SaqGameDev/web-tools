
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


var QS=['How was your experience today?','Was our price fair?','Would you recommend us to a friend?','What should we do better?'];
(function(){document.getElementById('qs').innerHTML=QS.map(function(q){
  return '<label><input type="checkbox" class="fbq" style="width:auto" checked> '+q+'</label>';}).join('');})();
function FB(){try{return JSON.parse(localStorage.getItem('wt_feedback')||'[]');}catch(e){return [];}}
function buildForm(){
  document.getElementById('formTitle').innerText='Feedback — '+(document.getElementById('biz').value||'your business');
  document.getElementById('formWrap').style.display='block'; renderFB();}
function submitFB(){var r=+document.getElementById('rating').value||0;
  if(r<1||r>5){alert('Give a rating from 1 to 5.');return;}
  var f=FB(); f.push({r:r, c:document.getElementById('comment').value.trim()}); localStorage.setItem('wt_feedback', JSON.stringify(f));
  document.getElementById('comment').value=''; renderFB();}
function renderFB(){var f=FB();
  var avg=f.length?(f.reduce(function(s,x){return s+x.r;},0)/f.length).toFixed(1):'—';
  document.getElementById('summary').innerHTML='<b>'+f.length+' response(s) — average rating '+avg+'/5</b>'+f.map(function(x){return '<p>'+x.r+'/5 — '+x.c+'</p>';}).join('');
  document.getElementById('summary').style.display='block';}
