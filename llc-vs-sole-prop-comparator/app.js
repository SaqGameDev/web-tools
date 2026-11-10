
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


function compareStruct(){
  var rev=+document.getElementById('rev').value||0;
  var risk=document.getElementById('risk').value, team=document.getElementById('team').value;
  var protect=document.getElementById('protect').value;
  var llc=0, sole=0;
  if(risk==='high')llc+=3; else if(risk==='med')llc+=1; else sole+=1;
  if(team==='yes')llc+=2; else sole+=1;
  if(protect==='yes')llc+=3;
  if(rev>100000)llc+=1; else sole+=1;
  var win=llc>sole?'LLC':'Sole proprietorship';
  document.getElementById('out').innerHTML='<table><tr><th></th><th>Sole proprietor</th><th>LLC</th></tr>'
    +'<tr><td>Setup cost</td><td>Almost nothing</td><td>Registration fee + paperwork</td></tr>'
    +'<tr><td>Personal liability</td><td>You are the business — your assets are at risk</td><td>Business is separate — your assets are shielded</td></tr>'
    +'<tr><td>Tax</td><td>Simple, on your personal return</td><td>Flexible — can stay simple or elect corporate tax</td></tr>'
    +'<tr><td>Credibility</td><td>Fine for small gigs</td><td>Looks more established to clients and banks</td></tr></table>'
    +'<p><b>For you: '+win+' looks like the better fit</b> (score LLC '+llc+' vs sole prop '+sole+').</p>';
  document.getElementById('out').style.display='block';
}
