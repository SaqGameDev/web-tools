
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function genHeadlines(){
  var topic=document.getElementById('topic').value.trim()||'Your Topic';
  var angle=document.getElementById('angle').value;
  var templates={
   'How-to':['How to '+topic+' in 30 Days','The Beginner Guide to '+topic,'How to '+topic+' Without the Stress','A Simple Plan for '+topic,'How to '+topic+' Step by Step'],
   'Mistakes':['7 Mistakes People Make With '+topic,'Stop Doing These 5 Things With '+topic,'The Biggest '+topic+' Mistake (and How to Fix It)','Why Your '+topic+' Is Not Working','5 '+topic+' Mistakes to Avoid'],
   'Secrets':['The Secret to '+topic+' Nobody Tells You','What the Pros Know About '+topic,'The Hidden Truth About '+topic,'7 '+topic+' Secrets That Actually Work','Inside the World of '+topic],
   'Numbers':['10 Ways to Improve Your '+topic,'5 Numbers That Explain '+topic,'7 '+topic+' Facts You Should Know','3 Steps to Better '+topic,'10 '+topic+' Ideas Worth Trying']};
  var list=templates[angle];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">10 HEADLINES — '+topic+'</h3>'
    +list.concat(list.slice(0,5).map(function(h){return h.replace(topic, topic+' in 2026');})).map(function(h,i){return '<p>'+(i+1)+'. '+h+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
