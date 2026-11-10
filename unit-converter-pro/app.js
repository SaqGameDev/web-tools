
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


var U={length:{m:1,km:1000,cm:0.01,mm:0.001,mi:1609.34,yd:0.9144,ft:0.3048,'in':0.0254},
weight:{kg:1,g:0.001,lb:0.453592,oz:0.0283495,st:6.35029},
volume:{L:1,mL:0.001,gal:3.78541,qt:0.946353,cup:0.236588,tbsp:0.0147868,tsp:0.00492892},
data:{B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776}};
function fillUnits(){var c=document.getElementById('cat').value || 'length';
  var opts=c==='temp'?['C','F','K']:Object.keys(U[c]);
  ['from','to'].forEach(function(id,i){var s=document.getElementById(id);s.innerHTML=opts.map(function(o){return '<option'+(i===1&&o===opts[1]?' selected':'')+'>'+o+'</option>';}).join('');});}
fillUnits();
function convert(){var c=document.getElementById('cat').value, v=+document.getElementById('val').value;
  var f=document.getElementById('from').value, t=document.getElementById('to').value, res;
  if(c==='temp'){var cel=f==='C'?v:f==='F'?(v-32)*5/9:v-273.15;
    res=t==='C'?cel:t==='F'?cel*9/5+32:cel+273.15;}
  else res=v*U[c][f]/U[c][t];
  document.getElementById('out').innerHTML='<b>'+v+' '+f+' = '+res.toFixed(4).replace(/0+$/,'').replace(/\.$/,'')+' '+t+'</b>';
  document.getElementById('out').style.display='block';
}
