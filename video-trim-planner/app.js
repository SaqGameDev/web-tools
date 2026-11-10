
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


function VT(){try{return JSON.parse(localStorage.getItem('wt_cuts')||'[]');}catch(e){return [];}}
function keptDuration(duration, cuts){var cut=cuts.reduce(function(n,c){return n+(c.to-c.from);},0); return Math.max(0, Math.round((duration-cut)*100)/100);}
function addCut(){var from=parseFloat(document.getElementById('from').value);
  var to=parseFloat(document.getElementById('to').value);
  if(isNaN(from)||isNaN(to)||to<=from){alert('Enter a valid cut range (to must be after from).');return;}
  var a=VT(); a.push({from:from, to:to});
  localStorage.setItem('wt_cuts', JSON.stringify(a));
  document.getElementById('from').value=''; document.getElementById('to').value=''; renderCuts();}
function clearCuts(){if(confirm('Clear all cuts?')){localStorage.removeItem('wt_cuts'); renderCuts();}}
function renderCuts(){var a=VT();
  var duration=parseFloat(document.getElementById('duration').value)||0;
  document.getElementById('out').innerHTML='<h3>TRIM PLAN — '+duration+'s video</h3>'
    +'<p>Kept: '+keptDuration(duration, a)+'s after '+a.length+' cut(s).</p>'
    +a.map(function(c,i){return '<p>Cut '+(i+1)+': remove '+c.from+'s–'+c.to+'s ('+(c.to-c.from)+'s)</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCuts();
