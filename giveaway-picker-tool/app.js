
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pickWinner(entries, index){return entries[index%entries.length];}
function pickWinnerUI(){
  var raw=document.getElementById('entries').value;
  var entries=raw.split(',').map(function(s){return s.trim();}).filter(function(s){return s;});
  if(entries.length<2){alert('Add at least two entries.');return;}
  var winner=pickWinner(entries, Math.floor(Math.random()*entries.length));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GIVEAWAY WINNER</h3><p>The winner is <b>'+winner+'</b> — picked from '+entries.length+' entries.</p>';
  document.getElementById('out').style.display='block';
}
