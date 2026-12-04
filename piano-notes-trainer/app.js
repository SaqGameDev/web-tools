
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var NOTES={C4:60, D4:62, E4:64, F4:65, G4:67, A4:69, B4:71, C5:72};
function noteName(note){return note.replace(/[0-9]/g,'');}
function noteFreq(name){var midi=NOTES[name]; return Math.round(440*Math.pow(2,(midi-69)/12)*100)/100;}
function checkNote(){
  var note=document.getElementById('note').value;
  var answer=document.getElementById('answer').value.trim().toUpperCase();
  if(!answer){alert('Type the note name.');return;}
  var correct=noteName(note);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PIANO NOTES</h3><p>'+note+' is the note <b>'+correct+'</b> ('+noteFreq(note)+' Hz).</p><p>'+(answer===correct?'Correct! Well done.':'Not yet — the answer is '+correct+'.')+'</p>';
  document.getElementById('out').style.display='block';
}
