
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


function QB(){try{return JSON.parse(localStorage.getItem('wt_qbank')||'[]');}catch(e){return [];}}
function pickQuestion(bank, topic){var list=bank.filter(function(q){return q.topic===topic;}); return list.length?list[0].q:null;}
function addQuestion(){var q=document.getElementById('q').value.trim();
  if(!q){alert('Enter a question.');return;}
  var a=QB(); a.push({q:q, topic:document.getElementById('topic').value});
  localStorage.setItem('wt_qbank', JSON.stringify(a));
  document.getElementById('q').value=''; renderBank();}
function pickQuestionUI(){var a=QB();
  var topic=document.getElementById('pickTopic').value;
  var q=pickQuestion(a, topic);
  document.getElementById('out').innerHTML='<h3>QUESTION — '+topic+'</h3><p>'+(q||'No questions in this topic yet — add one above.')+'</p>';
  document.getElementById('out').style.display='block';}
function clearQuestions(){if(confirm('Clear the whole bank?')){localStorage.removeItem('wt_qbank'); renderBank();}}
function renderBank(){var a=QB();
  document.getElementById('out').innerHTML='<h3>QUESTION BANK — '+a.length+' question(s)</h3>'
    +a.map(function(q){return '<p>['+q.topic+'] '+q.q+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBank();
