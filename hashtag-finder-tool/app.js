
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var HASHTAGS={
 gaming:['#gaming','#gamer','#videogames','#indiegame','#gamedev'],
 food:['#food','#foodie','#recipes','#cooking','#yum'],
 travel:['#travel','#wanderlust','#vacation','#adventure','#explore'],
 fitness:['#fitness','#workout','#gym','#health','#fitlife'],
 business:['#business','#entrepreneur','#startup','#marketing','#success'],
};
function hashtagsFor(topic){return HASHTAGS[topic]||[];}
function findHashtags(){
  var topic=document.getElementById('topic').value;
  var tags=hashtagsFor(topic);
  document.getElementById('out').innerHTML='<h3>HASHTAGS — '+topic+'</h3><p style="font-size:24px">'+tags.join(' ')+'</p>';
  document.getElementById('out').style.display='block';
}
