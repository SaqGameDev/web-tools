
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function birthdayServings(kids, adults){return kids+adults;}
function calcBirthdayMenu(){
  var kids=parseInt(document.getElementById('kids').value,10);
  var adults=parseInt(document.getElementById('adults').value,10);
  if(isNaN(kids)||isNaN(adults)){alert('Enter kids and adults.');return;}
  var servings=birthdayServings(kids, adults);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BIRTHDAY PARTY — '+kids+' kids, '+adults+' adults</h3><p>Plan for <b>'+servings+' servings</b>.</p><p>About '+(Math.round(servings*0.15*100)/100)+' kg of main food (150 g per serving).</p>';
  document.getElementById('out').style.display='block';
}
