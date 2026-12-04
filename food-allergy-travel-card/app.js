
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ALLERGY={peanuts:{Spanish:'Tengo alergia a los cacahuetes. No puedo comer cacahuetes ni frutos secos.', French:'Je suis allergique aux cacahuètes. Je ne peux pas manger de cacahuètes ni de noix.', Turkish:'Fıstık alerjim var. Fıstık ve kuruyemiş yiyemem.', Arabic:'لدي حساسية من الفول السوداني. لا أستطيع أكل الفول السوداني أو المكسرات.'}, gluten:{Spanish:'Tengo alergia al gluten. No puedo comer trigo, cebada ni centeno.', French:'Je suis allergique au gluten. Je ne peux pas manger de blé, d’orge ni de seigle.', Turkish:'Gluten alerjim var. Buğday, arpa ve çavdar yiyemem.', Arabic:'لدي حساسية من الغلوتين. لا أستطيع أكل القمح أو الشعير أو الجاودار.'}, dairy:{Spanish:'Tengo alergia a los lácteos. No puedo comer leche, queso ni mantequilla.', French:'Je suis allergique aux produits laitiers. Je ne peux pas manger de lait, de fromage ni de beurre.', Turkish:'Süt ürünleri alerjim var. Süt, peynir ve tereyağı yiyemem.', Arabic:'لدي حساسية من منتجات الألبان. لا أستطيع أكل الحليب أو الجبن أو الزبدة.'}, shellfish:{Spanish:'Tengo alergia al marisco. No puedo comer gambas, cangrejo ni mejillones.', French:'Je suis allergique aux fruits de mer. Je ne peux pas manger de crevettes, de crabe ni de moules.', Turkish:'Deniz ürünleri alerjim var. Karides, yengeç ve midye yiyemem.', Arabic:'لدي حساسية من المأكولات البحرية. لا أستطيع أكل الجمبري أو السلطعون أو بلح البحر.'}};
function allergyCard(allergy, lang){return ALLERGY[allergy][lang];}
function showAllergyCard(){
  var allergy=document.getElementById('allergy').value;
  var lang=document.getElementById('lang').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ALLERGY CARD — '+allergy+' in '+lang+'</h3><p>'+allergyCard(allergy, lang)+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
