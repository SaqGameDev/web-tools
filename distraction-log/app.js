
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


function DL(){try{return JSON.parse(localStorage.getItem('wt_distractions')||'[]');}catch(e){return [];}}
function addDistraction(){var w=document.getElementById('what').value.trim(), m=+document.getElementById('mins').value||0;
  if(!w||!m){alert('Enter what interrupted you and minutes lost.');return;}
  var d=DL(); d.push({w:w, m:m}); localStorage.setItem('wt_distractions', JSON.stringify(d));
  document.getElementById('what').value=''; document.getElementById('mins').value=''; renderDL();}
function clearDistractions(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_distractions'); renderDL();}}
function renderDL(){var d=DL();
  var total=d.reduce(function(s,x){return s+x.m;},0);
  var counts={}; d.forEach(function(x){counts[x.w]=(counts[x.w]||0)+x.m;});
  var top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];})[0]||'—';
  document.getElementById('out').innerHTML='<h3>'+d.length+' interruption(s) — <b>'+total+' minutes lost</b></h3><p>Biggest thief: <b>'+top+'</b></p>'
    +d.map(function(x){return '<p>'+x.w+' — '+x.m+' min</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDL();
