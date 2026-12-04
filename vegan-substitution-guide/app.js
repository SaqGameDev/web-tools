
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var VEGAN={eggs:'Flaxseed mixed with water (1 tbsp flax + 3 tbsp water per egg) in baking, or tofu scramble for breakfast.', milk:'Oat milk, soy milk or almond milk, 1:1.', butter:'Coconut oil or vegan butter, 1:1.', cheese:'Nutritional yeast for flavour, or a shop-bought vegan cheese.', mince:'Lentils or textured soy protein, cooked the same way.', honey:'Maple syrup or agave, 1:1.'};
function veganSub(ingredient){return VEGAN[ingredient];}
function showVeganSub(){
  var ingredient=document.getElementById('ingredient').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VEGAN — '+ingredient+'</h3><p>Use <b>'+veganSub(ingredient)+'</b></p>';
  document.getElementById('out').style.display='block';
}
