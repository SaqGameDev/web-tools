
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gradientCss(c1, c2, angle){return 'linear-gradient('+angle+'deg, '+c1+', '+c2+')';}
function showGradient(){
  var c1=document.getElementById('c1').value;
  var c2=document.getElementById('c2').value;
  var angle=parseInt(document.getElementById('angle').value,10);
  if(isNaN(angle)){alert('Fill in the angle.');return;}
  var css=gradientCss(c1, c2, angle);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GRADIENT CSS</h3><p>'+css+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('preview').style.background=css;
}
