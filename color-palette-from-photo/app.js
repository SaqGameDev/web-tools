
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


function quantizeColors(pixels, count){
  var map={};
  pixels.forEach(function(p){var k=p[0]+','+p[1]+','+p[2]; map[k]=(map[k]||0)+1;});
  var sorted=Object.keys(map).sort(function(a,b){return map[b]-map[a];}).slice(0, count);
  return sorted.map(function(k){var p=k.split(',').map(Number);
    return '#'+p.map(function(v){return v.toString(16).padStart(2,'0');}).join('').toUpperCase();});
}
function paletteFromPhoto(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var count=parseInt(document.getElementById('count').value,10)||5;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas');
    var s=32; canvas.width=s; canvas.height=s;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,s,s);
    var data=ctx.getImageData(0,0,s,s).data;
    var pixels=[];
    for(var i=0;i<data.length;i+=4){pixels.push([data[i],data[i+1],data[i+2]]);}
    var cols=quantizeColors(pixels, count);
    document.getElementById('out').innerHTML='<h3>PALETTE FROM PHOTO</h3>'
      +cols.map(function(c){return '<p><span style="display:inline-block;width:24px;height:24px;background:'+c+';border-radius:4px;vertical-align:middle"></span> '+c+'</p>';}).join('');
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
