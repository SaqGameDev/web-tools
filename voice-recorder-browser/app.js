
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var REC={media:null, chunks:[], recording:false, started:0};
function formatTime(s){s=Math.floor(s); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function startRecording(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert('This browser cannot record audio.');return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    REC.media=new MediaRecorder(stream); REC.chunks=[]; REC.started=Date.now(); REC.recording=true;
    REC.media.ondataavailable=function(e){REC.chunks.push(e.data);};
    REC.media.start();
    document.getElementById('out').innerHTML='<h3>RECORDING…</h3><p>Speak now. Press Stop &amp; download when done.</p>';
    document.getElementById('out').style.display='block';
  }).catch(function(){alert('Microphone access was denied. Allow it and try again.');});
}
function stopRecording(){
  if(!REC.recording||!REC.media){alert('Start recording first.');return;}
  REC.media.onstop=function(){
    var blob=new Blob(REC.chunks, {type:'audio/webm'});
    var link=document.createElement('a'); link.download='voice-note.webm'; link.href=URL.createObjectURL(blob); link.click();
    var secs=Math.round((Date.now()-REC.started)/1000);
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">RECORDED</h3><p>'+formatTime(secs)+' saved as a voice note.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
    REC.recording=false;
  };
  REC.media.stop();
}
