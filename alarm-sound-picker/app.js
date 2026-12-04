
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
var ALARMS={chime:{freq:880,type:'sine'}, birds:{freq:3200,type:'sine'}, piano:{freq:523,type:'triangle'}, rain:{freq:0,type:'noise'}};
function alarmSound(name){return ALARMS[name];}
function playAlarm(){
  var name=document.getElementById('sound').value;
  var s=alarmSound(name);
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  if(s.type==='noise'){
    var buf=ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*0.2;
    var src=ctx.createBufferSource(); src.buffer=buf; src.connect(ctx.destination); src.start();
  } else {
    var osc=ctx.createOscillator(); var gain=ctx.createGain();
    osc.type=s.type; osc.frequency.value=s.freq;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+1.5);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime+1.5);
  }
  document.getElementById('out').innerHTML='<h3>ALARM — '+name.toUpperCase()+'</h3><p style="font-size:24px">'+(s.freq?m(s.freq,0)+' Hz, '+s.type+'.':'Soft filtered noise.')+' Preview played.</p>';
  document.getElementById('out').style.display='block';
}
