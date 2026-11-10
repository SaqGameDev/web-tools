
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcProtein(){
  var kg=+document.getElementById('kg').value||0, rate=+document.getElementById('act').value||0;
  if(kg<=0){alert('Enter your bodyweight.');return;}
  var grams=kg*rate;
  document.getElementById('out').innerHTML='Aim for about <b>'+Math.round(grams)+'g of protein per day</b> ('+rate+'g per kg of bodyweight).<br><span class="muted">Spread it across meals — roughly '+Math.round(grams/3)+'g per meal over three meals.</span>';
  document.getElementById('out').style.display='block';
}
