
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function titleScore(title, keyword){
  var score=0;
  if(title.length>=30&&title.length<=60) score+=40;
  if(keyword&&title.toLowerCase().indexOf(keyword.toLowerCase())!==-1) score+=30;
  if(/\d/.test(title)) score+=15;
  if(/\b(best|top|how|why|new|guide)\b/i.test(title)) score+=15;
  return score;
}
function checkTitle(){
  var title=document.getElementById('title').value.trim();
  var keyword=document.getElementById('keyword').value.trim();
  if(!title||!keyword){alert('Fill in title and keyword.');return;}
  document.getElementById('out').innerHTML='<h3>SEO TITLE SCORE</h3><p>'+title+'</p><p style="font-size:26px">Score: <b>'+titleScore(title, keyword)+'</b> / 100.</p>';
  document.getElementById('out').style.display='block';
}
