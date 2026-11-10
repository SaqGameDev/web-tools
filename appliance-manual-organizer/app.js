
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


function AM(){try{return JSON.parse(localStorage.getItem('wt_manuals')||'[]');}catch(e){return [];}}
function findManual(manuals, query){var q=query.toLowerCase(); return manuals.filter(function(m){return m.appliance.toLowerCase().indexOf(q)>=0||m.model.toLowerCase().indexOf(q)>=0;});}
function addManual(){var appliance=document.getElementById('appliance').value.trim();
  var model=document.getElementById('model').value.trim();
  if(!appliance||!model){alert('Enter an appliance and a model number.');return;}
  var a=AM(); a.push({appliance:appliance, model:model, where:document.getElementById('where').value.trim()});
  localStorage.setItem('wt_manuals', JSON.stringify(a));
  document.getElementById('appliance').value=''; document.getElementById('model').value=''; document.getElementById('where').value=''; renderManuals();}
function searchManuals(){var q=document.getElementById('search').value.trim();
  if(!q){alert('Enter what to search for.');return;}
  var found=findManual(AM(), q);
  document.getElementById('out').innerHTML='<h3>MANUALS — "'+q+'"</h3>'
    +(found.length?found.map(function(m){return '<p><b>'+m.appliance+' ('+m.model+'):</b> '+(m.where||'location not noted')+'</p>';}).join(''):'<p>No manual logged for that.</p>');
  document.getElementById('out').style.display='block';}
function clearManuals(){if(confirm('Clear all manuals?')){localStorage.removeItem('wt_manuals'); renderManuals();}}
function renderManuals(){var a=AM();
  document.getElementById('out').innerHTML='<h3>APPLIANCE MANUALS — '+a.length+' logged</h3>'
    +a.map(function(m){return '<p><b>'+m.appliance+' ('+m.model+'):</b> '+(m.where||'location not noted')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderManuals();
