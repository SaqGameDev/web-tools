
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function layoverPlan(hours){if(hours<2)return 'Stay airside — eat, rest, and head to the gate early.'; if(hours<5)return 'Use the lounge or explore the terminal shops and food.'; return 'Leave the airport for a short city trip — be back 2 hours before departure.';}
function planLayover(){
  var airport=document.getElementById('airport').value.trim()||'Airport';
  var hours=parseFloat(document.getElementById('hours').value);
  if(isNaN(hours)){alert('Enter the layover hours.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LAYOVER — '+airport+', '+hours+' hour(s)</h3><p>'+layoverPlan(hours)+'</p>';
  document.getElementById('out').style.display='block';
}
