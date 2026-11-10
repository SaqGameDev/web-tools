
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function LE(){try{return JSON.parse(localStorage.getItem('wt_landlord_exp')||'[]');}catch(e){return [];}}
function addLExp(){var p=document.getElementById('prop').value.trim(), a=+document.getElementById('amt').value||0;
  if(!p||!a){alert('Enter a property and amount.');return;}
  var e=LE(); e.push({p:p,c:document.getElementById('cat').value,a:a,d:document.getElementById('date').value||new Date().toLocaleDateString()});
  localStorage.setItem('wt_landlord_exp', JSON.stringify(e));
  document.getElementById('amt').value=''; renderLE();}
function clearLExp(){if(confirm('Clear all landlord expenses?')){localStorage.removeItem('wt_landlord_exp'); renderLE();}}
function renderLE(){var e=LE(), byCat={}, total=0;
  e.forEach(function(x){byCat[x.c]=(byCat[x.c]||0)+x.a; total+=x.a;});
  document.getElementById('out').innerHTML='<h3>Total expenses: <b>$'+total.toFixed(2)+'</b></h3>'
    +Object.keys(byCat).map(function(c){return '<p>'+c+': $'+byCat[c].toFixed(2)+'</p>';}).join('')
    +e.map(function(x){return '<p>'+x.d+' — '+x.p+' — '+x.c+' — $'+x.a.toFixed(2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLE();
