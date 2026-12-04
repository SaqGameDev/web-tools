
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function fitsThrough(furnitureWidth, doorWidth){return furnitureWidth<=doorWidth;}
function checkFit(){
  var fw=parseFloat(document.getElementById('fwidth').value);
  var fh=parseFloat(document.getElementById('fheight').value);
  var dw=parseFloat(document.getElementById('dwidth').value);
  var rw=parseFloat(document.getElementById('rwidth').value);
  if(isNaN(fw)||isNaN(fh)||isNaN(dw)||isNaN(rw)){alert('Enter all four measurements.');return;}
  var door=fitsThrough(fw, dw);
  var room=fw<=rw;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FURNITURE FIT</h3><p>Furniture '+fw+' cm wide, '+fh+' cm tall.</p><p>Door ('+dw+' cm): '+(door?'<b>fits</b>.':'<b>does NOT fit</b> — measure the diagonal or remove the door.')+'</p><p>Room ('+rw+' cm): '+(room?'<b>fits</b>.':'<b>does NOT fit</b>.')+'</p>';
  document.getElementById('out').style.display='block';
}
