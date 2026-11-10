
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function asciiOf(ch){return ch.charCodeAt(0);}
function charOf(code){return String.fromCharCode(code);}
function findAscii(){
  var q=document.getElementById('q').value.trim();
  if(!q){alert('Fill in a character or a number.');return;}
  var result='';
  if(/^[0-9]+$/.test(q)){result='Code '+q+' = character "'+charOf(parseInt(q,10))+'".';}
  else{result='Character "'+q[0]+'" = code '+asciiOf(q[0])+'.';}
  document.getElementById('out').innerHTML='<h3>ASCII</h3><p>'+result+'</p>';
  document.getElementById('out').style.display='block';
}
