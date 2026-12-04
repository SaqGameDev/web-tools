
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function splitTeams(names){
  var shuffled=names.slice();
  for(var i=shuffled.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=t;}
  var teamA=[]; var teamB=[];
  shuffled.forEach(function(n, idx){if(idx%2===0){teamA.push(n);}else{teamB.push(n);}});
  return {teamA: teamA, teamB: teamB};
}
function pickTeams(){
  var names=document.getElementById('names').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s.length>0;});
  if(names.length<2){alert('Enter at least two players.');return;}
  var teams=splitTeams(names);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TEAMS</h3><p>Team A: <b>'+teams.teamA.join(', ')+'</b></p><p>Team B: <b>'+teams.teamB.join(', ')+'</b></p>';
  document.getElementById('out').style.display='block';
}
