
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pinDigits(len){
  var pin='';
  for(var i=0;i<len;i++){pin+=Math.floor(Math.random()*10);}
  return pin;
}
function makePin(){
  var len=parseInt(document.getElementById('len').value,10);
  var pin=pinDigits(len);
  document.getElementById('out').innerHTML='<h3>YOUR PIN</h3><p style="font-size:24px"><b>'+pin+'</b></p>';
  document.getElementById('out').style.display='block';
}
