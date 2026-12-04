
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CC(){try{return JSON.parse(localStorage.getItem('wt_chores')||'[]');}catch(e){return [];}}
function addChore(){var child=document.getElementById('child').value.trim();
  var chore=document.getElementById('chore').value.trim();
  if(!child||!chore){alert('Enter a child and a chore.');return;}
  var a=CC(); a.push({child:child, chore:chore, day:document.getElementById('day').value});
  localStorage.setItem('wt_chores', JSON.stringify(a));
  document.getElementById('child').value=''; document.getElementById('chore').value=''; renderChores();}
function clearChores(){if(confirm('Clear the chart?')){localStorage.removeItem('wt_chores'); renderChores();}}
function renderChores(){var a=CC();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CHORE CHART — '+a.length+' chore(s) assigned</h3>'
    +a.map(function(c){return '<p><b>'+c.day+':</b> '+c.child+' — '+c.chore+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderChores();
