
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


function RR(){try{return JSON.parse(localStorage.getItem('wt_rent_roll')||'[]');}catch(e){return [];}}
function addRent(){var u=document.getElementById('unit').value.trim(), t=document.getElementById('tenant').value.trim();
  var d=+document.getElementById('due').value||0, p=+document.getElementById('paid').value||0;
  if(!u||!d){alert('Enter a unit and rent due.');return;}
  var r=RR(), i=r.findIndex(function(x){return x.u===u;});
  var row={u:u,t:t,d:d,p:p};
  if(i>=0)r[i]=row; else r.push(row);
  localStorage.setItem('wt_rent_roll', JSON.stringify(r));
  document.getElementById('unit').value=''; document.getElementById('tenant').value=''; document.getElementById('due').value=''; document.getElementById('paid').value=''; renderRR();}
function clearRent(){if(confirm('Clear the whole rent roll?')){localStorage.removeItem('wt_rent_roll'); renderRR();}}
function renderRR(){var r=RR(), due=0, paid=0, late=[];
  r.forEach(function(x){due+=x.d; paid+=x.p; if(x.p<x.d)late.push(x.u+' ('+x.t+') owes $'+(x.d-x.p).toFixed(2));});
  document.getElementById('out').innerHTML='<h3>Rent due: $'+due.toFixed(2)+' — collected: $'+paid.toFixed(2)+' — outstanding: $'+(due-paid).toFixed(2)+'</h3>'
    +r.map(function(x){return '<p>'+x.u+' — '+x.t+': $'+x.p.toFixed(2)+' of $'+x.d.toFixed(2)+(x.p>=x.d?' — paid':' — <b>LATE</b>')+'</p>';}).join('')
    +(late.length?'<p><b>Late:</b> '+late.join(', ')+'</p>':'<p class="muted">All units paid in full.</p>');
  document.getElementById('out').style.display='block';}
renderRR();
