
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GF={'wheat flour':'Rice flour blend, 1:1, plus 1 tsp xanthan gum per cup.', 'bread flour':'Gluten-free bread flour blend, 1:1, plus 1 tsp xanthan gum per cup.', 'self-raising flour':'Gluten-free self-raising flour, 1:1.', 'plain flour':'Rice flour blend, 1:1, plus 1 tsp xanthan gum per cup.'};
function gfSub(flour){return GF[flour];}
function showGfSub(){
  var flour=document.getElementById('flour').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GLUTEN FREE — '+flour+'</h3><p>Use <b>'+gfSub(flour)+'</b></p>';
  document.getElementById('out').style.display='block';
}
