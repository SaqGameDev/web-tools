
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


var REC={media:null, chunks:[], recording:false, started:0};
function formatTime(s){s=Math.floor(s); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function startRecording(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert('This browser cannot record audio.');return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    REC.media=new MediaRecorder(stream); REC.chunks=[]; REC.started=Date.now(); REC.recording=true;
    REC.media.ondataavailable=function(e){REC.chunks.push(e.data);};
    REC.media.start();
    document.getElementById('out').innerHTML='<h3>RECORDING…</h3><p>Speak now. Press Stop &amp; download when done.</p>';
    document.getElementById('out').style.display='block';
  }).catch(function(){alert('Microphone access was denied. Allow it and try again.');});
}
function stopRecording(){
  if(!REC.recording||!REC.media){alert('Start recording first.');return;}
  REC.media.onstop=function(){
    var blob=new Blob(REC.chunks, {type:'audio/webm'});
    var link=document.createElement('a'); link.download='voice-note.webm'; link.href=URL.createObjectURL(blob); link.click();
    var secs=Math.round((Date.now()-REC.started)/1000);
    document.getElementById('out').innerHTML='<h3>RECORDED</h3><p>'+formatTime(secs)+' saved as a voice note.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
    REC.recording=false;
  };
  REC.media.stop();
}
