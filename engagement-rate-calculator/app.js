
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function engagementRate(likes, comments, shares, followers){return Math.round((likes+comments+shares)/followers*100*100)/100;}
function makeEngagementRate(){
  var likes=parseFloat(document.getElementById('likes').value);
  var comments=parseFloat(document.getElementById('comments').value);
  var shares=parseFloat(document.getElementById('shares').value);
  var followers=parseFloat(document.getElementById('followers').value);
  if(isNaN(likes)||isNaN(comments)||isNaN(shares)||isNaN(followers)||followers===0){alert('Fill in likes, comments, shares and followers.');return;}
  document.getElementById('out').innerHTML='<h3>ENGAGEMENT RATE</h3><p style="font-size:26px">'+m(likes+comments+shares,0)+' interactions on '+m(followers,0)+' followers — rate <b>'+engagementRate(likes, comments, shares, followers)+'%</b>.</p>';
  document.getElementById('out').style.display='block';
}
