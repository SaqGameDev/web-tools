
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var MET={timer:null, ctx:null, beats:0};
function beatInterval(bpm){return Math.round(60000/bpm);}
function beatsIn(seconds, bpm){return Math.floor(seconds*bpm/60);}
function startMetronome(){
  var bpm=parseInt(document.getElementById('bpm').value,10)||120;
  if(bpm<30)bpm=30; if(bpm>240)bpm=240;
  stopMetronome();
  MET.ctx=new (window.AudioContext||window.webkitAudioContext)();
  MET.beats=0;
  var head='<h3 style="font-size:24px">METRONOME — '+bpm+' BPM</h3>';
  MET.timer=setInterval(function(){
    var osc=MET.ctx.createOscillator(); var gain=MET.ctx.createGain();
    osc.frequency.value=MET.beats%4===0?880:660;
    gain.gain.setValueAtTime(0.2, MET.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, MET.ctx.currentTime+0.08);
    osc.connect(gain); gain.connect(MET.ctx.destination);
    osc.start(); osc.stop(MET.ctx.currentTime+0.09);
    MET.beats++;
    document.getElementById('out').innerHTML=head+'<p>Beat '+MET.beats+' ('+beatInterval(bpm)+' ms per beat).</p>';
  }, beatInterval(bpm));
  document.getElementById('out').innerHTML=head+'<p>Playing…</p>';
  document.getElementById('out').style.display='block';
}
function stopMetronome(){if(MET.timer){clearInterval(MET.timer); MET.timer=null;}}
