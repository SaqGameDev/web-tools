
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function blogIdeas(topic){
  return [
   '10 best '+topic+' tips for beginners',
   'How to start with '+topic+' in 2026',
   '5 '+topic+' mistakes to avoid',
   'The future of '+topic+': what is next',
   'My favourite '+topic+' tools and why',
  ];
}
function makeBlogIdeas(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var ideas=blogIdeas(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BLOG IDEAS — '+topic+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
