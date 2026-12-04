
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function slogansFor(brand){
  return [
   brand+' — play more, pay less',
   'Made for players. Made by '+brand+'.',
   brand+': where the games live',
   'Level up with '+brand,
   'Your next game starts at '+brand,
  ];
}
function makeSlogans(){
  var brand=document.getElementById('brand').value.trim();
  if(!brand){alert('Fill in the brand.');return;}
  var slogans=slogansFor(brand);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SLOGANS — '+brand+'</h3><ol><li>'+slogans.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
