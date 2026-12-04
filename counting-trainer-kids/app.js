
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function countTo(n){var a=[]; for(var i=1;i<=n;i++)a.push(i); return a;}
function nextNumber(n){return n+1;}
function checkCounting(){
  var to=parseInt(document.getElementById('to').value,10);
  var answer=parseInt(document.getElementById('answer').value,10);
  if(isNaN(answer)){alert('Enter your answer.');return;}
  var ask=3;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COUNTING</h3><p>Counting to '+to+': '+countTo(Math.min(to,10)).join(', ')+(to>10?'…':'')+'</p><p>After '+ask+' comes <b>'+nextNumber(ask)+'</b>.</p><p>'+(answer===nextNumber(ask)?'Correct! Well done.':'Not yet — the answer is '+nextNumber(ask)+'.')+'</p>';
  document.getElementById('out').style.display='block';
}
