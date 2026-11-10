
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


var ALLERGY={peanuts:{Spanish:'Tengo alergia a los cacahuetes. No puedo comer cacahuetes ni frutos secos.', French:'Je suis allergique aux cacahuètes. Je ne peux pas manger de cacahuètes ni de noix.', Turkish:'Fıstık alerjim var. Fıstık ve kuruyemiş yiyemem.', Arabic:'لدي حساسية من الفول السوداني. لا أستطيع أكل الفول السوداني أو المكسرات.'}, gluten:{Spanish:'Tengo alergia al gluten. No puedo comer trigo, cebada ni centeno.', French:'Je suis allergique au gluten. Je ne peux pas manger de blé, d’orge ni de seigle.', Turkish:'Gluten alerjim var. Buğday, arpa ve çavdar yiyemem.', Arabic:'لدي حساسية من الغلوتين. لا أستطيع أكل القمح أو الشعير أو الجاودار.'}, dairy:{Spanish:'Tengo alergia a los lácteos. No puedo comer leche, queso ni mantequilla.', French:'Je suis allergique aux produits laitiers. Je ne peux pas manger de lait, de fromage ni de beurre.', Turkish:'Süt ürünleri alerjim var. Süt, peynir ve tereyağı yiyemem.', Arabic:'لدي حساسية من منتجات الألبان. لا أستطيع أكل الحليب أو الجبن أو الزبدة.'}, shellfish:{Spanish:'Tengo alergia al marisco. No puedo comer gambas, cangrejo ni mejillones.', French:'Je suis allergique aux fruits de mer. Je ne peux pas manger de crevettes, de crabe ni de moules.', Turkish:'Deniz ürünleri alerjim var. Karides, yengeç ve midye yiyemem.', Arabic:'لدي حساسية من المأكولات البحرية. لا أستطيع أكل الجمبري أو السلطعون أو بلح البحر.'}};
function allergyCard(allergy, lang){return ALLERGY[allergy][lang];}
function showAllergyCard(){
  var allergy=document.getElementById('allergy').value;
  var lang=document.getElementById('lang').value;
  document.getElementById('out').innerHTML='<h3>ALLERGY CARD — '+allergy+' in '+lang+'</h3><p>'+allergyCard(allergy, lang)+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
