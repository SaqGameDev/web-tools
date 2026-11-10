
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


function QQ(){try{return JSON.parse(localStorage.getItem('wt_quiz')||'[]');}catch(e){return [];}}
function addQuestion(){var q=document.getElementById('q').value.trim();
  var opts=['a','b','c','d'].map(function(id){return document.getElementById(id).value.trim();});
  if(!q||opts.some(function(o){return !o;})){alert('Enter a question and all 4 options.');return;}
  var a=QQ(); a.push({q:q, opts:opts, correct:parseInt(document.getElementById('correct').value,10)});
  localStorage.setItem('wt_quiz', JSON.stringify(a));
  document.getElementById('q').value=''; ['a','b','c','d'].forEach(function(id){document.getElementById(id).value='';});
  renderQuizCount();}
function clearQuiz(){if(confirm('Clear the whole quiz?')){localStorage.removeItem('wt_quiz'); renderQuizCount();}}
function renderQuizCount(){var a=QQ();
  document.getElementById('out').innerHTML='<h3>'+a.length+' question(s) saved</h3>'+a.map(function(x,i){return '<p>'+(i+1)+'. '+x.q+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
function startQuiz(){var a=QQ(); if(!a.length){alert('Add at least one question first.');return;}
  var score=0; a.forEach(function(x){var ans=prompt(x.q+'\n'+x.opts.map(function(o,i){return 'ABCD'[i]+'. '+o;}).join('\n')); if(ans&&ans.trim().toUpperCase()[0]==='ABCD'[x.correct])score++;});
  document.getElementById('out').innerHTML='<h3>QUIZ RESULT</h3><p>You scored '+score+' out of '+a.length+'.</p>';
  document.getElementById('out').style.display='block';}
renderQuizCount();
