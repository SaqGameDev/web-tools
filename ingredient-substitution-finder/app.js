
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SUBS={butter:'Margarine, or oil (use a little less).', eggs:'Mashed banana (1 banana per egg) in baking, or flaxseed mixed with water.', milk:'Water with a little butter, or any plant milk.', sugar:'Honey (use less, it is sweeter) or maple syrup.', flour:'Oat flour, or ground rice flour for gluten-free.', cream:'Milk with butter, or thick yoghurt.'};
function subFor(ingredient){return SUBS[ingredient];}
function findSub(){
  var ingredient=document.getElementById('ingredient').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SUBSTITUTE — '+ingredient+'</h3><p>'+subFor(ingredient)+'</p>';
  document.getElementById('out').style.display='block';
}
