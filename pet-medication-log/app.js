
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


function PM(){try{return JSON.parse(localStorage.getItem('wt_doses')||'[]');}catch(e){return [];}}
function alreadyDosed(doses, pet, medicine, date){return doses.some(function(d){return d.pet===pet&&d.medicine===medicine&&d.date===date;});}
function addDose(){var pet=document.getElementById('pet').value.trim();
  var medicine=document.getElementById('medicine').value.trim();
  var date=document.getElementById('date').value;
  var time=document.getElementById('time').value;
  if(!pet||!medicine||!date){alert('Enter a pet, a medicine and a date.');return;}
  var a=PM();
  if(alreadyDosed(a, pet, medicine, date)){alert(pet+' already had '+medicine+' on '+date+' — do not give it again.');return;}
  a.push({pet:pet, medicine:medicine, date:date, time:time});
  localStorage.setItem('wt_doses', JSON.stringify(a));
  renderDoses();}
function clearDoses(){if(confirm('Clear the medication log?')){localStorage.removeItem('wt_doses'); renderDoses();}}
function renderDoses(){var a=PM();
  document.getElementById('out').innerHTML='<h3>MEDICATION LOG — '+a.length+' dose(s) logged</h3>'
    +a.map(function(d){return '<p>'+d.pet+' — '+d.medicine+', '+d.date+' at '+d.time+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDoses();
