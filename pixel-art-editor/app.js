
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


var PIXEL={size:8, cells:{}};
function buildPixelGrid(){
  PIXEL.size=parseInt(document.getElementById('size').value,10);
  PIXEL.cells={};
  renderPixelGrid();
}
function paintCell(i){
  var color=document.getElementById('color').value;
  if(PIXEL.cells[i]===color)delete PIXEL.cells[i]; else PIXEL.cells[i]=color;
  renderPixelGrid();
}
function pixelCount(){return Object.keys(PIXEL.cells).length;}
function renderPixelGrid(){
  var n=PIXEL.size;
  var cells='';
  for(var i=0;i<n*n;i++){
    var c=PIXEL.cells[i]||'#ffffff';
    cells+='<div onclick="paintCell('+i+')" style="background:'+c+';border:1px solid #ddd;aspect-ratio:1;cursor:pointer"></div>';
  }
  document.getElementById('out').innerHTML='<h3>PIXEL ART — '+n+' x '+n+' ('+pixelCount()+' painted)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat('+n+',1fr);gap:1px;max-width:320px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
}
function exportPixelArt(){
  var n=PIXEL.size;
  var rows=[];
  for(var r=0;r<n;r++){var row='';
    for(var c=0;c<n;c++){row+=PIXEL.cells[r*n+c]?'#':'.';}
    rows.push(row);}
  document.getElementById('out').innerHTML='<h3>PIXEL ART — exported</h3><pre>'+rows.join('\n')+'</pre><p>'+pixelCount()+' painted cells.</p>';
  document.getElementById('out').style.display='block';
}
buildPixelGrid();
