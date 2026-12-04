
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function contestIdeas(niche){
  return [
   'Best '+niche+' photo contest',
   'Caption this '+niche+' photo',
   'Guess the '+niche+' quiz',
   'Share your '+niche+' story to win',
   'Tag a friend who loves '+niche,
  ];
}
function makeContestIdeas(){
  var niche=document.getElementById('niche').value.trim();
  if(!niche){alert('Fill in the niche.');return;}
  var ideas=contestIdeas(niche);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CONTEST IDEAS — '+niche+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
