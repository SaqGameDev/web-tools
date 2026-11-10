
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


function BP(){try{return JSON.parse(localStorage.getItem('wt_bp')||'[]');}catch(e){return [];}}
function addBP(){var s=+document.getElementById('sys').value||0, d=+document.getElementById('dia').value||0;
  if(!s||!d){alert('Enter both numbers.');return;}
  var b=BP(); b.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), s:s, dia:d});
  localStorage.setItem('wt_bp', JSON.stringify(b));
  document.getElementById('sys').value=''; document.getElementById('dia').value=''; renderBP();}
function clearBP(){if(confirm('Clear the whole blood pressure log?')){localStorage.removeItem('wt_bp'); renderBP();}}
function bpCat(s,d){if(s>=140||d>=90)return 'High'; if(s>=130||d>=80)return 'Stage 1 high'; if(s>=120)return 'Elevated'; return 'Normal';}
function renderBP(){var b=BP();
  var avgS=b.length?b.reduce(function(x,y){return x+y.s;},0)/b.length:0;
  var avgD=b.length?b.reduce(function(x,y){return x+y.dia;},0)/b.length:0;
  document.getElementById('out').innerHTML='<h3>'+b.length+' reading(s) — average <b>'+Math.round(avgS)+'/'+Math.round(avgD)+'</b> ('+bpCat(Math.round(avgS),Math.round(avgD))+')</h3>'
    +b.map(function(x){return '<p>'+x.d+' — '+x.s+'/'+x.dia+' ('+bpCat(x.s,x.dia)+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBP();
