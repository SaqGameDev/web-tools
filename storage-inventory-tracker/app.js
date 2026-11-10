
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


function BX(){try{return JSON.parse(localStorage.getItem('wt_boxes')||'[]');}catch(e){return [];}}
function findBox(boxes, query){var q=query.toLowerCase(); return boxes.filter(function(b){return b.items.toLowerCase().indexOf(q)>=0||b.box.toLowerCase().indexOf(q)>=0;});}
function addBox(){var box=document.getElementById('box').value.trim();
  var items=document.getElementById('items').value.trim();
  if(!box||!items){alert('Enter a box label and what is inside.');return;}
  var a=BX(); a.push({box:box, items:items});
  localStorage.setItem('wt_boxes', JSON.stringify(a));
  document.getElementById('box').value=''; document.getElementById('items').value=''; renderBoxes();}
function searchBoxes(){var q=document.getElementById('search').value.trim();
  if(!q){alert('Enter what to search for.');return;}
  var found=findBox(BX(), q);
  document.getElementById('out').innerHTML='<h3>STORAGE SEARCH — "'+q+'"</h3>'
    +(found.length?found.map(function(b){return '<p><b>'+b.box+':</b> '+b.items+'</p>';}).join(''):'<p>Not in any box you logged.</p>');
  document.getElementById('out').style.display='block';}
function clearBoxes(){if(confirm('Clear all boxes?')){localStorage.removeItem('wt_boxes'); renderBoxes();}}
function renderBoxes(){var a=BX();
  document.getElementById('out').innerHTML='<h3>STORAGE INVENTORY — '+a.length+' box(es)</h3>'
    +a.map(function(b){return '<p><b>'+b.box+':</b> '+b.items+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBoxes();
