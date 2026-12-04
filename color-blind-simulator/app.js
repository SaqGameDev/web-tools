
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var MATRICES={
 protanopia:[[0.567,0.433,0],[0.558,0.442,0],[0,0.242,0.758]],
 deuteranopia:[[0.625,0.375,0],[0.7,0.3,0],[0,0.3,0.7]],
 tritanopia:[[0.95,0.05,0],[0,0.433,0.567],[0,0.475,0.525]]};
function simulateColor(hex, type){
  var n=parseInt(hex.slice(1),16); var r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  var m=MATRICES[type];
  var ch=[m[0][0]*r+m[0][1]*g+m[0][2]*b, m[1][0]*r+m[1][1]*g+m[1][2]*b, m[2][0]*r+m[2][1]*g+m[2][2]*b];
  return '#'+ch.map(function(v){return Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0');}).join('').toUpperCase();
}
function simulate(){
  var hex=document.getElementById('color').value.toUpperCase();
  var type=document.getElementById('type').value;
  var sim=simulateColor(hex, type);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+type.toUpperCase()+'</h3>'
    +'<p><span style="display:inline-block;width:24px;height:24px;background:'+hex+';border-radius:4px"></span> Original '+hex+'</p>'
    +'<p><span style="display:inline-block;width:24px;height:24px;background:'+sim+';border-radius:4px"></span> Seen as '+sim+'</p>';
  document.getElementById('out').style.display='block';
}
