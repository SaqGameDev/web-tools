
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CUP_GRAMS={flour:120, sugar:200, butter:227};
function cupsToGrams(cups, ingredient){return Math.round(cups*CUP_GRAMS[ingredient]);}
function convertBaking(){
  var ingredient=document.getElementById('ingredient').value;
  var cups=parseFloat(document.getElementById('cups').value);
  if(isNaN(cups)){alert('Enter cups.');return;}
  var grams=cupsToGrams(cups, ingredient);
  document.getElementById('out').innerHTML='<h3>BAKING — '+cups+' cup(s) of '+ingredient+'</h3><p>= <b>'+grams+' g</b>.</p><p>That is about '+Math.round(grams/28.35)+' oz.</p>';
  document.getElementById('out').style.display='block';
}
