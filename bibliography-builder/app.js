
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


function BB(){try{return JSON.parse(localStorage.getItem('wt_bib')||'[]');}catch(e){return [];}}
function addRef(){var a=document.getElementById('author').value.trim(), t=document.getElementById('title').value.trim();
  if(!a||!t){alert('Enter an author and a title.');return;}
  var b=BB(); b.push({a:a, y:document.getElementById('year').value||'n.d.', t:t, s:document.getElementById('style').value});
  localStorage.setItem('wt_bib', JSON.stringify(b));
  document.getElementById('author').value=''; document.getElementById('title').value=''; renderBB();}
function clearRefs(){if(confirm('Clear the whole list?')){localStorage.removeItem('wt_bib'); renderBB();}}
function renderBB(){var b=BB().sort(function(x,y){return x.a<y.a?-1:1;});
  var rows=b.map(function(x){return x.s==='APA'?'<p>'+x.a+' ('+x.y+'). <i>'+x.t+'</i>.</p>':'<p>'+x.a+'. "'+x.t+'." '+x.y+'.</p>';}).join('');
  document.getElementById('preview').innerHTML='<h3>BIBLIOGRAPHY — '+b.length+' reference(s)</h3>'+rows;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=b.length?'inline-block':'none';}
renderBB();
