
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


var exps=[];
function showTargets(){
  var inc=+document.getElementById('income').value||0;
  if(!inc){alert('Enter your monthly income.');return;}
  document.getElementById('targets').innerHTML='Needs (50%): <b>$'+(inc*0.5).toFixed(0)+'</b><br>Wants (30%): <b>$'+(inc*0.3).toFixed(0)+'</b><br>Savings (20%): <b>$'+(inc*0.2).toFixed(0)+'</b>';
  document.getElementById('targets').style.display='block';
  document.getElementById('track').style.display='block'; renderList();
}
function addExp(){
  var n=document.getElementById('ename').value.trim(), a=+document.getElementById('eamt').value||0;
  if(!n||!a){alert('Enter a name and amount.');return;}
  exps.push({n:n,a:a,c:document.getElementById('ecat').value});
  document.getElementById('ename').value=''; document.getElementById('eamt').value=''; renderList();
}
function renderList(){
  var inc=+document.getElementById('income').value||0;
  var tot={Needs:0,Wants:0,Savings:0}; exps.forEach(function(e){tot[e.c]+=e.a;});
  var tgt={Needs:inc*0.5,Wants:inc*0.3,Savings:inc*0.2};
  document.getElementById('list').innerHTML=exps.map(function(e){return '<p>'+e.n+' — $'+e.a+' ('+e.c+')</p>';}).join('')
    +'<hr><p>Needs: $'+tot.Needs+' / $'+tgt.Needs.toFixed(0)+(tot.Needs>tgt.Needs?' — <b>over target</b>':' — on track')+'</p>'
    +'<p>Wants: $'+tot.Wants+' / $'+tgt.Wants.toFixed(0)+(tot.Wants>tgt.Wants?' — <b>over target</b>':' — on track')+'</p>'
    +'<p>Savings: $'+tot.Savings+' / $'+tgt.Savings.toFixed(0)+'</p>'
    +'<p><b>Total spent: $'+exps.reduce(function(s,e){return s+e.a;},0)+' / $'+inc+'</b></p>';
}
