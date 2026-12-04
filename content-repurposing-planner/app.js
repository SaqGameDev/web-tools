
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function repurposeIdeas(topic){
  return [
   'Turn '+topic+' into a short video',
   'Turn '+topic+' into a carousel post',
   'Turn '+topic+' into an email',
   'Turn '+topic+' into a blog post',
   'Turn '+topic+' into a poll',
  ];
}
function makeRepurposePlan(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var ideas=repurposeIdeas(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">REPURPOSE — '+topic+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
