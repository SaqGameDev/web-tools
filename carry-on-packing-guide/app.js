
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fitsCarryOn(length, width, depth){return length<=55&&width<=40&&depth<=20;}
function checkCarryOn(){
  var length=parseFloat(document.getElementById('length').value);
  var width=parseFloat(document.getElementById('width').value);
  var depth=parseFloat(document.getElementById('depth').value);
  if(isNaN(length)||isNaN(width)||isNaN(depth)){alert('Enter length, width and depth.');return;}
  var fits=fitsCarryOn(length, width, depth);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CARRY-ON — '+length+' × '+width+' × '+depth+' cm</h3><p>'+(fits?'<b>Fits</b> the usual 55 × 40 × 20 cm limit.':'<b>Does NOT fit</b> the usual 55 × 40 × 20 cm limit — check your airline or use a smaller bag.')+'</p><p>Liquids: 100 ml containers in one clear 1-litre bag.</p>';
  document.getElementById('out').style.display='block';
}
