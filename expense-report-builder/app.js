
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


function ER(){try{return JSON.parse(localStorage.getItem('wt_exp_report')||'[]');}catch(e){return [];}}
function addExpR(){var d=document.getElementById('edate').value, s=document.getElementById('edesc').value.trim();
  var a=+document.getElementById('eamt').value||0;
  if(!s||!a){alert('Enter a description and amount.');return;}
  var e=ER(); e.push({d:d||new Date().toLocaleDateString(), s:s, c:document.getElementById('ecat').value, a:a});
  localStorage.setItem('wt_exp_report', JSON.stringify(e));
  document.getElementById('edesc').value=''; document.getElementById('eamt').value=''; buildReport();}
function buildReport(){var e=ER(), total=e.reduce(function(s,x){return s+x.a;},0), byCat={};
  e.forEach(function(x){byCat[x.c]=(byCat[x.c]||0)+x.a;});
  document.getElementById('preview').innerHTML='<h3>EXPENSE REPORT</h3><p><b>Employee:</b> '+(document.getElementById('emp').value||'—')+'<br><b>Company:</b> '+(document.getElementById('co').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr>'
    +e.map(function(x){return '<tr><td>'+x.d+'</td><td>'+x.s+'</td><td>'+x.c+'</td><td>$'+x.a.toFixed(2)+'</td></tr>';}).join('')
    +'</table><p>'+Object.keys(byCat).map(function(c){return c+': $'+byCat[c].toFixed(2);}).join(' • ')+'</p><p><b>Total to reimburse: $'+total.toFixed(2)+'</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';}
