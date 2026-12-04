
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pickRandom(names){
  return names[Math.floor(Math.random()*names.length)];
}
function pickWinner(){
  var names=document.getElementById('names').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s.length>0;});
  if(names.length===0){alert('Enter entries separated by commas.');return;}
  document.getElementById('out').innerHTML='<h3>RAFFLE WINNER</h3><p style="font-size:24px">The winner is <b>'+pickRandom(names)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
