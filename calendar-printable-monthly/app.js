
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


function buildCalendar(){
  var v=document.getElementById('month').value;
  if(!v){alert('Pick a month.');return;}
  var parts=v.split('-'); var y=+parts[0], m=+parts[1]-1;
  var first=new Date(y,m,1).getDay();
  var days=new Date(y,m+1,0).getDate();
  var names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var html='<table style="width:100%;border-collapse:collapse"><tr>'+names.map(function(n){return '<th style="border:1px solid #ccc;padding:4px">'+n+'</th>';}).join('')+'</tr><tr>';
  for(var i=0;i<first;i++){html+='<td style="border:1px solid #ccc;padding:8px"></td>';}
  for(var d=1;d<=days;d++){var col=(first+d-1)%7; if(d>1&&col===0){html+='</tr><tr>';} html+='<td style="border:1px solid #ccc;padding:8px;vertical-align:top;height:48px"><b>'+d+'</b></td>';}
  html+='</tr></table>';
  var monthName=new Date(y,m,1).toLocaleString('en-US',{month:'long', year:'numeric'});
  document.getElementById('preview').innerHTML='<h3>'+monthName+'</h3>'+html;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
