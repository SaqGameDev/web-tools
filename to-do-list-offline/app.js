
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TD(){try{return JSON.parse(localStorage.getItem('wt_todos')||'[]');}catch(e){return [];}}
function addTodo(){var t=document.getElementById('task').value.trim();
  if(!t){alert('Enter a task.');return;}
  var a=TD(); a.push({t:t, done:false}); localStorage.setItem('wt_todos', JSON.stringify(a));
  document.getElementById('task').value=''; renderTD();}
function clearTodos(){var a=TD().filter(function(x){return !x.done;}); localStorage.setItem('wt_todos', JSON.stringify(a)); renderTD();}
function renderTD(){var a=TD();
  var done=a.filter(function(x){return x.done;}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+done+' of '+a.length+' done</h3>'
    +a.map(function(x,i){return '<p><label><input type="checkbox" class="tdc" data-i="'+i+'" style="width:auto" aria-label="To-do item: '+x.t+'" '+(x.done?'checked':'')+'> '+x.t+'</label></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.querySelectorAll('.tdc').forEach(function(box){box.addEventListener('change',function(){var aa=TD(); aa[+box.getAttribute('data-i')].done=box.checked; localStorage.setItem('wt_todos', JSON.stringify(aa)); renderTD();});});
}
renderTD();
