
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function turkeyTime(weightLb){return Math.round(weightLb*20);}
function calcTurkey(){
  var weight=parseFloat(document.getElementById('weight').value);
  var guests=parseInt(document.getElementById('guests').value,10);
  if(isNaN(weight)||isNaN(guests)){alert('Enter a turkey weight and guests.');return;}
  var mins=turkeyTime(weight);
  var hours=Math.floor(mins/60); var rem=mins%60;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">THANKSGIVING — '+weight+' lb turkey, '+guests+' guests</h3><p>Cook time: <b>'+mins+' minutes ('+hours+'h '+rem+'m)</b> at 325°F.</p><p>About '+(Math.round(weight/guests*10)/10)+' lb per guest — enough with sides.</p>';
  document.getElementById('out').style.display='block';
}
