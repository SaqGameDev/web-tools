
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function passwordScore(pw){
  var score=0;
  if(pw.length>=8){score++;}
  if(pw.length>=12){score++;}
  if(/[A-Z]/.test(pw)){score++;}
  if(/[a-z]/.test(pw)){score++;}
  if(/[0-9]/.test(pw)){score++;}
  if(/[^A-Za-z0-9]/.test(pw)){score++;}
  return score;
}
function checkPassword(){
  var pw=document.getElementById('password').value;
  if(!pw){alert('Type a password to check.');return;}
  var score=passwordScore(pw);
  var verdict=score>=5 ? 'Strong.' : (score>=3 ? 'Medium — add length, capitals, numbers or symbols.' : 'Weak — make it longer and mix in capitals, numbers and symbols.');
  document.getElementById('out').innerHTML='<h3>PASSWORD STRENGTH</h3><p style="font-size:24px">Score <b>'+score+' of 6</b> — '+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
