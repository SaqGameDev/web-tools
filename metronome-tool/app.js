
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


var MET={timer:null, ctx:null, beats:0};
function beatInterval(bpm){return Math.round(60000/bpm);}
function beatsIn(seconds, bpm){return Math.floor(seconds*bpm/60);}
function startMetronome(){
  var bpm=parseInt(document.getElementById('bpm').value,10)||120;
  if(bpm<30)bpm=30; if(bpm>240)bpm=240;
  stopMetronome();
  MET.ctx=new (window.AudioContext||window.webkitAudioContext)();
  MET.beats=0;
  MET.timer=setInterval(function(){
    var osc=MET.ctx.createOscillator(); var gain=MET.ctx.createGain();
    osc.frequency.value=MET.beats%4===0?880:660;
    gain.gain.setValueAtTime(0.2, MET.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, MET.ctx.currentTime+0.08);
    osc.connect(gain); gain.connect(MET.ctx.destination);
    osc.start(); osc.stop(MET.ctx.currentTime+0.09);
    MET.beats++;
    document.getElementById('out').innerHTML='<h3>METRONOME — '+bpm+' BPM</h3><p>Beat '+MET.beats+' ('+beatInterval(bpm)+' ms per beat).</p>';
  }, beatInterval(bpm));
  document.getElementById('out').innerHTML='<h3>METRONOME — '+bpm+' BPM</h3><p>Playing…</p>';
  document.getElementById('out').style.display='block';
}
function stopMetronome(){if(MET.timer){clearInterval(MET.timer); MET.timer=null;}}
