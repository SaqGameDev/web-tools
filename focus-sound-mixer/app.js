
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


var FM={srcs:[], ctx:null};
function mixTotalGain(rain, white, brown){return Math.min(1, Math.round((rain+white+brown)/100*100)/100);}
function startMix(){
  stopMix();
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var levels={rain:(parseFloat(document.getElementById('rain').value)||0)/100,
    white:(parseFloat(document.getElementById('white').value)||0)/100,
    brown:(parseFloat(document.getElementById('brown').value)||0)/100};
  var total=mixTotalGain(levels.rain*100, levels.white*100, levels.brown*100);
  Object.keys(levels).forEach(function(kind){
    if(levels[kind]<=0)return;
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    var last=0;
    for(var i=0;i<len;i++){
      if(kind==='brown'){var white=Math.random()*2-1; last=(last+0.02*white)/1.02; d[i]=last*3.5;}
      else d[i]=Math.random()*2-1;
    }
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var gain=ctx.createGain(); gain.gain.value=levels[kind]*0.4;
    if(kind==='rain'){var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=800; src.connect(f); f.connect(gain);}
    else src.connect(gain);
    gain.connect(ctx.destination); src.start();
    FM.srcs.push(src);
  });
  FM.ctx=ctx;
  document.getElementById('out').innerHTML='<h3>FOCUS MIX</h3><p>Playing — total gain '+total+'.</p>';
  document.getElementById('out').style.display='block';
}
function stopMix(){FM.srcs.forEach(function(s){try{s.stop();}catch(e){}}); FM.srcs=[];}
