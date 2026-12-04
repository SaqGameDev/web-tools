
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function trimSeconds(duration, start, end){
  var s=Math.max(0, start), e=Math.min(duration, end);
  return Math.max(0, Math.round((e-s)*100)/100);
}
function encodeWAV(samples, sampleRate){
  var n=samples.length;
  var buf=new ArrayBuffer(44+n*2);
  var v=new DataView(buf);
  function str(o,s){for(var i=0;i<s.length;i++)v.setUint8(i+o,s.charCodeAt(i));}
  str(0,'RIFF'); v.setUint32(4,36+n*2,true); str(8,'WAVE'); str(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sampleRate,true); v.setUint32(28,sampleRate*2,true);
  v.setUint16(32,2,true); v.setUint16(34,16,true); str(36,'data'); v.setUint32(40,n*2,true);
  for(var i=0;i<n;i++){var s2=Math.max(-1,Math.min(1,samples[i])); v.setInt16(44+i*2, s2<0?s2*0x8000:s2*0x7FFF, true);}
  return new Uint8Array(buf);
}
function trimAudio(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an audio file first.');return;}
  var start=parseFloat(document.getElementById('start').value)||0;
  var end=parseFloat(document.getElementById('end').value)||0;
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  file.arrayBuffer().then(function(ab){return ctx.decodeAudioData(ab);}).then(function(decoded){
    var sr=decoded.sampleRate;
    var s0=Math.floor(start*sr), s1=Math.floor(Math.min(end, decoded.duration)*sr);
    var samples=decoded.getChannelData(0).slice(s0, s1);
    var wav=encodeWAV(samples, sr);
    var blob=new Blob([wav], {type:'audio/wav'});
    var link=document.createElement('a'); link.download='trimmed-'+file.name.replace(/\.[^.]+$/,'')+'.wav'; link.href=URL.createObjectURL(blob); link.click();
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRIMMED</h3><p>Kept '+start+'s to '+end+'s = '+trimSeconds(decoded.duration, start, end)+'s, saved as WAV.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  }).catch(function(){alert('Could not read that audio file. Try a WAV or MP3 file.');});
}
