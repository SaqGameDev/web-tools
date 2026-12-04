
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GUITAR={E2:82.41, A2:110.00, D3:146.83, G3:196.00, B3:246.94, E4:329.63};
function stringFreq(name){return GUITAR[name];}
function playString(){
  var name=document.getElementById('string').value;
  var freq=stringFreq(name);
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var osc=ctx.createOscillator(); var gain=ctx.createGain();
  osc.type='sine'; osc.frequency.value=freq;
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+2);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime+2);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TUNER — '+name+'</h3><p>Playing '+freq.toFixed(2)+' Hz for 2 seconds. Tune your string to match.</p>';
  document.getElementById('out').style.display='block';
}
