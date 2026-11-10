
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


function AS(){try{return JSON.parse(localStorage.getItem('wt_assignments')||'[]');}catch(e){return [];}}
function addAssignment(){var n=document.getElementById('name').value.trim(), d=document.getElementById('due').value;
  if(!n||!d){alert('Enter an assignment and a due date.');return;}
  var a=AS(); a.push({n:n, c:document.getElementById('course').value, d:d});
  localStorage.setItem('wt_assignments', JSON.stringify(a));
  document.getElementById('name').value=''; renderAS();}
function clearAssignments(){if(confirm('Clear all assignments?')){localStorage.removeItem('wt_assignments'); renderAS();}}
function renderAS(){var a=AS().sort(function(x,y){return x.d<y.d?-1:1;});
  var now=new Date(); now.setHours(0,0,0,0);
  document.getElementById('out').innerHTML='<h3>'+a.length+' assignment(s)</h3>'
    +a.map(function(x){var days=Math.round((new Date(x.d+'T00:00:00')-now)/86400000);
      var status=days<0?'<b>OVERDUE by '+(-days)+' day(s)</b>':days===0?'<b>Due today</b>':days+' day(s) left';
      return '<p>'+x.d+' — '+x.n+(x.c?' ('+x.c+')':'')+' — '+status+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderAS();
