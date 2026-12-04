
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TB(){try{return JSON.parse(localStorage.getItem('wt_blocks')||'[]');}catch(e){return [];}}
function toMin(t){var p=t.split(':'); return (+p[0])*60+(+p[1]);}
function addBlock(){var t=document.getElementById('task').value.trim();
  if(!t){alert('Enter a task.');return;}
  var b=TB(); b.push({t:t, s:document.getElementById('start').value, e:document.getElementById('end').value});
  localStorage.setItem('wt_blocks', JSON.stringify(b));
  document.getElementById('task').value=''; renderTB();}
function clearBlocks(){if(confirm('Clear the whole day?')){localStorage.removeItem('wt_blocks'); renderTB();}}
function renderTB(){var b=TB().sort(function(x,y){return toMin(x.s)-toMin(y.s);});
  var total=b.reduce(function(s,x){return s+(toMin(x.e)-toMin(x.s));},0);
  var overlap='';
  for(var i=1;i<b.length;i++){if(toMin(b[i].s)<toMin(b[i-1].e)){overlap='<p><b>Overlap:</b> '+b[i].t+' starts before '+b[i-1].t+' ends.</p>'; break;}}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+b.length+' block(s) — '+Math.floor(total/60)+'h '+total%60+'m planned</h3>'+overlap
    +b.map(function(x){return '<p>'+x.s+'–'+x.e+' — '+x.t+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderTB();
