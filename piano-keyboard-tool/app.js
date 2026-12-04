
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var NOTES={C4:60, D4:62, E4:64, F4:65, G4:67, A4:69, B4:71, C5:72};
function noteFreq(name){var midi=NOTES[name]; return Math.round(440*Math.pow(2,(midi-69)/12)*100)/100;}
function playNote(){
  var name=document.getElementById('note').value;
  var freq=noteFreq(name);
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var osc=ctx.createOscillator(); var gain=ctx.createGain();
  osc.type='triangle'; osc.frequency.value=freq;
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+1.5);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime+1.5);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PIANO — '+name+'</h3><p>Playing '+freq.toFixed(2)+' Hz.</p>';
  document.getElementById('out').style.display='block';
}
