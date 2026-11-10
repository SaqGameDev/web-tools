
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


function RL(){try{return JSON.parse(localStorage.getItem('wt_layout')||'[]');}catch(e){return [];}}
function itemArea(w, l){return Math.round(w*l*100)/100;}
function addFurniture(){var name=document.getElementById('item').value.trim();
  var w=parseFloat(document.getElementById('w').value), l=parseFloat(document.getElementById('l').value);
  if(!name||!w||!l){alert('Enter furniture name, width and length.');return;}
  var a=RL(); a.push({name:name, w:w, l:l, color:document.getElementById('color').value});
  localStorage.setItem('wt_layout', JSON.stringify(a));
  document.getElementById('item').value=''; renderLayout();}
function clearLayout(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_layout'); renderLayout();}}
function renderLayout(){var a=RL();
  var roomW=parseFloat(document.getElementById('roomW').value)||0, roomL=parseFloat(document.getElementById('roomL').value)||0;
  var roomArea=Math.round(roomW*roomL*100)/100;
  var used=a.reduce(function(n,r){return n+itemArea(r.w, r.l);},0);
  document.getElementById('out').innerHTML='<h3>ROOM LAYOUT — '+roomW+'m x '+roomL+'m = '+roomArea+' sq m</h3>'
    +'<p>Furniture uses '+used+' sq m of '+roomArea+' sq m.</p>'
    +a.map(function(r){var fits=(r.w<=roomW&&r.l<=roomL)?'Fits':'TOO BIG for this room';
      return '<p><span style="display:inline-block;width:16px;height:16px;background:'+r.color+';border:1px solid #999"></span> <b>'+r.name+':</b> '+r.w+'m x '+r.l+'m = '+itemArea(r.w, r.l)+' sq m — '+fits+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLayout();
