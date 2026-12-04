
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RN(){try{return JSON.parse(localStorage.getItem('wt_research')||'[]');}catch(e){return [];}}
function addResearch(){var s=document.getElementById('source').value.trim(), n=document.getElementById('note').value.trim();
  if(!s||!n){alert('Enter a source and a note.');return;}
  var a=RN(); a.push({s:s, p:document.getElementById('page').value||'', n:n});
  localStorage.setItem('wt_research', JSON.stringify(a));
  document.getElementById('note').value=''; renderRN();}
function clearResearch(){if(confirm('Clear all notes?')){localStorage.removeItem('wt_research'); renderRN();}}
function renderRN(){var a=RN();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' research note(s)</h3>'
    +a.map(function(x){return '<p><b>'+x.s+'</b>'+(x.p?' (p.'+x.p+')':'')+' — '+x.n+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRN();
