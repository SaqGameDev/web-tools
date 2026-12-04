
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function hashNames(a, b){
  var s=(a+'friend'+b).toLowerCase();
  var h=0;
  for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))%100000;}
  return h;
}
function friendScore(a, b){
  return hashNames(a, b)%101;
}
function showFriendship(){
  var a=document.getElementById('name1').value.trim();
  var b=document.getElementById('name2').value.trim();
  if(!a||!b){alert('Enter both names.');return;}
  document.getElementById('out').innerHTML='<h3>FRIENDSHIP COMPATIBILITY</h3><p style="font-size:26px">'+a+' and '+b+' are <b>'+friendScore(a, b)+'%</b> compatible as friends — for fun only.</p>';
  document.getElementById('out').style.display='block';
}
