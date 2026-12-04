
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SHARPS=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
function transposeChord(chord, steps){
  var m=chord.match(/^([A-G][#b]?)(.*)$/);
  if(!m)return chord;
  var idx=SHARPS.indexOf(m[1].replace('Db','C#').replace('Eb','D#').replace('Gb','F#').replace('Ab','G#').replace('Bb','A#'));
  if(idx<0)return chord;
  var n=(idx+steps%12+12)%12;
  return SHARPS[n]+m[2];
}
function buildChart(){
  var title=document.getElementById('title').value.trim()||'Song';
  var chords=document.getElementById('chords').value.trim().split(/\s+/).filter(Boolean);
  var steps=parseInt(document.getElementById('transpose').value,10)||0;
  if(!chords.length){alert('Enter at least one chord.');return;}
  var shown=chords.map(function(c){return transposeChord(c, steps);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHORD CHART — '+title+(steps?' (transposed '+steps+')':'')+'</h3>'
    +'<p style="font-size:22px">'+shown.join('  ')+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
