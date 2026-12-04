
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function sliderClip(pos){return 'inset(0 '+(100-pos)+'% 0 0)';}
document.getElementById('pos').addEventListener('input', function(e){document.getElementById('posLabel').textContent=e.target.value+'%';});
function buildSlider(){
  var b=document.getElementById('before').files&&document.getElementById('before').files[0];
  var a=document.getElementById('after').files&&document.getElementById('after').files[0];
  if(!b||!a){alert('Choose both photos first.');return;}
  var pos=parseInt(document.getElementById('pos').value,10);
  var bu=URL.createObjectURL(b), au=URL.createObjectURL(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">BEFORE / AFTER — '+pos+'%</h3>'
    +'<div style="position:relative;max-width:480px;aspect-ratio:4/3;overflow:hidden;border-radius:8px">'
    +'<img src="'+au+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'
    +'<img src="'+bu+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:'+sliderClip(pos)+'">'
    +'<div style="position:absolute;top:0;bottom:0;left:'+pos+'%;width:3px;background:#fff"></div></div>'
    +'<p>Before is on the left, after on the right.</p>';
  document.getElementById('out').style.display='block';
}
