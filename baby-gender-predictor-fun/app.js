
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genderGuess(age, month){
  return (age+month)%2===0 ? 'Boy' : 'Girl';
}
function showGenderGuess(){
  var age=parseInt(document.getElementById('age').value,10);
  var month=parseInt(document.getElementById('month').value,10);
  if(isNaN(age)||isNaN(month)||month<1||month>12){alert('Enter an age and a month from 1 to 12.');return;}
  document.getElementById('out').innerHTML='<h3>BABY GENDER GUESS</h3><p style="font-size:24px">The old wives tale says <b>'+genderGuess(age, month)+'</b> — for fun only.</p>';
  document.getElementById('out').style.display='block';
}
