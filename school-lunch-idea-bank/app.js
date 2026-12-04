
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var LUNCH_IDEAS={Monday:'Chicken wrap and apple slices.', Tuesday:'Pasta salad with cheese cubes.', Wednesday:'Egg sandwich and grapes.', Thursday:'Rice and beans with orange.', Friday:'Tuna sandwich and banana.'};
function lunchIdea(day){return LUNCH_IDEAS[day];}
function showLunchIdea(){
  var day=document.getElementById('day').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LUNCH IDEA — '+day+'</h3><p>'+lunchIdea(day)+'</p>';
  document.getElementById('out').style.display='block';
}
