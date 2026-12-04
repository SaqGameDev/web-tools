
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CAPTIONS={
 Fun:['Weekend mode: ON.','This made my day.','Good vibes only.'],
 Inspiring:['Small steps, big dreams.','Keep going — you are closer than you think.','Dream it. Do it.'],
 Calm:['Slow mornings, quiet coffee.','Breathe in, breathe out.','Less noise, more peace.'],
};
function captionAt(mood, i){return CAPTIONS[mood][i%CAPTIONS[mood].length];}
function showCaption(){
  var mood=document.getElementById('mood').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CAPTION — '+mood+'</h3><p>'+captionAt(mood, 0)+'</p>';
  document.getElementById('out').style.display='block';
}
