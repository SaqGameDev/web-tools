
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


function GT(){try{return JSON.parse(localStorage.getItem('wt_gantt')||'[]');}catch(e){return [];}}
function addGantt(){var n=document.getElementById('name').value.trim(), s=document.getElementById('start').value, e=document.getElementById('end').value;
  if(!n||!s||!e||e<s){alert('Enter a task with a start before its end.');return;}
  var a=GT(); a.push({n:n, s:s, e:e}); localStorage.setItem('wt_gantt', JSON.stringify(a));
  document.getElementById('name').value=''; renderGT();}
function clearGantt(){if(confirm('Clear the whole chart?')){localStorage.removeItem('wt_gantt'); renderGT();}}
function renderGT(){var a=GT();
  if(!a.length){document.getElementById('out').innerHTML='<h3>No tasks yet.</h3>'; document.getElementById('out').style.display='block'; return;}
  var min=a.reduce(function(m,x){return x.s<m?x.s:m;},a[0].s);
  var max=a.reduce(function(m,x){return x.e>m?x.e:m;},a[0].e);
  var span=Math.max(1,Math.round((new Date(max)-new Date(min))/86400000)+1);
  var rows=a.map(function(x){
    var off=Math.round((new Date(x.s)-new Date(min))/86400000)/span*100;
    var w=Math.max(2,Math.round((new Date(x.e)-new Date(x.s))/86400000+1)/span*100);
    return '<p>'+x.n+' ('+x.s+' to '+x.e+')</p><div style="background:#eee;height:18px;border-radius:4px"><div style="margin-left:'+off.toFixed(1)+'%;width:'+w.toFixed(1)+'%;background:#2563eb;height:18px;border-radius:4px"></div></div>';
  }).join('');
  document.getElementById('out').innerHTML='<h3>'+a.length+' task(s) — '+span+' day span</h3>'+rows;
  document.getElementById('out').style.display='block';}
renderGT();
