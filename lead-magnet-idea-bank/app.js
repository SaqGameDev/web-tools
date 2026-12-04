
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function leadMagnetIdeas(niche){
  return [
   'Free '+niche+' starter checklist',
   'The '+niche+' cheat sheet (PDF)',
   'Free 5-day '+niche+' email course',
   'The best '+niche+' tools list',
   'Free '+niche+' templates pack',
  ];
}
function makeLeadMagnetIdeas(){
  var niche=document.getElementById('niche').value.trim();
  if(!niche){alert('Fill in the niche.');return;}
  var ideas=leadMagnetIdeas(niche);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LEAD MAGNET IDEAS — '+niche+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
