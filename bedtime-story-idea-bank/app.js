
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var STORIES={space:'A little astronaut finds a lost star and has to take it home.', animals:'A brave mouse opens a bakery for the whole forest.', magic:'A girl finds a key that opens any door — except one.', sea:'A sailor meets a whale who knows the way to a hidden island.'};
function storyFor(theme){return STORIES[theme];}
function showStory(){
  var theme=document.getElementById('theme').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BEDTIME STORY — '+theme+'</h3><p>'+storyFor(theme)+'</p>';
  document.getElementById('out').style.display='block';
}
