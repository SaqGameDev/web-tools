
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GT(){try{return JSON.parse(localStorage.getItem('wt_gantt')||'[]');}catch(e){return [];}}
function addGantt(){var n=document.getElementById('name').value.trim(), s=document.getElementById('start').value, e=document.getElementById('end').value;
  if(!n||!s||!e||e<s){alert('Enter a task with a start before its end.');return;}
  var a=GT(); a.push({n:n, s:s, e:e}); localStorage.setItem('wt_gantt', JSON.stringify(a));
  document.getElementById('name').value=''; renderGT();}
function clearGantt(){if(confirm('Clear the whole chart?')){localStorage.removeItem('wt_gantt'); renderGT();}}
function renderGT(){var a=GT();
  if(!a.length){document.getElementById('out').innerHTML='<h3>No tasks yet.</h3>'; document.getElementById('out').style.display='block'; return;}
  var min=a.reduce(function(m,x){return x.s<m?x.s:m;},a[0].s);
  var max=a.reduce(function(m,x){return x.e>m?x.e:m;},a[0].e);
  var span=Math.max(1,Math.round((new Date(max)-new Date(min))/86400000)+1);
  var rows=a.map(function(x){
    var off=Math.round((new Date(x.s)-new Date(min))/86400000)/span*100;
    var w=Math.max(2,Math.round((new Date(x.e)-new Date(x.s))/86400000+1)/span*100);
    return '<p>'+x.n+' ('+x.s+' to '+x.e+')</p><div style="background:#eee;height:18px;border-radius:4px"><div style="margin-left:'+off.toFixed(1)+'%;width:'+w.toFixed(1)+'%;background:#2563eb;height:18px;border-radius:4px"></div></div>';
  }).join('');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' task(s) — '+Math.round(span).toLocaleString('en-US')+' day span</h3>'+rows;
  document.getElementById('out').style.display='block';}
renderGT();
