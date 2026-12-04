
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function hexToRgb(hex){var n=parseInt(hex.slice(1),16); return {r:(n>>16)&255, g:(n>>8)&255, b:n&255};}
function rgbToHsl(r, g, b){r/=255; g/=255; b/=255;
  var max=Math.max(r,g,b), min=Math.min(r,g,b), l=(max+min)/2, h=0, s=0;
  if(max!==min){var d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
    if(max===r)h=(g-b)/d+(g<b?6:0); else if(max===g)h=(b-r)/d+2; else h=(r-g)/d+4; h*=60;}
  return {h:Math.round(h), s:Math.round(s*100), l:Math.round(l*100)};
}
function pickColor(){
  var hex=document.getElementById('color').value.toUpperCase();
  var rgb=hexToRgb(hex), hsl=rgbToHsl(rgb.r, rgb.g, rgb.b);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+hex+'</h3>'
    +'<p><b>RGB:</b> rgb('+rgb.r+', '+rgb.g+', '+rgb.b+')</p>'
    +'<p><b>HSL:</b> hsl('+hsl.h+', '+hsl.s+'%, '+hsl.l+'%)</p>'
    +'<p style="background:'+hex+';height:40px;border-radius:8px"></p>';
  document.getElementById('out').style.display='block';
}
