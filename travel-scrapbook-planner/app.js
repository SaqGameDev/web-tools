
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SP(){try{return JSON.parse(localStorage.getItem('wt_scrapbook')||'[]');}catch(e){return [];}}
function addScrapPage(){var day=parseInt(document.getElementById('day').value,10);
  var items=document.getElementById('items').value.trim();
  if(isNaN(day)||!items){alert('Enter a day and what goes on the page.');return;}
  var a=SP(); a.push({day:day, items:items});
  localStorage.setItem('wt_scrapbook', JSON.stringify(a));
  document.getElementById('items').value=''; renderScrap();}
function clearScrap(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_scrapbook'); renderScrap();}}
function renderScrap(){var a=SP().sort(function(x,y){return x.day-y.day;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SCRAPBOOK PLAN — '+a.length+' page(s)</h3>'
    +a.map(function(p){return '<p><b>Day '+p.day+':</b> '+p.items+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderScrap();
