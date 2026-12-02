
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EX(){try{return JSON.parse(localStorage.getItem('wt_expenses')||'[]');}catch(e){return [];}}
function addExp(){var n=document.getElementById('ename').value.trim(), a=+document.getElementById('eamt').value||0;
  if(!n||!a){alert('Enter what and how much.');return;}
  var e=EX(); e.push({n:n,a:a,c:document.getElementById('ecat').value,d:new Date().toLocaleDateString()});
  localStorage.setItem('wt_expenses', JSON.stringify(e));
  document.getElementById('ename').value=''; document.getElementById('eamt').value=''; renderExp();}
function clearExp(){if(confirm('Delete all logged expenses?')){localStorage.removeItem('wt_expenses'); renderExp();}}
function renderExp(){var e=EX(), tot={};
  e.forEach(function(x){tot[x.c]=(tot[x.c]||0)+x.a;});
  var sum=e.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('list').innerHTML='<p style="font-size:26px;font-weight:700;margin:4px 0">Total spent: $'+sum.toFixed(2)+'</p>'
    +Object.keys(tot).map(function(c){return '<p>'+c+': $'+tot[c].toFixed(2)+'</p>';}).join('')
    +'<hr>'+e.map(function(x){return '<p>'+x.d+' — '+x.n+' — $'+x.a.toFixed(2)+' ('+x.c+')</p>';}).join('');
  document.getElementById('list').style.display='block';}
renderExp();
