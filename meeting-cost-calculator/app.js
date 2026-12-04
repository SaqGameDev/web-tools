
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(x,a,b){return x.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function calcMeetingCost(){
  var people=+document.getElementById('people').value||0, rate=+document.getElementById('rate').value||0;
  var mins=+document.getElementById('mins').value||0;
  if(!people||!rate||!mins){alert('Enter attendees, rate and duration.');return;}
  var cost=people*rate*mins/60;
  document.getElementById('out').innerHTML='<p style="font-size:24px">This meeting costs <b>$'+m(cost,2,2)+'</b></p><p>('+people+' people × $'+m(rate,2,2)+'/hour × '+mins+' minutes).<br><span class="muted">A 30-minute version would cost $'+m(cost/2,2,2)+'.</span></p>';
  document.getElementById('out').style.display='block';
}
