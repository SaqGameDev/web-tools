
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function bbqFor(guests){return {burgers:guests, sausages:guests*2, buns:guests*2};}
function calcBbq(){
  var guests=parseInt(document.getElementById('guests').value,10);
  if(isNaN(guests)||guests<=0){alert('Enter guests.');return;}
  var b=bbqFor(guests);
  document.getElementById('out').innerHTML='<h3>BBQ — '+guests+' guest(s)</h3><p>Burgers: <b>'+b.burgers+'</b>.</p><p>Sausages: <b>'+b.sausages+'</b>.</p><p>Buns: <b>'+b.buns+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
