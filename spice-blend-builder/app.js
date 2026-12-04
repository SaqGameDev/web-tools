
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BLENDS={'garam masala':'2 parts cumin, 2 parts coriander, 1 part cardamom, 1 part cinnamon, 1 part black pepper.', 'curry powder':'2 parts turmeric, 2 parts cumin, 1 part coriander, 1 part chilli, 1 part ginger.', 'italian herbs':'2 parts oregano, 1 part basil, 1 part thyme, 1 part rosemary.', 'taco seasoning':'2 parts chilli powder, 1 part cumin, 1 part paprika, 1 part garlic powder, 1 part onion powder.'};
function blendRecipe(blend){return BLENDS[blend];}
function showBlend(){
  var blend=document.getElementById('blend').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SPICE BLEND — '+blend+'</h3><p>'+blendRecipe(blend)+'</p>';
  document.getElementById('out').style.display='block';
}
