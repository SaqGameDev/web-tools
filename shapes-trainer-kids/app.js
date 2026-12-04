
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SHAPES={circle:{sides:0, looks:'a ball or the sun'}, triangle:{sides:3, looks:'a slice of pizza'}, square:{sides:4, looks:'a window'}, rectangle:{sides:4, looks:'a door'}, pentagon:{sides:5, looks:'a home plate'}, star:{sides:5, looks:'a star in the sky'}};
function shapeSides(shape){return SHAPES[shape].sides;}
function checkShape(){
  var shape=document.getElementById('shape').value;
  var answer=parseInt(document.getElementById('answer').value,10);
  if(isNaN(answer)){alert('Enter how many sides.');return;}
  var sides=shapeSides(shape);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHAPES — '+shape+'</h3><p>A '+shape+' has <b>'+sides+'</b> side(s) — it looks like '+SHAPES[shape].looks+'.</p><p>'+(answer===sides?'Correct! Well done.':'Not yet — the answer is '+sides+'.')+'</p>';
  document.getElementById('out').style.display='block';
}
