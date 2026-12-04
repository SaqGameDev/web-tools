
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeCaption(){
  var topic=document.getElementById('topic').value.trim();
  var tone=document.getElementById('tone').value;
  if(!topic){alert('Fill in the topic.');return;}
  var openers={Fun:'Guess what is here?', Professional:'We are pleased to share', Exciting:'It is finally here!'};
  document.getElementById('out').innerHTML='<h3>CAPTION</h3><p style="font-size:24px">'+openers[tone]+' '+topic+'. Tell us what you think in the comments.</p>';
  document.getElementById('out').style.display='block';
}
