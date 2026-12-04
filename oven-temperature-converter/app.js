
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cToF(c){return Math.round(c*9/5+32);}
function gasMark(c){if(c<140)return '1/4'; if(c<150)return '1'; if(c<160)return '2'; if(c<170)return '3'; if(c<180)return '4'; if(c<190)return '4'; if(c<200)return '5'; if(c<210)return '6'; if(c<220)return '6'; if(c<230)return '7'; if(c<240)return '8'; return '9';}
function convertOven(){
  var c=parseFloat(document.getElementById('celsius').value);
  if(isNaN(c)){alert('Enter a temperature in Celsius.');return;}
  document.getElementById('out').innerHTML='<h3>OVEN — '+c+'°C</h3><p style="font-size:24px">'+cToF(c)+'°F.</p><p>Gas mark '+gasMark(c)+'.</p><p>Fan oven: about '+(c-20)+'°C.</p>';
  document.getElementById('out').style.display='block';
}
