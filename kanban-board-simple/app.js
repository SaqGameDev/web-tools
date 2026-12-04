
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function KB(){try{return JSON.parse(localStorage.getItem('wt_kanban')||'[]');}catch(e){return [];}}
function addKanban(){var t=document.getElementById('task').value.trim();
  if(!t){alert('Enter a task.');return;}
  var a=KB(); a.push({t:t, col:'todo'}); localStorage.setItem('wt_kanban', JSON.stringify(a));
  document.getElementById('task').value=''; renderKB();}
function clearKanban(){if(confirm('Clear the whole board?')){localStorage.removeItem('wt_kanban'); renderKB();}}
function moveKanban(i,dir){var a=KB(); var cols=['todo','doing','done']; var n=cols.indexOf(a[i].col)+dir; if(n<0||n>2)return; a[i].col=cols[n]; localStorage.setItem('wt_kanban', JSON.stringify(a)); renderKB();}
function renderKB(){var a=KB();
  function col(c,label,hero){var items=a.map(function(x,i){return {x:x,i:i};}).filter(function(o){return o.x.col===c;});
    return '<h3'+(hero?' style="font-size:24px"':'')+'>'+label+' ('+items.length+')</h3>'+items.map(function(o){return '<p>'+o.x.t+' <button class="secondary" onclick="moveKanban('+o.i+',-1)">◀</button> <button class="secondary" onclick="moveKanban('+o.i+',1)">▶</button></p>';}).join('');}
  document.getElementById('out').innerHTML=col('todo','TO DO')+col('doing','DOING')+col('done','DONE',1);
  document.getElementById('out').style.display='block';}
renderKB();
