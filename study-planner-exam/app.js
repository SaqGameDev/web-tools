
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


function SP(){try{return JSON.parse(localStorage.getItem('wt_studyplan')||'[]');}catch(e){return [];}}
function daysUntil(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((d-t)/86400000);}
function studyTotal(subjects){return subjects.reduce(function(n,s){return n+s.hours;},0);}
function addSubject(){var subject=document.getElementById('subject').value.trim();
  var hours=parseFloat(document.getElementById('hours').value);
  if(!subject||!hours){alert('Enter a subject and hours.');return;}
  var a=SP(); a.push({subject:subject, hours:hours});
  localStorage.setItem('wt_studyplan', JSON.stringify(a));
  document.getElementById('subject').value=''; document.getElementById('hours').value=''; renderStudy();}
function clearStudy(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_studyplan'); renderStudy();}}
function renderStudy(){var a=SP();
  var days=daysUntil(document.getElementById('exam').value);
  var total=studyTotal(a);
  var perDay=days>0?Math.round(total/days*10)/10:total;
  document.getElementById('out').innerHTML='<h3>STUDY PLAN — '+total+' hours over '+days+' days</h3>'
    +'<p>About '+perDay+' hours per day.</p>'
    +a.map(function(s){return '<p>'+s.subject+' — '+s.hours+' hours</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderStudy();
