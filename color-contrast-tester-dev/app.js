
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function luminance(hex){
  var r=parseInt(hex.slice(1,3),16)/255, g=parseInt(hex.slice(3,5),16)/255, b=parseInt(hex.slice(5,7),16)/255;
  function f(c){return c<=0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4);}
  return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
}
function contrastRatio(fg, bg){
  var l1=luminance(fg), l2=luminance(bg);
  var hi=Math.max(l1,l2), lo=Math.min(l1,l2);
  return Math.round((hi+0.05)/(lo+0.05)*100)/100;
}
function showContrast(){
  var fg=document.getElementById('fg').value;
  var bg=document.getElementById('bg').value;
  var ratio=contrastRatio(fg, bg);
  var verdict=ratio>=4.5 ? 'Passes WCAG AA for normal text.' : (ratio>=3 ? 'Passes WCAG AA for large text only.' : 'Fails WCAG AA — darken the text or lighten the background.');
  document.getElementById('out').innerHTML='<h3>CONTRAST RATIO</h3><p style="font-size:24px"><b>'+ratio+':1</b> — '+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
