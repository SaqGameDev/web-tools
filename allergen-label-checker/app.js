
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ALLERGENS=[{name:'gluten', words:['wheat','barley','rye','oats','gluten']}, {name:'dairy', words:['milk','cheese','butter','cream','whey','lactose']}, {name:'peanuts', words:['peanut']}, {name:'tree nuts', words:['almond','cashew','walnut','hazelnut']}, {name:'eggs', words:['egg']}, {name:'soy', words:['soy','soya']}, {name:'shellfish', words:['shrimp','prawn','crab','lobster','mussel']}];
function findAllergens(text){var lower=text.toLowerCase(); return ALLERGENS.filter(function(a){return a.words.some(function(w){return lower.indexOf(w)>=0;});}).map(function(a){return a.name;});}
function checkAllergens(){
  var text=document.getElementById('ingredients').value;
  if(!text.trim()){alert('Paste an ingredient list.');return;}
  var found=findAllergens(text);
  document.getElementById('out').innerHTML='<h3>ALLERGEN CHECK</h3><p style="font-size:24px">'+(found.length?'<b>Found:</b> '+found.join(', ')+'.':'No common allergens found in the list.')+'</p>';
  document.getElementById('out').style.display='block';
}
