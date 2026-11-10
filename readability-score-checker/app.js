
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


function syllables(w){
  w=w.toLowerCase().replace(/[^a-z]/g,'');
  if(!w)return 0;
  var m=w.match(/[aeiouy]+/g);
  var n=m?m.length:0;
  if(w.endsWith('e'))n--;
  return Math.max(1,n);
}
function checkReadability(){
  var text=document.getElementById('text').value;
  var words=text.trim()?text.trim().split(/\s+/):[];
  var sentences=text.trim()?text.split(/[.!?]+/).filter(function(s){return s.trim();}).length:0;
  if(!words.length||!sentences){alert('Paste some text first.');return;}
  var syl=words.reduce(function(s,w){return s+syllables(w);},0);
  var asl=words.length/sentences, asw=syl/words.length;
  var grade=0.39*asl+11.8*asw-15.59;
  var label=grade<=5?'Very easy — anyone can read it.':grade<=8?'Easy — plain language.':grade<=10?'Fairly easy.':grade<=12?'A bit hard — high school level.':'Hard — university level.';
  document.getElementById('out').innerHTML='<h3>Grade level: '+grade.toFixed(1)+'</h3><p>'+label+'</p><p class="muted">'+words.length+' words, '+sentences+' sentences, about '+asw.toFixed(2)+' syllables per word.</p>';
  document.getElementById('out').style.display='block';
}
