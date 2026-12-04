
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FM={srcs:[], ctx:null};
function mixTotalGain(rain, white, brown){return Math.min(1, Math.round((rain+white+brown)/100*100)/100);}
function startMix(){
  stopMix();
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var levels={rain:(parseFloat(document.getElementById('rain').value)||0)/100,
    white:(parseFloat(document.getElementById('white').value)||0)/100,
    brown:(parseFloat(document.getElementById('brown').value)||0)/100};
  var total=mixTotalGain(levels.rain*100, levels.white*100, levels.brown*100);
  Object.keys(levels).forEach(function(kind){
    if(levels[kind]<=0)return;
    var len=2*ctx.sampleRate;
    var buf=ctx.createBuffer(1, len, ctx.sampleRate);
    var d=buf.getChannelData(0);
    var last=0;
    for(var i=0;i<len;i++){
      if(kind==='brown'){var white=Math.random()*2-1; last=(last+0.02*white)/1.02; d[i]=last*3.5;}
      else d[i]=Math.random()*2-1;
    }
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var gain=ctx.createGain(); gain.gain.value=levels[kind]*0.4;
    if(kind==='rain'){var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=800; src.connect(f); f.connect(gain);}
    else src.connect(gain);
    gain.connect(ctx.destination); src.start();
    FM.srcs.push(src);
  });
  FM.ctx=ctx;
  document.getElementById('out').innerHTML='<h3>FOCUS MIX</h3><p style="font-size:24px">Playing — total gain '+total+'.</p>';
  document.getElementById('out').style.display='block';
}
function stopMix(){FM.srcs.forEach(function(s){try{s.stop();}catch(e){}}); FM.srcs=[];}
