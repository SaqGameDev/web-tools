
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function rollDice(count){
  var total=0;
  for(var i=0;i<count;i++){total+=Math.floor(Math.random()*6)+1;}
  return total;
}
function rollDiceUI(){
  var count=parseInt(document.getElementById('count').value,10);
  document.getElementById('out').innerHTML='<h3>DICE ROLL</h3><p style="font-size:24px">You rolled <b>'+rollDice(count)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
