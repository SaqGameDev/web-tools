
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


var DAYS={SUN:'Sunday',MON:'Monday',TUE:'Tuesday',WED:'Wednesday',THU:'Thursday',FRI:'Friday',SAT:'Saturday'};
var MONTHS={JAN:'January',FEB:'February',MAR:'March',APR:'April',MAY:'May',JUN:'June',JUL:'July',AUG:'August',SEP:'September',OCT:'October',NOV:'November',DEC:'December'};
function explainCron(expr){
  var parts=expr.trim().split(/\s+/);
  if(parts.length!==5){return 'Not a 5-field cron expression.';}
  var minute=parts[0], hour=parts[1], dom=parts[2], month=parts[3], dow=parts[4].toUpperCase();
  var when='';
  if(minute==='0'&&hour!=='*'){when='at '+hour.padStart(2,'0')+':00';}
  else if(minute!=='*'&&hour!=='*'){when='at '+hour.padStart(2,'0')+':'+minute.padStart(2,'0');}
  else if(minute!=='*'){when='at minute '+minute+' of every hour';}
  else{when='every minute';}
  var days='';
  if(dow!=='*'){days=' on '+(DAYS[dow]||('weekday '+dow));}
  var months='';
  if(month!=='*'){months=' in '+(MONTHS[month.toUpperCase()]||month);}
  var doms='';
  if(dom!=='*'){doms=' on day '+dom+' of the month';}
  return 'Runs '+when+days+doms+months+'.';
}
function explainCronUI(){
  var expr=document.getElementById('cron').value.trim();
  if(!expr){alert('Fill in the cron expression.');return;}
  document.getElementById('out').innerHTML='<h3>CRON EXPLAINED</h3><p>'+explainCron(expr)+'</p>';
  document.getElementById('out').style.display='block';
}
