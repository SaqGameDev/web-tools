
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcWait(){
  var people=+document.getElementById('people').value||0, mins=+document.getElementById('mins').value||0;
  var counters=+document.getElementById('counters').value||1;
  if(!mins||counters<=0){alert('Enter service time and counters.');return;}
  var wait=Math.ceil(people/counters)*mins;
  document.getElementById('out').innerHTML='<p style="font-size:24px">Estimated wait: <b>'+wait+' minutes</b></p><p>('+people+' people, '+counters+' counter(s), about '+mins+' min each).</p>';
  document.getElementById('out').style.display='block';
}
