
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CRAFTS={paper:'Paper planes, then a flying contest.', cardboard:'A cardboard castle with a drawbridge.', paint:'Handprint animals on a big sheet.', yarn:'Finger knitting a long snake.', recycling:'A robot from boxes and bottle tops.'};
function craftFor(material){return CRAFTS[material];}
function showCraft(){
  var material=document.getElementById('material').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CRAFT IDEA — '+material+'</h3><p>'+craftFor(material)+'</p>';
  document.getElementById('out').style.display='block';
}
