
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


function addOffer(){var n=document.querySelectorAll('#offers .off').length; if(n>=3){alert('Three offers is enough to compare.');return;}
  var d=document.createElement('div'); d.className='off card';
  d.innerHTML='<label>Offer '+(n+1)+' — lender, rate %, years, fees $</label><div class="row"><div><input class="ln" placeholder="Bank A"></div><div><input class="rt" type="number" value="9" step="0.1"></div></div><div class="row"><div><input class="yr" type="number" value="3"></div><div><input class="fe" type="number" value="0"></div></div>';
  document.getElementById('offers').appendChild(d);}
addOffer(); addOffer();
function compareLoans(){
  var amt=+document.getElementById('amt').value||0; if(amt<=0){alert('Enter a loan amount.');return;}
  var rows=[...document.querySelectorAll('#offers .off')].map(function(o){
    var r=(+o.querySelector('.rt').value||0)/100/12, n=(+o.querySelector('.yr').value||0)*12, fe=+o.querySelector('.fe').value||0;
    var m=amt*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    return {name:o.querySelector('.ln').value||'Offer', monthly:m, total:m*n+fe};});
  rows.sort(function(a,b){return a.total-b.total;});
  document.getElementById('out').innerHTML='<table><tr><th>Offer</th><th>Monthly</th><th>Total cost</th></tr>'
    +rows.map(function(r,i){return '<tr><td>'+r.name+(i===0?' <b>— cheapest</b>':'')+'</td><td>$'+r.monthly.toFixed(2)+'</td><td>$'+r.total.toFixed(2)+'</td></tr>';}).join('')+'</table>'
    +'<p><b>Cheapest ('+rows[0].name+') saves $'+(rows[rows.length-1].total-rows[0].total).toFixed(2)+' vs the priciest.</b></p>';
  document.getElementById('out').style.display='block';
}
