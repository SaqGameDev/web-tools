
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function taglinesFor(business, benefit){
  return [
   business+' — '+benefit,
   benefit+' — only at '+business,
   'The home of '+benefit,
   business+': '+benefit+', every day',
   'Simple. Honest. '+business+'.',
  ];
}
function makeTaglines(){
  var business=document.getElementById('business').value.trim();
  var benefit=document.getElementById('benefit').value.trim();
  if(!business||!benefit){alert('Fill in business and benefit.');return;}
  var taglines=taglinesFor(business, benefit);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TAGLINES — '+business+'</h3><ol><li>'+taglines.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
