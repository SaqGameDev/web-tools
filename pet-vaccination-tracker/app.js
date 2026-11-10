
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


function PV(){try{return JSON.parse(localStorage.getItem('wt_vaccines')||'[]');}catch(e){return [];}}
function nextVaccineDue(givenDate, months){var d=new Date(givenDate); d.setMonth(d.getMonth()+months); return d.toISOString().slice(0,10);}
function addVaccine(){var pet=document.getElementById('pet').value.trim();
  var vaccine=document.getElementById('vaccine').value.trim();
  var given=document.getElementById('given').value;
  if(!pet||!vaccine||!given){alert('Enter a pet, a vaccine and the date given.');return;}
  var a=PV(); a.push({pet:pet, vaccine:vaccine, given:given});
  localStorage.setItem('wt_vaccines', JSON.stringify(a));
  document.getElementById('pet').value=''; document.getElementById('vaccine').value=''; renderVaccines();}
function clearVaccines(){if(confirm('Clear all vaccinations?')){localStorage.removeItem('wt_vaccines'); renderVaccines();}}
function renderVaccines(){var a=PV();
  document.getElementById('out').innerHTML='<h3>VACCINATIONS — '+a.length+' recorded</h3>'
    +a.map(function(v){return '<p>'+v.pet+' — '+v.vaccine+', given '+v.given+', next due '+nextVaccineDue(v.given, 12)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderVaccines();
