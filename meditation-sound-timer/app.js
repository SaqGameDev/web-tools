
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var MD={timer:null, ctx:null, src:null};
function medTimerMs(minutes){return Math.round(minutes*60000);}
function startMeditation(){
  stopMeditation();
  var mins=parseFloat(document.getElementById('mins').value)||20;
  var sound=document.getElementById('sound').value;
  if(sound!=='silence'){
    var ctx=new (window.AudioContext||window.webkitAudioContext)();
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=sound==='rain'?800:1200;
    var g=ctx.createGain(); g.gain.value=0.1;
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
    MD.src=src; MD.ctx=ctx;
  }
  MD.timer=setTimeout(function(){stopMeditation();}, medTimerMs(mins));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDITATION</h3><p>'+sound+' for '+mins+' minutes — ends on its own.</p>';
  document.getElementById('out').style.display='block';
}
function stopMeditation(){if(MD.timer){clearTimeout(MD.timer); MD.timer=null;} if(MD.src){try{MD.src.stop();}catch(e){} MD.src=null;}}
