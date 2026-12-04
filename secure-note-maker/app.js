
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function encodeNote(note, key){
  var out='';
  for(var i=0;i<note.length;i++){out+=String.fromCharCode(note.charCodeAt(i)^key.charCodeAt(i%key.length));}
  return btoa(out);
}
function decodeNote(code, key){
  var text=atob(code);
  var out='';
  for(var i=0;i<text.length;i++){out+=String.fromCharCode(text.charCodeAt(i)^key.charCodeAt(i%key.length));}
  return out;
}
function makeSecureNote(){
  var note=document.getElementById('note').value;
  var pass=document.getElementById('pass').value;
  if(!note||!pass){alert('Fill in a note and a passphrase.');return;}
  var code=encodeNote(note, pass);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SECURE NOTE</h3><p>Scrambled: <b>'+code+'</b></p><p>Keep the passphrase — only it unscrambles this note.</p>';
  document.getElementById('out').style.display='block';
}
