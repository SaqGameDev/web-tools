
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SIGNS={A:'Fist, thumb up along the fingers.', B:'Four fingers up, thumb across the palm.', C:'Hand curved like the letter C.', D:'Index finger up, thumb touching the middle finger.', E:'Fingers curled tight, thumb across.', F:'Index finger and thumb make a circle, other fingers up.', G:'Index finger pointing sideways.', H:'Index and middle fingers pointing sideways.', I:'Little finger up.', J:'Little finger up, then draw a J in the air.', K:'Index and middle fingers up, thumb between them.', L:'Thumb and index finger make an L.', M:'Thumb under three fingers.', N:'Thumb under two fingers.', O:'Fingers and thumb make an O.', P:'Like K, but pointing down.', Q:'Like G, but pointing down.', R:'Index and middle fingers crossed.', S:'Fist, thumb across the fingers.', T:'Fist, thumb between index and middle finger.', U:'Index and middle fingers up together.', V:'Index and middle fingers up in a V.', W:'Three fingers up in a W.', X:'Index finger hooked.', Y:'Thumb and little finger out.', Z:'Index finger draws a Z in the air.'};
function signDesc(letter){return SIGNS[letter];}
function showSign(){
  var letter=document.getElementById('letter').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SIGN — '+letter+'</h3><p>'+signDesc(letter)+'</p>';
  document.getElementById('out').style.display='block';
}
