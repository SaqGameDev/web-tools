
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function hexToHsl(hex){var n=parseInt(hex.slice(1),16); var r=((n>>16)&255)/255, g=((n>>8)&255)/255, b=(n&255)/255;
  var max=Math.max(r,g,b), min=Math.min(r,g,b), l=(max+min)/2, h=0, s=0;
  if(max!==min){var d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
    if(max===r)h=(g-b)/d+(g<b?6:0); else if(max===g)h=(b-r)/d+2; else h=(r-g)/d+4; h*=60;}
  return {h:Math.round(h), s:Math.round(s*100), l:Math.round(l*100)};
}
function hslToHex(h,s,l){s/=100; l/=100; var c=(1-Math.abs(2*l-1))*s; var x=c*(1-Math.abs(((h/60)%2)-1)); var m=l-c/2; var r,g,b;
  if(h<60){r=c;g=x;b=0;}else if(h<120){r=x;g=c;b=0;}else if(h<180){r=0;g=c;b=x;}else if(h<240){r=0;g=x;b=c;}else if(h<300){r=x;g=0;b=c;}else{r=c;g=0;b=x;}
  var f=function(v){return Math.round((v+m)*255).toString(16).padStart(2,'0');}; return ('#'+f(r)+f(g)+f(b)).toUpperCase();
}
function genPalette(){
  var base=document.getElementById('base').value.toUpperCase();
  var harmony=document.getElementById('harmony').value;
  var hsl=hexToHsl(base);
  var hues=harmony==='complementary'?[0,180]:harmony==='analogous'?[0,30,-30]:[0,120,240];
  var cols=hues.map(function(d){return hslToHex((hsl.h+d+360)%360, hsl.s, hsl.l);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PALETTE — '+harmony+'</h3>'
    +cols.map(function(c){return '<p><span style="display:inline-block;width:24px;height:24px;background:'+c+';border-radius:4px;vertical-align:middle"></span> '+c+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
