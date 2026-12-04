
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function keywordIdeas(seed){
  return [
   'best '+seed+' for beginners',
   seed+' near me',
   'how to choose '+seed,
   'cheap '+seed,
   seed+' guide 2026',
  ];
}
function makeKeywordIdeas(){
  var seed=document.getElementById('seed').value.trim();
  if(!seed){alert('Fill in the seed keyword.');return;}
  var ideas=keywordIdeas(seed);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">KEYWORD IDEAS — '+seed+'</h3><ol><li>'+ideas.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
