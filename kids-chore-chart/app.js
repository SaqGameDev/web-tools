
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function KC(){try{return JSON.parse(localStorage.getItem('wt_chores')||'[]');}catch(e){return [];}}
function addChore(){var child=document.getElementById('child').value.trim();
  var chore=document.getElementById('chore').value.trim();
  if(!child||!chore){alert('Enter a child and a chore.');return;}
  var a=KC(); a.push({child:child, chore:chore, done:false});
  localStorage.setItem('wt_chores', JSON.stringify(a));
  document.getElementById('child').value=''; document.getElementById('chore').value=''; renderChores();}
function clearChores(){if(confirm('Clear the chart?')){localStorage.removeItem('wt_chores'); renderChores();}}
function renderChores(){var a=KC();
  var done=a.filter(function(c){return c.done;}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHORE CHART — '+a.length+' chore(s), '+done+' done</h3>'
    +a.map(function(c,i){return '<p><input type="checkbox" aria-label="Chore: '+c.chore+' — '+c.child+'" '+(c.done?'checked':'')+' onchange="toggleChore('+i+')"> '+c.chore+' — '+c.child+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
function toggleChore(i){var a=KC(); a[i].done=!a[i].done; localStorage.setItem('wt_chores', JSON.stringify(a)); renderChores();}
renderChores();
