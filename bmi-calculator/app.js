
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcBMI(){
  var kg=+document.getElementById('kg').value||0, cm=+document.getElementById('cm').value||0;
  if(kg<=0||cm<=0){alert('Enter weight and height.');return;}
  var m=cm/100, bmi=kg/(m*m);
  var cat=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Your BMI: '+bmi.toFixed(1)+' — '+cat+'</p><span class="muted">Under 18.5 underweight • 18.5–24.9 healthy • 25–29.9 overweight • 30+ obese</span>';
  document.getElementById('out').style.display='block';
}
