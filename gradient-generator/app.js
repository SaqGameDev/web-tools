
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function gradientCSS(c1, c2, angle){return 'linear-gradient('+angle+'deg, '+c1+', '+c2+')';}
function genGradient(){
  var c1=document.getElementById('c1').value.toUpperCase();
  var c2=document.getElementById('c2').value.toUpperCase();
  var angle=parseInt(document.getElementById('angle').value,10)||135;
  var css=gradientCSS(c1, c2, angle);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GRADIENT</h3>'
    +'<p style="height:80px;border-radius:8px;background:'+css+'"></p>'
    +'<p><code>'+css+'</code></p>';
  document.getElementById('out').style.display='block';
}
