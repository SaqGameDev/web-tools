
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


function GR(){try{return JSON.parse(localStorage.getItem('wt_grammar')||'[]');}catch(e){return [];}}
function grammarScore(attempt, correct){return attempt.trim().toLowerCase()===correct.trim().toLowerCase();}
function addGrammar(){var s=document.getElementById('sentence').value.trim();
  var c=document.getElementById('correct').value.trim();
  if(!s||!c){alert('Enter a sentence and its correction.');return;}
  var a=GR(); a.push({s:s, c:c});
  localStorage.setItem('wt_grammar', JSON.stringify(a));
  document.getElementById('sentence').value=''; document.getElementById('correct').value=''; renderGrammar();}
function checkGrammarUI(){var attempt=document.getElementById('attempt').value.trim();
  var a=GR();
  if(!attempt||!a.length){alert('Add a practice item and type your correction first.');return;}
  var correct=a[a.length-1].c;
  document.getElementById('out').innerHTML='<h3>GRAMMAR</h3><p>You wrote: '+attempt+'</p><p>'+(grammarScore(attempt, correct)?'Correct!':'Not yet — the correction is <b>'+correct+'</b>.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearGrammar(){if(confirm('Clear all items?')){localStorage.removeItem('wt_grammar'); renderGrammar();}}
function renderGrammar(){var a=GR();
  document.getElementById('out').innerHTML='<h3>GRAMMAR PRACTICE — '+a.length+' item(s)</h3>'
    +a.map(function(g){return '<p>'+g.s+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGrammar();
