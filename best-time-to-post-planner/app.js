
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BEST_TIMES={Instagram:'7pm to 9pm', Facebook:'1pm to 3pm', YouTube:'5pm to 7pm', TikTok:'6pm to 10pm'};
function bestTimes(platform){return BEST_TIMES[platform]||'7pm to 9pm';}
function showBestTime(){
  var platform=document.getElementById('platform').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BEST TIME TO POST — '+platform+'</h3><p>Post between <b>'+bestTimes(platform)+'</b>.</p>';
  document.getElementById('out').style.display='block';
}
