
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


function VS(){try{return JSON.parse(localStorage.getItem('wt_visitors')||'[]');}catch(e){return [];}}
var VIS=[];
function addVisitor(){var n=document.getElementById('name').value.trim(), c=document.getElementById('contact').value.trim();
  if(!n){alert('Enter the visitor name.');return;}
  VIS=VS(); VIS.push({n:n,c:c,i:document.getElementById('interest').value,d:new Date().toLocaleString()});
  localStorage.setItem('wt_visitors', JSON.stringify(VIS));
  document.getElementById('name').value=''; document.getElementById('contact').value=''; renderVS();}
function clearVisitors(){if(confirm('Clear the whole sign-in sheet?')){localStorage.removeItem('wt_visitors'); renderVS();}}
function renderVS(){VIS=VS();
  var hot=VIS.filter(function(v){return v.i==='Very interested';}).length;
  document.getElementById('out').innerHTML='<h3>'+VIS.length+' visitor(s) signed in — '+hot+' very interested</h3>'
    +VIS.map(function(v){return '<p>'+v.n+' — '+v.c+' — '+v.i+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('csvBtn').style.display=VIS.length?'inline-block':'none';}
function exportVisitors(){
  var csv='Name,Contact,Interest,Time\n'+VIS.map(function(v){return v.n.replace(/,/g,' ')+','+v.c.replace(/,/g,' ')+','+v.i+','+v.d;}).join('\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='open-house-visitors.csv'; a.click();
}
renderVS();
