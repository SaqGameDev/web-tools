
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function metaScore(d){
  var score=0;
  if(d.length>=120&&d.length<=160) score+=50;
  if(/\b(try|buy|get|learn|join|start|shop)\b/i.test(d)) score+=25;
  if(d.indexOf('!!!')===-1) score+=25;
  return score;
}
function checkMeta(){
  var d=document.getElementById('description').value.trim();
  if(!d){alert('Fill in the description.');return;}
  document.getElementById('out').innerHTML='<h3>META DESCRIPTION SCORE</h3><p>'+d.length+' characters.</p><p style="font-size:26px">Score: <b>'+metaScore(d)+'</b> / 100.</p>';
  document.getElementById('out').style.display='block';
}
