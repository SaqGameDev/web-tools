
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PADS={kick:{freq:150,type:'sine'}, snare:{freq:180,type:'triangle'}, hihat:{freq:8000,type:'square'}, clap:{freq:1000,type:'sawtooth'}};
function padSound(name){return PADS[name];}
function playPad(name){
  var p=padSound(name);
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var osc=ctx.createOscillator(); var gain=ctx.createGain();
  osc.type=p.type; osc.frequency.value=p.freq;
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+0.15);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime+0.16);
  document.getElementById('out').innerHTML='<h3>DRUM PAD</h3><p style="font-size:24px">Played '+name.toUpperCase()+' ('+p.freq+' Hz, '+p.type+').</p>';
  document.getElementById('out').style.display='block';
}
document.addEventListener('keydown', function(e){
  var map={'1':'kick','2':'snare','3':'hihat','4':'clap'};
  if(map[e.key])playPad(map[e.key]);
});
