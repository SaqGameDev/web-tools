
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function daysUntil(dateStr, fromStr){
  var from=fromStr ? new Date(fromStr) : new Date();
  var to=new Date(dateStr);
  return Math.round((to-from)/86400000);
}
function showLibraryBook(){
  var book=document.getElementById('book').value.trim();
  var due=document.getElementById('due').value;
  if(!book||!due){alert('Fill in book and due date.');return;}
  var days=daysUntil(due);
  var verdict=days<0 ? 'OVERDUE by '+(-days)+' day(s) — return it now.' : (days===0 ? 'Due today.' : 'Due in '+days+' day(s).');
  document.getElementById('out').innerHTML='<h3>LIBRARY — '+book+'</h3><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
