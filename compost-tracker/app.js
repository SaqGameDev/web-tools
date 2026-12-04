
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CT(){try{return JSON.parse(localStorage.getItem('wt_compost')||'[]');}catch(e){return [];}}
function addLayer(){var layer=document.getElementById('layer').value;
  var date=document.getElementById('date').value;
  if(!date){alert('Enter a date.');return;}
  var a=CT(); a.push({type:'layer', what:layer, date:date});
  localStorage.setItem('wt_compost', JSON.stringify(a));
  renderCompost();}
function logTurn(){var date=document.getElementById('date').value;
  if(!date){alert('Enter a date.');return;}
  var a=CT(); a.push({type:'turn', what:'Turned the pile', date:date});
  localStorage.setItem('wt_compost', JSON.stringify(a));
  renderCompost();}
function clearCompost(){if(confirm('Clear the compost log?')){localStorage.removeItem('wt_compost'); renderCompost();}}
function renderCompost(){var a=CT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COMPOST — '+a.length+' entr(ies)</h3>'
    +a.map(function(e){return '<p>'+e.date+' — '+e.what+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCompost();
