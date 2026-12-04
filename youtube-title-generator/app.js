
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function youtubeTitles(topic){
  return [
   'I tried '+topic+' for 30 days — here is what happened',
   '10 '+topic+' tips nobody tells you',
   'The best '+topic+' of 2026 (ranked)',
   'How to start '+topic+' from zero',
   topic+' mistakes you must avoid',
  ];
}
function makeYoutubeTitles(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var titles=youtubeTitles(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUTUBE TITLES — '+topic+'</h3><ol><li>'+titles.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
