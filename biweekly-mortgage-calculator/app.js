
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


function monthlyPay(P, r, n){return r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function calcBiweekly(){
  var P=+document.getElementById('loan').value||0, annual=(+document.getElementById('rate').value||0)/100;
  var years=+document.getElementById('years').value||0;
  if(P<=0||years<=0){alert('Enter loan amount and term.');return;}
  var r=annual/12, n=years*12, m=monthlyPay(P,r,n);
  var intMonthly=m*n-P;
  var bal=P, bi=r===0?0:m/2, months=0, intBi=0;
  while(bal>0.01&&months<1200){var pay=Math.min(bi,bal+bal*annual/26); var interest=bal*annual/26; intBi+=interest; bal=bal+interest-pay; months+=0.5;}
  var yearsBi=(months/12).toFixed(1);
  document.getElementById('out').innerHTML='Monthly payment: <b>$'+m.toFixed(2)+'</b> — total interest over '+years+' years: <b>$'+intMonthly.toLocaleString(undefined,{maximumFractionDigits:0})+'</b><br>Biweekly (half every 2 weeks): <b>$'+bi.toFixed(2)+'</b> — paid off in about <b>'+yearsBi+' years</b>, total interest <b>$'+intBi.toLocaleString(undefined,{maximumFractionDigits:0})+'</b><br><b>You save about $'+(intMonthly-intBi).toLocaleString(undefined,{maximumFractionDigits:0})+' in interest and '+(years-yearsBi).toFixed(1)+' years.</b>';
  document.getElementById('out').style.display='block';
}
