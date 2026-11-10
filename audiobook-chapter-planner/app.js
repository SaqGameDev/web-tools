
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


function AB(){try{return JSON.parse(localStorage.getItem('wt_audiobook')||'[]');}catch(e){return [];}}
function bookWords(chapters){return chapters.reduce(function(n,c){return n+c.words;},0);}
function bookMinutes(words){return Math.round(words/150*10)/10;}
function addChapter(){var chapter=document.getElementById('chapter').value.trim();
  var words=parseFloat(document.getElementById('words').value);
  if(!chapter||!words){alert('Enter a chapter and word count.');return;}
  var a=AB(); a.push({chapter:chapter, words:words});
  localStorage.setItem('wt_audiobook', JSON.stringify(a));
  document.getElementById('chapter').value=''; document.getElementById('words').value=''; renderBook();}
function clearBook(){if(confirm('Clear the whole book?')){localStorage.removeItem('wt_audiobook'); renderBook();}}
function renderBook(){var a=AB();
  var book=document.getElementById('book').value.trim()||'Book';
  var words=bookWords(a);
  document.getElementById('out').innerHTML='<h3>AUDIOBOOK — '+book+' ('+words+' words, about '+bookMinutes(words)+' min)</h3>'
    +a.map(function(c,i){return '<p>'+(i+1)+'. '+c.chapter+' — '+c.words+' words ('+bookMinutes(c.words)+' min)</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderBook();
