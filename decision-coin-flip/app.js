
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function flipCoin(){
  return Math.random()<0.5 ? 'Heads' : 'Tails';
}
function flipDecision(){
  var decision=document.getElementById('decision').value.trim();
  if(!decision){alert('Type the decision to make.');return;}
  document.getElementById('out').innerHTML='<h3>DECISION FLIP</h3><p style="font-size:24px">'+decision+' — the coin says <b>'+flipCoin()+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
