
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


var BT={src:null, ctx:null, timer:null};
function timerMs(minutes){return Math.round(minutes*60000);}
function startBabyTimer(){
  stopBabyTimer();
  var mins=parseFloat(document.getElementById('mins').value)||30;
  var sound=document.getElementById('sound').value;
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  if(sound==='lullaby'){
    var osc=ctx.createOscillator(); var gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=440;
    gain.gain.value=0.1;
    osc.connect(gain); gain.connect(ctx.destination); osc.start();
    BT.src=osc;
  } else {
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=sound==='rain'?800:1200;
    var g=ctx.createGain(); g.gain.value=0.15;
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
    BT.src=src;
  }
  BT.ctx=ctx;
  BT.timer=setTimeout(function(){stopBabyTimer();}, timerMs(mins));
  document.getElementById('out').innerHTML='<h3>BABY SOUNDS</h3><p>Playing '+sound+' — stops after '+mins+' minutes.</p>';
  document.getElementById('out').style.display='block';
}
function stopBabyTimer(){if(BT.timer){clearTimeout(BT.timer); BT.timer=null;} if(BT.src){try{BT.src.stop();}catch(e){} BT.src=null;}}
