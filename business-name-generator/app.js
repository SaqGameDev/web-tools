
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


var PRE={modern:['Nova','Zen','Flux','Apex','Vivid','Prime','Echo','Lumen'],classic:['Royal','Crown','Heritage','Sterling','Premier','Golden','Regal','Noble'],playful:['Sunny','Jolly','Zippy','Happy','Buzzy','Cheery','Peppy','Witty']};
var SUF={modern:['Labs','Hub','Works','ly','IQ','Stack','Flow','Base'],classic:['& Co','Brothers','Group','House','& Sons','Trading','Enterprises','Company'],playful:['Bee','Bug','Pop','Joy','Burst','Pals','Wiz','Fun']};
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1);}
function genNames(){
  var kw=(document.getElementById('kw').value.trim()||'business').toLowerCase();
  var style=document.getElementById('style').value;
  var seed=0; for(var i=0;i<kw.length;i++){seed=(seed*31+kw.charCodeAt(i))>>>0;}
  var names=[], used={};
  function next(){seed=(seed+0x6D2B79F5)>>>0; var t=seed; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0);}
  var attempts=0;
  while(names.length<12 && attempts<300){attempts++;
    var p=PRE[style][next()%PRE[style].length];
    var s=SUF[style][next()%SUF[style].length];
    var kind=next()%4;
    var nm=kind===0?cap(kw)+' '+p:kind===1?p+' '+cap(kw):kind===2?cap(kw)+s:p+' '+cap(kw)+' '+s;
    if(!used[nm]){used[nm]=1; names.push(nm);}}
  document.getElementById('out').innerHTML='<h3>Names for “'+kw+'”</h3>'+names.map(function(x,i){return '<p>'+(i+1)+'. <b>'+x+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';
}
