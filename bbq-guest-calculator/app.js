
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function bbqFor(guests){return {burgers:guests, sausages:guests*2, buns:guests*2};}
function calcBbq(){
  var guests=parseInt(document.getElementById('guests').value,10);
  if(isNaN(guests)||guests<=0){alert('Enter guests.');return;}
  var b=bbqFor(guests);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BBQ — '+m(guests,0,0)+' guest(s)</h3><p>Burgers: <b>'+m(b.burgers,0,0)+'</b>.</p><p>Sausages: <b>'+m(b.sausages,0,0)+'</b>.</p><p>Buns: <b>'+m(b.buns,0,0)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
