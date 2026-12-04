
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var RN={src:null, ctx:null};
function rainFilterFreq(){return 800;}
function startRain(){
  stopRain();
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  var len=2*ctx.sampleRate;
  var buf=ctx.createBuffer(1, len, ctx.sampleRate);
  var d=buf.getChannelData(0);
  for(var i=0;i<len;i++)d[i]=Math.random()*2-1;
  var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
  var filter=ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=rainFilterFreq();
  var gain=ctx.createGain(); gain.gain.value=(parseFloat(document.getElementById('vol').value)||50)/100*0.5;
  src.connect(filter); filter.connect(gain); gain.connect(ctx.destination); src.start();
  RN.src=src; RN.ctx=ctx;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RAIN SOUND</h3><p>Playing — filtered noise at '+rainFilterFreq()+' Hz, steady rain.</p>';
  document.getElementById('out').style.display='block';
}
function stopRain(){if(RN.src){try{RN.src.stop();}catch(e){} RN.src=null;}}
