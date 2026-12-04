
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AS(){try{return JSON.parse(localStorage.getItem('wt_assignments')||'[]');}catch(e){return [];}}
function addAssignment(){var n=document.getElementById('name').value.trim(), d=document.getElementById('due').value;
  if(!n||!d){alert('Enter an assignment and a due date.');return;}
  var a=AS(); a.push({n:n, c:document.getElementById('course').value, d:d});
  localStorage.setItem('wt_assignments', JSON.stringify(a));
  document.getElementById('name').value=''; renderAS();}
function clearAssignments(){if(confirm('Clear all assignments?')){localStorage.removeItem('wt_assignments'); renderAS();}}
function renderAS(){var a=AS().sort(function(x,y){return x.d<y.d?-1:1;});
  var now=new Date(); now.setHours(0,0,0,0);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' assignment(s)</h3>'
    +a.map(function(x){var days=Math.round((new Date(x.d+'T00:00:00')-now)/86400000);
      var status=days<0?'<b>OVERDUE by '+(-days)+' day(s)</b>':days===0?'<b>Due today</b>':days+' day(s) left';
      return '<p>'+x.d+' — '+x.n+(x.c?' ('+x.c+')':'')+' — '+status+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderAS();
