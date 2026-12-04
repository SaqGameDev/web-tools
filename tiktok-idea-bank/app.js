
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function tiktokIdeas(topic){
  return [
   'Day in the life of a '+topic+' fan',
   '3 '+topic+' mistakes beginners make',
   'Ranking the best '+topic+' of 2026',
   'Trying '+topic+' for the first time',
   'Behind the scenes: making '+topic,
  ];
}
function makeTiktokIdeas(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var ideas=tiktokIdeas(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TIKTOK IDEAS — '+topic+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
