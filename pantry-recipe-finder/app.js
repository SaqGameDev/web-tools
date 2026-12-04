
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var RECIPES=[{name:'Chicken biryani', needs:['rice','chicken','onions']}, {name:'Egg fried rice', needs:['rice','eggs']}, {name:'Daal', needs:['lentils','onions']}, {name:'Chicken curry', needs:['chicken','onions','tomatoes']}, {name:'Pasta with tomato sauce', needs:['pasta','tomatoes']}];
function matchRecipes(pantry){return RECIPES.filter(function(r){return r.needs.every(function(n){return pantry.indexOf(n)>=0;});});}
function findRecipes(){
  var pantry=document.getElementById('pantry').value.split('\n').map(function(s){return s.trim().toLowerCase();}).filter(Boolean);
  if(!pantry.length){alert('Enter what is in the pantry.');return;}
  var found=matchRecipes(pantry);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PANTRY RECIPES</h3>'
    +(found.length?found.map(function(r){return '<p><b>'+r.name+'</b> — needs '+r.needs.join(', ')+'</p>';}).join(''):'<p>No full recipe from these items — add more to the pantry list.</p>');
  document.getElementById('out').style.display='block';
}
