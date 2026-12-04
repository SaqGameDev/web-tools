
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareScores(aName, aScore, bName, bScore){
  if(aScore>bScore){return aName+' wins ('+aScore+' vs '+bScore+').';}
  if(bScore>aScore){return bName+' wins ('+bScore+' vs '+aScore+').';}
  return 'A tie at '+aScore+'.';
}
function compareOptions(){
  var aName=document.getElementById('aName').value.trim();
  var aScore=parseFloat(document.getElementById('aScore').value);
  var bName=document.getElementById('bName').value.trim();
  var bScore=parseFloat(document.getElementById('bScore').value);
  if(!aName||!bName||isNaN(aScore)||isNaN(bScore)){alert('Fill in both options and scores.');return;}
  document.getElementById('out').innerHTML='<h3>COMPARISON</h3><table><tr><th>Option</th><th>Score</th></tr><tr><td>'+aName+'</td><td>'+aScore+'</td></tr><tr><td>'+bName+'</td><td>'+bScore+'</td></tr></table><p style="font-size:24px">'+compareScores(aName, aScore, bName, bScore)+'</p>';
  document.getElementById('out').style.display='block';
}
