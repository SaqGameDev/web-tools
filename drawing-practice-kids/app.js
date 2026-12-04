
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var DRAW_STEPS={cat:['Draw a big circle for the head.','Add two triangle ears on top.','Draw two eyes, a nose and whiskers.','Add a curved body and a tail.'], dog:['Draw a big circle for the head.','Add two floppy ears on the sides.','Draw a nose, eyes and a smiling mouth.','Add a body, four legs and a wagging tail.'], fish:['Draw an oval for the body.','Add a triangle tail at the back.','Draw an eye and a smiling mouth.','Add fins and wavy water lines.'], bird:['Draw a small circle for the head.','Add a round body below it.','Draw a beak and two legs.','Add wings and a tail feather.']};
function drawSteps(animal){return DRAW_STEPS[animal];}
function showDrawing(){
  var animal=document.getElementById('animal').value;
  var steps=drawSteps(animal);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DRAW A '+animal.toUpperCase()+'</h3>'
    +steps.map(function(s,i){return '<p>Step '+(i+1)+': '+s+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
