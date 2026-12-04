
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function asciiOf(ch){return ch.charCodeAt(0);}
function charOf(code){return String.fromCharCode(code);}
function findAscii(){
  var q=document.getElementById('q').value.trim();
  if(!q){alert('Fill in a character or a number.');return;}
  var result='';
  if(/^[0-9]+$/.test(q)){result='Code '+m(parseInt(q,10),0,0)+' = character "'+charOf(parseInt(q,10))+'".';}
  else{result='Character "'+q[0]+'" = code '+m(asciiOf(q[0]),0,0)+'.';}
  document.getElementById('out').innerHTML='<h3>ASCII</h3><p style="font-size:24px">'+result+'</p>';
  document.getElementById('out').style.display='block';
}
