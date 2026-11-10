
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


function GP(){try{return JSON.parse(localStorage.getItem('wt_grid')||'[]');}catch(e){return [];}}
function addPost(){var c=document.getElementById('caption').value.trim();
  if(!c){alert('Enter a caption first.');return;}
  var a=GP(); if(a.length>=9){alert('The grid holds 9 posts. Clear it to start again.');return;}
  a.push({c:c, color:document.getElementById('color').value});
  localStorage.setItem('wt_grid', JSON.stringify(a));
  document.getElementById('caption').value=''; renderGrid();}
function clearGrid(){if(confirm('Clear the whole grid?')){localStorage.removeItem('wt_grid'); renderGrid();}}
function renderGrid(){var a=GP();
  var cells='';
  for(var i=0;i<9;i++){var p=a[i];
    cells+=p?'<div style="background:'+p.color+';color:#fff;aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;font-size:12px">'+p.c+'</div>'
            :'<div style="border:1px dashed #ccc;aspect-ratio:1;display:flex;align-items:center;justify-content:center;color:#999">Empty</div>';
  }
  document.getElementById('out').innerHTML='<h3>INSTAGRAM GRID — '+a.length+' of 9 planned</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:320px">'+cells+'</div>';
  document.getElementById('out').style.display='block';}
renderGrid();
