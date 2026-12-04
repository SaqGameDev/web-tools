
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VB(){try{return JSON.parse(localStorage.getItem('wt_vision')||'[]');}catch(e){return [];}}
function addDream(){var d=document.getElementById('dream').value.trim();
  if(!d){alert('Enter a dream or goal.');return;}
  var b=VB(); b.push({d:d, a:document.getElementById('area').value});
  localStorage.setItem('wt_vision', JSON.stringify(b));
  document.getElementById('dream').value=''; renderVB();}
function clearBoard(){if(confirm('Clear the whole board?')){localStorage.removeItem('wt_vision'); renderVB();}}
function renderVB(){var b=VB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MY VISION BOARD — '+b.length+' dream(s)</h3>'
    +b.map(function(x){return '<p style="border-left:4px solid #2563eb;padding-left:8px"><b>'+x.d+'</b> — '+x.a+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderVB();
