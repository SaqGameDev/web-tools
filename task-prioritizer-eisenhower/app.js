
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ET(){try{return JSON.parse(localStorage.getItem('wt_eisenhower')||'[]');}catch(e){return [];}}
function addTask(){var t=document.getElementById('task').value.trim();
  if(!t){alert('Enter a task.');return;}
  var a=ET(); a.push({t:t, u:document.getElementById('urgent').value, i:document.getElementById('imp').value});
  localStorage.setItem('wt_eisenhower', JSON.stringify(a));
  document.getElementById('task').value=''; renderET();}
function clearTasks(){if(confirm('Clear all tasks?')){localStorage.removeItem('wt_eisenhower'); renderET();}}
function renderET(){var a=ET();
  function box(u,i,label,advice,hero){var items=a.filter(function(x){return x.u===u&&x.i===i;});
    return '<h3'+(hero?' style="font-size:24px"':'')+'>'+label+' ('+items.length+')</h3><p class="muted">'+advice+'</p>'+items.map(function(x){return '<p>• '+x.t+'</p>';}).join('');}
  document.getElementById('out').innerHTML=box('1','1','DO FIRST — urgent and important','Do these today.',1)
    +box('0','1','SCHEDULE — important, not urgent','Put these in the calendar.')
    +box('1','0','DELEGATE — urgent, not important','Hand these to someone else.')
    +box('0','0','DELETE — neither','Drop these.');
  document.getElementById('out').style.display='block';}
renderET();
