
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeYoutubeDescription(){
  var title=document.getElementById('title').value.trim();
  var link=document.getElementById('link').value.trim();
  var about=document.getElementById('about').value.trim();
  if(!title||!link||!about){alert('Fill in title, link and what the video is about.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">YOUTUBE DESCRIPTION</h3><p><b>'+title+'</b></p><p>'+about+'.</p><p>Watch more: '+link+'</p>';
  document.getElementById('out').style.display='block';
}
