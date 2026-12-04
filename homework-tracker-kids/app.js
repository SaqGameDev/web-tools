
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HW(){try{return JSON.parse(localStorage.getItem('wt_homework')||'[]');}catch(e){return [];}}
function overdueCount(items, todayStr){var t=todayStr?new Date(todayStr):new Date(); return items.filter(function(i){return !i.done&&new Date(i.due)<t;}).length;}
function addHomework(){var task=document.getElementById('task').value.trim();
  var due=document.getElementById('due').value;
  if(!task||!due){alert('Enter the assignment and a due date.');return;}
  var a=HW(); a.push({subject:document.getElementById('subject').value.trim(), due:due, task:task, done:false});
  localStorage.setItem('wt_homework', JSON.stringify(a));
  document.getElementById('task').value=''; renderHomework();}
function clearHomework(){if(confirm('Clear all homework?')){localStorage.removeItem('wt_homework'); renderHomework();}}
function renderHomework(){var a=HW();
  var done=a.filter(function(i){return i.done;}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOMEWORK — '+a.length+' assignment(s), '+done+' done, '+overdueCount(a)+' overdue</h3>'
    +a.map(function(h,i){return '<p>'+(i+1)+'. '+h.subject+' — '+h.task+' (due '+h.due+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHomework();
