
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AG(){try{return JSON.parse(localStorage.getItem('wt_agenda')||'[]');}catch(e){return [];}}
function addAgenda(){var item=document.getElementById('item').value.trim();
  if(!item){alert('Enter an agenda item.');return;}
  var a=AG(); a.push(item);
  localStorage.setItem('wt_agenda', JSON.stringify(a));
  document.getElementById('item').value=''; renderAgenda();}
function clearAgenda(){if(confirm('Clear the agenda?')){localStorage.removeItem('wt_agenda'); renderAgenda();}}
function renderAgenda(){var a=AG();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAMILY MEETING AGENDA — '+a.length+' item(s)</h3>'
    +a.map(function(i,n){return '<p>'+(n+1)+'. '+i+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderAgenda();
