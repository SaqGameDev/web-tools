
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function dressingRatio(oil, acid){var g=Math.round(oil/acid*10)/10; return g+':1';}
function calcDressing(){
  var oil=parseFloat(document.getElementById('oil').value);
  var acid=parseFloat(document.getElementById('acid').value);
  if(isNaN(oil)||isNaN(acid)||acid<=0){alert('Enter oil and acid amounts.');return;}
  var ratio=dressingRatio(oil, acid);
  document.getElementById('out').innerHTML='<h3>SALAD DRESSING</h3><p style="font-size:24px">'+oil+' ml oil to '+acid+' ml acid = <b>'+ratio+'</b>.</p><p>'+(Math.abs(oil/acid-3)<0.5?'That is close to the classic 3:1.':'The classic is 3:1 — adjust the oil or the acid.')+'</p>';
  document.getElementById('out').style.display='block';
}
