
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function voiceoverTotal(rate, amount){return Math.round(rate*amount*100)/100;}
function calcRate(){
  var rate=parseFloat(document.getElementById('rate').value);
  var amount=parseFloat(document.getElementById('amount').value);
  if(isNaN(rate)||isNaN(amount)){alert('Enter a rate and an amount.');return;}
  var mode=document.getElementById('mode').value;
  var total=voiceoverTotal(rate, amount);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VOICEOVER RATE</h3><p>'+(mode==='word'?amount+' words at $'+m(rate,2)+' per word':amount+' finished minutes at $'+m(rate,2)+' per minute')+' = <b>$'+m(total,2)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
