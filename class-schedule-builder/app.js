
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


function CS(){try{return JSON.parse(localStorage.getItem('wt_classes')||'[]');}catch(e){return [];}}
function findClash(classes){for(var i=0;i<classes.length;i++){for(var j=i+1;j<classes.length;j++){if(classes[i].day===classes[j].day&&classes[i].time===classes[j].time)return [classes[i].cls, classes[j].cls];}} return null;}
function addClass(){var cls=document.getElementById('cls').value.trim();
  if(!cls){alert('Enter a class name.');return;}
  var a=CS(); a.push({cls:cls, day:document.getElementById('day').value, time:document.getElementById('time').value});
  localStorage.setItem('wt_classes', JSON.stringify(a));
  document.getElementById('cls').value=''; renderSchedule();}
function clearSchedule(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_classes'); renderSchedule();}}
function renderSchedule(){var a=CS();
  var clash=findClash(a);
  document.getElementById('out').innerHTML='<h3>CLASS SCHEDULE — '+a.length+' class(es)</h3>'
    +(clash?'<p><b>Clash:</b> '+clash[0]+' and '+clash[1]+' are at the same time — move one.</p>':'<p>No clashes.</p>')
    +a.map(function(c){return '<p>'+c.day+' '+c.time+': '+c.cls+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSchedule();
