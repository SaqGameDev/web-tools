
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ALLERGY_PLAN={Peanuts:['Give the antihistamine for mild symptoms.', 'Use the EpiPen for breathing trouble or swelling.', 'Call emergency services and say peanut allergy.'], Milk:['Stop the food at once.', 'Give the antihistamine for mild symptoms.', 'Call emergency services if breathing is affected.'], Eggs:['Stop the food at once.', 'Give the antihistamine for mild symptoms.', 'Call emergency services if breathing is affected.'], 'Bee stings':['Remove the sting if visible.', 'Give the antihistamine for mild symptoms.', 'Use the EpiPen for breathing trouble or swelling, then call emergency services.']};
function allergySteps(allergen){return ALLERGY_PLAN[allergen];}
function showAllergyPlan(){
  var allergen=document.getElementById('allergen').value;
  var child=document.getElementById('child').value.trim();
  var steps=allergySteps(allergen);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ALLERGY ACTION PLAN — '+allergen+(child?' ('+child+')':'')+'</h3>'
    +steps.map(function(s,i){return '<p>'+(i+1)+'. '+s+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
