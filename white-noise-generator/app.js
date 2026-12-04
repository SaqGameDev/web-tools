
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WN={src:null, ctx:null};
function noiseLength(seconds, rate){return Math.round(seconds*rate);}
function startWhiteNoise(){
  stopNoise();
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var len=noiseLength(2, ctx.sampleRate);
  var buf=ctx.createBuffer(1, len, ctx.sampleRate);
  var d=buf.getChannelData(0);
  for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
  var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
  var gain=ctx.createGain(); gain.gain.value=(parseFloat(document.getElementById('vol').value)||40)/100*0.5;
  src.connect(gain); gain.connect(ctx.destination); src.start();
  WN.src=src; WN.ctx=ctx;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WHITE NOISE</h3><p>Playing — a 2-second noise loop, repeated.</p>';
  document.getElementById('out').style.display='block';
}
function stopNoise(){if(WN.src){try{WN.src.stop();}catch(e){} WN.src=null;}}
