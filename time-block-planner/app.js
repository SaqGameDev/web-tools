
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


function TB(){try{return JSON.parse(localStorage.getItem('wt_blocks')||'[]');}catch(e){return [];}}
function toMin(t){var p=t.split(':'); return (+p[0])*60+(+p[1]);}
function addBlock(){var t=document.getElementById('task').value.trim();
  if(!t){alert('Enter a task.');return;}
  var b=TB(); b.push({t:t, s:document.getElementById('start').value, e:document.getElementById('end').value});
  localStorage.setItem('wt_blocks', JSON.stringify(b));
  document.getElementById('task').value=''; renderTB();}
function clearBlocks(){if(confirm('Clear the whole day?')){localStorage.removeItem('wt_blocks'); renderTB();}}
function renderTB(){var b=TB().sort(function(x,y){return toMin(x.s)-toMin(y.s);});
  var total=b.reduce(function(s,x){return s+(toMin(x.e)-toMin(x.s));},0);
  var overlap='';
  for(var i=1;i<b.length;i++){if(toMin(b[i].s)<toMin(b[i-1].e)){overlap='<p><b>Overlap:</b> '+b[i].t+' starts before '+b[i-1].t+' ends.</p>'; break;}}
  document.getElementById('out').innerHTML='<h3>'+b.length+' block(s) — '+Math.floor(total/60)+'h '+total%60+'m planned</h3>'+overlap
    +b.map(function(x){return '<p>'+x.s+'–'+x.e+' — '+x.t+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderTB();
