
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SM={srcs:[], ctx:null};
function sleepMixGain(rain, wind, ocean, fan){return Math.min(1, Math.round((rain+wind+ocean+fan)/100*100)/100);}
function startSleepMix(){
  stopSleepMix();
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var levels={rain:(parseFloat(document.getElementById('rain').value)||0)/100,
    wind:(parseFloat(document.getElementById('wind').value)||0)/100,
    ocean:(parseFloat(document.getElementById('ocean').value)||0)/100,
    fan:(parseFloat(document.getElementById('fan').value)||0)/100};
  var total=sleepMixGain(levels.rain*100, levels.wind*100, levels.ocean*100, levels.fan*100);
  Object.keys(levels).forEach(function(kind){
    if(levels[kind]<=0)return;
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var gain=ctx.createGain(); gain.gain.value=levels[kind]*0.4;
    var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=kind==='fan'?400:800;
    src.connect(f); f.connect(gain); gain.connect(ctx.destination); src.start();
    SM.srcs.push(src);
  });
  SM.ctx=ctx;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SLEEP MIX</h3><p>Playing — total gain '+total+'.</p>';
  document.getElementById('out').style.display='block';
}
function stopSleepMix(){SM.srcs.forEach(function(s){try{s.stop();}catch(e){}}); SM.srcs=[];}
