
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var BT={src:null, ctx:null, timer:null};
function timerMs(minutes){return Math.round(minutes*60000);}
function startBabyTimer(){
  stopBabyTimer();
  var mins=parseFloat(document.getElementById('mins').value)||30;
  var sound=document.getElementById('sound').value;
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  if(sound==='lullaby'){
    var osc=ctx.createOscillator(); var gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=440;
    gain.gain.value=0.1;
    osc.connect(gain); gain.connect(ctx.destination); osc.start();
    BT.src=osc;
  } else {
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=sound==='rain'?800:1200;
    var g=ctx.createGain(); g.gain.value=0.15;
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
    BT.src=src;
  }
  BT.ctx=ctx;
  BT.timer=setTimeout(function(){stopBabyTimer();}, timerMs(mins));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BABY SOUNDS</h3><p>Playing '+sound+' — stops after '+mins+' minutes.</p>';
  document.getElementById('out').style.display='block';
}
function stopBabyTimer(){if(BT.timer){clearTimeout(BT.timer); BT.timer=null;} if(BT.src){try{BT.src.stop();}catch(e){} BT.src=null;}}
