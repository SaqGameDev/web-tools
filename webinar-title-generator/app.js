
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function webinarTitles(topic){
  return [
   'How to start '+topic+' in 30 days',
   'The 5 '+topic+' secrets nobody shares',
   'Live: build your first '+topic+' project',
   topic+' mistakes that cost you money',
   'From zero to paid: '+topic+' masterclass',
  ];
}
function makeWebinarTitles(){
  var topic=document.getElementById('topic').value.trim();
  if(!topic){alert('Fill in the topic.');return;}
  var titles=webinarTitles(topic);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEBINAR TITLES — '+topic+'</h3><ol><li>'+titles.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
