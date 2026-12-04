
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mergeDuration(d1, d2){return Math.round((d1+d2)*100)/100;}
function mergeAudio(){
  var f1=document.getElementById('file1').files&&document.getElementById('file1').files[0];
  var f2=document.getElementById('file2').files&&document.getElementById('file2').files[0];
  if(!f1||!f2){alert('Choose both audio files first.');return;}
  var ctx=new (window.AudioContext||window.webkitAudioContext)();
  Promise.all([f1.arrayBuffer().then(function(ab){return ctx.decodeAudioData(ab);}), f2.arrayBuffer().then(function(ab){return ctx.decodeAudioData(ab);})]).then(function(parts){
    var sr=parts[0].sampleRate;
    var total=parts[0].length+parts[1].length;
    var out=ctx.createBuffer(1, total, sr);
    out.getChannelData(0).set(parts[0].getChannelData(0), 0);
    out.getChannelData(0).set(parts[1].getChannelData(0), parts[0].length);
    var blob=new Blob([encodeWAV(out.getChannelData(0), sr)], {type:'audio/wav'});
    var link=document.createElement('a'); link.download='merged.wav'; link.href=URL.createObjectURL(blob); link.click();
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">MERGED</h3><p>Combined length: '+mergeDuration(parts[0].duration, parts[1].duration)+'s, saved as WAV.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  }).catch(function(){alert('Could not read one of those audio files. Try WAV or MP3 files.');});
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
