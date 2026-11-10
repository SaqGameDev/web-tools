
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


function ST(){try{return JSON.parse(localStorage.getItem('wt_subs')||'[]');}catch(e){return [];}}
function findOverlap(subs){for(var i=0;i<subs.length;i++){for(var j=i+1;j<subs.length;j++){if(subs[i].start<subs[j].end&&subs[j].start<subs[i].end)return [i+1, j+1];}} return null;}
function addSubtitle(){var text=document.getElementById('text').value.trim();
  var start=parseFloat(document.getElementById('start').value);
  var end=parseFloat(document.getElementById('end').value);
  if(!text||isNaN(start)||isNaN(end)||end<=start){alert('Enter text and a valid time range.');return;}
  var a=ST(); a.push({text:text, start:start, end:end});
  localStorage.setItem('wt_subs', JSON.stringify(a));
  document.getElementById('text').value=''; renderSubs();}
function clearSubtitles(){if(confirm('Clear all subtitles?')){localStorage.removeItem('wt_subs'); renderSubs();}}
function renderSubs(){var a=ST();
  var overlap=findOverlap(a);
  document.getElementById('out').innerHTML='<h3>SUBTITLES — '+a.length+' line(s)</h3>'
    +(overlap?'<p><b>Overlap:</b> lines '+overlap[0]+' and '+overlap[1]+' overlap — fix the timings.</p>':'<p>No overlaps.</p>')
    +a.map(function(s,i){return '<p>'+(i+1)+'. ['+s.start+'s–'+s.end+'s] '+s.text+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSubs();
