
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


function trimSeconds(duration, start, end){
  var s=Math.max(0, start), e=Math.min(duration, end);
  return Math.max(0, Math.round((e-s)*100)/100);
}
function encodeWAV(samples, sampleRate){
  var n=samples.length;
  var buf=new ArrayBuffer(44+n*2);
  var v=new DataView(buf);
  function str(o,s){for(var i=0;i<s.length;i++)v.setUint8(i+o,s.charCodeAt(i));}
  str(0,'RIFF'); v.setUint32(4,36+n*2,true); str(8,'WAVE'); str(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sampleRate,true); v.setUint32(28,sampleRate*2,true);
  v.setUint16(32,2,true); v.setUint16(34,16,true); str(36,'data'); v.setUint32(40,n*2,true);
  for(var i=0;i<n;i++){var s2=Math.max(-1,Math.min(1,samples[i])); v.setInt16(44+i*2, s2<0?s2*0x8000:s2*0x7FFF, true);}
  return new Uint8Array(buf);
}
function trimAudio(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an audio file first.');return;}
  var start=parseFloat(document.getElementById('start').value)||0;
  var end=parseFloat(document.getElementById('end').value)||0;
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  file.arrayBuffer().then(function(ab){return ctx.decodeAudioData(ab);}).then(function(decoded){
    var sr=decoded.sampleRate;
    var s0=Math.floor(start*sr), s1=Math.floor(Math.min(end, decoded.duration)*sr);
    var samples=decoded.getChannelData(0).slice(s0, s1);
    var wav=encodeWAV(samples, sr);
    var blob=new Blob([wav], {type:'audio/wav'});
    var link=document.createElement('a'); link.download='trimmed-'+file.name.replace(/\.[^.]+$/,'')+'.wav'; link.href=URL.createObjectURL(blob); link.click();
    document.getElementById('out').innerHTML='<h3>TRIMMED</h3><p>Kept '+start+'s to '+end+'s = '+trimSeconds(decoded.duration, start, end)+'s, saved as WAV.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  }).catch(function(){alert('Could not read that audio file. Try a WAV or MP3 file.');});
}
