
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function randomExcuse(){
  var excuses=[
   'My alarm clock filed for retirement',
   'The traffic was moving backwards today',
   'My cat sat on my homework — again',
   'I was abducted by a very polite alien',
   'The wifi ate my assignment',
   'I got stuck behind a slow snail'
  ];
  return excuses[Math.floor(Math.random()*excuses.length)];
}
function showExcuse(){
  document.getElementById('out').innerHTML='<h3>FUN EXCUSE</h3><p style="font-size:24px">'+randomExcuse()+'</p>';
  document.getElementById('out').style.display='block';
}
