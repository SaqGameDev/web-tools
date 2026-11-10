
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


function NW(key){try{return JSON.parse(localStorage.getItem(key)||'[]');}catch(e){return [];}}
function NWsave(key,v){localStorage.setItem(key, JSON.stringify(v));}
function addAsset(){var n=document.getElementById('aname').value.trim(), v=+document.getElementById('aval').value||0;
  if(!n||!v){alert('Enter a name and value.');return;}
  var a=NW('wt_nw_assets'); a.push({n:n,v:v}); NWsave('wt_nw_assets',a);
  document.getElementById('aname').value=''; document.getElementById('aval').value=''; showNW();}
function addLiab(){var n=document.getElementById('lname').value.trim(), v=+document.getElementById('lval').value||0;
  if(!n||!v){alert('Enter a name and value.');return;}
  var a=NW('wt_nw_liab'); a.push({n:n,v:v}); NWsave('wt_nw_liab',a);
  document.getElementById('lname').value=''; document.getElementById('lval').value=''; showNW();}
function NWtotal(key){return NW(key).reduce(function(s,x){return s+x.v;},0);}
function showNW(){
  var A=NWtotal('wt_nw_assets'), L=NWtotal('wt_nw_liab'), nw=A-L;
  var list=function(key){return NW(key).map(function(x){return '<p>'+x.n+' — $'+x.v.toLocaleString()+'</p>';}).join('')||'<p class="muted">None yet.</p>';};
  document.getElementById('out').innerHTML='<h3>Assets ($'+A.toLocaleString()+')</h3>'+list('wt_nw_assets')+'<h3>Liabilities ($'+L.toLocaleString()+')</h3>'+list('wt_nw_liab')+'<h3>Net worth: <b>$'+nw.toLocaleString()+'</b></h3>';
  document.getElementById('out').style.display='block';
  document.getElementById('snapBtn').style.display='inline-block'; renderSnaps();
}
function saveSnap(){var snaps=NW('wt_nw_snaps'); snaps.push({d:new Date().toLocaleDateString(), nw:NWtotal('wt_nw_assets')-NWtotal('wt_nw_liab')}); NWsave('wt_nw_snaps',snaps); renderSnaps();}
function renderSnaps(){var s=NW('wt_nw_snaps'); if(!s.length)return;
  document.getElementById('snaps').innerHTML='<h3>Snapshots</h3>'+s.map(function(x){return '<p>'+x.d+' — $'+x.nw.toLocaleString()+'</p>';}).join('');
  document.getElementById('snaps').style.display='block';}
